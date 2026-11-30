import { createSupabaseServerClient } from "../server";
import type { Database } from "../supabaseType";

export type AdsSubmissionRow =
  Database["public"]["Tables"]["ads_submissions"]["Row"];

export async function getAdsSubmissions(): Promise<AdsSubmissionRow[]> {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("ads_submissions")
    .select("*")
    .order("createdAt", { ascending: false })
    .limit(100);

  if (error) throw new Error(error.message);
  return data ?? [];
}
