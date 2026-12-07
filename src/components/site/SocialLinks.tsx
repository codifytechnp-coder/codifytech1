import { Facebook, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { socialLinks } from "@/lib/site-content";

const FACEBOOK_URL = "https://www.facebook.com/codifytech.np";

function SocialIcon({ name }: { name: string }) {
  if (name === "Facebook") return <Facebook aria-hidden="true" />;
  if (name === "Instagram") return <Instagram aria-hidden="true" />;
  if (name === "LinkedIn") return <Linkedin aria-hidden="true" />;
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M16.6 3c.3 2.4 1.6 3.9 4 4.1v3.2a8.4 8.4 0 0 1-4-1.2v6.6a5.8 5.8 0 1 1-5-5.8v3.3a2.6 2.6 0 1 0 1.8 2.5V3h3.2Z" />
    </svg>
  );
}

export default function SocialLinks() {
  return (
    <nav className="social-links" aria-label="Social media">
      {socialLinks.map((link) => {
        const href = link.name === "Facebook" ? FACEBOOK_URL : link.url;
        return (
          <Button asChild variant="outline" size="icon" key={link.name}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              title={link.name}
            >
              <SocialIcon name={link.name} />
            </a>
          </Button>
        );
      })}
    </nav>
  );
}
