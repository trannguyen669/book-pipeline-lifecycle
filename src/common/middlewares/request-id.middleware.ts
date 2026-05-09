import { Injectable, NestMiddleware } from "@nestjs/common"
import { randomUUID } from "crypto"
import { NextFunction, Request, Response } from "express"


@Injectable()
export class RequestIdMiddleware implements NestMiddleware {
    use(req: Request, res: Response, next: NextFunction) {

        const start = Date.now()
        
        const id = req.header("x-request-id") ?? randomUUID()

        req.headers["x-request-id"] = id

        res.setHeader("x-request-id", id)

        console.log(`[MIDDLEWARE] x-request-id=${id}`)

        res.on("finish",()=>{
            const durationMs = Date.now() - start
            console.log(
        `[MIDDLEWARE] durationMs=${durationMs}`
      )
        })
        next()
    }
}