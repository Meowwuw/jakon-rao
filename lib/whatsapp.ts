export const WHATSAPP_NUMBER = "51951177917";

export const getWhatsAppLink = (customMessage?: string) => {
  const defaultMessage = 
    "¡Hola Jakon Rao!\n\n" +
    "Estoy interesado/a en reservar un tratamiento de medicina ancestral. " +
    "Me gustaría recibir más información sobre:\n\n" +
    "• Tratamientos disponibles\n" +
    "• Fechas y duración\n" +
    "• Precios\n\n" +
    "Gracias ";
  
  const message = encodeURIComponent(customMessage || defaultMessage);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`;
};

export const WHATSAPP_MESSAGES = {
  reserva: 
    "¡Hola Jakon Rao! 👋\n\n" +
    "Estoy interesado/a en reservar un tratamiento de medicina ancestral. " +
    "Me gustaría recibir más información sobre:\n\n" +
    "• Tratamientos disponibles\n" +
    "• Fechas y duración\n" +
    "• Precios\n\n" +
    "Gracias ",
  
  consulta: 
    "¡Hola Jakon Rao! 👋\n\n" +
    "Me gustaría hacer una consulta sobre los tratamientos de medicina ancestral.\n\n" +
    "Gracias ",
  
  artesanias: 
    "¡Hola Jakon Rao! 👋\n\n" +
    "Estoy interesado/a en las artesanías tradicionales Shipibo-Konibo.\n\n" +
    "¿Podrían enviarme más información?\n\n" +
    "Gracias ",
  
  emergencia: 
    "¡Hola Jakon Rao! 👋\n\n" +
    "Necesito atención urgente. Por favor contáctenme lo antes posible.\n\n" +
    "Gracias"
};