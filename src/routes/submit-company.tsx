import { useEdition } from "../components/edition";
import { emptySearch } from "../domain/search";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useRef, useState } from "react";
import { Check } from "lucide-react";
import { PublicLayout } from "../components/layout";
import { submissionSchema } from "../domain/submissions";
import { getSubmissionAvailability, submitCompany } from "../server/submissions";
export const Route = createFileRoute("/submit-company")({ loader: () => getSubmissionAvailability(), staleTime: 0, component: Page });
function Page() {
  const { t } = useEdition();
  const { available } = Route.useLoaderData();
  const requestId = useRef("");
  const [reference, setReference] = useState(""), [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  return (
    <PublicLayout>
      <div className="wrap section submission-layout">
        <div>
          <span className="eyebrow">{t("BE PART OF THE DIRECTORY")}</span>
          <h1>{t("Make your expertise")}<br />{t("easier to find.")}</h1>
          <p className="intro-text">{t("A clear company profile helps businesses understand what you do, where you operate, and how to reach you.")}</p>
          <ol className="steps">
            <li>
              <span>01</span>
              <div>
                <h3>{t("Share the essentials")}</h3>
                <p>{t("Start with your company name and website.")}</p>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <h3>{t("Review the details")}</h3>
                <p>{t("Our editors review each request before publication.")}</p>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <h3>{t("Get discovered")}</h3>
                <p>{t("Connect directly with businesses looking for your services.")}</p>
              </div>
            </li>
          </ol>
        </div>
        <div className="form-panel">
          {reference ? (
            <div role="status">
              <span className="success-icon">
                <Check />
              </span>
              <h2>{t("Request received.")}</h2>
              <p>{t("Your company request is saved for editorial review. Your email stays private, and a listing becomes public only after approval.")}</p>
              <p className="submission-reference">{t("Reference: {reference}", { reference })}</p>
              <button
                className="button outline"
                onClick={() => { setReference(""); requestId.current = ""; }}
              >{t("Submit another company")}</button>
            </div>
          ) : !available ? <div role="status"><h2>{t("Company submissions will open soon.")}</h2><p>{t("Please check back later. The directory is available to browse.")}</p></div> : (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (busy) return;
                const data = Object.fromEntries(new FormData(e.currentTarget));
                const id = requestId.current || crypto.randomUUID();
                requestId.current = id; setBusy(true); setError("");
                try {
                  const input = submissionSchema.safeParse({ ...data, requestId: id, consent: data.consent === "on" });
                  if (!input.success) throw Error(input.error.issues[0].message);
                  const result = await submitCompany({ data: input.data });
                  setReference(result.reference);
                } catch (err) {
                  setError(
                    err instanceof Error
                      ? t(err.message)
                      : t("Could not confirm the request. Please retry."),
                  );
                } finally { setBusy(false); }
              }}
            >
              <span className="eyebrow">{t("SUBMIT YOUR COMPANY")}</span>
              <h2>{t("Tell us about your company.")}</h2>
              <div className="notice-panel small-notice">{t("Requests are reviewed before a company is added. Submitting does not publish a listing.")}</div>
              <label className="field">
                <span>{t("Company name")}</span>
                <input
                  name="company"
                  required
                  minLength={3}
                  maxLength={100}
                  placeholder={t("Your company name")}
                />
              </label>
              <div className="submission-trap" aria-hidden="true">
                <label>{t("Leave this field empty")}<input name="contactFax" autoComplete="off" tabIndex={-1} maxLength={0} /></label>
              </div>
              <label className="field">
                <span>{t("Company website")}</span>
                <input
                  name="website"
                  required
                  type="url"
                  maxLength={300}
                  placeholder="https://example.com"
                />
              </label>
              <label className="field">
                <span>{t("Your email")}</span>
                <input
                  name="email"
                  required
                  type="email"
                  maxLength={150}
                  placeholder="you@example.com"
                />
              </label>
              <label className="submission-consent">
                <input name="consent" type="checkbox" required />
                <span>{t("I am authorized to submit these company details. Logistics Slovenia may store them and use my email to review this request. My email will not be published.")}</span>
              </label>
              {error && (
                <p role="alert" className="field-error">
                  {error}
                </p>
              )}
              <button className="button orange" type="submit" disabled={busy}>
                {busy ? t("Submitting…") : t("Submit for review")}
              </button>
              <p className="form-note">{t("Keep the reference shown after submission. No confirmation email is sent.")}</p>
            </form>
          )}
          <Link className="text-link" to="/companies" search={emptySearch}>{t("Return to the directory")}</Link>
        </div>
      </div>
    </PublicLayout>
  );
}
