import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
} from 'class-validator';

export class CreateResidentialComplexDto {
  @ApiProperty({ maxLength: 150, example: 'Conjunto Residencial Los Robles' })
  @IsString()
  @MinLength(2)
  @MaxLength(150)
  name!: string;

  @ApiPropertyOptional({ maxLength: 30, example: '900123456-7' })
  @IsOptional()
  @IsString()
  @MaxLength(30)
  nit?: string;

  @ApiProperty({ maxLength: 255, example: 'Calle 123 # 45-67' })
  @IsString()
  @MinLength(2)
  @MaxLength(255)
  address!: string;

  @ApiProperty({ maxLength: 100, example: 'Bogotá' })
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  city!: string;

  @ApiProperty({ maxLength: 100, example: 'Cundinamarca' })
  @IsString()
  @MinLength(2)
  @MaxLength(100)
  state!: string;

  @ApiPropertyOptional({ maxLength: 20, example: '110111' })
  @IsOptional()
  @IsString()
  @MaxLength(20)
  postalCode?: string;

  @ApiProperty({ maxLength: 20, example: '+57 3001234567' })
  @IsString()
  @MinLength(7)
  @MaxLength(20)
  phone!: string;

  @ApiProperty({ maxLength: 150, example: 'contacto@losrobles.com' })
  @IsEmail()
  @MaxLength(150)
  email!: string;

  @ApiPropertyOptional({
    example: 'https://cdn.transparenciaph.com/logos/los-robles.png',
  })
  @IsOptional()
  @IsUrl()
  @MaxLength(255)
  logoUrl?: string;

  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  description?: string;
}
