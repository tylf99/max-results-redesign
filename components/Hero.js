export function mountHero(element) {
  element.innerHTML = `
    <section class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Background Image with Overlay -->
      <div class="absolute inset-0 z-0">
        <img src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/CtJglfqzpsMk5H6cYgLF/media/67d296e8841b14c05a5987d1.png" alt="Background" class="w-full h-full object-cover opacity-20">
        <div class="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background"></div>
      </div>
      
      <div class="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        <!-- Left Content -->
        <div class="space-y-8">
          <div class="inline-flex items-center space-x-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 backdrop-blur-sm">
            <span class="flex h-2 w-2 rounded-full bg-accent animate-pulse"></span>
            <span class="text-sm text-gray-300 font-mono">Systematic Growth Protocol v2.0</span>
          </div>
          
          <h1 class="text-5xl lg:text-7xl font-bold font-display leading-tight">
            The <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Engineering</span> Approach to Facebook Ads
          </h1>
          
          <p class="text-xl text-gray-400 max-w-lg leading-relaxed">
            Stop guessing. We replace "creative testing" with a structured, data-driven methodology to scale revenue and slash CPA.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-4 pt-4">
            <button class="px-8 py-4 bg-primary hover:bg-blue-600 text-white font-semibold rounded-lg transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)] hover:shadow-[0_0_30px_rgba(37,99,235,0.5)]">
              Get Your Audit
            </button>
            <button class="px-8 py-4 bg-transparent border border-white/20 hover:bg-white/5 text-white font-semibold rounded-lg transition-all">
              View Case Studies
            </button>
          </div>
          
          <div class="pt-8 flex items-center gap-8 text-gray-500 text-sm font-mono">
            <div class="flex items-center gap-2">
              <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              <span>$100M+ Managed</span>
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-5 h-5 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"></path></svg>
              <span>5.4x Avg ROAS</span>
            </div>
          </div>
        </div>

        <!-- Right Visual (Glass Card) -->
        <div class="relative hidden lg:block">
          <!-- Decorative Glow -->
          <div class="absolute -inset-4 bg-gradient-to-r from-primary to-accent opacity-20 blur-3xl rounded-full"></div>
          
          <div class="relative glass-card rounded-2xl p-8 border border-white/10">
            <!-- Header -->
            <div class="flex justify-between items-center mb-8">
              <div>
                <h3 class="text-lg font-semibold text-white">Campaign Performance</h3>
                <p class="text-sm text-gray-400 font-mono">Last 30 Days</p>
              </div>
              <div class="flex gap-2">
                <span class="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></span>
                <span class="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></span>
                <span class="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></span>
              </div>
            </div>

            <!-- Stats Grid -->
            <div class="grid grid-cols-2 gap-4 mb-8">
              <div class="bg-white/5 rounded-lg p-4 border border-white/5">
                <p class="text-xs text-gray-400 font-mono mb-1">ROAS</p>
                <div class="flex items-end gap-2">
                  <span class="text-2xl font-bold text-white font-mono">5.42x</span>
                  <span class="text-xs text-green-400 mb-1">↑ 12%</span>
                </div>
              </div>
              <div class="bg-white/5 rounded-lg p-4 border border-white/5">
                <p class="text-xs text-gray-400 font-mono mb-1">CPA</p>
                <div class="flex items-end gap-2">
                  <span class="text-2xl font-bold text-white font-mono">$12.40</span>
                  <span class="text-xs text-green-400 mb-1">↓ 53%</span>
                </div>
              </div>
            </div>

            <!-- Fake Chart Lines -->
            <div class="h-32 flex items-end justify-between gap-2 px-2">
              <div class="w-full bg-primary/20 h-[40%] rounded-t-sm relative group">
                <div class="absolute -top-8 left-1/2 -translate-x-1/2 bg-black text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity border border-white/10">Day 1</div>
              </div>
              <div class="w-full bg-primary/30 h-[55%] rounded-t-sm"></div>
              <div class="w-full bg-primary/40 h-[45%] rounded-t-sm"></div>
              <div class="w-full bg-primary/50 h-[70%] rounded-t-sm"></div>
              <div class="w-full bg-primary/60 h-[60%] rounded-t-sm"></div>
              <div class="w-full bg-primary/70 h-[85%] rounded-t-sm"></div>
              <div class="w-full bg-accent h-[95%] rounded-t-sm shadow-[0_0_15px_rgba(6,182,212,0.5)]"></div>
            </div>
            
            <!-- Floating Badge -->
            <div class="absolute -right-6 -bottom-6 bg-surface border border-white/10 p-4 rounded-xl shadow-2xl flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path></svg>
              </div>
              <div>
                <p class="text-xs text-gray-400">Revenue Generated</p>
                <p class="text-lg font-bold text-white font-mono">$1,240,000</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
}
