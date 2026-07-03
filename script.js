import * as THREE from "https://unpkg.com/three@0.165.0/build/three.module.js";

const translations = {
  th: {
    "nav.home": "หน้าแรก",
    "nav.about": "เกี่ยวกับโครงการ",
    "nav.activities": "กิจกรรม",
    "nav.zones": "โซนจัดแสดง",
    "nav.map": "แผนที่",
    "nav.news": "ข่าวสาร",
    "nav.contact": "ติดต่อเรา",
    "hero.kicker": "Udon Thani International Horticultural Expo 2026",
    "hero.title": "มหกรรมพืชสวนโลก อุดรธานี 2569",
    "hero.copy": "สัมผัสความงดงามของพืชสวนระดับโลก ใจกลางบรรยากาศธรรมชาติของพื้นที่ชุ่มน้ำหนองแด",
    "hero.primary": "เข้าชมรายละเอียดงาน",
    "hero.secondary": "สำรวจกิจกรรม",
    "facts.dateLabel": "วันที่จัดงาน",
    "facts.date": "1 พ.ย. 2569 - 14 มี.ค. 2570",
    "facts.locationLabel": "สถานที่",
    "facts.location": "พื้นที่ชุ่มน้ำหนองแด อุดรธานี",
    "facts.durationLabel": "ระยะเวลา",
    "facts.duration": "134 วันแห่งสวนโลก",
    "countdown.label": "นับถอยหลังสู่มหกรรมพืชสวนโลก",
    "countdown.title": "จากพื้นที่ชุ่มน้ำอีสาน สู่เวทีพืชสวนระดับนานาชาติ",
    "countdown.days": "วัน",
    "countdown.hours": "ชั่วโมง",
    "countdown.minutes": "นาที",
    "countdown.seconds": "วินาที",
    "about.eyebrow": "About the Project",
    "about.title": "งานพืชสวนที่เล่าเรื่องชีวิต น้ำ และความยั่งยืน",
    "about.copy": "โครงการมหกรรมพืชสวนโลก อุดรธานี 2569 ชวนผู้เข้าชมมองเห็นพลังของธรรมชาติผ่านสวน ดอกไม้ พืชท้องถิ่น และนวัตกรรมสีเขียวที่เชื่อมโยงผู้คนเข้ากับพื้นที่ชุ่มน้ำอย่างงดงาม",
    "pillars.people.title": "ผู้คน",
    "pillars.people.copy": "ต้อนรับผู้มาเยือนด้วยวัฒนธรรมอีสาน รอยยิ้มของชุมชน และประสบการณ์ที่อบอุ่นแบบเจ้าบ้าน",
    "pillars.water.title": "สายน้ำ",
    "pillars.water.copy": "พื้นที่ชุ่มน้ำหนองแดเป็นหัวใจของงาน ถ่ายทอดเรื่องน้ำ การฟื้นฟู และการอยู่ร่วมกับระบบนิเวศ",
    "pillars.plants.title": "พืชพรรณ",
    "pillars.plants.copy": "ชมสวนบัว ไม้ดอกเมืองร้อน กล้วยไม้ ไม้ประดับ และแนวคิดเกษตรเมืองที่สวยงามและใช้ได้จริง",
    "activities.eyebrow": "Activities",
    "activities.title": "กิจกรรมที่ทำให้งานมีชีวิตชีวาตลอด 134 วัน",
    "activities.garden.title": "เส้นทางสวนโลก",
    "activities.garden.copy": "เดินชมสวนจากนานาชาติและสวนไทยร่วมสมัย พร้อมจุดถ่ายภาพที่ออกแบบให้เข้ากับธรรมชาติ",
    "activities.culture.title": "เวทีวัฒนธรรมอุดรธานี",
    "activities.culture.copy": "การแสดง ดนตรี อาหาร และงานหัตถกรรมที่สะท้อนเสน่ห์ของอีสานในบรรยากาศงานนานาชาติ",
    "activities.future.title": "นิทรรศการเมืองสีเขียว",
    "activities.future.copy": "เรียนรู้เกษตรอัจฉริยะ พลังงานสะอาด และเทคโนโลยีที่ช่วยให้เมืองเติบโตไปพร้อมธรรมชาติ",
    "activities.photo.title": "จุดชมวิวและถ่ายภาพ",
    "activities.photo.copy": "แลนด์มาร์กสวนบัว ทางเดินริมน้ำ และมุมพักผ่อนที่เหมาะสำหรับครอบครัวและนักท่องเที่ยว",
    "zones.eyebrow": "Exhibition Zones",
    "zones.title": "โซนจัดแสดงที่ออกแบบให้เดินง่ายและน่าค้นหา",
    "zones.lotus.title": "สวนบัวและพรรณไม้น้ำ",
    "zones.lotus.copy": "พื้นที่เล่าเรื่องความงามของหนองแดผ่านบัว พืชน้ำ และระบบนิเวศชุ่มน้ำ",
    "zones.tropical.title": "สวนไม้ดอกเมืองร้อน",
    "zones.tropical.copy": "กล้วยไม้ ไม้ประดับ และสีสันของดอกไม้เมืองร้อนในบรรยากาศสดชื่น",
    "zones.international.title": "สวนจากนานาชาติ",
    "zones.international.copy": "มุมมองพืชสวนจากหลายประเทศ เชื่อมวัฒนธรรมผ่านงานออกแบบภูมิทัศน์",
    "zones.market.title": "ตลาดสีเขียวชุมชน",
    "zones.market.copy": "ผลิตภัณฑ์ท้องถิ่น อาหารสร้างสรรค์ และไอเดียเศรษฐกิจสีเขียวจากชุมชน",
    "map.eyebrow": "Location & Map",
    "map.title": "พื้นที่ชุ่มน้ำหนองแด จังหวัดอุดรธานี",
    "map.copy": "พื้นที่จัดงานตั้งอยู่ที่ตำบลกุดสระ อำเภอเมืองอุดรธานี เป็นพื้นที่ธรรมชาติที่เหมาะกับการนำเสนอความสัมพันธ์ระหว่างน้ำ พืช และเมืองอย่างชัดเจน",
    "map.hectares": "เฮกตาร์พื้นที่จัดงาน",
    "map.pillars": "แกนหลักของธีม",
    "map.year": "ปีแห่งการเปิดงาน",
    "map.open": "เปิดแผนที่หนองแด",
    "visit.eyebrow": "Visitor Flow",
    "visit.title": "ตัวอย่างเส้นทางเดินชมแบบครึ่งวัน",
    "visit.step1.title": "เริ่มที่สวนหลัก",
    "visit.step1.copy": "ชมภาพรวมงาน ถ่ายภาพกับแลนด์มาร์ก และทำความเข้าใจแนวคิดสวน น้ำ และชีวิตเมืองสีเขียว",
    "visit.step2.title": "เดินเลียบพื้นที่ชุ่มน้ำ",
    "visit.step2.copy": "สัมผัสสวนบัว พรรณไม้น้ำ และเส้นทางธรรมชาติที่จัดวางให้เดินสบาย",
    "visit.step3.title": "ปิดท้ายด้วยตลาดสีเขียว",
    "visit.step3.copy": "เลือกชิมอาหาร ชมผลิตภัณฑ์ชุมชน และเก็บแรงบันดาลใจเรื่องความยั่งยืนกลับบ้าน",
    "news.eyebrow": "News & Updates",
    "news.title": "ข่าวประชาสัมพันธ์",
    "news.badge1": "ประกาศ",
    "news.item1.title": "เตรียมพบกับมหกรรมพืชสวนระดับนานาชาติที่อุดรธานี",
    "news.item1.copy": "ติดตามข้อมูลการเดินทาง โซนจัดแสดง และกิจกรรมเด่นได้ที่ช่องทางประชาสัมพันธ์ของโครงการ",
    "news.badge2": "กิจกรรม",
    "news.item2.title": "เปิดพื้นที่ให้ชุมชนร่วมเล่าเรื่องเมืองสีเขียว",
    "news.item2.copy": "ภายในงานมีพื้นที่สำหรับสินค้า อาหาร และงานสร้างสรรค์ที่สะท้อนตัวตนของอุดรธานี",
    "news.badge3": "ผู้เข้าชม",
    "news.item3.title": "แนะนำการวางแผนเที่ยวล่วงหน้า",
    "news.item3.copy": "เลือกช่วงเวลาเดินชม เตรียมเส้นทาง และเผื่อเวลาสำหรับโซนสวนริมน้ำซึ่งเป็นไฮไลต์สำคัญ",
    "cta.eyebrow": "Udon Thani 2026",
    "cta.title": "งานใหญ่ระดับประเทศ ที่ชวนทุกคนกลับมาใกล้ธรรมชาติอีกครั้ง",
    "cta.official": "ไปยังเว็บทางการ",
    "footer.note": "เว็บไซต์ตัวอย่างสำหรับประชาสัมพันธ์โครงการมหกรรมพืชสวนโลก อุดรธานี 2569",
    "footer.top": "กลับขึ้นด้านบน"
  },
  en: {
    "nav.home": "Home",
    "nav.about": "About",
    "nav.activities": "Activities",
    "nav.zones": "Zones",
    "nav.map": "Map",
    "nav.news": "News",
    "nav.contact": "Contact",
    "hero.kicker": "Udon Thani International Horticultural Expo 2026",
    "hero.title": "Udon Thani International Horticultural Expo 2026",
    "hero.copy": "Experience world-class horticultural beauty in the natural setting of Nong Dae Wetland.",
    "hero.primary": "View Event Details",
    "hero.secondary": "Explore Activities",
    "facts.dateLabel": "Event dates",
    "facts.date": "1 Nov 2026 - 14 Mar 2027",
    "facts.locationLabel": "Location",
    "facts.location": "Nong Dae Wetland, Udon Thani",
    "facts.durationLabel": "Duration",
    "facts.duration": "134 days of world gardens",
    "countdown.label": "Countdown to the international horticultural expo",
    "countdown.title": "From an Isan wetland to an international horticultural stage",
    "countdown.days": "Days",
    "countdown.hours": "Hours",
    "countdown.minutes": "Minutes",
    "countdown.seconds": "Seconds",
    "about.eyebrow": "About the Project",
    "about.title": "A horticultural celebration of life, water and sustainability",
    "about.copy": "Udon Thani International Horticultural Expo 2026 invites visitors to see nature's energy through gardens, flowers, local plants and green innovation woven beautifully into the wetland landscape.",
    "pillars.people.title": "People",
    "pillars.people.copy": "Welcoming visitors with Isan culture, local hospitality and warm experiences from the host community.",
    "pillars.water.title": "Water",
    "pillars.water.copy": "Nong Dae Wetland is the heart of the expo, telling stories of water, restoration and coexistence with ecosystems.",
    "pillars.plants.title": "Plants",
    "pillars.plants.copy": "Lotus gardens, tropical flowers, orchids, ornamentals and practical green-city ideas come together.",
    "activities.eyebrow": "Activities",
    "activities.title": "Activities that keep the expo alive across 134 days",
    "activities.garden.title": "World Garden Route",
    "activities.garden.copy": "Explore international gardens and contemporary Thai landscapes with photo points designed around nature.",
    "activities.culture.title": "Udon Thani Cultural Stage",
    "activities.culture.copy": "Performances, music, food and crafts bring Isan charm into an international festival atmosphere.",
    "activities.future.title": "Green City Exhibition",
    "activities.future.copy": "Discover smart agriculture, clean energy and technology that helps cities grow with nature.",
    "activities.photo.title": "Scenic Photo Points",
    "activities.photo.copy": "Lotus landmarks, waterfront walks and relaxed corners for families and travelers.",
    "zones.eyebrow": "Exhibition Zones",
    "zones.title": "Clear, inviting zones made for easy exploration",
    "zones.lotus.title": "Lotus & Aquatic Plants",
    "zones.lotus.copy": "A zone that shares Nong Dae's beauty through lotus, water plants and wetland ecology.",
    "zones.tropical.title": "Tropical Flower Garden",
    "zones.tropical.copy": "Orchids, ornamentals and colorful tropical flowers in a refreshing garden setting.",
    "zones.international.title": "International Gardens",
    "zones.international.copy": "Horticultural perspectives from many countries connected through landscape design.",
    "zones.market.title": "Community Green Market",
    "zones.market.copy": "Local products, creative food and green economy ideas from the community.",
    "map.eyebrow": "Location & Map",
    "map.title": "Nong Dae Wetland, Udon Thani",
    "map.copy": "The expo site is located in Kut Sa Subdistrict, Mueang Udon Thani. Its natural landscape clearly presents the relationship between water, plants and the city.",
    "map.hectares": "hectares of expo site",
    "map.pillars": "core theme pillars",
    "map.year": "opening year",
    "map.open": "Open Nong Dae Map",
    "visit.eyebrow": "Visitor Flow",
    "visit.title": "A sample half-day walking route",
    "visit.step1.title": "Start at the main garden",
    "visit.step1.copy": "See the expo overview, take photos at the landmark and understand the idea of gardens, water and green urban life.",
    "visit.step2.title": "Walk along the wetland",
    "visit.step2.copy": "Enjoy lotus gardens, aquatic plants and comfortable nature paths.",
    "visit.step3.title": "Finish at the green market",
    "visit.step3.copy": "Taste local food, explore community products and bring home sustainability inspiration.",
    "news.eyebrow": "News & Updates",
    "news.title": "Public Relations News",
    "news.badge1": "Notice",
    "news.item1.title": "Get ready for an international horticultural expo in Udon Thani",
    "news.item1.copy": "Follow travel information, exhibition zones and featured activities through official project channels.",
    "news.badge2": "Activity",
    "news.item2.title": "Community space for green-city storytelling",
    "news.item2.copy": "The expo includes areas for local products, food and creative work that reflect Udon Thani's identity.",
    "news.badge3": "Visitors",
    "news.item3.title": "Plan your visit in advance",
    "news.item3.copy": "Choose your visiting time, plan your route and allow time for the waterfront garden zones.",
    "cta.eyebrow": "Udon Thani 2026",
    "cta.title": "A national-scale event that brings everyone closer to nature",
    "cta.official": "Visit Official Site",
    "footer.note": "Sample public relations website for Udon Thani International Horticultural Expo 2026",
    "footer.top": "Back to top"
  },
  zh: {
    "nav.home": "首页",
    "nav.about": "项目介绍",
    "nav.activities": "活动",
    "nav.zones": "展区",
    "nav.map": "地图",
    "nav.news": "新闻",
    "nav.contact": "联系",
    "hero.kicker": "2026年乌隆他尼国际园艺博览会",
    "hero.title": "2026年乌隆他尼国际园艺博览会",
    "hero.copy": "在 Nong Dae 湿地的自然氛围中，感受世界级园艺之美。",
    "hero.primary": "查看活动详情",
    "hero.secondary": "探索活动",
    "facts.dateLabel": "举办日期",
    "facts.date": "2026年11月1日 - 2027年3月14日",
    "facts.locationLabel": "地点",
    "facts.location": "乌隆他尼 Nong Dae 湿地",
    "facts.durationLabel": "展期",
    "facts.duration": "134天世界花园盛会",
    "countdown.label": "国际园艺博览会倒计时",
    "countdown.title": "从伊森湿地走向国际园艺舞台",
    "countdown.days": "天",
    "countdown.hours": "小时",
    "countdown.minutes": "分钟",
    "countdown.seconds": "秒",
    "about.eyebrow": "项目介绍",
    "about.title": "一场关于生命、水与可持续发展的园艺盛会",
    "about.copy": "2026年乌隆他尼国际园艺博览会通过花园、花卉、本土植物与绿色创新，展现自然力量与湿地景观的美丽连接。",
    "pillars.people.title": "人",
    "pillars.people.copy": "以伊森文化、当地社区的热情与温暖体验迎接来自各地的游客。",
    "pillars.water.title": "水",
    "pillars.water.copy": "Nong Dae 湿地是展会核心，讲述水、生态修复与共生的故事。",
    "pillars.plants.title": "植物",
    "pillars.plants.copy": "莲花园、热带花卉、兰花、观赏植物与绿色城市理念在这里相遇。",
    "activities.eyebrow": "活动",
    "activities.title": "贯穿134天的精彩活动",
    "activities.garden.title": "世界花园路线",
    "activities.garden.copy": "参观国际花园与当代泰式景观，在自然中留下美好照片。",
    "activities.culture.title": "乌隆他尼文化舞台",
    "activities.culture.copy": "表演、音乐、美食与手工艺，让伊森魅力融入国际节庆氛围。",
    "activities.future.title": "绿色城市展览",
    "activities.future.copy": "了解智慧农业、清洁能源与城市自然共生的科技。",
    "activities.photo.title": "景观拍照点",
    "activities.photo.copy": "莲花地标、滨水步道与适合家庭游客休息的空间。",
    "zones.eyebrow": "展区",
    "zones.title": "清晰、舒适、值得探索的展区规划",
    "zones.lotus.title": "莲花与水生植物区",
    "zones.lotus.copy": "通过莲花、水生植物与湿地生态展现 Nong Dae 的美。",
    "zones.tropical.title": "热带花园",
    "zones.tropical.copy": "兰花、观赏植物与热带花卉营造清新的花园体验。",
    "zones.international.title": "国际花园",
    "zones.international.copy": "来自多国的园艺视角，通过景观设计连接不同文化。",
    "zones.market.title": "社区绿色市集",
    "zones.market.copy": "本地产品、创意美食与社区绿色经济理念。",
    "map.eyebrow": "地点与地图",
    "map.title": "乌隆他尼 Nong Dae 湿地",
    "map.copy": "展会位于乌隆他尼府 Mueang 区 Kut Sa，其自然景观清楚呈现水、植物与城市之间的关系。",
    "map.hectares": "公顷展区",
    "map.pillars": "核心主题轴",
    "map.year": "开幕年份",
    "map.open": "打开 Nong Dae 地图",
    "visit.eyebrow": "参观路线",
    "visit.title": "半日步行路线示例",
    "visit.step1.title": "从主花园开始",
    "visit.step1.copy": "了解展会整体规划，在地标拍照，并认识花园、水与绿色城市生活的理念。",
    "visit.step2.title": "沿湿地漫步",
    "visit.step2.copy": "欣赏莲花园、水生植物与舒适的自然步道。",
    "visit.step3.title": "最后到绿色市集",
    "visit.step3.copy": "品尝当地美食，参观社区产品，并带走可持续发展的灵感。",
    "news.eyebrow": "新闻动态",
    "news.title": "新闻发布",
    "news.badge1": "公告",
    "news.item1.title": "乌隆他尼即将迎来国际园艺盛会",
    "news.item1.copy": "请通过官方渠道关注交通、展区与重点活动资讯。",
    "news.badge2": "活动",
    "news.item2.title": "社区共同讲述绿色城市故事",
    "news.item2.copy": "展会设置本地产品、美食与创意作品空间，展现乌隆他尼特色。",
    "news.badge3": "游客",
    "news.item3.title": "建议提前规划参观行程",
    "news.item3.copy": "选择参观时间，安排路线，并为滨水花园展区预留时间。",
    "cta.eyebrow": "乌隆他尼 2026",
    "cta.title": "一场让人重新亲近自然的国家级盛会",
    "cta.official": "访问官方网站",
    "footer.note": "2026年乌隆他尼国际园艺博览会宣传网站示例",
    "footer.top": "返回顶部"
  }
};

const pageTitles = {
  th: "มหกรรมพืชสวนโลก อุดรธานี 2569",
  en: "Udon Thani International Horticultural Expo 2026",
  zh: "2026年乌隆他尼国际园艺博览会"
};

const html = document.documentElement;
const body = document.body;
const langButtons = document.querySelectorAll(".lang-btn");
const textNodes = document.querySelectorAll("[data-i18n]");

function setLanguage(lang) {
  const dictionary = translations[lang] || translations.th;
  html.lang = lang === "zh" ? "zh-Hans" : lang;
  body.dataset.lang = lang;
  document.title = pageTitles[lang];
  textNodes.forEach((node) => {
    const key = node.dataset.i18n;
    if (dictionary[key]) node.textContent = dictionary[key];
  });
  langButtons.forEach((button) => {
    const isActive = button.dataset.lang === lang;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  localStorage.setItem("expo-language", lang);
}

langButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

setLanguage(localStorage.getItem("expo-language") || "th");

if (window.lucide) {
  window.lucide.createIcons();
}

const targetDate = new Date("2026-11-01T00:00:00+07:00");
const timeParts = {
  days: document.querySelector('[data-time="days"]'),
  hours: document.querySelector('[data-time="hours"]'),
  minutes: document.querySelector('[data-time="minutes"]'),
  seconds: document.querySelector('[data-time="seconds"]')
};

function updateCountdown() {
  const distance = Math.max(0, targetDate.getTime() - Date.now());
  const seconds = Math.floor(distance / 1000);
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  timeParts.days.textContent = String(days).padStart(3, "0");
  timeParts.hours.textContent = String(hours).padStart(2, "0");
  timeParts.minutes.textContent = String(minutes).padStart(2, "0");
  timeParts.seconds.textContent = String(remainingSeconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  },
  { threshold: 0.16 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const canvas = document.querySelector("#garden-canvas");
const scene = new THREE.Scene();
scene.fog = new THREE.FogExp2(0x0a3d36, 0.042);

const renderer = new THREE.WebGLRenderer({
  canvas,
  alpha: true,
  antialias: true,
  powerPreference: "high-performance"
});
renderer.setClearColor(0x000000, 0);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
camera.position.set(0.25, 1.55, 8.2);

const garden = new THREE.Group();
scene.add(garden);

scene.add(new THREE.HemisphereLight(0xd8fff4, 0x063d32, 2.8));

const sun = new THREE.DirectionalLight(0xffe7b2, 3.4);
sun.position.set(-4.5, 7, 5);
scene.add(sun);

const glow = new THREE.PointLight(0xffc86f, 2.4, 18);
glow.position.set(2.8, 2.5, 2.8);
scene.add(glow);

const water = new THREE.Mesh(
  new THREE.CircleGeometry(4.8, 96),
  new THREE.MeshPhysicalMaterial({
    color: 0x0ca5bc,
    roughness: 0.22,
    metalness: 0,
    transparent: true,
    opacity: 0.32,
    transmission: 0.25,
    clearcoat: 1
  })
);
water.rotation.x = -Math.PI / 2;
water.position.y = -0.85;
garden.add(water);

const rippleMaterial = new THREE.MeshBasicMaterial({
  color: 0xbffcff,
  transparent: true,
  opacity: 0.42,
  side: THREE.DoubleSide
});

const ripples = [];
for (let i = 0; i < 5; i += 1) {
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.8 + i * 0.55, 0.83 + i * 0.55, 96), rippleMaterial);
  ring.rotation.x = -Math.PI / 2;
  ring.position.set(0, -0.83 + i * 0.003, 0);
  ripples.push(ring);
  garden.add(ring);
}

const leafMaterial = new THREE.MeshStandardMaterial({ color: 0x2db874, roughness: 0.68, metalness: 0.02 });
const lotusLeafGeometry = new THREE.CircleGeometry(0.34, 34);
[
  [-2.6, -0.78, -0.2],
  [-1.7, -0.77, 0.85],
  [1.55, -0.77, 0.65],
  [2.35, -0.78, -0.45],
  [0.65, -0.78, -1.35],
  [-0.75, -0.78, -1.2]
].forEach(([x, y, z], index) => {
  const leaf = new THREE.Mesh(lotusLeafGeometry, leafMaterial);
  leaf.rotation.x = -Math.PI / 2;
  leaf.rotation.z = index * 0.7;
  leaf.scale.set(1 + (index % 2) * 0.35, 0.78, 1);
  leaf.position.set(x, y, z);
  garden.add(leaf);
});

const lotus = new THREE.Group();
lotus.position.set(0.25, -0.24, 0.05);
garden.add(lotus);

const petalMaterial = new THREE.MeshPhysicalMaterial({
  color: 0xff86b6,
  roughness: 0.42,
  clearcoat: 0.8,
  emissive: 0x4d1024,
  emissiveIntensity: 0.08
});
const innerPetalMaterial = new THREE.MeshPhysicalMaterial({
  color: 0xffd2e2,
  roughness: 0.38,
  clearcoat: 1,
  emissive: 0x6f233f,
  emissiveIntensity: 0.08
});
const petalGeometry = new THREE.SphereGeometry(0.48, 32, 16);

function addPetal(radius, angle, material, scale, lift) {
  const petal = new THREE.Mesh(petalGeometry, material);
  petal.position.set(Math.cos(angle) * radius, lift, Math.sin(angle) * radius);
  petal.scale.set(scale[0], scale[1], scale[2]);
  petal.rotation.set(0.48, -angle, 0.18);
  lotus.add(petal);
}

for (let i = 0; i < 10; i += 1) addPetal(0.52, (i / 10) * Math.PI * 2, petalMaterial, [0.72, 0.16, 1.2], 0.05);
for (let i = 0; i < 7; i += 1) addPetal(0.26, (i / 7) * Math.PI * 2 + 0.22, innerPetalMaterial, [0.46, 0.14, 0.9], 0.22);

const center = new THREE.Mesh(
  new THREE.SphereGeometry(0.2, 24, 16),
  new THREE.MeshStandardMaterial({ color: 0xffd86c, roughness: 0.35, emissive: 0x6d3d00, emissiveIntensity: 0.14 })
);
center.position.y = 0.28;
lotus.add(center);

const dome = new THREE.Group();
dome.position.set(1.9, 0.05, -1.15);
garden.add(dome);

const domeMaterial = new THREE.MeshBasicMaterial({ color: 0xf8ffe9, transparent: true, opacity: 0.64 });
for (let i = 0; i < 5; i += 1) {
  const arc = new THREE.Mesh(new THREE.TorusGeometry(0.9 + i * 0.05, 0.008, 8, 90, Math.PI), domeMaterial);
  arc.rotation.set(Math.PI / 2, 0, (i - 2) * 0.34);
  arc.position.y = 0.03 + i * 0.01;
  dome.add(arc);
}
for (let i = 0; i < 6; i += 1) {
  const rib = new THREE.Mesh(new THREE.TorusGeometry(0.88, 0.006, 8, 90, Math.PI), domeMaterial);
  rib.rotation.set(Math.PI / 2, (i / 6) * Math.PI, 0);
  dome.add(rib);
}

function makeButterfly(color = 0xffca64) {
  const group = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, 0.18, 6, 12), new THREE.MeshStandardMaterial({ color: 0x3b2a18, roughness: 0.45 }));
  body.rotation.x = Math.PI / 2;
  group.add(body);
  const wingMaterial = new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.35,
    metalness: 0.02,
    transparent: true,
    opacity: 0.78,
    side: THREE.DoubleSide,
    clearcoat: 0.6
  });
  const wingGeometry = new THREE.CircleGeometry(0.18, 24, 0, Math.PI);
  const leftWing = new THREE.Mesh(wingGeometry, wingMaterial);
  const rightWing = new THREE.Mesh(wingGeometry, wingMaterial.clone());
  leftWing.position.x = -0.09;
  rightWing.position.x = 0.09;
  leftWing.rotation.set(0.15, 0.55, -0.8);
  rightWing.rotation.set(0.15, -0.55, 0.8);
  rightWing.scale.x = -1;
  group.add(leftWing, rightWing);
  group.userData = { leftWing, rightWing, speed: 1 + Math.random() * 0.8, offset: Math.random() * 10 };
  return group;
}

const butterflies = [
  makeButterfly(0xffd166),
  makeButterfly(0xff99c8),
  makeButterfly(0x9be7ff)
];
butterflies[0].position.set(-3.1, 1.1, 0.5);
butterflies[1].position.set(2.8, 1.55, -0.8);
butterflies[2].position.set(0.4, 2.15, -1.6);
butterflies.forEach((item) => garden.add(item));

const mascot = new THREE.Group();
mascot.position.set(2.95, -0.55, 0.85);
mascot.scale.setScalar(0.62);
garden.add(mascot);

const mascotBody = new THREE.Mesh(
  new THREE.SphereGeometry(0.34, 32, 20),
  new THREE.MeshPhysicalMaterial({ color: 0x8bd66b, roughness: 0.42, clearcoat: 0.35 })
);
mascotBody.scale.set(0.82, 1.08, 0.74);
mascot.add(mascotBody);

const mascotHead = new THREE.Mesh(
  new THREE.SphereGeometry(0.27, 32, 18),
  new THREE.MeshPhysicalMaterial({ color: 0xcdf3a7, roughness: 0.42, clearcoat: 0.35 })
);
mascotHead.position.y = 0.52;
mascot.add(mascotHead);

const mascotLeaf = new THREE.Mesh(
  new THREE.SphereGeometry(0.22, 24, 12),
  new THREE.MeshStandardMaterial({ color: 0x21a86f, roughness: 0.55 })
);
mascotLeaf.scale.set(0.42, 0.12, 0.95);
mascotLeaf.rotation.set(0.65, 0, -0.8);
mascotLeaf.position.set(0.12, 0.84, 0.02);
mascot.add(mascotLeaf);

const eyeMaterial = new THREE.MeshBasicMaterial({ color: 0x12332c });
[-0.09, 0.09].forEach((x) => {
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 8), eyeMaterial);
  eye.position.set(x, 0.57, 0.255);
  mascot.add(eye);
});

const smile = new THREE.Mesh(
  new THREE.TorusGeometry(0.075, 0.006, 8, 24, Math.PI),
  new THREE.MeshBasicMaterial({ color: 0x12332c })
);
smile.position.set(0, 0.49, 0.262);
smile.rotation.set(0, 0, Math.PI);
mascot.add(smile);

const particleGeometry = new THREE.BufferGeometry();
const particleCount = 150;
const particlePositions = new Float32Array(particleCount * 3);
for (let i = 0; i < particleCount; i += 1) {
  particlePositions[i * 3] = (Math.random() - 0.5) * 8;
  particlePositions[i * 3 + 1] = Math.random() * 4.8 - 0.8;
  particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 5.4;
}
particleGeometry.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));

const particles = new THREE.Points(
  particleGeometry,
  new THREE.PointsMaterial({
    color: 0xffe9a6,
    size: 0.045,
    transparent: true,
    opacity: 0.86,
    depthWrite: false
  })
);
scene.add(particles);

const clock = new THREE.Clock();
let scrollProgress = 0;

function resizeScene() {
  const width = canvas.clientWidth || window.innerWidth;
  const height = canvas.clientHeight || window.innerHeight;
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setSize(width, height, false);
}

function updateScrollProgress() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  scrollProgress = window.scrollY / maxScroll;
}

window.addEventListener("resize", resizeScene);
window.addEventListener("scroll", updateScrollProgress, { passive: true });
resizeScene();
updateScrollProgress();

function animateScene() {
  const elapsed = clock.getElapsedTime();
  water.rotation.z = elapsed * 0.045;
  ripples.forEach((ring, index) => {
    ring.rotation.z = elapsed * (0.04 + index * 0.01);
    ring.material.opacity = 0.22 + Math.sin(elapsed + index) * 0.08;
  });
  lotus.rotation.y = Math.sin(elapsed * 0.75) * 0.18 + scrollProgress * 1.8;
  lotus.position.y = -0.24 + Math.sin(elapsed * 1.2) * 0.04;
  dome.rotation.y = elapsed * 0.16 + scrollProgress * 2.2;
  mascot.rotation.y = Math.sin(elapsed * 0.9) * 0.16 - 0.25;
  mascot.position.y = -0.3 + Math.sin(elapsed * 1.35) * 0.045;
  butterflies.forEach((item, index) => {
    const data = item.userData;
    const t = elapsed * data.speed + data.offset;
    item.position.x += Math.sin(t * 0.8 + index) * 0.002;
    item.position.y += Math.cos(t * 1.1) * 0.0025;
    item.rotation.y = Math.sin(t * 0.6) * 0.45 + scrollProgress * 0.5;
    data.leftWing.rotation.y = 0.55 + Math.sin(t * 9) * 0.42;
    data.rightWing.rotation.y = -0.55 - Math.sin(t * 9) * 0.42;
  });
  particles.rotation.y = elapsed * 0.035;
  particles.position.y = Math.sin(elapsed * 0.5) * 0.08;
  garden.rotation.y = -0.38 + scrollProgress * 1.15;
  garden.rotation.x = -0.08 + scrollProgress * 0.16;
  camera.position.z = 8.2 - scrollProgress * 1.1;
  camera.position.x = 0.25 + scrollProgress * 0.5;
  camera.lookAt(0, 0.05, 0);
  renderer.render(scene, camera);
  requestAnimationFrame(animateScene);
}

animateScene();
