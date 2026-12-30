import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for the AI Program by Brahmastack Technologies Pvt. Ltd. We collect enquiry details only to contact you about our training program in Jaipur.",
};

/**
 * Privacy policy for the AI Program enquiry form.
 * Contact details match the published site email and phone.
 * @author Cursor
 */
export default function PrivacyPage() {
  return (
    <article className="page-inner">
      <header className="page-header">
        <span className="sec-label">Legal</span>
        <h1 className="sec-title">Privacy policy</h1>
        <p className="lead">
          Privacy Policy: AI Program, Brahmastack Technologies Pvt. Ltd.
        </p>
      </header>

      <section className="page-block">
        <p>
          When you fill out our form, we collect your name, phone number and the
          answers you give us. We use this information only to contact you about
          our training program in Jaipur, by phone call or WhatsApp.
        </p>
      </section>

      <section className="page-block">
        <p>
          We do not sell your information. We share it only with the service
          providers we use to manage enquiries, or where the law requires it.
        </p>
      </section>

      <section className="page-block">
        <p>
          We keep your information only as long as we need it for your enquiry or
          enrolment. You can ask us to correct or delete it at any time.
        </p>
      </section>

      <section className="page-block">
        <h2>Contact</h2>
        <p>
          Email:{" "}
          <a href="mailto:contact@brahmastack.com">contact@brahmastack.com</a>
          <br />
          Phone: <a href="tel:+918107687699">+91 81076 87699</a>
        </p>
        <p>
          Address: 22, 23 Laxmi Vihar-F, Girdharipura, Jaipur, Rajasthan
        </p>
      </section>
    </article>
  );
}
