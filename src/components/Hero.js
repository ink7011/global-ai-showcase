export const Hero = (month, stats) => `
  <section class="hero wrap" aria-labelledby="hero-title">
    <div class="hero-kicker"><span>SHUAMONE / GLOBAL AI SHOWCASE</span><span>Issue 01 / ${month.label}</span></div>
    <div class="hero-grid">
      <div>
        <p class="eyebrow">VISUAL-FIRST · EVIDENCE-DRIVEN</p>
        <h1 id="hero-title">See what AI<br><em>can create.</em></h1>
      </div>
      <div class="hero-copy">
        <p class="hero-question">Don't just tell people what AI can do. Show them.</p>
        <p>A living collection of AI-generated works, applications, experiments and model capabilities from around the world.</p>
        <button class="text-link" data-action="browse">Explore the gallery <span>↗</span></button>
      </div>
    </div>
    <div class="hero-footer">
      <div class="hero-date"><span class="dot"></span><strong>${month.label}</strong><span>Latest issue</span></div>
      <div class="hero-stats"><span><b>${stats.projects}</b> works</span><span><b>${stats.demos}</b> live demos</span><span><b>${stats.showcaseVendors}</b> showcase vendors</span></div>
    </div>
  </section>
`;
