import {Inject,Injectable} from '@nestjs/common';
import {Queue} from 'bullmq';

@Injectable()
export class QueueService {
  constructor(  @Inject('CSV_QUEUE') private readonly csvQueue: Queue) {} // inyecta instancia de Queue

  // jobId opcional para evitar duplicados (por ejemplo: phone)
  async enqueueTextContact(contact: { name: string; phone: string; text:string }) {
    await this.csvQueue.add(
      'process-text',
      contact,
      {
        attempts: 5,
        backoff: { type: 'exponential', delay: 2000 }, // reintento exponencial
        removeOnComplete: { age: 3600 }, // eliminar después de 1h
        removeOnFail: false,
      },
    );
  }

  async enqueueVideoContact(contact: { name: string; phone: string; video:string ;text:string }) {
    await this.csvQueue.add(
      'process-video',
      contact,
      {
        attempts: 5,
        backoff: { type: 'exponential', delay: 2000 }, // reintento exponencial
        removeOnComplete: { age: 3600 }, // eliminar después de 1h
        removeOnFail: false,
      },
    );
  }


}