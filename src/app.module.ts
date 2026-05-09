import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { BookModule } from './book/book.module';
import { RequestIdMiddleware } from './common/middlewares/request-id.middleware';
import { APP_GUARD, APP_INTERCEPTOR, APP_FILTER } from '@nestjs/core';
import { ApiKeyGuard } from './common/guards/api-key.guard';
import { ResponseTransformInterceptor } from './common/interceptors/response-transform.interceptor';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

@Module({
  imports: [BookModule],
  providers: [
    {
      provide: APP_GUARD,
      useClass:ApiKeyGuard
    },
    {
      provide:APP_INTERCEPTOR,
      useClass:ResponseTransformInterceptor
    },
    {
      provide:APP_FILTER,
      useClass:AllExceptionsFilter
    }
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(RequestIdMiddleware).forRoutes("*")
  }
}
