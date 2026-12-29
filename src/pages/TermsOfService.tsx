import LegalPageLayout from "@/components/LegalPageLayout";
import { Link } from "react-router-dom";

const TermsOfService = () => (
  <LegalPageLayout title="Terms of Service">
    <section className="space-y-3">
      <h2 className="font-heading text-2xl font-semibold text-foreground">1. Acceptance of these terms</h2>
      <p>
        By using this website, you agree to these Terms of Service. If you do not agree, please do not use
        the website or the donation interface.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="font-heading text-2xl font-semibold text-foreground">2. Website purpose</h2>
      <p>
        This website presents the activities, initiatives, contact information, and community restoration
        work of the Powai Lake Rejuvenation Forum. Its material is intended to inform the public and support
        participation in lake-restoration efforts.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="font-heading text-2xl font-semibold text-foreground">3. Donations</h2>
      <p>
        The website provides an optional online-donation interface for contributions in Indian rupees.
        Donations are processed through Razorpay after you enter an amount and complete checkout. The
        interface currently allows up to ₹1,00,000 per transaction.
      </p>
      <p>
        A payment may be subject to validation and verification by the payment provider and the website's
        backend. The website does not promise that every payment method or transaction will succeed. This
        repository does not publish a separate refund, cancellation, or tax-receipt policy.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="font-heading text-2xl font-semibold text-foreground">4. Acceptable use</h2>
      <p>
        You agree not to misuse the website, interfere with its operation, attempt unauthorized access, or
        use the donation interface for fraudulent or unlawful transactions.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="font-heading text-2xl font-semibold text-foreground">5. Information and availability</h2>
      <p>
        The Forum aims to keep published information useful and accurate, but the website is provided on an
        as-available basis. Restoration plans, events, initiatives, and external arrangements may change
        without advance notice. The website should not replace professional, legal, environmental,
        financial, or safety advice where that advice is needed.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="font-heading text-2xl font-semibold text-foreground">6. Third-party services</h2>
      <p>
        External services linked or used by the website, including Razorpay and Supabase, are subject to
        their own terms and availability. Your use of such services is separate from your use of this
        website.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="font-heading text-2xl font-semibold text-foreground">7. Changes to these terms</h2>
      <p>
        These terms may be revised to reflect changes to the website or the services it provides. The
        current terms will appear on this page with an updated date.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="font-heading text-2xl font-semibold text-foreground">8. Questions</h2>
      <p>
        Questions about these terms can be raised through the contact or location information published on
        the main website.
      </p>
    </section>

    <p>
      Related: <Link to="/privacy-policy" className="text-primary underline underline-offset-4">Privacy Policy</Link>.
    </p>
  </LegalPageLayout>
);

export default TermsOfService;
