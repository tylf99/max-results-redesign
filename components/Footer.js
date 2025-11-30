export function mountFooter(element) {
    element.innerHTML = `
    <footer class="py-12 border-t border-white/10 bg-black">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
        <div>
          <h3 class="text-2xl font-bold font-display tracking-tight">MaxResults</h3>
          <p class="text-gray-500 text-sm mt-2">© 2024 MaxResults Agency. All rights reserved.</p>
        </div>
        
        <div class="flex gap-8">
          <a href="#" class="text-gray-400 hover:text-white transition-colors">Case Studies</a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors">Methodology</a>
          <a href="#" class="text-gray-400 hover:text-white transition-colors">Contact</a>
        </div>
        
        <button class="px-6 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-semibold transition-all">
          Client Login
        </button>
      </div>
    </footer>
  `
}
