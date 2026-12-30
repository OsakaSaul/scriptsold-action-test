const model = "gpt-4o-mini";
export const ask = (openai, q) => openai.chat.completions.create({ model, messages: [{ role: "user", content: q }] });
