import { Agent } from "@mastra/core/agent";
import { openai } from "@ai-sdk/openai";

const myAgent = new Agent({
  name: "My Agent",
  instructions: "You are a helpful assistant.",
  model: openai("gpt-3.5-turbo"),
})

try {
  const response = await myAgent.generate([{
    role: "user",
    content: "Hello, how are you?"
  }])
  console.log(response.text)
} catch (error) {
  console.error("Error generating response from agent:", error)
}

export { myAgent }