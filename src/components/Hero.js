export const Hero = (month, stats) => `
  <section class="hero wrap" aria-labelledby="hero-title">
    <div class="hero-kicker"><span>SHUAMONE</span><span>Issue 01 / ${month.label}</span></div>
    <div class="hero-grid">
      <div>
        <p class="eyebrow">GLOBAL AI SHOWCASE</p>
        <h1 id="hero-title">A monthly archive of<br><em>frontier</em> capabilities.</h1>
      </div>
      <div class="hero-copy">
        <p class="hero-question">What did frontier models actually build?</p>
        <p>Original works, runnable demos, source trails and honest attribution — collected month by month.</p>
        <button class="text-link" data-action="browse">Explore the archive <span>↗</span></button>
      </div>
    </div>
    <div class="hero-footer">
      <div class="hero-date"><span class="dot"></span><strong>${month.label}</strong><span>Latest issue</span></div>
      <div class="hero-stats"><span><b>${stats.projects}</b> works</span><span><b>${stats.demos}</b> live demos</span><span><b>${stats.vendors}</b> vendors watched</span></div>
    </div>
  </section>
`;
