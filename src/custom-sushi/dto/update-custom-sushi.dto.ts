import { PartialType } from '@nestjs/swagger';
import { CreateCustomSushiDto } from './create-custom-sushi.dto.js';
import { Theme } from '../enums/theme.enum.js';
//import { IsEnum } from 'class-validator/types/decorator/typechecker/IsEnum.js';

import { IsEnum } from 'class-validator';

export class UpdateCustomSushiDto {
  @IsEnum(Theme)
  theme: Theme;
}



