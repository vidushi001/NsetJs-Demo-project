import { Controller ,Post,Body} from '@nestjs/common';
import { Login} from './dto/login.dto'
import { AuthService } from './auth.service';
@Controller('auth')
export class AuthController {
    constructor (private readonly UserService:AuthService){}
    @Post('login')
    async login(@Body() req:Login):Promise<Boolean>{
        return this.UserService.signIn(req)
    }
}
