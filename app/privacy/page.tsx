import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Reganticstack collects, uses, and protects the information you share with us.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="June 21, 2026">
      <p>
        This Privacy Policy explains how Reganticstack (&ldquo;we&rdquo;,
        &ldquo;us&rdquo;) collects, uses, and protects information when you
        visit our website or contact us. By using this site you agree to the
        practices described here.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Information you provide.</strong> When you submit our contact
          form we collect your name, email address, company, project details,
          and budget range.
        </li>
        <li>
          <strong>Usage data.</strong> Like most websites, we may collect
          standard technical data such as browser type, device, and pages
          viewed to keep the site secure and improve it.
        </li>
      </ul>

      <h2>How we use your information</h2>
      <ul>
        <li>To respond to your enquiry and discuss potential work.</li>
        <li>To provide, maintain, and improve our website and services.</li>
        <li>To meet legal, security, and accounting obligations.</li>
      </ul>
      <p>
        We do not sell your personal information, and we do not use your project
        details for any purpose other than responding to your enquiry.
      </p>

      <h2>Sharing</h2>
      <p>
        We only share information with service providers that help us operate
        the site (for example, hosting and email delivery), and only as needed
        to provide those services. These providers are bound by confidentiality
        obligations.
      </p>

      <h2>Data retention</h2>
      <p>
        We keep enquiry information for as long as necessary to respond to you
        and maintain our business records, after which it is deleted or
        anonymised.
      </p>

      <h2>Your rights</h2>
      <p>
        You may request access to, correction of, or deletion of the personal
        information we hold about you. To make a request, email us at{" "}
        <a href="mailto:hello@reganticstack.net">hello@reganticstack.net</a>.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Reach us at{" "}
        <a href="mailto:hello@reganticstack.net">hello@reganticstack.net</a>.
      </p>
    </LegalPage>
  );
}
