import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="min-h-screen relative overflow-hidden">
    <!-- Background Grid -->
    <div class="absolute inset-0 bg-[size:40px_40px] bg-grid-pattern [mask-image:linear-gradient(to_bottom,white,transparent)] opacity-10 pointer-events-none"></div>
    
    <!-- Content Container -->
    <div id="hero-container" class="relative z-10">
      <!-- Hero Component will be injected here -->
    </div>
  </div>
`

// Import and mount components
import { mountHero } from './components/Hero.js'
import { mountFounderNote } from './components/FounderNote.js'
import { mountSocialProof } from './components/SocialProof.js'
import { mountProblem } from './components/Problem.js'
import { mountSolution } from './components/Solution.js'
import { mountResults } from './components/Results.js'
import { mountTestimonials } from './components/Testimonials.js'
import { mountFooter } from './components/Footer.js'

// Create containers
const app = document.querySelector('#app')
app.innerHTML = `
  <div class="min-h-screen relative overflow-hidden bg-background text-white selection:bg-primary/30">
    <!-- Background Grid -->
    <div class="fixed inset-0 bg-[size:40px_40px] bg-grid-pattern [mask-image:linear-gradient(to_bottom,white,transparent)] opacity-5 pointer-events-none"></div>
    
    <div id="hero-container" class="relative z-10"></div>
    <div id="social-proof-container" class="relative z-10"></div>
    <div id="founder-note-container" class="relative z-10"></div>
    <div id="problem-container" class="relative z-10"></div>
    <div id="solution-container" class="relative z-10"></div>
    <div id="results-container" class="relative z-10"></div>
    <div id="testimonials-container" class="relative z-10"></div>
    <div id="footer-container" class="relative z-10"></div>
  </div>
`

mountHero(document.querySelector('#hero-container'))
mountSocialProof(document.querySelector('#social-proof-container'))
mountFounderNote(document.querySelector('#founder-note-container'))
mountProblem(document.querySelector('#problem-container'))
mountSolution(document.querySelector('#solution-container'))
mountResults(document.querySelector('#results-container'))
mountTestimonials(document.querySelector('#testimonials-container'))
mountFooter(document.querySelector('#footer-container'))
