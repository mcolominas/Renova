export const form = {
  label: "Formulario de solicitud de presupuesto",
  fields: {
    name: {
      label: "Nombre",
      placeholder: "Tu nombre",
    },
    phone: {
      label: "Teléfono",
      placeholder: "600 000 000",
    },
    email: {
      label: "Correo electrónico",
      placeholder: "tu@correo.com",
    },
    city: {
      label: "Localidad",
      placeholder: "Esplugues de Llobregat",
    },
    projectType: {
      label: "Tipo de proyecto",
      placeholder: "Selecciona un tipo de proyecto",
      options: [
        { value: "integral", label: "Reforma integral" },
        { value: "kitchen", label: "Reforma de cocina" },
        { value: "bathroom", label: "Reforma de baño" },
        { value: "partial", label: "Reforma parcial" },
        { value: "other", label: "Otro tipo de proyecto" },
      ],
    },
    description: {
      label: "Descripción del proyecto",
      hint: "(opcional)",
      placeholder: "Cuéntanos tu idea...",
    },
  },
  privacyPrefix: "Acepto la",
  privacyLink: "política de privacidad",
  privacySuffix: ".",
  note: "Te contactaremos en menos de 24 horas laborables.",
  submit: "Solicitar presupuesto",
};
