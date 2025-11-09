import { ApiProperty } from '@nestjs/swagger';
import { IsString, MaxLength, MinLength } from 'class-validator';

export class RequestDto {
  @ApiProperty({ example: 'company', description: 'Nombre del subdominio' })
  @IsString({ message: 'Sub dominio debe ser texto' })
  @MinLength(2)
  @MaxLength(100)
  schema: string;
}
export class ResponseCreateSchema{
  @ApiProperty({ example: 'my_company' })
  schema: string;

  constructor(schema: string) {
    this.schema = schema;
  }
}