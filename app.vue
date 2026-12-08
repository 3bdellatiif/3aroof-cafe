<script setup lang="ts">
const lang = useState<Lang>("lang", () => "ar");
const c = computed(() => content[lang.value]);
const dir = computed(() => (lang.value === "ar" ? "rtl" : "ltr"));

useHead({ htmlAttrs: { lang, dir }, title: computed(() => c.value.title) });

// One digit system per language
const money = computed(
  () =>
    new Intl.NumberFormat(lang.value === "ar" ? "ar-EG" : "en", {
      style: "currency",
      currency: "EGP",
      maximumFractionDigits: 0,
    }),
);
const digits = (s: string) =>
  lang.value === "ar" ? s.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[+d]) : s;

// Open/closed dot from the mock hours, in Cairo time (client only, so SSR stays stable)
const open = ref<boolean | null>(null);
onMounted(() => {
  const d = new Date(
    new Date().toLocaleString("en-US", { timeZone: "Africa/Cairo" }),
  );
  const h = d.getHours() + d.getMinutes() / 60;
  open.value =
    h >= span(d.getDay())[0] || h + 24 < span((d.getDay() + 6) % 7)[1];
});
</script>

<template>
  <header class="sticky top-0 z-10 border-b border-ink/[.08] bg-bg">
    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
      <a href="#top" class="display text-xl">{{ c.name }}</a>
      <div class="flex items-center gap-8">
        <a
          v-for="[id, label] in c.nav"
          :key="id"
          :href="`#${id}`"
          class="hidden text-ink2 transition-colors hover:text-ink sm:block"
          >{{ label }}</a
        >
        <button
          class="h-9 rounded-lg border border-ink/[.08] bg-raised px-3 text-sm transition-colors hover:bg-ink/10"
          :lang="lang === 'ar' ? 'en' : 'ar'"
          @click="lang = lang === 'ar' ? 'en' : 'ar'"
        >
          {{ c.other }}
        </button>
      </div>
    </nav>
  </header>

  <Transition name="fade" mode="out-in">
    <main :key="lang">
      <section
        id="top"
        class="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2"
      >
        <div>
          <p
            class="rise mb-6 flex h-6 items-center gap-2 text-sm text-ink2"
            style="--i: 0"
          >
            <template v-if="open !== null">
              <span
                class="size-2 rounded-full"
                :class="open ? 'bg-ok' : 'bg-ink3'"
              />
              {{ open ? c.open : c.closed }}
            </template>
          </p>
          <h1 class="display rise text-4xl md:text-6xl" style="--i: 1">
            {{ c.h1 }}
          </h1>
          <p class="rise mt-6 max-w-xl text-lg text-ink2" style="--i: 2">
            {{ c.sub }}
          </p>
          <div class="rise mt-10 flex gap-3" style="--i: 3">
            <a href="#menu" class="btn-p">{{ c.nav[0][1] }}</a>
            <a href="#visit" class="btn-s">{{ c.nav[2][1] }}</a>
          </div>
        </div>

        <!-- The one rich moment: a tea glass drawn in code -->
        <div
          class="rise rounded-2xl border border-ink/[.08] bg-card p-8"
          style="--i: 2"
        >
          <svg
            viewBox="0 0 320 320"
            class="mx-auto w-full max-w-sm"
            role="img"
            :aria-label="c.alt"
          >
            <defs>
              <clipPath id="glass">
                <path
                  d="M100 80C108 120 112 140 112 164C112 192 106 218 106 250Q106 264 120 264H200Q214 264 214 250C214 218 208 192 208 164C208 140 212 120 220 80Z"
                />
              </clipPath>
              <linearGradient id="tea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stop-color="#e0a64e" />
                <stop offset="1" stop-color="#a8691f" />
              </linearGradient>
            </defs>
            <ellipse cx="160" cy="272" rx="108" ry="16" fill="#12110f" />
            <ellipse cx="160" cy="266" rx="108" ry="15" fill="#3a362f" />
            <ellipse cx="160" cy="265" rx="72" ry="9" fill="#2b2824" />
            <g clip-path="url(#glass)">
              <rect x="90" y="108" width="140" height="170" fill="url(#tea)" />
              <ellipse cx="160" cy="108" rx="60" ry="6" fill="#f0bb68" />
            </g>
            <path
              d="M100 80C108 120 112 140 112 164C112 192 106 218 106 250Q106 264 120 264H200Q214 264 214 250C214 218 208 192 208 164C208 140 212 120 220 80Z"
              fill="#efe9de"
              fill-opacity=".08"
              stroke="#efe9de"
              stroke-opacity=".35"
              stroke-width="2"
            />
            <ellipse
              cx="160"
              cy="80"
              rx="60"
              ry="5"
              fill="none"
              stroke="#efe9de"
              stroke-opacity=".35"
              stroke-width="2"
            />
            <path
              d="M118 120C122 150 124 170 124 192"
              stroke="#fff"
              stroke-opacity=".35"
              stroke-width="4"
              stroke-linecap="round"
              fill="none"
            />
            <path
              d="M196 82C206 54 232 50 240 56C234 76 214 86 196 82Z"
              fill="#5f8f5a"
            />
            <path
              d="M190 84C186 58 164 48 154 52C156 72 172 86 190 84Z"
              fill="#4f7d4b"
            />
          </svg>
        </div>
      </section>

      <section
        id="vibe"
        class="mx-auto grid max-w-6xl gap-12 px-6 py-24 md:grid-cols-[1fr_2fr]"
      >
        <h2 class="text-3xl">{{ c.vibe.title }}</h2>
        <dl class="divide-y divide-ink/[.08] border-y border-ink/[.08]">
          <div
            v-for="[k, v] in c.vibe.rows"
            :key="k"
            class="grid gap-1 py-5 sm:grid-cols-[10rem_1fr]"
          >
            <dt class="text-ink2">{{ k }}</dt>
            <dd>{{ v }}</dd>
          </div>
        </dl>
      </section>

      <section id="menu" class="bg-deep">
        <div class="mx-auto max-w-6xl px-6 py-24">
          <h2 class="mb-12 text-3xl">{{ c.menu }}</h2>
          <div class="grid gap-12 md:grid-cols-3">
            <div v-for="g in menu" :key="g.title.en">
              <h3 class="mb-4 text-ink2">{{ g.title[lang] }}</h3>
              <ul class="divide-y divide-ink/[.08] border-y border-ink/[.08]">
                <li
                  v-for="i in g.items"
                  :key="i.en"
                  class="flex items-baseline justify-between gap-4 py-3"
                >
                  <span>{{ i[lang] }}</span>
                  <span class="tabular-nums text-ink2">{{
                    money.format(i.p)
                  }}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="visit" class="mx-auto grid max-w-6xl gap-12 px-6 py-24">
        <div class="grid max-w-6xl gap-12 px-6 md:grid-cols-2 mx-auto">
          <div>
            <h2 class="mb-6 text-3xl">{{ c.visit.title }}</h2>
            <p class="mb-8 text-ink2">{{ c.visit.address }}</p>
            <a :href="`tel:${phone.replace(/\s/g, '')}`" class="btn-s"
              ><bdi dir="ltr" class="tabular-nums">{{ digits(phone) }}</bdi></a
            >
          </div>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7291.207424937035!2d32.8456555!3d23.9744496!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1436890065394ce3%3A0x2480ca3e849f5b33!2s3roof%20cafe!5e0!3m2!1sen!2seg!4v1796773812059!5m2!1sen!2seg"
            width="400"
            height="300"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="strict-origin-when-cross-origin"
            class="rounded-xl"
          ></iframe>
        </div>
        <dl
          class="divide-y divide-ink/[.08] self-start border-y border-ink/[.08]"
        >
          <div
            v-for="[days, time] in c.visit.hours"
            :key="days"
            class="flex justify-between gap-4 py-5"
          >
            <dt class="text-ink2">{{ days }}</dt>
            <dd class="tabular-nums">{{ time }}</dd>
          </div>
        </dl>
      </section>

      <footer
        class="border-t border-ink/[.08] py-8 text-center text-sm text-ink3"
        v-html="c.foot"
      ></footer>
    </main>
  </Transition>
</template>
