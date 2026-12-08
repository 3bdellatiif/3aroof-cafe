export type Lang = "ar" | "en";

export const phone = "+20 11 41055317";

export const span = (day: number) => [14, 27];

export const content = {
  ar: {
    title: "عروف | مقهى للسهرات الطويلة في أسوان",
    name: "عروف",
    other: "English",
    nav: [
      ["menu", "القائمة"],
      ["vibe", "الأجواء"],
      ["visit", "الزيارة"],
    ],
    open: "مفتوح الآن",
    closed: "مغلق الآن",
    h1: "مقهى للسهرات الطويلة في أسوان",
    sub: "شاي بالنعناع وقهوة تركية وكنافة بالقشطة، والمقهى كله من خيالنا",
    alt: "كوب شاي بالنعناع على صحن",
    vibe: {
      title: "الأجواء",
      rows: [
        ["الإضاءة", "نار مولعة + نور الشارع"],
        ["الاغاني", "حسب المزاج"],
        ["القعدة", "فلتر كساح و كرسي عبدالله و حجارة و طاولة الاحتياط "],
        ["الألعاب", "ضومنة و سكرو"],
      ],
    },
    menu: "القائمة",
    visit: {
      title: "الزيارة",
      address: "أسوان، صحاري",
      mapUrl: "https://maps.app.goo.gl/4oqcq7Jiawm27oRD9",
      hours: [
        ["الجمعة", "٧ م – ١٢ ص"],
        ["السبت", "٧ م – ١٢ ص"],
        ["الأحد", "٧ م – ١٢ ص"],
        ["الإثنين", "٧ م – ١٢ ص"],
        ["الثلاثاء", "٧ م – ١٢ ص"],
        ["الأربعاء", "٧ م – ١٢ ص"],
        ["الخميس", "مغلق"],
      ],
    },
    foot: 'كل الحقوق محفوظة <a href="https://3bdellatiif.com/" target="_blank" class="underline">عبلطيف</a>',
  },
  en: {
    title: "3aroof Cafe | A cafe for long evenings in Aswan",
    name: "3aroof",
    other: "العربية",
    nav: [
      ["menu", "Menu"],
      ["vibe", "Atmosphere"],
      ["visit", "Visit"],
    ],
    open: "Open now",
    closed: "Closed now",
    h1: "A cafe for long evenings in Aswan",
    sub: "Mint tea, Turkish coffee and kunafa with cream. The whole cafe is imaginary.",
    alt: "A glass of mint tea on a saucer",
    vibe: {
      title: "Atmosphere",
      rows: [
        ["Lighting", "Bonfire + street light"],
        ["Music", "Whatever fits the mood"],
        ["Seating", "Wooden chairs and small tables for four friends"],
        ["Games", "A tawla board in the corner, dice ready"],
      ],
    },
    menu: "Menu",
    visit: {
      title: "Visit",
      address: "Sahari, Aswan",
      mapUrl: "https://maps.app.goo.gl/4oqcq7Jiawm27oRD9",
      hours: [
        ["Friday", "7 PM – 12 AM"],
        ["Saturday", "7 PM – 12 AM"],
        ["Sunday", "7 PM – 12 AM"],
        ["Monday", "7 PM – 12 AM"],
        ["Tuesday", "7 PM – 12 AM"],
        ["Wednesday", "7 PM – 12 AM"],
        ["Thursday", "Closed"],
      ],
    },
    foot: 'All rights reserved <a href="https://3bdellatiif.com/" target="_blank" class="underline">3bdellatiif</a>',
  },
};

export const menu = [
  {
    title: { ar: "مشروبات", en: "Drinks" },
    items: [
      { ar: "شاي", en: "Tea", p: 25 },
      { ar: "ماية", en: "Water", p: 25 },
    ],
  },
  {
    title: { ar: "شيش", en: "Hookahs" },
    items: [
      { ar: "ايس ليمون نعناع", en: "Ice lemon mint", p: 20 },
      { ar: "ايس بطيخ", en: "Ice watermelon", p: 20 },
      { ar: "ايس ريدبول", en: "Ice Red Bull", p: 20 },
      { ar: "سلوم", en: "Salloum", p: 5 },
    ],
  },
  {
    title: { ar: "حلويات وسناكس", en: "Sweets and bites" },
    items: [
      { ar: "كيك", en: "Cake", p: 0 },
      { ar: "شريك", en: "Brioche", p: 0 },
      { ar: "فطيرة شيبسي", en: "Chips pastry", p: 20 },
    ],
  },
];
