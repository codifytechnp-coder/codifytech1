import { ArrowUpRight, ArrowDownRight, MoveDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero from "@/assets/code-sculpture.png";
import { useLanguage } from "./Language";

export default function Hero() {
  const { t } = useLanguage();
  return (
    <section id="top" className="hero">
      <img
        className="hero-image"
        src={hero}
        alt="Custom silver and emerald glass code-bracket sculpture"
      />
      <div className="hero-scrim" aria-hidden="true" />
      <div className="container hero-content">
        <div className="eyebrow">
          <span className="status-dot" />
          {t("BUILT IN NEPAL. BUILT FOR WHAT’S NEXT.", "नेपालबाट। नयाँ सम्भावनाका लागि।")}
        </div>
        <h1>
          {t("Digital solutions.", "डिजिटल समाधान।")}
          <br />
          <span>{t("Human potential.", "मानवीय सम्भावना।")}</span>
        </h1>
        <p>
          {t(
            "We build purposeful software, grow ambitious brands, and train the next generation of tech talent. One team. Real possibilities.",
            "हामी प्रभावकारी सफ्टवेयर बनाउँछौँ, ब्रान्डको विकास गर्छौँ र नयाँ पुस्तालाई प्रविधिमा दक्ष बनाउँछौँ। एउटै टिम। अनेक सम्भावना।",
          )}
        </p>
        <div className="hero-actions">
          <Button asChild variant="hero" size="lg">
            <a href="#contact">
              {t("Start a conversation", "कुराकानी सुरु गरौँ")}
              <ArrowUpRight />
            </a>
          </Button>
          <a href="#work" className="text-action">
            {t("Explore our work", "हाम्रा काम हेर्नुहोस्")}
            <ArrowDownRight size={18} />
          </a>
        </div>
        <div className="hero-footnote">
          <span className="mini-mark">&lt;/&gt;</span>
          <span>
            {t("Decode your tech problem into solutions", "प्रविधिका चुनौतीलाई समाधानमा बदलौँ")}
          </span>
        </div>
      </div>
      <div className="container hero-bottom">
        <span>01 — {t("ENGINEERED WITH INTENT", "उद्देश्यसहितको निर्माण")}</span>
        <a href="#services" aria-label="Explore services">
          <MoveDown size={17} />
        </a>
        <span>{t("NEPALGUNJ, NEPAL ↗", "नेपालगन्ज, नेपाल ↗")}</span>
      </div>
    </section>
  );
}
