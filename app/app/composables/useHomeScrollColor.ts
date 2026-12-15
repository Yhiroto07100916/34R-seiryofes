import { onMounted, onUnmounted, type Ref } from 'vue'

/**
 * Maps the scroll position across the complete post-hero page to a 0..1 color value.
 * The target contains content only; the independent film layer remains monochrome.
 */
export const useHomeScrollColor = (target: Ref<HTMLElement | null>) => {
  let frame = 0
  let resizeObserver: ResizeObserver | undefined

  const updateProgress = () => {
    if (frame) return

    frame = window.requestAnimationFrame(() => {
      frame = 0
      const element = target.value
      if (!element) return

      const rect = element.getBoundingClientRect()
      const pageTop = window.scrollY + rect.top
      const scrollableDistance = Math.max(1, element.offsetHeight - window.innerHeight)
      const traveled = Math.min(scrollableDistance, Math.max(0, window.scrollY - pageTop))
      const progress = Math.min(1, Math.max(0, traveled / scrollableDistance))
      element.style.setProperty('--color-progress', progress.toFixed(4))
    })
  }

  onMounted(() => {
    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress, { passive: true })

    if (target.value && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(updateProgress)
      resizeObserver.observe(target.value)
    }
  })

  onUnmounted(() => {
    window.removeEventListener('scroll', updateProgress)
    window.removeEventListener('resize', updateProgress)
    resizeObserver?.disconnect()
    if (frame) window.cancelAnimationFrame(frame)
  })
}
