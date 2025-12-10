import { 
  Body,
  Controller, 
  Post, 
  UploadedFile, 
  UseInterceptors 
} from '@nestjs/common';

import { FileInterceptor } from '@nestjs/platform-express';
import { UploadService } from '../controllers/upload.service'; // tu servicio

@Controller('upload')
export class UploadController {
  constructor(private readonly uploadService: UploadService) {}

  @Post('text-contacts')
  @UseInterceptors(FileInterceptor('file'))
  async textContacts(@UploadedFile() file: Express.Multer.File, @Body('text') text:string) {
    return this.uploadService.processTextQueue(file,text);
  }

   @Post('video-contacts')
  @UseInterceptors(FileInterceptor('file'))
  async videoContacts(@UploadedFile() file: Express.Multer.File, @Body('video') video:string, @Body('text') text?:string) {
    console.log(video)
    return this.uploadService.processVideoQueue(file,text,video);
  }


}