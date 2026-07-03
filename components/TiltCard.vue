<template>
  <article ref="cardRef" class="tilt-card" @mousemove="onMove" @mouseleave="onLeave">
    <div class="tilt-card__border" />
    <slot />
  </article>
</template>

<script setup lang="ts">
const cardRef = ref<HTMLElement | null>(null)

const onMove = (event: MouseEvent) => {
  const card = cardRef.value
  if (!card) return
  const rect = card.getBoundingClientRect()
  const x = (event.clientX - rect.left) / rect.width - 0.5
  const y = (event.clientY - rect.top) / rect.height - 0.5
  card.style.transform = `perspective(900px) rotateX(${y * -6}deg) rotateY(${x * 8}deg) translateY(-8px)`
  card.style.setProperty("--tilt-x", `${(x + 0.5) * 100}%`)
  card.style.setProperty("--tilt-y", `${(y + 0.5) * 100}%`)
}

const onLeave = () => {
  if (!cardRef.value) return
  cardRef.value.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)"
}
</script>
