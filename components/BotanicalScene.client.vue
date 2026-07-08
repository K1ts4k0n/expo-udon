<template>
  <div ref="wrapRef" class="botanical-scene">
    <canvas ref="canvasRef" class="botanical-scene__canvas" aria-hidden="true" />
    <div class="botanical-scene__vignette" />
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue"
import * as THREE from "three"

const canvasRef = ref<HTMLCanvasElement | null>(null)
const wrapRef = ref<HTMLElement | null>(null)

let renderer: THREE.WebGLRenderer | null = null
let frame = 0
let cleanupScroll: (() => void) | null = null
const cleanupFns: Array<() => void> = []

type SceneQuality = ReturnType<typeof getSceneQuality>

function getSceneQuality() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

  if (prefersReducedMotion) {
    return {
      antialias: false,
      pixelRatio: 1,
      frameInterval: 1000 / 34,
      waterSegments: 64,
      domeSegments: 26,
      domeRings: 12,
      roundSegments: 56,
      smallRoundSegments: 24,
      ringSegments: 72,
      torusSegments: 90,
      petalSegments: 42,
      petalWidthSegments: 14,
      innerPetalSegments: 36,
      innerPetalWidthSegments: 12,
      driftPetalSegments: 18,
      driftPetalWidthSegments: 7,
      coreDetail: 3,
      smallSphereSegments: 16,
      smallSphereRings: 8,
      depthLeaves: 24,
      reeds: 18,
      mistSheets: 6,
      glowingFlowers: 72,
      bloomPollen: 300,
      driftingPetals: 22,
      butterflies: 14,
      particles: 820,
      fireflies: 220,
      heroFireflies: 96,
      glowPetalSegments: 18,
      glowCircleSegments: 20,
      glowHaloSegments: 32,
      wingSegments: 18
    }
  }

  return {
    antialias: true,
    pixelRatio: 1.55,
    frameInterval: 0,
    waterSegments: 124,
    domeSegments: 44,
    domeRings: 18,
    roundSegments: 104,
    smallRoundSegments: 34,
    ringSegments: 160,
    torusSegments: 160,
    petalSegments: 78,
    petalWidthSegments: 30,
    innerPetalSegments: 72,
    innerPetalWidthSegments: 24,
    driftPetalSegments: 26,
    driftPetalWidthSegments: 10,
    coreDetail: 4,
    smallSphereSegments: 24,
    smallSphereRings: 12,
    depthLeaves: 42,
    reeds: 30,
    mistSheets: 12,
    glowingFlowers: 136,
    bloomPollen: 680,
    driftingPetals: 42,
    butterflies: 26,
    particles: 1800,
    fireflies: 440,
    heroFireflies: 190,
    glowPetalSegments: 28,
    glowCircleSegments: 28,
    glowHaloSegments: 46,
    wingSegments: 28
  }
}

onMounted(async () => {
  const canvas = canvasRef.value
  const wrap = wrapRef.value
  if (!canvas || !wrap) return
  const quality = getSceneQuality()

  const { gsap, ScrollTrigger } = await import("gsap/all")
  gsap.registerPlugin(ScrollTrigger)

  const scene = new THREE.Scene()
  scene.fog = new THREE.FogExp2(0x08251c, 0.02)

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 120)
  camera.position.set(0.2, 2.2, 9.2)

  renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: quality.antialias,
    alpha: false,
    powerPreference: "high-performance"
  })
  renderer.setClearColor(0x041811, 1)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, quality.pixelRatio))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1.18

  scene.add(new THREE.HemisphereLight(0xfffdf8, 0x0a3b2e, 1.85))

  const keyLight = new THREE.DirectionalLight(0xfff3c9, 3.45)
  keyLight.position.set(-4, 7, 5)
  scene.add(keyLight)

  const emeraldLight = new THREE.PointLight(0x4cff9b, 5.2, 24)
  emeraldLight.position.set(-0.6, 2.6, 1.2)
  scene.add(emeraldLight)

  const goldLight = new THREE.PointLight(0xffcf7a, 3.5, 20)
  goldLight.position.set(3.5, 3.4, -2)
  scene.add(goldLight)

  const lotusLight = new THREE.PointLight(0xff67b2, 3.8, 22)
  lotusLight.position.set(1.4, 1.2, 2.6)
  scene.add(lotusLight)

  const root = new THREE.Group()
  scene.add(root)

  const domeGroup = new THREE.Group()
  domeGroup.position.set(1.85, -0.82, -1.55)
  scene.add(domeGroup)

  const domeMaterial = new THREE.MeshBasicMaterial({
    color: 0x76d9e8,
    transparent: true,
    opacity: 0.2,
    wireframe: true
  })
  const dome = new THREE.Mesh(new THREE.SphereGeometry(2.65, quality.domeSegments, quality.domeRings, 0, Math.PI * 2, 0, Math.PI / 2), domeMaterial)
  dome.rotation.x = Math.PI
  domeGroup.add(dome)

  const domeGlow = new THREE.Mesh(
    new THREE.CircleGeometry(2.7, quality.roundSegments),
    new THREE.MeshBasicMaterial({
      color: 0xdff8e8,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  )
  domeGlow.rotation.x = -Math.PI / 2
  domeGlow.position.y = -0.03
  domeGroup.add(domeGlow)

  const architecture = new THREE.Group()
  architecture.position.set(0.6, -0.45, -2.6)
  scene.add(architecture)
  const architectureMaterial = new THREE.MeshBasicMaterial({
    color: 0xf8d67a,
    transparent: true,
    opacity: 0.16,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  })
  const architectureGlass = new THREE.MeshBasicMaterial({
    color: 0x7de8ff,
    transparent: true,
    opacity: 0.08,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  })
  for (let i = 0; i < 4; i += 1) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.8 + i * 0.62, 0.01, 8, quality.torusSegments), architectureMaterial.clone())
    ring.rotation.set(Math.PI / 2.25 + i * 0.04, 0.18 * i, i * 0.22)
    ring.position.y = i * 0.12
    architecture.add(ring)
  }
  for (let i = 0; i < 9; i += 1) {
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 5.8), architectureGlass.clone())
    panel.position.set(Math.cos(i * 0.7) * 2.9, 0.35, Math.sin(i * 0.7) * 1.35)
    panel.rotation.set(0.7, i * 0.7, 0.18)
    architecture.add(panel)
  }

  const depthLeaves: THREE.Mesh[] = []
  const leafBladeGeometry = createWetlandLeafGeometry(1.25, 0.34)
  const foregroundLeafMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x9af2b2,
    emissive: 0x2d6a4f,
    emissiveIntensity: 0.18,
    roughness: 0.28,
    clearcoat: 0.65,
    transparent: true,
    opacity: 0.42,
    side: THREE.DoubleSide,
    depthWrite: false
  })
  const backgroundLeafMaterial = new THREE.MeshBasicMaterial({
    color: 0xd8f3dc,
    transparent: true,
    opacity: 0.12,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  })
  for (let i = 0; i < quality.depthLeaves; i += 1) {
    const layer = i % 4
    const leaf = new THREE.Mesh(leafBladeGeometry, layer >= 2 ? foregroundLeafMaterial.clone() : backgroundLeafMaterial.clone())
    const baseX = (Math.random() - 0.5) * (layer === 3 ? 15 : 18)
    const baseY = -1.35 + Math.random() * (layer === 0 ? 5.2 : 3.8)
    const baseZ = layer === 0 ? -7.5 - Math.random() * 5.5 : layer === 1 ? -4.3 - Math.random() * 2.4 : layer === 2 ? -1.8 + Math.random() * 1.7 : 1.4 + Math.random() * 2.4
    leaf.position.set(baseX, baseY, baseZ)
    leaf.rotation.set(Math.random() * 0.7 - 0.35, Math.random() * Math.PI, Math.random() * Math.PI)
    const leafScale = layer === 3 ? 1.25 + Math.random() * 1.15 : 0.58 + Math.random() * 1.35
    leaf.scale.set(leafScale * (0.45 + Math.random() * 0.45), leafScale, leafScale)
    leaf.userData.base = { x: baseX, y: baseY, z: baseZ, seed: Math.random() * 100, layer }
    depthLeaves.push(leaf)
    scene.add(leaf)
  }

  const reeds: THREE.Group[] = []
  const reedStemMaterial = new THREE.MeshStandardMaterial({
    color: 0x7bd18f,
    emissive: 0x2d6a4f,
    emissiveIntensity: 0.1,
    roughness: 0.42
  })
  const reedLeafMaterial = new THREE.MeshBasicMaterial({
    color: 0xbaf7c6,
    transparent: true,
    opacity: 0.24,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  })
  for (let i = 0; i < quality.reeds; i += 1) {
    const reed = new THREE.Group()
    const height = 0.65 + Math.random() * 1.55
    const stemMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.018, height, 8), reedStemMaterial)
    stemMesh.position.y = height / 2
    reed.add(stemMesh)
    for (let j = 0; j < 2; j += 1) {
      const blade = new THREE.Mesh(leafBladeGeometry, reedLeafMaterial.clone())
      blade.position.y = height * (0.34 + j * 0.24)
      blade.scale.set(0.13 + Math.random() * 0.07, 0.38 + Math.random() * 0.25, 1)
      blade.rotation.set(0.2, Math.PI / 2 + j * 0.8, (j === 0 ? -1 : 1) * (0.55 + Math.random() * 0.4))
      reed.add(blade)
    }
    const angle = -2.8 + Math.random() * 5.6
    const distance = 3.2 + Math.random() * 4.8
    reed.position.set(Math.sin(angle) * distance + 0.7, -1.56, Math.cos(angle) * distance + 1.2)
    reed.rotation.z = Math.random() * 0.22 - 0.11
    reed.userData.base = { seed: Math.random() * 100, x: reed.position.x, z: reed.position.z, height }
    reeds.push(reed)
    scene.add(reed)
  }

  const mistSheets: THREE.Mesh[] = []
  for (let i = 0; i < quality.mistSheets; i += 1) {
    const mist = createMistSheet(i)
    mistSheets.push(mist)
    scene.add(mist)
  }

  const waterGeometry = new THREE.PlaneGeometry(34, 34, quality.waterSegments, quality.waterSegments)
  const waterMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x134f42,
    roughness: 0.1,
    metalness: 0.16,
    clearcoat: 1,
    transparent: true,
    opacity: 0.76
  })
  const water = new THREE.Mesh(waterGeometry, waterMaterial)
  water.rotation.x = -Math.PI / 2
  water.position.y = -1.6
  scene.add(water)

  const reflection = new THREE.Mesh(
    new THREE.CircleGeometry(2.7, quality.roundSegments),
    new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.18,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  )
  reflection.rotation.x = -Math.PI / 2
  reflection.position.y = -1.56
  scene.add(reflection)

  const completionRipple = new THREE.Mesh(
    new THREE.RingGeometry(0.95, 0.98, quality.ringSegments),
    new THREE.MeshBasicMaterial({
      color: 0xf8d67a,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  )
  completionRipple.rotation.x = -Math.PI / 2
  completionRipple.position.y = -1.535
  scene.add(completionRipple)

  const openingRings: THREE.Mesh[] = []
  for (let i = 0; i < 3; i += 1) {
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.2 + i * 0.82, 1.23 + i * 0.82, quality.ringSegments),
      new THREE.MeshBasicMaterial({
        color: i === 1 ? 0xffd879 : 0x83ffc2,
        transparent: true,
        opacity: 0.12,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    )
    ring.rotation.x = -Math.PI / 2
    ring.position.y = -1.525 + i * 0.004
    openingRings.push(ring)
    scene.add(ring)
  }

  const flower = new THREE.Group()
  flower.position.set(2.05, 0.22, 0.1)
  root.add(flower)

  const silkNoise = createSilkNoiseTexture()
  silkNoise.wrapS = THREE.RepeatWrapping
  silkNoise.wrapT = THREE.RepeatWrapping
  silkNoise.repeat.set(3, 5)
  cleanupFns.push(() => silkNoise.dispose())

  const petalMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    vertexColors: true,
    emissive: 0xff79b8,
    emissiveIntensity: 0.16,
    roughness: 0.2,
    roughnessMap: silkNoise,
    bumpMap: silkNoise,
    bumpScale: 0.018,
    metalness: 0.02,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
    transparent: true,
    opacity: 0.9,
    transmission: 0.12,
    ior: 1.42,
    iridescence: 0.16,
    sheen: 0.58,
    sheenColor: new THREE.Color(0xffb7d8),
    side: THREE.DoubleSide
  })
  const petalAccent = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    vertexColors: true,
    emissive: 0xff6faf,
    emissiveIntensity: 0.18,
    roughness: 0.18,
    roughnessMap: silkNoise,
    bumpMap: silkNoise,
    bumpScale: 0.016,
    metalness: 0.02,
    clearcoat: 1,
    clearcoatRoughness: 0.07,
    transparent: true,
    opacity: 0.92,
    transmission: 0.1,
    ior: 1.44,
    iridescence: 0.2,
    sheen: 0.66,
    sheenColor: new THREE.Color(0xffd879),
    side: THREE.DoubleSide
  })
  const petalInner = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    vertexColors: true,
    emissive: 0xffe3a1,
    emissiveIntensity: 0.22,
    roughness: 0.16,
    roughnessMap: silkNoise,
    bumpMap: silkNoise,
    bumpScale: 0.012,
    metalness: 0.01,
    clearcoat: 1,
    clearcoatRoughness: 0.06,
    transparent: true,
    opacity: 0.94,
    transmission: 0.08,
    ior: 1.46,
    iridescence: 0.14,
    sheen: 0.58,
    sheenColor: new THREE.Color(0xfff0c8),
    side: THREE.DoubleSide
  })
  const petalGeo = createPetalGeometry(1.56, 0.52, 0.22, quality.petalSegments, quality.petalWidthSegments, 0xff92c6, 0xfff1d0)
  const petalAccentGeo = createPetalGeometry(1.28, 0.46, 0.27, quality.petalSegments, quality.petalWidthSegments, 0xff6faf, 0xffffc8)
  const petalInnerGeo = createPetalGeometry(0.98, 0.34, 0.33, quality.innerPetalSegments, quality.innerPetalWidthSegments, 0xffdf9a, 0xffffff)
  const petals: THREE.Mesh[] = []

  for (let ring = 0; ring < 4; ring += 1) {
    const count = ring === 0 ? 6 : ring === 1 ? 8 : ring === 2 ? 12 : 14
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 + (ring % 2 === 0 ? 0 : Math.PI / count) + ring * 0.045
      const geometry = ring === 0 ? petalInnerGeo : ring === 1 ? petalAccentGeo : petalGeo
      const material = ring === 0 ? petalInner : ring === 1 ? petalAccent : petalMaterial
      const petal = new THREE.Mesh(geometry, material)
      const radius = 0.12 + ring * 0.34
      petal.position.set(Math.cos(angle) * radius, ring * 0.045, Math.sin(angle) * radius)
      petal.scale.setScalar(0.58 + ring * 0.075)
      petal.rotation.set(1.1 - ring * 0.09, 0, -angle + Math.PI / 2)
      petal.userData.base = { angle, radius, ring, seed: Math.random() * Math.PI * 2 }
      petals.push(petal)
      flower.add(petal)
    }
  }

  const halo = new THREE.Mesh(
    new THREE.RingGeometry(1.65, 2.55, quality.ringSegments),
    new THREE.MeshBasicMaterial({
      color: 0xff8fc4,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  )
  halo.rotation.x = -Math.PI / 2
  halo.position.y = 0.02
  flower.add(halo)

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.55, quality.coreDetail),
    new THREE.MeshPhysicalMaterial({
      color: 0xffe05f,
      emissive: 0xffc456,
      emissiveIntensity: 1.1,
      roughness: 0.1,
      metalness: 0.04,
      clearcoat: 1
    })
  )
  core.position.y = 0.2
  flower.add(core)

  const coreAura = new THREE.Mesh(
    new THREE.SphereGeometry(0.95, quality.domeSegments, quality.domeRings),
    new THREE.MeshBasicMaterial({
      color: 0xf8d67a,
      transparent: true,
      opacity: 0.04,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  )
  coreAura.position.y = 0.22
  flower.add(coreAura)

  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.04, 0.1, 2.2, 18),
    new THREE.MeshStandardMaterial({ color: 0x2f965b, roughness: 0.35, emissive: 0x4ac878, emissiveIntensity: 0.18 })
  )
  stem.position.y = -1.1
  flower.add(stem)

  const companionLotuses = [
    createCompanionLotus({
      x: -1.25,
      y: -1.02,
      z: 1.35,
      scale: 0.4,
      delay: 0.02,
      tint: 0xffc0d8,
      petalGeo,
      petalAccentGeo,
      petalInnerGeo,
      petalMaterial,
      petalAccent,
      petalInner
    }),
    createCompanionLotus({
      x: 3.55,
      y: -0.9,
      z: -1.0,
      scale: 0.42,
      delay: 0.12,
      tint: 0xfff0c8,
      petalGeo,
      petalAccentGeo,
      petalInnerGeo,
      petalMaterial,
      petalAccent,
      petalInner
    }),
    createCompanionLotus({
      x: -0.35,
      y: -0.98,
      z: -2.65,
      scale: 0.34,
      delay: 0.22,
      tint: 0xd8f3dc,
      petalGeo,
      petalAccentGeo,
      petalInnerGeo,
      petalMaterial,
      petalAccent,
      petalInner
    }),
    createCompanionLotus({
      x: 2.25,
      y: -1.04,
      z: 1.95,
      scale: 0.32,
      delay: 0.18,
      tint: 0x8eeaff,
      petalGeo,
      petalAccentGeo,
      petalInnerGeo,
      petalMaterial,
      petalAccent,
      petalInner
    }),
    createCompanionLotus({
      x: -3.35,
      y: -1.08,
      z: -0.15,
      scale: 0.3,
      delay: 0.28,
      tint: 0xff8fc4,
      petalGeo,
      petalAccentGeo,
      petalInnerGeo,
      petalMaterial,
      petalAccent,
      petalInner
    }),
    createCompanionLotus({
      x: 4.65,
      y: -1.12,
      z: 1.15,
      scale: 0.28,
      delay: 0.34,
      tint: 0xffd879,
      petalGeo,
      petalAccentGeo,
      petalInnerGeo,
      petalMaterial,
      petalAccent,
      petalInner
    })
  ]
  companionLotuses.forEach((lotus) => scene.add(lotus.group))

  const glowingFlowers = Array.from({ length: quality.glowingFlowers }, (_, index) => createGlowingFlower(index, quality))
  glowingFlowers.forEach((glowFlower) => scene.add(glowFlower.group))

  const bloomPollenGeometry = new THREE.BufferGeometry()
  const bloomPollenCount = quality.bloomPollen
  const bloomPollenPositions = new Float32Array(bloomPollenCount * 3)
  const bloomPollenSeeds = new Float32Array(bloomPollenCount)
  for (let i = 0; i < bloomPollenCount; i += 1) {
    bloomPollenPositions[i * 3] = (Math.random() - 0.5) * 0.16
    bloomPollenPositions[i * 3 + 1] = 0.2 + Math.random() * 0.08
    bloomPollenPositions[i * 3 + 2] = (Math.random() - 0.5) * 0.16
    bloomPollenSeeds[i] = Math.random() * 100
  }
  bloomPollenGeometry.setAttribute("position", new THREE.BufferAttribute(bloomPollenPositions, 3))
  ;(bloomPollenGeometry.attributes.position as THREE.BufferAttribute).setUsage(THREE.DynamicDrawUsage)
  const bloomPollen = new THREE.Points(
    bloomPollenGeometry,
    new THREE.PointsMaterial({
      color: 0xf8d67a,
      size: 0.035,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  )
  flower.add(bloomPollen)

  const driftingPetals: THREE.Mesh[] = []
  const driftingPetalGeo = createPetalGeometry(0.52, 0.2, 0.12, quality.driftPetalSegments, quality.driftPetalWidthSegments, 0xf4a6c8, 0xfff4e8)
  const driftingPetalMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    vertexColors: true,
    emissive: 0xf4a6c8,
    emissiveIntensity: 0.08,
    roughness: 0.2,
    clearcoat: 0.7,
    transparent: true,
    opacity: 0.34,
    transmission: 0.22,
    side: THREE.DoubleSide,
    depthWrite: false
  })
  for (let i = 0; i < quality.driftingPetals; i += 1) {
    const petal = new THREE.Mesh(driftingPetalGeo, driftingPetalMaterial.clone())
    const angle = Math.random() * Math.PI * 2
    const radius = 1.4 + Math.random() * 8.4
    const y = -0.9 + Math.random() * 5.5
    const z = -5.8 + Math.random() * 9.5
    petal.position.set(Math.cos(angle) * radius, y, z + Math.sin(angle) * 1.8)
    petal.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI)
    petal.scale.setScalar(0.24 + Math.random() * 0.36)
    petal.userData.base = { angle, radius, y, z, seed: Math.random() * 100, speed: 0.12 + Math.random() * 0.2 }
    driftingPetals.push(petal)
    scene.add(petal)
  }

  const leaves: THREE.Mesh[] = []
  const leafMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x40a66b,
    emissive: 0x5bd88b,
    emissiveIntensity: 0.16,
    roughness: 0.38,
    clearcoat: 0.7
  })
  for (let i = 0; i < 18; i += 1) {
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.34, quality.smallSphereSegments, quality.smallSphereRings), leafMaterial)
    const angle = (i / 18) * Math.PI * 2
    const radius = 2.4 + Math.sin(i) * 0.5
    leaf.position.set(Math.cos(angle) * radius, -0.65 + Math.sin(i * 2) * 0.25, Math.sin(angle) * radius)
    leaf.scale.set(0.18, 0.035, 0.9)
    leaf.rotation.set(0.7, -angle, Math.sin(i) * 0.6)
    leaf.userData.base = { angle, radius }
    leaves.push(leaf)
    root.add(leaf)
  }

  const lilyPads: THREE.Mesh[] = []
  const lilyPadMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x2d6a4f,
    emissive: 0x4adf82,
    emissiveIntensity: 0.1,
    roughness: 0.36,
    clearcoat: 0.7,
    transparent: true,
    opacity: 0.82
  })
  for (let i = 0; i < 12; i += 1) {
    const pad = new THREE.Mesh(new THREE.CircleGeometry(0.38 + Math.random() * 0.18, quality.smallRoundSegments, 0.35, Math.PI * 1.82), lilyPadMaterial)
    const angle = (i / 12) * Math.PI * 2
    const radius = 3.8 + Math.sin(i * 1.7) * 1.35
    pad.position.set(Math.cos(angle) * radius, -1.48, Math.sin(angle) * radius)
    pad.rotation.set(-Math.PI / 2, 0, angle + Math.sin(i) * 0.5)
    pad.scale.set(1.55, 0.8, 1)
    pad.userData.base = { angle, radius }
    lilyPads.push(pad)
    scene.add(pad)
  }

  const butterflyGroup = new THREE.Group()
  scene.add(butterflyGroup)
  const butterflies = Array.from({ length: quality.butterflies }, (_, i) => createButterfly(i, quality))
  butterflies.forEach((butterfly) => butterflyGroup.add(butterfly))

  const heroAnimals = [
    createDragonfly(0, 0x8fe8ff),
    createDragonfly(1, 0xffd879),
    createDragonfly(10, 0xff8fc4),
    createDragonfly(11, 0x9dffcc),
    createKoiFish(2),
    createKoiFish(5),
    createKoiFish(6),
    createKoiFish(7),
    createKoiFish(10),
    createKoiFish(11),
    createFrog(3),
    createFrog(8),
    createFrog(9),
    createKingfisher(4),
    createKingfisher(12)
  ]
  heroAnimals.forEach((animal) => scene.add(animal))
  const heroAnimalOpacityTargets: Array<{ material: THREE.Material & { opacity?: number }, baseOpacity: number }> = []
  heroAnimals.forEach((animal) => {
    animal.traverse((child) => {
      if (child instanceof THREE.Mesh) {
        const materials = Array.isArray(child.material) ? child.material : [child.material]
        materials.forEach((material) => {
          const opacityMaterial = material as THREE.Material & { opacity?: number }
          const baseOpacity = typeof opacityMaterial.opacity === "number" ? opacityMaterial.opacity : child.userData.baseOpacity
          if (typeof opacityMaterial.opacity === "number" && typeof baseOpacity === "number") {
            heroAnimalOpacityTargets.push({ material: opacityMaterial, baseOpacity })
          }
        })
      }
    })
  })

  const particleGeometry = new THREE.BufferGeometry()
  const particleCount = quality.particles
  const particlePositions = new Float32Array(particleCount * 3)
  const particleSeeds = new Float32Array(particleCount)
  for (let i = 0; i < particleCount; i += 1) {
    particlePositions[i * 3] = (Math.random() - 0.5) * 30
    particlePositions[i * 3 + 1] = Math.random() * 11 - 2.5
    particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 20
    particleSeeds[i] = Math.random() * 100
  }
  particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3))
  ;(particleGeometry.attributes.position as THREE.BufferAttribute).setUsage(THREE.DynamicDrawUsage)
  particleGeometry.setAttribute("seed", new THREE.BufferAttribute(particleSeeds, 1))
  const particles = new THREE.Points(
    particleGeometry,
    new THREE.PointsMaterial({
      color: 0xffd879,
      size: 0.052,
      transparent: true,
      opacity: 0.82,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  )
  scene.add(particles)

  const fireflyGeometry = new THREE.BufferGeometry()
  const fireflyCount = quality.fireflies
  const fireflyPositions = new Float32Array(fireflyCount * 3)
  const fireflySeeds = new Float32Array(fireflyCount)
  for (let i = 0; i < fireflyCount; i += 1) {
    fireflyPositions[i * 3] = (Math.random() - 0.5) * 22
    fireflyPositions[i * 3 + 1] = Math.random() * 7.5 - 0.5
    fireflyPositions[i * 3 + 2] = (Math.random() - 0.5) * 14
    fireflySeeds[i] = Math.random() * 100
  }
  fireflyGeometry.setAttribute("position", new THREE.BufferAttribute(fireflyPositions, 3))
  ;(fireflyGeometry.attributes.position as THREE.BufferAttribute).setUsage(THREE.DynamicDrawUsage)
  const fireflies = new THREE.Points(
    fireflyGeometry,
    new THREE.PointsMaterial({
      color: 0x78ffb0,
      size: 0.115,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  )
  scene.add(fireflies)

  const heroFireflyGeometry = new THREE.BufferGeometry()
  const heroFireflyCount = quality.heroFireflies
  const heroFireflyPositions = new Float32Array(heroFireflyCount * 3)
  const heroFireflySeeds = new Float32Array(heroFireflyCount)
  for (let i = 0; i < heroFireflyCount; i += 1) {
    const angle = Math.random() * Math.PI * 2
    const radius = 1.2 + Math.random() * 5.4
    heroFireflyPositions[i * 3] = 1.25 + Math.cos(angle) * radius
    heroFireflyPositions[i * 3 + 1] = -0.25 + Math.random() * 3.9
    heroFireflyPositions[i * 3 + 2] = -1.6 + Math.sin(angle) * (radius * 0.62)
    heroFireflySeeds[i] = Math.random() * 100
  }
  heroFireflyGeometry.setAttribute("position", new THREE.BufferAttribute(heroFireflyPositions, 3))
  ;(heroFireflyGeometry.attributes.position as THREE.BufferAttribute).setUsage(THREE.DynamicDrawUsage)
  const heroFireflies = new THREE.Points(
    heroFireflyGeometry,
    new THREE.PointsMaterial({
      color: 0xffe5a3,
      size: 0.16,
      transparent: true,
      opacity: 0.42,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  )
  scene.add(heroFireflies)

  const rayMaterial = new THREE.MeshBasicMaterial({
    color: 0xffcf7a,
    transparent: true,
    opacity: 0.08,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  })
  const rays = new THREE.Group()
  scene.add(rays)
  for (let i = 0; i < 14; i += 1) {
    const ray = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 11), rayMaterial.clone())
    ray.position.set(Math.cos(i) * 3.1, 3.2, Math.sin(i) * 2.7)
    ray.rotation.set(Math.PI / 2.5, i * 0.78, 0)
    rays.add(ray)
  }

  const ribbons = new THREE.Group()
  scene.add(ribbons)
  for (let i = 0; i < 7; i += 1) {
    const ribbon = createLightRibbon(i)
    ribbons.add(ribbon)
  }

  const state = {
    scroll: 0,
    mouseX: 0,
    mouseY: 0
  }

  const trigger = ScrollTrigger.create({
    trigger: document.body,
    start: "top top",
    end: "bottom bottom",
    scrub: true,
    onUpdate: (self) => {
      state.scroll = self.progress
    }
  })
  cleanupScroll = () => trigger.kill()

  const onPointerMove = (event: PointerEvent) => {
    state.mouseX = (event.clientX / window.innerWidth - 0.5) * 2
    state.mouseY = (event.clientY / window.innerHeight - 0.5) * 2
  }
  window.addEventListener("pointermove", onPointerMove, { passive: true })
  cleanupFns.push(() => window.removeEventListener("pointermove", onPointerMove))

  const resize = () => {
    const { width, height } = wrap.getBoundingClientRect()
    camera.aspect = width / height
    camera.updateProjectionMatrix()
    renderer?.setPixelRatio(Math.min(window.devicePixelRatio, quality.pixelRatio))
    renderer?.setSize(width, height, false)
  }
  window.addEventListener("resize", resize)
  cleanupFns.push(() => window.removeEventListener("resize", resize))
  resize()

  const waterPosition = waterGeometry.attributes.position as THREE.BufferAttribute
  waterPosition.setUsage(THREE.DynamicDrawUsage)
  const waterArray = waterPosition.array as Float32Array
  const waterBaseX = new Float32Array(waterPosition.count)
  const waterBaseY = new Float32Array(waterPosition.count)
  for (let i = 0; i < waterPosition.count; i += 1) {
    const ix = i * 3
    waterBaseX[i] = waterArray[ix]
    waterBaseY[i] = waterArray[ix + 1]
  }
  const bloomPollenPosition = bloomPollenGeometry.attributes.position as THREE.BufferAttribute
  const bloomPollenArray = bloomPollenPosition.array as Float32Array
  const particlePosition = particleGeometry.attributes.position as THREE.BufferAttribute
  const particleArray = particlePosition.array as Float32Array
  const fireflyPosition = fireflyGeometry.attributes.position as THREE.BufferAttribute
  const fireflyArray = fireflyPosition.array as Float32Array
  const heroFireflyPosition = heroFireflyGeometry.attributes.position as THREE.BufferAttribute
  const heroFireflyArray = heroFireflyPosition.array as Float32Array
  let completionPulseReady = true
  let completionPulseStart = -10
  let lastFrameTime = 0

  const animate = (now = performance.now()) => {
    frame = requestAnimationFrame(animate)
    if (document.hidden) return
    if (quality.frameInterval > 0 && now - lastFrameTime < quality.frameInterval) return
    lastFrameTime = now

    const time = now * 0.001
    const scrollProgress = clamp01(state.scroll)
    const bloomProgress = smoothstep01(clamp01(scrollProgress * 1.18 + 0.02))
    const lowerScene = stagedProgress(scrollProgress, 0.2, 0.66)
    const detailCalm = 1 - lowerScene * 0.68
    const pollenReveal = stagedProgress(bloomProgress, 0.18, 0.86)
    const rayReveal = stagedProgress(bloomProgress, 0.46, 0.9)
    const fireflyReveal = stagedProgress(bloomProgress, 0.22, 0.88)

    if (scrollProgress < 0.92) completionPulseReady = true
    if (completionPulseReady && scrollProgress > 0.985) {
      completionPulseReady = false
      completionPulseStart = time
    }
    const pulseT = clamp01((time - completionPulseStart) / 2)
    const completionPulse = time >= completionPulseStart && pulseT < 1 ? Math.sin(pulseT * Math.PI) * (1 - pulseT * 0.22) : 0
    const breath = 0.9 + Math.sin(time * 1.35) * 0.017 + completionPulse * 0.012

    flower.rotation.y = -0.06 + Math.sin(time * 0.12) * 0.026 + stagedProgress(bloomProgress, 0.04, 0.72) * 0.06 + state.mouseX * 0.034
    flower.rotation.x = 0.38 + bloomProgress * 0.12 + state.mouseY * (0.012 + bloomProgress * 0.018)
    flower.position.x = 2.05 - bloomProgress * 1.05
    flower.position.y = 0.1 + Math.sin(time * 0.9) * 0.032 + bloomProgress * 0.13
    flower.scale.setScalar(breath + bloomProgress * 0.065)
    const coreScale = 0.24 + bloomProgress * 0.34 + Math.sin(time * 2) * 0.018 + completionPulse * 0.052
    core.scale.set(coreScale, coreScale * 0.48, coreScale)
    ;(core.material as THREE.MeshPhysicalMaterial).emissiveIntensity = 0.2 + bloomProgress * 1.25 + completionPulse * 1.05
    ;(core.material as THREE.MeshPhysicalMaterial).clearcoatRoughness = 0.18 - bloomProgress * 0.1
    const auraScale = 0.26 + bloomProgress * 0.68 + completionPulse * 0.2
    coreAura.scale.set(auraScale, auraScale * 0.44, auraScale)
    ;(coreAura.material as THREE.MeshBasicMaterial).opacity = 0.01 + bloomProgress * 0.085 + completionPulse * 0.14
    emeraldLight.intensity = (3.2 + bloomProgress * 6.9 + Math.sin(time * 1.2) * 0.68 + completionPulse * 1.9) * detailCalm
    goldLight.intensity = (1.6 + bloomProgress * 4.8 + completionPulse * 2.8) * detailCalm
    lotusLight.intensity = (1.15 + bloomProgress * 7.5 + Math.sin(time * 1.7) * 0.5 + completionPulse * 4) * detailCalm
    lotusLight.position.x = 1.2 + Math.sin(time * 0.7) * 1.1
    lotusLight.position.z = 2.4 + Math.cos(time * 0.8) * 0.8
    halo.rotation.z = -time * 0.12
    ;(halo.material as THREE.MeshBasicMaterial).opacity = 0.045 + Math.sin(time * 1.1) * 0.018 + bloomProgress * 0.16 + completionPulse * 0.16
    halo.scale.setScalar(0.58 + bloomProgress * 0.7 + completionPulse * 0.18)
    domeGroup.rotation.y = -0.18 + bloomProgress * 0.45 + Math.sin(time * 0.16) * 0.04
    domeGroup.scale.setScalar(0.86 + bloomProgress * 0.16)
    domeMaterial.opacity = 0.16 + bloomProgress * 0.11
    architecture.rotation.y = time * 0.035 + bloomProgress * 0.48
    architecture.rotation.z = Math.sin(time * 0.18) * 0.03
    architecture.scale.setScalar(0.92 + bloomProgress * 0.08)

    petals.forEach((petal, i) => {
      const base = petal.userData.base
      const ringStart = base.ring === 3 ? 0.02 : base.ring === 2 ? 0.12 : base.ring === 1 ? 0.3 : 0.48
      const ringEnd = base.ring === 3 ? 0.58 : base.ring === 2 ? 0.74 : base.ring === 1 ? 0.9 : 1
      const ringBloom = stagedProgress(bloomProgress, ringStart, ringEnd)
      const closed = 1 - ringBloom
      const flutter = Math.sin(time * 0.72 + base.seed + i * 0.14) * (0.012 + bloomProgress * 0.018)
      const cursorReaction = bloomProgress > 0.68 ? (state.mouseX * Math.sin(base.angle) + state.mouseY * Math.cos(base.angle)) * 0.025 : 0
      const radialClosed = 0.4 - base.ring * 0.025
      const radialOpen = radialClosed + ringBloom * (0.66 + base.ring * 0.055) + completionPulse * 0.018
      const closedLift = closed * (0.26 + (3 - base.ring) * 0.045)
      const openX = base.ring === 3 ? 0.2 : base.ring === 2 ? 0.34 : base.ring === 1 ? 0.54 : 0.78
      const closedX = 1.38 - base.ring * 0.04
      const scale = 0.48 + base.ring * 0.044 + ringBloom * (0.08 + base.ring * 0.026) + completionPulse * 0.01

      petal.position.x = Math.cos(base.angle) * base.radius * radialOpen
      petal.position.z = Math.sin(base.angle) * base.radius * radialOpen
      petal.position.y = base.ring * 0.032 + closedLift + bloomProgress * 0.045 + Math.sin(time * 1.2 + base.seed) * 0.007
      petal.rotation.x = THREE.MathUtils.lerp(closedX, openX, ringBloom) + flutter - cursorReaction
      petal.rotation.y = Math.sin(base.angle * 1.7 + base.seed) * closed * 0.16 + cursorReaction * 0.54
      petal.rotation.z = -base.angle + Math.PI / 2 + Math.sin(time * 0.5 + base.seed) * 0.01 + closed * Math.sin(base.angle + base.ring) * 0.1
      petal.scale.set(scale * 0.96, scale * (0.98 + ringBloom * 0.04), scale)
    })

    companionLotuses.forEach((lotus, index) => {
      const companionBloom = smoothstep01(clamp01((bloomProgress - lotus.delay) * 1.8))
      const lotusPulse = Math.sin(time * (1.08 + index * 0.08) + lotus.seed) * 0.018
      lotus.group.rotation.y = lotus.baseRotation + Math.sin(time * 0.16 + lotus.seed) * 0.045 + state.mouseX * 0.018
      lotus.group.rotation.x = 0.32 + companionBloom * 0.12
      lotus.group.position.y = lotus.baseY + Math.sin(time * 0.85 + lotus.seed) * 0.026 + companionBloom * 0.08
      lotus.group.scale.setScalar(lotus.baseScale * (0.74 + companionBloom * 0.34 + lotusPulse))
      lotus.halo.rotation.z = time * (index % 2 === 0 ? -0.18 : 0.16)
      ;(lotus.halo.material as THREE.MeshBasicMaterial).opacity = (0.025 + companionBloom * 0.105 + Math.sin(time * 1.2 + lotus.seed) * 0.01) * detailCalm
      const coreScale = 0.18 + companionBloom * 0.34 + Math.sin(time * 1.7 + lotus.seed) * 0.012
      lotus.core.scale.set(coreScale, coreScale * 0.44, coreScale)
      ;(lotus.core.material as THREE.MeshPhysicalMaterial).emissiveIntensity = (0.34 + companionBloom * 1.12) * detailCalm
      lotus.petals.forEach((petal, petalIndex) => {
        const base = petal.userData.base
        const localBloom = stagedProgress(companionBloom, Math.max(0, base.ring * 0.08 - 0.05), 0.72 + base.ring * 0.06)
        const closed = 1 - localBloom
        const radialOpen = 0.36 + localBloom * (0.62 + base.ring * 0.05)
        const openX = base.ring === 3 ? 0.24 : base.ring === 2 ? 0.38 : base.ring === 1 ? 0.56 : 0.8
        const closedX = 1.42 - base.ring * 0.035
        const flutter = Math.sin(time * 0.78 + base.seed + petalIndex * 0.12) * (0.01 + companionBloom * 0.014)
        const scale = 0.5 + base.ring * 0.04 + localBloom * (0.075 + base.ring * 0.02)
        petal.position.x = Math.cos(base.angle) * base.radius * radialOpen
        petal.position.z = Math.sin(base.angle) * base.radius * radialOpen
        petal.position.y = base.ring * 0.03 + closed * (0.2 + (3 - base.ring) * 0.035) + companionBloom * 0.025
        petal.rotation.x = THREE.MathUtils.lerp(closedX, openX, localBloom) + flutter
        petal.rotation.y = Math.sin(base.angle * 1.4 + base.seed) * closed * 0.12
        petal.rotation.z = -base.angle + Math.PI / 2 + closed * Math.sin(base.angle + base.ring) * 0.08
        petal.scale.set(scale * 0.95, scale, scale)
        const petalMaterial = petal.material as THREE.MeshPhysicalMaterial
        petalMaterial.opacity = ((base.ring === 0 ? 0.72 : 0.66) + localBloom * 0.16) * detailCalm
        petalMaterial.emissiveIntensity = ((base.ring === 0 ? 0.11 : 0.08) + localBloom * 0.06) * detailCalm
      })
    })

    glowingFlowers.forEach((glowFlower, index) => {
      const base = glowFlower.base
      const reveal = 0.42 + stagedProgress(bloomProgress, base.delay, Math.min(1, base.delay + 0.42)) * 0.68
      const driftPhase = time * base.speed + base.seed
      glowFlower.group.position.x = base.x + Math.sin(driftPhase) * base.drift + state.mouseX * base.depth * 0.38
      glowFlower.group.position.y = base.y + Math.cos(driftPhase * 0.78) * base.drift * 0.56 + bloomProgress * base.scrollRise + state.mouseY * base.depth * -0.18
      glowFlower.group.position.z = base.z + Math.sin(driftPhase * 0.58) * base.drift * 0.5 + state.mouseY * base.depth * 0.12
      glowFlower.group.lookAt(camera.position)
      glowFlower.group.rotateZ(base.rotationZ + time * base.spin + Math.sin(driftPhase * 0.72) * 0.18 + bloomProgress * 0.24)
      const flowerScale = base.scale * reveal * (1 + Math.sin(time * 1.4 + base.seed) * 0.08)
      glowFlower.group.scale.setScalar(flowerScale)
      ;(glowFlower.halo.material as THREE.MeshBasicMaterial).opacity = (base.opacity * (0.18 + reveal * 0.44) + Math.sin(time * 1.6 + index) * 0.012) * detailCalm
      ;(glowFlower.core.material as THREE.MeshBasicMaterial).opacity = base.opacity * (0.32 + reveal * 0.42) * detailCalm
      glowFlower.petals.forEach((petal, petalIndex) => {
        petal.rotation.z = petal.userData.baseRotation + Math.sin(time * 1.25 + base.seed + petalIndex) * 0.08 + bloomProgress * 0.16
        petal.scale.set(
          petal.userData.baseScaleX * (0.82 + reveal * 0.28 + Math.sin(time * 1.1 + petalIndex) * 0.035),
          petal.userData.baseScaleY * (0.9 + reveal * 0.18),
          1
        )
        ;(petal.material as THREE.MeshBasicMaterial).opacity = base.opacity * (0.24 + reveal * 0.46) * detailCalm
      })
    })

    leaves.forEach((leaf, i) => {
      const base = leaf.userData.base
      const spread = 0.75 + bloomProgress * 0.55
      leaf.position.x = Math.cos(base.angle) * base.radius * spread
      leaf.position.z = Math.sin(base.angle) * base.radius * spread
      leaf.rotation.z = Math.sin(time * 0.8 + i) * 0.18
    })

    depthLeaves.forEach((leaf) => {
      const base = leaf.userData.base
      const layerStrength = base.layer === 3 ? 1.2 : base.layer === 2 ? 0.78 : 0.38
      leaf.position.x = base.x + Math.sin(time * 0.18 + base.seed) * 0.18 + state.mouseX * layerStrength * 0.18
      leaf.position.y = base.y + Math.cos(time * 0.22 + base.seed) * 0.12 + bloomProgress * (base.layer === 0 ? 0.12 : 0.04)
      leaf.position.z = base.z + state.mouseY * layerStrength * 0.1
      leaf.rotation.z += Math.sin(time * 0.35 + base.seed) * 0.0009
      ;((leaf as THREE.Mesh).material as THREE.Material & { opacity?: number }).opacity =
        base.layer >= 2 ? 0.18 + bloomProgress * 0.14 : 0.07 + bloomProgress * 0.06
    })

    reeds.forEach((reed) => {
      const base = reed.userData.base
      const sway = Math.sin(time * 0.72 + base.seed) * (0.035 + bloomProgress * 0.025)
      reed.rotation.z = sway
      reed.position.x = base.x + state.mouseX * 0.05
      reed.position.z = base.z + Math.sin(time * 0.18 + base.seed) * 0.035
    })

    lilyPads.forEach((pad, i) => {
      const base = pad.userData.base
      const drift = Math.sin(time * 0.34 + i) * 0.08
      pad.position.x = Math.cos(base.angle + drift * 0.05) * base.radius
      pad.position.z = Math.sin(base.angle + drift * 0.05) * base.radius
      pad.rotation.z = base.angle + Math.sin(time * 0.46 + i) * 0.08
    })

    driftingPetals.forEach((petal) => {
      const base = petal.userData.base
      const driftAngle = base.angle + time * base.speed * 0.16
      const reveal = stagedProgress(bloomProgress, 0.14, 0.95)
      const orbitRadius = base.radius * (0.72 + reveal * 0.3)
      petal.position.x = Math.cos(driftAngle) * orbitRadius + state.mouseX * 0.18
      petal.position.y = base.y + Math.sin(time * base.speed + base.seed) * 0.42 + reveal * 0.36
      petal.position.z = base.z + Math.sin(driftAngle * 0.92) * 1.2
      petal.rotation.x += 0.002 + base.speed * 0.004
      petal.rotation.y += 0.0016 + base.speed * 0.003
      ;(petal.material as THREE.MeshPhysicalMaterial).opacity = 0.035 + reveal * 0.28
    })

    for (let i = 0; i < waterPosition.count; i += 1) {
      const ix = i * 3
      const x = waterBaseX[i]
      const planeY = waterBaseY[i]
      const lotusDx = x - flower.position.x
      const lotusDy = planeY - flower.position.z
      const distanceFromLotus = Math.sqrt(lotusDx * lotusDx + lotusDy * lotusDy)
      const ambientWave = Math.sin(x * 0.9 + time * 1.4) * 0.035 + Math.cos(planeY * 0.75 + time * 1.1) * 0.028
      const bloomWave =
        Math.sin(distanceFromLotus * 4.1 - time * 2.15) *
        (0.008 + bloomProgress * 0.034 + completionPulse * 0.055) *
        (1 / (1 + distanceFromLotus * 0.1))
      waterArray[ix + 2] = ambientWave + bloomWave
    }
    waterPosition.needsUpdate = true
    reflection.position.x = flower.position.x
    reflection.position.z = flower.position.z
    reflection.scale.setScalar(0.62 + bloomProgress * 0.92 + Math.sin(time) * 0.05 + completionPulse * 0.42)
    reflection.material.opacity = 0.045 + bloomProgress * 0.19 + completionPulse * 0.22
    completionRipple.position.x = flower.position.x
    completionRipple.position.z = flower.position.z
    completionRipple.scale.setScalar(1.2 + pulseT * 5.2)
    ;(completionRipple.material as THREE.MeshBasicMaterial).opacity = completionPulse * 0.34
    openingRings.forEach((ring, i) => {
      ring.position.x = flower.position.x + Math.sin(time * 0.22 + i) * 0.12
      ring.position.z = flower.position.z + Math.cos(time * 0.2 + i) * 0.1
      ring.rotation.z = time * (0.08 + i * 0.035)
      ring.scale.setScalar(0.8 + bloomProgress * (0.42 + i * 0.2) + Math.sin(time * 0.7 + i) * 0.025)
      ;(ring.material as THREE.MeshBasicMaterial).opacity = 0.13 - i * 0.018 + bloomProgress * 0.06 + completionPulse * 0.12
    })

    const activePollen = clamp01(pollenReveal + completionPulse * 0.28)
    for (let i = 0; i < bloomPollenCount; i += 1) {
      const seed = bloomPollenSeeds[i]
      const isActive = i / bloomPollenCount < activePollen
      const phase = time * (0.26 + (seed % 1) * 0.12) + seed
      const orbit = isActive ? (0.34 + (seed % 2.4)) * (0.45 + bloomProgress * 0.8 + completionPulse * 0.22) : 0.06
      const ix = i * 3
      bloomPollenArray[ix] = Math.cos(seed * 2.4 + phase) * orbit + Math.sin(time + seed) * 0.025
      bloomPollenArray[ix + 1] = 0.2 + (isActive ? Math.sin(phase * 1.4) * (0.34 + bloomProgress * 0.58) + bloomProgress * 0.35 : 0)
      bloomPollenArray[ix + 2] = Math.sin(seed * 2.1 + phase * 0.92) * orbit
    }
    bloomPollenPosition.needsUpdate = true
    ;(bloomPollen.material as THREE.PointsMaterial).opacity = (0.02 + pollenReveal * 0.54 + completionPulse * 0.28) * detailCalm
    ;(bloomPollen.material as THREE.PointsMaterial).size = 0.022 + pollenReveal * 0.03 + completionPulse * 0.015

    for (let i = 0; i < particleCount; i += 1) {
      const seed = particleSeeds[i]
      const ix = i * 3
      particleArray[ix] += Math.sin(time * 0.42 + seed) * (0.001 + pollenReveal * 0.0012)
      particleArray[ix + 1] += Math.sin(time + seed) * 0.0012 + 0.0011 + pollenReveal * 0.0012
      if (particleArray[ix + 1] > 8.8) particleArray[ix + 1] = -2.4
    }
    particlePosition.needsUpdate = true
    particles.rotation.y = time * 0.025 + state.mouseX * 0.08
    ;(particles.material as THREE.PointsMaterial).opacity = (0.16 + pollenReveal * 0.48 + completionPulse * 0.18) * detailCalm
    ;(particles.material as THREE.PointsMaterial).size = 0.035 + pollenReveal * 0.018 + completionPulse * 0.01

    for (let i = 0; i < fireflyCount; i += 1) {
      const seed = fireflySeeds[i]
      const ix = i * 3
      fireflyArray[ix] += Math.sin(time * 0.8 + seed) * 0.003
      fireflyArray[ix + 1] += Math.cos(time * 0.9 + seed) * 0.002
      fireflyArray[ix + 2] += Math.sin(time * 0.6 + seed) * 0.002
    }
    fireflyPosition.needsUpdate = true
    ;(fireflies.material as THREE.PointsMaterial).opacity = (0.18 + fireflyReveal * (0.52 + Math.sin(time * 1.8) * 0.14) + completionPulse * 0.18) * detailCalm
    ;(fireflies.material as THREE.PointsMaterial).size = 0.078 + fireflyReveal * 0.052 + completionPulse * 0.018
    fireflies.rotation.y = -time * 0.035

    for (let i = 0; i < heroFireflyCount; i += 1) {
      const seed = heroFireflySeeds[i]
      const orbit = 0.0026 + (seed % 1) * 0.002
      const ix = i * 3
      heroFireflyArray[ix] += Math.sin(time * 0.7 + seed) * orbit + state.mouseX * 0.0008
      heroFireflyArray[ix + 1] += Math.cos(time * 0.85 + seed) * orbit * 0.72
      heroFireflyArray[ix + 2] += Math.sin(time * 0.62 + seed) * orbit
    }
    heroFireflyPosition.needsUpdate = true
    heroFireflies.rotation.y = time * 0.042 + bloomProgress * 0.12
    heroFireflies.rotation.z = Math.sin(time * 0.18) * 0.035
    ;(heroFireflies.material as THREE.PointsMaterial).opacity = (0.34 + Math.sin(time * 1.4) * 0.1 + bloomProgress * 0.16 + completionPulse * 0.14) * detailCalm
    ;(heroFireflies.material as THREE.PointsMaterial).size = 0.125 + Math.sin(time * 1.8) * 0.016 + bloomProgress * 0.024

    butterflies.forEach((butterfly, i) => {
      const phase = time * (0.72 + i * 0.018) + i * 0.77
      butterfly.position.x = Math.sin(phase) * (5.9 + (i % 4) * 0.38)
      butterfly.position.y = 0.9 + Math.sin(phase * 1.35) * 1.55 + bloomProgress * 2.6
      butterfly.position.z = Math.cos(phase * 0.9) * 4.4
      butterfly.rotation.y = phase + Math.PI / 2
      butterfly.rotation.z = Math.sin(phase * 0.8) * 0.18
      butterfly.userData.left.rotation.y = Math.sin(time * 13 + i) * 0.72 + 0.32
      butterfly.userData.right.rotation.y = -Math.sin(time * 13 + i) * 0.72 - 0.32
      if (butterfly.userData.leftInner) butterfly.userData.leftInner.rotation.y = butterfly.userData.left.rotation.y * 0.9
      if (butterfly.userData.rightInner) butterfly.userData.rightInner.rotation.y = butterfly.userData.right.rotation.y * 0.9
    })

    const scrollLift = stagedProgress(scrollProgress, 0.02, 0.44)
    const heroPresence = (0.88 + bloomProgress * 0.12) * detailCalm
    heroAnimals.forEach((animal, i) => {
      const base = animal.userData.base
      const phase = time * base.speed + base.seed

      if (base.kind === "dragonfly") {
        animal.position.x = base.x + Math.sin(phase * 0.74) * base.range + state.mouseX * 0.36 + scrollLift * base.scrollX
        animal.position.y = base.y + Math.sin(phase * 1.16) * 0.38 + state.mouseY * -0.18 + scrollLift * 0.38
        animal.position.z = base.z + Math.cos(phase * 0.58) * 0.55
        animal.rotation.y = Math.PI / 2 + Math.sin(phase * 0.8) * 0.56
        animal.rotation.z = Math.sin(phase * 1.08) * 0.16
        animal.scale.setScalar(base.scale * (1 + Math.sin(time * 1.7 + i) * 0.035))
        animal.userData.wings.forEach((wing: THREE.Mesh, wingIndex: number) => {
          const side = wingIndex % 2 === 0 ? 1 : -1
          wing.rotation.y = side * (0.22 + Math.sin(time * 19 + i + wingIndex) * 0.52)
          wing.rotation.z = side * (0.22 + (wingIndex > 1 ? 0.12 : 0))
        })
      } else if (base.kind === "koi") {
        animal.position.x = base.x + Math.sin(phase * 0.36) * base.wanderX + scrollLift * base.scrollX
        animal.position.y = base.y + Math.sin(phase * 1.2) * 0.045
        animal.position.z = base.z + Math.cos(phase * 0.42) * base.wanderZ + state.mouseX * base.mouseDrift
        animal.rotation.y = base.rotation + Math.sin(phase * 0.46) * 0.54
        animal.rotation.z = Math.sin(phase * 0.9) * 0.05
        animal.scale.setScalar(base.scale * (1 + Math.sin(time * 1.5 + base.seed) * 0.025))
        animal.userData.tail.rotation.y = Math.sin(time * base.tailSpeed + i) * 0.52
        animal.userData.fins.forEach((fin: THREE.Mesh, finIndex: number) => {
          fin.rotation.y = (finIndex === 0 ? 1 : -1) * (0.34 + Math.sin(time * 6.4 + finIndex + base.seed) * 0.16)
        })
      } else if (base.kind === "frog") {
        const jumpWave = Math.max(0, Math.sin(time * base.jumpSpeed + base.seed))
        const hop = jumpWave ** 5 * base.hop
        const crouch = jumpWave ** 2 * 0.08
        animal.position.x = base.x + Math.sin(phase * 0.42) * base.wanderX + state.mouseX * 0.08
        animal.position.y = base.y + hop + scrollLift * 0.05
        animal.position.z = base.z + Math.cos(phase * 0.38) * base.wanderZ
        animal.rotation.y = base.rotation + Math.sin(time * 0.62 + base.seed) * 0.18 + state.mouseX * 0.08
        animal.rotation.z = Math.sin(time * 1.4 + base.seed) * 0.04
        animal.scale.set(base.scale * (1 + hop * 0.1), base.scale * (1 + hop * 0.18 - crouch), base.scale * (1 + crouch))
        animal.userData.eyes.forEach((eye: THREE.Mesh, eyeIndex: number) => {
          eye.scale.y = 1 + Math.max(0, Math.sin(time * 2.3 + eyeIndex)) ** 12 * -0.42
        })
        animal.userData.legs.forEach((leg: THREE.Mesh, legIndex: number) => {
          leg.rotation.z = (legIndex === 0 ? 1 : -1) * (0.28 + hop * 1.4 + Math.sin(time * 2.2 + base.seed) * 0.08)
        })
      } else if (base.kind === "kingfisher") {
        animal.position.x = base.x + Math.sin(phase * 0.22) * 1.55 - scrollLift * 1.2
        animal.position.y = base.y + Math.sin(phase * 0.74) * 0.24 + state.mouseY * -0.12
        animal.position.z = base.z + Math.cos(phase * 0.3) * 0.42
        animal.rotation.y = Math.PI * 0.62 + Math.sin(phase * 0.4) * 0.22
        animal.rotation.z = Math.sin(time * 0.8) * 0.08
        animal.userData.leftWing.rotation.z = -0.58 + Math.sin(time * 9.4) * 0.34
        animal.userData.rightWing.rotation.z = 0.58 - Math.sin(time * 9.4) * 0.34
      }
    })
    for (let i = 0; i < heroAnimalOpacityTargets.length; i += 1) {
      const target = heroAnimalOpacityTargets[i]
      target.material.opacity = target.baseOpacity * heroPresence
    }

    rays.children.forEach((ray, i) => {
      ;(ray as THREE.Mesh<THREE.BufferGeometry, THREE.MeshBasicMaterial>).material.opacity =
        (0.012 + rayReveal * 0.095 + completionPulse * 0.058 + Math.sin(time + i) * 0.007) * detailCalm
    })
    rays.rotation.y = time * 0.03
    mistSheets.forEach((mist, i) => {
      const base = mist.userData.base
      mist.position.x = base.x + Math.sin(time * 0.13 + base.seed) * 0.32 + state.mouseX * base.depth * 0.16
      mist.position.y = base.y + Math.cos(time * 0.1 + base.seed) * 0.1
      mist.position.z = base.z + state.mouseY * base.depth * 0.08
      mist.rotation.z = base.rotation + Math.sin(time * 0.08 + i) * 0.05
      ;(mist.material as THREE.MeshBasicMaterial).opacity = (base.opacity + bloomProgress * 0.038 + Math.sin(time * 0.32 + i) * 0.01) * detailCalm
    })
    ribbons.children.forEach((ribbon, i) => {
      ribbon.rotation.z = Math.sin(time * 0.16 + i) * 0.12
      ribbon.position.y = 2.1 + Math.sin(time * 0.28 + i) * 0.28 + bloomProgress * 0.3
      ;((ribbon as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = (0.06 + bloomProgress * 0.068 + completionPulse * 0.042 + Math.sin(time * 0.7 + i) * 0.012) * detailCalm
    })

    camera.position.x += (state.mouseX * 0.65 + bloomProgress * 0.7 - camera.position.x) * 0.035
    camera.position.y += (2.25 + state.mouseY * -0.28 - camera.position.y) * 0.035
    camera.position.z = 10.2 - bloomProgress * 1.55
    camera.lookAt(0.5, 0.35 + bloomProgress * 0.5, 0)

    renderer?.render(scene, camera)
  }

  animate()

})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  cleanupFns.forEach((cleanup) => cleanup())
  cleanupFns.length = 0
  cleanupScroll?.()
  renderer?.dispose()
})

function clamp01(value: number) {
  return THREE.MathUtils.clamp(value, 0, 1)
}

function easeInOutCubic(value: number) {
  const x = clamp01(value)
  return x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2
}

function smoothstep01(value: number) {
  const x = clamp01(value)
  return x * x * (3 - 2 * x)
}

function stagedProgress(value: number, start: number, end: number) {
  return smoothstep01((value - start) / (end - start))
}

function createSignatureCrown() {
  const group = new THREE.Group()
  const rings: THREE.Mesh[] = []
  const sparks: THREE.Mesh[] = []
  for (let i = 0; i < 4; i += 1) {
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(1.35 + i * 0.32, 0.006, 8, 180),
      new THREE.MeshBasicMaterial({
        color: i % 2 === 0 ? 0xffd879 : 0x9dffcc,
        transparent: true,
        opacity: 0.02,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    )
    ring.rotation.set(Math.PI / 2.45 + i * 0.08, i * 0.34, i * 0.28)
    rings.push(ring)
    group.add(ring)
  }

  for (let i = 0; i < 34; i += 1) {
    const spark = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.035 + Math.random() * 0.025, 1),
      new THREE.MeshBasicMaterial({
        color: i % 3 === 0 ? 0xffefb0 : i % 3 === 1 ? 0xd8ffd9 : 0xffb7d8,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    )
    spark.userData.base = {
      angle: (i / 34) * Math.PI * 2,
      radius: 1.2 + Math.random() * 1.45,
      height: 0.35 + Math.random() * 0.8,
      speed: 0.18 + Math.random() * 0.22,
      scale: 0.8 + Math.random() * 1.4,
      seed: Math.random() * 100
    }
    sparks.push(spark)
    group.add(spark)
  }

  return { group, rings, sparks }
}

function createWetlandLeafGeometry(length = 1, width = 0.25) {
  const shape = new THREE.Shape()
  shape.moveTo(0, -length * 0.5)
  shape.bezierCurveTo(width * 0.56, -length * 0.26, width * 0.62, length * 0.2, 0, length * 0.5)
  shape.bezierCurveTo(-width * 0.62, length * 0.2, -width * 0.56, -length * 0.26, 0, -length * 0.5)
  const geometry = new THREE.ShapeGeometry(shape, 28)
  geometry.computeVertexNormals()
  return geometry
}

function createMistSheet(index: number) {
  const geometry = new THREE.PlaneGeometry(5.5 + index * 0.45, 0.34 + index * 0.025, 32, 2)
  const position = geometry.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < position.count; i += 1) {
    const x = position.getX(i)
    const y = position.getY(i)
    position.setY(i, y + Math.sin(x * 0.75 + index) * 0.08)
  }
  position.needsUpdate = true
  geometry.computeVertexNormals()

  const material = new THREE.MeshBasicMaterial({
    color: index % 2 === 0 ? 0xd8f3dc : 0xf4a6c8,
    transparent: true,
    opacity: 0.045,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  })
  const mist = new THREE.Mesh(geometry, material)
  mist.position.set(-3.8 + Math.random() * 8.8, -0.25 + Math.random() * 3.6, -6.8 + Math.random() * 5.6)
  mist.rotation.set(0.12 + Math.random() * 0.28, Math.random() * 0.3 - 0.15, -0.35 + Math.random() * 0.7)
  mist.userData.base = {
    x: mist.position.x,
    y: mist.position.y,
    z: mist.position.z,
    rotation: mist.rotation.z,
    opacity: 0.025 + Math.random() * 0.045,
    depth: 0.4 + Math.random() * 1.2,
    seed: Math.random() * 100
  }
  return mist
}

function createGlowPetalGeometry(length = 0.7, width = 0.24, segments = 14) {
  const shape = new THREE.Shape()
  shape.moveTo(0, -length * 0.42)
  shape.bezierCurveTo(width * 0.68, -length * 0.22, width * 0.54, length * 0.28, 0, length * 0.58)
  shape.bezierCurveTo(-width * 0.54, length * 0.28, -width * 0.68, -length * 0.22, 0, -length * 0.42)
  const geometry = new THREE.ShapeGeometry(shape, segments)
  const position = geometry.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < position.count; i += 1) {
    const y = position.getY(i)
    const x = position.getX(i)
    position.setZ(i, Math.sin((y / length + 0.42) * Math.PI) * 0.018 - Math.abs(x) * 0.012)
  }
  position.needsUpdate = true
  geometry.computeVertexNormals()
  return geometry
}

function createGlowingFlower(index: number, quality: SceneQuality) {
  const palette = [0xff91c8, 0xffd879, 0x9dffcc, 0xbde8ff, 0xf8d7ff, 0xffffff]
  const tint = palette[index % palette.length]
  const group = new THREE.Group()
  const depthBand = index % 5
  const safeLeft = index % 4 === 0
  const x = safeLeft ? -4.4 + Math.random() * 2.1 : -1.15 + Math.random() * 8.6
  const y = -0.75 + Math.random() * 4.5
  const z = depthBand === 0 ? -5.8 - Math.random() * 3.5 : depthBand === 1 ? -3.8 - Math.random() * 1.9 : depthBand === 2 ? -1.4 + Math.random() * 2.3 : 1.0 + Math.random() * 2.9
  const scale = depthBand >= 3 ? 0.22 + Math.random() * 0.24 : 0.14 + Math.random() * 0.24
  group.position.set(x, y, z)
  group.rotation.set(Math.random() * 0.7 - 0.35, Math.random() * Math.PI * 2, Math.random() * Math.PI)
  group.scale.setScalar(scale * 0.42)

  const petals: THREE.Mesh[] = []
  const petalCount = 5 + (index % 3)
  const petalMaterial = new THREE.MeshBasicMaterial({
    color: tint,
    transparent: true,
    opacity: 0.42,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  })
  for (let i = 0; i < petalCount; i += 1) {
    const petal = new THREE.Mesh(new THREE.CircleGeometry(0.26, quality.glowCircleSegments), petalMaterial.clone())
    const angle = (i / petalCount) * Math.PI * 2
    petal.position.set(Math.cos(angle) * 0.27, Math.sin(angle) * 0.27, 0)
    petal.rotation.z = angle
    petal.scale.set(0.52, 1.18, 1)
    petal.userData.baseRotation = angle
    petal.userData.baseScaleX = 0.52
    petal.userData.baseScaleY = 1.18
    petals.push(petal)
    group.add(petal)
  }

  const core = new THREE.Mesh(
    new THREE.CircleGeometry(0.16, quality.glowCircleSegments),
    new THREE.MeshBasicMaterial({
      color: 0xfff4c7,
      transparent: true,
      opacity: 0.52,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  )
  group.add(core)

  const halo = new THREE.Mesh(
    new THREE.CircleGeometry(0.72, quality.glowHaloSegments),
    new THREE.MeshBasicMaterial({
      color: tint,
      transparent: true,
      opacity: 0.14,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  )
  halo.position.z = -0.02
  group.add(halo)

  return {
    group,
    petals,
    core,
    halo,
    base: {
      x,
      y,
      z,
      scale,
      depth: 0.28 + depthBand * 0.18,
      delay: Math.random() * 0.42,
      drift: 0.08 + Math.random() * 0.3,
      speed: 0.22 + Math.random() * 0.46,
      spin: (index % 2 === 0 ? 1 : -1) * (0.035 + Math.random() * 0.055),
      scrollRise: 0.28 + Math.random() * 0.95,
      rotationY: group.rotation.y,
      rotationZ: group.rotation.z,
      opacity: 0.44 + Math.random() * 0.22,
      seed: Math.random() * 100
    }
  }
}

type CompanionLotusOptions = {
  x: number
  y: number
  z: number
  scale: number
  delay: number
  tint: number
  petalGeo: THREE.BufferGeometry
  petalAccentGeo: THREE.BufferGeometry
  petalInnerGeo: THREE.BufferGeometry
  petalMaterial: THREE.MeshPhysicalMaterial
  petalAccent: THREE.MeshPhysicalMaterial
  petalInner: THREE.MeshPhysicalMaterial
}

function createCompanionLotus(options: CompanionLotusOptions) {
  const group = new THREE.Group()
  group.position.set(options.x, options.y, options.z)
  group.rotation.y = Math.random() * Math.PI * 2
  group.rotation.x = 0.32

  const petals: THREE.Mesh[] = []
  for (let ring = 0; ring < 4; ring += 1) {
    const count = ring === 0 ? 5 : ring === 1 ? 7 : ring === 2 ? 9 : 12
    for (let i = 0; i < count; i += 1) {
      const angle = (i / count) * Math.PI * 2 + (ring % 2 === 0 ? 0 : Math.PI / count) + ring * 0.04
      const geometry = ring === 0 ? options.petalInnerGeo : ring === 1 ? options.petalAccentGeo : options.petalGeo
      const sourceMaterial = ring === 0 ? options.petalInner : ring === 1 ? options.petalAccent : options.petalMaterial
      const material = sourceMaterial.clone()
      material.color = new THREE.Color(options.tint).lerp(new THREE.Color(0xffffff), ring === 0 ? 0.78 : 0.58)
      material.emissive = new THREE.Color(options.tint).lerp(new THREE.Color(0xfff0c8), ring === 0 ? 0.42 : 0.22)
      material.emissiveIntensity = (material.emissiveIntensity || 0.12) * (ring === 0 ? 1.45 : 1.12)
      material.opacity = Math.max(0.78, Math.min(0.92, material.opacity))
      const petal = new THREE.Mesh(geometry, material)
      const radius = 0.1 + ring * 0.31
      petal.position.set(Math.cos(angle) * radius * 0.36, ring * 0.03, Math.sin(angle) * radius * 0.36)
      petal.scale.setScalar(0.5 + ring * 0.04)
      petal.rotation.set(1.3 - ring * 0.05, 0, -angle + Math.PI / 2)
      petal.userData.base = { angle, radius, ring, seed: Math.random() * Math.PI * 2 }
      petals.push(petal)
      group.add(petal)
    }
  }

  const halo = new THREE.Mesh(
    new THREE.RingGeometry(1.08, 1.72, 120),
    new THREE.MeshBasicMaterial({
      color: options.tint,
      transparent: true,
      opacity: 0.075,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  )
  halo.rotation.x = -Math.PI / 2
  halo.position.y = 0.02
  group.add(halo)

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.4, 3),
    new THREE.MeshPhysicalMaterial({
      color: 0xfff0a8,
      emissive: options.tint,
      emissiveIntensity: 0.92,
      roughness: 0.12,
      metalness: 0.03,
      clearcoat: 1
    })
  )
  core.position.y = 0.16
  group.add(core)

  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.025, 0.065, 1.75, 14),
    new THREE.MeshStandardMaterial({
      color: 0x35a86a,
      roughness: 0.35,
      emissive: 0x50e48a,
      emissiveIntensity: 0.12
    })
  )
  stem.position.y = -0.9
  group.add(stem)

  group.scale.setScalar(options.scale * 0.72)
  return {
    group,
    petals,
    halo,
    core,
    delay: options.delay,
    baseScale: options.scale,
    baseY: options.y,
    baseRotation: group.rotation.y,
    seed: Math.random() * 100
  }
}

function createPetalGeometry(
  length: number,
  width: number,
  curl: number,
  segments = 24,
  widthSegments = 10,
  baseHex = 0xff4aa2,
  tipHex = 0xffeaf4
) {
  const vertices: number[] = []
  const indices: number[] = []
  const colors: number[] = []
  const uvs: number[] = []
  const baseColor = new THREE.Color(baseHex)
  const tipColor = new THREE.Color(tipHex)
  const edgeColor = new THREE.Color(0xffffff)
  const veinColor = new THREE.Color(0xfff9ef)
  const mixed = new THREE.Color()

  for (let y = 0; y <= segments; y += 1) {
    const u = y / segments
    const shoulder = smoothstep01((u - 0.03) / 0.18)
    const taper = Math.sin(Math.PI * u) ** 0.58
    const tipPinch = 1 - smoothstep01((u - 0.72) / 0.28) * 0.56
    for (let x = 0; x <= widthSegments; x += 1) {
      const v = x / widthSegments
      const side = (v - 0.5) * 2
      const petalWidth = width * taper * shoulder * tipPinch
      const edgeRipple = Math.sin(u * 26 + side * 4.2 + baseHex * 0.00003) * 0.011 * Math.sin(Math.PI * u) * Math.abs(side) ** 1.4
      const naturalAsymmetry = Math.sin(u * 11.7 + side * 2.2) * 0.013 * Math.sin(Math.PI * u)
      const px = side * petalWidth + edgeRipple + naturalAsymmetry
      const py = (u - 0.18) * length
      const centerVein = Math.max(0, 1 - Math.abs(side) * 10)
      const microRipple = Math.sin(u * 34 + side * 6) * 0.006 * Math.sin(Math.PI * u)
      const pz = Math.sin(u * Math.PI) * curl - side * side * 0.038 + u * u * 0.055 + centerVein * 0.028 + microRipple
      vertices.push(px, py, pz)
      uvs.push(v, u)

      const centerGlow = Math.max(0, 1 - Math.abs(side) * 1.25)
      mixed.copy(baseColor).lerp(tipColor, u * 0.78 + centerGlow * 0.16)
      mixed.lerp(edgeColor, Math.max(0, Math.abs(side) - 0.72) * 0.22)
      mixed.lerp(veinColor, centerVein * 0.18)
      colors.push(mixed.r, mixed.g, mixed.b)
    }
  }

  for (let y = 0; y < segments; y += 1) {
    for (let x = 0; x < widthSegments; x += 1) {
      const a = y * (widthSegments + 1) + x
      const b = a + 1
      const c = a + widthSegments + 1
      const d = c + 1
      indices.push(a, c, b, b, c, d)
    }
  }

  const geometry = new THREE.BufferGeometry()
  geometry.setIndex(indices)
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3))
  geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3))
  geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2))
  geometry.computeVertexNormals()
  return geometry
}

function createSilkNoiseTexture() {
  const size = 128
  const canvas = document.createElement("canvas")
  canvas.width = size
  canvas.height = size
  const context = canvas.getContext("2d")
  if (!context) return new THREE.CanvasTexture(canvas)

  const image = context.createImageData(size, size)
  for (let y = 0; y < size; y += 1) {
    for (let x = 0; x < size; x += 1) {
      const i = (y * size + x) * 4
      const diagonal = Math.sin((x + y * 1.8) * 0.18) * 18
      const fiber = Math.sin(x * 0.55 + Math.sin(y * 0.09) * 4) * 12
      const grain = (Math.random() - 0.5) * 34
      const value = Math.max(0, Math.min(255, 134 + diagonal + fiber + grain))
      image.data[i] = value
      image.data[i + 1] = value
      image.data[i + 2] = value
      image.data[i + 3] = 255
    }
  }
  context.putImageData(image, 0, 0)

  const texture = new THREE.CanvasTexture(canvas)
  texture.colorSpace = THREE.NoColorSpace
  texture.needsUpdate = true
  return texture
}

function createLightRibbon(index: number) {
  const geometry = new THREE.PlaneGeometry(9 + index * 0.8, 0.5 + index * 0.04, 42, 1)
  const position = geometry.attributes.position as THREE.BufferAttribute
  for (let i = 0; i < position.count; i += 1) {
    const x = position.getX(i)
    const wave = Math.sin(x * 0.72 + index) * (0.25 + index * 0.02)
    position.setY(i, position.getY(i) + wave)
  }
  position.needsUpdate = true
  geometry.computeVertexNormals()

  const colors = [0xff8fc4, 0x7de8ff, 0xffdf8a, 0x8cffb5]
  const material = new THREE.MeshBasicMaterial({
    color: colors[index % colors.length],
    transparent: true,
    opacity: 0.08,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  })
  const ribbon = new THREE.Mesh(geometry, material)
  ribbon.position.set(-0.2 + Math.sin(index) * 1.6, 2.2 + index * 0.08, -4.5 - index * 0.18)
  ribbon.rotation.set(0.35 + index * 0.02, 0.08 * index, -0.38 + index * 0.12)
  return ribbon
}

function createWingGeometry(scale = 1, segments = 28) {
  const shape = new THREE.Shape()
  shape.moveTo(0, 0)
  shape.bezierCurveTo(-0.08 * scale, 0.34 * scale, 0.18 * scale, 0.62 * scale, 0.45 * scale, 0.48 * scale)
  shape.bezierCurveTo(0.72 * scale, 0.34 * scale, 0.58 * scale, 0.02 * scale, 0.08 * scale, -0.08 * scale)
  shape.bezierCurveTo(0.03 * scale, -0.04 * scale, 0.01 * scale, -0.02 * scale, 0, 0)
  return new THREE.ShapeGeometry(shape, segments)
}

function createButterfly(index: number, quality: SceneQuality) {
  const group = new THREE.Group()
  const body = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.035, 0.24, 8, 14),
    new THREE.MeshStandardMaterial({ color: 0x123522, roughness: 0.24, metalness: 0.08 })
  )
  body.rotation.x = Math.PI / 2
  group.add(body)

  const color = index % 4 === 0 ? 0xffb44f : index % 4 === 1 ? 0x43df9a : index % 4 === 2 ? 0xff6faf : 0x68d7ff
  const innerColor = index % 2 === 0 ? 0xfff4b8 : 0xffffff
  const material = new THREE.MeshPhysicalMaterial({
    color,
    transparent: true,
    opacity: 0.82,
    side: THREE.DoubleSide,
    roughness: 0.18,
    clearcoat: 1,
    metalness: 0.02
  })
  const innerMaterial = new THREE.MeshBasicMaterial({
    color: innerColor,
    transparent: true,
    opacity: 0.48,
    blending: THREE.AdditiveBlending,
    side: THREE.DoubleSide,
    depthWrite: false
  })
  const wingGeometry = createWingGeometry(0.72, quality.wingSegments)
  const innerWingGeometry = createWingGeometry(0.42, Math.max(14, quality.wingSegments - 6))
  const left = new THREE.Mesh(wingGeometry, material)
  const right = new THREE.Mesh(wingGeometry, material.clone())
  const leftInner = new THREE.Mesh(innerWingGeometry, innerMaterial)
  const rightInner = new THREE.Mesh(innerWingGeometry, innerMaterial.clone())
  left.position.x = -0.05
  right.position.x = 0.05
  leftInner.position.set(-0.055, 0.02, 0.012)
  rightInner.position.set(0.055, 0.02, 0.012)
  left.rotation.set(0.25, 0.45, -0.9)
  right.rotation.set(0.25, -0.45, 0.9)
  leftInner.rotation.copy(left.rotation)
  rightInner.rotation.copy(right.rotation)
  right.scale.x = -1
  rightInner.scale.x = -1

  const antennaMaterial = new THREE.LineBasicMaterial({ color: 0x123522, transparent: true, opacity: 0.75 })
  const leftAntenna = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-0.02, 0.02, 0.1), new THREE.Vector3(-0.16, 0.2, 0.16)]),
    antennaMaterial
  )
  const rightAntenna = new THREE.Line(
    new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0.02, 0.02, 0.1), new THREE.Vector3(0.16, 0.2, 0.16)]),
    antennaMaterial
  )

  group.add(left, right, leftInner, rightInner, leftAntenna, rightAntenna)
  group.userData.left = left
  group.userData.right = right
  group.userData.leftInner = leftInner
  group.userData.rightInner = rightInner
  group.scale.setScalar(0.48 + Math.random() * 0.78)
  return group
}

function createDragonfly(index: number, tint: number) {
  const group = new THREE.Group()
  const bodyMaterial = new THREE.MeshPhysicalMaterial({
    color: tint,
    emissive: tint,
    emissiveIntensity: 0.42,
    roughness: 0.18,
    clearcoat: 1,
    transparent: true,
    opacity: 0.92
  })
  const darkMaterial = new THREE.MeshStandardMaterial({
    color: 0x0d2f25,
    emissive: 0x1ccf8a,
    emissiveIntensity: 0.14,
    roughness: 0.24,
    metalness: 0.08,
    transparent: true,
    opacity: 0.9
  })
  const wingMaterial = new THREE.MeshBasicMaterial({
    color: tint,
    transparent: true,
    opacity: 0.38,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  })

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 0.58, 8, 18), bodyMaterial)
  body.rotation.x = Math.PI / 2
  group.add(body)

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.105, 22, 14), darkMaterial)
  head.position.z = 0.36
  group.add(head)

  const tailGlow = new THREE.Mesh(
    new THREE.SphereGeometry(0.13, 22, 14),
    new THREE.MeshBasicMaterial({
      color: tint,
      transparent: true,
      opacity: 0.24,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    })
  )
  tailGlow.position.z = -0.36
  tailGlow.scale.set(1.2, 0.7, 1.2)
  group.add(tailGlow)

  const wingGeometry = createWingGeometry(0.86)
  const wings: THREE.Mesh[] = []
  const wingLayout = [
    [-0.08, 0.02, 0.08, -0.34, -0.1],
    [0.08, 0.02, 0.08, 0.34, 0.1],
    [-0.07, 0, -0.12, -0.28, -0.22],
    [0.07, 0, -0.12, 0.28, 0.22]
  ]
  wingLayout.forEach(([x, y, z, rotY, rotZ], wingIndex) => {
    const wing = new THREE.Mesh(wingGeometry, wingMaterial.clone())
    wing.position.set(x, y, z)
    wing.rotation.set(0.22, rotY, rotZ)
    if (wingIndex % 2 === 1) wing.scale.x = -1
    wing.scale.set(Math.sign(wing.scale.x || 1) * 0.92, 0.46, 1)
    wing.userData.baseOpacity = 0.36
    wings.push(wing)
    group.add(wing)
  })

  const glint = new THREE.Mesh(
    new THREE.RingGeometry(0.34, 0.46, 48),
    new THREE.MeshBasicMaterial({
      color: tint,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  )
  glint.rotation.x = Math.PI / 2
  glint.position.z = 0.1
  group.add(glint)

  group.traverse((child) => {
    if (child instanceof THREE.Mesh && typeof child.userData.baseOpacity !== "number") {
      child.userData.baseOpacity = (child.material as THREE.Material & { opacity?: number }).opacity ?? 1
    }
  })
  const flightPaths = [
    { x: 5.25, y: 2.42, z: 0.35, range: 0.86, scrollX: -0.38, scale: 0.92, speed: 0.92 },
    { x: 6.85, y: 3.08, z: -1.35, range: 1.05, scrollX: -0.72, scale: 0.76, speed: 0.76 },
    { x: 3.25, y: 2.9, z: -2.25, range: 0.72, scrollX: -0.2, scale: 0.58, speed: 0.88 },
    { x: -4.45, y: 2.15, z: -0.8, range: 0.6, scrollX: 0.46, scale: 0.52, speed: 0.82 },
    { x: 1.65, y: 3.25, z: 1.25, range: 0.78, scrollX: 0.18, scale: 0.56, speed: 0.94 },
    { x: 5.85, y: 1.65, z: 1.9, range: 0.64, scrollX: -0.5, scale: 0.5, speed: 0.9 }
  ]
  const path = flightPaths[index % flightPaths.length]
  group.userData.base = {
    kind: "dragonfly",
    x: path.x,
    y: path.y,
    z: path.z,
    range: path.range,
    scrollX: path.scrollX,
    speed: path.speed,
    seed: index * 4.17 + 1.4,
    scale: path.scale
  }
  group.userData.wings = wings
  group.scale.setScalar(group.userData.base.scale)
  return group
}

function createKoiFish(index: number) {
  const group = new THREE.Group()
  const palette = [
    { body: 0xffd66f, glow: 0xff9e44, fin: 0xffe09a },
    { body: 0xff8fc4, glow: 0xff5fae, fin: 0xffbfd8 },
    { body: 0x9ee8ff, glow: 0x59d8ff, fin: 0xcff8ff },
    { body: 0xfff1a8, glow: 0xffd36c, fin: 0xffefbd }
  ][index % 4]
  const bodyMaterial = new THREE.MeshPhysicalMaterial({
    color: palette.body,
    emissive: palette.glow,
    emissiveIntensity: 0.18,
    roughness: 0.2,
    clearcoat: 1,
    transparent: true,
    opacity: 0.9
  })
  const whiteMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xfff5df,
    emissive: 0xffd18a,
    emissiveIntensity: 0.08,
    roughness: 0.22,
    clearcoat: 1,
    transparent: true,
    opacity: 0.86
  })
  const finMaterial = new THREE.MeshBasicMaterial({
    color: palette.fin,
    transparent: true,
    opacity: 0.48,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  })

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.27, 34, 18), bodyMaterial)
  body.scale.set(1.32, 0.48, 0.62)
  group.add(body)

  const patch = new THREE.Mesh(new THREE.SphereGeometry(0.18, 24, 12), whiteMaterial)
  patch.position.set(0.04, 0.06, 0.13)
  patch.scale.set(1.2, 0.26, 0.54)
  group.add(patch)

  const tail = new THREE.Mesh(createWingGeometry(0.58), finMaterial.clone())
  tail.position.x = -0.43
  tail.rotation.set(0, -Math.PI / 2, Math.PI / 2)
  tail.scale.set(0.8, 0.7, 1)
  group.add(tail)

  const fins: THREE.Mesh[] = []
  ;[-1, 1].forEach((side) => {
    const fin = new THREE.Mesh(createWingGeometry(0.32), finMaterial.clone())
    fin.position.set(0.05, 0.02, side * 0.22)
    fin.rotation.set(0.48, side * 0.52, side * 0.7)
    fin.scale.set(side, 0.54, 1)
    fins.push(fin)
    group.add(fin)
  })

  const eyeMaterial = new THREE.MeshBasicMaterial({ color: 0x07100b, transparent: true, opacity: 0.9 })
  ;[-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.018, 12, 8), eyeMaterial)
    eye.position.set(0.29, 0.08, side * 0.11)
    group.add(eye)
  })

  const wake = new THREE.Mesh(
    new THREE.RingGeometry(0.42, 0.62, 72),
    new THREE.MeshBasicMaterial({
      color: 0xb9fff0,
      transparent: true,
      opacity: 0.12,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  )
  wake.rotation.x = -Math.PI / 2
  wake.position.y = -0.08
  group.add(wake)

  group.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.userData.baseOpacity = (child.material as THREE.Material & { opacity?: number }).opacity ?? 1
    }
  })
  const koiPositions = [
    { x: -3.95, z: 2.2, rotation: -0.4, wanderX: 1.05, wanderZ: 0.62, scrollX: 0.72, scale: 0.82 },
    { x: 2.65, z: 2.65, rotation: -0.18, wanderX: 0.72, wanderZ: 0.46, scrollX: -0.4, scale: 0.56 },
    { x: -2.15, z: 0.88, rotation: 0.36, wanderX: 0.54, wanderZ: 0.38, scrollX: 0.34, scale: 0.48 },
    { x: 4.35, z: 1.64, rotation: -0.72, wanderX: 0.82, wanderZ: 0.54, scrollX: -0.62, scale: 0.66 },
    { x: -0.75, z: 2.72, rotation: 0.12, wanderX: 0.62, wanderZ: 0.42, scrollX: 0.28, scale: 0.5 },
    { x: 1.18, z: 0.82, rotation: -0.58, wanderX: 0.58, wanderZ: 0.34, scrollX: -0.22, scale: 0.44 },
    { x: -4.75, z: 0.85, rotation: 0.52, wanderX: 0.7, wanderZ: 0.46, scrollX: 0.56, scale: 0.56 },
    { x: 5.1, z: 2.82, rotation: -0.24, wanderX: 0.66, wanderZ: 0.5, scrollX: -0.5, scale: 0.52 },
    { x: 0.35, z: -0.28, rotation: 0.72, wanderX: 0.48, wanderZ: 0.36, scrollX: 0.18, scale: 0.42 },
    { x: -2.9, z: -0.72, rotation: 0.28, wanderX: 0.54, wanderZ: 0.36, scrollX: 0.42, scale: 0.46 },
    { x: 3.2, z: -0.38, rotation: -0.5, wanderX: 0.6, wanderZ: 0.38, scrollX: -0.38, scale: 0.48 },
    { x: -5.25, z: 2.95, rotation: 0.16, wanderX: 0.72, wanderZ: 0.44, scrollX: 0.6, scale: 0.5 }
  ]
  const positions = koiPositions[index % koiPositions.length]
  group.userData.base = {
    kind: "koi",
    x: positions.x,
    y: -1.3,
    z: positions.z,
    rotation: positions.rotation,
    wanderX: positions.wanderX,
    wanderZ: positions.wanderZ,
    scrollX: positions.scrollX,
    mouseDrift: 0.12 + (index % 3) * 0.04,
    tailSpeed: 7.6 + (index % 4) * 0.72,
    speed: 0.72 + (index % 4) * 0.08,
    seed: index * 2.31,
    scale: positions.scale
  }
  group.userData.tail = tail
  group.userData.fins = fins
  group.scale.setScalar(positions.scale)
  return group
}

function createFrog(index: number) {
  const group = new THREE.Group()
  const frogMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x72e087,
    emissive: 0x25b76c,
    emissiveIntensity: 0.16,
    roughness: 0.32,
    clearcoat: 0.75,
    transparent: true,
    opacity: 0.9
  })
  const bellyMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xd7ffd2,
    emissive: 0x81e899,
    emissiveIntensity: 0.08,
    roughness: 0.36,
    clearcoat: 0.5,
    transparent: true,
    opacity: 0.78
  })
  const eyeMaterial = new THREE.MeshBasicMaterial({ color: 0x0b160e, transparent: true, opacity: 0.9 })

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.22, 28, 16), frogMaterial)
  body.scale.set(1.12, 0.62, 0.9)
  group.add(body)

  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.14, 20, 12), bellyMaterial)
  belly.position.set(0.02, -0.015, 0.16)
  belly.scale.set(1.1, 0.42, 0.64)
  group.add(belly)

  const eyes: THREE.Mesh[] = []
  const legs: THREE.Mesh[] = []
  ;[-1, 1].forEach((side) => {
    const eyeBulb = new THREE.Mesh(new THREE.SphereGeometry(0.067, 16, 10), frogMaterial.clone())
    eyeBulb.position.set(side * 0.115, 0.14, 0.13)
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 8), eyeMaterial)
    pupil.position.set(side * 0.115, 0.145, 0.184)
    eyes.push(pupil)
    group.add(eyeBulb, pupil)
  })

  ;[-1, 1].forEach((side) => {
    const leg = new THREE.Mesh(new THREE.SphereGeometry(0.11, 18, 10), frogMaterial.clone())
    leg.position.set(side * 0.2, -0.07, -0.03)
    leg.scale.set(1.25, 0.42, 0.56)
    leg.rotation.z = side * 0.34
    legs.push(leg)
    group.add(leg)
  })

  const glow = new THREE.Mesh(
    new THREE.RingGeometry(0.32, 0.44, 64),
    new THREE.MeshBasicMaterial({
      color: 0xaaffbf,
      transparent: true,
      opacity: 0.1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  )
  glow.rotation.x = -Math.PI / 2
  glow.position.y = -0.13
  group.add(glow)

  group.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.userData.baseOpacity = (child.material as THREE.Material & { opacity?: number }).opacity ?? 1
    }
  })
  const frogPositions = [
    { x: -1.65, z: 1.42, rotation: -0.5, scale: 0.86, wanderX: 0.12, wanderZ: 0.1, hop: 0.2 },
    { x: -3.12, z: 2.55, rotation: 0.38, scale: 0.62, wanderX: 0.16, wanderZ: 0.12, hop: 0.34 },
    { x: 2.92, z: 2.1, rotation: -0.9, scale: 0.68, wanderX: 0.14, wanderZ: 0.14, hop: 0.28 },
    { x: -4.25, z: 0.55, rotation: 0.75, scale: 0.58, wanderX: 0.13, wanderZ: 0.11, hop: 0.3 },
    { x: 3.85, z: 0.72, rotation: -0.35, scale: 0.6, wanderX: 0.14, wanderZ: 0.12, hop: 0.24 },
    { x: 0.82, z: 2.82, rotation: 0.14, scale: 0.56, wanderX: 0.12, wanderZ: 0.1, hop: 0.28 },
    { x: -2.45, z: -0.4, rotation: 0.52, scale: 0.5, wanderX: 0.11, wanderZ: 0.1, hop: 0.23 },
    { x: 4.8, z: 2.55, rotation: -0.78, scale: 0.52, wanderX: 0.12, wanderZ: 0.1, hop: 0.26 },
    { x: -0.15, z: 0.55, rotation: 0.05, scale: 0.6, wanderX: 0.1, wanderZ: 0.1, hop: 0.32 },
    { x: 1.95, z: -0.35, rotation: -0.48, scale: 0.54, wanderX: 0.12, wanderZ: 0.1, hop: 0.25 }
  ]
  const positions = frogPositions[index % frogPositions.length]
  group.userData.base = {
    kind: "frog",
    x: positions.x,
    y: -1.03,
    z: positions.z,
    rotation: positions.rotation,
    speed: 0.68 + (index % 3) * 0.08,
    jumpSpeed: 1.24 + (index % 3) * 0.28,
    wanderX: positions.wanderX,
    wanderZ: positions.wanderZ,
    hop: positions.hop,
    seed: index * 1.9 + 0.4,
    scale: positions.scale
  }
  group.userData.eyes = eyes
  group.userData.legs = legs
  group.scale.setScalar(positions.scale)
  return group
}

function createKingfisher(index: number) {
  const group = new THREE.Group()
  const bodyMaterial = new THREE.MeshPhysicalMaterial({
    color: 0x74d7ff,
    emissive: 0x3fbce8,
    emissiveIntensity: 0.2,
    roughness: 0.18,
    clearcoat: 1,
    transparent: true,
    opacity: 0.84
  })
  const chestMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffc066,
    emissive: 0xffa44a,
    emissiveIntensity: 0.16,
    roughness: 0.2,
    clearcoat: 0.8,
    transparent: true,
    opacity: 0.84
  })
  const wingMaterial = new THREE.MeshBasicMaterial({
    color: 0x8eeaff,
    transparent: true,
    opacity: 0.34,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  })

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.18, 28, 16), bodyMaterial)
  body.scale.set(1.25, 0.56, 0.7)
  group.add(body)

  const chest = new THREE.Mesh(new THREE.SphereGeometry(0.12, 18, 10), chestMaterial)
  chest.position.set(0.03, -0.02, 0.12)
  chest.scale.set(1.12, 0.42, 0.5)
  group.add(chest)

  const beak = new THREE.Mesh(
    new THREE.ConeGeometry(0.035, 0.32, 18),
    new THREE.MeshStandardMaterial({ color: 0xffe6a0, roughness: 0.28, transparent: true, opacity: 0.92 })
  )
  beak.rotation.z = -Math.PI / 2
  beak.position.x = 0.3
  group.add(beak)

  const leftWing = new THREE.Mesh(createWingGeometry(0.52), wingMaterial.clone())
  const rightWing = new THREE.Mesh(createWingGeometry(0.52), wingMaterial.clone())
  leftWing.position.set(-0.02, 0.02, -0.05)
  rightWing.position.set(-0.02, 0.02, 0.05)
  leftWing.rotation.set(0.15, -0.48, -0.58)
  rightWing.rotation.set(0.15, 0.48, 0.58)
  rightWing.scale.x = -1
  group.add(leftWing, rightWing)

  const trail = new THREE.Mesh(
    new THREE.PlaneGeometry(0.9, 0.12, 18, 1),
    new THREE.MeshBasicMaterial({
      color: 0xbdfaff,
      transparent: true,
      opacity: 0.1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    })
  )
  trail.position.x = -0.5
  trail.rotation.z = 0.08
  group.add(trail)

  group.traverse((child) => {
    if (child instanceof THREE.Mesh) {
      child.userData.baseOpacity = (child.material as THREE.Material & { opacity?: number }).opacity ?? 1
    }
  })
  const birdPaths = [
    { x: 5.25, y: 3.05, z: -2.2, speed: 0.72, scale: 1.05 },
    { x: -4.95, y: 3.22, z: -1.35, speed: 0.66, scale: 0.82 },
    { x: 2.6, y: 3.55, z: -2.85, speed: 0.78, scale: 0.7 }
  ]
  const path = birdPaths[index % birdPaths.length]
  group.userData.base = {
    kind: "kingfisher",
    x: path.x,
    y: path.y,
    z: path.z,
    speed: path.speed,
    seed: index * 2.7 + 0.6,
    scale: path.scale
  }
  group.userData.leftWing = leftWing
  group.userData.rightWing = rightWing
  group.scale.setScalar(path.scale)
  return group
}
</script>
