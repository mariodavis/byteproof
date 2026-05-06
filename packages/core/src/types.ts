export interface ProjectRecord {
	id: string;
	title: string;
	status: 'draft' | 'active' | 'completed';
}

export interface MilestoneRecord {
	id: string;
	projectId: string;
	title: string;
	approved: boolean;
}

export interface EscrowRecord {
	id: string;
	projectId: string;
	amountLamports: bigint;
}
