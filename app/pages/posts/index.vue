<template>
  <div class="space-y-6">
    <section
      class="rounded-3xl border border-sky-100 bg-gradient-to-r from-white via-sky-50 to-pink-50 p-6 shadow-sm"
    >
      <div class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p class="text-sm font-medium uppercase tracking-wide text-sky-600">
            Nuxt Playground
          </p>
          <h1 class="mt-1 text-3xl font-bold text-slate-700">Список постов</h1>
          <p class="mt-2 text-sm text-slate-500">
            Пробуем маршруты, store, middleware и работу с API в одном месте.
          </p>
        </div>

        <div class="flex gap-3">
          <NuxtLink
            :to="{ name: 'posts-create' }"
            class="rounded-full border border-pink-200 bg-pink-100 px-5 py-2 text-sm font-semibold text-pink-700 transition hover:bg-pink-200"
          >
            + Новый пост
          </NuxtLink>
          <button
            class="rounded-full border border-sky-200 bg-sky-100 px-5 py-2 text-sm font-semibold text-sky-700 transition hover:bg-sky-200 disabled:cursor-not-allowed disabled:opacity-70"
            type="button"
            :disabled="isRefreshing"
            @click="refreshList"
          >
            {{ isRefreshing ? "Обновляем..." : "Обновить" }}
          </button>
        </div>
      </div>
    </section>

    <section class="rounded-3xl border border-sky-100 bg-white/90 p-5 shadow-sm">
      <p class="mb-4 text-sm text-slate-500">Всего постов: {{ posts.length }}</p>

      <div v-if="posts.length" class="space-y-4">
        <article
          v-for="post in posts"
          :key="post.id"
          class="rounded-2xl border border-sky-100 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md"
        >
          <div class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <NuxtLink
                :to="{ name: 'posts-id', params: { id: post.id } }"
                class="text-xl font-semibold text-slate-700 transition hover:text-sky-600"
              >
                {{ post.title }}
              </NuxtLink>
              <p class="mt-2 text-slate-500">{{ post.content }}</p>
            </div>

            <div class="flex items-center gap-2">
              <NuxtLink
                :to="{ name: 'posts-id-edit', params: { id: post.id } }"
                class="rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700 transition hover:bg-sky-100"
              >
                Редактировать
              </NuxtLink>
              <button
                class="rounded-full border border-pink-200 bg-pink-50 px-4 py-2 text-sm font-medium text-pink-700 transition hover:bg-pink-100"
                type="button"
                @click="removePost(post)"
              >
                Удалить
              </button>
            </div>
          </div>
        </article>
      </div>

      <div
        v-else
        class="rounded-2xl border border-dashed border-sky-200 bg-sky-50 p-6 text-slate-500"
      >
        Пока постов нет. Создай первый пост по кнопке выше.
      </div>
    </section>
  </div>
</template>

<script setup>
definePageMeta({
  layout: "main",
  middleware: "kek",
});

const postStore = usePostStore();
const { getPosts, removePost, refreshPosts } = postStore;
const { posts } = storeToRefs(postStore);

const isRefreshing = ref(false);

const refreshList = async () => {
  if (isRefreshing.value) {
    return;
  }
  isRefreshing.value = true;
  try {
    await refreshPosts();
  } finally {
    isRefreshing.value = false;
  }
};

const runtimeConfig = useRuntimeConfig();
const route = useRoute();

const canonicalUrl = computed(() => {
  const siteUrl = runtimeConfig.public.siteUrl.replace(/\/$/, "");
  return `${siteUrl}${route.path || "/"}`;
});

useSeoMeta({
  title: "Посты",
  description:
    "Список постов в учебном Nuxt pet-проекте: практика store, middleware, composables и API-запросов.",
  robots: "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",
  ogType: "website",
  ogTitle: "Nuxt Posts Lab - Посты",
  ogDescription:
    "Практический список постов в учебном Nuxt-проекте с Tailwind и CRUD на json-server.",
  ogUrl: () => canonicalUrl.value,
  ogSiteName: runtimeConfig.public.siteName,
  ogImage: `${runtimeConfig.public.siteUrl}${runtimeConfig.public.socialImage}`,
  twitterCard: "summary_large_image",
  twitterTitle: "Nuxt Posts Lab - Посты",
  twitterDescription:
    "Публичная страница со списком постов из учебного Nuxt pet-проекта.",
  twitterImage: `${runtimeConfig.public.siteUrl}${runtimeConfig.public.socialImage}`,
});

useHead(() => ({
  link: [{ rel: "canonical", href: canonicalUrl.value }],
  script: [
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        name: "Nuxt Posts Lab - Посты",
        description:
          "Коллекция постов учебного Nuxt pet-проекта с примерами архитектуры и UI.",
        url: canonicalUrl.value,
      }),
    },
  ],
}));

await getPosts();
console.log(getRandomNumber());
console.log(111);

const { $kekis, $getPosts } = useNuxtApp();

const data = $getPosts();
</script>

<style>
.page-enter-active,
.page-leave-active {
  transition: all 0.4s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}
</style>
