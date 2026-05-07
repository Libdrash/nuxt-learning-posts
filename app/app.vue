<template>
  <div
    class="min-h-screen bg-gradient-to-b from-sky-100 via-blue-50 to-pink-50 text-slate-700"
  >
    <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div
        class="absolute -top-24 -left-16 h-72 w-72 rounded-full bg-sky-200/70 blur-3xl"
      ></div>
      <div
        class="absolute top-32 -right-10 h-80 w-80 rounded-full bg-pink-200/60 blur-3xl"
      ></div>
      <div
        class="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-white/70 blur-3xl"
      ></div>
    </div>

    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<script setup>
const runtimeConfig = useRuntimeConfig();

const defaultSocialImage =
  runtimeConfig.public.siteUrl + runtimeConfig.public.socialImage;

useSeoMeta({
  ogSiteName: runtimeConfig.public.siteName,
  twitterCard: "summary_large_image",
  ogImage: defaultSocialImage,
  twitterImage: defaultSocialImage,
});
</script>
