export default {
  beforeCreate(event) {
    const { data } = event.params;

    // Auto-calculate reading time from body text
    if (data.body) {
      const wordCount = data.body.trim().split(/\s+/).length;
      const minutes = Math.max(1, Math.ceil(wordCount / 200));
      data.readingTime = `${minutes} min read`;
    }

    console.log(`[Article Lifecycle] Creating: "${data.title}" (${data.readingTime})`);
  },

  beforeUpdate(event) {
    const { data } = event.params;

    // Recalculate reading time on update
    if (data.body) {
      const wordCount = data.body.trim().split(/\s+/).length;
      const minutes = Math.max(1, Math.ceil(wordCount / 200));
      data.readingTime = `${minutes} min read`;
    }

    console.log(`[Article Lifecycle] Updating article with: ${JSON.stringify(Object.keys(data))}`);
  },

  afterCreate(event) {
    const { result } = event;
    console.log(`[Article Lifecycle] Created: "${result.title}" (ID: ${result.id})`);
  },
};
