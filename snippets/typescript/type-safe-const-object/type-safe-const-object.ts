const HttpStatus = {
  OK: 200,
  Created: 201,
  BadRequest: 400,
  NotFound: 404,
  InternalServerError: 500,
} as const satisfies Record<string, number>;

type HttpStatus = (typeof HttpStatus)[keyof typeof HttpStatus];
// 200 | 201 | 400 | 404 | 500
