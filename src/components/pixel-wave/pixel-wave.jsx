import { useEffect, useRef } from 'react'
import './pixel-wave.css'

const CELL_SIZE = 18
const PIXEL_SIZE = 5
const FRAME_INTERVAL = 1000 / 30

function PixelWave({ className = '', intensity = 0.42, opacity = 0.6 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const container = canvas?.parentElement
    const context = canvas?.getContext('2d')

    if (!canvas || !container || !context) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let width = 1
    let height = 1
    let frameId = 0
    let lastFrame = 0
    let currentTime = 0
    let isVisible = true
    let reducedMotion = motionQuery.matches

    function draw(time = 0) {
      context.clearRect(0, 0, width, height)

      const columns = Math.ceil(width / CELL_SIZE)
      const rows = Math.ceil(height / CELL_SIZE)
      const rgb = document.documentElement.classList.contains('dark')
        ? '229, 226, 225'
        : '28, 27, 28'

      for (let row = 0; row < rows; row += 1) {
        for (let column = 0; column < columns; column += 1) {
          const wave =
            Math.sin(column * 0.28 + time) *
            Math.cos(row * 0.32 - time * 0.7)
          const strength = (wave + 1) * 0.5

          if (strength <= 0.35) continue

          const alpha = (strength - 0.35) * intensity
          const x = column * CELL_SIZE + (CELL_SIZE - PIXEL_SIZE) * 0.5
          const y = row * CELL_SIZE + (CELL_SIZE - PIXEL_SIZE) * 0.5

          context.fillStyle = `rgba(${rgb}, ${alpha})`
          context.fillRect(x, y, PIXEL_SIZE, PIXEL_SIZE)
        }
      }
    }

    function resize() {
      const bounds = container.getBoundingClientRect()
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)

      width = Math.max(1, Math.floor(bounds.width))
      height = Math.max(1, Math.floor(bounds.height))
      canvas.width = Math.floor(width * pixelRatio)
      canvas.height = Math.floor(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      draw(currentTime)
    }

    function animate(timestamp) {
      if (!lastFrame || timestamp - lastFrame >= FRAME_INTERVAL) {
        currentTime = timestamp * 0.0015
        draw(currentTime)
        lastFrame = timestamp
      }

      frameId = window.requestAnimationFrame(animate)
    }

    function start() {
      if (reducedMotion || !isVisible || document.hidden || frameId) return

      lastFrame = 0
      frameId = window.requestAnimationFrame(animate)
    }

    function stop() {
      if (!frameId) return

      window.cancelAnimationFrame(frameId)
      frameId = 0
    }

    function handleMotionChange(event) {
      reducedMotion = event.matches

      if (reducedMotion) {
        stop()
        draw()
      } else {
        start()
      }
    }

    function handleVisibilityChange() {
      if (document.hidden) {
        stop()
      } else {
        start()
      }
    }

    const resizeObserver = new ResizeObserver(resize)
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting

      if (isVisible) {
        start()
      } else {
        stop()
      }
    })
    const themeObserver = new MutationObserver(() => {
      if (reducedMotion) draw()
    })

    resizeObserver.observe(container)
    intersectionObserver.observe(canvas)
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })
    motionQuery.addEventListener('change', handleMotionChange)
    document.addEventListener('visibilitychange', handleVisibilityChange)

    resize()
    draw()
    start()

    return () => {
      stop()
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      themeObserver.disconnect()
      motionQuery.removeEventListener('change', handleMotionChange)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [intensity])

  return (
    <canvas
      ref={canvasRef}
      className={`pixel-wave${className ? ` ${className}` : ''}`}
      style={{ '--pixel-wave-opacity': opacity }}
      aria-hidden="true"
    />
  )
}

export default PixelWave
