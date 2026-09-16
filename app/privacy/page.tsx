import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy - Kita',
  description: 'Privacy Policy for Kita — From maybes to memories.',
};

export default function PrivacyPolicy() {
  return (
    <div className="bg-[#0e3c39] text-white min-h-screen">
      <div className="max-w-4xl mx-auto px-6 sm:px-10 py-16">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center text-[#ED6D24] hover:underline mb-10 text-sm font-medium"
        >
          &larr; Back to Home
        </Link>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl font-bold mb-4">Privacy Policy</h1>
        <p className="text-sm text-gray-400 mb-12">
          Effective Date: January 1, 2025 &nbsp;|&nbsp; Last Updated: September 16, 2026
        </p>

        {/* Intro */}
        <div className="space-y-6 text-base leading-relaxed text-gray-200">
          <p>
            Welcome to Kita (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;). Your privacy matters to us. This Privacy Policy
            explains how we collect, use, disclose, and safeguard your information when you use our
            mobile application, website, and related services (collectively, the &quot;Service&quot;).
          </p>
          <p>
            By using the Service, you agree to the collection and use of information in accordance
            with this policy. If you do not agree, please discontinue use of the Service.
          </p>

          {/* Section 1 */}
          <Section title="1. Information We Collect">
            <p>We may collect the following types of information:</p>
            <SubSection title="a. Personal Information">
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Name, email address, phone number, and date of birth</li>
                <li>Profile photo and bio</li>
                <li>Location data (with your permission)</li>
              </ul>
            </SubSection>
            <SubSection title="b. Usage Data">
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Pages viewed, features used, and interaction patterns within the app</li>
                <li>Device type, operating system, browser type, and IP address</li>
                <li>Time and date of your visits</li>
              </ul>
            </SubSection>
            <SubSection title="c. User-Generated Content">
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Posts, comments, messages, and media you share on the platform</li>
                <li>Hangout plans, reviews, and community interactions</li>
              </ul>
            </SubSection>
          </Section>

          {/* Section 2 */}
          <Section title="2. How We Use Your Information">
            <p>We use the information we collect to:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Provide, maintain, and improve the Service</li>
              <li>Personalize your experience and connect you with like-minded people</li>
              <li>Process transactions and send related information (e.g., confirmations, receipts)</li>
              <li>Send administrative messages, updates, and security alerts</li>
              <li>Monitor and analyze usage trends to enhance functionality</li>
              <li>Detect, prevent, and address fraud, abuse, and technical issues</li>
              <li>Comply with legal obligations</li>
            </ul>
          </Section>

          {/* Section 3 */}
          <Section title="3. Sharing Your Information">
            <p>
              We do <strong>not</strong> sell your personal information. We may share information with:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>
                <strong>Other Users:</strong> Information you make visible on your profile or within
                hangouts is visible to other participants as necessary for the Service to function.
              </li>
              <li>
                <strong>Service Providers:</strong> Third-party vendors who perform services on our
                behalf (e.g., hosting, analytics).
              </li>
              <li>
                <strong>Legal Compliance:</strong> When required by law, regulation, or valid legal
                process.
              </li>
              <li>
                <strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale
                of assets, with appropriate notice.
              </li>
            </ul>
          </Section>

          {/* Section 4 */}
          <Section title="4. Location Data">
            <p>
              Kita uses your location to help you discover nearby hangouts, events, and community
              activities. You can control location sharing through your device settings. If you
              disable location services, some features of the Service may not function properly.
            </p>
          </Section>

          {/* Section 5 */}
          <Section title="5. Data Security">
            <p>
              We implement commercially reasonable administrative, technical, and physical security
              measures to protect your personal information. However, no method of transmission over
              the Internet or electronic storage is 100% secure, and we cannot guarantee absolute
              security.
            </p>
          </Section>

          {/* Section 6 */}
          <Section title="6. Data Retention">
            <p>
              We retain your personal information only for as long as necessary to fulfill the
              purposes described in this policy, unless a longer retention period is required or
              permitted by law. When your account is deleted, we will remove your personal data
              within a reasonable timeframe, except where retention is required for legal or
              legitimate business purposes.
            </p>
          </Section>
{/* Section 7 */}
          <Section title="7. Your Rights and Choices">
            <p>Depending on your location, you may have the right to:</p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Access, correct, or delete your personal information</li>
              <li>Object to or restrict certain processing of your data</li>
              <li>Withdraw consent at any time (where processing is based on consent)</li>
              <li>Data portability — request a copy of your data in a structured format</li>
              <li>Opt out of marketing communications</li>
            </ul>
            <p className="mt-2">
              To exercise these rights, please contact us at{' '}
              <a
                href="mailto:privacy@thekita.com"
                className="text-[#ED6D24] underline hover:text-[#ff8a50]"
              >
                privacy@thekita.com
              </a>
              .
            </p>
          </Section>

          {/* Section 8 */}
          <Section title="8. Children&apos;s Privacy">
            <p>
              The Service is not intended for individuals under the age of 18. We do not knowingly
              collect personal information from children under 18. If we become aware that we have
              collected such information, we will take steps to delete it promptly.
            </p>
          </Section>

          {/* Section 9 */}
          <Section title="9. Third-Party Links">
            <p>
              The Service may contain links to third-party websites or services. We are not
              responsible for the privacy practices of those third parties. We encourage you to
              review the privacy policies of any third-party service you access through Kita.
            </p>
          </Section>

          {/* Section 10 */}
          <Section title="10. Cookies and Tracking Technologies">
            <p>
              We use cookies and similar tracking technologies to enhance your experience, analyze
              usage, and assist in our marketing efforts. You can manage cookie preferences through
              your browser settings. Disabling cookies may affect certain functionalities of the
              Service.
            </p>
          </Section>

          {/* Section 11 */}
          <Section title="11. International Data Transfers">
            <p>
              Your information may be transferred to and processed in countries other than your own.
              We ensure that appropriate safeguards are in place for such transfers, in compliance
              with applicable data protection laws.
            </p>
          </Section>

          {/* Section 12 */}
          <Section title="12. Changes to This Policy">
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any
              material changes by posting the new policy on this page and updating the &quot;Last
              Updated&quot; date. Your continued use of the Service after changes are posted
              constitutes your acceptance of the updated policy.
            </p>
          </Section>

          {/* Section 13 */}
          <Section title="13. Contact Us">
            <p>
              If you have any questions or concerns about this Privacy Policy, please contact us:
            </p>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>
                Email:{' '}
                <a
                  href="mailto:privacy@thekita.com"
                  className="text-[#ED6D24] underline hover:text-[#ff8a50]"
                >
                  privacy@thekita.com
                </a>
              </li>
              <li>
                Website:{' '}
                <a
                  href="https://thekita.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ED6D24] underline hover:text-[#ff8a50]"
                >
                  thekita.com
                </a>
              </li>
            </ul>
          </Section>
          </div>
      </div>
    </div>
  );
}

/* ---------- Helper Components ---------- */

function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="pt-8 border-t border-white/10">
      <h2 className="text-2xl font-semibold text-white mb-3">{title}</h2>
      <div className="text-gray-200 leading-relaxed">{children}</div>
    </div>
  );
}

function SubSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="mt-4">
      <h3 className="text-lg font-medium text-white">{title}</h3>
      <div className="text-gray-200 leading-relaxed">{children}</div>
    </div>
  );
}