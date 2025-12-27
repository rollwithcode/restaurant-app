import { ApiProperty } from '@nestjs/swagger';

export class ApiResponseDto<T = any> {
  @ApiProperty({ example: 200 })
  status: number;

  @ApiProperty({ example: true })
  get success(): boolean {
    return this.status >= 200 && this.status < 300;
  }

  @ApiProperty({ example: 'Request successful' })
  message: string;

  @ApiProperty({ required: false })
  payload?: T;

  constructor(init: Partial<ApiResponseDto<T>>) {
    Object.assign(this, init);
  }
}

export class ApiResponseNoPayloadDto {
  @ApiProperty({ example: 200 })
  status: number;

  @ApiProperty({ example: true })
  get success(): boolean {
    return this.status >= 200 && this.status < 300;
  }

  @ApiProperty({ example: 'Request successful' })
  message: string;

  constructor(init: Partial<ApiResponseNoPayloadDto>) {
    Object.assign(this, init);
  }
}
