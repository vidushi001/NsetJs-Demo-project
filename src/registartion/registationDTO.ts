import {
  IsString,
  IsEmail,
  IsNotEmpty,
  IsMobilePhone,
  IsNumber,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class AddressDto {

  @IsNumber()
  houseNo: number;

  @IsString()
  @IsNotEmpty()
  city: string;

  @IsNumber()
  pincode: number;

  @IsString()
  @IsNotEmpty()
  state: string;

  @IsString()
  @IsNotEmpty()
  country: string;
}

export class RegistrationDto {

  @IsString()
  @IsNotEmpty()
  name: string;

  @IsString()
  @IsNotEmpty()
  gender: string;

  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsMobilePhone('en-IN') // you can change region if needed
  @IsNotEmpty()
  mob: string;

  @IsString()
  @IsNotEmpty()
  password: string;

  @ValidateNested()
  @Type(() => AddressDto)
  address: AddressDto;
}