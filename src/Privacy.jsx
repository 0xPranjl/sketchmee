import React from "react";
import "./About.css"; // place in same folder

export default function Privacy(){
  return (
    <div className="privacy-container">
      <h1 className="privacy-title">Privacy Policy</h1>

      <p className="privacy-intro">
        At <strong>Sketchmee</strong>, we respect your privacy and are committed to protecting the personal information you share with us.
        This Privacy Policy explains what data we collect, how we use it, who we share it with, and your rights regarding your personal information.
      </p>

      <section>
        <h2>1. Information We Collect</h2>
        <p>We collect information directly from you, from your use of the platform, and from third-party services:</p>
        <ul>
          <li><strong>Account information:</strong> name, email, password (hashed), profile details.</li>
          <li><strong>Order information:</strong> shipping address, billing address, order history, preferences.</li>
          <li><strong>Payment information:</strong> payment token or transaction reference (we do not store full card details).</li>
          <li><strong>Artwork and reference files:</strong> images, text, or files you upload for commissions.</li>
          <li><strong>Usage data:</strong> IP address, device identifiers, browser type, pages visited, and analytics data.</li>
        </ul>
      </section>

      <section>
        <h2>2. How We Use Your Information</h2>
        <ul>
          <li>To process and fulfill orders, coordinate with artists, and arrange shipment.</li>
          <li>To provide customer support and respond to inquiries.</li>
          <li>To improve our services, personalize user experience, and analyze platform usage.</li>
          <li>To communicate transactional messages, updates, and promotional content (only if you opt in).</li>
          <li>To comply with legal obligations and prevent fraud or abuse.</li>
        </ul>
      </section>

      <section>
        <h2>3. Legal Basis for Processing (where applicable)</h2>
        <p>
          For users in applicable jurisdictions, we process personal data based on the performance of a contract (order fulfillment), consent (marketing communications),
          legal obligations, and our legitimate interests (platform security and improvements).
        </p>
      </section>

      <section>
        <h2>4. Sharing & Third Parties</h2>
        <p>We share your information only when necessary and with trusted partners:</p>
        <ul>
          <li><strong>Artists:</strong> We share order details and reference files with the artist assigned to your commission.</li>
          <li><strong>Payment processors:</strong> For payment authorization and settlement (we use tokenization; card data is handled by the gateway).</li>
          <li><strong>Shipping partners:</strong> For delivery and tracking purposes.</li>
          <li><strong>Service providers:</strong> Analytics, email providers, and other vendors who help operate the platform under contract.</li>
          <li><strong>Legal requests:</strong> When required by law, regulation, or valid legal process.</li>
        </ul>
        <p>We do not sell personal data to third-party data brokers.</p>
      </section>

      <section>
        <h2>5. Data Retention</h2>
        <p>
          We retain personal data as long as necessary to fulfill the purposes described (orders, disputes, legal obligations). Typical retention periods:
        </p>
        <ul>
          <li>Order & transaction records: 3–7 years (subject to local law).</li>
          <li>Account information: until account deletion or inactivity as required by law.</li>
          <li>Support records: up to 2 years or as needed for dispute resolution.</li>
        </ul>
      </section>

      <section>
        <h2>6. Your Rights</h2>
        <p>Depending on your jurisdiction, you may have the right to:</p>
        <ul>
          <li>Access the personal data we hold about you.</li>
          <li>Request correction of inaccurate data.</li>
          <li>Request deletion of your data (subject to legal exceptions).</li>
          <li>Object to or restrict processing in certain cases.</li>
          <li>Withdraw consent for marketing communications.</li>
        </ul>
        <p>To exercise these rights, contact <a href="mailto:ceo@sketchmee.in" className="link">privacy@sketchmee.example</a>. We may need to verify your identity before responding.</p>
      </section>

      <section>
        <h2>7. Security</h2>
        <p>
          We implement reasonable technical and organizational measures to protect personal data against loss, theft, and unauthorized access. However, no
          system is completely secure — please exercise caution when sharing sensitive information.
        </p>
      </section>

      <section>
        <h2>8. Cookies & Tracking</h2>
        <p>
          We use cookies and similar technologies to operate the site, remember preferences, and analyze usage. You can manage cookie preferences via your browser settings.
          For advertising cookies or tracking, we will obtain consent where required.
        </p>
      </section>

      <section>
        <h2>9. Children</h2>
        <p>
          Our services are not directed to children under 13 (or the applicable minimum age). We do not knowingly collect personal information from children without parental consent.
          If you believe a child provided us with personal data, contact us and we will take steps to remove it.
        </p>
      </section>

      <section>
        <h2>10. International Transfers</h2>
        <p>
          As a global platform, we may transfer data to countries outside your jurisdiction for processing (e.g., artist location, cloud providers). We take steps to protect data
          during such transfers, including contract clauses and appropriate safeguards.
        </p>
      </section>

      <section>
        <h2>11. Changes to this Policy</h2>
        <p>
          We may update this Privacy Policy to reflect changes in our practices or legal requirements. We will post the revised policy with the effective date. Continued use after changes constitutes acceptance.
        </p>
      </section>

      <section>
        <h2>12. Contact</h2>
        <p>
          For privacy-related requests or questions, please contact:
          <br />
          <strong>Email:</strong> <a href="mailto:privacy@sketchmee.example" className="link">privacy@sketchmee.example</a>
          <br />
          <strong>Address:</strong> Near Vishvavidyalay metro station Delhi 152 chauhan patti
        </p>
      </section>

      <footer className="privacy-footer">
        <p>© {new Date().getFullYear()} Sketchmee All rights reserved.</p>
      </footer>
    </div>
  );
};

