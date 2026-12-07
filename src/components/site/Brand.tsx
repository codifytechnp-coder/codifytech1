import logoAsset from "@/assets/codifytech-logo.png.asset.json";

export function Brand({ slogan = false }: { slogan?: boolean }) {
  return (
    <a href="/#top" className="brand" aria-label="CodifyTech home">
      <img className="brand-logo" src={logoAsset.url} width={390} height={307} alt="" />
      <span>
        <span className="brand-name">
          Codify<span>Tech</span>
          <span className="brand-dot">.</span>
        </span>
        {slogan && <span className="brand-slogan">Decode your tech problem into solutions</span>}
      </span>
    </a>
  );
}
