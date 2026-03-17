import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { UsersDocument } from './schema/users.schema';

@Injectable()
export class UsersService {

  constructor(@InjectModel(User.name) private readonly userModel: Model<UsersDocument>) {

  }
  create(createUserDto: CreateUserDto) {
    return this.userModel.create(createUserDto);
  }

  findAll() {
    return this.userModel.find({});
  }

  findOne(id: number) {
    // const user = this.users.find(user => user.id === id);
    // return user;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    // let user = this.users.find(user => user.id === id);
    // if (!user) {
    //   throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    // } else {
    //   user.firstName = updateUserDto.firstName || user.firstName;
    //   user.lastName = updateUserDto.lastName || user.lastName;
    //   user.password = updateUserDto.password || user.password;
    //   user.avatar = updateUserDto.avatar || user.avatar;
    // }
    // return { message: "actualizado exitosamente", user };
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }

  prueba(req) {
    console.log(req.params);
    console.log(req.query);
    console.log(req.body);
    return req;
  }
}
