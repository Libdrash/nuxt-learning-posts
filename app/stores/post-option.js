export const usePostStore = defineStore("post", {
  state: () => ({
    posts: [],
    post: {},
  }),
  actions: {
    async getPost(id) {
      const res = await useFetch(`http://localhost:3001/posts/${id}`);
      this.post = res.data.value;
    },
    async createPost() {
      await $fetch("http://localhost:3001/posts", {
        method: "POST",
        body: this.post,
      });
      this.post = {};
    },
    async updatePost() {
      await $fetch(`http://localhost:3001/posts/${this.post.id}`, {
        method: "PATCH",
        body: this.post,
      });
    },
    async getPosts() {
      const res = await useFetch("http://localhost:3001/posts", {});
      this.posts = res.data.value;
      this._executePosts = res.execute;
    },
    async removePost(post) {
      await $fetch(`http://localhost:3001/posts/${post.id}`, {
        method: "DELETE",
        body: post.value,
      });
      this.posts = this.posts.filter((postItem) => postItem !== post);
    },
    async executePosts() {
      this._executePosts();
    },
  },
});
