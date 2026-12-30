import OpenAI from "openai";
const openai = new OpenAI();

export async function summary(text) {
  const answer = await openai.chat.completions.create({
    model: "gpt-4-turbo",
    messages: [{ role: "user", content: "Sum this up: " + text }],
  });
  return answer.choices[0].message.content;
}
