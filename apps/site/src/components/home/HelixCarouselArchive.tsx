import { CREATIVE_REELS } from "@/data/tzolkin-experience";

/**
 * Archived Stage 03 3D Helical Video Tunnel.
 * Preserved intact so the 6-card helical reel carousel can be restored anytime.
 */
export function HelixCarouselArchive() {
  return (
    <section
      className="section-tunnel"
      id="tunnel"
      aria-label="3D creative reel tunnel"
    >
      <div className="tunnel-sticky">
        <div className="tunnel-layout">
          <div className="tunnel-viewport" aria-label="3D creative reel tunnel">
            <div className="helix-stage" id="helix-stage">
              {CREATIVE_REELS.map((reel) => (
                <article
                  key={reel.index}
                  className="card3"
                  data-index={reel.index}
                  data-creative-type={reel.title}
                  data-creative-desc={reel.description}
                >
                  <video
                    className="reel-video"
                    src={reel.videoSrc}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                  />
                  <div className="reel-placeholder">
                    <div className="reel-frame" aria-hidden="true" />
                    <div className="reel-meta-top">
                      <span className="tz-tabular">{reel.slotLabel}</span>
                      <span>9:16</span>
                    </div>
                    <div className="reel-center-group">
                      <svg
                        className="reel-play-icon"
                        viewBox="0 0 48 48"
                        width={48}
                        height={48}
                        fill="none"
                        aria-hidden="true"
                      >
                        <rect
                          x={1}
                          y={1}
                          width={46}
                          height={46}
                          stroke="currentColor"
                          strokeWidth={1.25}
                        />
                        <polygon points="20,16 33,24 20,32" fill="currentColor" />
                      </svg>
                      <div className="reel-center-mark">
                        {reel.placeholderLabel}
                      </div>
                      <span className="reel-path">{reel.videoSrc}</span>
                    </div>
                    <div className="reel-meta-bottom">
                      <span>REPLACE WITH VIDEO</span>
                      <span className="tz-tabular">1080×1920</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <aside
            className="reel-type-panel"
            id="reel-type-panel"
            aria-live="polite"
          >
            <div className="reel-type-stack">
              {CREATIVE_REELS.map((reel) => (
                <div
                  key={reel.index}
                  className="reel-type-item"
                  data-index={reel.index}
                  aria-hidden={reel.index === 0 ? "false" : "true"}
                >
                  <h2 className="reel-type-title">{reel.title}</h2>
                  <p className="t2 reel-type-desc">{reel.description}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
