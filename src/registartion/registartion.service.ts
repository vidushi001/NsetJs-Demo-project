import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class RegistartionService {
    
    getServiceName():string{
        return "this is registration service."
    }
//     async saveUserData(userData:RegistrationDto): Promise<User> {
//     const createdUser = new this.userModel(userData);
// return await createdUser.save();
//   }
}
