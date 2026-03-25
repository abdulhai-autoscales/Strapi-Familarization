function calculateReadingTime(body: string | undefined): string | null {
  if (!body || typeof body !== "string") return null;
  const trimmed = body.trim();
  if (trimmed.length === 0) return null;
  const wordCount = trimmed.split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(wordCount / 200));
  return `${minutes} min read`;
}

export default {
  beforeCreate(event) {
    const { data } = event.params;

    const readingTime = calculateReadingTime(data.body);
    if (readingTime) {
      data.readingTime = readingTime;
    }

    console.log(
      `[Article Lifecycle] Creating: "${data.title || "Untitled"}" (${data.readingTime || "no reading time"})`
    );
  },

  beforeUpdate(event) {
    const { data } = event.params;

    const readingTime = calculateReadingTime(data.body);
    if (readingTime) {
      data.readingTime = readingTime;
    }

    const fields = data && typeof data === "object" ? Object.keys(data) : [];
    console.log(`[Article Lifecycle] Updating fields: ${fields.join(", ") || "none"}`);
  },

  afterCreate(event) {
    const { result } = event;
    console.log(
      `[Article Lifecycle] Created: "${result?.title || "Untitled"}" (ID: ${result?.id || "unknown"})`
    );
  },
};
