import { BadRequestException, PipeTransform } from "@nestjs/common"

export class ParsePositiveIntPipe implements PipeTransform<string, number> {
    transform(value: string): number {
        const n = Number(value)

        if (!Number.isInteger(n) || n <= 0) {
            throw new BadRequestException({
                code: "INVALID_ID",
                message: `ID must be a positive integer,got "${value}"`,
            })
        }
         console.log(`[PIPE] id=${n}`)

        return n
    }
}