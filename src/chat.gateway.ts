import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  ConnectedSocket,
} from '@nestjs/websockets';
import { OnModuleInit } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
@WebSocketGateway()
export class ChatGateway implements OnModuleInit {
  @WebSocketServer()
  server: Server;

  onModuleInit() {
    this.server.on('connection', (client) => {
      console.log(`client connected: ${client.id}`);
    });
  }

  // broadcast message لكل الكلاينتس
  @SubscribeMessage('newSentMessage')
  newSentMessage(@MessageBody() message: string) {
    this.server.emit('newSentMessage', message);
  }

  // message لكلاينت واحد بس
  @SubscribeMessage('sendSingleMessage')
  handleSingleMessage(
    @MessageBody()
    data: { targetClientId: string; message: string },
    @ConnectedSocket() client: Socket,
  ) {
    this.server.to(data.targetClientId).emit('sendSingleMessage', {
      from: client.id,
      message: data.message,
    });
  }
}
