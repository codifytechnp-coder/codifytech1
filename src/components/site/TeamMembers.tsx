
import { useLanguage } from "./Language";

const team = [
  {
    name: "Aisha Neupane",
    role: "Managing Director",
    np: "प्रबन्ध निर्देशक",
    image: "/images/team/aisha.png",
    linkedin: "https://www.linkedin.com/in/aisha-neupane-3b82a4283/",
  },
  {
    name: "Saugat Ghimire",
    role: "Sales and Marketing Executive",
    np: "बिक्री तथा मार्केटिङ कार्यकारी",
    image: "/images/team/saugat.png",
    linkedin: "https://www.linkedin.com/in/saugat-ghimire-5b7372221/",
  },
  {
    name: "Prashis Tiruwa",
    role: "Tech Lead",
    np: "प्राविधिक प्रमुख",
    image: "/images/team/prashis.png",
    linkedin: "https://www.linkedin.com/in/prashis-tiruwa-9433a0300/",
  },
];

export default function TeamMembers() {
  const { t } = useLanguage();

  return (
    <section id="team" className="team-section">
      <div className="container section">
        <div className="team-heading">
          <div className="eyebrow">
            05 / {t("TEAM MEMBERS", "हाम्रो टिम")}
          </div>

          <h2>
            {t(
              "Good people. Great things.",
              "राम्रो टिम। उत्कृष्ट काम।"
            )}
          </h2>

          <p>
            {t(
              "Different strengths. One shared vision to turn possibility into progress.",
              "फरक क्षमता। सम्भावनालाई प्रगतिमा बदल्ने एउटै लक्ष्य।"
            )}
          </p>
        </div>

        <div className="team-pyramid">
          {team.map((person, i) => {
            const content = (
              <>
                <div className="portrait">
                  <img
                    src={person.image}
                    alt={`${person.name} — ${person.role}`}
                    loading="lazy"
                    style={{
                      objectFit: "cover",
                      objectPosition: "top center",
                    }}
                  />
                </div>

                <h3>{person.name}</h3>

                <p>{t(person.role, person.np)}</p>
              </>
            );

            return person.linkedin ? (
              <a
                className={`team-person tactile person-${i}`}
                key={person.name}
                href={person.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${person.name} — LinkedIn`}
              >
                {content}
              </a>
            ) : (
              <div
                className={`team-person person-${i}`}
                key={person.name}
              >
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
