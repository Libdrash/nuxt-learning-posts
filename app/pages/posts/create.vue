<template>
  <div class="mx-auto w-full max-w-3xl space-y-6">
    <NuxtLink
      :to="{ name: 'posts' }"
      class="inline-flex items-center rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700 transition hover:bg-sky-100"
    >
      ← Back to Posts
    </NuxtLink>

    <section class="rounded-3xl border border-sky-100 bg-white/90 p-6 shadow-sm">
      <h1 class="text-2xl font-bold text-slate-700">Создать новый пост</h1>
      <p class="mt-2 text-sm text-slate-500">
        Заполни заголовок и текст. Данные уйдут в `json-server`.
      </p>

      <div class="mt-6 flex flex-col gap-4">
        <input
          v-model="post.title"
          class="rounded-2xl border border-sky-200 bg-sky-50/50 px-4 py-3 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
          type="text"
          placeholder="Название поста"
        />
        <textarea
          v-model="post.content"
          class="min-h-36 rounded-2xl border border-pink-200 bg-pink-50/50 px-4 py-3 text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
          placeholder="Текст поста"
        ></textarea>

        <div>
          <button
            @click="storePost"
            class="rounded-full border border-pink-300 bg-pink-200 px-6 py-2 text-sm font-semibold text-pink-800 transition hover:bg-pink-300 disabled:cursor-not-allowed disabled:opacity-60"
            type="button"
            :disabled="pending"
          >
            {{ pending ? "Сохраняем..." : "Сохранить" }}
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

const pending = ref(false);
const postStore = usePostStore();

const post = reactive({
  title: "",
  content: "",
});

const runtimeConfig = useRuntimeConfig();
const route = useRoute();

const canonicalUrl = computed(() => {
  const siteUrl = runtimeConfig.public.siteUrl.replace(/\/$/, "");
  return `${siteUrl}${route.path || "/"}`;
});

useSeoMeta({
  title: "Создать пост",
  description: "Служебная страница создания поста в учебном Nuxt проекте.",
  robots: "noindex,nofollow",
  ogType: "website",
  ogTitle: "Nuxt Posts Lab - Создать пост",
  ogDescription: "Форма создания поста (служебная страница).",
  ogUrl: () => canonicalUrl.value,
});

useHead(() => ({
  link: [{ rel: "canonical", href: canonicalUrl.value }],
}));

const storePost = async () => {
  pending.value = true;
  try {
    await postStore.createPost(post);
    post.title = "";
    post.content = "";
  } catch (error) {
    console.error(error);
  } finally {
    pending.value = false;
  }
};

onMounted(() => {
  Object.assign(postStore.post, { id: "", title: "", content: "" });
});
</script>
