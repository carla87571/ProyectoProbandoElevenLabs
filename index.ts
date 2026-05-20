import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js';
import { Readable } from 'stream';
import { createWriteStream } from 'fs';
import { spawn } from 'child_process';

const elevenlabs = new ElevenLabsClient({
  apiKey: process.env.ELEVENLABS_API_KEY,
});

const audio = await elevenlabs.textToSpeech.convert('JBFqnCBsd6RMkjVDRZzb', {
  text: 'Hola, bienvenido al curso de configuración de APIs en Platzi.',
  modelId: 'eleven_multilingual_v2',
  outputFormat: 'mp3_44100_128',
});

const reader = audio.getReader();
const stream = new Readable({
  async read() {
    const { done, value } = await reader.read();
    if (done) {
      this.push(null);
    } else {
      this.push(value);
    }
  },
});

const outputFile = 'output.mp3';
const fileStream = createWriteStream(outputFile);
stream.pipe(fileStream);

fileStream.on('finish', () => {
  console.log(`Audio guardado en: ${outputFile}`);
  const player = spawn('ffplay', ['-nodisp', '-autoexit', outputFile], { stdio: 'inherit' });
  player.on('close', () => console.log('Reproducción finalizada.'));
});
