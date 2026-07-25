import { createParamDecorator, ExecutionContext } from '@nestjs/common';

import { User } from '../../user/entities/user.entity';

export const CurrentUser = createParamDecorator(
  (data: keyof User | undefined, ctx: ExecutionContext) => {
    const { user } = ctx.switchToHttp().getRequest<{ user: User }>();

    return data ? user?.[data] : user;
  },
);
