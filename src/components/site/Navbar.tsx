import { useState } from "react";
import { ArrowUpRight, Menu, X, Globe2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Brand } from "./Brand";
import { useLanguage } from "./Language";
export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const links = [
    ["services", t("Services", "सेवाहरू")],
    ["work", t("Our work", "हाम्रा काम")],
    ["why", t("Why us", "हामी किन")],
    ["team", t("Our team", "हाम्रो टिम")],
  ];
  return (
    <header className="site-header">
      <nav className="container navigation">
        <Brand slogan />
        <div className="desktop-links">
          {links.map(([id, label]) => (
            <a key={id} href={`/#${id}`}>
              {label}
            </a>
          ))}
        </div>
        <div className="nav-actions">
          <div className="language-switch" aria-label="Language">
            <Globe2 size={15} />
            <Button
              variant="ghost"
              size="sm"
              aria-pressed={language === "en"}
              onClick={() => setLanguage("en")}
            >
              EN
            </Button>
            <span>/</span>
            <Button
              variant="ghost"
              size="sm"
              aria-pressed={language === "np"}
              onClick={() => setLanguage("np")}
            >
              नेपाली
            </Button>
          </div>
          <Button asChild variant="hero" className="nav-cta">
            <a href="/#contact">
              {t("Let’s talk", "कुरा गरौँ")}
              <ArrowUpRight />
            </a>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-menu-button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </nav>
      {open && (
        <div className="mobile-links">
          {links.map(([id, label]) => (
            <a key={id} href={`/#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href="/#contact" onClick={() => setOpen(false)}>
            {t("Let’s talk", "कुरा गरौँ")}
          </a>
        </div>
      )}
    </header>
  );
}
