import { Injectable,UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { Login} from './dto/login.dto'
@Injectable()
export class AuthService {
  constructor( private readonly UserService: UserService) {}

  async signIn(loginDTO:Login): Promise<any> {
    const user = await this.UserService.findOne(loginDTO);
    if (!user?.length) {
      throw new UnauthorizedException();
    }
    const { ...result } = user;
    // TODO: Generate a JWT and return it here
    // instead of the user object
    return result;
  }
}
