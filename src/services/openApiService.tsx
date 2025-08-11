interface OpenAIMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

interface OpenAIResponse {
  choices: Array<{
    message: {
      content: string;
    };
  }>;
}

const API_KEY = (import.meta as any).env.VITE_OPEN_API_KEY;
const BASE_URL = (import.meta as any).env.VITE_BASE_URL;

export async function generateSuggestion(
  field: string,
  context: Record<string, any>,
  language: string
): Promise<string> {
  const messages: OpenAIMessage[] = [
    {
      role: "user",
      content:
        "I am unemployed with no income. Help me describe my financial hardship",
    },
  ];

  const response = await fetch(`${BASE_URL}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: "gpt-3.5-turbo",
      messages,
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      `OpenAI API error: ${response.status} - ${errorData.error?.message || "Unknown error"}`
    );
  }

  const data: OpenAIResponse = await response.json();

  if (!data.choices || data.choices.length === 0) {
    throw new Error("No response generated");
  }

  return data.choices[0].message.content.trim();
}
