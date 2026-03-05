import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entities/user.entity';
import {RegistrationDto} from '../registartion/registationDTO'
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';
import { Login} from '../auth/dto/login.dto'

@Injectable()
export class UserService {
  constructor(@InjectModel(User.name) private userModel: Model<User>){}
  async saveUserData(userData:RegistrationDto): Promise<User> {
      const createdUser = new this.userModel(userData);
      return await createdUser.save();
  }

 async findAll(): Promise<User[]> {
    return this.userModel.find().exec();
  }


  async findOne(loginData: Login): Promise<User[]> {
    return await this.userModel.find(loginData).exec();
  }

  update(id: number, updateUserDto: UpdateUserDto) {
    return `This action updates a #${id} user`;
  }

  remove(id: number) {
    return `This action removes a #${id} user`;
  }
}
