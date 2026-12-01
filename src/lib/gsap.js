// Central GSAP entry. Import from here so plugins are registered once:
//   import { gsap, ScrollTrigger } from '@/lib/gsap'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Optional elements (e.g. the portrait before it's added) shouldn't spam the console
gsap.config({ nullTargetWarn: false })

gsap.defaults({
  ease: 'power3.out',
  duration: 0.9
})

export { gsap, ScrollTrigger }
