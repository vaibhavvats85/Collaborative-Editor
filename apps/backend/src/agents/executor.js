import { ChatOllama } from "@langchain/ollama";
import { ChatOpenAI } from "@langchain/openai";
import { initializeAgentExecutorWithOptions } from "langchain/agents";
import { DynamicTool } from "@langchain/core/tools";

export class AgentExecuter {
  constructor() {
    this.executor = null;
    // 1. Define your Ollama model
    this.phiModel = new ChatOllama({
      model: "phi3:3.8b", // make sure you've pulled the model with: ollama pull llama3
      temperature: 0,
    });
    this.llamaModel = new ChatOpenAI({
      model: "ai/llama3.2", // model inside Docker
      openAIApiKey: process.env.OPENAI_API_KEY, // not used for local models, but required by client
      configuration: {
        baseURL: "http://localhost:12434/engines/v1", // Docker runtime endpoint
      },
    });
    this.modelMap = {
      phi: this.phiModel,
      llama: this.llamaModel,
    };
  }

  async init() {
    // 2. Define a tool (you can add multiple)
    const getCurrentTime = new DynamicTool({
      name: "getCurrentTime",
      description: "Get the current system time in ISO format",
      func: async () => new Date().toString(),
    });

    // Example second tool
    const calculator = new DynamicTool({
      name: "calculator",
      description: "Evaluate a mathematical expression",
      func: async (input) => {
        console.log(
          "........................................................Calculating:.................................................",
          input
        );
        try {
          return eval(input).toString();
        } catch (e) {
          return "Error evaluating expression";
        }
      },
    });

    // Example second tool
    const callPostsApi = new DynamicTool({
      name: "calculator",
      description: "Fetch products list from api and returns the JSON result",
      func: async (input) => {
        console.log(
          "........................................................Calling Post API:.................................................",
          input
        );
        try {
          const response = await fetch("https://fakestoreapi.com/products");
          const data = await response.json();
          return data;
        } catch (e) {
          return "Error evaluating expression";
        }
      },
    });

    // 3. Initialize an Agent with tools
    this.executor = await initializeAgentExecutorWithOptions(
      [],
      this.phiModel,
      {
        agentType: "chat-conversational-react-description",
        verbose: true,
      }
    );

    console.log("🤖 Agent ready!");
  }

  async run(input) {
    if (!this.executor) {
      throw new Error("Executor not initialized. Call init() first.");
    }
    return await this.executor.invoke({ input });
  }
  async invokeModel(input, model) {
    const currModel = this.modelMap[model] || this.llamaModel;
    if (!currModel) {
      throw new Error(`Model ${currModel} not supported.`); 
    }
    return await currModel.invoke(input);
  }
}
