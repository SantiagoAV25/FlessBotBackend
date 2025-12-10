import { Injectable } from '@nestjs/common';
import * as csv from 'csv-parser';
import { Readable } from 'stream';
import { QueueService } from './queue.service';

@Injectable()
export class UploadService {
  constructor(private readonly queueService: QueueService) {}

  async processTextQueue(file: Express.Multer.File, text:string) {
    const stream = Readable.from(file.buffer).pipe(csv());

    try {
      for await (const row of stream) {
        if (!row.phone) continue;

        await this.queueService.enqueueTextContact({
          name: row.name ?? '',
          phone: row.phone,
          text: text
        });
      }

      return { message: 'Contacts queued' };
    } catch (err) {
      // manejar/loggear errores
      throw err;
    }
  }

   async processVideoQueue(file: Express.Multer.File, text:string, video:string) {
    const stream = Readable.from(file.buffer).pipe(csv());

    try {
      for await (const row of stream) {
        if (!row.phone) continue;

        await this.queueService.enqueueVideoContact({
          name: row.name ?? '',
          phone: row.phone,
          video: video,
          text: text
        });
      }

      return { message: 'Contacts queued' };
    } catch (err) {
      // manejar/loggear errores
      throw err;
    }
  }

}
