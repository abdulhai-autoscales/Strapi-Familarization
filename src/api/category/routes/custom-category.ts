export default {
  routes: [
    {
      method: "GET",
      path: "/categories/:slug/articles",
      handler: "category.findArticlesByCategory",
      config: {
        auth: false,
        policies: [],
        middlewares: [],
      },
    },
  ],
};
