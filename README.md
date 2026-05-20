# Probando Eleven Labs — Text to Speech desde la terminal

Proyecto de práctica del curso de configuración de APIs de LLMs en Platzi. Conecta con la API de **Eleven Labs** para convertir texto en audio (Text-to-Speech) y reproducirlo directamente desde la terminal usando **FFmpeg**.

---

## ¿Qué hace este proyecto?

1. Carga la API key de Eleven Labs desde `.env.local`
2. Envía un texto al endpoint `textToSpeech` de Eleven Labs
3. Recibe el audio como un stream de bytes
4. Guarda el audio en un archivo `output.mp3`
5. Reproduce automáticamente el audio con `ffplay` (FFmpeg)

---

## Código explicado

```ts
// 1. Carga la API key desde .env.local
import dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });

// 2. Crea el cliente de Eleven Labs con la API key
const elevenlabs = new ElevenLabsClient({
  apiKey: process.env.ELEVENLABS_API_KEY,
});

// 3. Convierte texto a audio
//    'JBFqnCBsd6RMkjVDRZzb' = ID de la voz (George — catálogo de ElevenLabs)
//    modelId: 'eleven_multilingual_v2' = modelo con soporte para 32 idiomas
//    outputFormat: 'mp3_44100_128' = MP3 a 44.1kHz y 128kbps
const audio = await elevenlabs.textToSpeech.convert('JBFqnCBsd6RMkjVDRZzb', {
  text: 'Hola, bienvenido al curso de configuración de APIs en Platzi.',
  modelId: 'eleven_multilingual_v2',
  outputFormat: 'mp3_44100_128',
});

// 4. Lee el stream de bytes y lo guarda en output.mp3
const reader = audio.getReader();
const stream = new Readable({ ... });
stream.pipe(createWriteStream('output.mp3'));

// 5. Cuando el archivo está listo, lo reproduce con ffplay
fileStream.on('finish', () => {
  spawn('ffplay', ['-nodisp', '-autoexit', 'output.mp3'], { stdio: 'inherit' });
});
```

### Parámetros importantes

| Parámetro | Valor usado | Descripción |
|---|---|---|
| Voice ID | `JBFqnCBsd6RMkjVDRZzb` | ID de la voz "George" en ElevenLabs |
| `modelId` | `eleven_multilingual_v2` | Modelo multiidioma (32 idiomas, alta calidad) |
| `outputFormat` | `mp3_44100_128` | MP3 a 44.1 kHz, 128 kbps |

> Puedes encontrar otros Voice IDs en el [catálogo de voces de ElevenLabs](https://elevenlabs.io/voice-library).

---

## Requisitos previos

- **Node.js** v18 o superior
- **FFmpeg** instalado en el sistema

### Instalar FFmpeg (Ubuntu / WSL)

```bash
sudo apt update && sudo apt install ffmpeg
ffmpeg -version   # verificar instalación
```

---

## Configuración

### 1. Instalar dependencias

```bash
npm install
```

### 2. Crear el archivo `.env.local`

```bash
cp .env.local.example .env.local   # si existe el ejemplo
# o crear manualmente:
echo "ELEVENLABS_API_KEY=tu_api_key_aqui" > .env.local
```

### Cómo obtener la API key de Eleven Labs

1. Regístrate en [elevenlabs.io](https://elevenlabs.io) (tiene capa gratuita)
2. Ve a tu perfil → **API Keys**
3. Haz clic en **Create API Key**
4. Configura un límite de créditos y selecciona los endpoints permitidos
5. Copia la key y pégala en `.env.local`

> **La capa gratuita incluye:** 20,000 caracteres/mes para TTS y 2.5 horas/mes para STT.

---

## Ejecución

```bash
npx tsx index.ts
```

Al ejecutarse verás en la terminal:

```
Audio guardado en: output.mp3
```

Y el audio se reproducirá automáticamente por los altavoces.

---

## Estructura del proyecto

```
ProyectoProbandoElevenLabs/
├── index.ts        # Script principal de Text-to-Speech
├── .env.local      # API key (no subir a git)
├── .gitignore      # Excluye node_modules, .env.local, output.mp3
├── package.json    # Dependencias del proyecto
└── tsconfig.json   # Configuración de TypeScript (ES2022, ESM)
```

---

## Stack tecnológico

| Tecnología | Versión | Uso |
|---|---|---|
| [Eleven Labs JS SDK](https://github.com/elevenlabs/elevenlabs-js) | `^2.48.0` | Cliente oficial de la API de ElevenLabs |
| [dotenv](https://github.com/motdotla/dotenv) | `^17.4.2` | Carga variables de entorno desde `.env.local` |
| [tsx](https://github.com/privatenumber/tsx) | — | Ejecuta TypeScript directamente sin compilar |
| [FFmpeg / ffplay](https://ffmpeg.org/) | — | Reproduce el audio MP3 en la terminal |
| TypeScript | `ES2022` | Tipado estático con soporte de top-level `await` |
