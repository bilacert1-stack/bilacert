import type { Metadata } from "next";
import Link from "next/link";
import {
  getAdsSubmissions,
  type AdsSubmissionRow,
} from "@bilacert/supabase/Queries/adsSubmissions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import AdsSubmissionCard from "./AdsSubmissionCard";

export const metadata: Metadata = {
  title: "Ads submissions | Bilacert Admin Pro",
  description: "Review quotation enquiries submitted through the ads website.",
};

export default async function AdsSubmissionsPage() {
  let submissions: AdsSubmissionRow[];
  let hasError = false;

  try {
    submissions = await getAdsSubmissions();
  } catch (error) {
    console.error("Unable to load ads submissions:", error);
    hasError = true;
    submissions = [];
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Ads submissions</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Enquiries received through the BILACERT ads website.
          </p>
        </div>
        {!hasError && <Badge variant="outline">{submissions.length} latest</Badge>}
      </div>

      {hasError ? (
        <Card>
          <CardHeader>
            <CardTitle>Could not load ads submissions</CardTitle>
            <CardDescription>
              Check the Supabase connection and try loading this page again.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline">
              <Link href="/adsSubmissions">Try again</Link>
            </Button>
          </CardContent>
        </Card>
      ) : submissions.length === 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>No ads submissions yet</CardTitle>
            <CardDescription>
              New enquiries sent from the ads website will appear here.
            </CardDescription>
          </CardHeader>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
          {submissions.map((submission) => (
            <AdsSubmissionCard key={submission.id} submission={submission} />
          ))}
        </div>
      )}
    </div>
  );
}
