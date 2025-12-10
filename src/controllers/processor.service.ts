// processor.service.ts (llamando una API externa o microservicio interno)
import axios from 'axios';
import Bottleneck from 'bottleneck'; // control de tasa
import { text } from 'stream/consumers';

const API_KEY =  '785e7a3a32794740a2b9b73a7cf2b849'
// Helper de delay random entre 0 y 60 segundos
function randomDelayMs() {
  return Math.floor(Math.random() * 30000); // 0–60000 ms
}

const limiter = new Bottleneck({
  maxConcurrent: 1,   // máximo 3 peticiones simultáneas
  minTime: 0,       // espera mínima 200ms entre peticiones => ~5 req/s
});

export class ProcessorService {

   static async sendTextowaha(contact: { name: string; phone: string; text:string}) {
    return limiter.schedule(async () => {
      const delay = randomDelayMs();  
       await new Promise((res) => setTimeout(res, delay));
    
      const greeting = contact.name?.trim()
      ? `Hola ${contact.name}! 👋` : `Hola!`;

      const text = `${greeting}` + contact.text;

      const chatId = `${contact.phone}@c.us`;

      const resp = await axios.post(
        'http://172.31.20.194:3000/api/sendText',
        { chatId,text, session: "default" },
        {
          headers: { 'x-api-key': API_KEY },
          timeout: 5000
        }
      );

    console.log(`Hola esta es la respuesta de ${contact.name}! `+contact.phone+" TEXOT ENVIADO:"+ text)

      return resp.data;
    });
  }
  

  static async sendVideotowaha(contact: { name: string; phone: string; video:string ;text:string }) {// encapsular la llamada en el limitador
    return limiter.schedule(async () => {
      const delay = randomDelayMs();  
       await new Promise((res) => setTimeout(res, delay));

       console.log(contact.video)
    

      const file = {
      mimetype: "image/jpeg",       // Cambia según tu archivo
      filename: "filename.jpg",     // Puedes poner file.name si lo recibes
      base64: contact.video
    };

    console.log(file)


      const chatId = `${contact.phone}@c.us`;

      const resp = await axios.post(
        'http://172.31.20.194:3000/api/sendImage',
        { chatId, file, session: "default", caption: contact.text},
        {
          headers: { 'x-api-key': API_KEY },
          timeout: 5000
        }
      );

    console.log(`Hola esta es la respuesta de ${contact.name}!`+resp)

      return resp.data;
    });
  }
}