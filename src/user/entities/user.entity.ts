import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type UserDocument = HydratedDocument<User>;

@Schema({ _id: false }) // prevents separate _id for nested object
export class Address {

  @Prop({ required: true })
  houseNo: number;

  @Prop({ required: true })
  city: string;

  @Prop({ required: true })
  pincode: number;

  @Prop({ required: true })
  state: string;

  @Prop({ required: true })
  country: string;
}

export const AddressSchema = SchemaFactory.createForClass(Address);

@Schema({ timestamps: true })
export class User {

  @Prop({ required: true })
  name: string;

  @Prop({ required: true })
  gender: string;

  @Prop({ required: true, unique: true })
  email: string;

  @Prop({ required: true, unique: true })
  mob: string;   // ✅ changed to string

  @Prop()
  password:string

  @Prop({ type: AddressSchema, required: true })
  address: Address;
}

export const UserSchema = SchemaFactory.createForClass(User);
