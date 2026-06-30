import type { NextRequest } from "next/server"
import { getSarvamClient } from "@/lib/sarvam/client"
import { getSarvamLanguageCode } from "@/lib/sarvam/utils"

export async function POST(request: NextRequest) {
  try {
    const { text, language, speaker } = await request.json()

    if (!text || !language) {
      return new Response(JSON.stringify({ error: "Missing text or language" }), { status: 400 })
    }

    const sarvamClient = getSarvamClient()
    const languageCode = getSarvamLanguageCode(language)

    const audios = await sarvamClient.textToSpeech({
      inputs: [text],
      target_language_code: languageCode,
      speaker: speaker || "anushka",
      model: "bulbul:v2",
    })

    return new Response(JSON.stringify({ audios }), {
      headers: { "Content-Type": "application/json" },
    })
  } catch (error) {
    console.error("TTS API error:", error)
    return new Response(JSON.stringify({ error: "TTS failed" }), { status: 500 })
  }
}
