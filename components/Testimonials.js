export function mountTestimonials(element) {
  element.innerHTML = `
    <section class="py-24 bg-white/[0.02] border-y border-white/5">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-3xl lg:text-5xl font-bold mb-16 text-center">Founder Stories</h2>
        
        <div class="grid md:grid-cols-2 gap-8">
          <!-- Testimonial 1 -->
          <div class="glass-card p-8 rounded-2xl relative">
            <div class="absolute -top-4 -left-4 text-6xl text-primary/20 font-serif">"</div>
            <p class="text-lg text-gray-300 italic mb-6 relative z-10">
              MaxResults Agency was absolutely fantastic to work with. They helped 10x our monthly sales while other prior agencies struggled to deliver any results.
            </p>
            <div class="flex items-center gap-4">
              <img src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/ICs24gRmF4omo1wutNh4/media/6696c8b3fe542b22943fe3a7.png" alt="Emily B" class="w-12 h-12 rounded-full object-cover border border-white/10">
              <div>
                <p class="font-bold text-white">Emily B.</p>
                <p class="text-sm text-primary">Co-founder, VIVRA</p>
              </div>
            </div>
          </div>

          <!-- Testimonial 2 -->
          <div class="glass-card p-8 rounded-2xl relative">
            <div class="absolute -top-4 -left-4 text-6xl text-primary/20 font-serif">"</div>
            <p class="text-lg text-gray-300 italic mb-6 relative z-10">
              Because of Tyler and his team, I've seen tremendous changes. To get such results in such short time is amazing. I've met the right person to get me to the next level.
            </p>
            <div class="flex items-center gap-4">
              <img src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/75x6oVRlEkU7gyLcePUE/media/19abdc9a-6a88-44c1-955d-ee3442943d4f.png" alt="Michael T" class="w-12 h-12 rounded-full object-cover border border-white/10">
              <div>
                <p class="font-bold text-white">Michael T.</p>
                <p class="text-sm text-primary">CEO, Sterlington</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `
}
