import { IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { UserTheme } from '../user-theme.enum.js';

export class UpdateThemeDto {
  @ApiProperty({
    enum: UserTheme,
    example: UserTheme.DARK,
  })
  @IsEnum(UserTheme)
  theme!: UserTheme;
}