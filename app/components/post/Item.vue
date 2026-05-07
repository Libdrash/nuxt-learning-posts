<template>
  <article
    class="rounded-2xl border border-sky-100 bg-white/90 p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
  >
    <h3 class="text-lg font-semibold text-slate-700">{{ title }}</h3>
    <p class="mt-2 text-sm leading-6 text-slate-500">{{ content }}</p>
  </article>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    default: "Post title",
  },
  content: {
    type: String,
    default: "Post content",
  },
});
</script>
