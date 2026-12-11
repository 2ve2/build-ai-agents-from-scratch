# Lesson 02 — AI Agent Architecture and Lifecycle

## 1. Overview

In this lesson, I learned the core components of an AI Agent and how they work together, including function calling, the agent loop, max iterations, memory vs context, and permissions.

## 2. Core Components of an AI Agent

An AI Agent consists of several components that work together to process user requests and execute tasks.

### 2.1 Model

The Model receives the user's request, understands what they need, and determines how the system should proceed.

### 2.2 Tools

Tools are the capabilities available to the Model to perform operations within the system.

Examples:
- Integrating with third-party APIs.
- Connecting to external systems.
- Performing operations on databases.

### 2.3 System Prompt (Instructions)

The System Prompt contains the instructions that define the Model's behavior.

It specifies:
- What the Model can do.
- What the Model cannot do.
- How the Model should behave in specific situations.

### 2.4 Memory / Context

Memory provides the Model with the user's previous conversation history, allowing it to understand past interactions and provide helpful responses.

### 2.5 Guard

The Guard is responsible for Validation and Permissions.

**Validation:**
- Validating data used by tools.
- Preventing errors during tool execution.

**Permissions:**
- Checking whether a user is authorized to use a specific tool.
- Preventing unauthorized operations.

### 2.6 Agent Runner

The Agent Runner is described as the brain of the system because it manages the entire execution process.

Its responsibilities include:
1. Receiving the user's request.
2. Sending the request to the Model.
3. Managing tool interactions.
4. Coordinating the execution process.
5. Returning the final answer to the user.

## 3. Function Calling

Function Calling is the mechanism through which the Model requests the execution of a specific function.

The Model does not directly access the database or execute database operations. Instead, it requests an available function to perform the required operation.

### Example: Retrieving Ticket #100

A user asks:

"Get me the details of ticket number 100."

The process works as follows:

1. The user's input is sent to the Model.
2. The Model receives the available tools.
3. The Model identifies `get_ticket` as the appropriate tool.
4. The Model calls `get_ticket` and passes `100` as the parameter.
5. The function executes and retrieves the ticket details.
6. The function returns the data to the Model.
7. The Model processes the result and prepares the response for the user.

The Model does not retrieve the data directly. The function performs the operation and returns the result to the Model.

## 4. Tool Definition and Structure

A tool consists of several elements that help the Model understand and use it.

### 4.1 Name

The name identifies the tool.

Example:

`get_ticket`

### 4.2 Description

The description explains what the tool does and when the Model should use it.

For example, it can instruct the Model to use this function when the user wants information about a specific ticket.

### 4.3 Parameters

Parameters define the input values required by the tool.

Example:

`ticket_id`

A parameter can be marked as `Required` so the Model knows it must provide that value when calling the function.

### 4.4 Backend Execution

Backend Execution is the actual code that runs when the tool is called.

For the `get_ticket` example, it:
- Checks the provided ticket ID.
- Verifies whether the ticket exists in the database.
- Retrieves the ticket information if it exists.
- Returns an appropriate message if the ticket does not exist.

## 5. Tool vs Function vs Skill

Tool, Function, and Skill can sometimes be used interchangeably, depending on the system.

However, there is also a distinction:

### Tool / Function

A Tool or Function performs one specific task.

Example:

`get_ticket`

It retrieves the details of a specific ticket.

### Skill

A Skill represents a larger scenario that can involve multiple tools or functions.

Example:

`analyze_ticket`

An `analyze_ticket` skill may call three different tools internally to perform a ticket analysis.

## 6. Agent Loop

The Agent Loop allows the Agent to call multiple functions sequentially.

After the first function executes and returns its result, the Model may determine that another function is needed.

The process continues until the Agent reaches the desired result and can respond to the user.

## 7. Max Iterations

Max Iterations defines the maximum number of function calls or execution steps an Agent can perform within a single request.

**Example:**

If the maximum number is set to `5`, the Agent must stop once it reaches five iterations and return its current result to the user.

Max Iterations helps prevent:
- Infinite execution loops.
- Excessive function calls.
- Continuous attempts without reaching a reasonable answer.

It also determines the maximum number of calls the Agent can make within a single request.

## 8. Memory vs Context

### Context

Context is the information contained in the message that the Model currently works with.

It includes:
- Memory.
- Results returned by tools.
- The user's request.
- System Prompt instructions.

### Memory

Memory is the information that the system decides to retain in the database.

This information can be retrieved later and provided to the Agent as conversation history.

**Main Difference:**

- Context: The information the Model currently works with.
- Memory: Historical information stored in the database and retrieved when needed.

## 9. Guard and Permissions

The Guard is responsible for controlling permissions and protecting private information.

### Example 1: Employee Permissions

An employee working with a CRM system does not have permission to delete tickets.

If the employee asks the Agent to delete a ticket, the system must prevent the operation because the employee is not authorized to perform it.

### Example 2: Customer Data Privacy

A customer requests information about ticket number `1000`, but that ticket belongs to another customer.

The Agent must not reveal the ticket information because the requesting customer is not authorized to access it.

The system must identify the user and verify whether the requested ticket belongs to them.

## 10. Practical Implementation

This lesson was theoretical. No code was written.

## 11. Key Takeaways

In this lesson, I learned the following fundamental concepts before moving into practical coding:

- **Model:** Receives and analyzes user requests.
- **Tools:** Allow the Model to perform operations within the system.
- **System Prompt:** Defines the Model's instructions and behavior.
- **Memory:** Stores historical information for later retrieval.
- **Context:** Contains the information currently available to the Model.
- **Guard:** Handles validation and permissions.
- **Agent Runner:** Manages the Agent's execution process.
- **Function Calling:** Allows the Model to request function execution.
- **Agent Loop:** Allows multiple function calls in sequence.
- **Max Iterations:** Limits the number of execution steps.
- **Skill:** Can combine multiple tools to perform a larger scenario.

These concepts provide the foundation for understanding AI Agents before starting the practical implementation in the upcoming lessons.

## 12. References

- Course: Build AI Agents From Scratch
- Lesson 02: AI Agent Architecture and Lifecycle
