import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { TransactionService } from '../services/transaction.service';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { CurrentUser } from 'src/modules/auth/decorators/current-user.decorator';
import { CreateTransactionDto } from '../dto/create-transaction.dto';
import { WalletService } from '../services/wallet.service';

@ApiTags('Transactions')
@Controller('transactions')
@UseGuards(AuthGuard)
@ApiBearerAuth('JWT-auth')
export class TransactionController {
  constructor(
    private readonly transactionService: TransactionService,
    private readonly walletService: WalletService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Создать новую транзакцию' })
  async create(@Body() createTransactionDto: CreateTransactionDto) {
    return await this.transactionService.create(createTransactionDto);
  }

  @Get('me/:driverId')
  @ApiOperation({ summary: 'Получить все транзакции с driverId' })
  async getMyTransactions(
    @Param('driverId', ParseIntPipe) driverId: number,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return await this.transactionService.findByDriverId(driverId);
  }
}
