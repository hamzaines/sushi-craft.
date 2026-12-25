import { IsEnum } from 'class-validator';
import { Theme } from '../enums/theme.enum';

export class UpdateCustomSushiDto {
  @IsEnum(Theme)
  theme: Theme;
}