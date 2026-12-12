# Lesson 05 — Designing Our AI Agent Architecture

## 1. Overview

In this lesson, I learned the architecture of the AI Agent that will be built throughout the course, and how a request flows through it.

## 2. Architecture

```text
Client
  ↓
Controller
  ↓
Agent Runner (Orchestrator)
  ├── Model
  ├── Tools → Database / External Systems / CRM
  ├── Skills
  ├── Memory
  └── Context
```

## 3. Request Flow

1. The client opens the application and sends a request.
2. The Controller receives the request and passes it to the Agent Runner.
3. The Agent Runner sends the request to the Model.
4. The Model decides whether it can answer directly or needs function calling.
5. If function calling is needed, the Model uses the available Tools to complete the client's request.

## 4. Components

| Component    | Role                                                                        |
| ------------ | --------------------------------------------------------------------------- |
| Controller   | Receives requests from the client.                                          |
| Agent Runner | Runs the whole agent system. It is also called the **Orchestrator**.        |
| Model        | Decides whether to answer directly or use function calling.                 |
| Tools        | Functions that each perform one specific task.                              |
| Skills       | A group of functions that work together.                                    |
| Memory       | Keeps the conversation history, so it can be sent to the Model when needed. |
| Context      | The information we build and send to the Model.                             |

## 5. What Can a Tool Do?

A tool can:

- Perform an action directly on the database.
- Communicate with an external system.
- Connect to a CRM.

## 6. Building Approach

The architecture will not be built all at once. Each component will be built step by step in its own lesson.

## 7. Practical Implementation

No code was written. This lesson focused on designing the architecture.

## 8. Key Takeaways

- The Controller receives the request and passes it to the Agent Runner.
- The Agent Runner (Orchestrator) runs the whole agent system.
- The Model decides whether it needs function calling to complete the request.
- Tools perform one specific task, while Skills combine multiple functions.
- Memory keeps the conversation history, and Context is what we send to the Model.
- The agent will be built step by step, one component at a time.

## 9. References

- Course: Build AI Agents From Scratch
- Lesson 05: Designing Our AI Agent Architecture
