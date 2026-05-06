use anchor_lang::prelude::*;

#[error_code]
pub enum EscrowError {
	#[msg("The validator is not authorized to release these funds.")]
	UnauthorizedValidator,
	#[msg("The AI agent has not pre-signed this milestone.")]
	MissingAgentSignature,
	#[msg("The milestone is not in a releasable state.")]
	InvalidMilestoneStatus,
	#[msg("The escrow token account does not contain enough funds.")]
	InsufficientEscrowBalance,
	#[msg("The escrow token account is not controlled by the expected PDA.")]
	InvalidEscrowAuthority,
	#[msg("The contractor token account does not belong to the milestone contractor.")]
	InvalidContractorTokenAccount,
	#[msg("The milestone does not belong to the expected project.")]
	InvalidMilestoneProject,
}
