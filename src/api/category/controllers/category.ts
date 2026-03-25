import { factories } from "@strapi/strapi";

export default factories.createCoreController(
  "api::category.category",
  ({ strapi }) => ({
    async findArticlesByCategory(ctx) {
      const { slug } = ctx.params;

      if (!slug || typeof slug !== "string") {
        return ctx.badRequest("Category slug is required");
      }

      const categories = await strapi.documents("api::category.category").findMany({
        filters: { slug },
        populate: {
          articles: {
            populate: ["category"],
          },
        },
      });

      if (!categories || categories.length === 0) {
        return ctx.notFound(`Category "${slug}" not found`);
      }

      const category = categories[0];

      console.log(
        `[Category] Fetched ${category.articles?.length || 0} articles for category "${slug}"`
      );

      return {
        data: {
          category: {
            name: category.name,
            slug: category.slug,
            description: category.description,
          },
          articles: category.articles || [],
        },
      };
    },
  })
);
