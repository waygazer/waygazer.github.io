import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import Footer from "@/components/Footer";
import logo from "@/assets/logo.png";

type LegalPageLayoutProps = {
  title: string;
  children: React.ReactNode;
};

const LegalPageLayout = ({ title, children }: LegalPageLayoutProps) => (
  <div className="min-h-screen flex flex-col bg-background">
    <header className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="PLRF Logo" className="h-10 w-10 rounded-full" />
          <span className="font-heading font-bold text-primary">Powai Lake Rejuvenation Forum</span>
        </Link>
        <Link to="/" className="hidden sm:inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary">
          <ArrowLeft className="h-4 w-4" />
          Back to website
        </Link>
      </div>
    </header>

    <main className="flex-1">
      <article className="container mx-auto max-w-3xl px-4 py-12 md:py-16">
        <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">{title}</h1>
        <p className="text-sm text-muted-foreground mb-10">Last updated: December 29, 2026</p>
        <div className="space-y-8 text-foreground/85 leading-relaxed">{children}</div>
      </article>
    </main>
    <Footer />
  </div>
);

export default LegalPageLayout;
