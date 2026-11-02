import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { JwtPayload } from '@ethio-gebaya/shared-types';
import { getAccessTokenSecret } from '../config/jwt-secrets';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private readonly jwtService: JwtService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const authorization = request.headers.authorization as string | undefined;

    if (!authorization?.startsWith('Bearer ')) {
      throw new UnauthorizedException('Authentication token is required');
    }

    const token = authorization.slice('Bearer '.length).trim();

    try {
      request.user = await this.jwtService.verifyAsync<JwtPayload>(token, {
        secret: getAccessTokenSecret(),
      });
      return true;
    } catch {
      throw new UnauthorizedException('Authentication token is invalid or expired');
    }
  }
}