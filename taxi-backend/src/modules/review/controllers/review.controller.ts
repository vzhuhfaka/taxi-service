import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ClientReviewService } from '../services/client-review.service';
import { CreateReviewDto } from '../dto/create-review.dto';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { ApiBearerAuth, ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { DriverReviewService } from '../services/driver-review.service';
import { CurrentUser } from 'src/modules/auth/decorators/current-user.decorator';

@ApiTags('Review')
@Controller('reviews')
export class ReviewController {
  constructor(
    private readonly clientReviewService: ClientReviewService,
    private readonly driverReviewService: DriverReviewService,
  ) {}

  @Post('by-client')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Оставить отзыв о поездке (клиентом)' })
  @ApiResponse({ status: 201, description: 'Отзыв успешно добавлен, рейтинг обновлен' })
  async createReviewByClient(
    @Body() createReviewDto: CreateReviewDto,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return await this.clientReviewService.createReview(createReviewDto, user.sub);
  }

  @Post('by-driver')
  @UseGuards(AuthGuard)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Оставить отзыв о поездке (водителем)' })
  @ApiResponse({ status: 201, description: 'Отзыв успешно добавлен, рейтинг обновлен' })
  async createReviewByDriver(
    @Body() createReviewDto: CreateReviewDto,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return await this.driverReviewService.createReview(createReviewDto, user.sub);
  }
}