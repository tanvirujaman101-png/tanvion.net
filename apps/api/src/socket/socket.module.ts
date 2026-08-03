import { Module } from '@nestjs/common';
import { SocketGateway } from './socket.gateway';

/**
 * Tanvion.net — Socket.IO Module
 *
 * Provides realtime event broadcasting for:
 *  - ONU status
 *  - PPPoE status
 *  - Traffic/bandwidth
 *  - Alarms
 *  - Notifications
 *  - Ticket updates
 *  - Fiber cut events
 *  - OLT status
 *  - System health
 */
@Module({
  controllers: [],
  providers: [SocketGateway],
  exports: [SocketGateway],
})
export class SocketModule {}