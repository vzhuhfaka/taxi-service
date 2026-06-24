import {
  Controller,
  Post,
  Delete,
  Get,
  Body,
  Param,
  UseGuards,
  ParseIntPipe,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { BankCardService } from '../services/bank-card.service';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { CurrentUser } from 'src/modules/auth/decorators/current-user.decorator';
import { CreateBankCardDto } from '../dto/create-bank-card.dto';
import { ApiBearerAuth, ApiOperation, ApiTags } from '@nestjs/swagger';

@ApiTags('Bank Cards')
@Controller('clients/me/cards')
@UseGuards(AuthGuard)
@ApiBearerAuth('JWT-auth')
export class BankCardController {
  constructor(private readonly bankCardService: BankCardService) {}

  @Post()
  @ApiOperation({ summary: 'Привязать банковскую карту' })
  async linkCard(
    @Body() createBankCardDto: CreateBankCardDto,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return this.bankCardService.linkCard(createBankCardDto, user.sub);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @ApiOperation({ summary: 'Отвязать банковскую карту по её ID' })
  async unlinkCard(
    @Param('id', ParseIntPipe) cardId: number,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return this.bankCardService.unlinkCard(cardId, user.sub);
  }

  @Get()
  @ApiOperation({ summary: 'Получить список всех привязанных карт клиента' })
  async getMyCards(@CurrentUser() user: { sub: number; email: string }) {
    return this.bankCardService.getMyCards(user.sub);
  }
}
