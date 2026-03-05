import { RegistartionService } from './registartion.service';
import { Controller, Get,Post,Body } from '@nestjs/common';
import {RegistrationDto} from './registationDTO'
import { UserService } from '../user/user.service'

@Controller('registartion')
export class RegistartionController {
constructor(
    private readonly RegistartionService: RegistartionService,
    private readonly UserService: UserService
){}

    @Get()
    getName():string{
        return this.RegistartionService.getServiceName();
    }

    @Post()
   async userRegistration(@Body() req:RegistrationDto):Promise<RegistrationDto> {
       console.log(req)
       return await this.UserService.saveUserData(req);
    }
}
