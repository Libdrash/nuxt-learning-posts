<template>
  <div class="relative">
    <header class="sticky top-0 z-20 border-b border-sky-100 bg-white/80 backdrop-blur">
      <div
        class="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6"
      >
        <NuxtLink :to="{ name: 'posts' }" class="group inline-flex items-center gap-2">
          <span
            class="inline-flex h-9 w-9 items-center justify-center rounded-full bg-sky-200 text-sky-700"
            >N</span
          >
          <span class="text-lg font-semibold text-slate-700 group-hover:text-sky-600"
            >Nuxt Posts Lab</span
          >
        </NuxtLink>

        <nav class="flex items-center gap-2">
          <NuxtLink
            :to="{ name: 'posts' }"
            class="rounded-full border border-sky-200 bg-sky-50 px-4 py-2 text-sm font-medium text-sky-700 transition hover:-translate-y-0.5 hover:bg-sky-100"
          >
            Posts
          </NuxtLink>
          <NuxtLink
            :to="{ name: 'posts-create' }"
            class="rounded-full border border-pink-200 bg-pink-50 px-4 py-2 text-sm font-medium text-pink-700 transition hover:-translate-y-0.5 hover:bg-pink-100"
          >
            Create
          </NuxtLink>
        </nav>
      </div>
    </header>

    <main class="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <slot />
    </main>
  </div>
</template>
