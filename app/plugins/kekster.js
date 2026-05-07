export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.provide("kekis", (name) => {
    console.log(name);
  });
  console.log(nuxtApp);
});
