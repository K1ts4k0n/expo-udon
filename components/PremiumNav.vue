<template>
  <header class="premium-nav">
    <NuxtLink class="premium-nav__brand" to="#top" aria-label="Udon Horti Expo 2026">
      <span class="premium-nav__mark">✦</span>
      <span>
        <strong>{{ brand.title }}</strong>
        <small>{{ brand.subtitle }}</small>
      </span>
    </NuxtLink>

    <nav class="premium-nav__links" aria-label="Primary">
      <NuxtLink v-for="item in items" :key="item.href" :to="item.href">{{ item.label }}</NuxtLink>
    </nav>

    <div class="language-switcher" aria-label="Language selector">
      <button
        v-for="language in languages"
        :key="language.code"
        type="button"
        :class="{ 'is-active': language.code === activeLanguage }"
        @click="$emit('changeLanguage', language.code)"
      >
        {{ language.label }}
      </button>
    </div>
  </header>
</template>

<script setup lang="ts">
type Locale = "th" | "en" | "zh"

defineProps<{
  activeLanguage: Locale
  brand: {
    title: string
    subtitle: string
  }
  items: Array<{
    href: string
    label: string
  }>
  languages: Array<{
    code: Locale
    label: string
  }>
}>()

defineEmits<{
  changeLanguage: [code: Locale]
}>()
</script>
