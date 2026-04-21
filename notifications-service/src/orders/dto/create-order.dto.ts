import { IsArray, IsNumber, IsString } from 'class-validator';

export class CreateOrderDto {
  @IsString()
  userId: string;

  @IsNumber()
  amount: number;

  @IsArray()
  items: string[];
}
