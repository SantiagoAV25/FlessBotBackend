import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { UploadController } from './api/upload.controller';

// Services
import { UploadService } from './controllers/upload.service';
import { QueueService } from './controllers/queue.service';
import { WorkerService } from './controllers/worker.service';
import { ProcessorService } from './controllers/processor.service';

// Módulo de colas
import { QueueModule } from './models/queue.module';

@Module({
  imports: [
    QueueModule, // importa la configuración e instancia de BullMQ
  ],
  
  controllers: [
    UploadController, // controlador para subir CSV
  ],
  
  providers: [
    UploadService,
    QueueService,
    WorkerService,
    ProcessorService,
  ],
})
export class AppModule {}
