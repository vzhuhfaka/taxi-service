import { Module } from '@nestjs/common';
import { ClientModule } from '../client/client.module';
import { SupportService } from './services/support.service';
import { SupportMessageRepository } from './repositories/support-message.repository';
import { SupportTicketRepository } from './repositories/support-ticket.repository';
import { DispatcherRepository } from './repositories/dispatcher.repository';
import { SupportController } from './controllers/support.controller';
import { DispatcherController } from './controllers/dispatcher.controller';
import { DispatcherService } from './services/dispatcher.service';
import { SupportGateway } from './gateways/support.gateway';

@Module({
  imports: [ClientModule],
  controllers: [SupportController, DispatcherController],
  providers: [
    SupportService, 
    SupportMessageRepository, 
    SupportTicketRepository, 
    DispatcherService, 
    DispatcherRepository,
    SupportGateway,
  ],
})
export class SupportModule {}
