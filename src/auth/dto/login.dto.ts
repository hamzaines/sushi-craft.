import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsString, IsNotEmpty } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'jasmin@example.com' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'SushiDemo123!' })
  @IsString()
  @IsNotEmpty()
  password!: string;
}