# Lesson 04 — Understanding NestJS Project Structure

## 1. Overview

In this lesson, I learned the structure of a NestJS project and how a request flows through it (the request lifecycle).

## 2. Project Structure

The `src/` folder contains four main files:

| File                | Role                                            |
| ------------------- | ----------------------------------------------- |
| `main.ts`           | The entry point of the application.             |
| `app.controller.ts` | Receives HTTP requests.                         |
| `app.service.ts`    | Contains the logic.                             |
| `app.module.ts`     | Connects the controllers and services together. |

### 2.1 main.ts — Entry Point

`main.ts` is the first file that runs when the project starts. It contains the general settings of the application, such as the port:

```ts
await app.listen(process.env.PORT ?? 3000);
```

The application uses the `PORT` environment variable if it is set. Otherwise, it uses the default port `3000`. This is why the project opened on `localhost:3000` in the previous lesson.

### 2.2 Controller

The Controller receives the HTTP request and sends it to the right function:

```ts
@Get()
getHello(): string {
  return this.appService.getHello();
}
```

- `@Get()` with empty parentheses handles requests to the main path `/`.
- The function does not contain the logic itself. It calls the Service.

### 2.3 Service

The Service contains the logic. Here, `getHello()` returns `'Hello World!'`.

### 2.4 Module

The Module brings everything together. It registers the Controllers and Services so they are connected:

```ts
@Module({
  imports: [],
  controllers: [AppController],
  providers: [AppService],
})
```

## 3. Request Lifecycle

```text
HTTP Request → Controller → Service → Response
```

1. An HTTP request arrives.
2. The Controller matches the request path to a function.
3. The function calls the Service.
4. The Service runs the logic and returns the result.
5. The Controller sends the result back as the response.

## 4. Experiments

### 4.1 Changing the Response

Changing the return value in the Service to `'Welcome to AI Agent Course'` changes the text shown in the browser after a refresh.

### 4.2 Changing the Port

Changing the port in `main.ts` from `3000` to `4000` makes the application run on `localhost:4000`, and `localhost:3000` stops working.

### 4.3 Changing the Route

Changing `@Get()` to `@Get('hello')`:

- `localhost:3000/` returns `404 Not Found`.
- `localhost:3000/hello` works.

The value inside `@Get()` defines the route.

## 5. Practical Implementation

No new code was written. I explored the default project structure.

## 6. Key Takeaways

- `main.ts` is the entry point and contains general settings such as the port.
- The Controller handles HTTP requests and routes.
- The Service contains the logic.
- The Module connects Controllers and Services.
- The value inside `@Get()` defines the route.

## 7. References

- Course: Build AI Agents From Scratch
- Lesson 04: Understanding NestJS Project Structure
