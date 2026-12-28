import type { Copy } from './types'

/**
 * Copy en inglés de la landing (MAK-272, aprobado — docs/product/landing-copy-en.md
 * del repo privado `echo`). Va literal, sin tocar una coma, igual que `es.ts`.
 *
 * `/en/` se indexa desde el 25-09-2026. La descarga no tiene ruta inglesa
 * propia a propósito: `/descarga` sirve los dos idiomas en la misma URL
 * (métricas por ruta); `/invitacion` y la 404 siguen solo en español.
 *
 * La nota de la fila «Mixed languages» (ver `comparativa.filas`) lleva el
 * resultado real del reconocedor de Apple en inglés; cómo se obtuvo, junto a
 * la propia nota.
 */
export const en: Copy = {
  demo: {
    ventana: {
      barra: 'New Message',
      para: { etiqueta: 'To:', valor: 'team@' },
      asunto: { etiqueta: 'Subject:', valor: 'This week’s deploy' },
      cuerpo: 'We’re deploying the backend on GitHub on Thursday and we’ll go over it at stand-up.',
    },
    barra: {
      tecla: '⌥ space',
      grabando: 'Listening',
      puliendo: 'Polishing',
      unidad: 's',
      tiempos: ['0.0', '0.6', '1.2', '1.8', '1.8'],
    },
  },

  cabecera: {
    marca: 'echo',
    cta: 'Download echo',
    idioma: 'Language',
  },

  sugerenciaIdioma: {
    texto: 'This page is also available in English.',
    cambiar: 'Switch to English',
    quedarse: 'Keep Spanish',
  },

  apertura: {
    titular: [
      'Talk, and it’s written without the ums,',
      'even when you mix English and Spanish.',
    ],
    tagline: 'Dictation for Mac. Hold a key, talk, let go: the text is pasted right where you were.',
    cta: 'Download echo',
    requisito: {
      aviso: [
        { dato: true, texto: '14 days free' },
        { dato: false, texto: ', then €12 a year or €3 a month.' },
      ],
      maquina: 'Mac with Apple Silicon and macOS 14 or later.',
    },
  },

  dondeSePega: {
    titulo: 'Pastes wherever you already write',
    piezas: [
      { icono: 'gmail', etiqueta: 'Email' },
      { icono: 'slack', etiqueta: 'Team chat' },
      { icono: 'github', etiqueta: 'Issues and PRs' },
      { icono: 'vscode', etiqueta: 'Code editor' },
      { icono: 'notion', etiqueta: 'Notes and docs' },
      { icono: 'linear', etiqueta: 'Product management' },
    ],
    cuerpo: [
      { texto: 'In Settings you tell the AI how to write in each app: “in Slack, lowercase and no final period” or “in Gmail, sign with my name”. Names that tend to come out wrong, like ', enfasis: false },
      { texto: 'make-algo', enfasis: true },
      { texto: ', go in the vocabulary.', enfasis: false },
    ],
  },

  velocidad: {
    filas: [
      { modo: 'Typing', ppm: '~40 words per minute' },
      { modo: 'Talking', ppm: '~150 words per minute' },
    ],
    fuente: 'Reference averages: conversational speech versus an adult with no typing training.',
  },

  pasos: {
    rotulo: 'What happens when you let go of the key',
    lista: [
      {
        titulo: 'Transcribed on your Mac.',
        partes: [
          { dato: true, texto: 'Tenths of a second,' },
          { dato: false, texto: ' offline.' },
        ],
      },
      {
        titulo: 'Polished with your subscription.',
        partes: [
          { dato: false, texto: 'With Claude, ' },
          { dato: true, texto: '1.5 to 2.5 seconds' },
          { dato: false, texto: '; with ChatGPT, 3 to 5. If you prefer, only when there are filler words.' },
        ],
      },
      {
        titulo: 'Pasted where you were.',
        partes: [{ dato: false, texto: 'Into the active app. Whatever you had copied goes back to the clipboard.' }],
      },
    ],
  },

  comparativa: {
    titulo: 'How echo differs from Mac dictation',
    entradilla: 'macOS dictation is good, and it’s free. It doesn’t do these four things.',
    columnas: { criterio: 'What', macos: 'macOS Dictation', echo: 'echo' },
    filas: [
      {
        criterio: 'Filler words and repetitions',
        macos: 'Types them as they come',
        echo: 'Takes them out',
      },
      {
        /** Sustituye a «Punctuation»: el dictado de macOS ya puntúa solo (ver `es.ts`). */
        criterio: 'Changing your mind',
        macos: 'Types “Tuesday, no, Thursday”',
        echo: 'Types “Thursday”',
      },
      {
        criterio: 'Mixed languages',
        macos: 'One language at a time',
        echo: '25 languages, even in one sentence',
        /**
         * Resultado real del reconocedor de Apple en en-US (25-09-2026), por el
         * mismo método con el que se obtuvo el ejemplo español («depploy del
         * Back and and Get Have»): la frase sintetizada con `say -v Samantha` y
         * transcrita con `echo --transcribe <aiff> en-US` (motor Apple). No es
         * una persona dictando en macOS; si alguien lo dicta de verdad y sale
         * otra cosa, se cambia por eso.
         */
        nota: '“the demo with Iñaki is on jueves”, not “the demo with Vineke is on Juebes”.',
      },
      {
        criterio: 'Formatting for each app',
        macos: 'Always the same',
        echo: 'Paragraphs in email, short in chat',
      },
    ],
    cierre: {
      concesion: 'If you dictate the odd sentence and Mac dictation does the job, stick with it.',
      afirmacion: 'echo is for when you dictate whole paragraphs and you’re tired of fixing them afterwards.',
    },
  },

  privacidad: {
    rotulo: 'What leaves your Mac, and what doesn’t',
    principal:
      'Your voice never leaves your Mac. If you use polishing, the text goes to your own Claude or ChatGPT account. Set “Use AI” to “Never” in Settings and the text doesn’t leave either. What you dictate never goes through our servers, and we don’t keep it.',
  },

  contacto: {
    texto: 'Questions, or something not working? ',
    boton: 'Email us',
    destino: 'hola@make-algo.com',
    asunto: 'echo',
  },

  preguntas: {
    rotulo: 'Questions',
    lista: [
      {
        p: 'How much does it cost?',
        r: 'The trial is the full app for 14 days, no card needed. After that it’s €12 a year or €3 a month, VAT included, for up to three Macs. You subscribe from “License…” in echo’s menu, and that’s also where you switch plans or cancel.',
      },
      {
        p: 'Do I need to pay for Claude?',
        r: 'Not to dictate. For polishing, echo uses the subscription you already have: Claude Pro or Max, or ChatGPT Plus. Without one, echo transcribes on your Mac and pastes the text as it comes, and you can still say “new paragraph” or “new line” as you dictate.',
      },
      {
        p: 'What if Claude fails or I’m offline?',
        r: 'The raw transcript gets pasted and the menu tells you why. You don’t lose what you dictated.',
      },
      {
        p: 'Can I dictate without the whole office hearing me?',
        r: 'Yes: whisper. Hold the key and whisper, no need to lean into the mic. In our tests, whispering misses about 8 words in 100, against 4 at normal volume, and polishing fixes a good share of those.',
      },
    ],
  },

  meta: {
    titulo: 'echo, dictation for Mac that writes it clean',
    descripcion:
      'echo, dictation for Mac: you talk and the text appears written and punctuated where you were. Local transcription, polished by your Claude or ChatGPT.',
    nombre: 'echo, dictation for Mac',
    ogImageAlt: 'echo, dictation for Mac that writes it clean',
  },

  video: {
    titulo: 'Video: echo in Mail, Slack and Notion (45 s)',
    reproducir: 'Play the video, with sound',
    descripcion:
      'echo video: an email is dictated in Mail with filler words and a correction, and it appears written clean; then a Slack message, a list in Notion and an email that echo writes from an instruction.',
  },

  imagenes: {
    pildoraEscuchando: 'The echo pill listening, with the voice waveform and the counter at 0:07.',
    pildoraPuliendo:
      'The echo pill with the terracotta waveform, a sparkles icon and the text “Polishing with Claude…”.',
  },

  pie: {
    linea: 'echo, dictation for Mac. An app by Make Algo SL.',
    descargar: 'Download',
    avisoLegal: 'Legal notice',
    condiciones: 'Terms',
    privacidad: 'Privacy',
  },

  saltar: 'Skip to content',

  correccion: {
    capaSucia: 'raw dictation · unedited',
    capaLimpia: 'pasted into your app · already edited',
    insercion: 'and',
  },

  heroSucio: {
    segmentos: [
      { texto: 'um…', tachado: true },
      { texto: ' you talk and it’s written', tachado: false },
      { texto: ', like,', tachado: true },
      { texto: ' without the ums, ', tachado: false },
      { texto: 'and uh,', tachado: true },
      { texto: ' even when you mix English ', tachado: false },
      { texto: 'with French, no, sorry,', tachado: true },
      { insercion: true },
      { texto: ' Spanish', tachado: false },
    ],
  },
}
