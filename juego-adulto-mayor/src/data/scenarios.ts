export interface Scenario {
  id: number;
  phase: string;
  phaseNumber: number;
  phaseIcon: string;
  situation: string;
  optionA: string;
  optionB: string;
  correctOption: "A" | "B";
  feedback: string;
}

export const scenarios: Scenario[] = [
  {
    id: 1,
    phase: "El Idioma del Respeto Digital (Netiqueta)",
    phaseNumber: 1,
    phaseIcon: "💬",
    situation:
      "Estás escribiendo un correo o un mensaje en el grupo de chat porque necesitas ayuda. ¿Cómo lo escribes?",
    optionA: "¡¡¡NECESITO AYUDA AHORA MISMO!!!",
    optionB: "Hola a todos, necesito ayuda urgente por favor.",
    correctOption: "B",
    feedback:
      "¡NO GRITES! Evita escribir todo en MAYÚSCULAS en internet, ya que se interpreta como un grito. La claridad y las normas de cortesía garantizan una comunicación respetuosa.",
  },
  {
    id: 2,
    phase: "El Idioma del Respeto Digital (Netiqueta)",
    phaseNumber: 1,
    phaseIcon: "💬",
    situation:
      "En un foro o videollamada, alguien da una opinión con la que no estás de acuerdo. ¿Qué haces?",
    optionA:
      "Valoro su opinión, mantengo un lenguaje apropiado y fomento una comunicación respetuosa.",
    optionB: "Lo insulto frente a todos porque está equivocado.",
    correctOption: "A",
    feedback:
      "¡Exacto! Debe haber cero tolerancia al acoso o a los insultos. La empatía y valorar otras opiniones es vital, incluso si difieren de la tuya.",
  },
  {
    id: 3,
    phase: "El Idioma del Respeto Digital (Netiqueta)",
    phaseNumber: 1,
    phaseIcon: "💬",
    situation:
      "Tomaste una foto muy bonita en una reunión con tus amigos y quieres subirla a tus redes sociales. ¿Qué debes hacer primero?",
    optionA:
      "Publicar la foto inmediatamente y enviar cadenas de mensajes (Spam) a todos.",
    optionB:
      "Pedir permiso antes de divulgar información o fotos de otras personas.",
    correctOption: "B",
    feedback:
      "¡Excelente decisión! La privacidad y seguridad son fundamentales. Piensa un segundo antes de publicar y respeta los datos personales de los demás.",
  },
  {
    id: 4,
    phase: "El Idioma del Respeto Digital (Netiqueta)",
    phaseNumber: 1,
    phaseIcon: "💬",
    situation:
      "Estás enviando un trabajo de investigación por correo electrónico. ¿Qué detalle no debes olvidar?",
    optionA:
      "Cuidar estrictamente mi ortografía y dar crédito citando las fuentes que usé.",
    optionB:
      "Enviar el trabajo sin revisar cómo está escrito y sin decir de dónde saqué la información.",
    correctOption: "A",
    feedback:
      "¡Muy bien! Cuidar la ortografía para que el mensaje se comprenda fácilmente y citar las fuentes son reglas de oro en la claridad y forma.",
  },
  {
    id: 5,
    phase: "Nuestra Huella en Internet",
    phaseNumber: 2,
    phaseIcon: "👣",
    situation:
      "¿Qué pasa cuando visitamos una página web, buscamos recetas o usamos aplicaciones en el celular?",
    optionA:
      "Dejamos una marca, como al caminar por la arena. Ese conjunto de marcas es nuestra 'Huella Digital'.",
    optionB:
      "No pasa nada, internet borra todo automáticamente al apagar el teléfono.",
    correctOption: "A",
    feedback:
      "¡Así es! Cada paso que damos en internet, ya sea al buscar, comprar o socializar, cuenta una historia y deja un rastro.",
  },
  {
    id: 6,
    phase: "Nuestra Huella en Internet",
    phaseNumber: 2,
    phaseIcon: "👣",
    situation:
      "Saber desde qué ciudad te conectas a internet o a qué hora usas tu dispositivo, ¿qué tipo de huella es?",
    optionA: "Huella Activa (Lo que yo decido mostrar a mis amigos).",
    optionB: "Huella Pasiva (Lo que mi teléfono guarda en secreto).",
    correctOption: "B",
    feedback:
      "¡Correcto! Hay información que compartimos a propósito (fotos, comentarios), pero también hay datos que nuestro teléfono registra de fondo sin que nos demos cuenta.",
  },
  {
    id: 7,
    phase: "Nuestra Huella en Internet",
    phaseNumber: 2,
    phaseIcon: "👣",
    situation:
      "Vas a hacer un trámite por internet y quieres enviar una foto de tu carnet. ¿Qué precaución debes tener?",
    optionA:
      "Compartir fotos donde se vea mi nombre completo, firmas y códigos de barras.",
    optionB:
      "Evitar mostrar documentos completos, ya que extraños podrían hacerse pasar por mí.",
    correctOption: "B",
    feedback:
      "¡Muy bien detectado! Mostrar documentos personales con códigos o firmas es un grave riesgo de identidad.",
  },
  {
    id: 8,
    phase: "Nuestra Huella en Internet",
    phaseNumber: 2,
    phaseIcon: "👣",
    situation:
      "Te tomas una foto tomando café en la sala de tu casa. ¿Qué información oculta podría revelar esa foto?",
    optionA:
      "Etiquetas invisibles de ubicación y objetos de fondo como un recibo de luz que revelan dónde vivo.",
    optionB: "Solo muestra que me gusta el café, las fotos no revelan nada más.",
    correctOption: "A",
    feedback:
      "¡Exacto! Toda foto digital lleva 'etiquetas invisibles', y los pequeños descuidos en el fondo (como la vista de tu ventana) pueden revelar demasiada información.",
  },
  {
    id: 9,
    phase: "Su Escudo Protector (5 Pasos)",
    phaseNumber: 3,
    phaseIcon: "🛡️",
    situation:
      "Quieres empezar a proteger tu cuenta. ¿Cuáles son los primeros pasos de tu Escudo Protector?",
    optionA:
      "Revisar la privacidad ('El Candado') para que solo amigos vean mis fotos, y borrar mensajes muy antiguos ('El Borrador').",
    optionB:
      "Aceptar a cualquier persona como amigo y dejar todas mis fotos públicas.",
    correctOption: "A",
    feedback:
      "¡Perfecto! Asegurarte de que solo tu familia y amigos vean tus publicaciones y ocultar información privada antigua son grandes pasos.",
  },
  {
    id: 10,
    phase: "Su Escudo Protector (5 Pasos)",
    phaseNumber: 3,
    phaseIcon: "🛡️",
    situation:
      "Para completar tu Escudo Protector, ¿qué más deberías hacer con tu teléfono e identidad?",
    optionA:
      "Darle permiso de ubicación a todas las aplicaciones y nunca buscar mi nombre.",
    optionB:
      "Activar la verificación en dos pasos ('Doble Llave'), revisar permisos de apps ('El Portero') y buscar mi propio nombre en internet ('La Lupa').",
    correctOption: "B",
    feedback:
      "¡Felicidades, tu escudo está activado! Ponerle doble cerradura a tus cuentas y revisar qué sabe el teléfono de ti te mantendrá seguro.",
  },
];
