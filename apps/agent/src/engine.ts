import { analyzeSubmissionImage } from './services/vision';
import { observeSignature } from './services/solana';
import { verifySubmissionMetadata } from './services/metadata';

export interface AuditResult {
	accepted: boolean;
	confidence: number;
	notes: string[];
}

export async function runAudit(input: {
	imageUrl: string;
	signature: string;
	latitude?: number;
	longitude?: number;
	timestamp?: string;
}): Promise<AuditResult> {
	const [vision, metadata, signal] = await Promise.all([
		analyzeSubmissionImage(input.imageUrl),
		verifySubmissionMetadata(input),
		observeSignature(input.signature),
	]);

	const notes = [vision.summary, ...metadata.reasons, `Observed signature ${signal.signature}`];

	return {
		accepted: metadata.valid && vision.confidence >= 0,
		confidence: vision.confidence,
		notes,
	};
}
