import { WebSocketGateway, WebSocketServer, OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { ConfigService } from '@tanvion/config';
import { Logger } from '@tanvion/logger';

export interface RealtimeEventPayload {
  type: string;
  payload: Record<string, unknown>;
}

/**
 * Tanvion.net — Socket.IO Gateway
 *
 * Handles realtime event broadcasting for:
 *  - ONU status changes
 *  - PPPoE connect/disconnect
 *  - Traffic/bandwidth updates
 *  - Alarms
 *  - Notifications
 *  - Ticket updates
 *  - Fiber cut events
 *  - OLT status changes
 *  - System health updates
 */
@WebSocketGateway({
  cors: {
    origin: '*', // Phase 07 will restrict to actual origins
    credentials: true,
  },
})
export class SocketGateway implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(
    private readonly configService: ConfigService,
    private readonly logger: Logger,
  ) {}

  afterInit() {
    this.logger.info('Socket.IO gateway initialized');
  }

  handleConnection(client: Socket) {
    this.logger.info({ clientId: client.id }, 'Socket.IO client connected');
  }

  handleDisconnect(client: Socket) {
    this.logger.info({ clientId: client.id }, 'Socket.IO client disconnected');
  }

  /**
   * Broadcast an event to all connected clients
   */
  broadcast(event: RealtimeEventPayload) {
    this.server.emit(event.type, event.payload);
  }

  /**
   * Broadcast an event to a specific room
   */
  broadcastToRoom(room: string, event: RealtimeEventPayload) {
    this.server.to(room).emit(event.type, event.payload);
  }

  /**
   * Send an event to a specific client
   */
  sendToClient(clientId: string, event: RealtimeEventPayload) {
    this.server.to(clientId).emit(event.type, event.payload);
  }
}