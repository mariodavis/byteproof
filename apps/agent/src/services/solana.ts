export interface SolanaSignal {
	slot: number;
	signature: string;
}

export async function observeSignature(signature: string): Promise<SolanaSignal> {
	return {
		slot: 0,
		signature,
	};
}
