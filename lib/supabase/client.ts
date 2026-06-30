import { createBrowserClient } from "@supabase/ssr"

export function createClient() {
  // Verify environment variables exist
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

  if (!supabaseUrl || !supabaseAnonKey) {
    console.error("[v0] Missing Supabase environment variables")
    console.error("[v0] SUPABASE_URL:", supabaseUrl ? "set" : "missing")
    console.error("[v0] SUPABASE_ANON_KEY:", supabaseAnonKey ? "set" : "missing")
    throw new Error("Missing required Supabase environment variables")
  }

  return createBrowserClient(supabaseUrl, supabaseAnonKey)
}
