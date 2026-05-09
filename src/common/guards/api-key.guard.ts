import { CanActivate, ExecutionContext, UnauthorizedException } from "@nestjs/common"
import { Request } from "express"

export class ApiKeyGuard implements CanActivate {
    canActivate(
        context: ExecutionContext): boolean {
        //Lấy request HTTP hiện tại
        const req = context.switchToHttp().getRequest()

        // lấy api key từ header của request
        const apiKey = req.headers["x-api-key"]

        // kiểm tra api key

        if (apiKey !== "dev-key-123") {
            throw new UnauthorizedException({
                code: "UNAUTHORIZED",
                message: "Missing or invalid x-api-key"
            })
        }
        console.log("[GUARD] apiKey ok  ", apiKey)

        // cho request đi tiếp
        return true
    }
}