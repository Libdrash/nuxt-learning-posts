export default defineNuxtRouteMiddleware((to, from) => {
  const isAuth = true;
  console.log(to, "to");
  console.log(from, "from");

  if (!isAuth && to.fullPath !== "/") {
    return navigateTo("/");
  }
});
