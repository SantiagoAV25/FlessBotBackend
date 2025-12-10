// queue.module.ts
import { Module } from '@nestjs/common';
import { Queue } from 'bullmq';
import { QueueService } from '../controllers/queue.service';

@Module({
  providers: [
    {
      provide: 'CSV_QUEUE',
      useFactory: () => {
        return new Queue('csv_queue', {
          connection: {
            host: 'localhost',
            port: 6379,
            password: 'admin123'
          },
        });
      },
    },
    QueueService,
  ],
  exports: ['CSV_QUEUE', QueueService],
})
export class QueueModule {}
