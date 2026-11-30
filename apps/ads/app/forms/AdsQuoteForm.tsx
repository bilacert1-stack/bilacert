"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import type { ActionResult } from "@bilacert/contracts/actionResult";
import { submitAdsSubmission } from "./actions";

type AdsQuoteFormProps = {
  serviceOptions: readonly (readonly [string, string])[];
};

const initialState: ActionResult<null> | null = null;
const initialValues = {
  fullName: "",
  companyName: "",
  email: "",
  phone: "",
  country: "South Africa",
  serviceId: "",
  product: "",
  reports: "Not sure",
  launchDate: "",
  message: "",
  consent: false,
};
type FormTextField = Exclude<keyof typeof initialValues, "consent">;

export default function AdsQuoteForm({
  serviceOptions,
}: AdsQuoteFormProps) {
  const [state, formAction, isPending] = useActionState(
    submitAdsSubmission,
    initialState,
  );
  const [values, setValues] = useState(initialValues);
  const formRef = useRef<HTMLFormElement>(null);
  const fieldErrors = state?.ok === false ? state.fieldErrors ?? {} : {};

  useEffect(() => {
    if (state?.ok === true) {
      setValues(initialValues);
    } else if (state?.ok === false) {
      formRef.current
        ?.querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.focus();
    }
  }, [state]);

  const errorFor = (field: string) => fieldErrors[field]?.[0];
  const updateText = (field: FormTextField, value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
  };

  useEffect(() => {
    const requestedService = new URLSearchParams(window.location.search).get(
      "service",
    );
    if (requestedService && serviceOptions.some(([id]) => id === requestedService)) {
      setValues((current) => ({ ...current, serviceId: requestedService }));
    }
  }, [serviceOptions]);

  return (
    <form
      ref={formRef}
      action={formAction}
      className="quote-form"
      id="quote-form"
      aria-busy={isPending}
    >
      <div className="form-heading">
        <p className="eyebrow">No obligation to proceed</p>
        <h2>Request a tailored quotation</h2>
        <p>Required fields are marked with an asterisk.</p>
      </div>

      <div className="form-grid">
        <label>
          Full name *
          <input
            name="fullName"
            autoComplete="name"
            value={values.fullName}
            onChange={(event) => updateText("fullName", event.target.value)}
            required
            maxLength={255}
            aria-invalid={Boolean(errorFor("fullName"))}
            aria-describedby={
              errorFor("fullName") ? "error-fullName" : undefined
            }
          />
          {errorFor("fullName") && (
            <span className="field-error" id="error-fullName">
              {errorFor("fullName")}
            </span>
          )}
        </label>
        <label>
          Company *
          <input
            name="companyName"
            autoComplete="organization"
            value={values.companyName}
            onChange={(event) =>
              updateText("companyName", event.target.value)
            }
            required
            maxLength={255}
            aria-invalid={Boolean(errorFor("companyName"))}
            aria-describedby={
              errorFor("companyName") ? "error-companyName" : undefined
            }
          />
          {errorFor("companyName") && (
            <span className="field-error" id="error-companyName">
              {errorFor("companyName")}
            </span>
          )}
        </label>
        <label>
          Work email *
          <input
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={(event) => updateText("email", event.target.value)}
            required
            maxLength={320}
            aria-invalid={Boolean(errorFor("email"))}
            aria-describedby={errorFor("email") ? "error-email" : undefined}
          />
          {errorFor("email") && (
            <span className="field-error" id="error-email">
              {errorFor("email")}
            </span>
          )}
        </label>
        <label>
          Phone number
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(event) => updateText("phone", event.target.value)}
            maxLength={50}
            aria-invalid={Boolean(errorFor("phone"))}
            aria-describedby={errorFor("phone") ? "error-phone" : undefined}
          />
          {errorFor("phone") && (
            <span className="field-error" id="error-phone">
              {errorFor("phone")}
            </span>
          )}
        </label>
        <label>
          Country
          <input
            name="country"
            autoComplete="country-name"
            value={values.country}
            onChange={(event) => updateText("country", event.target.value)}
            required
            maxLength={100}
            aria-invalid={Boolean(errorFor("country"))}
            aria-describedby={
              errorFor("country") ? "error-country" : undefined
            }
          />
          {errorFor("country") && (
            <span className="field-error" id="error-country">
              {errorFor("country")}
            </span>
          )}
        </label>
        <label>
          Service needed *
          <select
            name="service"
            required
            value={values.serviceId}
            onChange={(event) => updateText("serviceId", event.target.value)}
            aria-invalid={Boolean(errorFor("serviceId"))}
            aria-describedby={
              errorFor("serviceId") ? "error-serviceId" : undefined
            }
          >
            <option value="">Select a service</option>
            {serviceOptions.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          {errorFor("serviceId") && (
            <span className="field-error" id="error-serviceId">
              {errorFor("serviceId")}
            </span>
          )}
        </label>
        <label className="form-wide">
          Product, equipment or activity
          <input
            name="product"
            value={values.product}
            onChange={(event) => updateText("product", event.target.value)}
            maxLength={2000}
            placeholder="e.g. wireless router, appliance, communications service"
            aria-invalid={Boolean(errorFor("product"))}
            aria-describedby={
              errorFor("product") ? "error-product" : undefined
            }
          />
          {errorFor("product") && (
            <span className="field-error" id="error-product">
              {errorFor("product")}
            </span>
          )}
        </label>
        <label>
          Do you have test reports?
          <select
            name="reports"
            value={values.reports}
            onChange={(event) => updateText("reports", event.target.value)}
          >
            <option value="Not sure">Not sure</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </label>
        <label>
          Target launch date
          <input
            name="launch"
            type="date"
            value={values.launchDate}
            onChange={(event) => updateText("launchDate", event.target.value)}
          />
        </label>
        <label className="form-wide">
          What would you like help with? *
          <textarea
            name="message"
            rows={4}
            value={values.message}
            onChange={(event) => updateText("message", event.target.value)}
            required
            maxLength={6000}
            placeholder="Tell us about the product, model or service, the South African business involved, and any questions you already have."
            aria-invalid={Boolean(errorFor("message"))}
            aria-describedby={
              errorFor("message") ? "error-message" : undefined
            }
          />
          {errorFor("message") && (
            <span className="field-error" id="error-message">
              {errorFor("message")}
            </span>
          )}
        </label>
        <label className="consent form-wide">
          <input
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                consent: event.target.checked,
              }))
            }
            required
            aria-invalid={Boolean(errorFor("consent"))}
            aria-describedby={
              errorFor("consent") ? "error-consent" : undefined
            }
          />
          <span>
            I agree that BILACERT may use these details to respond to my
            enquiry. *
            {errorFor("consent") && (
              <span className="field-error" id="error-consent">
                {errorFor("consent")}
              </span>
            )}
          </span>
        </label>
      </div>

      <div className="visually-hidden" aria-hidden="true">
        <label>
          Leave this field empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <button className="button button--copper" type="submit" disabled={isPending}>
        {isPending && (
          <span className="form-submit-spinner" aria-hidden="true" />
        )}
        Send enquiry
      </button>
      <p className="form-footnote">
        BILACERT will use these details to respond to your enquiry. Please do
        not include confidential product files in this form.
      </p>
      {state && (
        <p
          className={`form-feedback${state.ok ? "" : " form-feedback--error"}`}
          role={state.ok ? "status" : "alert"}
          aria-live={state.ok ? "polite" : "assertive"}
        >
          {state.ok ? state.message : state.error}
        </p>
      )}
    </form>
  );
}
