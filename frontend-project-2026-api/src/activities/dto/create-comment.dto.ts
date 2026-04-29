import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsOptional, IsString, Min } from 'class-validator';

export class CreateCommentDto {
  @ApiProperty({ example: 'Мартин Петров', description: 'Име на автора' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'Чудесна инициатива!',
    description: 'Мнение на автора',
  })
  @IsString()
  @IsNotEmpty()
  opinion: string;

  @ApiProperty({
    example: 12,
    description: 'ID на коментар, на който се отговаря',
    required: false,
  })
  @IsOptional()
  @IsInt()
  @Min(1)
  replyToCommentId?: number;
}
