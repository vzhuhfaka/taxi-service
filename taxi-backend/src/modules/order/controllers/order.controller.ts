import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { OrderService } from '../services/order.service';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { CurrentUser } from 'src/modules/auth/decorators/current-user.decorator';
import { CreateOrderDto } from '../dto/create-order.dto';
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { UpdateOrderStatusDto } from '../dto/update-order-status.dto';

@Controller('orders')
export class OrderController {
  constructor(private orderService: OrderService) {}

  @Post()
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  createOrder(
    @Body() createOrderDto: CreateOrderDto,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return this.orderService.createOrder(createOrderDto, user);
  }

  @Get('me/trips')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  async getMyTrips(@CurrentUser() user: { sub: number; email: string }) {
    return this.orderService.findAllByUserId(user.sub);
  }

  @Patch(':id/cancel')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Отмена заказа клиентом до начала поездки' })
  async cancelOrder(
    @Param('id', ParseIntPipe) orderId: number,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return this.orderService.cancelOrder(orderId, user.sub);
  }

  @Patch(':id/status')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Изменение водителем статуса/жизненного цикла заказа',
  })
  async updateOrderStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateOrderStatusDto,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return this.orderService.handleDriverAction(id, dto, user.sub);
  }
}
