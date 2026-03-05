
import {
  IsString,
  IsEmail,
  IsNotEmpty,
  IsMobilePhone,
  IsNumber,
  ValidateNested,
} from 'class-validator';
export class Login{
    @IsString()
    @IsNotEmpty()
    mob:string;

     @IsString()
    @IsNotEmpty()
    password:string;
}