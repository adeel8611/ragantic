import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms that govern your use of the Reganticstack website and any enquiry you submit.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="June 21, 2026">
      <p>
        These Terms of Service govern your use of the Reganticstack website. By
        accessing or using this site, you agree to these terms. If you do not
        agree, please do not use the site.
      </p>

      <h2>Use of the site</h2>
      <p>
        You may use this site for lawful purposes only. You agree not to misuse
        it, attempt to disrupt it, or access it in any way that could damage or
        impair its availability to others.
      </p>

      <h2>Intellectual property</h2>
      <p>
        All content on this site — including text, design, logos, and graphics —
        is owned by Reganticstack or its licensors and is protected by applicable
        intellectual property laws. You may not reproduce or redistribute it
        without our written permission.
      </p>

      <h2>Enquiries and proposals</h2>
      <p>
        Information on this site is for general purposes and does not constitute
        a binding offer. Any engagement between you and Reganticstack will be
        governed by a separate written agreement that sets out scope, pricing,
        and deliverables.
      </p>

      <h2>No warranties</h2>
      <p>
        The site is provided &ldquo;as is&rdquo; without warranties of any kind.
        We do not guarantee that it will be uninterrupted, error-free, or that
        any information on it is complete or current.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, Reganticstack is not liable for
        any indirect, incidental, or consequential damages arising from your use
        of this site.
      </p>

      <h2>Third-party links</h2>
      <p>
        This site may link to third-party websites. We are not responsible for
        the content or practices of those sites.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms from time to time. Continued use of the site
        after changes are posted constitutes acceptance of the updated terms.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Email{" "}
        <a href="mailto:hello@reganticstack.net">hello@reganticstack.net</a>.
      </p>
    </LegalPage>
  );
}
