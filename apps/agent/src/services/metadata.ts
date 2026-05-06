export interface MetadataCheck {
	valid: boolean;
	reasons: string[];
}

export function verifySubmissionMetadata(payload: {
	latitude?: number;
	longitude?: number;
	timestamp?: string;
}): MetadataCheck {
	const reasons: string[] = [];

	if (payload.latitude == null || payload.longitude == null) {
		reasons.push('Missing GPS coordinates');
	}

	if (!payload.timestamp) {
		reasons.push('Missing timestamp');
	}

	return {
		valid: reasons.length === 0,
		reasons,
	};
}
