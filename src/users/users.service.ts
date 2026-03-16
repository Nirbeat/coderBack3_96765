import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {

  users: Array<User>;

  constructor() {
    this.users = [{
      id: 1,
      firstName: 'Maximiliano',
      lastName: 'Inostroza',
      email: 'maximiliano.inostroza@gmail.com',
      password: '123456',
      avatar: 'https://cdn-icons-png.flaticon.com/512/149/149071.png'
    }, {
      id: 2,
      firstName: 'Maximiliano',
      lastName: 'Martin',
      email: 'elmaildelprofe@gmail.com',
      password: 'abersianda',
      avatar: 'https://cdn-icons-png.flaticon.com/512/149/149071.png'
    }, {
      id: 3,
      firstName: 'Maximiliano',
      lastName: 'Inostroza',
      email: 'maximiliano.inostroza@gmail.com',
      password: '123456',
      avatar: 'https://cdn-icons-png.flaticon.com/512/149/149071.png'
    }]
  }
  create(createUserDto: CreateUserDto) {
    return 'This action adds a new user';
  }

  findAll() {
    return this.users;
  }

  findOne(id: number) {
    const user = this.users.find(user => user.id === id);
    return user;
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    let user = this.users.find(user => user.id === id);
    if (!user) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    } else {
      user.firstName = updateUserDto.firstName || user.firstName;
      user.lastName = updateUserDto.lastName || user.lastName;
      user.password = updateUserDto.password || user.password;
      user.avatar = updateUserDto.avatar || user.avatar;
    }
    return { message: "actualizado exitosamente", user };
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
