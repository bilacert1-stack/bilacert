"use server";

import type { ActionResult } from "@bilacert/contracts/actionResult";
import { adsSubmissionSchema } from "@bilacert/contracts/adsSubmission";
import { createAdsSubmission } from "@bilacert/supabase/Mutations/adsSubmissions";
import { quoteServiceOptions } from "../../site-data.mjs";

export async function submitAdsSubmission(
  _previousState: ActionResult<null> | null,
  formData: FormData,
): Promise<ActionResult<null>> {
  if (String(formData.get("website") ?? "").trim()) {
    return {
      ok: true,
      data: null,
      message: "Thank you. Your enquiry has been sent to BILACERT.",
    };
  }

  const parsed = adsSubmissionSchema.safeParse({
    fullName: formData.get("fullName"),
    companyName: formData.get("companyName"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    country: formData.get("country"),
    serviceId: formData.get("service"),
    product: formData.get("product"),
    reports: formData.get("reports"),
    launchDate: formData.get("launch"),
    message: formData.get("message"),
    consent: formData.get("consent") === "on",
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string[]> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? "form");
      fieldErrors[field] ??= [];
      fieldErrors[field].push(issue.message);
    }

    return {
      ok: false,
      error: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  const serviceName = quoteServiceOptions.find(
    ([serviceId]) => serviceId === parsed.data.serviceId,
  )?.[1];

  if (!serviceName) {
    return {
      ok: false,
      error: "Choose one of the listed services and try again.",
    };
  }

  try {
    await createAdsSubmission({
      fullName: parsed.data.fullName,
      companyName: parsed.data.companyName,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      country: parsed.data.country,
      serviceId: parsed.data.serviceId,
      serviceName,
      product: parsed.data.product || null,
      reports: parsed.data.reports,
      launchDate: parsed.data.launchDate || null,
      message: parsed.data.message,
      consent: parsed.data.consent,
    });

    return {
      ok: true,
      data: null,
      message: "Thank you. Your enquiry has been sent to BILACERT.",
    };
  } catch (error) {
    console.error("Unable to save ads enquiry:", error);
    return {
      ok: false,
      error: "We could not send your enquiry. Please try again.",
    };
  }
}
