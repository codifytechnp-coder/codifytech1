import { useState } from "react";
import { ArrowUpRight, MapPin, Mail, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { contactEmail, createBriefMailto } from "@/lib/site-content";
import { useLanguage } from "./Language";
export default function Contact() {
  const { t } = useLanguage();
  const [prepared, setPrepared] = useState(false);
  return (
    <section id="contact" className="section container contact-layout">
      <div>
        <div className="eyebrow">06 / {t("LET’S MAKE IT HAPPEN", "अब सँगै सुरु गरौँ")}</div>
        <h2>
          {t("Your idea.", "तपाईंको सोच।")}
          <br />
          {t("Our next conversation.", "हाम्रो नयाँ कुराकानी।")}
        </h2>
        <p className="contact-intro">
          {t(
            "A new project, a growing business, or your first step into tech. We’d love to hear what’s on your mind.",
            "नयाँ परियोजना, बढ्दो व्यवसाय वा प्रविधिमा पहिलो कदम। तपाईंको सोच सुन्न हामी उत्साहित छौँ।",
          )}
        </p>
        <a
          className="contact-detail"
          href="https://www.google.com/maps/search/?api=1&query=New+Buspark+Nepalgunj"
          target="_blank"
          rel="noreferrer"
        >
          <MapPin />
          <span>
            <small>{t("COME SAY HELLO", "हामीलाई भेट्नुहोस्")}</small>New Buspark, Nepalgunj
          </span>
          <ArrowUpRight size={16} />
        </a>
        <a className="contact-detail" href={`mailto:${contactEmail}`}>
          <Mail />
          <span>
            <small>{t("DROP US A LINE", "इमेल गर्नुहोस्")}</small>{contactEmail}
          </span>
          <ArrowUpRight size={16} />
        </a>
      </div>
      <form
        className="contact-form"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          window.location.href = createBriefMailto({
            name: String(data.get("name") ?? ""),
            email: String(data.get("email") ?? ""),
            service: String(data.get("service") ?? ""),
            message: String(data.get("message") ?? ""),
          });
          setPrepared(true);
        }}
      >
        <div className="form-two">
          <label>
            {t("Your name", "तपाईंको नाम")}
            <input name="name" placeholder={t("Full name", "पूरा नाम")} required />
          </label>
          <label>
            {t("Email address", "इमेल ठेगाना")}
            <input type="email" name="email" placeholder="you@company.com" required />
          </label>
        </div>
        <label>
          {t("What can we help with?", "कुन सेवा चाहनुहुन्छ?")}
          <select name="service">
            <option value="Web Development">{t("Web Development", "वेब विकास")}</option>
            <option value="Software & App Development">
              {t("Software & App Development", "सफ्टवेयर तथा एप विकास")}
            </option>
            <option value="Digital Marketing & SEO">
              {t("Digital Marketing & SEO", "डिजिटल मार्केटिङ तथा SEO")}
            </option>
            <option value="Meta Ads & Social Media">Meta Ads & Social Media</option>
            <option value="Professional Trainings">
              {t("Professional Trainings", "व्यावसायिक तालिम")}
            </option>
            <option value="IT Consulting">{t("IT Consulting", "IT परामर्श")}</option>
          </select>
        </label>
        <label>
          {t("Tell us a little about it", "तपाईंको सोच बताउनुहोस्")}
          <textarea
            name="message"
            rows={4}
            placeholder={t(
              "The idea, the challenge, the big ambition…",
              "तपाईंको सोच, चुनौती वा लक्ष्य…",
            )}
            required
          />
        </label>
        <div className="form-bottom">
          <span>{t("Good things start with a hello.", "एउटा नमस्कारबाट राम्रो सुरुवात।")}</span>
          <Button variant="hero" size="lg" type="submit">
            {t("Email your brief", "इमेलमा पठाउनुहोस्")}
            <ArrowUpRight />
          </Button>
        </div>
        {prepared && (
          <p role="status" className="contact-status">
            <Check size={16} />
            {t(
              "Your email draft is ready. Send it from your email app to complete your enquiry.",
              "इमेल मस्यौदा तयार छ। आफ्नो इमेल एपबाट पठाएर सोधपुछ पूरा गर्नुहोस्।",
            )}
          </p>
        )}
      </form>
    </section>
  );
}
