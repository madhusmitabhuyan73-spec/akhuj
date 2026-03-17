import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { Leaf, Menu, Search, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";
import LoginButton from "./LoginButton";

function Header() {
  const { totalItems } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: "Home", to: "/" },
    { label: "Shop", to: "/catalog" },
    { label: "Vegetables", to: "/catalog" },
    { label: "Accessories", to: "/catalog" },
    { label: "Bundles", to: "/catalog" },
    { label: "Admin", to: "/admin" },
  ];

  return (
    <header className="sticky top-0 z-50">
      <div
        className="text-center text-xs py-2 px-4 font-body"
        style={{
          backgroundColor: "oklch(0.41 0.07 47)",
          color: "oklch(0.98 0 0)",
        }}
      >
        🌿 Free shipping on orders over $50 &nbsp;|&nbsp; 100% Certified Organic
        &nbsp;|&nbsp; Farm-fresh delivery
      </div>
      <nav className="bg-background border-b border-border shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <Link
            to="/"
            className="flex items-center gap-2 group"
            data-ocid="nav.link"
          >
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Leaf className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-2xl font-bold text-primary tracking-tight">
              Akhuj
            </span>
          </Link>
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.to}
                  className="px-3 py-2 text-sm font-medium text-foreground/70 hover:text-primary transition-colors rounded-md hover:bg-secondary"
                  data-ocid="nav.link"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="hidden sm:flex"
              data-ocid="nav.search_input"
            >
              <Search className="h-4 w-4" />
            </Button>
            <LoginButton />
            <Link to="/cart" data-ocid="nav.link">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="h-5 w-5" />
                {totalItems > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-xs flex items-center justify-center font-bold">
                    {totalItems}
                  </span>
                )}
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              data-ocid="nav.toggle"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
        {mobileOpen && (
          <div className="md:hidden border-t border-border bg-background px-4 py-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="block py-2 text-sm font-medium text-foreground/70 hover:text-primary"
                onClick={() => setMobileOpen(false)}
                data-ocid="nav.link"
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}

function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(window.location.hostname);
  const socialLabels = ["f", "t", "in", "ig"];

  return (
    <footer
      style={{
        backgroundColor: "oklch(0.30 0.09 152)",
        color: "oklch(0.90 0.015 90)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center">
                <Leaf className="h-4 w-4 text-white" />
              </div>
              <span className="font-display text-2xl font-bold text-white">
                Akhuj
              </span>
            </div>
            <p className="text-sm opacity-70 leading-relaxed">
              Farm-fresh organic vegetables and accessories, delivered with care
              from our fields to your table.
            </p>
            <div className="flex gap-3 mt-4">
              {socialLabels.map((s) => (
                <button
                  key={s}
                  type="button"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-xs font-bold text-white transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold text-white mb-3">
              Quick Links
            </h4>
            <ul className="space-y-1.5 text-sm opacity-70">
              {(
                [
                  ["Home", "/"],
                  ["Shop", "/catalog"],
                  ["Vegetables", "/catalog"],
                  ["Accessories", "/catalog"],
                  ["Cart", "/cart"],
                ] as [string, string][]
              ).map(([label, href]) => (
                <li key={label}>
                  <Link
                    to={href}
                    className="hover:opacity-100 transition-opacity"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-display font-semibold text-white mb-3">
              Stay Fresh
            </h4>
            <p className="text-sm opacity-70 mb-3">
              Get seasonal updates and farm news.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-3 py-2 rounded-lg text-sm bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-1 focus:ring-white/40"
                data-ocid="footer.input"
              />
              <Button
                size="sm"
                className="bg-white text-primary hover:bg-white/90 font-semibold"
                data-ocid="footer.submit_button"
              >
                Join
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs opacity-50">
        © {year}. Built with ❤️ using{" "}
        <a
          href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:opacity-100"
        >
          caffeine.ai
        </a>
      </div>
    </footer>
  );
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
