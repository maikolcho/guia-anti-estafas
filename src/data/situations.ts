export type SituationId =
  | 'mensaje'
  | 'llamada'
  | 'dinero'
  | 'paquete'
  | 'soporte'
  | 'administracion'
  | 'compraventa'
  | 'otro';

export type AnswerValue = 'si' | 'no' | 'no_seguro';

export interface ChecklistQuestion {
  id: string;
  question: string;
  helper: string;
  cautionTitle: string;
  cautionReason: string;
}

export interface SituationDefinition {
  id: SituationId;
  title: string;
  shortDescription: string;
  exampleHint: string;
  specificAdvice: string;
  questions: ChecklistQuestion[];
}

export const SITUATIONS: SituationDefinition[] = [
  {
    id: 'mensaje',
    title: 'Mensaje o SMS',
    shortDescription: 'Un SMS, WhatsApp o correo que no esperabas.',
    exampleHint: 'Ejemplo: aviso del banco, cuenta bloqueada o cargo raro.',
    specificAdvice:
      'No respondas al mensaje ni uses el enlace que incluye. Aunque aparezca dentro del mismo hilo de mensajes reales de tu banco, entra tú directamente en su aplicación o llama al teléfono oficial.',
    questions: [
      {
        id: 'msg_prisa',
        question: '¿El mensaje mete mucha prisa o amenaza con un problema grave si no actúas hoy?',
        helper: 'Por ejemplo: «tu cuenta se cerrará en 24 horas» o «tienes un cargo urgente».',
        cautionTitle: 'Mucha prisa o amenaza',
        cautionReason:
          'Los engaños suelen meter miedo o prisa para que actúes sin tiempo para pensar ni preguntar a nadie.',
      },
      {
        id: 'msg_enlace',
        question: '¿Incluye un enlace web para pulsar o un archivo para descargar?',
        helper: 'Por ejemplo, una dirección web acortada o rara para «confirmar tus datos».',
        cautionTitle: 'Enlace o archivo inesperado',
        cautionReason:
          'Pulsar enlaces en mensajes inesperados puede llevarte a páginas falsas diseñadas para copiar tus claves.',
      },
      {
        id: 'msg_claves',
        question: '¿Te pide escribir contraseñas, el PIN, datos de tu tarjeta o un código de SMS?',
        helper: 'Las empresas y bancos reales nunca piden tus claves completas ni códigos secretos.',
        cautionTitle: 'Petición de claves o datos bancarios',
        cautionReason:
          'Ninguna entidad seria te pedirá contraseñas, el número secreto ni códigos de confirmación por mensaje.',
      },
      {
        id: 'msg_remitente',
        question: '¿Llega desde un número desconocido, un correo extraño o sin tu nombre real?',
        helper: 'Por ejemplo, un saludo genérico como «Estimado cliente» o un remitente raro.',
        cautionTitle: 'Remitente extraño o genérico',
        cautionReason:
          'Los mensajes masivos de engaño suelen llegar desde números privados o direcciones de correo que no coinciden con la empresa oficial.',
      },
      {
        id: 'msg_inesperado',
        question: '¿Es un aviso sobre algo que tú no habías pedido ni estabas esperando?',
        helper: 'Por ejemplo, un cargo, una suscripción o un premio que no recuerdas haber solicitado.',
        cautionTitle: 'Aviso que no esperabas',
        cautionReason:
          'Cuando un aviso llega por sorpresa sobre algo que no has hecho, es muy habitual que sea un gancho para que pulses.',
      },
    ],
  },
  {
    id: 'llamada',
    title: 'Llamada',
    shortDescription: 'Alguien te llama por sorpresa diciendo ser de una empresa o familiar.',
    exampleHint: 'Ejemplo: falso banco, compañía de luz o familiar en apuros.',
    specificAdvice:
      'Cuelga con tranquilidad si notas presión o dudas. Busca tú el teléfono oficial de la entidad o llama directamente al número habitual de tu familiar para comprobarlo.',
    questions: [
      {
        id: 'call_identidad',
        question: '¿Dice llamar de tu banco, la policía, una empresa de luz o un familiar desde un número nuevo?',
        helper: 'Los estafadores pueden imitar nombres de empresas o fingir ser un conocido.',
        cautionTitle: 'Llamada de supuesta entidad o número nuevo',
        cautionReason:
          'Es muy fácil hacerse pasar por un empleado o un familiar usando otro teléfono. Conviene comprobarlo colgando y llamando tú.',
      },
      {
        id: 'call_codigo',
        question: '¿Te pide que le dictes un código que acaba de llegar a tu móvil o tus claves?',
        helper: 'Pueden decir que es «para cancelar un cargo» o «verificar tu identidad».',
        cautionTitle: 'Te pide códigos del móvil o claves',
        cautionReason:
          'Si das un código que te llega por SMS, otra persona puede autorizar pagos o entrar en tu cuenta bancaria.',
      },
      {
        id: 'call_prisa',
        question: '¿Insiste en que no cuelgues, en que es muy urgente o en que no se lo cuentes a nadie?',
        helper: 'A veces piden secreto o te hablan con tono nervioso para que no consultes con tu familia.',
        cautionTitle: 'Presión para no colgar o guardar secreto',
        cautionReason:
          'Quien intenta engañar evita que cuelgues y pidas opinión a alguien de confianza.',
      },
      {
        id: 'call_dinero',
        question: '¿Te pide mover dinero a «otra cuenta segura», hacer un Bizum o dar datos de tu tarjeta?',
        helper: 'Un banco real nunca te pide mover tu dinero a otra cuenta por seguridad.',
        cautionTitle: 'Petición de mover dinero o dar tarjeta',
        cautionReason:
          'Tu banco ya protege tu cuenta; nunca te pedirá transferir dinero ni hacer pagos por teléfono.',
      },
      {
        id: 'call_instalar',
        question: '¿Te pide instalar una aplicación en el móvil o en el ordenador para «ayudarte»?',
        helper: 'Aplicaciones de control remoto permiten ver tu pantalla desde lejos.',
        cautionTitle: 'Pide instalar programas de control remoto',
        cautionReason:
          'Si instalas un programa para que vean tu pantalla, pueden manejar tu móvil o entrar en tu banco.',
      },
    ],
  },
  {
    id: 'dinero',
    title: 'Solicitud de dinero',
    shortDescription: 'Alguien pide un pago, transferencia, Bizum o tarjetas regalo.',
    exampleHint: 'Ejemplo: hijo con móvil roto, Bizum inverso o pago urgente.',
    specificAdvice:
      'No envíes dinero, no aceptes solicitudes de Bizum ni compres tarjetas regalo bajo presión. Habla en persona o llama por el número de siempre antes de hacer cualquier pago.',
    questions: [
      {
        id: 'money_urgente',
        question: '¿Pide el dinero con mucha urgencia diciendo que es una emergencia?',
        helper: 'Por ejemplo: «tengo el móvil roto y necesito pagar esto ya».',
        cautionTitle: 'Urgencia extrema por un pago',
        cautionReason:
          'La falsa emergencia busca que pagues antes de poder hablar con esa persona por su teléfono habitual.',
      },
      {
        id: 'money_raro',
        question: '¿Te pide pagar de una forma poco habitual, como tarjetas regalo, criptomonedas o efectivo por correo?',
        helper: 'Las empresas serias y administraciones nunca piden tarjetas regalo de tiendas.',
        cautionTitle: 'Forma de pago poco habitual',
        cautionReason:
          'Las tarjetas regalo o transferencias inmediatas a desconocidos son imposibles de recuperar una vez enviadas.',
      },
      {
        id: 'money_identidad',
        question: '¿La persona dice ser un conocido pero escribe desde un número distinto y no quiere hablar por voz?',
        helper: 'Suelen poner excusas como «el micrófono no funciona» o «estoy en una reunión».',
        cautionTitle: 'Evita hablar por voz desde su número de siempre',
        cautionReason:
          'Quien suplanta a un familiar evita llamar o enviar notas de voz claras para que no reconozcas que es otra persona.',
      },
      {
        id: 'money_premio',
        question: '¿Te pide pagar una pequeña cantidad primero para poder recibir un premio, herencia o ayuda?',
        helper: 'Prometen una gran ganancia a cambio de un pago previo por gastos o impuestos.',
        cautionTitle: 'Pago previo para cobrar algo',
        cautionReason:
          'Ningún premio real o ayuda pública exige adelantar dinero para poder cobrarlo.',
      },
      {
        id: 'money_secreto',
        question: '¿Te pide que hagas el pago sin contárselo a tu familia o al personal del banco?',
        helper: 'Pueden decir que es una sorpresa o que «en el banco te pondrán pegas».',
        cautionTitle: 'Petición de silencio o secreto',
        cautionReason:
          'Pedir que no hables con nadie es una señal muy clara de que quieren evitar que alguien te advierta a tiempo.',
      },
    ],
  },
  {
    id: 'administracion',
    title: 'Multas, Hacienda o ayudas',
    shortDescription: 'Un aviso de tráfico (DGT), impuestos, Seguridad Social o becas.',
    exampleHint: 'Ejemplo: multa pendiente con descuento o devolución de Hacienda.',
    specificAdvice:
      'Ni Tráfico (DGT), ni Hacienda ni la Seguridad Social envían enlaces por SMS para pagar multas o cobrar devoluciones. Entra tú directamente en su sede oficial terminada en «.gob.es».',
    questions: [
      {
        id: 'adm_enlace',
        question: '¿Te llega un SMS o correo con un enlace para pagar una multa o pedir una devolución?',
        helper: 'La DGT y Hacienda no cobran multas ni ingresan dinero mediante enlaces de SMS.',
        cautionTitle: 'Enlace oficial por SMS o correo',
        cautionReason:
          'Los organismos públicos no mandan enlaces de pago urgente por mensaje de texto.',
      },
      {
        id: 'adm_web',
        question: '¿La dirección web del mensaje no termina exactamente en «.gob.es» o «.es» oficial?',
        helper: 'Por ejemplo, mezcla palabras como «dgt-pago.top» o «hacienda-devolucion.com».',
        cautionTitle: 'Página web fuera del dominio oficial',
        cautionReason:
          'Las webs falsas copian los logos oficiales pero usan direcciones distintas para quedarse con tu tarjeta.',
      },
      {
        id: 'adm_recargo',
        question: '¿Amenaza con embargos, pérdida de puntos o un recargo inmediato si no pagas hoy?',
        helper: 'Buscan que entres rápido por miedo a pagar más dinero.',
        cautionTitle: 'Amenaza de recargo o embargo urgente',
        cautionReason:
          'Las notificaciones administrativas reales tienen plazos legales y no se resuelven en unas horas por SMS.',
      },
      {
        id: 'adm_tarjeta',
        question: '¿Te pide introducir tu tarjeta bancaria o tus claves para «recibir un reembolso o ayuda»?',
        helper: 'Para ingresarte una devolución nunca hace falta dar los datos de una tarjeta.',
        cautionTitle: 'Pide tarjeta bancaria para cobrar',
        cautionReason:
          'Si un supuesto organismo te pide el número de tarjeta y el código trasero para pagarte, intentan cobrarte a ti.',
      },
      {
        id: 'adm_texto',
        question: '¿El mensaje tiene faltas de ortografía, frases raras o no lleva tus datos reales?',
        helper: 'Por ejemplo, espacios extraños o no indica tu matrícula ni tu nombre.',
        cautionTitle: 'Texto genérico o mal escrito',
        cautionReason:
          'Muchas campañas masivas de engaño tienen fallos de redacción y no incluyen tus datos reales.',
      },
    ],
  },
  {
    id: 'paquete',
    title: 'Paquete',
    shortDescription: 'Un aviso sobre una entrega pendiente, aduanas o falta de dirección.',
    exampleHint: 'Ejemplo: SMS de mensajería pidiendo pocos euros o actualizar datos.',
    specificAdvice:
      'No pagues tasas desde enlaces de SMS. Entra directamente en la tienda donde compraste o en la web oficial de la empresa de reparto escribiendo tú su dirección.',
    questions: [
      {
        id: 'pkg_no_esperado',
        question: '¿Te avisan de un paquete cuando tú no has comprado nada ni esperas ningún envío?',
        helper: 'Si nadie te ha dicho que te envía algo, desconfía del aviso.',
        cautionTitle: 'Aviso de envío que no esperabas',
        cautionReason:
          'Los avisos falsos de paquetes se envían a miles de teléfonos al azar esperando que alguien pique.',
      },
      {
        id: 'pkg_pago',
        question: '¿Te piden pagar una pequeña cantidad (1 €, 2 € o gastos de aduana) mediante un enlace?',
        helper: 'Usan cantidades pequeñas para que parezca inofensivo meter tu tarjeta.',
        cautionTitle: 'Cobro pequeño mediante enlace',
        cautionReason:
          'El objetivo no son esos pocos euros, sino quedarse con los datos de tu tarjeta bancaria o suscribirte a cobros ocultos.',
      },
      {
        id: 'pkg_enlace',
        question: '¿La dirección web del mensaje tiene letras raras o no coincide con la empresa oficial?',
        helper: 'Por ejemplo, mezcla palabras como «correos-entrega-es.com» o enlaces muy largos.',
        cautionTitle: 'Dirección web sospechosa',
        cautionReason:
          'Las empresas de transporte usan siempre su web oficial y no páginas creadas con nombres parecidos.',
      },
      {
        id: 'pkg_datos',
        question: '¿Te piden volver a escribir tu dirección completa junto con los datos de tu tarjeta?',
        helper: 'Una empresa de mensajería no pide tarjeta bancaria solo para confirmar tu calle.',
        cautionTitle: 'Petición de tarjeta para confirmar dirección',
        cautionReason:
          'Si ya compraste un producto, el transporte ya está pagado y no necesita tu tarjeta de nuevo.',
      },
      {
        id: 'pkg_limite',
        question: '¿Dice que devolverán el paquete hoy mismo si no respondes enseguida?',
        helper: 'Intentan que entres rápido en el enlace sin revisar tus compras reales.',
        cautionTitle: 'Aviso de devolución inmediata',
        cautionReason:
          'La amenaza de perder el paquete busca que pulses el enlace antes de comprobar si de verdad compraste algo.',
      },
    ],
  },
  {
    id: 'compraventa',
    title: 'Compra o venta online',
    shortDescription: 'Un chollo increíble, alquiler o venta de segunda mano por internet.',
    exampleHint: 'Ejemplo: Bizum inverso al vender algo o pago por adelantado.',
    specificAdvice:
      'En webs de segunda mano no salgas de la aplicación para pagar ni envíes reservas antes de ver un alquiler. Al vender algo, si te llega un aviso de Bizum para «aceptar» y pagar, recházalo.',
    questions: [
      {
        id: 'cv_bizum_inverso',
        question: '¿Vas a cobrar una venta y te piden «aceptar una solicitud de Bizum» para recibir el dinero?',
        helper: 'Cuidado: aceptar una solicitud de dinero hace que seas tú quien envía el dinero.',
        cautionTitle: 'Posible Bizum inverso',
        cautionReason:
          'Cuando alguien te paga por Bizum tú recibes el dinero directamente sin tener que aceptar ni autorizar ningún pago.',
      },
      {
        id: 'cv_fuera_app',
        question: '¿Te piden seguir hablando por WhatsApp y pagar fuera de la tienda o aplicación oficial?',
        helper: 'Por ejemplo, mediante un enlace externo o una transferencia directa.',
        cautionTitle: 'Te sacan de la plataforma segura',
        cautionReason:
          'Si pagas fuera de la aplicación oficial pierdes toda la protección y pueden enviarte a una página falsa.',
      },
      {
        id: 'cv_chollo',
        question: '¿El precio es muchísimo más barato de lo normal o te dicen que hay mucha gente interesada?',
        helper: 'Se usa en pisos de alquiler o móviles muy baratos para que reserves rápido.',
        cautionTitle: 'Oferta demasiado buena con prisa',
        cautionReason:
          'Los precios muy por debajo del mercado con prisa por reservar son un gancho clásico para cobrar señales falsas.',
      },
      {
        id: 'cv_adelanto',
        question: '¿Te piden pagar una fianza o envío por adelantado antes de ver el piso o recibir nada?',
        helper: 'A veces ponen excusas como «estoy trabajando en el extranjero y te mando las llaves».',
        cautionTitle: 'Pago previo sin garantías',
        cautionReason:
          'Pagar reservas por adelantado sin ver el inmueble o sin protección oficial suele acabar en pérdida del dinero.',
      },
      {
        id: 'cv_dni',
        question: '¿Te piden enviar una foto de tu DNI por delante y por detrás antes de cerrar nada?',
        helper: 'Pueden usar tu documento para hacerse pasar por ti en otros engaños.',
        cautionTitle: 'Petición innecesaria de foto del DNI',
        cautionReason:
          'Con fotos de tu documento de identidad pueden suplantarte para estafar a otras personas o pedir créditos.',
      },
    ],
  },
  {
    id: 'soporte',
    title: 'Aviso de soporte técnico',
    shortDescription: 'Un mensaje en pantalla o llamada sobre virus, fallo grave o cuenta bloqueada.',
    exampleHint: 'Ejemplo: pantalla con alarma sonora o falso técnico llamando a casa.',
    specificAdvice:
      'Cierra la ventana del navegador o apaga el dispositivo unos segundos. No llames al teléfono que aparece en esa pantalla ni dejes que nadie entre en tu ordenador.',
    questions: [
      {
        id: 'sup_pantalla',
        question: '¿Ha aparecido de repente un aviso grande en la pantalla con pitidos o diciendo que tienes un virus?',
        helper: 'Suele bloquear la vista del navegador y mostrar un número al que llamar.',
        cautionTitle: 'Aviso alarmante repentino en pantalla',
        cautionReason:
          'Es una ventana falsa de internet para asustar. Ni Microsoft, ni Apple ni tu banco bloquean tu pantalla pidiendo que llames a un teléfono.',
      },
      {
        id: 'sup_llamada',
        question: '¿Te ha llamado alguien diciendo ser técnico de Microsoft, tu operadora o informática sin tú haberlo pedido?',
        helper: 'Los servicios técnicos reales no llaman por sorpresa para arreglar tu equipo.',
        cautionTitle: 'Llamada técnica que no solicitaste',
        cautionReason:
          'El soporte técnico oficial solo te atiende cuando tú abres una consulta o llamas primero.',
      },
      {
        id: 'sup_control',
        question: '¿Te piden instalar un programa o darte un código para controlar tu ordenador o móvil a distancia?',
        helper: 'Con ese acceso pueden ver tus carpetas, contraseñas y banca online.',
        cautionTitle: 'Acceso remoto a tu dispositivo',
        cautionReason:
          'Dar el control de tu pantalla a un desconocido pone en riesgo todas tus cuentas y archivos personales.',
      },
      {
        id: 'sup_pago',
        question: '¿Te piden pagar por una «limpieza», «licencia» o «desbloqueo urgente»?',
        helper: 'Suelen pedir tarjeta bancaria o transferencia para arreglar el supuesto fallo.',
        cautionTitle: 'Cobro por una falsa reparación',
        cautionReason:
          'Cobrar de inmediato por un problema que acaba de aparecer por sorpresa es una táctica habitual de engaño.',
      },
      {
        id: 'sup_banco',
        question: '¿Te piden abrir tu banco online mientras ellos miran para «comprobar que estás seguro»?',
        helper: 'En cuanto entras en tu banco, pueden intentar hacer transferencias sin que te des cuenta.',
        cautionTitle: 'Te piden abrir el banco delante de ellos',
        cautionReason:
          'Ningún técnico informático necesita que entres en tu cuenta bancaria para revisar tu ordenador o móvil.',
      },
    ],
  },
  {
    id: 'otro',
    title: 'Otro caso distinto',
    shortDescription: 'Trabajo fácil, código QR en la calle, premio, amistad online u otro aviso.',
    exampleHint: 'Comprobación general válida para cualquier tipo de engaño nuevo.',
    specificAdvice:
      'Aunque el engaño tenga una historia nueva (trabajo fácil, código QR, premio o relación por internet), nunca envíes dinero por adelantado ni metas datos bancarios en páginas desconocidas.',
    questions: [
      {
        id: 'oth_oferta',
        question: '¿Te prometen dinero fácil, un premio inesperado o ganancias rápidas sin esfuerzo?',
        helper: 'Por ejemplo: ganar dinero dando «me gusta» a vídeos o cobrando un sorteo en el que no participaste.',
        cautionTitle: 'Promesa de dinero fácil o premio',
        cautionReason:
          'Las ofertas de dinero fácil o premios sorpresa suelen pedirte primero un pequeño pago que luego va aumentando.',
      },
      {
        id: 'oth_prisa',
        question: '¿Te meten prisa para que decidas hoy mismo o te piden no comentarlo con tu familia?',
        helper: 'Los engaños de todo tipo buscan aislarte y evitar que pidas una segunda opinión.',
        cautionTitle: 'Prisa o petición de silencio',
        cautionReason:
          'Cualquier propuesta seria puede esperar a que la consultes con calma con alguien de confianza.',
      },
      {
        id: 'oth_pago_previo',
        question: '¿Te piden pagar algo antes, comprar tarjetas regalo o escanear un código QR para pagar?',
        helper: 'Cuidado también con pegatinas QR pegadas en parquímetros o carteles de la calle.',
        cautionTitle: 'Pago previo o código QR sospechoso',
        cautionReason:
          'Pagar por adelantado o meter tu tarjeta tras escanear un QR público puede llevarte a una página falsa.',
      },
      {
        id: 'oth_datos',
        question: '¿Te piden datos personales sensibles como tu DNI, contraseñas, códigos de SMS o tarjeta?',
        helper: 'Nunca envíes fotos de documentos ni claves a desconocidos por internet o teléfono.',
        cautionTitle: 'Petición de documentos o claves',
        cautionReason:
          'Con esos datos pueden suplantar tu identidad o acceder a tus cuentas bancarias.',
      },
      {
        id: 'oth_desconocido',
        question: '¿La persona o empresa no quiere verse en persona ni ofrece un teléfono oficial comprobable?',
        helper: 'Siempre ponen excusas si intentas verificar quiénes son por tu cuenta.',
        cautionTitle: 'Imposible verificar su identidad real',
        cautionReason:
          'Cuando alguien evita cualquier comprobación independiente, conviene detenerse y no seguir adelante.',
      },
    ],
  },
];

export type AssessmentLevel = 'alto' | 'precaucion' | 'bajo';

export interface MarkedSignal {
  question: ChecklistQuestion;
  answer: 'si' | 'no_seguro';
}

export interface EvaluationResult {
  level: AssessmentLevel;
  headline: string;
  summary: string;
  limitsNote: string;
  yesCount: number;
  unsureCount: number;
  noCount: number;
  ruleExplanation: string;
  markedSignals: MarkedSignal[];
}

export function evaluateChecklist(
  situation: SituationDefinition,
  answers: Record<string, AnswerValue>
): EvaluationResult {
  let yesCount = 0;
  let unsureCount = 0;
  let noCount = 0;
  const markedSignals: MarkedSignal[] = [];

  for (const q of situation.questions) {
    const ans = answers[q.id] ?? 'no_seguro';
    if (ans === 'si') {
      yesCount += 1;
      markedSignals.push({question: q, answer: 'si'});
    } else if (ans === 'no_seguro') {
      unsureCount += 1;
      markedSignals.push({question: q, answer: 'no_seguro'});
    } else {
      noCount += 1;
    }
  }

  let level: AssessmentLevel;
  let headline: string;
  let summary: string;
  let ruleExplanation: string;

  if (yesCount >= 2) {
    level = 'alto';
    headline = 'Varias señales habituales de posible engaño';
    summary =
      'Según tus respuestas, aparecen dos o más señales frecuentes en intentos de engaño. Lo más prudente es detenerse, no responder y comprobarlo por un canal oficial que busques tú.';
    ruleExplanation = `Regla aplicada: has marcado «Sí» en ${yesCount} señales de alerta (2 o más activan el aviso de cuidado alto).`;
  } else if (yesCount === 1 || unsureCount >= 2) {
    level = 'precaucion';
    headline = 'Conviene actuar con precaución antes de hacer nada';
    summary =
      'Has indicado al menos una señal de aviso o varias dudas sin aclarar. Antes de pulsar enlaces, contestar o pagar, tómate un momento para verificarlo por tu cuenta.';
    ruleExplanation = `Regla aplicada: has marcado «Sí» en ${yesCount} pregunta${yesCount === 1 ? '' : 's'} y «No estoy seguro» en ${unsureCount} (1 señal directa o 2 o más dudas activan el aviso de precaución).`;
  } else {
    level = 'bajo';
    headline =
      unsureCount === 1
        ? 'Solo una duda marcada, pero mantén la prudencia'
        : 'Ninguna señal marcada, pero mantén la prudencia';
    summary =
      'Con lo que has respondido no aparecen varias señales típicas. Aun así, un mensaje o llamada puede ser un engaño aunque parezca normal, por lo que conviene no compartir claves ni prisas.';
    ruleExplanation = `Regla aplicada: 0 respuestas «Sí» y ${unsureCount} «No estoy seguro» (menos de 2 dudas).`;
  }

  const limitsNote =
    'Importante: esta valoración es solo orientativa según tus respuestas. No puede confirmar si un mensaje o llamada es totalmente auténtico ni asegurar al 100 % que sea un fraude. Ante cualquier duda, pregunta a alguien de confianza o compruébalo directamente con la entidad.';

  return {
    level,
    headline,
    summary,
    limitsNote,
    yesCount,
    unsureCount,
    noCount,
    ruleExplanation,
    markedSignals,
  };
}
