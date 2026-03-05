import { Module } from '@nestjs/common';
import { RegistartionController } from './registartion.controller';
import { RegistartionService } from './registartion.service';
import { UserModule } from '../user/user.module';
@Module({
  imports:[UserModule],
  controllers: [RegistartionController],
  providers: [RegistartionService]
})
export class RegistartionModule {}
