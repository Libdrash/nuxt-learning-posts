export const usePost = () => {
  const route = useRoute();
  const posts = useState("posts", () => []);
  const post = useState("post", () => ({ id: "", title: "", content: "" }));

  const getPosts = async () => {
    const res = await useFetch("http://localhost:3001/posts", {
      onResponse: () => console.log(17324),
    });
    posts.value = res.data.value;
    return posts;
  };

  const getPost = async () => {
    const res = await useFetch(
      `http://localhost:3001/posts/${route.params.id}`,
    );
    post.value = res.data.value;
    return post;
  };

  const createPost = async (post) =>
    await $fetch("http://localhost:3001/posts", {
      method: "POST",
      body: post,
    });

  const updatePost = async () =>
    await $fetch(`http://localhost:3001/posts/${route.params.id}`, {
      method: "PATCH",
      body: post.value,
    });

  const removePost = async (post) => {
    await $fetch(`http://localhost:3001/posts/${post.id}`, {
      method: "DELETE",
      body: post.value,
    });
    posts.value = posts.value.filter((postItem) => postItem !== post);
  };

  return { getPosts, getPost, createPost, updatePost, removePost };
};
