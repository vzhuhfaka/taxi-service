import {
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect,
  ConnectedSocket,
  MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

@WebSocketGateway({ cors: { origin: '*' }, namespace: 'tracking' })
export class GeopositionGateway
  implements OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer() server: Server;
  private logger = new Logger('GeopositionGateway');

  handleConnection(client: Socket) {
    this.logger.log(`Пользователь подключился к сокетам: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`Пользователь отключился: ${client.id}`);
  }

  @SubscribeMessage('joinOrderTracking')
  handleJoinOrder(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { orderId: number },
  ) {
    const roomName = `order_${data.orderId}`;
    client.join(roomName);
    this.logger.log(
      `Клиент ${client.id} зашел в комнату отслеживания: ${roomName}`,
    );

    client.emit('joinedRoom', { room: roomName });
  }

  @SubscribeMessage('updateDriverLocation')
  handleUpdateLocation(
    @MessageBody()
    data: {
      orderId: number;
      latitude: number;
      longitude: number;
    },
  ) {
    const roomName = `order_${data.orderId}`;

    this.logger.log(
      `Водитель заказа ${data.orderId} сместился: Лат ${data.latitude}, Лон ${data.longitude}`,
    );

    this.server.to(roomName).emit('driverLocationUpdated', {
      latitude: data.latitude,
      longitude: data.longitude,
      updatedAt: new Date(),
    });
  }
}
