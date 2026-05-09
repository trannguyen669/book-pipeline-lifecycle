import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from "@nestjs/common"

import {
  Request,
  Response,
} from "express"

@Catch()
export class AllExceptionsFilter
  implements ExceptionFilter {

  catch(
    exception: unknown,
    host: ArgumentsHost,
  ) {

    const ctx = host.switchToHttp()

    const req = ctx.getRequest<Request>()

    const res = ctx.getResponse<Response>()

    // Nếu là HttpException
    const status =
      exception instanceof HttpException
        ? exception.getStatus()
        : 500

    // Nếu là HttpException
    const body =
      exception instanceof HttpException
        ? exception.getResponse()
        : {
            code: "INTERNAL_ERROR",
            message: "Unexpected error",
          }

    // Gắn lại request-id
    res.setHeader(
      "x-request-id",
      req.headers["x-request-id"] ?? "",
    )

    console.log(`[FILTER] status=${status}`)

    res.status(status).json({
      code:
        typeof body === "object" &&
        body !== null &&
        "code" in body
          ? body.code
          : "UNKNOWN",

      message:
        typeof body === "object" &&
        body !== null &&
        "message" in body
          ? body.message
          : String(exception),
    })
  }
}