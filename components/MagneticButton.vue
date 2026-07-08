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

let magneticFrame = 0
let pointerX = 0
let pointerY = 0
let activeTarget: HTMLElement | null = null

const syncMagnetic = () => {
  magneticFrame = 0
  const target = activeTarget
  if (!target) return
  const rect = target.getBoundingClientRect()
  const x = pointerX - rect.left - rect.width / 2
  const y = pointerY - rect.top - rect.height / 2
  target.style.transform = `translate(${x * 0.13}px, ${y * 0.18}px)`
  target.style.setProperty("--mx", `${pointerX - rect.left}px`)
  target.style.setProperty("--my", `${pointerY - rect.top}px`)
}

const onMove = (event: MouseEvent) => {
  activeTarget = event.currentTarget as HTMLElement
  pointerX = event.clientX
  pointerY = event.clientY
  if (magneticFrame) return
  magneticFrame = requestAnimationFrame(syncMagnetic)
}

const onLeave = (event: MouseEvent) => {
  if (magneticFrame) {
    cancelAnimationFrame(magneticFrame)
    magneticFrame = 0
  }
  const target = event.currentTarget as HTMLElement
  activeTarget = null
  target.style.transform = "translate(0, 0)"
}

onBeforeUnmount(() => {
  if (magneticFrame) cancelAnimationFrame(magneticFrame)
})

void props
</script>
