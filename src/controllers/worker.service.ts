// worker.service.ts
import { Injectable, OnModuleInit } from '@nestjs/common';
import { Worker, Job } from 'bullmq';
import { ProcessorService } from './processor.service';

@Injectable()
export class WorkerService implements OnModuleInit {
  onModuleInit() {
    new Worker(
      'csv_queue',
      async (job: Job) => {
       if (job.name === 'process-text') {
      const contact = job.data as { name: string; phone: string; text: string };
      await ProcessorService.sendTextowaha(contact);
    } else if (job.name === 'process-video') {
      const contact = job.data as { name: string; phone: string; text: string; video: string };
      await ProcessorService.sendVideotowaha(contact);
    }
      },
      {
        connection: { host: 'localhost', port: 6379, password: 'admin123' },
        concurrency: 1,
      },
    );

    console.log('🚀 Worker de BullMQ iniciado correctamente');
  }
}
