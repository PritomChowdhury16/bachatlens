export async function runSarvamSmokeTest(apiKey = process.env.SARVAM_API_KEY) {
  if (!apiKey) {
    throw new Error("Missing SARVAM_API_KEY");
  }

  const res = await fetch("https://api.sarvam.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-subscription-key": apiKey,
    },
    body: JSON.stringify({
      model: "sarvam-105b",
      max_tokens: 120,
      messages: [
        {
          role: "user",
          content: "Give 2 short Bengali prompts for checking monthly bill leaks.",
        },
      ],
    }),
  });

  if (!res.ok) {
    throw new Error(`Sarvam API failed with status ${res.status}`);
  }

  return res.json();
}
