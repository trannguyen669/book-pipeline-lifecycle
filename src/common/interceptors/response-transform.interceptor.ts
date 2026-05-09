import {
  CallHandler,
  ExecutionContext,
  Injectable,
  NestInterceptor,
} from "@nestjs/common"

import {
  map,
  Observable,
} from "rxjs"

@Injectable()
export class ResponseTransformInterceptor
  implements NestInterceptor {

  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<any> {

    return next.handle().pipe(

      map((data) => {

        console.log("[INTERCEPTOR] wrapped")

        return {
          data,

          meta: {
            requestId:
              context
                .switchToHttp()
                .getRequest()
                .headers["x-request-id"],

            timestamp: new Date().toISOString(),
          },
        }
      }),
    )
  }
}