import { Globe2, Code2, ChartNoAxesCombined, GraduationCap, ArrowUpRight } from "lucide-react";
import { useLanguage } from "./Language";
const services = [
  {
    icon: Globe2,
    title: "Web Development",
    np: "वेब विकास",
    desc: "Distinctive websites and e-commerce experiences. Fast, intuitive, and built to turn visitors into customers.",
    npDesc: "तीव्र, सहज र ग्राहक जोड्ने आकर्षक वेबसाइट तथा ई-कमर्स अनुभव।",
    tags: "WEBSITES / E-COMMERCE / UI & UX",
  },
  {
    icon: Code2,
    title: "Software & App Solutions",
    np: "सफ्टवेयर तथा एप समाधान",
    desc: "Custom tools that work the way you do. From business platforms to mobile apps, engineered to scale.",
    npDesc: "तपाईंको कामसँग मिल्ने कस्टम सफ्टवेयर, बिजनेस प्लेटफर्म र मोबाइल एप।",
    tags: "CUSTOM SOFTWARE / MOBILE / API",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Digital Growth",
    np: "डिजिटल विकास",
    desc: "SEO, digital marketing, and Meta Ads that connect your brand with the right people. More than impressions.",
    npDesc: "सही ग्राहकसँग जोड्ने SEO, डिजिटल मार्केटिङ र Meta Ads अभियान।",
    tags: "SEO / META ADS / SOCIAL MEDIA",
  },
  {
    icon: GraduationCap,
    title: "Professional Trainings",
    np: "व्यावसायिक तालिम",
    desc: "Real skills. Real projects. Hands-on, mentor-led training that takes you from curious to career-ready.",
    npDesc: "व्यावहारिक परियोजना र अनुभवी प्रशिक्षकसँग करियरका लागि आवश्यक सीप सिक्नुहोस्।",
    tags: "DEVELOPMENT / DESIGN / MARKETING",
  },
];
export default function Services() {
  const { t } = useLanguage();
  return (
    <section id="services" className="section container">
      <div className="section-heading">
        <div>
          <div className="eyebrow">02 / {t("WHAT WE DO", "हाम्रा सेवाहरू")}</div>
          <h2>
            {t("From a bold idea", "नयाँ सोचबाट")}
            <br />
            {t("to a better reality.", "राम्रो परिणामसम्म।")}
          </h2>
        </div>
        <p>
          {t(
            "Technology, creativity, and practical know-how. Everything your next chapter needs, under one roof.",
            "प्रविधि, सिर्जनशीलता र व्यावहारिक ज्ञान। तपाईंको नयाँ यात्राका लागि सबै सेवा एउटै ठाउँमा।",
          )}
        </p>
      </div>
      <div className="services-grid">
        {services.map((s, i) => (
          <a className="service-item tactile" href="#contact" key={s.title}>
            <div className="service-top">
              <s.icon size={27} strokeWidth={1.6} />
              <span className="item-number">0{i + 1}</span>
            </div>
            <h3>
              {t(s.title, s.np)}
              <ArrowUpRight size={20} />
            </h3>
            <p>{t(s.desc, s.npDesc)}</p>
            <span className="service-tags">{s.tags}</span>
          </a>
        ))}
      </div>
      <div className="services-note">
        <span>{t("Have a challenge that doesn’t fit a box?", "फरक चुनौती छ?")}</span>
        <a href="#contact">
          {t("Let’s figure it out together", "सँगै समाधान खोजौँ")}
          <ArrowUpRight size={16} />
        </a>
        <span className="consulting-note">
          {t("IT consulting, minus the complexity.", "जटिलता बिनाको IT परामर्श।")}
        </span>
      </div>
    </section>
  );
}
