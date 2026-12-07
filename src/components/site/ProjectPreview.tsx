import { ArrowUpRight, ShoppingBag, BarChart3, BookOpen } from "lucide-react";
export function ProjectPreview({ kind }: { kind: string }) {
  return (
    <div className={`project-preview preview-${kind}`} aria-hidden="true">
      {kind === "commerce" ? (
        <div className="mock-commerce">
          <div className="mock-nav">
            HIMALAYAN
            <span>
              SHOP &nbsp; ABOUT &nbsp; <ShoppingBag size={9} />
            </span>
          </div>
          <div className="mock-store-title">
            A little closer
            <br />
            to nature.
          </div>
          <span className="mock-pill">EXPLORE THE COLLECTION ↗</span>
          <div className="product-shape product-one" />
          <div className="product-shape product-two" />
          <span className="mock-caption">CONSIDERED GOODS. EVERYDAY LIVING.</span>
        </div>
      ) : kind === "finance" ? (
        <div className="mock-finance">
          <aside>
            <span className="mock-fin-logo">f.</span>
            <div />
            <div />
            <div />
            <div />
          </aside>
          <div className="mock-fin-main">
            <div className="mock-fin-heading">
              Overview <span>↗</span>
            </div>
            <small>Total balance</small>
            <strong>
              NPR 248,500<span>↗ 12.8%</span>
            </strong>
            <div className="mock-chart">
              {[28, 44, 36, 59, 48, 76, 67, 90, 81, 106, 96, 127].map((n, i) => (
                <span key={i} className={`bar bar-${i}`} data-height={n} />
              ))}
            </div>
            <div className="mock-fin-bottom">
              <BarChart3 size={12} />
              Your finances, in focus.
            </div>
          </div>
        </div>
      ) : (
        <div className="mock-learning">
          <div className="mock-learning-nav">
            <BookOpen size={12} />
            learnloop<span>Learn something new ↗</span>
          </div>
          <div className="learning-heading">
            Small steps.
            <br />
            <em>Big possibilities.</em>
          </div>
          <div className="learning-courses">
            <span>
              &lt;/&gt;<small>Development</small>
            </span>
            <span>
              Aa<small>Design</small>
            </span>
            <span>
              <ArrowUpRight />
              <small>Marketing</small>
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
