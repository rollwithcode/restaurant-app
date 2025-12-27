import { applyDecorators, Type } from '@nestjs/common';
import { ApiResponse, ApiExtraModels, getSchemaPath } from '@nestjs/swagger';
import {
  ApiResponseDto,
  ApiResponseNoPayloadDto,
} from '../dtos/api-response.dto';

export function ApiResponseWithModel<TModel extends Type<any>>(
  model: TModel,
  status = 200,
  description = 'Success',
): MethodDecorator & ClassDecorator {
  return applyDecorators(
    ApiExtraModels(ApiResponseDto, model),
    ApiResponse({
      status,
      description,
      schema: {
        allOf: [
          { $ref: getSchemaPath(ApiResponseDto) },
          {
            properties: {
              payload: { $ref: getSchemaPath(model) },
              status: { example: status, type: 'number' },
              success: {
                example: status >= 200 && status < 300,
                type: 'boolean',
              },
              message: { example: description, type: 'string' },
            },
          },
        ],
      },
    }),
  );
}

export function ApiResponseWithArrayModel<TModel extends Type<any>>(
  model: TModel,
  status = 200,
  description = 'Success',
): MethodDecorator & ClassDecorator {
  return applyDecorators(
    ApiExtraModels(ApiResponseDto, model),
    ApiResponse({
      status,
      description,
      schema: {
        allOf: [
          { $ref: getSchemaPath(ApiResponseDto) },
          {
            properties: {
              payload: {
                type: 'array',
                items: { $ref: getSchemaPath(model) },
              },
              status: { example: status, type: 'number' },
              success: {
                example: status >= 200 && status < 300,
                type: 'boolean',
              },
              message: { example: description, type: 'string' },
            },
          },
        ],
      },
    }),
  );
}

export function ApiResponseNoModel(
  status = 200,
  description = 'Success',
): MethodDecorator & ClassDecorator {
  return applyDecorators(
    ApiExtraModels(ApiResponseNoPayloadDto),
    ApiResponse({
      status,
      description,
      schema: {
        allOf: [
          { $ref: getSchemaPath(ApiResponseNoPayloadDto) },
          {
            properties: {
              status: { example: status, type: 'number' },
              success: {
                example: status >= 200 && status < 300,
                type: 'boolean',
              },
              message: { example: description, type: 'string' },
            },
          },
        ],
      },
    }),
  );
}
