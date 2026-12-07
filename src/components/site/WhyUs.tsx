import { Check, ArrowUpRight } from "lucide-react";
import { useLanguage } from "./Language";
const features = [
  [
    "People, not a process maze.",
    "प्रक्रिया होइन, प्रत्यक्ष संवाद।",
    "Talk directly to the specialists building your product and growing your brand.",
    "तपाईंको उत्पादन र ब्रान्डमा काम गर्ने विशेषज्ञसँग सिधै कुरा गर्नुहोस्।",
  ],
  [
    "Clear from day one.",
    "पहिलो दिनदेखि स्पष्ट।",
    "Transparent scopes, honest pricing, and progress you can actually see.",
    "स्पष्ट कार्यक्षेत्र, पारदर्शी मूल्य र देखिने प्रगति।",
  ],
  [
    "Built here. Ready for anywhere.",
    "यहाँ निर्मित। विश्वका लागि तयार।",
    "Local understanding meets modern engineering. No shortcuts, no agency theatrics.",
    "स्थानीय बुझाइ र आधुनिक निर्माण। अनावश्यक जटिलता बिना।",
  ],
];
export default function WhyUs() {
  const { t } = useLanguage();
  return (
    <section id="why" className="section container why-layout">
      <div>
        <div className="eyebrow">
          04 / {t("THE CODIFYTECH DIFFERENCE", "CODIFYTECH को विशेषता")}
        </div>
        <h2>
          {t("Small team.", "सानो टिम।")}
          <br />
          {t("Shared ambition.", "साझा लक्ष्य।")}
          <br />
          <span className="text-primary">{t("Full commitment.", "पूर्ण प्रतिबद्धता।")}</span>
        </h2>
        <p className="why-intro">
          {t(
            "We’re not here to sell you more technology. We’re here to make the right technology work for you.",
            "हामी थप प्रविधि बेच्न होइन, सही प्रविधिलाई तपाईंका लागि उपयोगी बनाउन यहाँ छौँ।",
          )}
        </p>
        <a href="#team" className="text-action">
          {t("Meet the people behind it", "हाम्रो टिमलाई भेट्नुहोस्")}
          <ArrowUpRight size={18} />
        </a>
      </div>
      <div className="why-features">
        {features.map(([title, np, desc, npDesc]) => (
          <div className="why-feature" key={title}>
            <span className="check-icon">
              <Check size={19} />
            </span>
            <div>
              <h3>{t(title ?? "", np ?? "")}</h3>
              <p>{t(desc ?? "", npDesc ?? "")}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
