export type QuickHelpCategory =
  | 'todas'
  | 'ya_actue'
  | 'trucos'
  | 'datos';

export interface QuickHelpItem {
  id: string;
  category: Exclude<QuickHelpCategory, 'todas'>;
  categoryLabel: string;
  question: string;
  shortAnswer: string;
  steps: string[];
}

export const QUICK_HELP_CATEGORIES: {
  id: QuickHelpCategory;
  label: string;
}[] = [
  {id: 'todas', label: 'Todas las dudas'},
  {id: 'ya_actue', label: 'Si ya actuaste'},
  {id: 'trucos', label: 'Engaños frecuentes'},
  {id: 'datos', label: 'Tus datos y móvil'},
];

export const QUICK_HELP_ITEMS: QuickHelpItem[] = [
  {
    id: 'bizum_inverso',
    category: 'trucos',
    categoryLabel: 'Engaños frecuentes',
    question: '¿Qué es un «Bizum inverso» y cómo se evita?',
    shortAnswer:
      'Es cuando alguien dice que te va a pagar una venta o un premio, pero en realidad te envía una solicitud para que tú le pagues a él.',
    steps: [
      'Cuando te pagan por Bizum de verdad, el dinero entra solo en tu cuenta sin tener que aceptar ningún cobro.',
      'Si el aviso en tu banco pone «solicitud de dinero» o «autorizar pago», pulsa rechazar enseguida.',
    ],
  },
  {
    id: 'ya_di_tarjeta',
    category: 'ya_actue',
    categoryLabel: 'Si ya actuaste',
    question: '¿Qué hago si ya he dado mi tarjeta o he hecho un pago?',
    shortAnswer:
      'Actúa cuanto antes llamando a tu banco para bloquear la tarjeta y evitar nuevos cargos.',
    steps: [
      'Llama inmediatamente al teléfono oficial que aparece detrás de tu tarjeta bancaria (no al número de ningún SMS).',
      'Pide bloquear o anular la tarjeta y revisa los últimos movimientos de tu cuenta.',
      'Haz capturas de pantalla de los mensajes, guarda el justificante y presenta denuncia en la policía.',
    ],
  },
  {
    id: 'ya_di_dni',
    category: 'ya_actue',
    categoryLabel: 'Si ya actuaste',
    question: '¿Qué hago si envié una foto de mi DNI?',
    shortAnswer:
      'Pueden usar esa foto para hacerse pasar por ti al contratar líneas o créditos, así que conviene dejar constancia.',
    steps: [
      'No envíes más documentos ni selfies a esa persona.',
      'Acude a la Policía Nacional o Guardia Civil para poner una denuncia preventiva con las capturas de la conversación.',
      'Vigila los movimientos de tu banco y desconfía si te llegan cartas o cobros de empresas que no conoces.',
    ],
  },
  {
    id: 'pinche_enlace',
    category: 'ya_actue',
    categoryLabel: 'Si ya actuaste',
    question: '¿Qué pasa si pulsé el enlace pero NO escribí ningún dato?',
    shortAnswer:
      'Si cerraste la página enseguida sin escribir contraseñas ni descargar archivos, el riesgo suele ser mucho menor.',
    steps: [
      'Cierra la pestaña del navegador y no vuelvas a abrir el enlace.',
      'Comprueba que no se haya descargado ningún archivo ni instalado ninguna aplicación nueva en el móvil.',
      'Si tienes dudas, llama gratis al 017 de INCIBE (en España) para quedarte tranquilo.',
    ],
  },
  {
    id: 'dgt_hacienda',
    category: 'trucos',
    categoryLabel: 'Engaños frecuentes',
    question: '¿Cómo sé si una multa de la DGT o un aviso de Hacienda es falso?',
    shortAnswer:
      'Ni Tráfico (DGT) ni Hacienda cobran multas ni devuelven impuestos mediante enlaces de SMS o WhatsApp.',
    steps: [
      'Las páginas oficiales de la administración en España terminan siempre en «.gob.es» o en su dominio oficial «.es».',
      'Si quieres comprobar si tienes una multa o notificación real, entra tú en la web oficial o en la app MiDGT.',
    ],
  },
  {
    id: 'hilo_banco',
    category: 'datos',
    categoryLabel: 'Tus datos y móvil',
    question: '¿Un SMS falso puede aparecer dentro de los mensajes reales de mi banco?',
    shortAnswer:
      'Sí. Hay engaños que falsifican el nombre del remitente para colarse en la misma conversación donde tu banco te manda avisos reales.',
    steps: [
      'No te fíes solo porque el SMS esté junto a mensajes anteriores auténticos de tu banco.',
      'Si te pide pulsar un enlace urgente o escribir claves, cierra el SMS y entra directamente en la app oficial de tu banco.',
    ],
  },
  {
    id: 'qr_calle',
    category: 'trucos',
    categoryLabel: 'Engaños frecuentes',
    question: '¿Es peligroso escanear un código QR en la calle o en un parquímetro?',
    shortAnswer:
      'Puede serlo si alguien ha pegado una pegatina con un código QR falso encima del original para llevarte a una web de pago falsa.',
    steps: [
      'Fíjate antes de escanear si parece una pegatina pegada encima del cartel original.',
      'Al abrirse la página, comprueba que la dirección web sea exactamente la oficial antes de escribir tu tarjeta.',
    ],
  },
  {
    id: 'familiar_numero_nuevo',
    category: 'trucos',
    categoryLabel: 'Engaños frecuentes',
    question: 'Me escribe mi hijo o un familiar desde un número nuevo pidiendo dinero.',
    shortAnswer:
      'Es una estafa muy frecuente por WhatsApp: suplantan a un hijo diciendo que se le ha roto el móvil y necesita un pago urgente.',
    steps: [
      'Antes de enviar un euro, llama por teléfono al número de siempre de tu familiar.',
      'Si insiste en que no puede hablar por teléfono o pide mucha prisa, no hagas ninguna transferencia ni Bizum.',
    ],
  },
  {
    id: 'trabajo_facil',
    category: 'trucos',
    categoryLabel: 'Engaños frecuentes',
    question: '¿Qué pasa con las ofertas de ganar dinero dando «me gusta» o tareas desde el móvil?',
    shortAnswer:
      'Al principio pueden pagarte unos pocos euros para ganar tu confianza y después pedirte ingresar dinero propio para «desbloquear» más ganancias.',
    steps: [
      'Ningún trabajo serio exige que tú pongas dinero de tu bolsillo para poder cobrar.',
      'Bloquea el contacto y no hagas ningún ingreso ni compartas datos bancarios.',
    ],
  },
  {
    id: 'instale_app',
    category: 'datos',
    categoryLabel: 'Tus datos y móvil',
    question: '¿Qué hago si instalé una aplicación porque me lo pidió un supuesto técnico?',
    shortAnswer:
      'Las aplicaciones de control remoto permiten que otra persona vea y maneje tu pantalla a distancia.',
    steps: [
      'Desconecta el Wi-Fi y los datos del móvil o apaga el ordenador enseguida.',
      'Desinstala esa aplicación o pide ayuda presencial a un familiar o tienda de confianza para revisarlo.',
      'Cambia tus contraseñas desde otro dispositivo seguro y avisa a tu banco si abriste tu cuenta delante de ellos.',
    ],
  },
];
