export function mountFounderNote(element) {
    element.innerHTML = `
    <section class="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid lg:grid-cols-2 gap-16 items-center">
        <!-- Image -->
        <div class="relative order-2 lg:order-1">
          <div class="absolute inset-0 bg-primary/20 blur-3xl rounded-full"></div>
          <div class="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl">
            <img src="https://images.leadconnectorhq.com/image/f_webp/q_80/r_1200/u_https://assets.cdn.filesafe.space/CtJglfqzpsMk5H6cYgLF/media/67cbeae66adc02375815bd22.jpeg" alt="Tyler Foo" class="w-full h-auto object-cover grayscale hover:grayscale-0 transition-all duration-500">
          </div>
          <div class="absolute -bottom-6 -right-6 bg-surface border border-white/10 p-6 rounded-xl shadow-xl">
            <p class="font-display font-bold text-xl">Tyler Foo</p>
            <p class="text-primary font-mono text-sm">Founder, MaxResults</p>
          </div>
        </div>

        <!-- Content -->
        <div class="order-1 lg:order-2">
          <div class="inline-flex items-center space-x-2 text-primary font-mono text-sm mb-6">
            <span class="w-2 h-2 bg-primary rounded-full"></span>
            <span>Founder's Note</span>
          </div>
          <h2 class="text-3xl lg:text-4xl font-bold mb-6">Why Facebook Ads Work for Some... But Not for You</h2>
          <div class="space-y-6 text-gray-400 text-lg leading-relaxed">
            <p>
              Most of my clients have been through the same cycle. You launch a campaign expecting a flood of leads. Instead, you get clicks that don't convert and a CPA that goes through the roof.
            </p>
            <p>
              You see other businesses scaling to 6 and 7 figures. <span class="text-white font-semibold">So why not you?</span>
            </p>
            <p>
              Because they aren't just throwing money at ads. They're using an <span class="text-white font-semibold">engineering approach</span>—a structured methodology that removes the guesswork.
            </p>
            <p>
              I've spent the last 15 years managing 8-figure ad budgets to refine this process. It's not magic. It's math.
            </p>
          </div>
        </div>
      </div>
    </section>
  `
}
