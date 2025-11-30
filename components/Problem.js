export function mountProblem(element) {
  element.innerHTML = `
    <section class="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-3xl lg:text-5xl font-bold mb-6">The Costly Cycle of <span class="text-red-500">Guesswork</span></h2>
        <p class="text-gray-400 max-w-2xl mx-auto">Most agencies treat Facebook ads like a slot machine. They pull the lever and hope for a jackpot. This leads to three fatal problems.</p>
      </div>
      
      <div class="grid md:grid-cols-3 gap-8">
        <!-- Card 1 -->
        <div class="glass-card p-8 rounded-2xl hover:border-red-500/30 transition-colors group">
          <div class="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-500/20 transition-colors">
            <svg class="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
          </div>
          <h3 class="text-xl font-bold mb-3">The "Testing" Trap</h3>
          <p class="text-gray-400 text-sm leading-relaxed mb-4">You keep testing... tweaking... hoping the next ad variation will finally work. This cycle drags on for months, draining your budget and your patience.</p>
        </div>

        <!-- Card 2 -->
        <div class="glass-card p-8 rounded-2xl hover:border-red-500/30 transition-colors group">
          <div class="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-500/20 transition-colors">
            <svg class="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
          </div>
          <h3 class="text-xl font-bold mb-3">Spaghetti on the Wall</h3>
          <p class="text-gray-400 text-sm leading-relaxed mb-4">Without a system, you're just guessing. You might get a lucky win, but you can't replicate it. Unpredictable results make it impossible to forecast revenue or hire confidently.</p>
        </div>

        <!-- Card 3 -->
        <div class="glass-card p-8 rounded-2xl hover:border-red-500/30 transition-colors group">
          <div class="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center mb-6 group-hover:bg-red-500/20 transition-colors">
            <svg class="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"></path></svg>
          </div>
          <h3 class="text-xl font-bold mb-3">The Scaling Ceiling</h3>
          <p class="text-gray-400 text-sm leading-relaxed mb-4">What works at $100/day breaks at $1,000/day. Most ad accounts aren't structured for volume, so your CPA explodes the moment you try to push the gas.</p>
        </div>
      </div>
    </section>
  `
}
