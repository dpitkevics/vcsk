import { Metadata } from 'next';
import { Header } from '@/components/shared/header';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy Policy for Vibe Coding Starter Kit. Learn how we collect, use, and protect your personal information.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background-dark">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <h1 className="text-4xl font-black tracking-tight text-white mb-4">
            Privacy Policy
          </h1>
          <p className="text-gray-400 mb-12">
            Last updated: January 11, 2026
          </p>

          <div className="prose prose-invert prose-gray max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Introduction</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Pitkevics IT Services (&quot;we&quot;, &quot;us&quot;, or &quot;our&quot;), operating as Vibe Coding Starter Kit, 
                is committed to protecting your privacy. This Privacy Policy explains how we collect, use, 
                disclose, and safeguard your information when you visit our website vibecodingstarterkit.io 
                and purchase our products.
              </p>
              <p className="text-gray-300 leading-relaxed">
                We are a company registered in Norway and comply with the General Data Protection Regulation 
                (GDPR) and Norwegian data protection laws.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. Information We Collect</h2>
              
              <h3 className="text-xl font-semibold text-white mb-3">2.1 Information You Provide</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                When you purchase our products or contact us, we may collect:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>Name and email address</li>
                <li>Billing information (processed securely by Stripe)</li>
                <li>Communications you send to us</li>
              </ul>

              <h3 className="text-xl font-semibold text-white mb-3">2.2 Information Collected Automatically</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                When you visit our website, we may automatically collect:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Device information (browser type, operating system)</li>
                <li>IP address and approximate location</li>
                <li>Pages visited and time spent on our website</li>
                <li>Referring website or source</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. How We Use Your Information</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We use the information we collect to:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Process your purchases and deliver products</li>
                <li>Send purchase confirmations and product updates</li>
                <li>Respond to your inquiries and support requests</li>
                <li>Improve our website and products</li>
                <li>Comply with legal obligations</li>
                <li>Detect and prevent fraud</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Legal Basis for Processing (GDPR)</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Under the GDPR, we process your personal data based on the following legal grounds:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li><strong className="text-white">Contract:</strong> Processing necessary to fulfill our contract with you (e.g., delivering purchased products)</li>
                <li><strong className="text-white">Legitimate Interest:</strong> Processing necessary for our legitimate business interests (e.g., improving our services)</li>
                <li><strong className="text-white">Legal Obligation:</strong> Processing necessary to comply with legal requirements</li>
                <li><strong className="text-white">Consent:</strong> Where you have given explicit consent (e.g., marketing communications)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">5. Third-Party Services</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We use the following third-party services that may process your data:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li><strong className="text-white">Stripe:</strong> Payment processing (PCI-DSS compliant)</li>
                <li><strong className="text-white">Resend:</strong> Email delivery</li>
                <li><strong className="text-white">Vercel:</strong> Website hosting</li>
                <li><strong className="text-white">Google Analytics:</strong> Website analytics (anonymized)</li>
              </ul>
              <p className="text-gray-300 leading-relaxed mt-4">
                These services have their own privacy policies and are GDPR-compliant.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">6. Data Retention</h2>
              <p className="text-gray-300 leading-relaxed">
                We retain your personal data only for as long as necessary to fulfill the purposes 
                outlined in this policy, unless a longer retention period is required by law. 
                Purchase records are retained for accounting purposes as required by Norwegian law 
                (typically 5 years).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">7. Your Rights (GDPR)</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                Under the GDPR, you have the following rights:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li><strong className="text-white">Right of Access:</strong> Request a copy of your personal data</li>
                <li><strong className="text-white">Right to Rectification:</strong> Request correction of inaccurate data</li>
                <li><strong className="text-white">Right to Erasure:</strong> Request deletion of your data (&quot;right to be forgotten&quot;)</li>
                <li><strong className="text-white">Right to Restriction:</strong> Request limitation of processing</li>
                <li><strong className="text-white">Right to Data Portability:</strong> Receive your data in a portable format</li>
                <li><strong className="text-white">Right to Object:</strong> Object to processing based on legitimate interests</li>
                <li><strong className="text-white">Right to Withdraw Consent:</strong> Withdraw consent at any time</li>
              </ul>
              <p className="text-gray-300 leading-relaxed mt-4">
                To exercise these rights, contact us at hello@vibecodingstarterkit.io.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">8. International Data Transfers</h2>
              <p className="text-gray-300 leading-relaxed">
                Your data may be transferred to and processed in countries outside the European Economic 
                Area (EEA). When this occurs, we ensure appropriate safeguards are in place, including 
                Standard Contractual Clauses approved by the European Commission.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">9. Cookies</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We use cookies and similar technologies to:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Remember your preferences</li>
                <li>Understand how you use our website</li>
                <li>Improve your browsing experience</li>
              </ul>
              <p className="text-gray-300 leading-relaxed mt-4">
                You can control cookies through your browser settings. Disabling cookies may affect 
                website functionality.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">10. Security</h2>
              <p className="text-gray-300 leading-relaxed">
                We implement appropriate technical and organizational measures to protect your personal 
                data against unauthorized access, alteration, disclosure, or destruction. All payment 
                information is processed securely through Stripe and is never stored on our servers.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">11. Children&apos;s Privacy</h2>
              <p className="text-gray-300 leading-relaxed">
                Our services are not directed to individuals under 18 years of age. We do not knowingly 
                collect personal data from children. If you become aware that a child has provided us 
                with personal data, please contact us.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">12. Changes to This Policy</h2>
              <p className="text-gray-300 leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any changes 
                by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date. 
                Continued use of our services after changes constitutes acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">13. Contact Us</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                If you have questions about this Privacy Policy or wish to exercise your rights, 
                please contact us:
              </p>
              <div className="bg-surface rounded-lg p-6 border border-white/10">
                <p className="text-white font-semibold mb-2">Pitkevics IT Services</p>
                <p className="text-gray-300">Operating as: Vibe Coding Starter Kit</p>
                <p className="text-gray-300">Email: hello@vibecodingstarterkit.io</p>
                <p className="text-gray-300">Country: Norway</p>
              </div>
              <p className="text-gray-300 leading-relaxed mt-4">
                You also have the right to lodge a complaint with the Norwegian Data Protection 
                Authority (Datatilsynet) if you believe your rights have been violated.
              </p>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
