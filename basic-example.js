// Basic LangChain Example
require('dotenv').config();
const { ChatOpenAI } = require('@langchain/openai');
const { ChatPromptTemplate } = require("langchain/prompts");
const { StringOutputParser } = require("langchain/schema/output_parser");

async function runBasicExample() {
  // Initialize the LLM
  const model = new ChatOpenAI({
    temperature: 0.7,
    modelName: "gpt-3.5-turbo",
  });

  // Create a prompt template
  const prompt = ChatPromptTemplate.fromTemplate(
    "You are a helpful assistant. Answer the following question: {question}"
  );

  // Create a simple chain: prompt -> model -> output parser
  const chain = prompt.pipe(model).pipe(new StringOutputParser());

  // Run the chain
  const response = await chain.invoke({
    question: "What are the key components of LangChain?",
  });

  console.log("Response:", response);
}

// Run the example
runBasicExample()
  .catch(error => console.error("Error:", error));
