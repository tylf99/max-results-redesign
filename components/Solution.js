export function mountSolution(element) {
  element.innerHTML = `
    <section class="py-24 bg-white/[0.02] border-y border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-16 items-center">
          
          <!-- Visual -->
          <div class="relative order-2 lg:order-1">
            <div class="absolute inset-0 bg-primary/20 blur-3xl rounded-full"></div>
            <div class="relative glass-card p-8 rounded-2xl border border-primary/20">
              <!-- Fake Diagram -->
              <div class="space-y-6">
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 rounded-lg bg-primary/20 border border-primary/50 flex items-center justify-center text-primary font-mono font-bold">01</div>
                  <div class="h-px flex-1 bg-gradient-to-r from-primary/50 to-transparent"></div>
                  <div class="text-sm font-mono text-primary">Hypothesis</div>
                </div>
                <div class="flex items-center gap-4 pl-6">
                  <div class="w-0.5 h-8 bg-white/10"></div>
                </div>
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 rounded-lg bg-accent/20 border border-accent/50 flex items-center justify-center text-accent font-mono font-bold">02</div>
                  <div class="h-px flex-1 bg-gradient-to-r from-accent/50 to-transparent"></div>
                  <div class="text-sm font-mono text-accent">Validation</div>
                </div>
                <div class="flex items-center gap-4 pl-6">
                  <div class="w-0.5 h-8 bg-white/10"></div>
                </div>
                <div class="flex items-center gap-4">
                  <div class="w-12 h-12 rounded-lg bg-green-500/20 border border-green-500/50 flex items-center justify-center text-green-500 font-mono font-bold">03</div>
                  <div class="h-px flex-1 bg-gradient-to-r from-green-500/50 to-transparent"></div>
                  <div class="text-sm font-mono text-green-500">Scale</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Content -->
          <div class="order-1 lg:order-2">
            <div class="inline-flex items-center space-x-2 text-primary font-mono text-sm mb-4">
              <span class="w-2 h-2 bg-primary rounded-full"></span>
              <span>The Methodology</span>
            </div>
            <h2 class="text-3xl lg:text-5xl font-bold mb-6">Engineered for <span class="text-gradient">Predictability</span></h2>
            <p class="text-gray-400 text-lg mb-8 leading-relaxed">
              We don't rely on luck. We use a proprietary testing framework that isolates variables—messaging, audience, and creative—to find statistically significant winners before we scale spend.
            </p>
            
            <ul class="space-y-8 mt-8">
              <li class="flex gap-4">
                <div class="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold font-mono border border-primary/20">01</div>
                <div>
                  <h4 class="text-white font-bold text-lg mb-2">The Hypothesis Engine</h4>
                  <p class="text-gray-400 leading-relaxed">We don't just "test ads." We test specific variables—hooks, angles, visual styles—against each other in a controlled environment. This tells us exactly WHY an ad works, not just THAT it works.</p>
                </div>
              </li>
              <li class="flex gap-4">
                <div class="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold font-mono border border-accent/20">02</div>
                <div>
                  <h4 class="text-white font-bold text-lg mb-2">Validation & Iteration</h4>
                  <p class="text-gray-400 leading-relaxed">Once we find a winning combination, we don't stop. We iterate on it. We create variations to squeeze every drop of efficiency out of the concept, lowering your CPA while increasing volume.</p>
                </div>
              </li>
              <li class="flex gap-4">
                <div class="flex-shrink-0 w-12 h-12 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 font-bold font-mono border border-green-500/20">03</div>
                <div>
                  <h4 class="text-white font-bold text-lg mb-2">Algorithmic Scaling</h4>
                  <p class="text-gray-400 leading-relaxed">We feed the winning data back into Facebook's algorithm. By signaling high-value conversions, we train the pixel to find more of your perfect customers, allowing us to scale spend without breaking ROAS.</p>
                </div>
              </li>
            </ul>
          </div>
          
        </div>
      </div>
    </section>
  `
}
