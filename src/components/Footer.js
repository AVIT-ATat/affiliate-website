'use client'

import Link from 'next/link'

import { useState } from 'react'

export default function Footer() {
  const [showTerms, setShowTerms] = useState(false);
  const handleConsultationClick = (e) => {
    e.preventDefault()
    window.dispatchEvent(new CustomEvent('toggle-inquiry-form'))
  }

  const [showPrivacy, setShowPrivacy] = useState(false);

  return (
    <>
      {/* Privacy Policy Modal */}
      {showPrivacy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowPrivacy(false)} aria-hidden="true" />
          <div className="relative z-10 w-full max-w-lg mx-auto p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800">
            <button
              onClick={() => setShowPrivacy(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-500 dark:text-gray-300 dark:hover:text-gray-100"
              aria-label="Close Privacy Policy"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">Privacy Policy</h2>
            <div className="text-gray-700 dark:text-gray-300 text-sm space-y-3 max-h-[70vh] overflow-y-auto pr-2">
              <div className="mb-1">
                <span className="block font-semibold">Effective Date:</span> 23/07/2025<br/>
                <span className="block font-semibold">Last Updated:</span> 23/07/2025
              </div>
              <p><span className="font-semibold">Avance IT Pty Ltd</span> ("Avance IT", "we", "us", "our") is committed to protecting your privacy. This Privacy Policy outlines how we collect, use, store, and disclose your personal information in accordance with the Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs).</p>
              <p>By accessing our website or engaging with our services, you consent to the practices described in this Privacy Policy.</p>

              <h3 className="font-bold mt-4">1. Who We Are</h3>
              <p>Avance IT is a Sydney-based business offering professional website design, development, and social media management services to clients across various industries. Depending on the scope of services, we may work with clients that operate in industries where personal or sensitive information is handled.</p>

              <h3 className="font-bold mt-4">2. Information We Collect</h3>
              <p>We may collect the following types of personal and business information:</p>
              <ul className="list-disc ml-6">
                <li><span className="font-semibold">2.1. Information You Provide Directly</span>
                  <ul className="list-disc ml-6">
                    <li>Full name and contact details (email, phone number, postal address)</li>
                    <li>Business name, ABN/ACN, and other identifiers</li>
                    <li>Website content, logos, and branding materials</li>
                    <li>Social media account access details (if granted for management purposes)</li>
                    <li>Payment or billing information</li>
                    <li>Any correspondence or feedback you provide</li>
                  </ul>
                </li>
                <li><span className="font-semibold">2.2. Information Collected Automatically</span>
                  <ul className="list-disc ml-6">
                    <li>IP address and browser type</li>
                    <li>Device information and access timestamps</li>
                    <li>Website usage statistics (via cookies and analytics tools)</li>
                  </ul>
                </li>
                <li><span className="font-semibold">2.3. Information From Third Parties</span>
                  <ul className="list-disc ml-6">
                    <li>Publicly available information (e.g. from your business website or social media)</li>
                    <li>Referrals or affiliate partners</li>
                  </ul>
                </li>
              </ul>

              <h3 className="font-bold mt-4">3. Use of Personal Information</h3>
              <ul className="list-disc ml-6">
                <li>Provide website development and social media management services</li>
                <li>Communicate with you regarding your project or account</li>
                <li>Customise our services to meet your business needs</li>
                <li>Process payments and issue invoices</li>
                <li>Improve our website functionality and customer service</li>
                <li>Fulfil legal and contractual obligations</li>
                <li>Market our services (with your consent, where applicable)</li>
              </ul>

              <h3 className="font-bold mt-4">4. Handling of Sensitive Information</h3>
              <ul className="list-disc ml-6">
                <li>It will be handled with the utmost confidentiality</li>
                <li>Access will be restricted to only those who require it for service delivery</li>
                <li>It will not be shared without your explicit written consent, unless required by law</li>
              </ul>

              <h3 className="font-bold mt-4">5. Disclosure of Information to Third Parties</h3>
              <ul className="list-disc ml-6">
                <li>Our employees, contractors, and trusted service providers (e.g. cloud storage, email providers)</li>
                <li>Legal, accounting, or professional advisors</li>
                <li>Government agencies or regulators (if required by law)</li>
                <li>We will never sell your personal information.</li>
                <li>All third parties with whom we share data are expected to comply with privacy laws and confidentiality obligations.</li>
              </ul>

              <h3 className="font-bold mt-4">6. International Data Transfers</h3>
              <p>Although we are based in Australia, some of our technology providers (e.g. hosting services or SaaS platforms) may store data overseas. We ensure that any international data transfers comply with the Privacy Act and are subject to appropriate safeguards.</p>

              <h3 className="font-bold mt-4">7. Data Security</h3>
              <ul className="list-disc ml-6">
                <li>Secure servers and encrypted data storage</li>
                <li>Role-based access controls</li>
                <li>Regular data backups</li>
                <li>Staff training on data privacy and confidentiality</li>
              </ul>
              <p>Despite our best efforts, no system is 100% secure. If a data breach occurs that is likely to cause serious harm, we will notify affected parties in accordance with the Notifiable Data Breaches scheme.</p>

              <h3 className="font-bold mt-4">8. Data Retention</h3>
              <p>We retain personal information for as long as necessary to fulfill the purpose for which it was collected, or to comply with legal and regulatory requirements.</p>
              <p>At your request, we will securely delete or de-identify personal information that is no longer needed, unless we are required by law to retain it.</p>

              <h3 className="font-bold mt-4">9. Your Rights and Choices</h3>
              <p>Under the Australian Privacy Principles, you have the right to:</p>
              <ul className="list-disc ml-6">
                <li>Access your personal information</li>
                <li>Correct inaccurate or outdated information</li>
                <li>Withdraw your consent (where applicable)</li>
                <li>Lodge a complaint about how your information is handled</li>
              </ul>
              <p>To exercise any of the above rights, please contact us using the details below.</p>

              <h3 className="font-bold mt-4">10. Cookies and Website Analytics</h3>
              <p>We use cookies and third-party analytics tools (e.g. Google Analytics) to understand user behaviour and improve our site. You may disable cookies via your browser settings, but this may affect website functionality.</p>

              <h3 className="font-bold mt-4">11. Links to External Websites</h3>
              <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices of external sites. We recommend reviewing their privacy policies before sharing personal information.</p>

              <h3 className="font-bold mt-4">12. Changes to This Policy</h3>
              <p>We may update this Privacy Policy from time to time to reflect changes to our practices or legal requirements. The updated version will be posted on our website with a revised "Last Updated" date.</p>

              <h3 className="font-bold mt-4">13. Contact Us</h3>
              <p>If you have any questions, concerns, or complaints about this Privacy Policy or the way we handle your personal information, please contact:</p>
              <div className="ml-4">
                <div>Avance IT Pty Ltd</div>
                <div>Sydney, New South Wales, Australia</div>
                <div>📧 <a href="mailto:engage-us@avanceit.com.au" className="underline">engage-us@avanceit.com.au</a></div>
                <div>🌐 <a href="https://www.avanceit.com.au" target="_blank" rel="noopener noreferrer" className="underline">www.avanceit.com.au</a></div>
              </div>
              <p>If you are not satisfied with our response, you may contact the Office of the Australian Information Commissioner (OAIC) at <a href="https://www.oaic.gov.au" target="_blank" rel="noopener noreferrer" className="underline">www.oaic.gov.au</a>.</p>
            </div>
          </div>
        </div>
      )}

      {/* Terms & Conditions Modal */}
      {showTerms && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowTerms(false)} aria-hidden="true" />
          <div className="relative z-10 w-full max-w-lg mx-auto p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-2xl border border-gray-100 dark:border-gray-800">
            <button
              onClick={() => setShowTerms(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-500 dark:text-gray-300 dark:hover:text-gray-100"
              aria-label="Close Terms & Conditions"
            >
              <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h2 className="text-2xl font-bold mb-2 text-gray-900 dark:text-gray-100">Terms &amp; Conditions</h2>
            <div className="text-gray-700 dark:text-gray-300 text-sm space-y-3 max-h-[70vh] overflow-y-auto pr-2">
              <div className="mb-1">
                <span className="block font-semibold">Effective Date:</span> 23 July 2025<br/>
                <span className="block font-semibold">Last Updated:</span> 23 July 2025
              </div>
              <p>These Terms and Conditions ("Terms") govern your use of the website and services provided by Avance IT Pty Ltd ("Avance IT", "we", "us", or "our"). By accessing our website or engaging our services, you agree to be bound by these Terms. If you do not agree with any part of these Terms, you must not use our services.</p>

              <h3 className="font-bold mt-4">1. Services We Provide</h3>
              <p>Avance IT offers website design, website development, and social media management services to businesses across all industries. Our services may include, but are not limited to:</p>
              <ul className="list-disc ml-6">
                <li>Custom website creation and design</li>
                <li>Hosting configuration and domain setup</li>
                <li>Social media strategy, content creation, and posting</li>
                <li>SEO fundamentals and analytics integration</li>
                <li>Ongoing site maintenance and updates (if agreed)</li>
              </ul>
              <p>The specific services and deliverables will be outlined in a formal proposal, quote, or agreement before project commencement.</p>

              <h3 className="font-bold mt-4">2. Client Responsibilities</h3>
              <p>To enable us to provide our services effectively, you agree to:</p>
              <ul className="list-disc ml-6">
                <li>Provide accurate and timely information, content, and approvals</li>
                <li>Ensure all materials supplied to Avance IT (including logos, images, or copy) are owned by you or appropriately licensed</li>
                <li>Respond promptly to communication and requests for input during the project lifecycle</li>
                <li>Ensure you have the authority to act on behalf of the business or entity engaging us</li>
              </ul>
              <p>You are responsible for the content of your website and social media platforms. We are not liable for any content you publish using our services.</p>

              <h3 className="font-bold mt-4">3. Intellectual Property</h3>
              <h4 className="font-semibold mt-2">3.1. Ownership</h4>
              <p>All intellectual property developed by us, including custom design, code, and digital assets, remains the property of Avance IT until full payment is received.</p>
              <p>Upon full payment, the intellectual property of bespoke design and development work will be transferred to you unless otherwise stated in writing.</p>
              <h4 className="font-semibold mt-2">3.2. Third-Party Assets</h4>
              <p>We may use open-source or licensed third-party software, plugins, or frameworks in your project. Ownership of these remains with the original providers, and their usage is subject to their licensing terms.</p>

              <h3 className="font-bold mt-4">4. Payment Terms</h3>
              <p>All fees and payment milestones will be agreed upon in writing prior to commencement.</p>
              <ul className="list-disc ml-6">
                <li>Invoices are payable within the timeframe specified (usually 7 or 14 days unless otherwise agreed).</li>
                <li>Failure to pay on time may result in project delays, temporary suspension of services, or additional late fees.</li>
                <li>Final deliverables (e.g. full website access or handover of social credentials) may be withheld until payment is received in full.</li>
              </ul>

              <h3 className="font-bold mt-4">5. Revisions and Scope</h3>
              <p>Unless otherwise stated, each project includes a reasonable number of revisions. Significant scope changes or additions requested after project commencement may incur additional costs and affect timelines. We will always communicate this clearly and seek your approval before proceeding.</p>

              <h3 className="font-bold mt-4">6. Hosting, Domains &amp; Third-Party Services</h3>
              <p>If we assist with registering a domain name or setting up hosting, the ownership of the domain will be assigned to you. We may use third-party services for hosting, email, or analytics. While we take care in recommending providers, we are not responsible for service outages, data loss, or technical failures caused by third-party systems.</p>

              <h3 className="font-bold mt-4">7. Warranties and Disclaimers</h3>
              <p>We strive to provide high-quality services and error-free outcomes. However, due to the nature of web technologies and third-party tools, we do not guarantee uninterrupted or error-free performance.</p>
              <p>You acknowledge that the performance of your website or social media presence may depend on factors beyond our control, including changes in search engine algorithms, hosting performance, and your own use of the platform.</p>
              <p>Our services are provided on an “as-is” basis to the fullest extent permitted by law.</p>

              <h3 className="font-bold mt-4">8. Limitation of Liability</h3>
              <p>To the extent permitted by law, Avance IT will not be liable for any indirect, incidental, special, or consequential loss, including loss of profits, data, or business opportunities arising from the use of our services.</p>
              <p>Our total liability for any claim related to the services provided is limited to the amount you have paid us for those services.</p>

              <h3 className="font-bold mt-4">9. Confidentiality</h3>
              <p>We respect your confidentiality. Any sensitive information shared with us in the course of the project will be kept confidential and only used to deliver the agreed-upon services.</p>

              <h3 className="font-bold mt-4">10. Termination</h3>
              <p>Either party may terminate a service agreement by providing written notice. In such cases:</p>
              <ul className="list-disc ml-6">
                <li>Work completed up to the termination date will be invoiced</li>
                <li>Any deposits or prepayments may be non-refundable, depending on the stage of the project</li>
                <li>Upon termination, access to any platforms, websites, or services we manage may be revoked unless otherwise agreed</li>
              </ul>

              <h3 className="font-bold mt-4">11. Privacy</h3>
              <p>Your personal information will be handled in accordance with our Privacy Policy (linked on our website). By using our services, you consent to the collection and use of your information as described there.</p>

              <h3 className="font-bold mt-4">12. Governing Law</h3>
              <p>These Terms are governed by the laws of New South Wales, Australia. Any disputes arising under or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts of New South Wales.</p>

              <h3 className="font-bold mt-4">13. Changes to Terms</h3>
              <p>We reserve the right to update these Terms at any time. Changes will be published on our website with an updated effective date. Continued use of our services after any changes constitutes acceptance of the revised Terms.</p>

              <h3 className="font-bold mt-4">14. Contact Us</h3>
              <p>For questions regarding these Terms, please contact us at:</p>
              <div className="ml-4">📧 <a href="mailto:engage-us@avanceit.com.au" className="underline">engage-us@avanceit.com.au</a></div>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Avance IT</h3>
            <p className="text-gray-400 text-sm">
              Empowering businesses with innovative IT solutions and digital transformation strategies.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  className="text-gray-400 hover:text-white transition-colors focus:outline-none"
                  onClick={() => {
                    setShowPrivacy(true);
                    setShowTerms(false);
                  }}
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  type="button"
                  className="text-gray-400 hover:text-white transition-colors focus:outline-none"
                  onClick={() => {
                    setShowTerms(true);
                    setShowPrivacy(false);
                  }}
                >
                  Terms & Conditions
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-start">
                <svg className="w-5 h-5 text-gray-400 mr-2 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                </svg>
                <span>Sydney, Australia</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-gray-400 mr-2 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                <span>engage-us@avanceit.com.au</span>
              </li>
              <li className="flex items-center mt-1">
                <a href="https://www.instagram.com/_avanceit/" target="_blank" rel="noopener noreferrer" className="flex items-center hover:text-primary transition-colors">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <rect width="20" height="20" x="2" y="2" rx="5" strokeWidth="2" stroke="currentColor" fill="none"/>
                    <circle cx="12" cy="12" r="5" strokeWidth="2" stroke="currentColor" fill="none"/>
                    <circle cx="17" cy="7" r="1.2" fill="currentColor"/>
                  </svg>
                  <span>Instagram</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Avance IT. All rights reserved.
          </p>
          <p className="text-xs text-gray-500 mt-2">Powered by <span className="font-bold text-gray-500">Avance IT</span></p>
        </div>
      </div>
    </footer>
    </>
  )
}
