# Lesson 01 — Understanding AI Agents

## 1. Overview

This lesson introduces the fundamentals of AI Agents and explains how they differ from traditional LLM-based chatbots and predefined workflows.

The main goal is to understand how an AI model processes requests, interacts with external tools, and performs tasks beyond simply generating text.

## 2. Key Concepts

### 2.1 Large Language Models (LLMs)

An LLM (Large Language Model) is an AI model trained on large amounts of text to understand language, interpret context, and generate responses.

An LLM can perform tasks such as:
- Answering questions.
- Explaining concepts.
- Writing code.
- Summarizing information.
- Solving problems.

However, an LLM alone does not automatically have access to external databases, APIs, or systems.

### 2.2 LLM vs AI Agent

**LLM:**
- Receives a prompt.
- Processes the input.
- Generates a response.

**AI Agent:**
- Uses an LLM as its reasoning engine.
- Can use external tools.
- Can decide which actions to take.
- Can execute multiple steps.
- Can use results from previous actions to decide what to do next.

An AI Agent combines a model with additional capabilities that allow it to interact with its environment.

### 2.3 Tools

Tools allow an AI Agent to interact with external systems and perform actions that an LLM cannot perform by itself.

Examples:
- Searching a database.
- Calling an external API.
- Retrieving customer information.
- Sending emails.
- Reading files.

A tool is typically implemented as a function that the agent can request to execute.

**Example:**

Imagine a user asks:

"Get me ticket number 50."

The LLM cannot directly retrieve the ticket from a CRM database unless it has access through an appropriate tool.

A simplified architecture:

User → Backend → LLM → Tool → CRM Database

The tool retrieves the requested information and returns its result to the application, which can then provide the result to the user.

### 2.4 Tokens

Tokens are the units of text that language models process.

A token can represent:
- A complete word.
- Part of a word.
- Punctuation or other text characters.

Text is converted into tokens before being processed by the model.

**Why are tokens important?**

1. API usage and pricing are often calculated based on token consumption.
2. Models have limits on how much text they can process in a single context.
3. Both input and output tokens can contribute to API costs.

A simplified cost calculation:

Total token usage = Input Tokens + Output Tokens

Actual pricing depends on the model and provider.

### 2.5 Context Window

The context window represents the amount of information a model can process in a single interaction.

Depending on the application, the context may contain:

- System instructions.
- User messages.
- Previous conversation messages.
- Tool results.
- Additional context provided by the application.

**Important:**

The context window has a maximum token capacity.

When the available context exceeds that limit, the application may need to remove, summarize, or otherwise manage older information.

This is why context management is important when building AI Agents.

### 2.6 System Prompt

A System Prompt contains instructions that guide the model's behavior.

It can define:

- The model's role.
- Its responsibilities.
- Rules it must follow.
- Actions it should or should not perform.
- How it should respond to specific situations.

**Example:**

You are a customer support assistant.

Rules:
- Answer professionally.
- Do not reveal private customer information.
- Use the available tools when necessary.
- Do not invent information.

The system prompt helps establish the behavior and boundaries of the AI system.

## 3. Chatbot vs Workflow vs AI Agent

These three approaches can be used to build AI-powered applications, but they differ in how tasks are handled.

### 3.1 Chatbot

A traditional chatbot primarily responds to user messages.

Example:
- User: What is an AI Agent?
- Chatbot: An AI Agent is a system that uses an AI model to perform tasks.

Its main responsibility is generating conversational responses.

### 3.2 Workflow

A workflow follows predefined steps in a specific order.

Example:

1. Receive a customer request.
2. Create an invoice.
3. Send the invoice by email.
4. Return a confirmation.

The steps are designed in advance rather than independently selected by an AI model at every stage.

### 3.3 AI Agent

An AI Agent can analyze a task, decide what actions are needed, select appropriate tools, and execute multiple steps.

Example:

A user asks an AI Agent to investigate a customer issue.

The agent might:
1. Understand the customer's problem.
2. Retrieve customer information.
3. Search relevant tickets.
4. Analyze the results.
5. Decide what action is appropriate.
6. Return a response.

The exact sequence can depend on the information discovered during execution.

## 4. When Should We Use an AI Agent?

Not every problem requires an AI Agent.

**Use a Workflow when:**
- The steps are known in advance.
- The process is predictable.
- The same sequence of actions is repeated.

**Use an AI Agent when:**
- The task requires analyzing information.
- The next action depends on previous results.
- The system needs to choose between different tools.
- The task involves multiple decisions.
- The execution path cannot be completely predefined.

The goal is to choose the simplest architecture that solves the problem effectively.

## 5. Key Takeaways

- An LLM generates responses based on the input and context it receives.
- An AI Agent extends an LLM with tools and the ability to execute actions.
- Tools allow agents to interact with external systems.
- Tokens are the units used to process text.
- The context window limits the amount of information available to the model in one interaction.
- System prompts define instructions and behavioral rules.
- Chatbots, workflows, and agents serve different purposes.
- Workflows are suitable for predictable processes, while agents are useful for tasks requiring dynamic decisions.

## 6. Practical Implementation

No standalone code implementation was documented in my notes for this lesson.

The concepts introduced here will be used in upcoming practical implementations.

## 7. References

- Course: Build AI Agents From Scratch
- Lesson 01: Understanding AI Agents
