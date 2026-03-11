export default {
  beforeCreate(event) {
    const { data } = event.params;

    if (data.name && typeof data.name === "string") {
      data.name = data.name.trim();
    }

    console.log(`[Category Lifecycle] Creating category: "${data.name || "Unnamed"}"`);
  },

  afterCreate(event) {
    const { result } = event;
    console.log(
      `[Category Lifecycle] Created: "${result?.name}" (slug: ${result?.slug})`
    );
  },

  beforeUpdate(event) {
    const { data } = event.params;

    if (data.name && typeof data.name === "string") {
      data.name = data.name.trim();
    }

    console.log(`[Category Lifecycle] Updating category`);
  },

  beforeDelete(event) {
    console.log(`[Category Lifecycle] Deleting category`);
  },
};
