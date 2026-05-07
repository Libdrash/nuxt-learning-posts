<template>
  <div class="mx-auto w-full max-w-3xl space-y-6">
    <NuxtLink
      :to="{ name: 'posts' }"
      class="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700 transition hover:bg-sky-100"
    >
      ← Back to Posts
    </NuxtLink>

    <article class="rounded-3xl border border-sky-100 bg-white p-6 shadow-sm">
      <p class="text-xs font-semibold uppercase tracking-wide text-pink-500">
        Post #{{ postStore.post.id }}
      </p>
      <h1 class="mt-2 text-2xl font-bold text-slate-700">{{ postStore.post.title }}</h1>
      <p class="mt-4 text-base leading-7 text-slate-600">
        {{ postStore.post.content }}
      </p>
    </article>
  </div>
</template>

<script setup>
const postStore = usePostStore();
const route = useRoute();
const runtimeConfig = useRuntimeConfig();

await postStore.getPost(route.params.id);

const canonicalUrl = computed(() => {
  const siteUrl = runtimeConfig.public.siteUrl.replace(/\/$/, "");
  return `${siteUrl}${route.path || "/"}`;
});

const seoTitle = computed(() =>
  postStore.post.title ? `${postStore.post.title}` : "Пост",
);

const seoDescription = computed(() => {
  const content = postStore.post.content || "Детальная страница поста в учебном Nuxt проекте.";
  return content.length > 160 ? `${content.slice(0, 157)}...` : content;
});

useSeoMeta({
  title: () => seoTitle.value,
  description: () => seoDescription.value,
  robots: "index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1",
  ogType: "article",
  ogTitle: () => `${seoTitle.value} - Nuxt Posts Lab`,
  ogDescription: () => seoDescription.value,
  ogUrl: () => canonicalUrl.value,
  ogSiteName: runtimeConfig.public.siteName,
  ogImage: `${runtimeConfig.public.siteUrl}${runtimeConfig.public.socialImage}`,
  twitterCard: "summary_large_image",
  twitterTitle: () => `${seoTitle.value} - Nuxt Posts Lab`,
  twitterDescription: () => seoDescription.value,
  twitterImage: `${runtimeConfig.public.siteUrl}${runtimeConfig.public.socialImage}`,
});

useHead(() => ({
  link: [{ rel: "canonical", href: canonicalUrl.value }],
  script: [
    {
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: seoTitle.value,
        description: seoDescription.value,
        url: canonicalUrl.value,
      }),
    },
  ],
}));
</script>
