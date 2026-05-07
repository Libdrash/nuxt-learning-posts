<template>
  <div class="mx-auto w-full max-w-3xl space-y-6">
    <NuxtLink
      :to="{ name: 'posts' }"
      class="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700 transition hover:bg-sky-100"
    >
      ← Back to Posts
    </NuxtLink>

    <section class="rounded-3xl border border-sky-100 bg-white/90 p-6 shadow-sm">
      <p class="text-sm font-medium uppercase tracking-wide text-sky-600">Edit post</p>
      <h1 class="mt-1 text-2xl font-bold text-slate-700">Редактирование</h1>

      <div class="mt-6 flex flex-col gap-4">
        <input
          v-model="postStore.post.title"
          class="rounded-2xl border border-sky-200 bg-sky-50/50 px-4 py-3 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
          type="text"
          placeholder="Title"
        />
        <textarea
          v-model="postStore.post.content"
          class="min-h-36 rounded-2xl border border-pink-200 bg-pink-50/50 px-4 py-3 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
          placeholder="Content"
        ></textarea>
        <div>
          <button
            @click.prevent="postStore.updatePost($route.params.id)"
            class="rounded-full border border-pink-300 bg-pink-200 px-6 py-2 text-sm font-semibold text-pink-800 transition hover:bg-pink-300"
            type="button"
          >
            Update
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
definePageMeta({
  layout: "main",
});

const postStore = usePostStore();
const route = useRoute();
const runtimeConfig = useRuntimeConfig();

await postStore.getPost(route.params.id);

const canonicalUrl = computed(() => {
  const siteUrl = runtimeConfig.public.siteUrl.replace(/\/$/, "");
  return `${siteUrl}${route.path || "/"}`;
});

useSeoMeta({
  title: "Редактировать пост",
  description: "Служебная страница редактирования поста в учебном Nuxt проекте.",
  robots: "noindex,nofollow",
  ogType: "website",
  ogTitle: "Nuxt Posts Lab - Редактировать пост",
  ogDescription: "Форма редактирования поста (служебная страница).",
  ogUrl: () => canonicalUrl.value,
});

useHead(() => ({
  link: [{ rel: "canonical", href: canonicalUrl.value }],
}));
</script>
