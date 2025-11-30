export function mountSocialProof(element) {
  const logos = [
    { name: 'VIVRA', url: 'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/CtJglfqzpsMk5H6cYgLF/media/67d286c975ab0749a2d92def.webp' },
    { name: 'Skool', url: 'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/CtJglfqzpsMk5H6cYgLF/media/67d286c9a50ee198eb75b374.webp' },
    { name: 'Sterlington', url: 'https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/CtJglfqzpsMk5H6cYgLF/media/67d286c9a50ee16b8275b377.webp' },
  ]

  element.innerHTML = `
    <section class="border-y border-white/5 bg-white/[0.02] py-10 overflow-hidden">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6 text-center">
        <p class="text-sm font-mono text-gray-500 uppercase tracking-widest">Trusted by Industry Leaders</p>
      </div>
      
      <div class="relative flex overflow-x-hidden group">
        <div class="animate-marquee whitespace-nowrap flex gap-16 items-center">
          ${logos.map(logo => `<img src="${logo.url}" alt="${logo.name}" class="h-12 w-auto opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 invert">`).join('')}
          ${logos.map(logo => `<img src="${logo.url}" alt="${logo.name}" class="h-12 w-auto opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 invert">`).join('')}
          ${logos.map(logo => `<img src="${logo.url}" alt="${logo.name}" class="h-12 w-auto opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 invert">`).join('')}
          ${logos.map(logo => `<img src="${logo.url}" alt="${logo.name}" class="h-12 w-auto opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 invert">`).join('')}
        </div>
        
        <div class="absolute top-0 animate-marquee2 whitespace-nowrap flex gap-16 items-center">
          ${logos.map(logo => `<img src="${logo.url}" alt="${logo.name}" class="h-12 w-auto opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 invert">`).join('')}
          ${logos.map(logo => `<img src="${logo.url}" alt="${logo.name}" class="h-12 w-auto opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 invert">`).join('')}
          ${logos.map(logo => `<img src="${logo.url}" alt="${logo.name}" class="h-12 w-auto opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 invert">`).join('')}
          ${logos.map(logo => `<img src="${logo.url}" alt="${logo.name}" class="h-12 w-auto opacity-50 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 invert">`).join('')}
        </div>
      </div>
    </section>
  `
}
