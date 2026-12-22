export const Hero = (month, stats, edition = null) => `
  <section class="hero wrap" aria-labelledby="hero-title">
    <div class="hero-kicker"><span>SHUAMONE / GLOBAL AI SHOWCASE</span><span>Issue 01 / ${month.label}</span></div>
    <div class="hero-grid">
      <div>
        <p class="eyebrow">VISUAL-FIRST · EVIDENCE-DRIVEN</p>
        <h1 id="hero-title">See what<br><em>${edition?.model ?? 'AI'}</em><br>can create.</h1>
      </div>
      <div class="hero-copy">
        <p class="hero-question">Top 10 public works from one model edition.</p>
        <p>A living collection of AI-generated works, applications, experiments and model capabilities from around the world.</p>
        <button class="text-link" data-action="browse">Explore the gallery <span>↗</span></button>
      </div>
    </div>
    <div class="hero-footer">
      <div class="hero-date"><span class="dot"></span><strong>${month.label}</strong><span>Latest issue</span></div>
        <div class="hero-stats">${edition ? `<span><b>${stats.projects}</b> edition works</span><span><b>${edition.case_count}</b> ranked cases</span><span><b>01</b> model edition</span>` : `<span><b>${stats.projects}</b> works</span><span><b>${stats.demos}</b> live demos</span><span><b>${stats.showcaseVendors}</b> showcase vendors</span>`}</div>
    </div>
  </section>
`;
