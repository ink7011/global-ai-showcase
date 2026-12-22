export const Hero = (month, stats, edition = null) => `
  <section class="hero wrap" aria-labelledby="hero-title">
    <div class="hero-kicker"><span>SHUAMONE / GLOBAL AI SHOWCASE</span><span>${edition ? 'MODEL EDITIONS' : `Issue 01 / ${month.label}`}</span></div>
    <div class="hero-grid">
      <div>
        <p class="eyebrow">VISUAL-FIRST · EVIDENCE-DRIVEN</p>
        <h1 id="hero-title">Real work.<br><em>Across models.</em></h1>
      </div>
      <div class="hero-copy">
        <p class="hero-question">Don't just tell people what AI can do. Show them.</p>
        <p>A global, source-backed archive of what foundation models help people make. Each edition focuses on one model version only when enough real work can be traced.</p>
        <button class="text-link" data-action="browse">Explore the gallery <span>↗</span></button>
      </div>
    </div>
    <div class="hero-footer">
      <div class="hero-date"><span class="dot"></span><strong>${edition ? 'GPT-6.3 Astra' : month.label}</strong><span>${edition ? 'Current edition' : 'Latest issue'}</span></div>
      <div class="hero-stats">${edition ? `<span><b>${stats.projects}</b> selected works</span><span><b>${edition.case_count}</b> edition limit</span><span><b>${stats.vendors}</b> vendors watched</span>` : `<span><b>${stats.projects}</b> works</span><span><b>${stats.demos}</b> live demos</span><span><b>${stats.showcaseVendors}</b> showcase vendors</span>`}</div>
    </div>
  </section>
`;
