import { ArrowUpRight } from "lucide-react";
import { Brand } from "./Brand";
import { useLanguage } from "./Language";
import { contactEmail } from "@/lib/site-content";
import SocialLinks from "./SocialLinks";
export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <Brand slogan />
            <p>
              {t(
                "Purposeful technology. Practical skills.",
                "उद्देश्यपूर्ण प्रविधि। व्यावहारिक सीप।",
              )}
              <br />
              {t(
                "Built in Nepalgunj. Made for possibility.",
                "नेपालगन्जबाट। नयाँ सम्भावनाका लागि।",
              )}
            </p>
          </div>
          <div className="footer-links">
            <a href="/#services">{t("Services", "सेवाहरू")}</a>
            <a href="/#work">{t("Our work", "हाम्रा काम")}</a>
            <a href="/#team">{t("Our team", "हाम्रो टिम")}</a>
            <a href="/#contact">
              {t("Get in touch", "सम्पर्क गर्नुहोस्")}
              <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="footer-office">
            <span className="eyebrow">{t("FIND US", "हाम्रो ठेगाना")}</span>
            <p>
              New Buspark, Nepalgunj
              <br />
              {t("Banke, Nepal", "बाँके, नेपाल")}
            </p>
            <a href={`mailto:${contactEmail}`}>
              <span>{contactEmail.split("@")[0]}<wbr />@{contactEmail.split("@")[1]}</span>
              <ArrowUpRight size={14} className="shrink-0" />
            </a>
            <SocialLinks />
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 CodifyTech. {t("All rights reserved.", "सर्वाधिकार सुरक्षित।")}</span>
          <span>
            {t("A little code. A lot of care.", "थोरै कोड। धेरै लगन।")}
            <span className="text-primary"> &lt;/&gt;</span>
          </span>
          <a href="/#top">{t("Back to top", "माथि जानुहोस्")} ↑</a>
        </div>
      </div>
    </footer>
  );
}
