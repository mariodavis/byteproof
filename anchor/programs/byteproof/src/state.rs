use anchor_lang::prelude::*;

/// Maximum number of bytes reserved for the CID string.
///
/// IPFS CIDs are typically much shorter than this limit, but reserving a
/// bounded capacity keeps the account layout deterministic and safe to
/// allocate on-chain.
pub const MAX_IPFS_CID_LEN: usize = 64;

/// Tracks the lifecycle of a milestone inside the escrow flow.
#[derive(AnchorSerialize, AnchorDeserialize, Clone, Copy, PartialEq, Eq, Debug, Default)]
#[repr(u8)]
pub enum Status {
	/// Milestone has been created and is awaiting review.
	#[default]
	Pending = 0,
	/// Milestone has been accepted by the validator and/or agent.
	PreApproved = 1,
	/// Funds have been released for this milestone.
	Released = 2,
}

/// Project-level escrow state.
///
/// The account stores the three governance parties and the high-level funding
/// metadata used to derive milestone accounts and enforce release rules.
#[account]
pub struct Project {
	pub funder: Pubkey,
	pub validator: Pubkey,
	pub agent: Pubkey,
	pub total_budget: u64,
	pub milestone_count: u8,
}

/// Per-milestone escrow state.
///
/// `ipfs_cid` is stored as a bounded `String` so account size remains
/// deterministic during initialization. The program should reject CIDs that
/// exceed `MAX_IPFS_CID_LEN` before allocating the account.
#[account]
pub struct Milestone {
	pub project: Pubkey,
	pub contractor: Pubkey,
	pub amount: u64,
	pub ipfs_cid: String,
	pub status: Status,
	pub agent_signed: bool,
	pub signature_count: u8,
}

impl Project {
	/// Returns the full byte size required to initialize a `Project` account.
	pub const fn space() -> usize {
		<Self as Space>::INIT_SPACE
	}
}

impl Milestone {
	/// Returns the full byte size required to initialize a `Milestone` account.
	pub const fn space() -> usize {
		<Self as Space>::INIT_SPACE
	}

	/// Validates the CID length before account creation or update.
	pub fn assert_valid_cid(&self) -> Result<()> {
		require!(
			self.ipfs_cid.len() <= MAX_IPFS_CID_LEN,
			ErrorCode::CidTooLong
		);

		Ok(())
	}
}

impl Space for Project {
	const INIT_SPACE: usize = 8 + 32 + 32 + 32 + 8 + 1;
}

impl Space for Milestone {
	const INIT_SPACE: usize = 8 + 32 + 32 + 8 + 4 + MAX_IPFS_CID_LEN + 1 + 1 + 1;
}

#[error_code]
pub enum ErrorCode {
	#[msg("The IPFS CID exceeds the maximum allowed length.")]
	CidTooLong,
}
