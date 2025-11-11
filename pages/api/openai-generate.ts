import { NextApiRequest, NextApiResponse } from "next"

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" })

  const { action, difficulty = "easy", count = 6, numerator, denominator } = req.body || {}
  const apiKey = process.env.OPENAI_API_KEY

  if (!apiKey) return res.status(500).json({ error: "Missing OPENAI_API_KEY. Add it to your environment variables (server-side)." })

  try {
    if (action === "generateProblems") {
      const prompt = `Generate ${count} fraction-to-decimal problems for difficulty ${difficulty}. Return a JSON array of objects with keys \"numerator\", \"denominator\", and \"decimal\" (decimal rounded to 3 places). Example: [{\"numerator\":1,\"denominator\":2,\"decimal\":0.5}, ...]. Only return JSON.`

      const r = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [{ role: "user", content: prompt }],
          max_tokens: 800,
          temperature: 0.6,
        }),
      })

      const jr = await r.json()
      const content = jr?.choices?.[0]?.message?.content

      try {
        const problems = JSON.parse(content)
        return res.status(200).json({ ok: true, problems })
      } catch (e) {
        // If model did not return pure JSON, return raw text
        return res.status(200).json({ ok: true, raw: content })
      }
    }

    if (action === "hint") {
      if (!numerator || !denominator) return res.status(400).json({ error: "numerator and denominator required for hints" })
      const prompt = `Give a short, friendly hint for how to convert the fraction ${numerator}/${denominator} to a decimal. Keep it under 40 words.`

      const r = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-3.5-turbo",
          messages: [{ role: "user", content: prompt }],
          max_tokens: 60,
          temperature: 0.7,
        }),
      })

      const jr = await r.json()
      const content = jr?.choices?.[0]?.message?.content
      return res.status(200).json({ ok: true, hint: content })
    }

    return res.status(400).json({ error: "Unknown action" })
  } catch (err: any) {
    console.error(err)
    return res.status(500).json({ error: err?.message || "Server error" })
  }
}
