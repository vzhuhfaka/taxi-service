import {
  WebSocketGateway,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { UsePipes, ValidationPipe } from '@nestjs/common';
import { SupportMessageRepository } from '../repositories/support-message.repository';
import { SendMessageDto } from '../dto/send-message.dto';

@WebSocketGateway({
  cors: { origin: '*' },
  namespace: 'support',
})
@UsePipes(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
export class SupportGateway {
  @WebSocketServer()
  server: Server;

  constructor(
    private readonly messageRepository: SupportMessageRepository,
  ) {}

  @SubscribeMessage('joinTicket')
  handleJoinTicket(
    @MessageBody('idTicket') idTicket: number,
    @ConnectedSocket() client: Socket,
  ) {
    const roomName = `ticket_${idTicket}`;
    client.join(roomName);
    
    return { event: 'joined', data: roomName };
  }

  @SubscribeMessage('sendMessage')
  async handleSendMessage(
    @MessageBody() dto: SendMessageDto,
    @ConnectedSocket() client: Socket,
  ) {
    const userId = Number(client.handshake.headers['x-user-id'] ?? 1);

    const savedMessage = await this.messageRepository.createMessage({
      text: dto.text,
      idTicket: dto.idTicket,
      idUser: userId,
    });

    const roomName = `ticket_${dto.idTicket}`;

    this.server.to(roomName).emit('newMessage', savedMessage);

    return savedMessage;
  }
}