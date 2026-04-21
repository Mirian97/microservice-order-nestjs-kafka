import { CACHE_MANAGER } from '@nestjs/cache-manager';
import { Body, Get, Inject, Param, Post } from '@nestjs/common';
import type { Cache } from 'cache-manager';
import { CreateOrderDto } from './dto/create-order.dto';
import { OrdersService } from './orders.service';

export class OrdersController {
  constructor(
    private readonly ordersService: OrdersService,
    @Inject(CACHE_MANAGER) private cacheManager: Cache,
  ) {}

  @Post()
  createOrder(@Body() dto: CreateOrderDto) {
    return this.ordersService.createOrder(dto);
  }

  @Get(':id')
  async getOrder(@Param('id') id: string) {
    const cached = await this.cacheManager.get(`order:${id}`);
    if (cached) {
      return {
        source: 'cache',
        data: cached,
      };
    }

    const order = { id, status: 'unknown', cached: false };
    await this.cacheManager.set(`order:${id}`, order, 10_000);

    return {
      source: 'api',
      data: order,
    };
  }
}
