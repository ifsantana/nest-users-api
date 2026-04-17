import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Res,
  UseGuards,
} from '@nestjs/common';
import { ApiKeyGuard } from '../guards/api-key.guard';
import { CreateUserRequest } from './requests/create-user.request';

@UseGuards(ApiKeyGuard)
@Controller('users')
export class UsersController {
  users: Map<number, object>;
  constructor() {
    this.users = new Map<number, object>();
    this.users.set(1, { name: 'John Doe', age: 30 });
    this.users.set(2, { name: 'Mary Striper', age: 60 });
  }

  @Get()
  getUsers(): Record<string, object> {
    return Object.fromEntries(this.users);
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  createUser(@Body() request: CreateUserRequest) {
    const currentUserId = this.users.size + 1;
    this.users.set(currentUserId, request);
    return this.users.get(currentUserId);
  }

  @Delete(':id')
  deleteUser(@Param('id') id: number) {
    const deleted = this.users.delete(id);
    return deleted ? HttpStatus.NO_CONTENT : HttpStatus.NOT_FOUND;
  }
}
