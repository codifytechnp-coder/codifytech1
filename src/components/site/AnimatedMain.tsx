import { useEffect, useRef, type ReactNode } from "react";

/** Content stays visible without JavaScript; motion is added only after hydration. */
export default function AnimatedMain({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const main = ref.current;
    if (!main || !window.IntersectionObserver) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const animations: Animation[] = [];
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (preference.matches) continue;
        animations.push(entry.target.animate(
          [{ opacity: 0, translate: "0 24px" }, { opacity: 1, translate: "0 0" }],
          { duration: 650, easing: "cubic-bezier(0.2, 0.7, 0.2, 1)" },
        ));
      }
    }, { threshold: 0.12 });
    main.querySelectorAll(
      ".hero-content > *, .partner-label, .section-heading, .service-item, .project-item, .why-layout > div:not(.why-features), .why-feature, .team-heading, .team-person, .contact-layout > div, .contact-form, .project-page > *",
    ).forEach((element) => observer.observe(element));
    const stopMotion = () => {
      if (preference.matches) animations.forEach((animation) => animation.cancel());
    };
    preference.addEventListener("change", stopMotion);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      preference.removeEventListener("change", stopMotion);
    };
  }, []);
  return <main ref={ref} className={className}>{children}</main>;
}