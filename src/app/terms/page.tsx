import { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/shared/header';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms of Service for Vibe Coding Starter Kit. Read our terms and conditions for using our products and services.',
};

export default function TermsOfServicePage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background-dark">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <h1 className="text-4xl font-black tracking-tight text-white mb-4">
            Terms of Service
          </h1>
          <p className="text-gray-400 mb-12">
            Last updated: January 11, 2026
          </p>

          <div className="prose prose-invert prose-gray max-w-none space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">1. Agreement to Terms</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                These Terms of Service (&quot;Terms&quot;) constitute a legally binding agreement between you 
                and Pitkevics IT Services, operating as Vibe Coding Starter Kit (&quot;Company&quot;, &quot;we&quot;, &quot;us&quot;, 
                or &quot;our&quot;), a company registered in Norway.
              </p>
              <p className="text-gray-300 leading-relaxed">
                By accessing our website at vibecodingstarterkit.io or purchasing our products, you agree 
                to be bound by these Terms. If you disagree with any part of these Terms, you may not 
                access our website or purchase our products.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">2. Products and Services</h2>
              
              <h3 className="text-xl font-semibold text-white mb-3">2.1 Description</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Vibe Coding Starter Kit is a software development toolkit and boilerplate code package 
                designed to help users build web applications. The product includes source code, 
                documentation, templates, and related digital materials.
              </p>

              <h3 className="text-xl font-semibold text-white mb-3">2.2 Delivery</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Upon successful payment, you will receive access to the product via email or through 
                our designated delivery method. Digital products are delivered electronically and 
                are available immediately after purchase.
              </p>

              <h3 className="text-xl font-semibold text-white mb-3">2.3 Updates</h3>
              <p className="text-gray-300 leading-relaxed">
                Your purchase includes access to future updates of the product at no additional cost. 
                We reserve the right to modify the scope and frequency of updates at our discretion.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">3. License Grant</h2>
              
              <h3 className="text-xl font-semibold text-white mb-3">3.1 License Scope</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                Upon purchase, we grant you a non-exclusive, non-transferable, perpetual license to:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>Use the product to create unlimited personal and commercial projects</li>
                <li>Modify the source code for your own use</li>
                <li>Use the product for client work and freelance projects</li>
              </ul>

              <h3 className="text-xl font-semibold text-white mb-3">3.2 Restrictions</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                You may NOT:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Resell, redistribute, or share the product with others</li>
                <li>Create derivative products for sale that compete with Vibe Coding Starter Kit</li>
                <li>Share your license or access credentials with third parties</li>
                <li>Remove or alter any copyright notices or attributions</li>
                <li>Use the product in any way that violates applicable laws</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">4. Payments and Pricing</h2>
              
              <h3 className="text-xl font-semibold text-white mb-3">4.1 Pricing</h3>
              <p className="text-gray-300 leading-relaxed mb-4">
                All prices are displayed on our website and are subject to change without notice. 
                Prices are in USD unless otherwise stated. Any applicable taxes (including VAT for 
                EU customers) will be calculated at checkout.
              </p>

              <h3 className="text-xl font-semibold text-white mb-3">4.2 Payment Processing</h3>
              <p className="text-gray-300 leading-relaxed">
                Payments are processed securely through Stripe. By making a purchase, you agree to 
                Stripe&apos;s terms of service. We do not store your payment card details on our servers.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">5. Refund Policy</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We offer a <strong className="text-white">30-day money-back guarantee</strong>. If you are not 
                satisfied with your purchase for any reason, you may request a full refund within 30 days 
                of your purchase date.
              </p>
              <p className="text-gray-300 leading-relaxed mb-4">
                To request a refund:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>Contact us at hello@vibecodingstarterkit.io</li>
                <li>Include your order number and the email used for purchase</li>
                <li>Refunds are processed within 5-10 business days</li>
              </ul>
              <p className="text-gray-300 leading-relaxed">
                Upon receiving a refund, your license to use the product is immediately revoked, and 
                you must delete all copies of the product in your possession.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">6. Intellectual Property</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                The product, including all source code, documentation, designs, and related materials, 
                is owned by Pitkevics IT Services and is protected by copyright and other intellectual 
                property laws.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Your purchase grants you a license to use the product as described in Section 3, but 
                does not transfer any ownership rights to you.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">7. Disclaimer of Warranties</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                The product is provided &quot;as is&quot; and &quot;as available&quot; without warranties of any kind, 
                either express or implied, including but not limited to:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>Merchantability or fitness for a particular purpose</li>
                <li>Non-infringement of third-party rights</li>
                <li>Uninterrupted or error-free operation</li>
                <li>Accuracy or completeness of content</li>
              </ul>
              <p className="text-gray-300 leading-relaxed">
                We do not warrant that the product will meet your specific requirements or that any 
                errors will be corrected.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">8. Limitation of Liability</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                To the maximum extent permitted by applicable law, Pitkevics IT Services shall not 
                be liable for any indirect, incidental, special, consequential, or punitive damages, 
                including but not limited to:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2 mb-4">
                <li>Loss of profits, revenue, or data</li>
                <li>Business interruption</li>
                <li>Cost of substitute products or services</li>
                <li>Any other commercial damages or losses</li>
              </ul>
              <p className="text-gray-300 leading-relaxed">
                Our total liability for any claims arising from or related to these Terms or the 
                product shall not exceed the amount you paid for the product.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">9. Indemnification</h2>
              <p className="text-gray-300 leading-relaxed">
                You agree to indemnify, defend, and hold harmless Pitkevics IT Services and its 
                officers, directors, employees, and agents from any claims, damages, losses, 
                liabilities, and expenses (including legal fees) arising from your use of the 
                product or violation of these Terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">10. User Conduct</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                When using our website and products, you agree not to:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Violate any applicable laws or regulations</li>
                <li>Infringe on the rights of others</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with the proper functioning of our website</li>
                <li>Use automated systems to access our website without permission</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">11. Third-Party Services</h2>
              <p className="text-gray-300 leading-relaxed">
                Our product may integrate with or require third-party services (such as Stripe, 
                Supabase, or Vercel). Your use of such services is subject to their respective 
                terms of service and privacy policies. We are not responsible for the availability 
                or functionality of third-party services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">12. Modifications to Terms</h2>
              <p className="text-gray-300 leading-relaxed">
                We reserve the right to modify these Terms at any time. We will notify users of 
                material changes by posting the updated Terms on our website and updating the 
                &quot;Last updated&quot; date. Your continued use of our products after such modifications 
                constitutes acceptance of the updated Terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">13. Termination</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                We may terminate or suspend your license immediately, without prior notice, if you 
                breach these Terms. Upon termination:
              </p>
              <ul className="list-disc list-inside text-gray-300 space-y-2">
                <li>Your license to use the product is revoked</li>
                <li>You must delete all copies of the product</li>
                <li>Provisions that by their nature should survive will remain in effect</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">14. Governing Law and Jurisdiction</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                These Terms shall be governed by and construed in accordance with the laws of Norway, 
                without regard to its conflict of law provisions.
              </p>
              <p className="text-gray-300 leading-relaxed">
                Any disputes arising from these Terms or your use of the product shall be subject 
                to the exclusive jurisdiction of the courts of Norway. However, for EU consumers, 
                mandatory consumer protection laws of your country of residence may also apply.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">15. Consumer Rights (EU/EEA)</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                If you are a consumer in the European Union or European Economic Area, you have 
                certain rights under EU consumer protection laws. These Terms do not affect your 
                statutory rights.
              </p>
              <p className="text-gray-300 leading-relaxed">
                For digital content, you acknowledge that by receiving immediate access to the 
                product upon purchase, you waive any right of withdrawal that may otherwise apply 
                under EU law. However, our 30-day refund policy provides equivalent or greater protection.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">16. Severability</h2>
              <p className="text-gray-300 leading-relaxed">
                If any provision of these Terms is found to be unenforceable or invalid, that 
                provision shall be modified to the minimum extent necessary to make it enforceable, 
                or if modification is not possible, shall be severed from these Terms. The remaining 
                provisions shall continue in full force and effect.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">17. Entire Agreement</h2>
              <p className="text-gray-300 leading-relaxed">
                These Terms, together with our <Link href="/privacy" className="text-primary hover:underline">Privacy Policy</Link>, 
                constitute the entire agreement between you and Pitkevics IT Services regarding 
                the use of our products and supersede any prior agreements.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">18. Contact Information</h2>
              <p className="text-gray-300 leading-relaxed mb-4">
                If you have any questions about these Terms, please contact us:
              </p>
              <div className="bg-surface rounded-lg p-6 border border-white/10">
                <p className="text-white font-semibold mb-2">Pitkevics IT Services</p>
                <p className="text-gray-300">Operating as: Vibe Coding Starter Kit</p>
                <p className="text-gray-300">Email: hello@vibecodingstarterkit.io</p>
                <p className="text-gray-300">Country: Norway</p>
              </div>
            </section>
          </div>
        </div>
      </main>
    </>
  );
}
