# Lesson 03 — Setup Env & Project

## 1. Overview

In this lesson, I set up the development environment and created the project that I will use throughout the rest of the course.

The course uses **Node.js** with **NestJS**, but the concepts can be applied with any language or framework.

## 2. Tools Used

| Tool       | Purpose                                         |
| ---------- | ----------------------------------------------- |
| Node.js    | JavaScript runtime used to run the project.     |
| NestJS CLI | Command-line tool that creates NestJS projects. |
| npm        | Package manager used to install dependencies.   |

## 3. Setup Steps

### 3.1 Install Node.js

Node.js is required to run the project and the NestJS CLI.

### 3.2 Run the NestJS CLI

The standard way is to install the NestJS CLI globally:

```bash
npm i -g @nestjs/cli
```

On my system (NixOS), the global install does not work, so I ran the CLI through `npx` instead. See [Challenges & Solutions](#5-challenges--solutions).

### 3.3 Create the Project

I created the project inside the `implementations/` folder:

```bash
cd implementations
npx @nestjs/cli new ai-agent
```

### 3.4 Answer the Setup Prompts

The CLI asks several questions while creating the project. I kept the project minimal to focus on the course topics:

| Prompt              | My Choice |
| ------------------- | --------- |
| Package manager     | npm       |
| Observability setup | No        |
| NestJS agent skills | None      |
| Module system       | CommonJS  |

The CLI then installed the project dependencies.

### 3.5 Run the Project

I opened the project folder and started the development server:

```bash
cd ai-agent
npm run start:dev
```

Opening `localhost` in the browser showed **Hello World!**, which confirmed the project was running correctly.

## 4. Practical Implementation

Created a new NestJS project at `implementations/ai-agent/` as the base for the upcoming lessons.

## 5. Challenges & Solutions

### Global install fails on NixOS

**Problem:** `npm i -g @nestjs/cli` fails on NixOS because npm tries to install global packages into `/nix/store`, which is read-only.

**Solution:** Run the NestJS CLI through `npx` instead of installing it globally:

```bash
npx @nestjs/cli new ai-agent
```

Inside the project folder, I prefix any `nest` command with `npx`:

```bash
npx nest <command>
```

## 6. Key Takeaways

- The concepts in this course apply to any language or framework.
- `nest new` creates a ready-to-run NestJS project.
- I kept the project minimal: no observability and no agent skills.
- `npm run start:dev` starts the development server.
- Seeing **Hello World!** on `localhost` confirms the setup works.

## 7. References

- Course: Build AI Agents From Scratch
- Lesson 03: Setup Env & Project
