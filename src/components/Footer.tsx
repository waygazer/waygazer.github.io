import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";

const Footer = () => (
  <footer className="bg-gradient-hero text-primary-foreground py-12">
    <div className="container mx-auto px-4">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <img
            src={logo}
            alt="PLRF Logo"
            className="h-12 w-12 shrink-0 rounded-full object-cover border-2 border-lake-pale/60 bg-lake-deep"
            loading="lazy"
          />
          <div>
            <p className="font-heading font-bold text-lg">Powai Lake Rejuvenation Forum</p>
            <p className="text-lake-pale/70 text-xs">Restoring Mumbai's Urban Oasis</p>
          </div>
        </div>
        <div className="text-center md:text-right">
          <nav className="flex items-center justify-center md:justify-end gap-4 mb-2" aria-label="Legal">
            <Link to="/privacy-policy" className="text-xs text-lake-pale/80 hover:text-primary-foreground underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
            <Link to="/terms-of-service" className="text-xs text-lake-pale/80 hover:text-primary-foreground underline-offset-4 hover:underline">
              Terms of Service
            </Link>
          </nav>
          <p className="text-lake-pale/70 text-xs">
            Domain: powailake.in &middot; Supported by Concerned Citizens
          </p>
          <p className="text-lake-pale/50 text-xs mt-1">
            &copy; {new Date().getFullYear()} Powai Lake Rejuvenation Forum. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;
