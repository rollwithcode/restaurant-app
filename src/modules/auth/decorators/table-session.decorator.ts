import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { TableSession } from '../interfaces/table-session.interface';

export const CurrentTableSession = createParamDecorator(
  (
    data: keyof TableSession | undefined,
    ctx: ExecutionContext,
  ): TableSession | TableSession[keyof TableSession] => {
    const request = ctx.switchToHttp().getRequest();
    const session: TableSession = request.tableSession;

    return data ? session?.[data] : session;
  },
);
