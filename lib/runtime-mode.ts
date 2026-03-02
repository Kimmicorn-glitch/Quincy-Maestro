const databaseUrl = process.env.DATABASE_URL ?? "";
const openAiKey = process.env.OPENAI_API_KEY ?? "";

export const isNoDbMode =
  process.env.SKIP_DB === "true" ||
  databaseUrl.length === 0 ||
  databaseUrl.includes("placeholder") ||
  databaseUrl.includes("localhost:5432/quincy_maestro");

export const isNoAiMode =
  process.env.SKIP_AI === "true" ||
  openAiKey.length === 0 ||
  openAiKey === "sk-placeholder";
