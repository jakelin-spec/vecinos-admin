import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

export function useScrollAnimation() {
  const animateOnScroll = (
    selector: string | Element,
    animationProps: gsap.TweenVars = {},
    triggerOptions: ScrollTrigger.Vars = {},
  ) => {
    const defaults: gsap.TweenVars = {
      opacity: 0,
      y: 60,
      duration: 0.8,
      ease: 'power2.out',
      ...animationProps,
    }

    const triggerDefaults: ScrollTrigger.Vars = {
      trigger: typeof selector === 'string' ? selector : selector,
      start: 'top 85%',
      toggleActions: 'play none none none',
      ...triggerOptions,
    }

    return gsap.from(selector, {
      ...defaults,
      scrollTrigger: triggerDefaults,
    })
  }

  const staggerOnScroll = (
    selector: string,
    stagger: number = 0.15,
    animationProps: gsap.TweenVars = {},
    triggerOptions: ScrollTrigger.Vars = {},
  ) => {
    return gsap.from(selector, {
      opacity: 0,
      y: 50,
      duration: 0.7,
      stagger,
      ease: 'power2.out',
      ...animationProps,
      scrollTrigger: {
        trigger: selector,
        start: 'top 85%',
        toggleActions: 'play none none none',
        ...triggerOptions,
      },
    })
  }

  return {
    animateOnScroll,
    staggerOnScroll,
  }
}
