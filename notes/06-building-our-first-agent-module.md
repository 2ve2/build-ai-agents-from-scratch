# Lesson 06 — Building Our First Agent Module

## 1. Overview

In this lesson, I built the first module of the agent: the Agent Runner. It receives the request and will later run the whole agent system. For now, it returns a fixed reply to confirm that the request flow works.

## 2. Generating the Module

I stopped the development server, then generated the module, controller, and service:

```bash
npx nest g module agents
npx nest g controller agents --no-spec
npx nest g service agents --no-spec
```

- `--no-spec` skips creating the test file (`.spec.ts`).
- The CLI registers the Controller and Service in `agents.module.ts` automatically:

```ts
@Module({
  controllers: [AgentsController],
  providers: [AgentsService]
})
```

## 3. The Service

```ts
@Injectable()
export class AgentsService {
  async run(message: string) {
    return {
      reply: "running agent...",
      message: message,
    };
  }
}
```

- `run()` receives the user's message and returns a fixed reply with the message. Later, the Model will generate the reply.
- `@Injectable()` allows this Service to be injected into other classes, such as the Controller.

## 4. The Controller

```ts
@Controller('agents')
export class AgentsController {
  constructor(private readonly agentsService: AgentsService) {}

  @Post('chat')
  async chat(@Body() body: { message: string }) {
    return this.agentsService.run(body.message);
  }
}
```

- The Service is injected through the constructor as `private readonly`.
- `@Post('chat')` handles POST requests.
- `@Body()` reads the request body.
- `Post` and `Body` must be imported from `@nestjs/common`.

The route comes from combining both decorators:

```text
@Controller('agents') + @Post('chat') → POST /agents/chat
```

## 5. Registering the Module

`main.ts` starts the application from `AppModule`, so `AgentsModule` must be registered there. The CLI added it automatically:

```ts
imports: [AgentsModule],
```

## 6. Testing the Endpoint

I tested the endpoint with Postman.

**Request:**

```text
POST http://localhost:3000/agents/chat
```

**Body (JSON):**

```json
{ "message": "hello" }
```

**Response:**

```json
{ "reply": "running agent...", "message": "hello" }
```

## 7. Request Flow

```text
POST /agents/chat → AgentsController.chat() → AgentsService.run() → Response
```

## 8. Practical Implementation

Created the `src/agents/` module with a Controller and a Service, and a `POST /agents/chat` endpoint that returns a fixed reply.

## 9. Next Steps

- Let the Model generate the reply.
- Add validation, such as making sure the message is not empty.

## 10. Key Takeaways

- `nest g` generates modules, controllers, and services, and registers them automatically.
- `--no-spec` skips creating test files.
- `@Injectable()` allows a Service to be injected into a Controller.
- The Service is injected through the Controller's constructor.
- `@Controller()` and `@Post()` together define the route.
- `@Body()` reads the data sent in the request.

## 11. References

- Course: Build AI Agents From Scratch
- Lesson 06: Building Our First Agent Module
