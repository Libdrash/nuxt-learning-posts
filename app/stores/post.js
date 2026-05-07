// COMPOSTITION
export const usePostStore = defineStore("post", () => {
  const runtimeConfig = useRuntimeConfig();
  const apiBase = runtimeConfig.public.apiBase || "http://localhost:3001";

  const posts = ref([]);
  const post = reactive({ id: "", title: "", content: "" });

  const refreshPosts = async () => {
    const data = await $fetch(`${apiBase}/posts`, {
      cache: "no-store",
    });
    posts.value = Array.isArray(data) ? data : [];
    return posts.value;
  };

  const getPosts = async () => await refreshPosts();

  const getPost = async (id) => {
    const data = await $fetch(`${apiBase}/posts/${id}`, {
      cache: "no-store",
    });
    Object.assign(post, data || { id: "", title: "", content: "" });
    return post;
  };

  const createPost = async (payload) => {
    await $fetch(`${apiBase}/posts`, {
      method: "POST",
      body: payload,
    });
  };

  const updatePost = async () =>
    await $fetch(`${apiBase}/posts/${post.id}`, {
      method: "PATCH",
      body: post,
    });

  const removePost = async (postItem) => {
    await $fetch(`${apiBase}/posts/${postItem.id}`, {
      method: "DELETE",
    });
    await refreshPosts();
  };

  return {
    posts,
    post,
    refreshPosts,
    getPosts,
    getPost,
    createPost,
    updatePost,
    removePost,
  };
});
