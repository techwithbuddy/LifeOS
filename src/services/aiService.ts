export interface AIAssistantRequest {
  prompt: string;
  context?: {
    pendingTaskCount: number;
    completedHabitsToday: number;
    totalHabits: number;
  };
}

export interface AIAssistantResponse {
  status: 'connected' | 'not_connected';
  message: string;
}

/**
 * Future FastAPI backend integration point.
 * Configure EXPO_PUBLIC_AI_API_URL in your environment (never commit private keys).
 *
 * Phase 1 intentionally avoids faking AI responses.
 */
export async function sendAssistantPrompt(
  _request: AIAssistantRequest
): Promise<AIAssistantResponse> {
  return {
    status: 'not_connected',
    message:
      'AI backend is not connected yet (Phase 1 UI prototype). Connect your FastAPI service via EXPO_PUBLIC_AI_API_URL in Phase 2 to enable live assistant responses.',
  };
}

export const aiServiceConfig = {
  endpointConfigured: false,
  targetBackend: 'FastAPI',
} as const;
