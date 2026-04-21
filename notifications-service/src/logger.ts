import { Logger } from '@nestjs/common';

export const log = (context: string, message: string, data?: unknown) => {
  const logger = new Logger(context);
  logger.log(JSON.stringify({ message, data }));
};
