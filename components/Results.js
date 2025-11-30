export function mountResults(element) {
  element.innerHTML = `
    <section class="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl lg:text-5xl font-bold mb-6">Data That <span class="text-gradient">Speaks</span></h2>
        <p class="text-gray-400">Real metrics from our active client accounts.</p>
      </div>
      
      <div class="grid md:grid-cols-3 gap-8">
        <!-- Stat 1 -->
        <div class="glass-card p-8 rounded-2xl text-center border-t-4 border-t-primary hover:bg-white/5 transition-colors">
          <p class="text-5xl font-bold font-mono text-white mb-2">53%</p>
          <p class="text-gray-400 uppercase tracking-widest text-sm font-bold mb-4">Decrease in CPA</p>
          <p class="text-gray-500 text-sm">We slash wasted ad spend by cutting losing creatives faster than any human media buyer can.</p>
        </div>
        
        <!-- Stat 2 -->
        <div class="glass-card p-8 rounded-2xl text-center border-t-4 border-t-accent hover:bg-white/5 transition-colors">
          <p class="text-5xl font-bold font-mono text-white mb-2">5.4x</p>
          <p class="text-gray-400 uppercase tracking-widest text-sm font-bold mb-4">Average ROAS</p>
          <p class="text-gray-500 text-sm">Our clients don't just break even. They scale profitably, turning every $1 into $5.40 of revenue.</p>
        </div>
        
        <!-- Stat 3 -->
        <div class="glass-card p-8 rounded-2xl text-center border-t-4 border-t-green-500 hover:bg-white/5 transition-colors">
          <p class="text-5xl font-bold font-mono text-white mb-2">9-Fig</p>
          <p class="text-gray-400 uppercase tracking-widest text-sm font-bold mb-4">Revenue Generated</p>
          <p class="text-gray-500 text-sm">We've managed over $100M in ad spend across verticals, generating massive returns for our partners.</p>
        </div>
      </div>
    </section>
  `
}
