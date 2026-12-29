import LegalPageLayout from "@/components/LegalPageLayout";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => (
  <LegalPageLayout title="Privacy Policy">
    <section className="space-y-3">
      <h2 className="font-heading text-2xl font-semibold text-foreground">1. Scope</h2>
      <p>
        This policy describes the information handled through this website for the Powai Lake Rejuvenation
        Forum. It covers the public website and the online donation interface that create or verify a
        Razorpay payment.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="font-heading text-2xl font-semibold text-foreground">2. Information handled by the website</h2>
      <p>
        Browsing the informational sections of the website does not require an account. The donation form
        asks for an optional name and a selected or entered donation amount in Indian rupees. If you choose
        to enter a name, the website sends it with the donation-order request.
      </p>
      <p>
        Payment details are handled when you complete the Razorpay checkout flow. The website also provides
        a payment reference to its verification service after a successful checkout response.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="font-heading text-2xl font-semibold text-foreground">3. Third-party services</h2>
      <p>
        The website uses Supabase functions for donation order creation and payment verification. It loads
        Razorpay Checkout for payment processing and Google Fonts for its typefaces. These services operate
        under their own privacy terms and may receive technical or payment information needed to provide
        their services.
      </p>
      <p>
        The repository does not include an analytics or advertising implementation. However, hosting,
        infrastructure, and third-party services may process technical information such as IP addresses
        according to their own systems.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="font-heading text-2xl font-semibold text-foreground">4. Your choices</h2>
      <p>
        Providing a name in the donation form is optional. You may leave that field blank. Your browser or
        device may allow you to block or restrict third-party resources and to control any cookies that
        services set.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="font-heading text-2xl font-semibold text-foreground">5. Retention and security</h2>
      <p>
        This repository does not define a final retention period or a database record of donations. The
        applicable retention practices of the hosting, backend, and payment providers should be reviewed
        in their documentation and in the site's final operating configuration.
      </p>
    </section>

    <section className="space-y-3">
      <h2 className="font-heading text-2xl font-semibold text-foreground">6. Questions and changes</h2>
      <p>
        Questions about this policy can be raised through the contact or location information published on
        the main website. This policy may be updated when the website or its data practices change. Please
        review the date above when visiting it again.
      </p>
    </section>

    <p>
      Related: <Link to="/terms-of-service" className="text-primary underline underline-offset-4">Terms of Service</Link>.
    </p>
  </LegalPageLayout>
);

export default PrivacyPolicy;
