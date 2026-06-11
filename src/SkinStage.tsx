import { useEffect, useRef } from 'react'
import { IdleAnimation, SkinViewer } from 'skinview3d'

type SkinStageProps = {
  name: string
  skinUrl: string
  model?: 'default' | 'slim'
  glow: string
}

export function SkinStage({ name, skinUrl, model = 'default', glow }: SkinStageProps) {
  const hostRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const host = hostRef.current
    const canvas = canvasRef.current

    if (!host || !canvas) {
      return
    }

    const viewer = new SkinViewer({
      canvas,
      width: host.clientWidth,
      height: host.clientHeight,
      skin: skinUrl,
      model,
      animation: new IdleAnimation(),
      enableControls: false,
      zoom: 0.78,
      fov: 34,
    })

    viewer.autoRotate = true
    viewer.autoRotateSpeed = 0.45
    viewer.playerWrapper.rotation.y = -0.35
    viewer.playerWrapper.position.y = -3.2
    viewer.globalLight.intensity = 1.15
    viewer.cameraLight.intensity = 0.95

    const idleAnimation = viewer.animation
    if (idleAnimation) {
      idleAnimation.speed = 0.9
      idleAnimation.addAnimation((player, progress) => {
        player.rotation.y = Math.sin(progress * 0.8) * 0.06
      })
    }

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0]
      if (!entry) {
        return
      }

      const { width, height } = entry.contentRect
      viewer.setSize(width, height)
    })

    resizeObserver.observe(host)

    const onPointerEnter = () => {
      viewer.autoRotateSpeed = 1.15
      viewer.zoom = 0.84
    }

    const onPointerLeave = () => {
      viewer.autoRotateSpeed = 0.45
      viewer.zoom = 0.78
    }

    host.style.setProperty('--skin-glow', glow)
    host.addEventListener('pointerenter', onPointerEnter)
    host.addEventListener('pointerleave', onPointerLeave)

    return () => {
      resizeObserver.disconnect()
      host.removeEventListener('pointerenter', onPointerEnter)
      host.removeEventListener('pointerleave', onPointerLeave)
      viewer.dispose()
    }
  }, [glow, model, skinUrl])

  return (
    <div ref={hostRef} className="skin-stage">
      <div className="skin-stage__halo" aria-hidden="true" />
      <div className="skin-stage__frame">
        <canvas ref={canvasRef} aria-label={`${name} Minecraft skin render`} />
      </div>
      <div className="skin-stage__plate" aria-hidden="true" />
    </div>
  )
}
