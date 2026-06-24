import {
  Controller,
  Get,
  Post,
  Body,
  UseGuards,
  Param,
  ParseIntPipe,
  Patch,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { WalletService } from '../services/wallet.service';
import { AuthGuard } from 'src/modules/auth/guards/auth.guard';
import { CurrentUser } from 'src/modules/auth/decorators/current-user.decorator';
import { CreateWalletDto } from '../dto/create-wallet.dto';

@ApiTags('Wallet')
@Controller('wallet')
@UseGuards(AuthGuard)
@ApiBearerAuth('JWT-auth')
export class WalletController {
  constructor(private readonly walletService: WalletService) {}

  @Post()
  @ApiOperation({ summary: 'Создать кошелек для водителя' })
  async create(
    @Body() createWalletDto: CreateWalletDto,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return await this.walletService.create(createWalletDto);
  }

  @Get('me/:driverId')
  @ApiOperation({ summary: 'Получить информацию о моем кошельке' })
  async getMyWallet(
    @Param('driverId', ParseIntPipe) driverId: number,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return await this.walletService.findByDriverId(driverId);
  }

  @Get('me/balance/:driverId')
  @ApiOperation({ summary: 'Получить баланс моего кошелька' })
  async getMyBalance(
    @Param('driverId', ParseIntPipe) driverId: number,
    @CurrentUser() user: { sub: number; email: string },
  ) {
    return await this.walletService.getBalance(driverId);
  }

  @Get('me/transactions')
  @ApiOperation({ summary: 'Получить все транзакции кошелька с driverId' })
  async getMyWalletWithTransactions(
    @Param('driverId', ParseIntPipe) driverId: number,
  ) {
    const wallet = await this.walletService.findByDriverId(driverId);
    return await this.walletService.findByIdWithTransactions(wallet.idWallet);
  }
}
