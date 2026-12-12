"use client";

import "./SectorsWeServe.scss";

const SectorsAdventCalendar = ({ sectors = [] }) => {
  return (
    <section className="advent-sectors">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="section-header">
              <h3 className="section-title">Sectors We Serve</h3>
            </div>

            <div className="advent-board">
              {sectors.map((sector, idx) => {
                const Icon = sector.icon;
                const num = String(idx + 1).padStart(2, "0");

                return (
                  <div
                    key={idx}
                    className="advent-tile"
                    tabIndex={0}
                    aria-label={`${sector.name} — hover or focus to open`}
                  >
                    {/* What's hidden behind the door */}
                    <div className="advent-reveal">
                      <Icon className="advent-reveal-icon" strokeWidth={1.6} />
                      <span className="advent-reveal-name">{sector.name}</span>
                    </div>

                    {/* The swinging door */}
                    <div className="advent-door">
                      <div className="advent-face advent-face-front">
                        <span className="advent-num">{num}</span>
                        <span className="advent-bricks" />
                      </div>
                      <div className="advent-face advent-face-back">
                        <span className="advent-bricks" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectorsAdventCalendar;
