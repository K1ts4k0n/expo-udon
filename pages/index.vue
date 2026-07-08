<template>
  <main id="top" class="experience-page" :lang="page.langCode">
    <div ref="cursorRef" class="cursor-glow" />
    <div ref="leafTrailRef" class="leaf-trail" aria-hidden="true" />
    <div ref="leafCursorRef" class="leaf-cursor" aria-hidden="true">
      <span class="leaf-cursor__blade" />
      <span class="leaf-cursor__spark" />
    </div>
    <ClientOnly>
      <BotanicalScene />
    </ClientOnly>

    <PremiumNav
      :items="page.nav"
      :languages="languages"
      :active-language="locale"
      :brand="page.brand"
      @change-language="setLanguage"
    />

    <section class="hero-experience section-panel" aria-labelledby="hero-title">
      <div class="hero-experience__copy" data-reveal>
        <p class="eyebrow">{{ page.hero.eyebrow }}</p>
        <h1 id="hero-title">{{ page.hero.title }}</h1>
        <p class="hero-lede">{{ page.hero.lede }}</p>
        <div class="hero-experience__actions">
          <MagneticButton to="#about">{{ page.hero.primaryCta }}</MagneticButton>
          <MagneticButton to="#zones" variant="ghost">{{ page.hero.secondaryCta }}</MagneticButton>
        </div>
      </div>

      <div class="hero-facts" data-reveal>
        <article v-for="fact in page.hero.facts" :key="fact.label">
          <span>{{ fact.label }}</span>
          <strong>{{ fact.value }}</strong>
        </article>
      </div>
    </section>

    <section class="countdown-section section-panel" aria-labelledby="countdown-title" data-reveal>
      <div class="countdown-copy">
        <p class="eyebrow">{{ page.countdown.eyebrow }}</p>
        <h2 id="countdown-title">{{ page.countdown.title }}</h2>
        <p>{{ page.countdown.dates }}</p>
      </div>
      <div class="countdown-grid" aria-live="polite">
        <article v-for="unit in countdownUnits" :key="unit.label">
          <span>{{ unit.label }}</span>
          <strong>{{ unit.value }}</strong>
        </article>
      </div>
    </section>

    <section class="spectacle-section section-panel" aria-labelledby="spectacle-title">
      <div class="spectacle-copy" data-reveal>
        <p class="eyebrow">{{ page.spectacle.eyebrow }}</p>
        <h2 id="spectacle-title">{{ page.spectacle.title }}</h2>
        <p>{{ page.spectacle.text }}</p>
      </div>

      <div class="spectacle-stage" data-reveal>
        <button
          v-for="image in page.spectacle.images"
          :key="image.src"
          class="spectacle-frame is-clickable-media"
          type="button"
          :aria-label="`${page.gallery.openLabel}: ${image.title}`"
          @click="openLightbox(image)"
        >
          <img :src="image.src" :alt="image.alt" loading="lazy" />
          <span>{{ image.caption }}</span>
        </button>
        <div class="spectacle-orbit" aria-hidden="true">
          <span v-for="dot in 10" :key="dot" />
        </div>
      </div>
    </section>

    <section id="about" class="chapter section-panel story-grid">
      <div class="chapter__intro" data-reveal>
        <p class="eyebrow">{{ page.about.eyebrow }}</p>
        <h2>{{ page.about.title }}</h2>
        <p>{{ page.about.text }}</p>
      </div>

      <div class="story-orbit" data-reveal>
        <article v-for="item in page.storyPillars" :key="item.title" class="glass-panel">
          <span>{{ item.kicker }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </section>

    <section id="zones" class="chapter section-panel">
      <div class="chapter__intro chapter__intro--center" data-reveal>
        <p class="eyebrow">{{ page.zones.eyebrow }}</p>
        <h2>{{ page.zones.title }}</h2>
      </div>

      <div class="zone-grid">
        <TiltCard
          v-for="zone in page.zones.items"
          :key="zone.title"
          role="button"
          tabindex="0"
          :aria-label="`${page.zones.openLabel}: ${zone.title}`"
          data-reveal
          @click="openZoneImage(zone)"
          @keydown.enter.prevent="openZoneImage(zone)"
          @keydown.space.prevent="openZoneImage(zone)"
        >
          <figure class="zone-card__media">
            <img :src="zone.image" :alt="zone.imageAlt" loading="lazy" />
            <span class="image-expand-hint">{{ page.zones.openLabel }}</span>
          </figure>
          <div class="zone-card__content">
            <p class="zone-card__number">{{ zone.number }}</p>
            <h3>{{ zone.title }}</h3>
            <p>{{ zone.text }}</p>
          </div>
        </TiltCard>
      </div>
    </section>

    <section id="masterplan" class="chapter section-panel masterplan-section">
      <div class="chapter__intro" data-reveal>
        <p class="eyebrow">{{ page.masterPlan.eyebrow }}</p>
        <h2>{{ page.masterPlan.title }}</h2>
        <p>{{ page.masterPlan.text }}</p>
      </div>

      <div class="masterplan-layout">
        <button
          class="masterplan-visual"
          type="button"
          :aria-label="page.masterPlan.openLabel"
          data-reveal
          @click="openLightbox({ src: page.masterPlan.image, alt: page.masterPlan.imageAlt, title: page.masterPlan.imageTitle, caption: page.masterPlan.imageCaption })"
        >
          <img :src="page.masterPlan.image" :alt="page.masterPlan.imageAlt" loading="lazy" />
          <span class="image-expand-hint">{{ page.masterPlan.openLabel }}</span>
        </button>

        <div class="masterplan-content">
          <div class="masterplan-stats" data-reveal>
            <article v-for="stat in page.masterPlan.stats" :key="stat.label">
              <strong>{{ stat.value }}</strong>
              <span>{{ stat.label }}</span>
            </article>
          </div>
          <div class="masterplan-hotspots">
            <article v-for="spot in page.masterPlan.hotspots" :key="spot.title" class="glass-panel" data-reveal>
              <span>{{ spot.kicker }}</span>
              <h3>{{ spot.title }}</h3>
              <p>{{ spot.text }}</p>
            </article>
          </div>
          <div class="source-strip" data-reveal>
            <span>{{ page.masterPlan.sourceLabel }}</span>
            <a v-for="source in page.masterPlan.sources" :key="source.href" :href="source.href" target="_blank" rel="noreferrer">
              {{ source.label }}
            </a>
          </div>
        </div>
      </div>
    </section>

    <section id="showcase" class="botanical-showcase section-panel">
      <div class="showcase-copy" data-reveal>
        <p class="eyebrow">{{ page.showcase.eyebrow }}</p>
        <h2>{{ page.showcase.title }}</h2>
        <p>{{ page.showcase.text }}</p>
      </div>
      <div class="showcase-metrics" data-reveal>
        <article v-for="metric in page.showcase.metrics" :key="metric.value">
          <strong>{{ metric.value }}</strong>
          <span>{{ metric.label }}</span>
        </article>
      </div>
    </section>

    <section id="timeline" class="chapter section-panel timeline-section">
      <div class="chapter__intro" data-reveal>
        <p class="eyebrow">{{ page.timeline.eyebrow }}</p>
        <h2>{{ page.timeline.title }}</h2>
      </div>
      <div class="timeline">
        <div ref="timelineLineRef" class="timeline__line" />
        <article v-for="item in page.timeline.items" :key="item.title" class="timeline__item" data-reveal>
          <span>{{ item.year }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </section>

    <section id="gallery" class="chapter section-panel gallery-section">
      <div class="chapter__intro chapter__intro--center" data-reveal>
        <p class="eyebrow">{{ page.gallery.eyebrow }}</p>
        <h2>{{ page.gallery.title }}</h2>
      </div>
      <div class="living-gallery">
        <figure
          v-for="image in page.gallery.images"
          :key="image.src"
          class="gallery-card is-clickable-media"
          tabindex="0"
          role="button"
          :aria-label="`${page.gallery.openLabel}: ${image.title}`"
          data-reveal
          @click="openLightbox(image)"
          @keydown.enter.prevent="openLightbox(image)"
          @keydown.space.prevent="openLightbox(image)"
        >
          <img :src="image.src" :alt="image.alt" loading="lazy" />
          <span class="image-expand-hint">{{ page.gallery.openLabel }}</span>
          <figcaption>
            <span>{{ image.caption }}</span>
            <h3>{{ image.title }}</h3>
            <p>{{ image.text }}</p>
          </figcaption>
        </figure>
      </div>
    </section>

    <section id="location" class="chapter section-panel location-section">
      <div class="location-panel" data-reveal>
        <p class="eyebrow">{{ page.location.eyebrow }}</p>
        <h2>{{ page.location.title }}</h2>
        <p>{{ page.location.text }}</p>
        <div class="route-list">
          <span v-for="route in page.location.routes" :key="route">{{ route }}</span>
        </div>
        <div class="map-link-grid" data-reveal>
          <a v-for="place in page.location.mapLinks" :key="place.href" :href="place.href" target="_blank" rel="noreferrer">
            <span>{{ place.kicker }}</span>
            <strong>{{ place.title }}</strong>
          </a>
        </div>
      </div>
      <div class="travel-map-panel" data-reveal>
        <div class="travel-map-panel__header">
          <span>{{ page.location.mapLabel }}</span>
          <strong>{{ page.location.mapTitle }}</strong>
        </div>
        <div class="travel-map-panel__map">
          <img :src="page.location.cityMap" :alt="page.location.cityMapAlt" loading="lazy" />
          <a
            v-for="pin in page.location.mapPins"
            :key="pin.href"
            :class="['travel-pin', pin.className]"
            :href="pin.href"
            target="_blank"
            rel="noreferrer"
          >
            {{ pin.label }}
          </a>
        </div>
        <button
          class="expo-map-card is-clickable-media"
          type="button"
          :aria-label="`${page.gallery.openLabel}: ${page.location.expoMapTitle}`"
          @click="openLightbox({ src: page.location.expoMap, alt: page.location.expoMapAlt, title: page.location.expoMapTitle, caption: page.location.expoMapLabel })"
        >
          <img :src="page.location.expoMap" :alt="page.location.expoMapAlt" loading="lazy" />
          <div>
            <span>{{ page.location.expoMapLabel }}</span>
            <strong>{{ page.location.expoMapTitle }}</strong>
          </div>
          <span class="image-expand-hint">{{ page.gallery.openLabel }}</span>
        </button>
      </div>
    </section>

    <section id="news" class="chapter section-panel news-section">
      <div class="chapter__intro" data-reveal>
        <p class="eyebrow">{{ page.news.eyebrow }}</p>
        <h2>{{ page.news.title }}</h2>
      </div>
      <div class="news-grid">
        <article v-for="news in page.news.items" :key="news.title" class="glass-panel" data-reveal>
          <span>{{ news.tag }}</span>
          <h3>{{ news.title }}</h3>
          <p>{{ news.text }}</p>
        </article>
      </div>
    </section>

    <section id="aboutme" class="chapter section-panel aboutme-section" aria-labelledby="aboutme-title">
      <div class="aboutme-heading" data-reveal>
        <p class="eyebrow">{{ page.aboutMe.eyebrow }}</p>
        <h2 id="aboutme-title">{{ page.aboutMe.title }}</h2>
      </div>

      <div class="aboutme-layout">
        <article class="aboutme-card aboutme-profile" data-reveal>
          <div class="aboutme-avatar" aria-hidden="true">{{ page.aboutMe.initials }}</div>
          <div>
            <span>{{ page.aboutMe.profileLabel }}</span>
            <h3>{{ page.aboutMe.nameTh }}</h3>
            <p>{{ page.aboutMe.nameEn }}</p>
          </div>
        </article>

        <article class="aboutme-card aboutme-details" data-reveal>
          <h3>{{ page.aboutMe.personalTitle }}</h3>
          <dl>
            <template v-for="item in page.aboutMe.personal" :key="item.label">
              <dt>{{ item.label }}</dt>
              <dd>{{ item.value }}</dd>
            </template>
          </dl>
        </article>

        <article class="aboutme-card aboutme-skills" data-reveal>
          <h3>{{ page.aboutMe.skillsTitle }}</h3>
          <p><strong>{{ page.aboutMe.interestLabel }}</strong> {{ page.aboutMe.interests }}</p>
          <p><strong>{{ page.aboutMe.skillLabel }}</strong> {{ page.aboutMe.skills }}</p>
          <div class="aboutme-tags">
            <span v-for="skill in page.aboutMe.skillTags" :key="skill">{{ skill }}</span>
          </div>
        </article>

        <article class="aboutme-card aboutme-education" data-reveal>
          <h3>{{ page.aboutMe.educationTitle }}</h3>
          <div class="education-list">
            <div v-for="item in page.aboutMe.education" :key="item.title">
              <strong>{{ item.title }}</strong>
              <span>{{ item.school }}</span>
              <small v-if="item.detail">{{ item.detail }}</small>
            </div>
          </div>
        </article>
      </div>
    </section>

    <footer id="contact" class="premium-footer">
      <div>
        <p class="eyebrow">{{ page.footer.eyebrow }}</p>
        <h2>{{ page.footer.title }}</h2>
      </div>
      <div class="premium-footer__links">
        <a href="https://udonthaniexpo2026.com/" target="_blank" rel="noreferrer">{{ page.footer.official }}</a>
        <a href="mailto:interhort@doa.go.th">interhort@doa.go.th</a>
        <a href="#top">{{ page.footer.backToTop }}</a>
      </div>
    </footer>

    <a class="back-to-top-button" href="#top" :aria-label="page.footer.backToTop">
      <span>↑</span>
      <strong>{{ page.footer.backToTop }}</strong>
    </a>

    <Transition name="lightbox">
      <div v-if="lightboxImage" class="image-lightbox" role="dialog" aria-modal="true" @click.self="closeLightbox">
        <button class="image-lightbox__close" type="button" :aria-label="page.lightbox.close" @click="closeLightbox">×</button>
        <figure class="image-lightbox__frame">
          <img :src="lightboxImage.src" :alt="lightboxImage.alt" />
          <figcaption>
            <span>{{ lightboxImage.caption }}</span>
            <strong>{{ lightboxImage.title }}</strong>
          </figcaption>
        </figure>
      </div>
    </Transition>
  </main>
</template>

<script setup lang="ts">
import BotanicalScene from "~/components/BotanicalScene.client.vue"

type Locale = "th" | "en" | "zh"
type LightboxImage = {
  src: string
  alt: string
  title: string
  caption: string
}

const languages: Array<{ code: Locale; label: string }> = [
  { code: "th", label: "ไทย" },
  { code: "en", label: "EN" },
  { code: "zh", label: "中文" }
]

const locale = ref<Locale>("th")
const cursorRef = ref<HTMLElement | null>(null)
const leafCursorRef = ref<HTMLElement | null>(null)
const leafTrailRef = ref<HTMLElement | null>(null)
const timelineLineRef = ref<HTMLElement | null>(null)
const lightboxImage = ref<LightboxImage | null>(null)
const currentTime = ref(Date.now())
let cleanupPageAnimations: (() => void) | null = null
let countdownTimer: ReturnType<typeof setInterval> | null = null
const publicBase = useRuntimeConfig().app.baseURL.replace(/\/$/, "")
const publicAsset = (path: string) => `${publicBase}${path}`

const playLanguageBloom = (label: string, glyphs: string[]) => {
  if (!import.meta.client) return
  document.querySelectorAll(".language-bloom.is-dom-bloom").forEach((element) => element.remove())
  const bloom = document.createElement("div")
  bloom.className = "language-bloom is-dom-bloom"
  bloom.setAttribute("aria-hidden", "true")

  const ring = document.createElement("span")
  ring.className = "language-bloom__ring"
  bloom.appendChild(ring)

  const strong = document.createElement("strong")
  strong.textContent = label
  bloom.appendChild(strong)

  glyphs.forEach((glyph) => {
    const span = document.createElement("span")
    span.className = "language-bloom__glyph"
    span.textContent = glyph
    bloom.appendChild(span)
  })

  document.body.appendChild(bloom)
  window.setTimeout(() => bloom.remove(), 980)
}

const setLanguage = (code: Locale) => {
  locale.value = code
  const activeLanguage = languages.find((language) => language.code === code)
  const glyphs = code === "th" ? ["ธรรมชาติ", "บัว", "อุดร"] : code === "en" ? ["Nature", "Bloom", "Udon"] : ["自然", "莲花", "乌隆"]
  playLanguageBloom(activeLanguage?.label ?? code.toUpperCase(), glyphs)
  requestAnimationFrame(() => {
    window.dispatchEvent(new Event("resize"))
  })
}

const openLightbox = (image: LightboxImage) => {
  lightboxImage.value = image
  document.documentElement.classList.add("has-lightbox")
}

const closeLightbox = () => {
  lightboxImage.value = null
  document.documentElement.classList.remove("has-lightbox")
}

const openZoneImage = (zone: { image: string; imageAlt: string; title: string }) => {
  openLightbox({
    src: zone.image,
    alt: zone.imageAlt,
    title: zone.title,
    caption: page.value.zones.eyebrow
  })
}

const pages = {
  th: {
    langCode: "th",
    brand: { title: "UDON HORTI EXPO", subtitle: "1 พ.ย. 2569 - 14 มี.ค. 2570" },
    nav: [
      { href: "#about", label: "เกี่ยวกับ" },
      { href: "#zones", label: "โซนจัดแสดง" },
      { href: "#masterplan", label: "ผังงาน" },
      { href: "#showcase", label: "นวัตกรรมพืชสวน" },
      { href: "#timeline", label: "ไทม์ไลน์" },
      { href: "#gallery", label: "แกลเลอรี" },
      { href: "#location", label: "การเดินทาง" },
      { href: "#news", label: "ข่าวสาร" },
      { href: "#aboutme", label: "About Me" },
      { href: "#contact", label: "ติดต่อ" }
    ],
    hero: {
      eyebrow: "Udon Thani International Horticultural Expo 2026",
      title: "มหกรรมพืชสวนโลก อุดรธานี 2569",
      lede:
        "สัมผัสความงดงามของพืชสวนระดับโลกบนพื้นที่ชุ่มน้ำหนองแด ผ่านสวนอนาคต ดอกบัว แสง น้ำ และเรื่องราวความยั่งยืนที่เชื่อมผู้คนกับธรรมชาติ",
      primaryCta: "เข้าชมรายละเอียดงาน",
      secondaryCta: "สำรวจโซนจัดแสดง",
      facts: [
        { label: "กำหนดจัดงาน", value: "1 พฤศจิกายน 2569 - 14 มีนาคม 2570" },
        { label: "สถานที่", value: "พื้นที่ชุ่มน้ำหนองแด ตำบลกุดสระ อำเภอเมืองอุดรธานี" },
        { label: "พื้นที่รวม", value: "164.8 เฮกตาร์" }
      ]
    },
    countdown: {
      eyebrow: "Countdown to International Horticultural Expo 2026",
      title: "นับถอยหลังสู่มหกรรมพืชสวนโลก",
      dates: "1 พฤศจิกายน 2569 - 14 มีนาคม 2570",
      units: { days: "Day", hours: "Hour", minutes: "Minute", seconds: "Second" }
    },
    spectacle: {
      eyebrow: "Cinematic Garden Journey",
      title: "ภาพเล่าเรื่องของสวนพืชสวนโลกแบบเต็มตา",
      text:
        "วางภาพสำคัญของงานให้เหมือนฉากนิทรรศการกลางคืน มีชั้นภาพ แสงสะท้อน และจังหวะการลอยตัว เพื่อให้เว็บรู้สึกเหมือนกำลังเดินเข้าสู่สวนพืชสวนโลกจริง ๆ",
      images: [
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point1.webp",
          alt: "Visitor Center ภายในพื้นที่งาน",
          caption: "Arrival",
          title: "Visitor Center",
          text: "จุดเริ่มต้นของประสบการณ์"
        },
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point6.webp",
          alt: "เรือนกระจกและพื้นที่นวัตกรรมพืชสวน",
          caption: "Greenhouse",
          title: "Agricultural Innovation",
          text: "เรือนกระจกพืชสวนและนวัตกรรมเกษตร"
        },
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/city/city6.webp",
          alt: "ทะเลบัวแดง กุมภวาปี",
          caption: "Nature",
          title: "Red Lotus Sea",
          text: "แรงบันดาลใจจากเมืองแห่งดอกบัว"
        }
      ]
    },
    about: {
      eyebrow: "Experience Nature, Embrace Sustainability",
      title: "ความหลากหลายแห่งสรรพชีวิต: สายสัมพันธ์แห่งผู้คน สายน้ำ และพืชพรรณ",
      text:
        "งานมหกรรมพืชสวนโลกจังหวัดอุดรธานี พ.ศ. 2569 สะท้อนวิสัยทัศน์ของโลกที่อยู่ร่วมกันอย่างกลมเกลียว แบ่งปันความอุดมสมบูรณ์จากแม่น้ำอันยิ่งใหญ่ ฟื้นสายสัมพันธ์แห่งมิตรภาพสู่อนุภูมิภาคลุ่มแม่น้ำโขง และเป็นงานพืชสวนโลกบนพื้นที่ชุ่มน้ำครั้งแรกของโลก"
    },
    storyPillars: [
      {
        kicker: "People",
        title: "สายสัมพันธ์แห่งผู้คน",
        text: "เชื่อมผู้เข้าชมเข้ากับวัฒนธรรมอีสาน ความเป็นมิตรของอุดรธานี และเครือข่ายความร่วมมือในอนุภูมิภาคลุ่มแม่น้ำโขง"
      },
      {
        kicker: "Water",
        title: "สายน้ำและพื้นที่ชุ่มน้ำ",
        text: "พื้นที่ชุ่มน้ำหนองแดคือฉากหลักของงาน เล่าเรื่องความอุดมสมบูรณ์ ระบบนิเวศ และการใช้ชีวิตร่วมกับน้ำอย่างเคารพธรรมชาติ"
      },
      {
        kicker: "Plants",
        title: "พืชพรรณและนวัตกรรม",
        text: "นำเสนอศักยภาพพืชสวนไทย ความรู้ด้านพืชสวน เทคโนโลยีเกษตรสมัยใหม่ และแรงบันดาลใจจากความหลากหลายของธรรมชาติ"
      }
    ],
    aboutMe: {
      eyebrow: "About Me",
      title: "ข้อมูลส่วนตัว",
      initials: "KS",
      profileLabel: "Student Profile",
      nameTh: "กฤษกร สาระขันธ์",
      nameEn: "Kitsakon Sarakhan",
      personalTitle: "ข้อมูลส่วนตัว",
      personal: [
        { label: "รหัสนักศึกษา", value: "66040233104" },
        { label: "มหาวิทยาลัย", value: "มหาวิทยาลัยราชภัฏอุดรธานี" },
        { label: "สาขา", value: "IT คณะวิทยาศาสตร์ (ปี 3)" }
      ],
      skillsTitle: "ทักษะและความสนใจ",
      interestLabel: "ความสนใจ:",
      interests: "React, Node.js, Java, JavaScript",
      skillLabel: "ทักษะ:",
      skills: "HTML, CSS, Python, Java",
      skillTags: ["React", "Node.js", "Java", "JavaScript", "Python", "HTML/CSS"],
      educationTitle: "ประวัติการศึกษา",
      education: [
        { title: "ปริญญาตรี (ปัจจุบัน)", school: "มหาวิทยาลัยราชภัฏอุดรธานี", detail: "สาขา IT คณะวิทยาศาสตร์" },
        { title: "ปวช.", school: "วิทยาลัยเทคนิคอุดรธานี", detail: "" },
        { title: "มัธยมต้น", school: "โรงเรียนประจักษ์ศิลปาคาร", detail: "" },
        { title: "ประถมศึกษา", school: "โรงเรียนอุดรคริสเตียนวิทยา", detail: "" }
      ]
    },
    zones: {
      eyebrow: "Exhibition Zones",
      title: "โซนสำคัญภายในงาน",
      openLabel: "ดูรูปเต็ม",
      items: [
        {
          number: "01",
          title: "Visitor Center",
          image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point1.webp",
          imageAlt: "อาคาร Visitor Center ภายในพื้นที่งาน",
          text: "อาคารต้อนรับหลัก ให้ข้อมูล อำนวยความสะดวก และเป็นจุดเริ่มต้นของประสบการณ์ก่อนเข้าสู่พื้นที่จัดแสดง"
        },
        {
          number: "02",
          title: "Commemorative Building",
          image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point2.webp",
          imageAlt: "อาคารเฉลิมพระเกียรติภายในพื้นที่งาน",
          text: "อาคารที่ได้รับแรงบันดาลใจจากวัดป่าภูก้อน ถ่ายทอดความสงบ งดงาม และศรัทธาของชาวอุดรธานี"
        },
        {
          number: "03",
          title: "Exhibition Building",
          image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point3.webp",
          imageAlt: "อาคารจัดแสดงภายในพื้นที่งาน",
          text: "อาคารแนวคิดจากไซ เครื่องมือประมงพื้นบ้าน เล่าเรื่องภูมิปัญญาและความผูกพันระหว่างผู้คนกับสายน้ำ"
        },
        {
          number: "04",
          title: "International Garden",
          image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point11.webp",
          imageAlt: "พื้นที่สวนนานาชาติและสวนจัดแสดง",
          text: "พื้นที่สวนจากนานาชาติและสวนจัดแสดงร่วมสมัย เชื่อมสถาปัตยกรรมท้องถิ่นกับมุมมองพืชสวนระดับโลก"
        },
        {
          number: "05",
          title: "Waterfront Activity Plaza",
          image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point4.webp",
          imageAlt: "พื้นที่กิจกรรมริมน้ำภายในงาน",
          text: "ลานกิจกรรมริมน้ำสำหรับพักผ่อน พบปะ และชมภูมิทัศน์ของหนองแดในบรรยากาศสดชื่น"
        },
        {
          number: "06",
          title: "Agricultural Innovation",
          image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point6.webp",
          imageAlt: "เรือนกระจกและพื้นที่นวัตกรรมพืชสวน",
          text: "พื้นที่นวัตกรรมเกษตร indoor farming พืชเศรษฐกิจ โดรน และเทคโนโลยีที่ช่วยยกระดับพืชสวนไทย"
        }
      ]
    },
    masterPlan: {
      eyebrow: "Official Master Plan",
      title: "ผังพื้นที่งานหนองแด: สวนพืชสวนโลกบนพื้นที่ชุ่มน้ำ",
      text:
        "แผนผังพื้นที่งานจากเว็บไซต์ทางการแสดงให้เห็นว่างานไม่ได้เป็นเพียงสวนจัดแสดง แต่เป็นเมืองพืชสวนริมพื้นที่ชุ่มน้ำ มีอาคารนิทรรศการ สวนนานาชาติ สวนกล้วยไม้ สวนไม้ดอกไม้ประดับ พื้นที่ผีเสื้อ อาคารเรือนกระจก หมู่บ้านอีสาน และสะพานข้ามน้ำที่เชื่อมประสบการณ์ทั้งหมดเข้าด้วยกัน",
      image: publicAsset("/assets/expo-masterplan.png"),
      imageAlt: "ผังพื้นที่งานมหกรรมพืชสวนโลก อุดรธานี 2569 พร้อมป้ายกำกับโซนต่าง ๆ",
      imageTitle: "ผังพื้นที่งานมหกรรมพืชสวนโลก อุดรธานี 2569",
      imageCaption: "คลิกเพื่อชมรายละเอียดแบบเต็มจอ",
      openLabel: "คลิกเพื่อขยายภาพ",
      sourceLabel: "ข้อมูลจาก",
      sources: [
        { label: "เว็บไซต์ทางการ", href: "https://udonthaniexpo2026.com/" },
        { label: "Expo Site", href: "https://udonthaniexpo2026.com/exposite" }
      ],
      stats: [
        { value: "164.8", label: "เฮกตาร์ พื้นที่จัดงานรวม" },
        { value: "136", label: "วันของประสบการณ์พืชสวนโลก" },
        { value: "Wetland", label: "พื้นที่ชุ่มน้ำหนองแดเป็นฉากหลัก" }
      ],
      hotspots: [
        {
          kicker: "Arrival",
          title: "Reception & Information Center",
          text: "อาคารต้อนรับ ศูนย์อาหาร และศูนย์ประชาสัมพันธ์ถูกวางไว้ด้านหน้า เพื่อให้ผู้เข้าชมเริ่มต้นการเดินทางอย่างเป็นระบบ"
        },
        {
          kicker: "Gardens",
          title: "International Gardens & Corporate Gardens",
          text: "พื้นที่สวนจากนานาชาติและสวนองค์กรช่วยสร้างมิติของงานระดับโลก เชื่อมการออกแบบภูมิทัศน์เข้ากับเรื่องเล่าของแต่ละประเทศและหน่วยงาน"
        },
        {
          kicker: "Botanical",
          title: "Orchid, Cactus, Indoor & Outdoor Plant Buildings",
          text: "อาคารจัดแสดงกล้วยไม้ ต้นกระบองเพชร ไม้ในร่ม ไม้กลางแจ้ง และสวนผีเสื้อ ทำให้ผู้เข้าชมได้เห็นความหลากหลายของพืชสวนทั้งในและนอกอาคาร"
        },
        {
          kicker: "Culture",
          title: "Isan Village & Wetland Experience",
          text: "หมู่บ้านอีสาน สะพานข้ามน้ำ และประสบการณ์พื้นที่ชุ่มน้ำบึงบัวช่วยเล่าเอกลักษณ์ท้องถิ่น พร้อมเชื่อมธรรมชาติ น้ำ และวิถีชีวิตเข้าด้วยกัน"
        }
      ]
    },
    showcase: {
      eyebrow: "Interactive Botanical Showcase",
      title: "ศักยภาพพืชสวนไทยและพื้นที่ชุ่มน้ำ",
      text:
        "ฉาก 3D กลางหน้าเว็บจำลองดอกบัวลอยน้ำ โดมพืชสวน แสง และละอองเกสรที่ค่อย ๆ เติบโตตามการเลื่อนหน้า เพื่อเล่าแนวคิด Green Living, Long Life Education, BCG Economy และเทคโนโลยีสีเขียวในแบบที่สัมผัสได้",
      metrics: [
        { value: "BCG", label: "Bio-Circular-Green Economy Model Hub" },
        { value: "Wetland", label: "งานพืชสวนโลกบนพื้นที่ชุ่มน้ำครั้งแรกของโลก" },
        { value: "Green Living", label: "อาคาร พลังงาน การเดินทาง และวิถีชีวิตที่เป็นมิตรต่อสิ่งแวดล้อม" }
      ]
    },
    timeline: {
      eyebrow: "Timeline",
      title: "เส้นทางสู่มหกรรมพืชสวนโลก",
      items: [
        {
          year: "Vision",
          title: "โลกที่อยู่ร่วมกันอย่างกลมเกลียว",
          text: "แกนคิดของงานคือการเชื่อมผู้คน สายน้ำ และพืชพรรณ สู่การดำรงชีวิตที่ยั่งยืน"
        },
        {
          year: "Preparation",
          title: "พัฒนาพื้นที่หนองแด",
          text: "พื้นที่จัดงานรวม 164.8 เฮกตาร์ ถูกวางให้เป็นสวนพืชสวนระดับนานาชาติบนพื้นที่ชุ่มน้ำ"
        },
        {
          year: "Opening",
          title: "1 พฤศจิกายน 2569 - 14 มีนาคม 2570",
          text: "ช่วงเวลาจัดงานอย่างเป็นทางการของ Udon Thani International Horticultural Expo 2026"
        },
        {
          year: "Future",
          title: "เมืองสีเขียวหลังงาน",
          text: "แนวคิดของโครงการต่อยอดสู่พื้นที่เรียนรู้ พื้นที่พักผ่อน และแรงบันดาลใจด้านความยั่งยืนของอุดรธานี"
        }
      ]
    },
    gallery: {
      eyebrow: "Living Gallery",
      title: "อุดรธานี เมืองแห่งพืชสวนและวัฒนธรรม",
      openLabel: "ขยายภาพ",
      images: [
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point1.webp",
          alt: "Visitor Center ภายในพื้นที่งาน",
          caption: "Visitor Center",
          title: "จุดเริ่มต้นของประสบการณ์",
          text: "อาคารต้อนรับหลักสำหรับข้อมูลและการอำนวยความสะดวก ก่อนเข้าสู่สวนพืชสวนโลกบนพื้นที่หนองแด"
        },
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point2.webp",
          alt: "Commemorative Building ภายในงาน",
          caption: "Commemorative Building",
          title: "แรงบันดาลใจจากวัดป่าภูก้อน",
          text: "สถาปัตยกรรมที่สะท้อนความสงบ ศรัทธา และเอกลักษณ์ของจังหวัดอุดรธานี"
        },
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point6.webp",
          alt: "Greenhouse ภายในพื้นที่งาน",
          caption: "Greenhouse",
          title: "เรือนกระจกพืชสวนร่วมสมัย",
          text: "พื้นที่จัดแสดงพรรณไม้ในอาคารกระจกที่ตีความเรือนแฝดอีสานให้ร่วมสมัยและโปร่งเบา"
        },
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/city/city6.webp",
          alt: "ทะเลบัวแดง กุมภวาปี",
          caption: "Red Lotus Sea",
          title: "เสน่ห์ธรรมชาติของอุดรธานี",
          text: "ทะเลบัวแดงคือภาพจำสำคัญของเมือง สะท้อนความงามของน้ำ ดอกไม้ และภูมิทัศน์อีสาน"
        }
      ]
    },
    location: {
      eyebrow: "Location Experience",
      title: "เดินทางสู่อุดรธานีได้หลายเส้นทาง",
      text:
        "เว็บไซต์ทางการแนะนำการเดินทางจากกรุงเทพฯ สู่อุดรธานีได้ทั้งเครื่องบิน รถยนต์ และรถไฟ ก่อนเข้าสู่พื้นที่จัดงานที่หนองแด อำเภอเมืองอุดรธานี",
      core: "Expo Site",
      lotus: "Red Lotus Sea",
      museum: "Ban Chiang",
      mapLabel: "Official City Map",
      mapTitle: "แผนที่เมืองอุดรธานีและจุดหมายสำคัญ",
      cityMap: "https://udonthaniexpo2026.com/assets/frontend/images/city/city_map.svg",
      cityMapAlt: "แผนที่เมืองอุดรธานีจากเว็บไซต์ทางการ",
      expoMap: "https://udonthaniexpo2026.com/assets/frontend/images/expomap.webp",
      expoMapAlt: "แผนผังพื้นที่จัดงานมหกรรมพืชสวนโลกอุดรธานี 2569",
      expoMapLabel: "Expo Site Map",
      expoMapTitle: "แผนผังพื้นที่งานหนองแด",
      routes: ["เครื่องบิน DMK/BKK - UTH : 1 ชม.", "รถยนต์ กรุงเทพฯ - อุดรธานี : 7 ชม.", "รถไฟ กรุงเทพฯ - อุดรธานี : 9 ชม."],
      mapPins: [
        {
          label: "Expo Site",
          className: "travel-pin--expo",
          href: "https://www.google.com/maps/search/?api=1&query=Nong+Dae+Wetland+Kut+Sa+Mueang+Udon+Thani"
        },
        {
          label: "Ban Chiang",
          className: "travel-pin--museum",
          href: "https://www.google.com/maps/search/?api=1&query=Ban+Chiang+National+Museum+Udon+Thani"
        },
        {
          label: "Red Lotus Sea",
          className: "travel-pin--lotus",
          href: "https://www.google.com/maps/search/?api=1&query=Red+Lotus+Sea+Udon+Thani"
        }
      ],
      mapLinks: [
        {
          kicker: "Event Site",
          title: "พื้นที่จัดงานหนองแด",
          href: "https://www.google.com/maps/search/?api=1&query=Nong+Dae+Wetland+Kut+Sa+Mueang+Udon+Thani"
        },
        {
          kicker: "Airport",
          title: "ท่าอากาศยานอุดรธานี",
          href: "https://www.google.com/maps/search/?api=1&query=Udon+Thani+International+Airport"
        },
        {
          kicker: "Railway",
          title: "สถานีรถไฟอุดรธานี",
          href: "https://www.google.com/maps/search/?api=1&query=Udon+Thani+Railway+Station"
        },
        {
          kicker: "Culture",
          title: "พิพิธภัณฑสถานแห่งชาติบ้านเชียง",
          href: "https://www.google.com/maps/search/?api=1&query=Ban+Chiang+National+Museum+Udon+Thani"
        },
        {
          kicker: "Nature",
          title: "ทะเลบัวแดง กุมภวาปี",
          href: "https://www.google.com/maps/search/?api=1&query=Red+Lotus+Sea+Udon+Thani"
        }
      ]
    },
    news: {
      eyebrow: "Official Updates",
      title: "ข่าวและความคืบหน้าจากเว็บไซต์ทางการ",
      items: [
        {
          tag: "International Garden",
          title: "ไทย-ภูฏาน เดินหน้าความร่วมมือจัดสวนนานาชาติ",
          text: "หนึ่งในความเคลื่อนไหวสำคัญคือการประสานความร่วมมือกับประเทศต่าง ๆ เพื่อสร้างมิติของสวนระดับนานาชาติ"
        },
        {
          tag: "AIPH",
          title: "นำเสนอรายงานความก้าวหน้าต่อ AIPH",
          text: "สะท้อนความพร้อมของโครงการในฐานะงานพืชสวนระดับนานาชาติที่อยู่ภายใต้การติดตามของสมาคมพืชสวนระหว่างประเทศ"
        },
        {
          tag: "Progress",
          title: "ความพร้อมงานอุดรธานี 2569 คืบหน้ากว่า 77%",
          text: "ข่าวความคืบหน้าช่วยสร้างความเชื่อมั่นต่อผู้เข้าชม ผู้ร่วมจัดแสดง และหน่วยงานที่เกี่ยวข้อง"
        }
      ]
    },
    footer: {
      eyebrow: "UDON HORTI EXPO 2026",
      title: "พบกันที่สวนพืชสวนโลกบนพื้นที่ชุ่มน้ำหนองแด",
      official: "เว็บไซต์ทางการ",
      backToTop: "กลับขึ้นด้านบน"
    },
    lightbox: {
      close: "ปิดภาพ"
    }
  },
  en: {
    langCode: "en",
    brand: { title: "UDON HORTI EXPO", subtitle: "1 NOV 2026 - 14 MAR 2027" },
    nav: [
      { href: "#about", label: "About" },
      { href: "#zones", label: "Zones" },
      { href: "#masterplan", label: "Master Plan" },
      { href: "#showcase", label: "Horticultural Innovation" },
      { href: "#timeline", label: "Timeline" },
      { href: "#gallery", label: "Gallery" },
      { href: "#location", label: "Location" },
      { href: "#news", label: "News" },
      { href: "#aboutme", label: "About Me" },
      { href: "#contact", label: "Contact" }
    ],
    hero: {
      eyebrow: "Udon Thani International Horticultural Expo 2026",
      title: "Udon Thani International Horticultural Expo 2026",
      lede:
        "Step into a luminous wetland garden where lotus, water, botanical domes, and soft moving light tell a story of nature, people, and sustainable living.",
      primaryCta: "View Event Details",
      secondaryCta: "Explore Exhibition Zones",
      facts: [
        { label: "Event Dates", value: "1 November 2026 - 14 March 2027" },
        { label: "Venue", value: "Nong Dae Wetland, Kut Sa Sub-district, Mueang Udon Thani" },
        { label: "Total Area", value: "164.8 hectares" }
      ]
    },
    countdown: {
      eyebrow: "Countdown to International Horticultural Expo 2026",
      title: "Countdown to the World Horticultural Expo",
      dates: "1 November 2026 - 14 March 2027",
      units: { days: "Day", hours: "Hour", minutes: "Minute", seconds: "Second" }
    },
    spectacle: {
      eyebrow: "Cinematic Garden Journey",
      title: "A Full-Screen Visual Story of the Expo",
      text:
        "Signature images are staged like a night exhibition, with layered depth, reflected light, and floating motion so the site feels like walking into the garden before the event begins.",
      images: [
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point1.webp",
          alt: "Visitor Center at the expo site",
          caption: "Arrival",
          title: "Visitor Center",
          text: "The first welcome moment"
        },
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point6.webp",
          alt: "Greenhouse and horticultural innovation area",
          caption: "Greenhouse",
          title: "Agricultural Innovation",
          text: "Botanical glasshouse and agricultural innovation"
        },
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/city/city6.webp",
          alt: "Red Lotus Sea",
          caption: "Nature",
          title: "Red Lotus Sea",
          text: "Inspired by Udon Thani's lotus landscape"
        }
      ]
    },
    about: {
      eyebrow: "Experience Nature, Embrace Sustainability",
      title: "Diversity of Life: Connecting People, Water and Plants for Sustainable Living",
      text:
        "Udon Thani International Horticultural Expo 2026 reflects a vision of harmony among people, water, and plant life. Set at Nong Dae Wetland, it brings the richness of the Mekong subregion into a world-class horticultural experience."
    },
    storyPillars: [
      {
        kicker: "People",
        title: "Connections Between People",
        text: "The expo celebrates Isan hospitality, local culture, and international collaboration across the Mekong subregion."
      },
      {
        kicker: "Water",
        title: "Water and Wetlands",
        text: "Nong Dae Wetland becomes the living stage of the event, presenting biodiversity, abundance, and a respectful relationship with water."
      },
      {
        kicker: "Plants",
        title: "Plants and Innovation",
        text: "The exhibition highlights Thai horticultural potential, modern agriculture, botanical knowledge, and inspiration from natural diversity."
      }
    ],
    aboutMe: {
      eyebrow: "About Me",
      title: "Student Profile",
      initials: "KS",
      profileLabel: "Student Profile",
      nameTh: "กฤษกร สาระขันธ์",
      nameEn: "Kitsakon Sarakhan",
      personalTitle: "Personal Information",
      personal: [
        { label: "Student ID", value: "66040233104" },
        { label: "University", value: "Udon Thani Rajabhat University" },
        { label: "Major", value: "IT, Faculty of Science (Year 3)" }
      ],
      skillsTitle: "Skills and Interests",
      interestLabel: "Interests:",
      interests: "React, Node.js, Java, JavaScript",
      skillLabel: "Skills:",
      skills: "HTML, CSS, Python, Java",
      skillTags: ["React", "Node.js", "Java", "JavaScript", "Python", "HTML/CSS"],
      educationTitle: "Education",
      education: [
        { title: "Bachelor's Degree (Current)", school: "Udon Thani Rajabhat University", detail: "IT, Faculty of Science" },
        { title: "Vocational Certificate", school: "Udon Thani Technical College", detail: "" },
        { title: "Lower Secondary", school: "Prachaksinlapakhan School", detail: "" },
        { title: "Primary School", school: "Udon Christian Wittaya School", detail: "" }
      ]
    },
    zones: {
      eyebrow: "Exhibition Zones",
      title: "Signature Zones of the Expo",
      openLabel: "View full image",
      items: [
        {
          number: "01",
          title: "Visitor Center",
          image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point1.webp",
          imageAlt: "Visitor Center at the expo site",
          text: "The welcome hub for information, orientation, and services before visitors begin their exhibition journey."
        },
        {
          number: "02",
          title: "Commemorative Building",
          image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point2.webp",
          imageAlt: "Commemorative Building at the expo site",
          text: "Inspired by Wat Pa Phu Kon, this building expresses serenity, beauty, and the spiritual character of Udon Thani."
        },
        {
          number: "03",
          title: "Exhibition Building",
          image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point3.webp",
          imageAlt: "Exhibition Building at the expo site",
          text: "Inspired by the traditional Sai fish trap, the building tells stories of local wisdom and life along the water."
        },
        {
          number: "04",
          title: "International Garden",
          image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point11.webp",
          imageAlt: "International garden area at the expo site",
          text: "A collection of international gardens and contemporary displays connecting local architecture with global horticulture."
        },
        {
          number: "05",
          title: "Waterfront Activity Plaza",
          image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point4.webp",
          imageAlt: "Waterfront activity area at the expo site",
          text: "A waterside plaza for events, relaxation, and scenic views across the Nong Dae landscape."
        },
        {
          number: "06",
          title: "Agricultural Innovation",
          image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point6.webp",
          imageAlt: "Greenhouse and horticultural innovation area",
          text: "A showcase of indoor farming, economic crops, drones, and technologies that advance Thai horticulture."
        }
      ]
    },
    masterPlan: {
      eyebrow: "Official Master Plan",
      title: "Nong Dae Site Plan: A Wetland Garden City for the Expo",
      text:
        "The official site plan presents the expo as more than a garden display. It is a wetland botanical city with exhibition buildings, international gardens, orchid and ornamental plant zones, greenhouses, an Isan village, butterfly gardens, activity areas, and water-crossing bridges that connect the whole visitor journey.",
      image: publicAsset("/assets/expo-masterplan.png"),
      imageAlt: "Master plan of Udon Thani International Horticultural Expo 2026 with labeled exhibition zones",
      imageTitle: "Udon Thani International Horticultural Expo 2026 Site Plan",
      imageCaption: "Click to view the full-size plan",
      openLabel: "Click to enlarge",
      sourceLabel: "Sources",
      sources: [
        { label: "Official Website", href: "https://udonthaniexpo2026.com/" },
        { label: "Expo Site", href: "https://udonthaniexpo2026.com/exposite" }
      ],
      stats: [
        { value: "164.8", label: "hectares of total site area" },
        { value: "136", label: "days of world horticultural experiences" },
        { value: "Wetland", label: "Nong Dae landscape as the living stage" }
      ],
      hotspots: [
        {
          kicker: "Arrival",
          title: "Reception & Information Center",
          text: "The reception, food center, and information center are placed at the front of the site to create a clear and comfortable arrival sequence."
        },
        {
          kicker: "Gardens",
          title: "International Gardens & Corporate Gardens",
          text: "International and corporate gardens give the expo a global dimension, connecting landscape design with stories from countries and organizations."
        },
        {
          kicker: "Botanical",
          title: "Orchid, Cactus, Indoor & Outdoor Plant Buildings",
          text: "The orchid, cactus, indoor plant, outdoor plant, and butterfly garden zones showcase horticultural diversity across both indoor and outdoor environments."
        },
        {
          kicker: "Culture",
          title: "Isan Village & Wetland Experience",
          text: "The Isan village, water-crossing bridge, and Bung-Bua wetland experience bring local identity, water, nature, and daily life into one journey."
        }
      ]
    },
    showcase: {
      eyebrow: "Interactive Botanical Showcase",
      title: "Thai Horticulture and Wetland Potential",
      text:
        "The real-time 3D scene turns the expo concept into a floating lotus garden with reflective water, a botanical dome, pollen, fireflies, and scroll-linked light that grows as the story unfolds.",
      metrics: [
        { value: "BCG", label: "Bio-Circular-Green Economy Model Hub" },
        { value: "Wetland", label: "A world horticultural expo shaped by a living wetland landscape" },
        { value: "Green Living", label: "Buildings, energy, mobility, and lifestyles designed with nature in mind" }
      ]
    },
    timeline: {
      eyebrow: "Timeline",
      title: "Journey to the World Horticultural Expo",
      items: [
        {
          year: "Vision",
          title: "A World Living in Harmony",
          text: "The core idea connects people, water, and plants toward a more sustainable way of living."
        },
        {
          year: "Preparation",
          title: "Developing Nong Dae Wetland",
          text: "The 164.8-hectare site is planned as an international horticultural garden on a wetland landscape."
        },
        {
          year: "Opening",
          title: "1 November 2026 - 14 March 2027",
          text: "The official event period of Udon Thani International Horticultural Expo 2026."
        },
        {
          year: "Future",
          title: "A Greener Udon Thani",
          text: "The project aims to inspire learning spaces, leisure landscapes, and long-term sustainability for the city."
        }
      ]
    },
    gallery: {
      eyebrow: "Living Gallery",
      title: "Udon Thani, Thailand",
      openLabel: "Expand image",
      images: [
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point1.webp",
          alt: "Visitor Center at the expo site",
          caption: "Visitor Center",
          title: "The First Welcome Moment",
          text: "The main arrival hub for information, orientation, and guest services before entering the garden experience."
        },
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point2.webp",
          alt: "Commemorative Building at the expo",
          caption: "Commemorative Building",
          title: "Inspired by Wat Pa Phu Kon",
          text: "A calm architectural landmark reflecting the beauty, faith, and cultural identity of Udon Thani."
        },
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point6.webp",
          alt: "Greenhouse at the expo site",
          caption: "Greenhouse",
          title: "A Contemporary Botanical Glasshouse",
          text: "A plant display space that reinterprets the traditional Isan twin-house identity through a bright modern greenhouse."
        },
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/city/city6.webp",
          alt: "Red Lotus Sea",
          caption: "Red Lotus Sea",
          title: "A Natural Icon of Udon Thani",
          text: "A signature landscape where water, lotus flowers, and the gentle rhythm of the province come together."
        }
      ]
    },
    location: {
      eyebrow: "Location Experience",
      title: "Travel to Udon Thani With Ease",
      text:
        "The official website introduces several routes from Bangkok to Udon Thani by plane, car, and train, leading to the Nong Dae event site in Mueang Udon Thani.",
      core: "Expo Site",
      lotus: "Red Lotus Sea",
      museum: "Ban Chiang",
      mapLabel: "Official City Map",
      mapTitle: "Udon Thani Map and Key Destinations",
      cityMap: "https://udonthaniexpo2026.com/assets/frontend/images/city/city_map.svg",
      cityMapAlt: "Official map of Udon Thani destinations",
      expoMap: "https://udonthaniexpo2026.com/assets/frontend/images/expomap.webp",
      expoMapAlt: "Expo site map of Udon Thani International Horticultural Expo 2026",
      expoMapLabel: "Expo Site Map",
      expoMapTitle: "Nong Dae Exhibition Layout",
      routes: ["DMK/BKK - UTH : 1 hr", "Bangkok - Udon Thani : 7 hrs", "Bangkok - Udon Thani : 9 hrs"],
      mapPins: [
        {
          label: "Expo Site",
          className: "travel-pin--expo",
          href: "https://www.google.com/maps/search/?api=1&query=Nong+Dae+Wetland+Kut+Sa+Mueang+Udon+Thani"
        },
        {
          label: "Ban Chiang",
          className: "travel-pin--museum",
          href: "https://www.google.com/maps/search/?api=1&query=Ban+Chiang+National+Museum+Udon+Thani"
        },
        {
          label: "Red Lotus Sea",
          className: "travel-pin--lotus",
          href: "https://www.google.com/maps/search/?api=1&query=Red+Lotus+Sea+Udon+Thani"
        }
      ],
      mapLinks: [
        {
          kicker: "Event Site",
          title: "Nong Dae Expo Site",
          href: "https://www.google.com/maps/search/?api=1&query=Nong+Dae+Wetland+Kut+Sa+Mueang+Udon+Thani"
        },
        {
          kicker: "Airport",
          title: "Udon Thani International Airport",
          href: "https://www.google.com/maps/search/?api=1&query=Udon+Thani+International+Airport"
        },
        {
          kicker: "Railway",
          title: "Udon Thani Railway Station",
          href: "https://www.google.com/maps/search/?api=1&query=Udon+Thani+Railway+Station"
        },
        {
          kicker: "Culture",
          title: "Ban Chiang National Museum",
          href: "https://www.google.com/maps/search/?api=1&query=Ban+Chiang+National+Museum+Udon+Thani"
        },
        {
          kicker: "Nature",
          title: "Red Lotus Sea",
          href: "https://www.google.com/maps/search/?api=1&query=Red+Lotus+Sea+Udon+Thani"
        }
      ]
    },
    news: {
      eyebrow: "Official Updates",
      title: "News and Progress From the Official Website",
      items: [
        {
          tag: "International Garden",
          title: "Thailand and Bhutan Move Forward on International Garden Collaboration",
          text: "International cooperation is one of the key movements shaping the expo into a global garden experience."
        },
        {
          tag: "AIPH",
          title: "Progress Report Presented to AIPH",
          text: "The project continues to demonstrate readiness as an international horticultural event monitored by AIPH."
        },
        {
          tag: "Progress",
          title: "Expo Preparation Reported at More Than 77%",
          text: "Progress updates build confidence for visitors, exhibitors, and partner organizations."
        }
      ]
    },
    footer: {
      eyebrow: "UDON HORTI EXPO 2026",
      title: "See You at the World Horticultural Garden on Nong Dae Wetland",
      official: "Official Website",
      backToTop: "Back to top"
    },
    lightbox: {
      close: "Close image"
    }
  },
  zh: {
    langCode: "zh-Hans",
    brand: { title: "UDON HORTI EXPO", subtitle: "2026.11.1 - 2027.3.14" },
    nav: [
      { href: "#about", label: "关于" },
      { href: "#zones", label: "展区" },
      { href: "#masterplan", label: "总平面图" },
      { href: "#showcase", label: "园艺创新" },
      { href: "#timeline", label: "时间线" },
      { href: "#gallery", label: "画廊" },
      { href: "#location", label: "交通" },
      { href: "#news", label: "新闻" },
      { href: "#aboutme", label: "About Me" },
      { href: "#contact", label: "联系" }
    ],
    hero: {
      eyebrow: "Udon Thani International Horticultural Expo 2026",
      title: "2026 乌隆他尼世界园艺博览会",
      lede: "走进一座会呼吸的未来湿地花园，在莲花、水面、园艺穹顶与柔和光影之间，感受自然、人与可持续生活的相连。",
      primaryCta: "查看活动详情",
      secondaryCta: "探索展区",
      facts: [
        { label: "举办日期", value: "2026年11月1日 - 2027年3月14日" },
        { label: "地点", value: "乌隆他尼府 Mueang 区 Kut Sa 分区 Nong Dae 湿地" },
        { label: "总面积", value: "164.8 公顷" }
      ]
    },
    countdown: {
      eyebrow: "Countdown to International Horticultural Expo 2026",
      title: "世界园艺博览会倒计时",
      dates: "2026年11月1日 - 2027年3月14日",
      units: { days: "Day", hours: "Hour", minutes: "Minute", seconds: "Second" }
    },
    spectacle: {
      eyebrow: "Cinematic Garden Journey",
      title: "以影像展开的世界园艺花园",
      text:
        "把展会的重要画面组合成夜间展览般的视觉场景，通过层次、反射光与漂浮动势，让网站像一次提前进入花园的沉浸体验。",
      images: [
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point1.webp",
          alt: "展会游客中心",
          caption: "Arrival",
          title: "Visitor Center",
          text: "旅程的迎宾起点"
        },
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point6.webp",
          alt: "温室与园艺创新区域",
          caption: "Greenhouse",
          title: "Agricultural Innovation",
          text: "植物温室与农业创新"
        },
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/city/city6.webp",
          alt: "红莲湖",
          caption: "Nature",
          title: "Red Lotus Sea",
          text: "来自乌隆他尼莲花景观的灵感"
        }
      ]
    },
    about: {
      eyebrow: "Experience Nature, Embrace Sustainability",
      title: "生命的多样性：连接人、水与植物，走向可持续生活",
      text:
        "2026 乌隆他尼世界园艺博览会呈现人与自然和谐共生的愿景。展会以 Nong Dae 湿地为舞台，把湄公河次区域的丰富生态、文化与园艺创新带入国际级体验。"
    },
    storyPillars: [
      {
        kicker: "People",
        title: "人与人的连接",
        text: "展会展现伊森地区的热情、乌隆他尼的文化魅力，以及湄公河次区域的国际合作。"
      },
      {
        kicker: "Water",
        title: "水与湿地",
        text: "Nong Dae 湿地是展会的核心场景，讲述生物多样性、丰饶生态与尊重水环境的生活方式。"
      },
      {
        kicker: "Plants",
        title: "植物与创新",
        text: "展会展示泰国园艺潜力、现代农业、植物知识，以及来自自然多样性的灵感。"
      }
    ],
    aboutMe: {
      eyebrow: "About Me",
      title: "学生资料",
      initials: "KS",
      profileLabel: "Student Profile",
      nameTh: "กฤษกร สาระขันธ์",
      nameEn: "Kitsakon Sarakhan",
      personalTitle: "个人信息",
      personal: [
        { label: "学号", value: "66040233104" },
        { label: "大学", value: "Udon Thani Rajabhat University" },
        { label: "专业", value: "IT，科学学院（三年级）" }
      ],
      skillsTitle: "技能与兴趣",
      interestLabel: "兴趣：",
      interests: "React, Node.js, Java, JavaScript",
      skillLabel: "技能：",
      skills: "HTML, CSS, Python, Java",
      skillTags: ["React", "Node.js", "Java", "JavaScript", "Python", "HTML/CSS"],
      educationTitle: "教育经历",
      education: [
        { title: "本科（目前）", school: "Udon Thani Rajabhat University", detail: "IT，科学学院" },
        { title: "职业证书", school: "Udon Thani Technical College", detail: "" },
        { title: "初中", school: "Prachaksinlapakhan School", detail: "" },
        { title: "小学", school: "Udon Christian Wittaya School", detail: "" }
      ]
    },
    zones: {
      eyebrow: "Exhibition Zones",
      title: "博览会重点展区",
      openLabel: "查看大图",
      items: [
        {
          number: "01",
          title: "游客中心",
          image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point1.webp",
          imageAlt: "展会游客中心",
          text: "提供导览、资讯与服务，是游客进入展会体验之前的迎宾枢纽。"
        },
        {
          number: "02",
          title: "纪念建筑",
          image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point2.webp",
          imageAlt: "展会纪念建筑",
          text: "灵感来自 Wat Pa Phu Kon，呈现乌隆他尼的宁静、美感与信仰气质。"
        },
        {
          number: "03",
          title: "展览建筑",
          image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point3.webp",
          imageAlt: "展会展览建筑",
          text: "设计灵感来自传统鱼笼 Sai，讲述地方智慧与水岸生活的关系。"
        },
        {
          number: "04",
          title: "国际花园",
          image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point11.webp",
          imageAlt: "展会国际花园区域",
          text: "汇集国际花园与当代景观展示，把地方建筑语言与世界园艺视野连接起来。"
        },
        {
          number: "05",
          title: "滨水活动广场",
          image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point4.webp",
          imageAlt: "展会滨水活动区域",
          text: "面向水景的活动空间，适合休憩、交流，并欣赏 Nong Dae 湿地景观。"
        },
        {
          number: "06",
          title: "农业创新区",
          image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point6.webp",
          imageAlt: "温室与园艺创新区域",
          text: "展示室内种植、经济作物、无人机与推动泰国园艺发展的现代技术。"
        }
      ]
    },
    masterPlan: {
      eyebrow: "Official Master Plan",
      title: "Nong Dae 总平面图：湿地上的世界园艺花园城市",
      text:
        "官方网站的展区平面图显示，这里不只是花园展示，而是一座以湿地为核心的园艺城市。展区包含展览建筑、国际花园、兰花与观赏植物区、温室、伊森村、蝴蝶花园、活动空间以及连接各区域的水上桥梁。",
      image: publicAsset("/assets/expo-masterplan.png"),
      imageAlt: "2026 乌隆他尼世界园艺博览会总平面图与展区标注",
      imageTitle: "2026 乌隆他尼世界园艺博览会展区平面图",
      imageCaption: "点击查看完整大图",
      openLabel: "点击放大图片",
      sourceLabel: "资料来源",
      sources: [
        { label: "官方网站", href: "https://udonthaniexpo2026.com/" },
        { label: "Expo Site", href: "https://udonthaniexpo2026.com/exposite" }
      ],
      stats: [
        { value: "164.8", label: "公顷展会总面积" },
        { value: "136", label: "天世界园艺体验" },
        { value: "Wetland", label: "Nong Dae 湿地为核心场景" }
      ],
      hotspots: [
        {
          kicker: "Arrival",
          title: "接待中心与资讯中心",
          text: "接待建筑、餐饮中心与资讯中心位于入口区域，让游客能够清楚、舒适地开始参观路线。"
        },
        {
          kicker: "Gardens",
          title: "国际花园与企业花园",
          text: "国际花园与企业花园为展会带来全球视野，把景观设计与不同国家、机构的故事连接起来。"
        },
        {
          kicker: "Botanical",
          title: "兰花、仙人掌、室内与户外植物展馆",
          text: "兰花、仙人掌、室内植物、户外植物与蝴蝶花园展区，展示室内外多样化的园艺魅力。"
        },
        {
          kicker: "Culture",
          title: "伊森村与湿地体验",
          text: "伊森村、水上桥梁与 Bung-Bua 湿地体验，将地方文化、水、自然与生活方式连接成完整旅程。"
        }
      ]
    },
    showcase: {
      eyebrow: "Interactive Botanical Showcase",
      title: "泰国园艺与湿地潜力",
      text:
        "实时 3D 场景以漂浮莲花、反射水面、园艺穹顶、花粉与萤光粒子，把展会理念转化为会随滚动逐步生长的沉浸式花园。",
      metrics: [
        { value: "BCG", label: "生物、循环与绿色经济模式中心" },
        { value: "Wetland", label: "以湿地景观为核心的世界级园艺博览会" },
        { value: "Green Living", label: "建筑、能源、交通与生活方式都以自然为本" }
      ]
    },
    timeline: {
      eyebrow: "Timeline",
      title: "通往世界园艺博览会的旅程",
      items: [
        {
          year: "Vision",
          title: "人与自然和谐共生",
          text: "核心理念是连接人、水与植物，走向更可持续的生活。"
        },
        {
          year: "Preparation",
          title: "发展 Nong Dae 湿地",
          text: "164.8 公顷的场地将被打造为湿地景观上的国际园艺花园。"
        },
        {
          year: "Opening",
          title: "2026年11月1日 - 2027年3月14日",
          text: "2026 乌隆他尼世界园艺博览会的官方举办期间。"
        },
        {
          year: "Future",
          title: "更绿色的乌隆他尼",
          text: "项目希望为城市留下学习空间、休闲景观与可持续发展的长期灵感。"
        }
      ]
    },
    gallery: {
      eyebrow: "Living Gallery",
      title: "泰国乌隆他尼",
      openLabel: "放大图片",
      images: [
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point1.webp",
          alt: "展会游客中心",
          caption: "Visitor Center",
          title: "旅程的迎宾起点",
          text: "主游客中心提供资讯、导览与服务，是进入世界园艺花园前的第一站。"
        },
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point2.webp",
          alt: "纪念建筑",
          caption: "Commemorative Building",
          title: "灵感来自 Wat Pa Phu Kon",
          text: "宁静的建筑地标，呈现乌隆他尼的美感、信仰与地方文化。"
        },
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point6.webp",
          alt: "展会温室建筑",
          caption: "Greenhouse",
          title: "当代植物温室",
          text: "以现代方式重新诠释伊森传统双屋意象，打造明亮通透的植物展示空间。"
        },
        {
          src: "https://udonthaniexpo2026.com/assets/frontend/images/city/city6.webp",
          alt: "红莲湖",
          caption: "Red Lotus Sea",
          title: "乌隆他尼的自然名片",
          text: "红莲湖展现水、莲花与地方风景的柔和气息，也是城市最具代表性的景观之一。"
        }
      ]
    },
    location: {
      eyebrow: "Location Experience",
      title: "轻松前往乌隆他尼",
      text: "官方网站介绍了从曼谷前往乌隆他尼的多种方式，包括飞机、汽车与火车，抵达后可前往 Mueang Udon Thani 的 Nong Dae 展会区域。",
      core: "Expo Site",
      lotus: "Red Lotus Sea",
      museum: "Ban Chiang",
      mapLabel: "Official City Map",
      mapTitle: "乌隆他尼地图与重要目的地",
      cityMap: "https://udonthaniexpo2026.com/assets/frontend/images/city/city_map.svg",
      cityMapAlt: "乌隆他尼官方目的地地图",
      expoMap: "https://udonthaniexpo2026.com/assets/frontend/images/expomap.webp",
      expoMapAlt: "2026 乌隆他尼世界园艺博览会展区地图",
      expoMapLabel: "Expo Site Map",
      expoMapTitle: "Nong Dae 展区平面图",
      routes: ["DMK/BKK - UTH：1小时", "曼谷 - 乌隆他尼：7小时", "曼谷 - 乌隆他尼：9小时"],
      mapPins: [
        {
          label: "Expo Site",
          className: "travel-pin--expo",
          href: "https://www.google.com/maps/search/?api=1&query=Nong+Dae+Wetland+Kut+Sa+Mueang+Udon+Thani"
        },
        {
          label: "Ban Chiang",
          className: "travel-pin--museum",
          href: "https://www.google.com/maps/search/?api=1&query=Ban+Chiang+National+Museum+Udon+Thani"
        },
        {
          label: "Red Lotus Sea",
          className: "travel-pin--lotus",
          href: "https://www.google.com/maps/search/?api=1&query=Red+Lotus+Sea+Udon+Thani"
        }
      ],
      mapLinks: [
        {
          kicker: "Event Site",
          title: "Nong Dae 展会场地",
          href: "https://www.google.com/maps/search/?api=1&query=Nong+Dae+Wetland+Kut+Sa+Mueang+Udon+Thani"
        },
        {
          kicker: "Airport",
          title: "乌隆他尼国际机场",
          href: "https://www.google.com/maps/search/?api=1&query=Udon+Thani+International+Airport"
        },
        {
          kicker: "Railway",
          title: "乌隆他尼火车站",
          href: "https://www.google.com/maps/search/?api=1&query=Udon+Thani+Railway+Station"
        },
        {
          kicker: "Culture",
          title: "班清国家博物馆",
          href: "https://www.google.com/maps/search/?api=1&query=Ban+Chiang+National+Museum+Udon+Thani"
        },
        {
          kicker: "Nature",
          title: "红莲湖",
          href: "https://www.google.com/maps/search/?api=1&query=Red+Lotus+Sea+Udon+Thani"
        }
      ]
    },
    news: {
      eyebrow: "Official Updates",
      title: "来自官方网站的新闻与进展",
      items: [
        {
          tag: "International Garden",
          title: "泰国与不丹推进国际花园合作",
          text: "国际合作是把展会打造为全球园艺体验的重要部分。"
        },
        {
          tag: "AIPH",
          title: "向 AIPH 汇报项目进展",
          text: "项目持续展示作为国际园艺活动的准备度，并接受国际园艺生产者协会的关注。"
        },
        {
          tag: "Progress",
          title: "展会筹备进度超过 77%",
          text: "进度消息有助于增强游客、参展方与合作机构的信心。"
        }
      ]
    },
    footer: {
      eyebrow: "UDON HORTI EXPO 2026",
      title: "相约 Nong Dae 湿地上的世界园艺花园",
      official: "官方网站",
      backToTop: "回到顶部"
    },
    lightbox: {
      close: "关闭图片"
    }
  }
} satisfies Record<Locale, unknown>

const page = computed(() => pages[locale.value] as typeof pages.th)
const expoStartTime = new Date("2026-11-01T00:00:00+07:00").getTime()
const countdownUnits = computed(() => {
  const distance = Math.max(0, expoStartTime - currentTime.value)
  const totalSeconds = Math.floor(distance / 1000)
  const days = Math.floor(totalSeconds / 86400)
  const hours = Math.floor((totalSeconds % 86400) / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  const labels = page.value.countdown.units

  return [
    { label: labels.days, value: String(days).padStart(2, "0") },
    { label: labels.hours, value: String(hours).padStart(2, "0") },
    { label: labels.minutes, value: String(minutes).padStart(2, "0") },
    { label: labels.seconds, value: String(seconds).padStart(2, "0") }
  ]
})

useHead(() => ({
  htmlAttrs: { lang: page.value.langCode }
}))

useSeoMeta({
  title: "Udon Thani International Horticultural Expo 2026",
  description:
    "หน้าเว็บพรีเมียม 3 ภาษา สำหรับ Udon Thani International Horticultural Expo 2026 จัดขึ้นวันที่ 1 พฤศจิกายน 2569 ถึง 14 มีนาคม 2570 ณ พื้นที่ชุ่มน้ำหนองแด จังหวัดอุดรธานี",
  ogTitle: "Udon Thani International Horticultural Expo 2026",
  ogDescription:
    "สัมผัสสวนอนาคตริมพื้นที่ชุ่มน้ำหนองแดผ่าน Three.js, GSAP ScrollTrigger และระบบสลับภาษา ไทย อังกฤษ จีน",
  ogImage: publicAsset("/assets/udon-expo-hero.png")
})

onMounted(async () => {
  currentTime.value = Date.now()
  countdownTimer = setInterval(() => {
    currentTime.value = Date.now()
  }, 1000)

  const { gsap, ScrollTrigger } = await import("gsap/all")
  gsap.registerPlugin(ScrollTrigger)
  const localTriggers: Array<{ kill: () => void }> = []

  const revealItems = gsap.utils.toArray<HTMLElement>("[data-reveal]")
  revealItems.forEach((item) => {
    const tween = gsap.fromTo(
      item,
      { autoAlpha: 0, y: 54 },
      {
        autoAlpha: 1,
        y: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: item,
          start: "top 82%",
          end: "top 48%",
          scrub: 0.7
        }
      }
    )
    if (tween.scrollTrigger) localTriggers.push(tween.scrollTrigger)
  })

  if (timelineLineRef.value) {
    const lineTween = gsap.fromTo(
      timelineLineRef.value,
      { scaleY: 0, transformOrigin: "top center" },
      {
        scaleY: 1,
        ease: "none",
        scrollTrigger: {
          trigger: ".timeline-section",
          start: "top 70%",
          end: "bottom 45%",
          scrub: true
        }
      }
    )
    if (lineTween.scrollTrigger) localTriggers.push(lineTween.scrollTrigger)
  }

  gsap.utils.toArray<HTMLElement>(".spectacle-frame").forEach((frameItem, index) => {
    const tween = gsap.fromTo(
      frameItem,
      { autoAlpha: 0, y: 90, rotate: index === 1 ? 5 : -5, scale: 0.82 },
      {
        autoAlpha: 1,
        y: 0,
        rotate: index === 1 ? -2 : 2,
        scale: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".spectacle-section",
          start: "top 78%",
          end: "center 45%",
          scrub: 0.9
        }
      }
    )
    if (tween.scrollTrigger) localTriggers.push(tween.scrollTrigger)
  })

  let cursorFrame = 0
  let cursorX = -window.innerWidth
  let cursorY = -window.innerHeight
  let lastLeafTrail = 0
  const canUseLeafCursor = window.matchMedia("(hover: hover) and (pointer: fine)").matches
  const syncCursor = () => {
    cursorFrame = 0
    if (cursorRef.value) cursorRef.value.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`
    if (leafCursorRef.value) {
      leafCursorRef.value.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0) rotate(${Math.sin(cursorX * 0.01) * 14 - 22}deg)`
    }
  }
  const spawnLeafTrail = () => {
    if (!leafTrailRef.value || !canUseLeafCursor) return
    const leaf = document.createElement("span")
    leaf.className = "leaf-trail__item"
    leaf.style.left = `${cursorX}px`
    leaf.style.top = `${cursorY}px`
    leaf.style.setProperty("--leaf-rotate", `${Math.random() * 110 - 55}deg`)
    leaf.style.setProperty("--leaf-drift", `${Math.random() * 90 - 45}px`)
    leafTrailRef.value.appendChild(leaf)
    window.setTimeout(() => leaf.remove(), 1050)
  }
  const onMouseMove = (event: MouseEvent) => {
    cursorX = event.clientX
    cursorY = event.clientY
    const now = performance.now()
    if (now - lastLeafTrail > 58) {
      lastLeafTrail = now
      spawnLeafTrail()
    }
    if (cursorFrame) return
    cursorFrame = requestAnimationFrame(syncCursor)
  }
  if (canUseLeafCursor) document.documentElement.classList.add("has-leaf-cursor")
  window.addEventListener("mousemove", onMouseMove, { passive: true })

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") closeLightbox()
  }
  window.addEventListener("keydown", onKeyDown)

  cleanupPageAnimations = () => {
    window.removeEventListener("mousemove", onMouseMove)
    window.removeEventListener("keydown", onKeyDown)
    document.documentElement.classList.remove("has-leaf-cursor")
    if (cursorFrame) cancelAnimationFrame(cursorFrame)
    leafTrailRef.value?.replaceChildren()
    localTriggers.forEach((trigger) => trigger.kill())
  }
})

onBeforeUnmount(() => {
  closeLightbox()
  if (countdownTimer) clearInterval(countdownTimer)
  cleanupPageAnimations?.()
})
</script>
