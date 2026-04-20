import { Injectable, Logger } from '@nestjs/common';
import { CreateUserRequest } from './requests/create-user.request';
import { UpdateUserRequest } from './requests/update-user.request';
import { UsersRepository } from './users.repository';

@Injectable()
export class UsersService {
  private readonly logger = new Logger(UsersService.name);

  constructor(private readonly usersRepository: UsersRepository) {}

  findAll() {
    return this.usersRepository.findAll();
  }

  findOne(id: number) {
    return this.usersRepository.findOne(id);
  }

  createUser(request: CreateUserRequest) {
    return this.usersRepository.createUser(request);
  }

  updateUser(id: number, request: UpdateUserRequest) {
    return this.usersRepository.updateUser(id, request);
  }

  updateUsersPartially(id: number, request: UpdateUserRequest) {
    return this.usersRepository.updateUser(id, request);
  }

  deleteUser(id: number) {
    return this.usersRepository.deleteUser(id);
  }
}
