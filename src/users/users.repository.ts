import { CreateUserRequest } from './requests/create-user.request';
import { Injectable } from '@nestjs/common';
import { UpdateUserRequest } from './requests/update-user.request';

@Injectable()
export class UsersRepository {
  users: Map<number, object>;

  constructor() {
    this.users = new Map<number, object>();
    this.users.set(1, { name: 'John Doe', age: 30 });
    this.users.set(2, { name: 'Mary Striper', age: 60 });
  }

  findAll() {
    return this.users;
  }

  findOne(id: number) {
    return this.users.get(id);
  }

  createUser(request: CreateUserRequest) {
    const currentUserId = this.users.size + 1;
    this.users.set(currentUserId, request);
    return this.users.get(currentUserId);
  }

  updateUser(id: number, request: UpdateUserRequest) {
    return this.users.set(id, request);
  }

  deleteUser(id: number) {
    return this.users.delete(id);
  }
}