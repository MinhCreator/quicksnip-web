enum HttpStatus {
  OK = "200",
  Created = "201",
  BadRequest = "400",
  Unauthorized = "401",
  NotFound = "404",
  InternalServerError = "500",
}

function isSuccess(status: HttpStatus): boolean {
  return status === HttpStatus.OK || status === HttpStatus.Created;
}
