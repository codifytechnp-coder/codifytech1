import { useEffect, useRef } from "react";
import { useLanguage } from "./Language";
import pulchokimai from "@/assets/pulchokimai.png.asset.json";

// Demo partner list: add, remove, or replace entries/images here as needed.
type PartnerItem = {
  name: string;
  kind: string;
  symbol: string;
  logoSrc?: string;
};

const PARTNERS: PartnerItem[] = [
  { name: "Pulchokimai", kind: "pulchokimai", symbol: "", logoSrc: pulchokimai.url },
  { name: "eSewa", kind: "esewa", symbol: "e" },
  { name: "Khalti", kind: "khalti", symbol: "◈" },
  { name: "fonepay", kind: "fonepay", symbol: "◈" },
  { name: "connectIPS", kind: "connectips", symbol: "↗" },
  { name: "IME Pay", kind: "ime", symbol: "◈" },
  { name: "Nepal Telecom", kind: "telecom", symbol: "✳" },
];

export default function Partners() {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frameId = 0;
    let lastTime = performance.now();
    let offset = 0;
    const speedPxPerSec = 55;

    const getCycleWidth = () => {
      const firstGroup = track.querySelector<HTMLElement>(".marquee-group");
      if (firstGroup && firstGroup.getBoundingClientRect().width > 0) {
        return firstGroup.getBoundingClientRect().width;
      }
      return track.scrollWidth / 3;
    };

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      const cycleWidth = getCycleWidth();
      if (!pausedRef.current && cycleWidth > 0) {
        offset += speedPxPerSec * dt;
        while (offset >= cycleWidth) {
          offset -= cycleWidth;
        }
        track.style.transform = `translate3d(${-offset}px, 0, 0)`;
      }

      frameId = requestAnimationFrame(step);
    };

    frameId = requestAnimationFrame(step);

    return () => cancelAnimationFrame(frameId);
  }, []);

  return (
    <section className="partners">
      <div className="container partner-label">
        <span className="eyebrow">{t("TRUSTED PARTNERS", "विश्वसनीय साझेदारहरू")}</span>
        <span>{t("Connected to a stronger ecosystem.", "बलियो डिजिटल समुदायसँग जोडिएका।")}</span>
      </div>
      <div
        className="marquee-mask"
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={() => {
          pausedRef.current = false;
        }}
      >
        <div ref={trackRef} className="marquee-track">
          {[0, 1, 2].map((copy) => (
            <div className="marquee-group" key={copy} aria-hidden={copy > 0}>
              {PARTNERS.map((partner) => (
                <span key={`${copy}-${partner.name}`} className={`partner-wordmark ${partner.kind}`}>
                  {partner.logoSrc ? (
                    <img
                      src={partner.logoSrc}
                      alt={`${partner.name} logo`}
                      className="partner-logo-img"
                    />
                  ) : (
                    <span className="partner-symbol">{partner.symbol}</span>
                  )}
                   {!partner.logoSrc && partner.name}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
