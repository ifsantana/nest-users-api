import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Logger,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { ApiKeyGuard } from '../guards/api-key.guard';
import { CreateUserRequest } from './requests/create-user.request';
import { UpdateUserRequest } from './requests/update-user.request';
import { UsersService } from './users.service';

@UseGuards(ApiKeyGuard)
@Controller('users')
export class UsersController {
  private readonly logger = new Logger(UsersController.name);
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @HttpCode(HttpStatus.OK)
  getUsers() {
    this.logger.log('Get users');
    return Object.fromEntries(this.usersService.findAll());
  }

  @Post()
  @HttpCode(HttpStatus.CREATED)
  createUser(@Body() request: CreateUserRequest) {
    this.logger.log('Created user');
    return this.usersService.createUser(request);
  }

  @Patch(':id')
  @HttpCode(HttpStatus.OK)
  updateUserPartially(
    @Param('id', ParseIntPipe) id: number,
    @Body() request: UpdateUserRequest,
  ) {
    if (this.usersService.findOne(id)) {
      return this.usersService.updateUsersPartially(id, request);
    } else {
      return HttpStatus.NOT_FOUND;
    }
  }

  @Put(':id')
  @HttpCode(HttpStatus.OK)
  updateUser(
    @Param('id', ParseIntPipe) id: number,
    @Body() request: CreateUserRequest,
  ) {
    return this.usersService.updateUser(id, request);
  }

  @Delete(':id')
  deleteUser(@Param('id', ParseIntPipe) id: number) {
    const deleted = this.usersService.deleteUser(id);
    return deleted ? HttpStatus.NO_CONTENT : HttpStatus.NOT_FOUND;
  }
}
