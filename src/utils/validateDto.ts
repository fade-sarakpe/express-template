import { plainToInstance } from "class-transformer";
import { validate } from "class-validator";

export async function validateDto<T extends object>(
  dtoClass: new () => T,
  data: unknown
): Promise<T> {
  // The `excludeExtraneousValues` option in plainToInstance function deletes any field not marked with `@Expose`.
  const dto = plainToInstance(dtoClass, data, {
    excludeExtraneousValues: true,
  });

  const errors = await validate(dto, {
    forbidNonWhitelisted: true,
  });

  if (errors.length > 0) {
    const firstError = errors[0];
    const message = firstError?.constraints
      ? Object.values(firstError.constraints)[0]
      : "Validation error";

    throw {
      status: 400,
      message,
    };
  }

  return dto;
}
