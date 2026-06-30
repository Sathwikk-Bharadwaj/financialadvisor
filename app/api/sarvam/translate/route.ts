import type { NextRequest } from "next/server"
import { getSarvamClient } from "@/lib/sarvam/client"
import { getSarvamLanguageCode } from "@/lib/sarvam/utils"

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Translation API called")

    const { text, targetLanguage } = await request.json()

    if (!text || !targetLanguage) {
      console.log("[v0] Missing parameters:", { hasText: !!text, hasTargetLanguage: !!targetLanguage })
      return new Response(JSON.stringify({ error: "Missing text or targetLanguage" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      })
    }

    console.log("[v0] Translation request params:", {
      textLength: text.length,
      targetLanguage,
    })

    const sarvamClient = getSarvamClient()
    const sourceCode = getSarvamLanguageCode("en-IN")
    const targetCode = getSarvamLanguageCode(targetLanguage)

    console.log("[v0] Language codes:", { sourceCode, targetCode })

    const translatedText = await sarvamClient.translate({
      input: text,
      source_language_code: sourceCode,
      target_language_code: targetCode,
      mode: "formal",
    })

    console.log("[v0] Translation success")

    return new Response(JSON.stringify({ translatedText }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    })
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error)
    console.error("[v0] Translation API error details:", errorMessage)

    return new Response(
      JSON.stringify({
        error: "Translation failed",
        details: errorMessage,
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json" },
      },
    )
  }
}
