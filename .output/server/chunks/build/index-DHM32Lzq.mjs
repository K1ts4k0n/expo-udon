import { defineComponent, ref, computed, mergeProps, unref, withCtx, createTextVNode, toDisplayString, createVNode, shallowRef, getCurrentInstance, provide, cloneVNode, h, createElementBlock, renderSlot, useSSRContext } from 'vue';
import { _ as __nuxt_component_0$1 } from './nuxt-link-C3WeKCFJ.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrRenderClass, ssrRenderSlot } from 'vue/server-renderer';
import { u as useHead, a as useSeoMeta } from './v3-pcOzZpZt.mjs';
import '../nitro/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import 'ipx';
import './server.mjs';
import 'vue-router';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/plugins';
import 'unhead/utils';

defineComponent({
  name: "ServerPlaceholder",
  render() {
    return createElementBlock("div");
  }
});
const clientOnlySymbol = /* @__PURE__ */ Symbol.for("nuxt:client-only");
const __nuxt_component_0 = defineComponent({
  name: "ClientOnly",
  inheritAttrs: false,
  props: ["fallback", "placeholder", "placeholderTag", "fallbackTag"],
  ...false,
  setup(props, { slots, attrs }) {
    const mounted = shallowRef(false);
    const vm = getCurrentInstance();
    if (vm) {
      vm._nuxtClientOnly = true;
    }
    provide(clientOnlySymbol, true);
    return () => {
      var _a;
      if (mounted.value) {
        const vnodes = (_a = slots.default) == null ? void 0 : _a.call(slots);
        if (vnodes && vnodes.length === 1) {
          return [cloneVNode(vnodes[0], attrs)];
        }
        return vnodes;
      }
      const slot = slots.fallback || slots.placeholder;
      if (slot) {
        return h(slot);
      }
      const fallbackStr = props.fallback || props.placeholder || "";
      const fallbackTag = props.fallbackTag || props.placeholderTag || "span";
      return createElementBlock(fallbackTag, attrs, fallbackStr);
    };
  }
});
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "PremiumNav",
  __ssrInlineRender: true,
  props: {
    activeLanguage: {},
    brand: {},
    items: {},
    languages: {}
  },
  emits: ["changeLanguage"],
  setup(__props) {
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(`<header${ssrRenderAttrs(mergeProps({ class: "premium-nav" }, _attrs))}>`);
      _push(ssrRenderComponent(_component_NuxtLink, {
        class: "premium-nav__brand",
        to: "#top",
        "aria-label": "Udon Horti Expo 2026"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="premium-nav__mark"${_scopeId}>\u2726</span><span${_scopeId}><strong${_scopeId}>${ssrInterpolate(__props.brand.title)}</strong><small${_scopeId}>${ssrInterpolate(__props.brand.subtitle)}</small></span>`);
          } else {
            return [
              createVNode("span", { class: "premium-nav__mark" }, "\u2726"),
              createVNode("span", null, [
                createVNode("strong", null, toDisplayString(__props.brand.title), 1),
                createVNode("small", null, toDisplayString(__props.brand.subtitle), 1)
              ])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`<nav class="premium-nav__links" aria-label="Primary"><!--[-->`);
      ssrRenderList(__props.items, (item) => {
        _push(ssrRenderComponent(_component_NuxtLink, {
          key: item.href,
          to: item.href
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`${ssrInterpolate(item.label)}`);
            } else {
              return [
                createTextVNode(toDisplayString(item.label), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></nav><div class="language-switcher" aria-label="Language selector"><!--[-->`);
      ssrRenderList(__props.languages, (language) => {
        _push(`<button type="button" class="${ssrRenderClass({ "is-active": language.code === __props.activeLanguage })}">${ssrInterpolate(language.label)}</button>`);
      });
      _push(`<!--]--></div></header>`);
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/PremiumNav.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "MagneticButton",
  __ssrInlineRender: true,
  props: {
    to: {},
    variant: { default: "solid" }
  },
  setup(__props) {
    const onMove = (event) => {
      const target = event.currentTarget;
      const rect = target.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      target.style.transform = `translate(${x * 0.13}px, ${y * 0.18}px)`;
      target.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      target.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    const onLeave = (event) => {
      const target = event.currentTarget;
      target.style.transform = "translate(0, 0)";
    };
    return (_ctx, _push, _parent, _attrs) => {
      const _component_NuxtLink = __nuxt_component_0$1;
      _push(ssrRenderComponent(_component_NuxtLink, mergeProps({
        to: __props.to,
        class: ["magnetic-button", { "magnetic-button--ghost": __props.variant === "ghost" }],
        onMousemove: onMove,
        onMouseleave: onLeave
      }, _attrs), {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`<span class="magnetic-button__glow"${_scopeId}></span><span class="magnetic-button__label"${_scopeId}>`);
            ssrRenderSlot(_ctx.$slots, "default", {}, null, _push2, _parent2, _scopeId);
            _push2(`</span>`);
          } else {
            return [
              createVNode("span", { class: "magnetic-button__glow" }),
              createVNode("span", { class: "magnetic-button__label" }, [
                renderSlot(_ctx.$slots, "default")
              ])
            ];
          }
        }),
        _: 3
      }, _parent));
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/MagneticButton.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "TiltCard",
  __ssrInlineRender: true,
  setup(__props) {
    const cardRef = ref(null);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<article${ssrRenderAttrs(mergeProps({
        ref_key: "cardRef",
        ref: cardRef,
        class: "tilt-card"
      }, _attrs))}><div class="tilt-card__border"></div>`);
      ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
      _push(`</article>`);
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TiltCard.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    const languages = [
      { code: "th", label: "\u0E44\u0E17\u0E22" },
      { code: "en", label: "EN" },
      { code: "zh", label: "\u4E2D\u6587" }
    ];
    const locale = ref("th");
    ref(null);
    ref(null);
    const lightboxImage = ref(null);
    const currentTime = ref(Date.now());
    const setLanguage = (code) => {
      locale.value = code;
      requestAnimationFrame(() => {
        (void 0).dispatchEvent(new Event("resize"));
      });
    };
    const openLightbox = (image) => {
      lightboxImage.value = image;
      (void 0).documentElement.classList.add("has-lightbox");
    };
    const openZoneImage = (zone) => {
      openLightbox({
        src: zone.image,
        alt: zone.imageAlt,
        title: zone.title,
        caption: page.value.zones.eyebrow
      });
    };
    const pages = {
      th: {
        langCode: "th",
        brand: { title: "UDON HORTI EXPO", subtitle: "1 \u0E1E.\u0E22. 2569 - 14 \u0E21\u0E35.\u0E04. 2570" },
        nav: [
          { href: "#about", label: "\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E01\u0E31\u0E1A" },
          { href: "#zones", label: "\u0E42\u0E0B\u0E19\u0E08\u0E31\u0E14\u0E41\u0E2A\u0E14\u0E07" },
          { href: "#masterplan", label: "\u0E1C\u0E31\u0E07\u0E07\u0E32\u0E19" },
          { href: "#showcase", label: "\u0E19\u0E27\u0E31\u0E15\u0E01\u0E23\u0E23\u0E21\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19" },
          { href: "#timeline", label: "\u0E44\u0E17\u0E21\u0E4C\u0E44\u0E25\u0E19\u0E4C" },
          { href: "#gallery", label: "\u0E41\u0E01\u0E25\u0E40\u0E25\u0E2D\u0E23\u0E35" },
          { href: "#location", label: "\u0E01\u0E32\u0E23\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07" },
          { href: "#news", label: "\u0E02\u0E48\u0E32\u0E27\u0E2A\u0E32\u0E23" },
          { href: "#contact", label: "\u0E15\u0E34\u0E14\u0E15\u0E48\u0E2D" }
        ],
        hero: {
          eyebrow: "Udon Thani International Horticultural Expo 2026",
          title: "\u0E21\u0E2B\u0E01\u0E23\u0E23\u0E21\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E42\u0E25\u0E01 \u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35 2569",
          lede: "\u0E2A\u0E31\u0E21\u0E1C\u0E31\u0E2A\u0E04\u0E27\u0E32\u0E21\u0E07\u0E14\u0E07\u0E32\u0E21\u0E02\u0E2D\u0E07\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E42\u0E25\u0E01\u0E1A\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E0A\u0E38\u0E48\u0E21\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E2D\u0E07\u0E41\u0E14 \u0E1C\u0E48\u0E32\u0E19\u0E2A\u0E27\u0E19\u0E2D\u0E19\u0E32\u0E04\u0E15 \u0E14\u0E2D\u0E01\u0E1A\u0E31\u0E27 \u0E41\u0E2A\u0E07 \u0E19\u0E49\u0E33 \u0E41\u0E25\u0E30\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E23\u0E32\u0E27\u0E04\u0E27\u0E32\u0E21\u0E22\u0E31\u0E48\u0E07\u0E22\u0E37\u0E19\u0E17\u0E35\u0E48\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E1C\u0E39\u0E49\u0E04\u0E19\u0E01\u0E31\u0E1A\u0E18\u0E23\u0E23\u0E21\u0E0A\u0E32\u0E15\u0E34",
          primaryCta: "\u0E40\u0E02\u0E49\u0E32\u0E0A\u0E21\u0E23\u0E32\u0E22\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14\u0E07\u0E32\u0E19",
          secondaryCta: "\u0E2A\u0E33\u0E23\u0E27\u0E08\u0E42\u0E0B\u0E19\u0E08\u0E31\u0E14\u0E41\u0E2A\u0E14\u0E07",
          facts: [
            { label: "\u0E01\u0E33\u0E2B\u0E19\u0E14\u0E08\u0E31\u0E14\u0E07\u0E32\u0E19", value: "1 \u0E1E\u0E24\u0E28\u0E08\u0E34\u0E01\u0E32\u0E22\u0E19 2569 - 14 \u0E21\u0E35\u0E19\u0E32\u0E04\u0E21 2570" },
            { label: "\u0E2A\u0E16\u0E32\u0E19\u0E17\u0E35\u0E48", value: "\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E0A\u0E38\u0E48\u0E21\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E2D\u0E07\u0E41\u0E14 \u0E15\u0E33\u0E1A\u0E25\u0E01\u0E38\u0E14\u0E2A\u0E23\u0E30 \u0E2D\u0E33\u0E40\u0E20\u0E2D\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35" },
            { label: "\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E23\u0E27\u0E21", value: "164.8 \u0E40\u0E2E\u0E01\u0E15\u0E32\u0E23\u0E4C" }
          ]
        },
        countdown: {
          eyebrow: "Countdown to International Horticultural Expo 2026",
          title: "\u0E19\u0E31\u0E1A\u0E16\u0E2D\u0E22\u0E2B\u0E25\u0E31\u0E07\u0E2A\u0E39\u0E48\u0E21\u0E2B\u0E01\u0E23\u0E23\u0E21\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E42\u0E25\u0E01",
          dates: "1 \u0E1E\u0E24\u0E28\u0E08\u0E34\u0E01\u0E32\u0E22\u0E19 2569 - 14 \u0E21\u0E35\u0E19\u0E32\u0E04\u0E21 2570",
          units: { days: "Day", hours: "Hour", minutes: "Minute", seconds: "Second" }
        },
        about: {
          eyebrow: "Experience Nature, Embrace Sustainability",
          title: "\u0E04\u0E27\u0E32\u0E21\u0E2B\u0E25\u0E32\u0E01\u0E2B\u0E25\u0E32\u0E22\u0E41\u0E2B\u0E48\u0E07\u0E2A\u0E23\u0E23\u0E1E\u0E0A\u0E35\u0E27\u0E34\u0E15: \u0E2A\u0E32\u0E22\u0E2A\u0E31\u0E21\u0E1E\u0E31\u0E19\u0E18\u0E4C\u0E41\u0E2B\u0E48\u0E07\u0E1C\u0E39\u0E49\u0E04\u0E19 \u0E2A\u0E32\u0E22\u0E19\u0E49\u0E33 \u0E41\u0E25\u0E30\u0E1E\u0E37\u0E0A\u0E1E\u0E23\u0E23\u0E13",
          text: "\u0E07\u0E32\u0E19\u0E21\u0E2B\u0E01\u0E23\u0E23\u0E21\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E42\u0E25\u0E01\u0E08\u0E31\u0E07\u0E2B\u0E27\u0E31\u0E14\u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35 \u0E1E.\u0E28. 2569 \u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19\u0E27\u0E34\u0E2A\u0E31\u0E22\u0E17\u0E31\u0E28\u0E19\u0E4C\u0E02\u0E2D\u0E07\u0E42\u0E25\u0E01\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E23\u0E48\u0E27\u0E21\u0E01\u0E31\u0E19\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E01\u0E25\u0E21\u0E40\u0E01\u0E25\u0E35\u0E22\u0E27 \u0E41\u0E1A\u0E48\u0E07\u0E1B\u0E31\u0E19\u0E04\u0E27\u0E32\u0E21\u0E2D\u0E38\u0E14\u0E21\u0E2A\u0E21\u0E1A\u0E39\u0E23\u0E13\u0E4C\u0E08\u0E32\u0E01\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E2D\u0E31\u0E19\u0E22\u0E34\u0E48\u0E07\u0E43\u0E2B\u0E0D\u0E48 \u0E1F\u0E37\u0E49\u0E19\u0E2A\u0E32\u0E22\u0E2A\u0E31\u0E21\u0E1E\u0E31\u0E19\u0E18\u0E4C\u0E41\u0E2B\u0E48\u0E07\u0E21\u0E34\u0E15\u0E23\u0E20\u0E32\u0E1E\u0E2A\u0E39\u0E48\u0E2D\u0E19\u0E38\u0E20\u0E39\u0E21\u0E34\u0E20\u0E32\u0E04\u0E25\u0E38\u0E48\u0E21\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E42\u0E02\u0E07 \u0E41\u0E25\u0E30\u0E40\u0E1B\u0E47\u0E19\u0E07\u0E32\u0E19\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E42\u0E25\u0E01\u0E1A\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E0A\u0E38\u0E48\u0E21\u0E19\u0E49\u0E33\u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01\u0E02\u0E2D\u0E07\u0E42\u0E25\u0E01"
        },
        storyPillars: [
          {
            kicker: "People",
            title: "\u0E2A\u0E32\u0E22\u0E2A\u0E31\u0E21\u0E1E\u0E31\u0E19\u0E18\u0E4C\u0E41\u0E2B\u0E48\u0E07\u0E1C\u0E39\u0E49\u0E04\u0E19",
            text: "\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E1C\u0E39\u0E49\u0E40\u0E02\u0E49\u0E32\u0E0A\u0E21\u0E40\u0E02\u0E49\u0E32\u0E01\u0E31\u0E1A\u0E27\u0E31\u0E12\u0E19\u0E18\u0E23\u0E23\u0E21\u0E2D\u0E35\u0E2A\u0E32\u0E19 \u0E04\u0E27\u0E32\u0E21\u0E40\u0E1B\u0E47\u0E19\u0E21\u0E34\u0E15\u0E23\u0E02\u0E2D\u0E07\u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35 \u0E41\u0E25\u0E30\u0E40\u0E04\u0E23\u0E37\u0E2D\u0E02\u0E48\u0E32\u0E22\u0E04\u0E27\u0E32\u0E21\u0E23\u0E48\u0E27\u0E21\u0E21\u0E37\u0E2D\u0E43\u0E19\u0E2D\u0E19\u0E38\u0E20\u0E39\u0E21\u0E34\u0E20\u0E32\u0E04\u0E25\u0E38\u0E48\u0E21\u0E41\u0E21\u0E48\u0E19\u0E49\u0E33\u0E42\u0E02\u0E07"
          },
          {
            kicker: "Water",
            title: "\u0E2A\u0E32\u0E22\u0E19\u0E49\u0E33\u0E41\u0E25\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E0A\u0E38\u0E48\u0E21\u0E19\u0E49\u0E33",
            text: "\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E0A\u0E38\u0E48\u0E21\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E2D\u0E07\u0E41\u0E14\u0E04\u0E37\u0E2D\u0E09\u0E32\u0E01\u0E2B\u0E25\u0E31\u0E01\u0E02\u0E2D\u0E07\u0E07\u0E32\u0E19 \u0E40\u0E25\u0E48\u0E32\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E04\u0E27\u0E32\u0E21\u0E2D\u0E38\u0E14\u0E21\u0E2A\u0E21\u0E1A\u0E39\u0E23\u0E13\u0E4C \u0E23\u0E30\u0E1A\u0E1A\u0E19\u0E34\u0E40\u0E27\u0E28 \u0E41\u0E25\u0E30\u0E01\u0E32\u0E23\u0E43\u0E0A\u0E49\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E23\u0E48\u0E27\u0E21\u0E01\u0E31\u0E1A\u0E19\u0E49\u0E33\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E04\u0E32\u0E23\u0E1E\u0E18\u0E23\u0E23\u0E21\u0E0A\u0E32\u0E15\u0E34"
          },
          {
            kicker: "Plants",
            title: "\u0E1E\u0E37\u0E0A\u0E1E\u0E23\u0E23\u0E13\u0E41\u0E25\u0E30\u0E19\u0E27\u0E31\u0E15\u0E01\u0E23\u0E23\u0E21",
            text: "\u0E19\u0E33\u0E40\u0E2A\u0E19\u0E2D\u0E28\u0E31\u0E01\u0E22\u0E20\u0E32\u0E1E\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E44\u0E17\u0E22 \u0E04\u0E27\u0E32\u0E21\u0E23\u0E39\u0E49\u0E14\u0E49\u0E32\u0E19\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19 \u0E40\u0E17\u0E04\u0E42\u0E19\u0E42\u0E25\u0E22\u0E35\u0E40\u0E01\u0E29\u0E15\u0E23\u0E2A\u0E21\u0E31\u0E22\u0E43\u0E2B\u0E21\u0E48 \u0E41\u0E25\u0E30\u0E41\u0E23\u0E07\u0E1A\u0E31\u0E19\u0E14\u0E32\u0E25\u0E43\u0E08\u0E08\u0E32\u0E01\u0E04\u0E27\u0E32\u0E21\u0E2B\u0E25\u0E32\u0E01\u0E2B\u0E25\u0E32\u0E22\u0E02\u0E2D\u0E07\u0E18\u0E23\u0E23\u0E21\u0E0A\u0E32\u0E15\u0E34"
          }
        ],
        zones: {
          eyebrow: "Exhibition Zones",
          title: "\u0E42\u0E0B\u0E19\u0E2A\u0E33\u0E04\u0E31\u0E0D\u0E20\u0E32\u0E22\u0E43\u0E19\u0E07\u0E32\u0E19",
          openLabel: "\u0E14\u0E39\u0E23\u0E39\u0E1B\u0E40\u0E15\u0E47\u0E21",
          items: [
            {
              number: "01",
              title: "Visitor Center",
              image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point1.webp",
              imageAlt: "\u0E2D\u0E32\u0E04\u0E32\u0E23 Visitor Center \u0E20\u0E32\u0E22\u0E43\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E07\u0E32\u0E19",
              text: "\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E15\u0E49\u0E2D\u0E19\u0E23\u0E31\u0E1A\u0E2B\u0E25\u0E31\u0E01 \u0E43\u0E2B\u0E49\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25 \u0E2D\u0E33\u0E19\u0E27\u0E22\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E30\u0E14\u0E27\u0E01 \u0E41\u0E25\u0E30\u0E40\u0E1B\u0E47\u0E19\u0E08\u0E38\u0E14\u0E40\u0E23\u0E34\u0E48\u0E21\u0E15\u0E49\u0E19\u0E02\u0E2D\u0E07\u0E1B\u0E23\u0E30\u0E2A\u0E1A\u0E01\u0E32\u0E23\u0E13\u0E4C\u0E01\u0E48\u0E2D\u0E19\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E08\u0E31\u0E14\u0E41\u0E2A\u0E14\u0E07"
            },
            {
              number: "02",
              title: "Commemorative Building",
              image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point2.webp",
              imageAlt: "\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E40\u0E09\u0E25\u0E34\u0E21\u0E1E\u0E23\u0E30\u0E40\u0E01\u0E35\u0E22\u0E23\u0E15\u0E34\u0E20\u0E32\u0E22\u0E43\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E07\u0E32\u0E19",
              text: "\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E17\u0E35\u0E48\u0E44\u0E14\u0E49\u0E23\u0E31\u0E1A\u0E41\u0E23\u0E07\u0E1A\u0E31\u0E19\u0E14\u0E32\u0E25\u0E43\u0E08\u0E08\u0E32\u0E01\u0E27\u0E31\u0E14\u0E1B\u0E48\u0E32\u0E20\u0E39\u0E01\u0E49\u0E2D\u0E19 \u0E16\u0E48\u0E32\u0E22\u0E17\u0E2D\u0E14\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E07\u0E1A \u0E07\u0E14\u0E07\u0E32\u0E21 \u0E41\u0E25\u0E30\u0E28\u0E23\u0E31\u0E17\u0E18\u0E32\u0E02\u0E2D\u0E07\u0E0A\u0E32\u0E27\u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35"
            },
            {
              number: "03",
              title: "Exhibition Building",
              image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point3.webp",
              imageAlt: "\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E08\u0E31\u0E14\u0E41\u0E2A\u0E14\u0E07\u0E20\u0E32\u0E22\u0E43\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E07\u0E32\u0E19",
              text: "\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E41\u0E19\u0E27\u0E04\u0E34\u0E14\u0E08\u0E32\u0E01\u0E44\u0E0B \u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E21\u0E37\u0E2D\u0E1B\u0E23\u0E30\u0E21\u0E07\u0E1E\u0E37\u0E49\u0E19\u0E1A\u0E49\u0E32\u0E19 \u0E40\u0E25\u0E48\u0E32\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E20\u0E39\u0E21\u0E34\u0E1B\u0E31\u0E0D\u0E0D\u0E32\u0E41\u0E25\u0E30\u0E04\u0E27\u0E32\u0E21\u0E1C\u0E39\u0E01\u0E1E\u0E31\u0E19\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E1C\u0E39\u0E49\u0E04\u0E19\u0E01\u0E31\u0E1A\u0E2A\u0E32\u0E22\u0E19\u0E49\u0E33"
            },
            {
              number: "04",
              title: "International Garden",
              image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point11.webp",
              imageAlt: "\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E2A\u0E27\u0E19\u0E19\u0E32\u0E19\u0E32\u0E0A\u0E32\u0E15\u0E34\u0E41\u0E25\u0E30\u0E2A\u0E27\u0E19\u0E08\u0E31\u0E14\u0E41\u0E2A\u0E14\u0E07",
              text: "\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E2A\u0E27\u0E19\u0E08\u0E32\u0E01\u0E19\u0E32\u0E19\u0E32\u0E0A\u0E32\u0E15\u0E34\u0E41\u0E25\u0E30\u0E2A\u0E27\u0E19\u0E08\u0E31\u0E14\u0E41\u0E2A\u0E14\u0E07\u0E23\u0E48\u0E27\u0E21\u0E2A\u0E21\u0E31\u0E22 \u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E2A\u0E16\u0E32\u0E1B\u0E31\u0E15\u0E22\u0E01\u0E23\u0E23\u0E21\u0E17\u0E49\u0E2D\u0E07\u0E16\u0E34\u0E48\u0E19\u0E01\u0E31\u0E1A\u0E21\u0E38\u0E21\u0E21\u0E2D\u0E07\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E42\u0E25\u0E01"
            },
            {
              number: "05",
              title: "Waterfront Activity Plaza",
              image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point4.webp",
              imageAlt: "\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E01\u0E34\u0E08\u0E01\u0E23\u0E23\u0E21\u0E23\u0E34\u0E21\u0E19\u0E49\u0E33\u0E20\u0E32\u0E22\u0E43\u0E19\u0E07\u0E32\u0E19",
              text: "\u0E25\u0E32\u0E19\u0E01\u0E34\u0E08\u0E01\u0E23\u0E23\u0E21\u0E23\u0E34\u0E21\u0E19\u0E49\u0E33\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E1E\u0E31\u0E01\u0E1C\u0E48\u0E2D\u0E19 \u0E1E\u0E1A\u0E1B\u0E30 \u0E41\u0E25\u0E30\u0E0A\u0E21\u0E20\u0E39\u0E21\u0E34\u0E17\u0E31\u0E28\u0E19\u0E4C\u0E02\u0E2D\u0E07\u0E2B\u0E19\u0E2D\u0E07\u0E41\u0E14\u0E43\u0E19\u0E1A\u0E23\u0E23\u0E22\u0E32\u0E01\u0E32\u0E28\u0E2A\u0E14\u0E0A\u0E37\u0E48\u0E19"
            },
            {
              number: "06",
              title: "Agricultural Innovation",
              image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point6.webp",
              imageAlt: "\u0E40\u0E23\u0E37\u0E2D\u0E19\u0E01\u0E23\u0E30\u0E08\u0E01\u0E41\u0E25\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E19\u0E27\u0E31\u0E15\u0E01\u0E23\u0E23\u0E21\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19",
              text: "\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E19\u0E27\u0E31\u0E15\u0E01\u0E23\u0E23\u0E21\u0E40\u0E01\u0E29\u0E15\u0E23 indoor farming \u0E1E\u0E37\u0E0A\u0E40\u0E28\u0E23\u0E29\u0E10\u0E01\u0E34\u0E08 \u0E42\u0E14\u0E23\u0E19 \u0E41\u0E25\u0E30\u0E40\u0E17\u0E04\u0E42\u0E19\u0E42\u0E25\u0E22\u0E35\u0E17\u0E35\u0E48\u0E0A\u0E48\u0E27\u0E22\u0E22\u0E01\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E44\u0E17\u0E22"
            }
          ]
        },
        masterPlan: {
          eyebrow: "Official Master Plan",
          title: "\u0E1C\u0E31\u0E07\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E07\u0E32\u0E19\u0E2B\u0E19\u0E2D\u0E07\u0E41\u0E14: \u0E2A\u0E27\u0E19\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E42\u0E25\u0E01\u0E1A\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E0A\u0E38\u0E48\u0E21\u0E19\u0E49\u0E33",
          text: "\u0E41\u0E1C\u0E19\u0E1C\u0E31\u0E07\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E07\u0E32\u0E19\u0E08\u0E32\u0E01\u0E40\u0E27\u0E47\u0E1A\u0E44\u0E0B\u0E15\u0E4C\u0E17\u0E32\u0E07\u0E01\u0E32\u0E23\u0E41\u0E2A\u0E14\u0E07\u0E43\u0E2B\u0E49\u0E40\u0E2B\u0E47\u0E19\u0E27\u0E48\u0E32\u0E07\u0E32\u0E19\u0E44\u0E21\u0E48\u0E44\u0E14\u0E49\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E1E\u0E35\u0E22\u0E07\u0E2A\u0E27\u0E19\u0E08\u0E31\u0E14\u0E41\u0E2A\u0E14\u0E07 \u0E41\u0E15\u0E48\u0E40\u0E1B\u0E47\u0E19\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E23\u0E34\u0E21\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E0A\u0E38\u0E48\u0E21\u0E19\u0E49\u0E33 \u0E21\u0E35\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E19\u0E34\u0E17\u0E23\u0E23\u0E28\u0E01\u0E32\u0E23 \u0E2A\u0E27\u0E19\u0E19\u0E32\u0E19\u0E32\u0E0A\u0E32\u0E15\u0E34 \u0E2A\u0E27\u0E19\u0E01\u0E25\u0E49\u0E27\u0E22\u0E44\u0E21\u0E49 \u0E2A\u0E27\u0E19\u0E44\u0E21\u0E49\u0E14\u0E2D\u0E01\u0E44\u0E21\u0E49\u0E1B\u0E23\u0E30\u0E14\u0E31\u0E1A \u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E1C\u0E35\u0E40\u0E2A\u0E37\u0E49\u0E2D \u0E2D\u0E32\u0E04\u0E32\u0E23\u0E40\u0E23\u0E37\u0E2D\u0E19\u0E01\u0E23\u0E30\u0E08\u0E01 \u0E2B\u0E21\u0E39\u0E48\u0E1A\u0E49\u0E32\u0E19\u0E2D\u0E35\u0E2A\u0E32\u0E19 \u0E41\u0E25\u0E30\u0E2A\u0E30\u0E1E\u0E32\u0E19\u0E02\u0E49\u0E32\u0E21\u0E19\u0E49\u0E33\u0E17\u0E35\u0E48\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E1B\u0E23\u0E30\u0E2A\u0E1A\u0E01\u0E32\u0E23\u0E13\u0E4C\u0E17\u0E31\u0E49\u0E07\u0E2B\u0E21\u0E14\u0E40\u0E02\u0E49\u0E32\u0E14\u0E49\u0E27\u0E22\u0E01\u0E31\u0E19",
          image: "/assets/expo-masterplan.png",
          imageAlt: "\u0E1C\u0E31\u0E07\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E07\u0E32\u0E19\u0E21\u0E2B\u0E01\u0E23\u0E23\u0E21\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E42\u0E25\u0E01 \u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35 2569 \u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E1B\u0E49\u0E32\u0E22\u0E01\u0E33\u0E01\u0E31\u0E1A\u0E42\u0E0B\u0E19\u0E15\u0E48\u0E32\u0E07 \u0E46",
          imageTitle: "\u0E1C\u0E31\u0E07\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E07\u0E32\u0E19\u0E21\u0E2B\u0E01\u0E23\u0E23\u0E21\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E42\u0E25\u0E01 \u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35 2569",
          imageCaption: "\u0E04\u0E25\u0E34\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E0A\u0E21\u0E23\u0E32\u0E22\u0E25\u0E30\u0E40\u0E2D\u0E35\u0E22\u0E14\u0E41\u0E1A\u0E1A\u0E40\u0E15\u0E47\u0E21\u0E08\u0E2D",
          openLabel: "\u0E04\u0E25\u0E34\u0E01\u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E02\u0E22\u0E32\u0E22\u0E20\u0E32\u0E1E",
          sourceLabel: "\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E08\u0E32\u0E01",
          sources: [
            { label: "\u0E40\u0E27\u0E47\u0E1A\u0E44\u0E0B\u0E15\u0E4C\u0E17\u0E32\u0E07\u0E01\u0E32\u0E23", href: "https://udonthaniexpo2026.com/" },
            { label: "Expo Site", href: "https://udonthaniexpo2026.com/exposite" }
          ],
          stats: [
            { value: "164.8", label: "\u0E40\u0E2E\u0E01\u0E15\u0E32\u0E23\u0E4C \u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E08\u0E31\u0E14\u0E07\u0E32\u0E19\u0E23\u0E27\u0E21" },
            { value: "136", label: "\u0E27\u0E31\u0E19\u0E02\u0E2D\u0E07\u0E1B\u0E23\u0E30\u0E2A\u0E1A\u0E01\u0E32\u0E23\u0E13\u0E4C\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E42\u0E25\u0E01" },
            { value: "Wetland", label: "\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E0A\u0E38\u0E48\u0E21\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E2D\u0E07\u0E41\u0E14\u0E40\u0E1B\u0E47\u0E19\u0E09\u0E32\u0E01\u0E2B\u0E25\u0E31\u0E01" }
          ],
          hotspots: [
            {
              kicker: "Arrival",
              title: "Reception & Information Center",
              text: "\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E15\u0E49\u0E2D\u0E19\u0E23\u0E31\u0E1A \u0E28\u0E39\u0E19\u0E22\u0E4C\u0E2D\u0E32\u0E2B\u0E32\u0E23 \u0E41\u0E25\u0E30\u0E28\u0E39\u0E19\u0E22\u0E4C\u0E1B\u0E23\u0E30\u0E0A\u0E32\u0E2A\u0E31\u0E21\u0E1E\u0E31\u0E19\u0E18\u0E4C\u0E16\u0E39\u0E01\u0E27\u0E32\u0E07\u0E44\u0E27\u0E49\u0E14\u0E49\u0E32\u0E19\u0E2B\u0E19\u0E49\u0E32 \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E43\u0E2B\u0E49\u0E1C\u0E39\u0E49\u0E40\u0E02\u0E49\u0E32\u0E0A\u0E21\u0E40\u0E23\u0E34\u0E48\u0E21\u0E15\u0E49\u0E19\u0E01\u0E32\u0E23\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E23\u0E30\u0E1A\u0E1A"
            },
            {
              kicker: "Gardens",
              title: "International Gardens & Corporate Gardens",
              text: "\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E2A\u0E27\u0E19\u0E08\u0E32\u0E01\u0E19\u0E32\u0E19\u0E32\u0E0A\u0E32\u0E15\u0E34\u0E41\u0E25\u0E30\u0E2A\u0E27\u0E19\u0E2D\u0E07\u0E04\u0E4C\u0E01\u0E23\u0E0A\u0E48\u0E27\u0E22\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E21\u0E34\u0E15\u0E34\u0E02\u0E2D\u0E07\u0E07\u0E32\u0E19\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E42\u0E25\u0E01 \u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E01\u0E32\u0E23\u0E2D\u0E2D\u0E01\u0E41\u0E1A\u0E1A\u0E20\u0E39\u0E21\u0E34\u0E17\u0E31\u0E28\u0E19\u0E4C\u0E40\u0E02\u0E49\u0E32\u0E01\u0E31\u0E1A\u0E40\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E40\u0E25\u0E48\u0E32\u0E02\u0E2D\u0E07\u0E41\u0E15\u0E48\u0E25\u0E30\u0E1B\u0E23\u0E30\u0E40\u0E17\u0E28\u0E41\u0E25\u0E30\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E07\u0E32\u0E19"
            },
            {
              kicker: "Botanical",
              title: "Orchid, Cactus, Indoor & Outdoor Plant Buildings",
              text: "\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E08\u0E31\u0E14\u0E41\u0E2A\u0E14\u0E07\u0E01\u0E25\u0E49\u0E27\u0E22\u0E44\u0E21\u0E49 \u0E15\u0E49\u0E19\u0E01\u0E23\u0E30\u0E1A\u0E2D\u0E07\u0E40\u0E1E\u0E0A\u0E23 \u0E44\u0E21\u0E49\u0E43\u0E19\u0E23\u0E48\u0E21 \u0E44\u0E21\u0E49\u0E01\u0E25\u0E32\u0E07\u0E41\u0E08\u0E49\u0E07 \u0E41\u0E25\u0E30\u0E2A\u0E27\u0E19\u0E1C\u0E35\u0E40\u0E2A\u0E37\u0E49\u0E2D \u0E17\u0E33\u0E43\u0E2B\u0E49\u0E1C\u0E39\u0E49\u0E40\u0E02\u0E49\u0E32\u0E0A\u0E21\u0E44\u0E14\u0E49\u0E40\u0E2B\u0E47\u0E19\u0E04\u0E27\u0E32\u0E21\u0E2B\u0E25\u0E32\u0E01\u0E2B\u0E25\u0E32\u0E22\u0E02\u0E2D\u0E07\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E17\u0E31\u0E49\u0E07\u0E43\u0E19\u0E41\u0E25\u0E30\u0E19\u0E2D\u0E01\u0E2D\u0E32\u0E04\u0E32\u0E23"
            },
            {
              kicker: "Culture",
              title: "Isan Village & Wetland Experience",
              text: "\u0E2B\u0E21\u0E39\u0E48\u0E1A\u0E49\u0E32\u0E19\u0E2D\u0E35\u0E2A\u0E32\u0E19 \u0E2A\u0E30\u0E1E\u0E32\u0E19\u0E02\u0E49\u0E32\u0E21\u0E19\u0E49\u0E33 \u0E41\u0E25\u0E30\u0E1B\u0E23\u0E30\u0E2A\u0E1A\u0E01\u0E32\u0E23\u0E13\u0E4C\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E0A\u0E38\u0E48\u0E21\u0E19\u0E49\u0E33\u0E1A\u0E36\u0E07\u0E1A\u0E31\u0E27\u0E0A\u0E48\u0E27\u0E22\u0E40\u0E25\u0E48\u0E32\u0E40\u0E2D\u0E01\u0E25\u0E31\u0E01\u0E29\u0E13\u0E4C\u0E17\u0E49\u0E2D\u0E07\u0E16\u0E34\u0E48\u0E19 \u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E18\u0E23\u0E23\u0E21\u0E0A\u0E32\u0E15\u0E34 \u0E19\u0E49\u0E33 \u0E41\u0E25\u0E30\u0E27\u0E34\u0E16\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E40\u0E02\u0E49\u0E32\u0E14\u0E49\u0E27\u0E22\u0E01\u0E31\u0E19"
            }
          ]
        },
        showcase: {
          eyebrow: "Interactive Botanical Showcase",
          title: "\u0E28\u0E31\u0E01\u0E22\u0E20\u0E32\u0E1E\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E44\u0E17\u0E22\u0E41\u0E25\u0E30\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E0A\u0E38\u0E48\u0E21\u0E19\u0E49\u0E33",
          text: "\u0E09\u0E32\u0E01 3D \u0E01\u0E25\u0E32\u0E07\u0E2B\u0E19\u0E49\u0E32\u0E40\u0E27\u0E47\u0E1A\u0E08\u0E33\u0E25\u0E2D\u0E07\u0E14\u0E2D\u0E01\u0E1A\u0E31\u0E27\u0E25\u0E2D\u0E22\u0E19\u0E49\u0E33 \u0E42\u0E14\u0E21\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19 \u0E41\u0E2A\u0E07 \u0E41\u0E25\u0E30\u0E25\u0E30\u0E2D\u0E2D\u0E07\u0E40\u0E01\u0E2A\u0E23\u0E17\u0E35\u0E48\u0E04\u0E48\u0E2D\u0E22 \u0E46 \u0E40\u0E15\u0E34\u0E1A\u0E42\u0E15\u0E15\u0E32\u0E21\u0E01\u0E32\u0E23\u0E40\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E2B\u0E19\u0E49\u0E32 \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E40\u0E25\u0E48\u0E32\u0E41\u0E19\u0E27\u0E04\u0E34\u0E14 Green Living, Long Life Education, BCG Economy \u0E41\u0E25\u0E30\u0E40\u0E17\u0E04\u0E42\u0E19\u0E42\u0E25\u0E22\u0E35\u0E2A\u0E35\u0E40\u0E02\u0E35\u0E22\u0E27\u0E43\u0E19\u0E41\u0E1A\u0E1A\u0E17\u0E35\u0E48\u0E2A\u0E31\u0E21\u0E1C\u0E31\u0E2A\u0E44\u0E14\u0E49",
          metrics: [
            { value: "BCG", label: "Bio-Circular-Green Economy Model Hub" },
            { value: "Wetland", label: "\u0E07\u0E32\u0E19\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E42\u0E25\u0E01\u0E1A\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E0A\u0E38\u0E48\u0E21\u0E19\u0E49\u0E33\u0E04\u0E23\u0E31\u0E49\u0E07\u0E41\u0E23\u0E01\u0E02\u0E2D\u0E07\u0E42\u0E25\u0E01" },
            { value: "Green Living", label: "\u0E2D\u0E32\u0E04\u0E32\u0E23 \u0E1E\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19 \u0E01\u0E32\u0E23\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07 \u0E41\u0E25\u0E30\u0E27\u0E34\u0E16\u0E35\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E17\u0E35\u0E48\u0E40\u0E1B\u0E47\u0E19\u0E21\u0E34\u0E15\u0E23\u0E15\u0E48\u0E2D\u0E2A\u0E34\u0E48\u0E07\u0E41\u0E27\u0E14\u0E25\u0E49\u0E2D\u0E21" }
          ]
        },
        timeline: {
          eyebrow: "Timeline",
          title: "\u0E40\u0E2A\u0E49\u0E19\u0E17\u0E32\u0E07\u0E2A\u0E39\u0E48\u0E21\u0E2B\u0E01\u0E23\u0E23\u0E21\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E42\u0E25\u0E01",
          items: [
            {
              year: "Vision",
              title: "\u0E42\u0E25\u0E01\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E23\u0E48\u0E27\u0E21\u0E01\u0E31\u0E19\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E01\u0E25\u0E21\u0E40\u0E01\u0E25\u0E35\u0E22\u0E27",
              text: "\u0E41\u0E01\u0E19\u0E04\u0E34\u0E14\u0E02\u0E2D\u0E07\u0E07\u0E32\u0E19\u0E04\u0E37\u0E2D\u0E01\u0E32\u0E23\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E1C\u0E39\u0E49\u0E04\u0E19 \u0E2A\u0E32\u0E22\u0E19\u0E49\u0E33 \u0E41\u0E25\u0E30\u0E1E\u0E37\u0E0A\u0E1E\u0E23\u0E23\u0E13 \u0E2A\u0E39\u0E48\u0E01\u0E32\u0E23\u0E14\u0E33\u0E23\u0E07\u0E0A\u0E35\u0E27\u0E34\u0E15\u0E17\u0E35\u0E48\u0E22\u0E31\u0E48\u0E07\u0E22\u0E37\u0E19"
            },
            {
              year: "Preparation",
              title: "\u0E1E\u0E31\u0E12\u0E19\u0E32\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E2B\u0E19\u0E2D\u0E07\u0E41\u0E14",
              text: "\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E08\u0E31\u0E14\u0E07\u0E32\u0E19\u0E23\u0E27\u0E21 164.8 \u0E40\u0E2E\u0E01\u0E15\u0E32\u0E23\u0E4C \u0E16\u0E39\u0E01\u0E27\u0E32\u0E07\u0E43\u0E2B\u0E49\u0E40\u0E1B\u0E47\u0E19\u0E2A\u0E27\u0E19\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E19\u0E32\u0E19\u0E32\u0E0A\u0E32\u0E15\u0E34\u0E1A\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E0A\u0E38\u0E48\u0E21\u0E19\u0E49\u0E33"
            },
            {
              year: "Opening",
              title: "1 \u0E1E\u0E24\u0E28\u0E08\u0E34\u0E01\u0E32\u0E22\u0E19 2569 - 14 \u0E21\u0E35\u0E19\u0E32\u0E04\u0E21 2570",
              text: "\u0E0A\u0E48\u0E27\u0E07\u0E40\u0E27\u0E25\u0E32\u0E08\u0E31\u0E14\u0E07\u0E32\u0E19\u0E2D\u0E22\u0E48\u0E32\u0E07\u0E40\u0E1B\u0E47\u0E19\u0E17\u0E32\u0E07\u0E01\u0E32\u0E23\u0E02\u0E2D\u0E07 Udon Thani International Horticultural Expo 2026"
            },
            {
              year: "Future",
              title: "\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2A\u0E35\u0E40\u0E02\u0E35\u0E22\u0E27\u0E2B\u0E25\u0E31\u0E07\u0E07\u0E32\u0E19",
              text: "\u0E41\u0E19\u0E27\u0E04\u0E34\u0E14\u0E02\u0E2D\u0E07\u0E42\u0E04\u0E23\u0E07\u0E01\u0E32\u0E23\u0E15\u0E48\u0E2D\u0E22\u0E2D\u0E14\u0E2A\u0E39\u0E48\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E40\u0E23\u0E35\u0E22\u0E19\u0E23\u0E39\u0E49 \u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E1E\u0E31\u0E01\u0E1C\u0E48\u0E2D\u0E19 \u0E41\u0E25\u0E30\u0E41\u0E23\u0E07\u0E1A\u0E31\u0E19\u0E14\u0E32\u0E25\u0E43\u0E08\u0E14\u0E49\u0E32\u0E19\u0E04\u0E27\u0E32\u0E21\u0E22\u0E31\u0E48\u0E07\u0E22\u0E37\u0E19\u0E02\u0E2D\u0E07\u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35"
            }
          ]
        },
        gallery: {
          eyebrow: "Living Gallery",
          title: "\u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35 \u0E40\u0E21\u0E37\u0E2D\u0E07\u0E41\u0E2B\u0E48\u0E07\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E41\u0E25\u0E30\u0E27\u0E31\u0E12\u0E19\u0E18\u0E23\u0E23\u0E21",
          openLabel: "\u0E02\u0E22\u0E32\u0E22\u0E20\u0E32\u0E1E",
          images: [
            {
              src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point1.webp",
              alt: "Visitor Center \u0E20\u0E32\u0E22\u0E43\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E07\u0E32\u0E19",
              caption: "Visitor Center",
              title: "\u0E08\u0E38\u0E14\u0E40\u0E23\u0E34\u0E48\u0E21\u0E15\u0E49\u0E19\u0E02\u0E2D\u0E07\u0E1B\u0E23\u0E30\u0E2A\u0E1A\u0E01\u0E32\u0E23\u0E13\u0E4C",
              text: "\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E15\u0E49\u0E2D\u0E19\u0E23\u0E31\u0E1A\u0E2B\u0E25\u0E31\u0E01\u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A\u0E02\u0E49\u0E2D\u0E21\u0E39\u0E25\u0E41\u0E25\u0E30\u0E01\u0E32\u0E23\u0E2D\u0E33\u0E19\u0E27\u0E22\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E30\u0E14\u0E27\u0E01 \u0E01\u0E48\u0E2D\u0E19\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E2A\u0E27\u0E19\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E42\u0E25\u0E01\u0E1A\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E2B\u0E19\u0E2D\u0E07\u0E41\u0E14"
            },
            {
              src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point2.webp",
              alt: "Commemorative Building \u0E20\u0E32\u0E22\u0E43\u0E19\u0E07\u0E32\u0E19",
              caption: "Commemorative Building",
              title: "\u0E41\u0E23\u0E07\u0E1A\u0E31\u0E19\u0E14\u0E32\u0E25\u0E43\u0E08\u0E08\u0E32\u0E01\u0E27\u0E31\u0E14\u0E1B\u0E48\u0E32\u0E20\u0E39\u0E01\u0E49\u0E2D\u0E19",
              text: "\u0E2A\u0E16\u0E32\u0E1B\u0E31\u0E15\u0E22\u0E01\u0E23\u0E23\u0E21\u0E17\u0E35\u0E48\u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19\u0E04\u0E27\u0E32\u0E21\u0E2A\u0E07\u0E1A \u0E28\u0E23\u0E31\u0E17\u0E18\u0E32 \u0E41\u0E25\u0E30\u0E40\u0E2D\u0E01\u0E25\u0E31\u0E01\u0E29\u0E13\u0E4C\u0E02\u0E2D\u0E07\u0E08\u0E31\u0E07\u0E2B\u0E27\u0E31\u0E14\u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35"
            },
            {
              src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point6.webp",
              alt: "Greenhouse \u0E20\u0E32\u0E22\u0E43\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E07\u0E32\u0E19",
              caption: "Greenhouse",
              title: "\u0E40\u0E23\u0E37\u0E2D\u0E19\u0E01\u0E23\u0E30\u0E08\u0E01\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E23\u0E48\u0E27\u0E21\u0E2A\u0E21\u0E31\u0E22",
              text: "\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E08\u0E31\u0E14\u0E41\u0E2A\u0E14\u0E07\u0E1E\u0E23\u0E23\u0E13\u0E44\u0E21\u0E49\u0E43\u0E19\u0E2D\u0E32\u0E04\u0E32\u0E23\u0E01\u0E23\u0E30\u0E08\u0E01\u0E17\u0E35\u0E48\u0E15\u0E35\u0E04\u0E27\u0E32\u0E21\u0E40\u0E23\u0E37\u0E2D\u0E19\u0E41\u0E1D\u0E14\u0E2D\u0E35\u0E2A\u0E32\u0E19\u0E43\u0E2B\u0E49\u0E23\u0E48\u0E27\u0E21\u0E2A\u0E21\u0E31\u0E22\u0E41\u0E25\u0E30\u0E42\u0E1B\u0E23\u0E48\u0E07\u0E40\u0E1A\u0E32"
            },
            {
              src: "https://udonthaniexpo2026.com/assets/frontend/images/city/city6.webp",
              alt: "\u0E17\u0E30\u0E40\u0E25\u0E1A\u0E31\u0E27\u0E41\u0E14\u0E07 \u0E01\u0E38\u0E21\u0E20\u0E27\u0E32\u0E1B\u0E35",
              caption: "Red Lotus Sea",
              title: "\u0E40\u0E2A\u0E19\u0E48\u0E2B\u0E4C\u0E18\u0E23\u0E23\u0E21\u0E0A\u0E32\u0E15\u0E34\u0E02\u0E2D\u0E07\u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35",
              text: "\u0E17\u0E30\u0E40\u0E25\u0E1A\u0E31\u0E27\u0E41\u0E14\u0E07\u0E04\u0E37\u0E2D\u0E20\u0E32\u0E1E\u0E08\u0E33\u0E2A\u0E33\u0E04\u0E31\u0E0D\u0E02\u0E2D\u0E07\u0E40\u0E21\u0E37\u0E2D\u0E07 \u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19\u0E04\u0E27\u0E32\u0E21\u0E07\u0E32\u0E21\u0E02\u0E2D\u0E07\u0E19\u0E49\u0E33 \u0E14\u0E2D\u0E01\u0E44\u0E21\u0E49 \u0E41\u0E25\u0E30\u0E20\u0E39\u0E21\u0E34\u0E17\u0E31\u0E28\u0E19\u0E4C\u0E2D\u0E35\u0E2A\u0E32\u0E19"
            }
          ]
        },
        location: {
          eyebrow: "Location Experience",
          title: "\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07\u0E2A\u0E39\u0E48\u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35\u0E44\u0E14\u0E49\u0E2B\u0E25\u0E32\u0E22\u0E40\u0E2A\u0E49\u0E19\u0E17\u0E32\u0E07",
          text: "\u0E40\u0E27\u0E47\u0E1A\u0E44\u0E0B\u0E15\u0E4C\u0E17\u0E32\u0E07\u0E01\u0E32\u0E23\u0E41\u0E19\u0E30\u0E19\u0E33\u0E01\u0E32\u0E23\u0E40\u0E14\u0E34\u0E19\u0E17\u0E32\u0E07\u0E08\u0E32\u0E01\u0E01\u0E23\u0E38\u0E07\u0E40\u0E17\u0E1E\u0E2F \u0E2A\u0E39\u0E48\u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35\u0E44\u0E14\u0E49\u0E17\u0E31\u0E49\u0E07\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E1A\u0E34\u0E19 \u0E23\u0E16\u0E22\u0E19\u0E15\u0E4C \u0E41\u0E25\u0E30\u0E23\u0E16\u0E44\u0E1F \u0E01\u0E48\u0E2D\u0E19\u0E40\u0E02\u0E49\u0E32\u0E2A\u0E39\u0E48\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E08\u0E31\u0E14\u0E07\u0E32\u0E19\u0E17\u0E35\u0E48\u0E2B\u0E19\u0E2D\u0E07\u0E41\u0E14 \u0E2D\u0E33\u0E40\u0E20\u0E2D\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35",
          core: "Expo Site",
          lotus: "Red Lotus Sea",
          museum: "Ban Chiang",
          mapLabel: "Official City Map",
          mapTitle: "\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35\u0E41\u0E25\u0E30\u0E08\u0E38\u0E14\u0E2B\u0E21\u0E32\u0E22\u0E2A\u0E33\u0E04\u0E31\u0E0D",
          cityMap: "https://udonthaniexpo2026.com/assets/frontend/images/city/city_map.svg",
          cityMapAlt: "\u0E41\u0E1C\u0E19\u0E17\u0E35\u0E48\u0E40\u0E21\u0E37\u0E2D\u0E07\u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35\u0E08\u0E32\u0E01\u0E40\u0E27\u0E47\u0E1A\u0E44\u0E0B\u0E15\u0E4C\u0E17\u0E32\u0E07\u0E01\u0E32\u0E23",
          expoMap: "https://udonthaniexpo2026.com/assets/frontend/images/expomap.webp",
          expoMapAlt: "\u0E41\u0E1C\u0E19\u0E1C\u0E31\u0E07\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E08\u0E31\u0E14\u0E07\u0E32\u0E19\u0E21\u0E2B\u0E01\u0E23\u0E23\u0E21\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E42\u0E25\u0E01\u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35 2569",
          expoMapLabel: "Expo Site Map",
          expoMapTitle: "\u0E41\u0E1C\u0E19\u0E1C\u0E31\u0E07\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E07\u0E32\u0E19\u0E2B\u0E19\u0E2D\u0E07\u0E41\u0E14",
          routes: ["\u0E40\u0E04\u0E23\u0E37\u0E48\u0E2D\u0E07\u0E1A\u0E34\u0E19 DMK/BKK - UTH : 1 \u0E0A\u0E21.", "\u0E23\u0E16\u0E22\u0E19\u0E15\u0E4C \u0E01\u0E23\u0E38\u0E07\u0E40\u0E17\u0E1E\u0E2F - \u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35 : 7 \u0E0A\u0E21.", "\u0E23\u0E16\u0E44\u0E1F \u0E01\u0E23\u0E38\u0E07\u0E40\u0E17\u0E1E\u0E2F - \u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35 : 9 \u0E0A\u0E21."],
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
              title: "\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E08\u0E31\u0E14\u0E07\u0E32\u0E19\u0E2B\u0E19\u0E2D\u0E07\u0E41\u0E14",
              href: "https://www.google.com/maps/search/?api=1&query=Nong+Dae+Wetland+Kut+Sa+Mueang+Udon+Thani"
            },
            {
              kicker: "Airport",
              title: "\u0E17\u0E48\u0E32\u0E2D\u0E32\u0E01\u0E32\u0E28\u0E22\u0E32\u0E19\u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35",
              href: "https://www.google.com/maps/search/?api=1&query=Udon+Thani+International+Airport"
            },
            {
              kicker: "Railway",
              title: "\u0E2A\u0E16\u0E32\u0E19\u0E35\u0E23\u0E16\u0E44\u0E1F\u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35",
              href: "https://www.google.com/maps/search/?api=1&query=Udon+Thani+Railway+Station"
            },
            {
              kicker: "Culture",
              title: "\u0E1E\u0E34\u0E1E\u0E34\u0E18\u0E20\u0E31\u0E13\u0E11\u0E2A\u0E16\u0E32\u0E19\u0E41\u0E2B\u0E48\u0E07\u0E0A\u0E32\u0E15\u0E34\u0E1A\u0E49\u0E32\u0E19\u0E40\u0E0A\u0E35\u0E22\u0E07",
              href: "https://www.google.com/maps/search/?api=1&query=Ban+Chiang+National+Museum+Udon+Thani"
            },
            {
              kicker: "Nature",
              title: "\u0E17\u0E30\u0E40\u0E25\u0E1A\u0E31\u0E27\u0E41\u0E14\u0E07 \u0E01\u0E38\u0E21\u0E20\u0E27\u0E32\u0E1B\u0E35",
              href: "https://www.google.com/maps/search/?api=1&query=Red+Lotus+Sea+Udon+Thani"
            }
          ]
        },
        news: {
          eyebrow: "Official Updates",
          title: "\u0E02\u0E48\u0E32\u0E27\u0E41\u0E25\u0E30\u0E04\u0E27\u0E32\u0E21\u0E04\u0E37\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E08\u0E32\u0E01\u0E40\u0E27\u0E47\u0E1A\u0E44\u0E0B\u0E15\u0E4C\u0E17\u0E32\u0E07\u0E01\u0E32\u0E23",
          items: [
            {
              tag: "International Garden",
              title: "\u0E44\u0E17\u0E22-\u0E20\u0E39\u0E0F\u0E32\u0E19 \u0E40\u0E14\u0E34\u0E19\u0E2B\u0E19\u0E49\u0E32\u0E04\u0E27\u0E32\u0E21\u0E23\u0E48\u0E27\u0E21\u0E21\u0E37\u0E2D\u0E08\u0E31\u0E14\u0E2A\u0E27\u0E19\u0E19\u0E32\u0E19\u0E32\u0E0A\u0E32\u0E15\u0E34",
              text: "\u0E2B\u0E19\u0E36\u0E48\u0E07\u0E43\u0E19\u0E04\u0E27\u0E32\u0E21\u0E40\u0E04\u0E25\u0E37\u0E48\u0E2D\u0E19\u0E44\u0E2B\u0E27\u0E2A\u0E33\u0E04\u0E31\u0E0D\u0E04\u0E37\u0E2D\u0E01\u0E32\u0E23\u0E1B\u0E23\u0E30\u0E2A\u0E32\u0E19\u0E04\u0E27\u0E32\u0E21\u0E23\u0E48\u0E27\u0E21\u0E21\u0E37\u0E2D\u0E01\u0E31\u0E1A\u0E1B\u0E23\u0E30\u0E40\u0E17\u0E28\u0E15\u0E48\u0E32\u0E07 \u0E46 \u0E40\u0E1E\u0E37\u0E48\u0E2D\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E21\u0E34\u0E15\u0E34\u0E02\u0E2D\u0E07\u0E2A\u0E27\u0E19\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E19\u0E32\u0E19\u0E32\u0E0A\u0E32\u0E15\u0E34"
            },
            {
              tag: "AIPH",
              title: "\u0E19\u0E33\u0E40\u0E2A\u0E19\u0E2D\u0E23\u0E32\u0E22\u0E07\u0E32\u0E19\u0E04\u0E27\u0E32\u0E21\u0E01\u0E49\u0E32\u0E27\u0E2B\u0E19\u0E49\u0E32\u0E15\u0E48\u0E2D AIPH",
              text: "\u0E2A\u0E30\u0E17\u0E49\u0E2D\u0E19\u0E04\u0E27\u0E32\u0E21\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E02\u0E2D\u0E07\u0E42\u0E04\u0E23\u0E07\u0E01\u0E32\u0E23\u0E43\u0E19\u0E10\u0E32\u0E19\u0E30\u0E07\u0E32\u0E19\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E23\u0E30\u0E14\u0E31\u0E1A\u0E19\u0E32\u0E19\u0E32\u0E0A\u0E32\u0E15\u0E34\u0E17\u0E35\u0E48\u0E2D\u0E22\u0E39\u0E48\u0E20\u0E32\u0E22\u0E43\u0E15\u0E49\u0E01\u0E32\u0E23\u0E15\u0E34\u0E14\u0E15\u0E32\u0E21\u0E02\u0E2D\u0E07\u0E2A\u0E21\u0E32\u0E04\u0E21\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E23\u0E30\u0E2B\u0E27\u0E48\u0E32\u0E07\u0E1B\u0E23\u0E30\u0E40\u0E17\u0E28"
            },
            {
              tag: "Progress",
              title: "\u0E04\u0E27\u0E32\u0E21\u0E1E\u0E23\u0E49\u0E2D\u0E21\u0E07\u0E32\u0E19\u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35 2569 \u0E04\u0E37\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E01\u0E27\u0E48\u0E32 77%",
              text: "\u0E02\u0E48\u0E32\u0E27\u0E04\u0E27\u0E32\u0E21\u0E04\u0E37\u0E1A\u0E2B\u0E19\u0E49\u0E32\u0E0A\u0E48\u0E27\u0E22\u0E2A\u0E23\u0E49\u0E32\u0E07\u0E04\u0E27\u0E32\u0E21\u0E40\u0E0A\u0E37\u0E48\u0E2D\u0E21\u0E31\u0E48\u0E19\u0E15\u0E48\u0E2D\u0E1C\u0E39\u0E49\u0E40\u0E02\u0E49\u0E32\u0E0A\u0E21 \u0E1C\u0E39\u0E49\u0E23\u0E48\u0E27\u0E21\u0E08\u0E31\u0E14\u0E41\u0E2A\u0E14\u0E07 \u0E41\u0E25\u0E30\u0E2B\u0E19\u0E48\u0E27\u0E22\u0E07\u0E32\u0E19\u0E17\u0E35\u0E48\u0E40\u0E01\u0E35\u0E48\u0E22\u0E27\u0E02\u0E49\u0E2D\u0E07"
            }
          ]
        },
        footer: {
          eyebrow: "UDON HORTI EXPO 2026",
          title: "\u0E1E\u0E1A\u0E01\u0E31\u0E19\u0E17\u0E35\u0E48\u0E2A\u0E27\u0E19\u0E1E\u0E37\u0E0A\u0E2A\u0E27\u0E19\u0E42\u0E25\u0E01\u0E1A\u0E19\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E0A\u0E38\u0E48\u0E21\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E2D\u0E07\u0E41\u0E14",
          official: "\u0E40\u0E27\u0E47\u0E1A\u0E44\u0E0B\u0E15\u0E4C\u0E17\u0E32\u0E07\u0E01\u0E32\u0E23",
          backToTop: "\u0E01\u0E25\u0E31\u0E1A\u0E02\u0E36\u0E49\u0E19\u0E14\u0E49\u0E32\u0E19\u0E1A\u0E19"
        },
        lightbox: {
          close: "\u0E1B\u0E34\u0E14\u0E20\u0E32\u0E1E"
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
          { href: "#contact", label: "Contact" }
        ],
        hero: {
          eyebrow: "Udon Thani International Horticultural Expo 2026",
          title: "Udon Thani International Horticultural Expo 2026",
          lede: "Step into a luminous wetland garden where lotus, water, botanical domes, and soft moving light tell a story of nature, people, and sustainable living.",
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
        about: {
          eyebrow: "Experience Nature, Embrace Sustainability",
          title: "Diversity of Life: Connecting People, Water and Plants for Sustainable Living",
          text: "Udon Thani International Horticultural Expo 2026 reflects a vision of harmony among people, water, and plant life. Set at Nong Dae Wetland, it brings the richness of the Mekong subregion into a world-class horticultural experience."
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
          text: "The official site plan presents the expo as more than a garden display. It is a wetland botanical city with exhibition buildings, international gardens, orchid and ornamental plant zones, greenhouses, an Isan village, butterfly gardens, activity areas, and water-crossing bridges that connect the whole visitor journey.",
          image: "/assets/expo-masterplan.png",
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
          text: "The real-time 3D scene turns the expo concept into a floating lotus garden with reflective water, a botanical dome, pollen, fireflies, and scroll-linked light that grows as the story unfolds.",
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
          text: "The official website introduces several routes from Bangkok to Udon Thani by plane, car, and train, leading to the Nong Dae event site in Mueang Udon Thani.",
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
          { href: "#about", label: "\u5173\u4E8E" },
          { href: "#zones", label: "\u5C55\u533A" },
          { href: "#masterplan", label: "\u603B\u5E73\u9762\u56FE" },
          { href: "#showcase", label: "\u56ED\u827A\u521B\u65B0" },
          { href: "#timeline", label: "\u65F6\u95F4\u7EBF" },
          { href: "#gallery", label: "\u753B\u5ECA" },
          { href: "#location", label: "\u4EA4\u901A" },
          { href: "#news", label: "\u65B0\u95FB" },
          { href: "#contact", label: "\u8054\u7CFB" }
        ],
        hero: {
          eyebrow: "Udon Thani International Horticultural Expo 2026",
          title: "2026 \u4E4C\u9686\u4ED6\u5C3C\u4E16\u754C\u56ED\u827A\u535A\u89C8\u4F1A",
          lede: "\u8D70\u8FDB\u4E00\u5EA7\u4F1A\u547C\u5438\u7684\u672A\u6765\u6E7F\u5730\u82B1\u56ED\uFF0C\u5728\u83B2\u82B1\u3001\u6C34\u9762\u3001\u56ED\u827A\u7A79\u9876\u4E0E\u67D4\u548C\u5149\u5F71\u4E4B\u95F4\uFF0C\u611F\u53D7\u81EA\u7136\u3001\u4EBA\u4E0E\u53EF\u6301\u7EED\u751F\u6D3B\u7684\u76F8\u8FDE\u3002",
          primaryCta: "\u67E5\u770B\u6D3B\u52A8\u8BE6\u60C5",
          secondaryCta: "\u63A2\u7D22\u5C55\u533A",
          facts: [
            { label: "\u4E3E\u529E\u65E5\u671F", value: "2026\u5E7411\u67081\u65E5 - 2027\u5E743\u670814\u65E5" },
            { label: "\u5730\u70B9", value: "\u4E4C\u9686\u4ED6\u5C3C\u5E9C Mueang \u533A Kut Sa \u5206\u533A Nong Dae \u6E7F\u5730" },
            { label: "\u603B\u9762\u79EF", value: "164.8 \u516C\u9877" }
          ]
        },
        countdown: {
          eyebrow: "Countdown to International Horticultural Expo 2026",
          title: "\u4E16\u754C\u56ED\u827A\u535A\u89C8\u4F1A\u5012\u8BA1\u65F6",
          dates: "2026\u5E7411\u67081\u65E5 - 2027\u5E743\u670814\u65E5",
          units: { days: "Day", hours: "Hour", minutes: "Minute", seconds: "Second" }
        },
        about: {
          eyebrow: "Experience Nature, Embrace Sustainability",
          title: "\u751F\u547D\u7684\u591A\u6837\u6027\uFF1A\u8FDE\u63A5\u4EBA\u3001\u6C34\u4E0E\u690D\u7269\uFF0C\u8D70\u5411\u53EF\u6301\u7EED\u751F\u6D3B",
          text: "2026 \u4E4C\u9686\u4ED6\u5C3C\u4E16\u754C\u56ED\u827A\u535A\u89C8\u4F1A\u5448\u73B0\u4EBA\u4E0E\u81EA\u7136\u548C\u8C10\u5171\u751F\u7684\u613F\u666F\u3002\u5C55\u4F1A\u4EE5 Nong Dae \u6E7F\u5730\u4E3A\u821E\u53F0\uFF0C\u628A\u6E44\u516C\u6CB3\u6B21\u533A\u57DF\u7684\u4E30\u5BCC\u751F\u6001\u3001\u6587\u5316\u4E0E\u56ED\u827A\u521B\u65B0\u5E26\u5165\u56FD\u9645\u7EA7\u4F53\u9A8C\u3002"
        },
        storyPillars: [
          {
            kicker: "People",
            title: "\u4EBA\u4E0E\u4EBA\u7684\u8FDE\u63A5",
            text: "\u5C55\u4F1A\u5C55\u73B0\u4F0A\u68EE\u5730\u533A\u7684\u70ED\u60C5\u3001\u4E4C\u9686\u4ED6\u5C3C\u7684\u6587\u5316\u9B45\u529B\uFF0C\u4EE5\u53CA\u6E44\u516C\u6CB3\u6B21\u533A\u57DF\u7684\u56FD\u9645\u5408\u4F5C\u3002"
          },
          {
            kicker: "Water",
            title: "\u6C34\u4E0E\u6E7F\u5730",
            text: "Nong Dae \u6E7F\u5730\u662F\u5C55\u4F1A\u7684\u6838\u5FC3\u573A\u666F\uFF0C\u8BB2\u8FF0\u751F\u7269\u591A\u6837\u6027\u3001\u4E30\u9976\u751F\u6001\u4E0E\u5C0A\u91CD\u6C34\u73AF\u5883\u7684\u751F\u6D3B\u65B9\u5F0F\u3002"
          },
          {
            kicker: "Plants",
            title: "\u690D\u7269\u4E0E\u521B\u65B0",
            text: "\u5C55\u4F1A\u5C55\u793A\u6CF0\u56FD\u56ED\u827A\u6F5C\u529B\u3001\u73B0\u4EE3\u519C\u4E1A\u3001\u690D\u7269\u77E5\u8BC6\uFF0C\u4EE5\u53CA\u6765\u81EA\u81EA\u7136\u591A\u6837\u6027\u7684\u7075\u611F\u3002"
          }
        ],
        zones: {
          eyebrow: "Exhibition Zones",
          title: "\u535A\u89C8\u4F1A\u91CD\u70B9\u5C55\u533A",
          openLabel: "\u67E5\u770B\u5927\u56FE",
          items: [
            {
              number: "01",
              title: "\u6E38\u5BA2\u4E2D\u5FC3",
              image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point1.webp",
              imageAlt: "\u5C55\u4F1A\u6E38\u5BA2\u4E2D\u5FC3",
              text: "\u63D0\u4F9B\u5BFC\u89C8\u3001\u8D44\u8BAF\u4E0E\u670D\u52A1\uFF0C\u662F\u6E38\u5BA2\u8FDB\u5165\u5C55\u4F1A\u4F53\u9A8C\u4E4B\u524D\u7684\u8FCE\u5BBE\u67A2\u7EBD\u3002"
            },
            {
              number: "02",
              title: "\u7EAA\u5FF5\u5EFA\u7B51",
              image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point2.webp",
              imageAlt: "\u5C55\u4F1A\u7EAA\u5FF5\u5EFA\u7B51",
              text: "\u7075\u611F\u6765\u81EA Wat Pa Phu Kon\uFF0C\u5448\u73B0\u4E4C\u9686\u4ED6\u5C3C\u7684\u5B81\u9759\u3001\u7F8E\u611F\u4E0E\u4FE1\u4EF0\u6C14\u8D28\u3002"
            },
            {
              number: "03",
              title: "\u5C55\u89C8\u5EFA\u7B51",
              image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point3.webp",
              imageAlt: "\u5C55\u4F1A\u5C55\u89C8\u5EFA\u7B51",
              text: "\u8BBE\u8BA1\u7075\u611F\u6765\u81EA\u4F20\u7EDF\u9C7C\u7B3C Sai\uFF0C\u8BB2\u8FF0\u5730\u65B9\u667A\u6167\u4E0E\u6C34\u5CB8\u751F\u6D3B\u7684\u5173\u7CFB\u3002"
            },
            {
              number: "04",
              title: "\u56FD\u9645\u82B1\u56ED",
              image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point11.webp",
              imageAlt: "\u5C55\u4F1A\u56FD\u9645\u82B1\u56ED\u533A\u57DF",
              text: "\u6C47\u96C6\u56FD\u9645\u82B1\u56ED\u4E0E\u5F53\u4EE3\u666F\u89C2\u5C55\u793A\uFF0C\u628A\u5730\u65B9\u5EFA\u7B51\u8BED\u8A00\u4E0E\u4E16\u754C\u56ED\u827A\u89C6\u91CE\u8FDE\u63A5\u8D77\u6765\u3002"
            },
            {
              number: "05",
              title: "\u6EE8\u6C34\u6D3B\u52A8\u5E7F\u573A",
              image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point4.webp",
              imageAlt: "\u5C55\u4F1A\u6EE8\u6C34\u6D3B\u52A8\u533A\u57DF",
              text: "\u9762\u5411\u6C34\u666F\u7684\u6D3B\u52A8\u7A7A\u95F4\uFF0C\u9002\u5408\u4F11\u61A9\u3001\u4EA4\u6D41\uFF0C\u5E76\u6B23\u8D4F Nong Dae \u6E7F\u5730\u666F\u89C2\u3002"
            },
            {
              number: "06",
              title: "\u519C\u4E1A\u521B\u65B0\u533A",
              image: "https://udonthaniexpo2026.com/assets/frontend/images/location/point6.webp",
              imageAlt: "\u6E29\u5BA4\u4E0E\u56ED\u827A\u521B\u65B0\u533A\u57DF",
              text: "\u5C55\u793A\u5BA4\u5185\u79CD\u690D\u3001\u7ECF\u6D4E\u4F5C\u7269\u3001\u65E0\u4EBA\u673A\u4E0E\u63A8\u52A8\u6CF0\u56FD\u56ED\u827A\u53D1\u5C55\u7684\u73B0\u4EE3\u6280\u672F\u3002"
            }
          ]
        },
        masterPlan: {
          eyebrow: "Official Master Plan",
          title: "Nong Dae \u603B\u5E73\u9762\u56FE\uFF1A\u6E7F\u5730\u4E0A\u7684\u4E16\u754C\u56ED\u827A\u82B1\u56ED\u57CE\u5E02",
          text: "\u5B98\u65B9\u7F51\u7AD9\u7684\u5C55\u533A\u5E73\u9762\u56FE\u663E\u793A\uFF0C\u8FD9\u91CC\u4E0D\u53EA\u662F\u82B1\u56ED\u5C55\u793A\uFF0C\u800C\u662F\u4E00\u5EA7\u4EE5\u6E7F\u5730\u4E3A\u6838\u5FC3\u7684\u56ED\u827A\u57CE\u5E02\u3002\u5C55\u533A\u5305\u542B\u5C55\u89C8\u5EFA\u7B51\u3001\u56FD\u9645\u82B1\u56ED\u3001\u5170\u82B1\u4E0E\u89C2\u8D4F\u690D\u7269\u533A\u3001\u6E29\u5BA4\u3001\u4F0A\u68EE\u6751\u3001\u8774\u8776\u82B1\u56ED\u3001\u6D3B\u52A8\u7A7A\u95F4\u4EE5\u53CA\u8FDE\u63A5\u5404\u533A\u57DF\u7684\u6C34\u4E0A\u6865\u6881\u3002",
          image: "/assets/expo-masterplan.png",
          imageAlt: "2026 \u4E4C\u9686\u4ED6\u5C3C\u4E16\u754C\u56ED\u827A\u535A\u89C8\u4F1A\u603B\u5E73\u9762\u56FE\u4E0E\u5C55\u533A\u6807\u6CE8",
          imageTitle: "2026 \u4E4C\u9686\u4ED6\u5C3C\u4E16\u754C\u56ED\u827A\u535A\u89C8\u4F1A\u5C55\u533A\u5E73\u9762\u56FE",
          imageCaption: "\u70B9\u51FB\u67E5\u770B\u5B8C\u6574\u5927\u56FE",
          openLabel: "\u70B9\u51FB\u653E\u5927\u56FE\u7247",
          sourceLabel: "\u8D44\u6599\u6765\u6E90",
          sources: [
            { label: "\u5B98\u65B9\u7F51\u7AD9", href: "https://udonthaniexpo2026.com/" },
            { label: "Expo Site", href: "https://udonthaniexpo2026.com/exposite" }
          ],
          stats: [
            { value: "164.8", label: "\u516C\u9877\u5C55\u4F1A\u603B\u9762\u79EF" },
            { value: "136", label: "\u5929\u4E16\u754C\u56ED\u827A\u4F53\u9A8C" },
            { value: "Wetland", label: "Nong Dae \u6E7F\u5730\u4E3A\u6838\u5FC3\u573A\u666F" }
          ],
          hotspots: [
            {
              kicker: "Arrival",
              title: "\u63A5\u5F85\u4E2D\u5FC3\u4E0E\u8D44\u8BAF\u4E2D\u5FC3",
              text: "\u63A5\u5F85\u5EFA\u7B51\u3001\u9910\u996E\u4E2D\u5FC3\u4E0E\u8D44\u8BAF\u4E2D\u5FC3\u4F4D\u4E8E\u5165\u53E3\u533A\u57DF\uFF0C\u8BA9\u6E38\u5BA2\u80FD\u591F\u6E05\u695A\u3001\u8212\u9002\u5730\u5F00\u59CB\u53C2\u89C2\u8DEF\u7EBF\u3002"
            },
            {
              kicker: "Gardens",
              title: "\u56FD\u9645\u82B1\u56ED\u4E0E\u4F01\u4E1A\u82B1\u56ED",
              text: "\u56FD\u9645\u82B1\u56ED\u4E0E\u4F01\u4E1A\u82B1\u56ED\u4E3A\u5C55\u4F1A\u5E26\u6765\u5168\u7403\u89C6\u91CE\uFF0C\u628A\u666F\u89C2\u8BBE\u8BA1\u4E0E\u4E0D\u540C\u56FD\u5BB6\u3001\u673A\u6784\u7684\u6545\u4E8B\u8FDE\u63A5\u8D77\u6765\u3002"
            },
            {
              kicker: "Botanical",
              title: "\u5170\u82B1\u3001\u4ED9\u4EBA\u638C\u3001\u5BA4\u5185\u4E0E\u6237\u5916\u690D\u7269\u5C55\u9986",
              text: "\u5170\u82B1\u3001\u4ED9\u4EBA\u638C\u3001\u5BA4\u5185\u690D\u7269\u3001\u6237\u5916\u690D\u7269\u4E0E\u8774\u8776\u82B1\u56ED\u5C55\u533A\uFF0C\u5C55\u793A\u5BA4\u5185\u5916\u591A\u6837\u5316\u7684\u56ED\u827A\u9B45\u529B\u3002"
            },
            {
              kicker: "Culture",
              title: "\u4F0A\u68EE\u6751\u4E0E\u6E7F\u5730\u4F53\u9A8C",
              text: "\u4F0A\u68EE\u6751\u3001\u6C34\u4E0A\u6865\u6881\u4E0E Bung-Bua \u6E7F\u5730\u4F53\u9A8C\uFF0C\u5C06\u5730\u65B9\u6587\u5316\u3001\u6C34\u3001\u81EA\u7136\u4E0E\u751F\u6D3B\u65B9\u5F0F\u8FDE\u63A5\u6210\u5B8C\u6574\u65C5\u7A0B\u3002"
            }
          ]
        },
        showcase: {
          eyebrow: "Interactive Botanical Showcase",
          title: "\u6CF0\u56FD\u56ED\u827A\u4E0E\u6E7F\u5730\u6F5C\u529B",
          text: "\u5B9E\u65F6 3D \u573A\u666F\u4EE5\u6F02\u6D6E\u83B2\u82B1\u3001\u53CD\u5C04\u6C34\u9762\u3001\u56ED\u827A\u7A79\u9876\u3001\u82B1\u7C89\u4E0E\u8424\u5149\u7C92\u5B50\uFF0C\u628A\u5C55\u4F1A\u7406\u5FF5\u8F6C\u5316\u4E3A\u4F1A\u968F\u6EDA\u52A8\u9010\u6B65\u751F\u957F\u7684\u6C89\u6D78\u5F0F\u82B1\u56ED\u3002",
          metrics: [
            { value: "BCG", label: "\u751F\u7269\u3001\u5FAA\u73AF\u4E0E\u7EFF\u8272\u7ECF\u6D4E\u6A21\u5F0F\u4E2D\u5FC3" },
            { value: "Wetland", label: "\u4EE5\u6E7F\u5730\u666F\u89C2\u4E3A\u6838\u5FC3\u7684\u4E16\u754C\u7EA7\u56ED\u827A\u535A\u89C8\u4F1A" },
            { value: "Green Living", label: "\u5EFA\u7B51\u3001\u80FD\u6E90\u3001\u4EA4\u901A\u4E0E\u751F\u6D3B\u65B9\u5F0F\u90FD\u4EE5\u81EA\u7136\u4E3A\u672C" }
          ]
        },
        timeline: {
          eyebrow: "Timeline",
          title: "\u901A\u5F80\u4E16\u754C\u56ED\u827A\u535A\u89C8\u4F1A\u7684\u65C5\u7A0B",
          items: [
            {
              year: "Vision",
              title: "\u4EBA\u4E0E\u81EA\u7136\u548C\u8C10\u5171\u751F",
              text: "\u6838\u5FC3\u7406\u5FF5\u662F\u8FDE\u63A5\u4EBA\u3001\u6C34\u4E0E\u690D\u7269\uFF0C\u8D70\u5411\u66F4\u53EF\u6301\u7EED\u7684\u751F\u6D3B\u3002"
            },
            {
              year: "Preparation",
              title: "\u53D1\u5C55 Nong Dae \u6E7F\u5730",
              text: "164.8 \u516C\u9877\u7684\u573A\u5730\u5C06\u88AB\u6253\u9020\u4E3A\u6E7F\u5730\u666F\u89C2\u4E0A\u7684\u56FD\u9645\u56ED\u827A\u82B1\u56ED\u3002"
            },
            {
              year: "Opening",
              title: "2026\u5E7411\u67081\u65E5 - 2027\u5E743\u670814\u65E5",
              text: "2026 \u4E4C\u9686\u4ED6\u5C3C\u4E16\u754C\u56ED\u827A\u535A\u89C8\u4F1A\u7684\u5B98\u65B9\u4E3E\u529E\u671F\u95F4\u3002"
            },
            {
              year: "Future",
              title: "\u66F4\u7EFF\u8272\u7684\u4E4C\u9686\u4ED6\u5C3C",
              text: "\u9879\u76EE\u5E0C\u671B\u4E3A\u57CE\u5E02\u7559\u4E0B\u5B66\u4E60\u7A7A\u95F4\u3001\u4F11\u95F2\u666F\u89C2\u4E0E\u53EF\u6301\u7EED\u53D1\u5C55\u7684\u957F\u671F\u7075\u611F\u3002"
            }
          ]
        },
        gallery: {
          eyebrow: "Living Gallery",
          title: "\u6CF0\u56FD\u4E4C\u9686\u4ED6\u5C3C",
          openLabel: "\u653E\u5927\u56FE\u7247",
          images: [
            {
              src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point1.webp",
              alt: "\u5C55\u4F1A\u6E38\u5BA2\u4E2D\u5FC3",
              caption: "Visitor Center",
              title: "\u65C5\u7A0B\u7684\u8FCE\u5BBE\u8D77\u70B9",
              text: "\u4E3B\u6E38\u5BA2\u4E2D\u5FC3\u63D0\u4F9B\u8D44\u8BAF\u3001\u5BFC\u89C8\u4E0E\u670D\u52A1\uFF0C\u662F\u8FDB\u5165\u4E16\u754C\u56ED\u827A\u82B1\u56ED\u524D\u7684\u7B2C\u4E00\u7AD9\u3002"
            },
            {
              src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point2.webp",
              alt: "\u7EAA\u5FF5\u5EFA\u7B51",
              caption: "Commemorative Building",
              title: "\u7075\u611F\u6765\u81EA Wat Pa Phu Kon",
              text: "\u5B81\u9759\u7684\u5EFA\u7B51\u5730\u6807\uFF0C\u5448\u73B0\u4E4C\u9686\u4ED6\u5C3C\u7684\u7F8E\u611F\u3001\u4FE1\u4EF0\u4E0E\u5730\u65B9\u6587\u5316\u3002"
            },
            {
              src: "https://udonthaniexpo2026.com/assets/frontend/images/location/point6.webp",
              alt: "\u5C55\u4F1A\u6E29\u5BA4\u5EFA\u7B51",
              caption: "Greenhouse",
              title: "\u5F53\u4EE3\u690D\u7269\u6E29\u5BA4",
              text: "\u4EE5\u73B0\u4EE3\u65B9\u5F0F\u91CD\u65B0\u8BE0\u91CA\u4F0A\u68EE\u4F20\u7EDF\u53CC\u5C4B\u610F\u8C61\uFF0C\u6253\u9020\u660E\u4EAE\u901A\u900F\u7684\u690D\u7269\u5C55\u793A\u7A7A\u95F4\u3002"
            },
            {
              src: "https://udonthaniexpo2026.com/assets/frontend/images/city/city6.webp",
              alt: "\u7EA2\u83B2\u6E56",
              caption: "Red Lotus Sea",
              title: "\u4E4C\u9686\u4ED6\u5C3C\u7684\u81EA\u7136\u540D\u7247",
              text: "\u7EA2\u83B2\u6E56\u5C55\u73B0\u6C34\u3001\u83B2\u82B1\u4E0E\u5730\u65B9\u98CE\u666F\u7684\u67D4\u548C\u6C14\u606F\uFF0C\u4E5F\u662F\u57CE\u5E02\u6700\u5177\u4EE3\u8868\u6027\u7684\u666F\u89C2\u4E4B\u4E00\u3002"
            }
          ]
        },
        location: {
          eyebrow: "Location Experience",
          title: "\u8F7B\u677E\u524D\u5F80\u4E4C\u9686\u4ED6\u5C3C",
          text: "\u5B98\u65B9\u7F51\u7AD9\u4ECB\u7ECD\u4E86\u4ECE\u66FC\u8C37\u524D\u5F80\u4E4C\u9686\u4ED6\u5C3C\u7684\u591A\u79CD\u65B9\u5F0F\uFF0C\u5305\u62EC\u98DE\u673A\u3001\u6C7D\u8F66\u4E0E\u706B\u8F66\uFF0C\u62B5\u8FBE\u540E\u53EF\u524D\u5F80 Mueang Udon Thani \u7684 Nong Dae \u5C55\u4F1A\u533A\u57DF\u3002",
          core: "Expo Site",
          lotus: "Red Lotus Sea",
          museum: "Ban Chiang",
          mapLabel: "Official City Map",
          mapTitle: "\u4E4C\u9686\u4ED6\u5C3C\u5730\u56FE\u4E0E\u91CD\u8981\u76EE\u7684\u5730",
          cityMap: "https://udonthaniexpo2026.com/assets/frontend/images/city/city_map.svg",
          cityMapAlt: "\u4E4C\u9686\u4ED6\u5C3C\u5B98\u65B9\u76EE\u7684\u5730\u5730\u56FE",
          expoMap: "https://udonthaniexpo2026.com/assets/frontend/images/expomap.webp",
          expoMapAlt: "2026 \u4E4C\u9686\u4ED6\u5C3C\u4E16\u754C\u56ED\u827A\u535A\u89C8\u4F1A\u5C55\u533A\u5730\u56FE",
          expoMapLabel: "Expo Site Map",
          expoMapTitle: "Nong Dae \u5C55\u533A\u5E73\u9762\u56FE",
          routes: ["DMK/BKK - UTH\uFF1A1\u5C0F\u65F6", "\u66FC\u8C37 - \u4E4C\u9686\u4ED6\u5C3C\uFF1A7\u5C0F\u65F6", "\u66FC\u8C37 - \u4E4C\u9686\u4ED6\u5C3C\uFF1A9\u5C0F\u65F6"],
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
              title: "Nong Dae \u5C55\u4F1A\u573A\u5730",
              href: "https://www.google.com/maps/search/?api=1&query=Nong+Dae+Wetland+Kut+Sa+Mueang+Udon+Thani"
            },
            {
              kicker: "Airport",
              title: "\u4E4C\u9686\u4ED6\u5C3C\u56FD\u9645\u673A\u573A",
              href: "https://www.google.com/maps/search/?api=1&query=Udon+Thani+International+Airport"
            },
            {
              kicker: "Railway",
              title: "\u4E4C\u9686\u4ED6\u5C3C\u706B\u8F66\u7AD9",
              href: "https://www.google.com/maps/search/?api=1&query=Udon+Thani+Railway+Station"
            },
            {
              kicker: "Culture",
              title: "\u73ED\u6E05\u56FD\u5BB6\u535A\u7269\u9986",
              href: "https://www.google.com/maps/search/?api=1&query=Ban+Chiang+National+Museum+Udon+Thani"
            },
            {
              kicker: "Nature",
              title: "\u7EA2\u83B2\u6E56",
              href: "https://www.google.com/maps/search/?api=1&query=Red+Lotus+Sea+Udon+Thani"
            }
          ]
        },
        news: {
          eyebrow: "Official Updates",
          title: "\u6765\u81EA\u5B98\u65B9\u7F51\u7AD9\u7684\u65B0\u95FB\u4E0E\u8FDB\u5C55",
          items: [
            {
              tag: "International Garden",
              title: "\u6CF0\u56FD\u4E0E\u4E0D\u4E39\u63A8\u8FDB\u56FD\u9645\u82B1\u56ED\u5408\u4F5C",
              text: "\u56FD\u9645\u5408\u4F5C\u662F\u628A\u5C55\u4F1A\u6253\u9020\u4E3A\u5168\u7403\u56ED\u827A\u4F53\u9A8C\u7684\u91CD\u8981\u90E8\u5206\u3002"
            },
            {
              tag: "AIPH",
              title: "\u5411 AIPH \u6C47\u62A5\u9879\u76EE\u8FDB\u5C55",
              text: "\u9879\u76EE\u6301\u7EED\u5C55\u793A\u4F5C\u4E3A\u56FD\u9645\u56ED\u827A\u6D3B\u52A8\u7684\u51C6\u5907\u5EA6\uFF0C\u5E76\u63A5\u53D7\u56FD\u9645\u56ED\u827A\u751F\u4EA7\u8005\u534F\u4F1A\u7684\u5173\u6CE8\u3002"
            },
            {
              tag: "Progress",
              title: "\u5C55\u4F1A\u7B79\u5907\u8FDB\u5EA6\u8D85\u8FC7 77%",
              text: "\u8FDB\u5EA6\u6D88\u606F\u6709\u52A9\u4E8E\u589E\u5F3A\u6E38\u5BA2\u3001\u53C2\u5C55\u65B9\u4E0E\u5408\u4F5C\u673A\u6784\u7684\u4FE1\u5FC3\u3002"
            }
          ]
        },
        footer: {
          eyebrow: "UDON HORTI EXPO 2026",
          title: "\u76F8\u7EA6 Nong Dae \u6E7F\u5730\u4E0A\u7684\u4E16\u754C\u56ED\u827A\u82B1\u56ED",
          official: "\u5B98\u65B9\u7F51\u7AD9",
          backToTop: "\u56DE\u5230\u9876\u90E8"
        },
        lightbox: {
          close: "\u5173\u95ED\u56FE\u7247"
        }
      }
    };
    const page = computed(() => pages[locale.value]);
    const expoStartTime = (/* @__PURE__ */ new Date("2026-11-01T00:00:00+07:00")).getTime();
    const countdownUnits = computed(() => {
      const distance = Math.max(0, expoStartTime - currentTime.value);
      const totalSeconds = Math.floor(distance / 1e3);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor(totalSeconds % 86400 / 3600);
      const minutes = Math.floor(totalSeconds % 3600 / 60);
      const seconds = totalSeconds % 60;
      const labels = page.value.countdown.units;
      return [
        { label: labels.days, value: String(days).padStart(2, "0") },
        { label: labels.hours, value: String(hours).padStart(2, "0") },
        { label: labels.minutes, value: String(minutes).padStart(2, "0") },
        { label: labels.seconds, value: String(seconds).padStart(2, "0") }
      ];
    });
    useHead(() => ({
      htmlAttrs: { lang: page.value.langCode }
    }));
    useSeoMeta({
      title: "Udon Thani International Horticultural Expo 2026",
      description: "\u0E2B\u0E19\u0E49\u0E32\u0E40\u0E27\u0E47\u0E1A\u0E1E\u0E23\u0E35\u0E40\u0E21\u0E35\u0E22\u0E21 3 \u0E20\u0E32\u0E29\u0E32 \u0E2A\u0E33\u0E2B\u0E23\u0E31\u0E1A Udon Thani International Horticultural Expo 2026 \u0E08\u0E31\u0E14\u0E02\u0E36\u0E49\u0E19\u0E27\u0E31\u0E19\u0E17\u0E35\u0E48 1 \u0E1E\u0E24\u0E28\u0E08\u0E34\u0E01\u0E32\u0E22\u0E19 2569 \u0E16\u0E36\u0E07 14 \u0E21\u0E35\u0E19\u0E32\u0E04\u0E21 2570 \u0E13 \u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E0A\u0E38\u0E48\u0E21\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E2D\u0E07\u0E41\u0E14 \u0E08\u0E31\u0E07\u0E2B\u0E27\u0E31\u0E14\u0E2D\u0E38\u0E14\u0E23\u0E18\u0E32\u0E19\u0E35",
      ogTitle: "Udon Thani International Horticultural Expo 2026",
      ogDescription: "\u0E2A\u0E31\u0E21\u0E1C\u0E31\u0E2A\u0E2A\u0E27\u0E19\u0E2D\u0E19\u0E32\u0E04\u0E15\u0E23\u0E34\u0E21\u0E1E\u0E37\u0E49\u0E19\u0E17\u0E35\u0E48\u0E0A\u0E38\u0E48\u0E21\u0E19\u0E49\u0E33\u0E2B\u0E19\u0E2D\u0E07\u0E41\u0E14\u0E1C\u0E48\u0E32\u0E19 Three.js, GSAP ScrollTrigger \u0E41\u0E25\u0E30\u0E23\u0E30\u0E1A\u0E1A\u0E2A\u0E25\u0E31\u0E1A\u0E20\u0E32\u0E29\u0E32 \u0E44\u0E17\u0E22 \u0E2D\u0E31\u0E07\u0E01\u0E24\u0E29 \u0E08\u0E35\u0E19",
      ogImage: "/assets/udon-expo-hero.png"
    });
    return (_ctx, _push, _parent, _attrs) => {
      const _component_ClientOnly = __nuxt_component_0;
      const _component_PremiumNav = _sfc_main$3;
      const _component_MagneticButton = _sfc_main$2;
      const _component_TiltCard = _sfc_main$1;
      _push(`<main${ssrRenderAttrs(mergeProps({
        id: "top",
        class: "experience-page",
        lang: unref(page).langCode
      }, _attrs))}><div class="cursor-glow"></div>`);
      _push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
      _push(ssrRenderComponent(_component_PremiumNav, {
        items: unref(page).nav,
        languages,
        "active-language": unref(locale),
        brand: unref(page).brand,
        onChangeLanguage: setLanguage
      }, null, _parent));
      _push(`<section class="hero-experience section-panel" aria-labelledby="hero-title"><div class="hero-experience__copy" data-reveal><p class="eyebrow">${ssrInterpolate(unref(page).hero.eyebrow)}</p><h1 id="hero-title">${ssrInterpolate(unref(page).hero.title)}</h1><p class="hero-lede">${ssrInterpolate(unref(page).hero.lede)}</p><div class="hero-experience__actions">`);
      _push(ssrRenderComponent(_component_MagneticButton, { to: "#about" }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(page).hero.primaryCta)}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(page).hero.primaryCta), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(ssrRenderComponent(_component_MagneticButton, {
        to: "#zones",
        variant: "ghost"
      }, {
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(`${ssrInterpolate(unref(page).hero.secondaryCta)}`);
          } else {
            return [
              createTextVNode(toDisplayString(unref(page).hero.secondaryCta), 1)
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div></div><div class="hero-facts" data-reveal><!--[-->`);
      ssrRenderList(unref(page).hero.facts, (fact) => {
        _push(`<article><span>${ssrInterpolate(fact.label)}</span><strong>${ssrInterpolate(fact.value)}</strong></article>`);
      });
      _push(`<!--]--></div></section><section class="countdown-section section-panel" aria-labelledby="countdown-title" data-reveal><div class="countdown-copy"><p class="eyebrow">${ssrInterpolate(unref(page).countdown.eyebrow)}</p><h2 id="countdown-title">${ssrInterpolate(unref(page).countdown.title)}</h2><p>${ssrInterpolate(unref(page).countdown.dates)}</p></div><div class="countdown-grid" aria-live="polite"><!--[-->`);
      ssrRenderList(unref(countdownUnits), (unit) => {
        _push(`<article><span>${ssrInterpolate(unit.label)}</span><strong>${ssrInterpolate(unit.value)}</strong></article>`);
      });
      _push(`<!--]--></div></section><section id="about" class="chapter section-panel story-grid"><div class="chapter__intro" data-reveal><p class="eyebrow">${ssrInterpolate(unref(page).about.eyebrow)}</p><h2>${ssrInterpolate(unref(page).about.title)}</h2><p>${ssrInterpolate(unref(page).about.text)}</p></div><div class="story-orbit" data-reveal><!--[-->`);
      ssrRenderList(unref(page).storyPillars, (item) => {
        _push(`<article class="glass-panel"><span>${ssrInterpolate(item.kicker)}</span><h3>${ssrInterpolate(item.title)}</h3><p>${ssrInterpolate(item.text)}</p></article>`);
      });
      _push(`<!--]--></div></section><section id="zones" class="chapter section-panel"><div class="chapter__intro chapter__intro--center" data-reveal><p class="eyebrow">${ssrInterpolate(unref(page).zones.eyebrow)}</p><h2>${ssrInterpolate(unref(page).zones.title)}</h2></div><div class="zone-grid"><!--[-->`);
      ssrRenderList(unref(page).zones.items, (zone) => {
        _push(ssrRenderComponent(_component_TiltCard, {
          key: zone.title,
          role: "button",
          tabindex: "0",
          "aria-label": `${unref(page).zones.openLabel}: ${zone.title}`,
          "data-reveal": "",
          onClick: ($event) => openZoneImage(zone),
          onKeydown: [($event) => openZoneImage(zone), ($event) => openZoneImage(zone)]
        }, {
          default: withCtx((_, _push2, _parent2, _scopeId) => {
            if (_push2) {
              _push2(`<figure class="zone-card__media"${_scopeId}><img${ssrRenderAttr("src", zone.image)}${ssrRenderAttr("alt", zone.imageAlt)} loading="lazy"${_scopeId}><span class="image-expand-hint"${_scopeId}>${ssrInterpolate(unref(page).zones.openLabel)}</span></figure><p class="zone-card__number"${_scopeId}>${ssrInterpolate(zone.number)}</p><h3${_scopeId}>${ssrInterpolate(zone.title)}</h3><p${_scopeId}>${ssrInterpolate(zone.text)}</p>`);
            } else {
              return [
                createVNode("figure", { class: "zone-card__media" }, [
                  createVNode("img", {
                    src: zone.image,
                    alt: zone.imageAlt,
                    loading: "lazy"
                  }, null, 8, ["src", "alt"]),
                  createVNode("span", { class: "image-expand-hint" }, toDisplayString(unref(page).zones.openLabel), 1)
                ]),
                createVNode("p", { class: "zone-card__number" }, toDisplayString(zone.number), 1),
                createVNode("h3", null, toDisplayString(zone.title), 1),
                createVNode("p", null, toDisplayString(zone.text), 1)
              ];
            }
          }),
          _: 2
        }, _parent));
      });
      _push(`<!--]--></div></section><section id="masterplan" class="chapter section-panel masterplan-section"><div class="chapter__intro" data-reveal><p class="eyebrow">${ssrInterpolate(unref(page).masterPlan.eyebrow)}</p><h2>${ssrInterpolate(unref(page).masterPlan.title)}</h2><p>${ssrInterpolate(unref(page).masterPlan.text)}</p></div><div class="masterplan-layout"><button class="masterplan-visual" type="button"${ssrRenderAttr("aria-label", unref(page).masterPlan.openLabel)} data-reveal><img${ssrRenderAttr("src", unref(page).masterPlan.image)}${ssrRenderAttr("alt", unref(page).masterPlan.imageAlt)} loading="lazy"><span class="image-expand-hint">${ssrInterpolate(unref(page).masterPlan.openLabel)}</span></button><div class="masterplan-content"><div class="masterplan-stats" data-reveal><!--[-->`);
      ssrRenderList(unref(page).masterPlan.stats, (stat) => {
        _push(`<article><strong>${ssrInterpolate(stat.value)}</strong><span>${ssrInterpolate(stat.label)}</span></article>`);
      });
      _push(`<!--]--></div><div class="masterplan-hotspots"><!--[-->`);
      ssrRenderList(unref(page).masterPlan.hotspots, (spot) => {
        _push(`<article class="glass-panel" data-reveal><span>${ssrInterpolate(spot.kicker)}</span><h3>${ssrInterpolate(spot.title)}</h3><p>${ssrInterpolate(spot.text)}</p></article>`);
      });
      _push(`<!--]--></div><div class="source-strip" data-reveal><span>${ssrInterpolate(unref(page).masterPlan.sourceLabel)}</span><!--[-->`);
      ssrRenderList(unref(page).masterPlan.sources, (source) => {
        _push(`<a${ssrRenderAttr("href", source.href)} target="_blank" rel="noreferrer">${ssrInterpolate(source.label)}</a>`);
      });
      _push(`<!--]--></div></div></div></section><section id="showcase" class="botanical-showcase section-panel"><div class="showcase-copy" data-reveal><p class="eyebrow">${ssrInterpolate(unref(page).showcase.eyebrow)}</p><h2>${ssrInterpolate(unref(page).showcase.title)}</h2><p>${ssrInterpolate(unref(page).showcase.text)}</p></div><div class="showcase-metrics" data-reveal><!--[-->`);
      ssrRenderList(unref(page).showcase.metrics, (metric) => {
        _push(`<article><strong>${ssrInterpolate(metric.value)}</strong><span>${ssrInterpolate(metric.label)}</span></article>`);
      });
      _push(`<!--]--></div></section><section id="timeline" class="chapter section-panel timeline-section"><div class="chapter__intro" data-reveal><p class="eyebrow">${ssrInterpolate(unref(page).timeline.eyebrow)}</p><h2>${ssrInterpolate(unref(page).timeline.title)}</h2></div><div class="timeline"><div class="timeline__line"></div><!--[-->`);
      ssrRenderList(unref(page).timeline.items, (item) => {
        _push(`<article class="timeline__item" data-reveal><span>${ssrInterpolate(item.year)}</span><h3>${ssrInterpolate(item.title)}</h3><p>${ssrInterpolate(item.text)}</p></article>`);
      });
      _push(`<!--]--></div></section><section id="gallery" class="chapter section-panel gallery-section"><div class="chapter__intro chapter__intro--center" data-reveal><p class="eyebrow">${ssrInterpolate(unref(page).gallery.eyebrow)}</p><h2>${ssrInterpolate(unref(page).gallery.title)}</h2></div><div class="living-gallery"><!--[-->`);
      ssrRenderList(unref(page).gallery.images, (image) => {
        _push(`<figure class="gallery-card is-clickable-media" tabindex="0" role="button"${ssrRenderAttr("aria-label", `${unref(page).gallery.openLabel}: ${image.title}`)} data-reveal><img${ssrRenderAttr("src", image.src)}${ssrRenderAttr("alt", image.alt)} loading="lazy"><span class="image-expand-hint">${ssrInterpolate(unref(page).gallery.openLabel)}</span><figcaption><span>${ssrInterpolate(image.caption)}</span><h3>${ssrInterpolate(image.title)}</h3><p>${ssrInterpolate(image.text)}</p></figcaption></figure>`);
      });
      _push(`<!--]--></div></section><section id="location" class="chapter section-panel location-section"><div class="location-panel" data-reveal><p class="eyebrow">${ssrInterpolate(unref(page).location.eyebrow)}</p><h2>${ssrInterpolate(unref(page).location.title)}</h2><p>${ssrInterpolate(unref(page).location.text)}</p><div class="route-list"><!--[-->`);
      ssrRenderList(unref(page).location.routes, (route) => {
        _push(`<span>${ssrInterpolate(route)}</span>`);
      });
      _push(`<!--]--></div><div class="map-link-grid" data-reveal><!--[-->`);
      ssrRenderList(unref(page).location.mapLinks, (place) => {
        _push(`<a${ssrRenderAttr("href", place.href)} target="_blank" rel="noreferrer"><span>${ssrInterpolate(place.kicker)}</span><strong>${ssrInterpolate(place.title)}</strong></a>`);
      });
      _push(`<!--]--></div></div><div class="travel-map-panel" data-reveal><div class="travel-map-panel__header"><span>${ssrInterpolate(unref(page).location.mapLabel)}</span><strong>${ssrInterpolate(unref(page).location.mapTitle)}</strong></div><div class="travel-map-panel__map"><img${ssrRenderAttr("src", unref(page).location.cityMap)}${ssrRenderAttr("alt", unref(page).location.cityMapAlt)} loading="lazy"><!--[-->`);
      ssrRenderList(unref(page).location.mapPins, (pin) => {
        _push(`<a class="${ssrRenderClass(["travel-pin", pin.className])}"${ssrRenderAttr("href", pin.href)} target="_blank" rel="noreferrer">${ssrInterpolate(pin.label)}</a>`);
      });
      _push(`<!--]--></div><button class="expo-map-card is-clickable-media" type="button"${ssrRenderAttr("aria-label", `${unref(page).gallery.openLabel}: ${unref(page).location.expoMapTitle}`)}><img${ssrRenderAttr("src", unref(page).location.expoMap)}${ssrRenderAttr("alt", unref(page).location.expoMapAlt)} loading="lazy"><div><span>${ssrInterpolate(unref(page).location.expoMapLabel)}</span><strong>${ssrInterpolate(unref(page).location.expoMapTitle)}</strong></div><span class="image-expand-hint">${ssrInterpolate(unref(page).gallery.openLabel)}</span></button></div></section><section id="news" class="chapter section-panel news-section"><div class="chapter__intro" data-reveal><p class="eyebrow">${ssrInterpolate(unref(page).news.eyebrow)}</p><h2>${ssrInterpolate(unref(page).news.title)}</h2></div><div class="news-grid"><!--[-->`);
      ssrRenderList(unref(page).news.items, (news) => {
        _push(`<article class="glass-panel" data-reveal><span>${ssrInterpolate(news.tag)}</span><h3>${ssrInterpolate(news.title)}</h3><p>${ssrInterpolate(news.text)}</p></article>`);
      });
      _push(`<!--]--></div></section><footer id="contact" class="premium-footer"><div><p class="eyebrow">${ssrInterpolate(unref(page).footer.eyebrow)}</p><h2>${ssrInterpolate(unref(page).footer.title)}</h2></div><div class="premium-footer__links"><a href="https://udonthaniexpo2026.com/" target="_blank" rel="noreferrer">${ssrInterpolate(unref(page).footer.official)}</a><a href="mailto:interhort@doa.go.th">interhort@doa.go.th</a><a href="#top">${ssrInterpolate(unref(page).footer.backToTop)}</a></div></footer><a class="back-to-top-button" href="#top"${ssrRenderAttr("aria-label", unref(page).footer.backToTop)}><span>\u2191</span><strong>${ssrInterpolate(unref(page).footer.backToTop)}</strong></a>`);
      if (unref(lightboxImage)) {
        _push(`<div class="image-lightbox" role="dialog" aria-modal="true"><button class="image-lightbox__close" type="button"${ssrRenderAttr("aria-label", unref(page).lightbox.close)}>\xD7</button><figure class="image-lightbox__frame"><img${ssrRenderAttr("src", unref(lightboxImage).src)}${ssrRenderAttr("alt", unref(lightboxImage).alt)}><figcaption><span>${ssrInterpolate(unref(lightboxImage).caption)}</span><strong>${ssrInterpolate(unref(lightboxImage).title)}</strong></figcaption></figure></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</main>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-DHM32Lzq.mjs.map
