<template>
  <article ref="cardRef" class="tilt-card" @mousemove="onMove" @mouseleave="onLeave">
    <div class="tilt-card__border" />
    <slot />
  </article>
</template>

<script setup lang="ts">
const cardRef = ref<HTMLElement | null>(null)
let tiltFrame = 0
let pointerX = 0
let pointerY = 0

const syncTilt = () => {
  tiltFrame = 0
  const card = cardRef.value
  if (!card) return
  const rect = card.getBoundingClientRect()
  const x = (pointerX - rect.left) / rect.width - 0.5
  const y = (pointerY - rect.top) / rect.height - 0.5
  card.style.transform = `perspective(900px) rotateX(${y * -6}deg) rotateY(${x * 8}deg) translateY(-8px)`
  card.style.setProperty("--tilt-x", `${(x + 0.5) * 100}%`)
  card.style.setProperty("--tilt-y", `${(y + 0.5) * 100}%`)
}

const onMove = (event: MouseEvent) => {
  pointerX = event.clientX
  pointerY = event.clientY
  if (tiltFrame) return
  tiltFrame = requestAnimationFrame(syncTilt)
}

const onLeave = () => {
  if (tiltFrame) {
    cancelAnimationFrame(tiltFrame)
    tiltFrame = 0
  }
  if (!cardRef.value) return
  cardRef.value.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)"
}

onBeforeUnmount(() => {
  if (tiltFrame) cancelAnimationFrame(tiltFrame)
})
</script>
