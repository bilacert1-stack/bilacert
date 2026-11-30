import type { AdsSubmissionRow } from "@bilacert/supabase/Queries/adsSubmissions";
import { Mail, Phone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const dateFormatter = new Intl.DateTimeFormat("en-ZA", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Africa/Johannesburg",
});

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Unknown date" : dateFormatter.format(date);
}

export default function AdsSubmissionCard({
  submission,
}: {
  submission: AdsSubmissionRow;
}) {
  return (
    <Card className="border-border/70">
      <CardHeader>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0">
            <CardTitle className="break-words">{submission.fullName}</CardTitle>
            <CardDescription className="mt-1">
              {submission.companyName} · {submission.serviceName}
            </CardDescription>
          </div>
          <Badge variant="outline">Ads enquiry</Badge>
        </div>
        <p className="text-xs text-muted-foreground">
          Submitted {formatDate(submission.createdAt)} · {submission.country}
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a
            className="inline-flex items-center gap-2 underline underline-offset-4"
            href={`mailto:${submission.email}`}
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {submission.email}
          </a>
          {submission.phone && (
            <a
              className="inline-flex items-center gap-2 underline underline-offset-4"
              href={`tel:${submission.phone}`}
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {submission.phone}
            </a>
          )}
        </div>

        <dl className="grid gap-3 rounded-lg bg-muted/40 p-4 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium text-muted-foreground">
              Product or activity
            </dt>
            <dd className="mt-1 break-words text-sm">
              {submission.product || "Not provided"}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted-foreground">
              Test reports
            </dt>
            <dd className="mt-1 text-sm">{submission.reports}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted-foreground">
              Target launch date
            </dt>
            <dd className="mt-1 text-sm">
              {submission.launchDate || "Not provided"}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted-foreground">
              Consent to respond
            </dt>
            <dd className="mt-1 text-sm">
              {submission.consent ? "Given" : "Not recorded"}
            </dd>
          </div>
        </dl>

        <div className="space-y-1">
          <h3 className="text-sm font-semibold">Enquiry details</h3>
          <p className="whitespace-pre-wrap break-words text-sm text-muted-foreground">
            {submission.message}
          </p>
        </div>

        <div className="flex justify-end border-t pt-3">
          <Button asChild size="sm">
            <a href={`mailto:${submission.email}`}>Reply by email</a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
