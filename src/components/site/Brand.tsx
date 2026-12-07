
export function Brand({ slogan = false }: { slogan?: boolean }) {
  return (
    <a href="/#top" className="brand" aria-label="CodifyTech home">
      <img
        className="brand-logo"
        src="/images/codifytech-logo.webp"
        width={390}
        height={307}
        alt="CodifyTech Logo"
      />

      <span>
        <span className="brand-name">
          Codify<span>Tech</span>
          <span className="brand-dot">.</span>
        </span>

        {slogan && (
          <span className="brand-slogan">
            Decode your tech problem into solutions
          </span>
        )}
      </span>
    </a>
  );
}
