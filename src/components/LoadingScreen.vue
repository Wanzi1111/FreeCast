<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount, watch } from 'vue'
import type { CSSProperties } from 'vue'
import { theme } from '@/composables/useTheme'

const emit = defineEmits<{ (e: 'enter'): void }>()

const canvasRef = ref<HTMLCanvasElement | null>(null)
const rootRef = ref<HTMLDivElement | null>(null)

// 两套配色：亮色延续清爽观感，暗色用高饱和翡翠绿保证可见性
type Palette = {
  gradientStart: string
  gradientEnd: string
  trailFill: string
  driftRgb: string
  driftShadow: string
  ringRgb: string
  ringShadow: string
  arcOuter: string
  arcInner: string
  innerRing: string
  textColor: string
  glow: string
  grid: string
  orbRgb: string
  barRgb: string
  coreRgb: string
  coreBright: string
  coreGlow: string
  linkLine: string
  vignette: string
}

const palette: Record<'light' | 'dark', Palette> = {
  light: {
    gradientStart: '#ffffff',
    gradientEnd: '#eef7f2',
    trailFill: 'rgba(250, 253, 251, 0.22)',
    driftRgb: '0, 180, 90',
    driftShadow: 'rgba(0, 180, 90, 0.2)',
    ringRgb: '0, 168, 107',
    ringShadow: 'rgba(0, 180, 90, 0.3)',
    arcOuter: 'rgba(0, 180, 90, 0.14)',
    arcInner: 'rgba(0, 180, 90, 0.09)',
    innerRing: 'rgba(0, 180, 90, 0.05)',
    textColor: '#1b4d3e',
    glow: 'rgba(0, 200, 115, 0.3)',
    grid: 'rgba(0, 180, 90, 0.03)',
    orbRgb: '0, 200, 115',
    barRgb: '0, 168, 107',
    coreRgb: '0, 200, 115',
    coreBright: '0, 230, 140',
    coreGlow: 'rgba(0, 200, 115, 0.32)',
    linkLine: 'rgba(0, 180, 90, 0.10)',
    vignette: 'rgba(120, 150, 140, 0.10)',
  },
  dark: {
    gradientStart: '#1e293b',
    gradientEnd: '#0b1220',
    trailFill: 'rgba(11, 18, 32, 0.22)',
    driftRgb: '52, 211, 153',
    driftShadow: 'rgba(52, 211, 153, 0.3)',
    ringRgb: '52, 211, 153',
    ringShadow: 'rgba(52, 211, 153, 0.5)',
    arcOuter: 'rgba(52, 211, 153, 0.20)',
    arcInner: 'rgba(52, 211, 153, 0.13)',
    innerRing: 'rgba(52, 211, 153, 0.1)',
    textColor: '#6ee7b7',
    glow: 'rgba(52, 211, 153, 0.5)',
    grid: 'rgba(52, 211, 153, 0.05)',
    orbRgb: '52, 211, 153',
    barRgb: '52, 211, 153',
    coreRgb: '110, 231, 183',
    coreBright: '209, 250, 229',
    coreGlow: 'rgba(52, 211, 153, 0.5)',
    linkLine: 'rgba(52, 211, 153, 0.14)',
    vignette: 'rgba(0, 0, 0, 0.35)',
  },
}

const colors = ref<Palette>(palette[theme.value])

// 主题切换时即时更换配色，动画循环每帧读取最新值，无需重启
watch(theme, (t) => {
  colors.value = palette[t]
})

const rootStyle = computed<CSSProperties>(() => {
  const c = colors.value
  const style: Record<string, string> = {
    background: `radial-gradient(circle at center, ${c.gradientStart} 0%, ${c.gradientEnd} 100%)`,
  }
  style['--loader-text'] = c.textColor
  style['--loader-glow'] = c.glow
  style['--loader-vignette'] = c.vignette
  return style as CSSProperties
})

const gridStyle = computed(() => ({
  backgroundImage: `linear-gradient(${colors.value.grid} 1px, transparent 1px),
    linear-gradient(90deg, ${colors.value.grid} 1px, transparent 1px)`,
}))

// ---- Canvas 动画：多层声波/频谱可视化 + 星座网络 + 环境光晕 ----
let ctx: CanvasRenderingContext2D | null = null
let w = 0
let h = 0
let rafId = 0
let time = 0
let reveal = 0 // 入场进度 0→1，控制整体由内向外“绽放”
let particles: Particle[] = []
let orbs: Orb[] = []
let mouseX = 0
let mouseY = 0
let resizeHandler: () => void = () => {}
let mouseHandler: (e: MouseEvent) => void = () => {}

interface Particle {
  x: number
  y: number
  size: number
  speedY: number
  speedX: number
  alpha: number
}

interface Orb {
  x: number // 归一化坐标 0..1
  y: number
  r: number
  a: number
  spd: number
  ph: number
}

function spawnParticle(initial = false): Particle {
  return {
    x: Math.random() * w,
    y: initial ? Math.random() * h : h + 20,
    size: Math.random() * 2.0 + 0.8,
    speedY: Math.random() * 0.3 + 0.1,
    speedX: (Math.random() - 0.5) * 0.1,
    alpha: Math.random() * 0.35 + 0.15,
  }
}

function resize() {
  const canvas = canvasRef.value
  if (!canvas || !ctx) return
  w = window.innerWidth
  h = window.innerHeight
  const dpr = window.devicePixelRatio || 1
  canvas.width = Math.floor(w * dpr)
  canvas.height = Math.floor(h * dpr)
  canvas.style.width = `${w}px`
  canvas.style.height = `${h}px`
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}

function animate() {
  if (!ctx) return
  const c = colors.value

  // 带透明度的底色覆盖，形成优雅拖尾
  ctx.fillStyle = c.trailFill
  ctx.fillRect(0, 0, w, h)

  // 入场绽放：reveal 平滑趋近 1
  reveal += (1 - reveal) * 0.05
  const R = Math.min(1, reveal)

  // 鼠标视差：中心与光晕随指针轻微偏移
  const px = mouseX * 22
  const py = mouseY * 22
  const centerX = w / 2 + px
  const centerY = h / 2 + py
  const baseRadius = 78

  // 1. 环境光晕：3 个缓慢漂浮的大半径径向渐变，营造空间纵深
  for (const o of orbs) {
    const ox = o.x * w + Math.sin(time * o.spd + o.ph) * 36 - px * 0.4
    const oy = o.y * h + Math.cos(time * o.spd * 0.8 + o.ph) * 28 - py * 0.4
    const or = o.r
    const g = ctx.createRadialGradient(ox, oy, 0, ox, oy, or)
    g.addColorStop(0, `rgba(${c.orbRgb}, ${o.a * R})`)
    g.addColorStop(1, `rgba(${c.orbRgb}, 0)`)
    ctx.fillStyle = g
    ctx.fillRect(ox - or, oy - or, or * 2, or * 2)
  }

  // 2. 星座粒子：漂浮微光点 + 邻近连线，增加科技质感
  ctx.shadowBlur = 2
  ctx.shadowColor = c.driftShadow
  for (const p of particles) {
    p.y -= p.speedY
    p.x += p.speedX
    if (p.y < -20) Object.assign(p, spawnParticle())
    ctx.beginPath()
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(${c.driftRgb}, ${p.alpha * R})`
    ctx.fill()
  }
  // 邻近连线
  ctx.shadowBlur = 0
  ctx.strokeStyle = c.linkLine
  ctx.lineWidth = 1
  const linkDist = 120
  for (let i = 0; i < particles.length; i++) {
    const a = particles[i]
    if (!a) continue
    for (let j = i + 1; j < particles.length; j++) {
      const b = particles[j]
      if (!b) continue
      const dx = a.x - b.x
      const dy = a.y - b.y
      const d2 = dx * dx + dy * dy
      if (d2 < linkDist * linkDist) {
        ctx.globalAlpha = (1 - Math.sqrt(d2) / linkDist) * 0.6 * R
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }
    }
  }
  ctx.globalAlpha = 1

  // 3. 径向音频频谱条：从环外辐射，长度由分层正弦驱动
  const barCount = 96
  const barInner = baseRadius + 44
  ctx.shadowBlur = 4
  ctx.shadowColor = c.ringShadow
  ctx.lineWidth = 2
  ctx.lineCap = 'round'
  for (let i = 0; i < barCount; i++) {
    const angle = (i / barCount) * Math.PI * 2
    const n1 = Math.sin(angle * 3 - time * 2.5) * 0.5 + 0.5
    const n2 = Math.sin(angle * 7 + time * 3.1) * 0.5 + 0.5
    const len = (6 + n1 * 20 + n2 * 12) * R
    const x1 = centerX + Math.cos(angle) * barInner
    const y1 = centerY + Math.sin(angle) * barInner
    const x2 = centerX + Math.cos(angle) * (barInner + len)
    const y2 = centerY + Math.sin(angle) * (barInner + len)
    ctx.strokeStyle = `rgba(${c.barRgb}, ${(0.18 + (len / 38) * 0.5) * R})`
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.stroke()
  }

  // 4. 同心引导环：两道极淡静态轮廓，强化“声波场”结构
  ctx.shadowBlur = 0
  ctx.strokeStyle = c.innerRing
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.arc(centerX, centerY, (baseRadius + 22) * R, 0, Math.PI * 2)
  ctx.stroke()
  ctx.beginPath()
  ctx.arc(centerX, centerY, (baseRadius + 64) * R, 0, Math.PI * 2)
  ctx.stroke()

  // 5. 中心翡翠绿声波圆环（主环）
  const wavePoints = 180
  ctx.shadowBlur = 6
  ctx.shadowColor = c.ringShadow
  for (let i = 0; i < wavePoints; i++) {
    const angle = (i / wavePoints) * Math.PI * 2
    const w1 = Math.sin(angle * 6 - time * 3.0) * 6.0
    const w2 = Math.cos(angle * 11 + time * 4.5) * 3.0
    const w3 = Math.sin(angle * 20 - time * 1.5) * 1.0
    const offset = w1 + w2 + w3
    const r = (baseRadius + offset) * R
    const x = centerX + Math.cos(angle) * r
    const y = centerY + Math.sin(angle) * r
    const particleSize = Math.max(0.8, 1.8 + offset * 0.06)
    const alpha = Math.min(1.0, 0.65 + (offset + 10) / 35) * R
    ctx.beginPath()
    ctx.arc(x, y, particleSize, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(${c.ringRgb}, ${alpha})`
    ctx.fill()
  }

  // 6. 内部反向次级环：更小、反相，叠加层次
  const innerBase = 50
  const innerPoints = 120
  for (let i = 0; i < innerPoints; i++) {
    const angle = (i / innerPoints) * Math.PI * 2
    const offset = Math.sin(angle * 8 + time * 2.4) * 3.5
    const r = (innerBase + offset) * R
    const x = centerX + Math.cos(angle) * r
    const y = centerY + Math.sin(angle) * r
    ctx.beginPath()
    ctx.arc(x, y, 1.1, 0, Math.PI * 2)
    ctx.fillStyle = `rgba(${c.barRgb}, ${0.4 * R})`
    ctx.fill()
  }

  // 7. 外围旋转淡光流线
  ctx.shadowBlur = 4
  ctx.shadowColor = c.driftShadow
  ctx.lineWidth = 1.5
  ctx.strokeStyle = c.arcOuter
  ctx.beginPath()
  ctx.arc(centerX, centerY, (baseRadius + 30) * R, time * 0.5, time * 0.5 + Math.PI * 0.4)
  ctx.stroke()
  ctx.strokeStyle = c.arcInner
  ctx.beginPath()
  ctx.arc(centerX, centerY, (baseRadius + 38) * R, -time * 0.35, -time * 0.35 + Math.PI * 0.55)
  ctx.stroke()

  // 8. 中心核心：脉动光晕 + 亮核
  const pulse = Math.sin(time * 2.2) * 0.5 + 0.5
  const haloR = (30 + pulse * 10) * R
  const halo = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, haloR)
  halo.addColorStop(0, c.coreGlow)
  halo.addColorStop(1, `rgba(${c.orbRgb}, 0)`)
  ctx.shadowBlur = 0
  ctx.fillStyle = halo
  ctx.fillRect(centerX - haloR, centerY - haloR, haloR * 2, haloR * 2)

  ctx.fillStyle = `rgba(${c.coreRgb}, ${0.9 * R})`
  ctx.beginPath()
  ctx.arc(centerX, centerY, (5 + pulse * 1.5) * R, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = `rgba(${c.coreBright}, ${R})`
  ctx.beginPath()
  ctx.arc(centerX, centerY, (2.2 + pulse * 0.6) * R, 0, Math.PI * 2)
  ctx.fill()

  time += 0.016
  rafId = requestAnimationFrame(animate)
}

let entered = false

function enter() {
  if (entered) return
  entered = true
  emit('enter')
}

onMounted(() => {
  const canvas = canvasRef.value
  if (canvas) {
    ctx = canvas.getContext('2d')
    resize()
    particles = Array.from({ length: 44 }, () => spawnParticle(true))
    orbs = [
      { x: 0.28, y: 0.32, r: 260, a: 0.10, spd: 0.18, ph: 0 },
      { x: 0.74, y: 0.4, r: 300, a: 0.08, spd: 0.13, ph: 2.1 },
      { x: 0.5, y: 0.78, r: 240, a: 0.09, spd: 0.21, ph: 4.0 },
    ]
    rafId = requestAnimationFrame(animate)
  }
  resizeHandler = resize
  mouseHandler = (e: MouseEvent) => {
    mouseX = (e.clientX / w - 0.5) * 2
    mouseY = (e.clientY / h - 0.5) * 2
  }
  window.addEventListener('resize', resizeHandler)
  window.addEventListener('mousemove', mouseHandler)
  document.body.style.overflow = 'hidden'
  rootRef.value?.focus()
})

onBeforeUnmount(() => {
  cancelAnimationFrame(rafId)
  window.removeEventListener('resize', resizeHandler)
  window.removeEventListener('mousemove', mouseHandler)
  document.body.style.overflow = ''
})
</script>

<template>
  <div
    ref="rootRef"
    class="loading-screen"
    :style="rootStyle"
    role="button"
    tabindex="0"
    aria-label="点击任意位置进入首页"
    @click="enter"
    @keydown.enter.prevent="enter"
    @keydown.space.prevent="enter"
  >
    <div class="loading-screen__grid" :style="gridStyle"></div>
    <div class="loading-screen__vignette"></div>
    <canvas ref="canvasRef" class="loading-screen__canvas"></canvas>

    <div class="loading-screen__top">
      <div class="loading-screen__brand">前端手记</div>
      <div class="loading-screen__subtitle">FRONTEND · NOTES</div>
    </div>

    <div class="loading-screen__bottom">
      <span class="loading-screen__dot"></span>
      <div class="loading-screen__hint">点击任意位置进入</div>
    </div>
  </div>
</template>

<style scoped>
.loading-screen {
  position: fixed;
  inset: 0;
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  outline: none;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

.loading-screen__grid {
  position: absolute;
  inset: 0;
  background-size: 50px 50px;
  background-position: center;
  pointer-events: none;
  z-index: 0;
  animation: loader-grid-in 1s ease forwards;
}

.loading-screen__vignette {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 0;
  background: radial-gradient(
    circle at center,
    transparent 55%,
    var(--loader-vignette, rgba(120, 150, 140, 0.1)) 100%
  );
  opacity: 0;
  animation: loader-fade-in 1.2s ease 0.3s forwards;
}

.loading-screen__canvas {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 1;
  display: block;
  opacity: 0;
  animation: loader-fade-in 0.9s ease 0.15s forwards;
}

.loading-screen__top {
  position: absolute;
  left: 0;
  right: 0;
  top: 22%;
  text-align: center;
  pointer-events: none;
  z-index: 2;
  opacity: 0;
  animation: loader-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.35s forwards;
}

.loading-screen__brand {
  color: var(--loader-text, #1b4d3e);
  font-size: clamp(28px, 5vw, 40px);
  letter-spacing: 10px;
  font-weight: 700;
  padding-left: 10px; /* 视觉补偿字间距导致的整体右移 */
  text-shadow: 0 0 18px var(--loader-glow, rgba(0, 200, 115, 0.15));
}

.loading-screen__subtitle {
  margin-top: 10px;
  color: var(--loader-text, #1b4d3e);
  font-size: 11px;
  letter-spacing: 6px;
  font-weight: 500;
  opacity: 0.5;
}

.loading-screen__bottom {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 16%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  pointer-events: none;
  z-index: 2;
  opacity: 0;
  animation: loader-rise 0.9s cubic-bezier(0.22, 1, 0.36, 1) 1s forwards;
}

.loading-screen__dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--loader-text, #1b4d3e);
  position: relative;
  opacity: 0.7;
}
.loading-screen__dot::after {
  content: '';
  position: absolute;
  inset: -6px;
  border-radius: 50%;
  border: 1px solid var(--loader-text, #1b4d3e);
  opacity: 0.4;
  animation: loader-ring 2s ease-out infinite;
}

.loading-screen__hint {
  color: var(--loader-text, #1b4d3e);
  font-size: 12px;
  letter-spacing: 3px;
  opacity: 0.55;
  animation: loader-blink 2.4s infinite ease-in-out;
}

@keyframes loader-grid-in {
  to {
    opacity: 1;
  }
}

@keyframes loader-fade-in {
  to {
    opacity: 1;
  }
}

@keyframes loader-rise {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes loader-blink {
  0%,
  100% {
    opacity: 0.3;
  }
  50% {
    opacity: 0.8;
  }
}

@keyframes loader-ring {
  0% {
    transform: scale(0.6);
    opacity: 0.6;
  }
  100% {
    transform: scale(2.2);
    opacity: 0;
  }
}

@media (max-height: 560px) {
  .loading-screen__top {
    top: 14%;
  }
  .loading-screen__subtitle {
    display: none;
  }
  .loading-screen__bottom {
    bottom: 10%;
  }
}
</style>
