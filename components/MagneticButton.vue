<template>
  <NuxtLink
    :to="to"
    class="magnetic-button"
    :class="{ 'magnetic-button--ghost': variant === 'ghost' }"
    @mousemove="onMove"
    @mouseleave="onLeave"
  >
    <span class="magnetic-button__glow" />
    <span class="magnetic-button__label"><slot /></span>
  </NuxtLink>
</template>

<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    to: string
    variant?: "solid" | "ghost"
  }>(),
  {
    variant: "solid"
  }
)

const onMove = (event: MouseEvent) => {
  const target = event.currentTarget as HTMLElement
  const rect = target.getBoundingClientRect()
  const x = event.clientX - rect.left - rect.width / 2
  const y = event.clientY - rect.top - rect.height / 2
  target.style.transform = `translate(${x * 0.13}px, ${y * 0.18}px)`
  target.style.setProperty("--mx", `${event.clientX - rect.left}px`)
  target.style.setProperty("--my", `${event.clientY - rect.top}px`)
}

const onLeave = (event: MouseEvent) => {
  const target = event.currentTarget as HTMLElement
  target.style.transform = "translate(0, 0)"
}

void props
</script>
