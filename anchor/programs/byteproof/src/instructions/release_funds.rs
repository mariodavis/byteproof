use crate::{
	errors::EscrowError,
	state::{Milestone, Project, Status},
};
use anchor_lang::prelude::*;
use anchor_spl::token::{self, Mint, Token, TokenAccount, TransferChecked};

pub fn handler(ctx: Context<ReleaseFunds>) -> Result<()> {
	let project = &ctx.accounts.project;
	let milestone = &mut ctx.accounts.milestone;
	let human_validator = &ctx.accounts.human_validator;
	let escrow_token_account = &ctx.accounts.escrow_token_account;
	let contractor_token_account = &ctx.accounts.contractor_token_account;
	let mint = &ctx.accounts.mint;

	require_keys_eq!(
		project.validator,
		human_validator.key(),
		EscrowError::UnauthorizedValidator
	);
	require_keys_eq!(
		milestone.project,
		project.key(),
		EscrowError::InvalidMilestoneProject
	);
	require!(milestone.agent_signed, EscrowError::MissingAgentSignature);
	require!(
		milestone.status == Status::PreApproved,
		EscrowError::InvalidMilestoneStatus
	);
	require!(
		escrow_token_account.amount >= milestone.amount,
		EscrowError::InsufficientEscrowBalance
	);
	require_keys_eq!(
		escrow_token_account.owner,
		ctx.accounts.escrow_authority.key(),
		EscrowError::InvalidEscrowAuthority
	);
	require_keys_eq!(
		contractor_token_account.owner,
		milestone.contractor,
		EscrowError::InvalidContractorTokenAccount
	);
	require_keys_eq!(escrow_token_account.mint, mint.key());
	require_keys_eq!(contractor_token_account.mint, mint.key());

	let project_key = project.key();
	let milestone_key = milestone.key();
	let signer_seeds: &[&[&[u8]]] = &[&[
		b"escrow",
		project_key.as_ref(),
		milestone_key.as_ref(),
		&[ctx.bumps.escrow_authority],
	]];

	let cpi_accounts = TransferChecked {
		from: escrow_token_account.to_account_info(),
		mint: mint.to_account_info(),
		to: contractor_token_account.to_account_info(),
		authority: ctx.accounts.escrow_authority.to_account_info(),
	};

	token::transfer_checked(
		CpiContext::new_with_signer(
			ctx.accounts.token_program.to_account_info(),
			cpi_accounts,
			signer_seeds,
		),
		milestone.amount,
		mint.decimals,
	)?;

	milestone.status = Status::Released;
	milestone.signature_count = milestone.signature_count.saturating_add(1);

	Ok(())
}

#[derive(Accounts)]
pub struct ReleaseFunds<'info> {
	#[account(mut)]
	pub project: Account<'info, Project>,

	#[account(mut, constraint = milestone.project == project.key() @ EscrowError::InvalidMilestoneProject)]
	pub milestone: Account<'info, Milestone>,

	/// Human approver required for the final release.
	pub human_validator: Signer<'info>,

	/// PDA that signs the escrow token transfer.
	#[account(
		seeds = [b"escrow", project.key().as_ref(), milestone.key().as_ref()],
		bump
	)]
	pub escrow_authority: UncheckedAccount<'info>,

	#[account(mut)]
	pub escrow_token_account: Account<'info, TokenAccount>,

	#[account(mut)]
	pub contractor_token_account: Account<'info, TokenAccount>,

	pub mint: Account<'info, Mint>,

	pub token_program: Program<'info, Token>,
}
