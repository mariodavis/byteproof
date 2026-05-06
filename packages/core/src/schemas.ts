import { z } from 'zod';

export const proofSubmissionSchema = z.object({
	projectId: z.string().min(1),
	proofUrl: z.string().url(),
	submittedAt: z.string().datetime().optional(),
	metadata: z.record(z.unknown()).optional(),
});

export type ProofSubmission = z.infer<typeof proofSubmissionSchema>;
