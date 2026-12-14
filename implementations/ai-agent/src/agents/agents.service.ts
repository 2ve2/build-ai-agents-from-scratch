import { Injectable } from '@nestjs/common';

@Injectable()
export class AgentsService {
  async run(message: string) {
    return {
      reply: "running agent...",
      message: message,
    };
  }
}
