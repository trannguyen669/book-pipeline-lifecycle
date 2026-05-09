import { Controller, UseGuards } from '@nestjs/common';
import { Get, Param } from '@nestjs/common';
import { ApiKeyGuard } from 'src/common/guards/api-key.guard';
import { ParsePositiveIntPipe } from 'src/common/pipes/parse-positive-int.pipe';

@Controller('books')
export class BookController {
    @Get(":id")
    findOne(
        @Param("id", ParsePositiveIntPipe) 
        id: number
    ) {
        console.log("[CONTROLLER] findOne")
        return {
            id,
            title: `Book ${id}`,
        }
    }

}
