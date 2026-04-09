const Anthropic = require("@anthropic-ai/sdk");

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

async function analyzeIdea(title, description) {
  const prompt = `You are an expert startup consultant. Analyze the given startup idea and return a structured JSON object with the fields: problem, customer, market, competitors, tech_stack, risk_level, profitability_score, justification.

Rules:
- Keep answers concise and realistic.
- 'competitors' should be an array of exactly 3 objects, each with 'name' and 'differentiation' fields.
- 'tech_stack' should be an array of 4–6 practical technologies for MVP.
- 'risk_level' must be exactly one of: Low, Medium, High.
- 'profitability_score' must be an integer between 0–100.
- Return ONLY valid JSON. No markdown, no backticks, no explanation.

Input: { "title": "${title}", "description": "${description}" }`;

  const message = await client.messages.create({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  });

  const raw = message.content[0].text.trim();
  const parsed = JSON.parse(raw);
  return parsed;
}

module.exports = { analyzeIdea };
