import { createSupabaseServerClient } from "../server";
import type { Database } from "../supabaseType";

type AdsSubmissionInsert =
  Database["public"]["Tables"]["ads_submissions"]["Insert"];

// Public enquiry insert: the caller is an unauthenticated visitor, so the
// database allows INSERT only for this table and applies its consent check.
export async function createAdsSubmission(data: AdsSubmissionInsert) {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from("ads_submissions").insert(data);

  if (error) throw new Error(error.message);
}
