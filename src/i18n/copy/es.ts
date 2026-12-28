import type { Copy } from './types'

/**
 * Copy en español de la landing (MAK-82, propagada a la raíz en MAK-85).
 * Todo el texto visible de `/` sale de aquí.
 *
 * Reglas al tocar este fichero:
 * - El texto es de echo-launch y va literal. Ni una coma.
 * - Los espacios duros van como ` ` dentro de la cadena, no como entidad:
 *   así el texto es una sola cadena comparable y `scripts/verificar-copy.mjs`
 *   puede exigirlo literal.
 * - Donde la composición parte una frase en dos elementos (el cierre),
 *   la frase vive aquí entera y partida en trozos contiguos.
 *   Ninguna composición puede meter nada entre ellos: la comprobación de
 *   copy exige la frase seguida en el HTML generado.
 */
export const es: Copy = {
  demo: {
    ventana: {
      barra: 'Nuevo mensaje',
      para: { etiqueta: 'Para:', valor: 'equipo@' },
      asunto: { etiqueta: 'Asunto:', valor: 'Deploy de la semana' },
      cuerpo: 'Hacemos el deploy del backend en GitHub el jueves y lo comentamos en la daily.',
    },
    barra: {
      tecla: '⌥ espacio',
      grabando: 'Grabando',
      puliendo: 'Puliendo',
      unidad: 's',
      tiempos: ['0,0', '0,6', '1,2', '1,8', '1,8'],
    },
  },

  cabecera: {
    marca: 'echo',
    cta: 'Descargar echo',
    idioma: 'Idioma',
  },

  sugerenciaIdioma: {
    texto: 'Esta página también está en español.',
    cambiar: 'Ver en español',
    quedarse: 'Seguir en inglés',
  },

  apertura: {
    titular: [
      'Habla y aparece escrito sin muletillas,',
      'aunque mezcles español e inglés.',
    ],
    tagline: 'Dictado para Mac. Mantén una tecla, habla y suelta: el texto se pega donde estabas.',
    cta: 'Descargar echo',
    requisito: {
      aviso: [
        { dato: true, texto: '14 días gratis' },
        { dato: false, texto: ', luego 12 € al año o 3 € al mes.' },
      ],
      maquina: 'Mac con Apple Silicon y macOS 14 o posterior.',
    },
  },

  dondeSePega: {
    titulo: 'Se pega donde ya escribes',
    piezas: [
      { icono: 'gmail', etiqueta: 'Correo' },
      { icono: 'slack', etiqueta: 'Chat de equipo' },
      { icono: 'github', etiqueta: 'Issues y PRs' },
      { icono: 'vscode', etiqueta: 'Editor de código' },
      { icono: 'notion', etiqueta: 'Notas y documentos' },
      { icono: 'linear', etiqueta: 'Gestión de producto' },
    ],
    cuerpo: [
      { texto: 'En Ajustes le dices a la IA cómo escribir en cada app: «en Slack, minúsculas y sin punto final» o «en Linear, en inglés». Los nombres que suelen salir mal, como ', enfasis: false },
      { texto: 'make-algo', enfasis: true },
      { texto: ', los apuntas en el vocabulario.', enfasis: false },
    ],
  },

  velocidad: {
    filas: [
      { modo: 'Tecleando', ppm: '~40 palabras por minuto' },
      { modo: 'Hablando', ppm: '~150 palabras por minuto' },
    ],
    fuente: 'Medias de referencia: habla conversacional frente a tecleo de un adulto sin formación en mecanografía.',
  },

  pasos: {
    rotulo: 'Qué pasa cuando sueltas la tecla',
    lista: [
      {
        titulo: 'Se transcribe en tu Mac.',
        partes: [
          { dato: true, texto: 'Décimas de segundo,' },
          { dato: false, texto: ' sin conexión.' },
        ],
      },
      {
        titulo: 'Se pule con tu suscripción.',
        partes: [
          { dato: false, texto: 'Con Claude, de ' },
          { dato: true, texto: '1,5 a 2,5 segundos' },
          { dato: false, texto: '; con ChatGPT, de 3 a 5. Si prefieres, solo cuando haya muletillas.' },
        ],
      },
      {
        titulo: 'Se pega donde estabas.',
        partes: [{ dato: false, texto: 'En la app activa. Lo que tuvieras copiado vuelve al portapapeles.' }],
      },
    ],
  },

  comparativa: {
    titulo: 'En qué se diferencia echo del dictado del Mac',
    entradilla: 'El dictado de macOS es bueno y gratis. Estas cuatro cosas no las hace.',
    columnas: { criterio: 'Criterio', macos: 'Dictado de macOS', echo: 'echo' },
    filas: [
      {
        criterio: 'Muletillas y repeticiones',
        macos: 'Las transcribe tal cual',
        echo: 'Las quita',
      },
      {
        /**
         * Sustituye a «Puntuación · La dictas tú, palabra por palabra» (28-12-2026):
         * el dictado de macOS ya puntúa solo, también en español de España
         * (apple.com/macos/feature-availability, «Dictation: Auto-Punctuation»).
         */
        criterio: 'Rectificaciones',
        macos: 'Escribe «el martes, no, el jueves»',
        echo: 'Escribe «el jueves»',
      },
      {
        criterio: 'Idiomas mezclados',
        macos: 'Un idioma cada vez',
        echo: '25 idiomas, también mezclados',
        nota: '«deploy del backend en GitHub», no «depploy del Back and and Get Have».',
      },
      {
        criterio: 'Formato según la app',
        macos: 'No lo cambia',
        echo: 'Correo con párrafos, chat breve',
      },
    ],
    cierre: {
      concesion: 'Si dictas frases sueltas y el dictado del Mac te vale, quédate con él.',
      afirmacion: 'echo es para cuando dictas párrafos y te cansa editarlos después.',
    },
  },

  privacidad: {
    rotulo: 'Qué sale de tu Mac y qué no',
    principal:
      'Tu voz no sale nunca de tu Mac. Si usas el pulido, el texto va a tu propia cuenta de Claude o ChatGPT. Si en Ajustes pones «Usar la IA» en «Nunca», el texto tampoco sale. Lo que dictas no pasa por nuestros servidores y no lo guardamos.',
  },

  contacto: {
    texto: '¿Dudas o algo que no funciona? ',
    boton: 'Escríbenos',
    destino: 'hola@make-algo.com',
    asunto: 'echo',
  },

  preguntas: {
    rotulo: 'Preguntas',
    lista: [
      {
        p: '¿Cuánto cuesta?',
        r: 'La prueba dura 14 días, completa y sin tarjeta. Después son 12 € al año o 3 € al mes, IVA incluido, para hasta tres Macs. Te suscribes desde «Licencia…», en el menú de echo; ahí también cambias de plan o cancelas.',
      },
      {
        p: '¿Necesito pagar Claude?',
        r: 'Para dictar, no. Para el pulido vale la suscripción que ya tengas: Claude Pro o Max, o ChatGPT Plus. Sin ninguna, echo transcribe en tu Mac y pega el texto tal cual, y al dictar puedes seguir diciendo «punto y aparte» o «nueva línea».',
      },
      {
        p: '¿Y si falla Claude o no tengo conexión?',
        r: 'Se pega la transcripción en bruto y el menú te dice por qué. No pierdes el dictado.',
      },
      {
        p: '¿Puedo dictar sin que me oiga toda la oficina?',
        r: 'Sí: susurra. Mantén la tecla y susurra sin acercarte al micrófono. En nuestras pruebas, susurrando se escapan unas 8 palabras de cada 100, frente a 4 hablando normal, y el pulido corrige buena parte.',
      },
    ],
  },

  /**
   * Siempre «echo, dictado para Mac», en minúscula y con el descriptor: «echo» a
   * secas compite en búsqueda con el altavoz de Amazon, y la minúscula es el
   * logotipo y el nombre de la app en el Mac. Antes vivía en `site.ts`.
   */
  meta: {
    titulo: 'echo, dictado para Mac que escribe limpio',
    descripcion:
      'echo, dictado para Mac: hablas y el texto aparece escrito y puntuado donde estabas. Transcripción local y pulido con tu suscripción de Claude o ChatGPT.',
    nombre: 'echo, dictado para Mac',
    ogImageAlt: 'echo, dictado para Mac que escribe limpio',
  },

  video: {
    titulo: 'Vídeo: echo en Mail, Slack y Notion (43 s)',
    reproducir: 'Reproducir el vídeo, con sonido',
    descripcion:
      'Vídeo de echo: se dicta un correo en Mail con muletillas y una corrección, y aparece escrito limpio; después, un mensaje en Slack, una lista en Notion y un correo que echo redacta a partir de una instrucción.',
  },

  imagenes: {
    pildoraEscuchando: 'La píldora de echo escuchando, con la onda de voz y el contador en 0:07.',
    pildoraPuliendo:
      'La píldora de echo con la onda terracota, un icono de chispas y el texto «Puliendo con Claude…».',
  },

  pie: {
    linea: 'echo, dictado para Mac. Una app de Make Algo SL.',
    descargar: 'Descargar',
    avisoLegal: 'Aviso legal',
    condiciones: 'Condiciones',
    privacidad: 'Privacidad',
  },

  saltar: 'Saltar al contenido',

  correccion: {
    capaSucia: 'dictado en bruto · sin editar',
    capaLimpia: 'pegado en tu app · ya editado',
    insercion: 'e',
  },

  heroSucio: {
    segmentos: [
      { texto: 'eh…', tachado: true },
      { texto: ' hablas y aparece escrito', tachado: false },
      { texto: ', o sea,', tachado: true },
      { texto: ' sin muletillas, ', tachado: false },
      { texto: 'y eh,', tachado: true },
      { texto: ' aunque mezcles español ', tachado: false },
      { texto: 'y francés, no, perdona,', tachado: true },
      { insercion: true },
      { texto: ' inglés', tachado: false },
    ],
  },
}
