<template>
  <div
    class="mx-auto mt-16 w-full max-w-xl rounded-3xl border border-pink-200 bg-white/90 p-8 text-center shadow-sm"
  >
    <p class="text-sm font-semibold uppercase tracking-wide text-pink-500">Oops</p>
    <h1 class="mt-2 text-3xl font-bold text-slate-700">Страница ошибки</h1>
    <p class="mt-3 text-slate-500">
      Что-то пошло не так. Можно вернуться к постам и попробовать снова.
    </p>

    <NuxtLink
      :to="{ name: 'posts' }"
      class="mt-6 inline-flex rounded-full border border-sky-200 bg-sky-50 px-5 py-2 text-sm font-semibold text-sky-700 transition hover:bg-sky-100"
    >
      К списку постов
    </NuxtLink>
  </div>
</template>
