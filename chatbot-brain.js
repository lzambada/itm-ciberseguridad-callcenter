/**
 * Base de conocimientos y motor de respuestas en español
 * para el call center de Ingeniería en Ciberseguridad del ITM.
 */

export const INFOR_CONMUTADOR = {
  1: {
    titulo: "Información General y Duración",
    audioTexto: "La carrera de Ingeniería en Ciberseguridad en el Instituto Tecnológico de Mexicali tiene una duración de nueve semestres con un total de 260 créditos. Se imparte de forma presencial escolarizada. Su objetivo es formar ingenieros competentes para diseñar y operar la seguridad informática de las organizaciones, protegiéndolas de ciberamenazas.",
    texto: "La carrera de **Ingeniería en Ciberseguridad** (Clave `ICBS-2024-249`) dura **9 semestres** (4 años y medio) en modalidad **escolarizada** (presencial). Consta de **260 créditos** y el último semestre está dedicado a la **Residencia Profesional** en empresas o sector público."
  },
  2: {
    titulo: "Requisitos de Ingreso y Convocatorias",
    audioTexto: "Para ingresar, debes registrarte en la plataforma oficial AMBAR del tecnológico. La convocatoria suele abrir de febrero a junio de cada año. Los requisitos son CURP, fotografía digital, realizar el pago de preinscripción y subir tu documentación de bachillerato. Si tienes dudas, puedes escribir a admisiones arroba itmexicali punto edu punto emequis.",
    texto: "El proceso de preinscripción se realiza en línea a través de la **plataforma AMBAR** del ITM.\n\n**Requisitos principales:**\n* CURP oficial en PDF.\n* Correo electrónico activo personal.\n* Fotografía digital reciente.\n* Comprobante de pago del examen de admisión.\n* Constancia de estudios o certificado de bachillerato.\n\n**Fechas clave:** El registro para el ciclo de agosto a diciembre generalmente inicia en **febrero** y cierra a mediados de **junio**. Escribe a **admisiones@itmexicali.edu.mx** para asistencia."
  },
  3: {
    titulo: "Plan de Estudios y Materias",
    audioTexto: "La retícula incluye matemáticas, redes y asignaturas altamente especializadas como Análisis de Malware, Cómputo Forense, Criptografía, Auditoría de Seguridad, Pruebas de Intrusión e Inteligencia Artificial aplicada a la Ciberseguridad. Puedes consultar el mapa completo de materias en la pantalla derecha.",
    texto: "El plan de estudios abarca materias básicas de ingeniería y especializadas en seguridad informática:\n\n* **Ciberseguridad:** Fundamentos de Ciberseguridad, Análisis de Malware, Criptografía, Cómputo Forense, Pruebas de Intrusión (Pentesting), Inteligencia Artificial Aplicada.\n* **Sistemas y Redes:** Administración de Sistemas Operativos, Redes de Datos, Servicios Seguros de Internet, Redes Inalámbricas.\n* **Gestión y Legalidad:** Análisis y Gestión de Riesgos, Auditoría de Seguridad, Aspectos Legales y Éticos de la Ciberseguridad.\n* **Ciencias Básicas:** Cálculo Diferencial, Integral y Vectorial, Álgebra Lineal, Probabilidad y Estadística."
  },
  4: {
    titulo: "Perfil de Egreso y Campo Laboral",
    audioTexto: "Como egresado, podrás trabajar en cualquier organización diseñando políticas de seguridad, auditando sistemas, analizando malware, detectando vulnerabilidades y gestionando incidentes de seguridad para asegurar la continuidad de los negocios.",
    texto: "El egresado es un profesional capacitado para:\n\n* **Diseñar y operar** esquemas de seguridad informática en empresas privadas, instituciones financieras y dependencias gubernamentales.\n* **Detectar y responder** a ciberataques, incidentes y amenazas críticas.\n* Realizar **Auditorías de Seguridad** y evaluaciones de vulnerabilidad (Ethical Hacking).\n* Trabajar en **centros de operaciones de seguridad (SOC)**, análisis forense digital y desarrollo de software seguro."
  },
  5: {
    titulo: "Costos y Becas",
    audioTexto: "El costo de la preinscripción y ficha de examen ronda los mil doscientos pesos, y la reinscripción semestral aproximadamente tres mil pesos. Contamos con programas de becas institucionales y federales como Jóvenes Escribiendo el Futuro para apoyarte en tus estudios.",
    texto: "El Instituto Tecnológico de Mexicali maneja cuotas muy accesibles por ser una institución pública federal:\n\n* **Ficha de examen:** Aprox. **$1,200 MXN**.\n* **Reinscripción semestral:** Aprox. **$3,000 - $3,500 MXN**.\n* **Apoyos financieros:** Se tiene acceso a la beca federal *Jóvenes Escribiendo el Futuro*, becas alimentarias, becas por promedio, y convenios deportivos/culturales."
  },
  6: {
    titulo: "Contacto y Ubicación",
    audioTexto: "Nos ubicamos en Avenida Instituto Tecnológico, sin número, en la colonia Plutarco Elías Calles. El teléfono de atención es el 686 580 4980 y también nos encuentras en triple u punto itmexicali punto edu punto emequis. ¿Hay algo más en lo que te pueda ayudar?",
    texto: "**Ubicación Física:**\nAv. Instituto Tecnológico s/n, Colonia Plutarco Elías Calles, C.P. 21376, Mexicali, Baja California.\n\n**Canales de Atención:**\n* **Teléfono:** (686) 580-4980\n* **Sitio Web:** [www.itmexicali.edu.mx](https://www.itmexicali.edu.mx)\n* **Correo:** admisiones@itmexicali.edu.mx\n* **Horario de ventanillas:** Lunes a Viernes de 8:00 AM a 6:00 PM."
  }
};

const PALABRAS_CLAVE = [
  {
    keys: ["duracion", "semestres", "años", "tiempo", "creditos", "clave", "escolarizada", "modalidad", "presencial"],
    responseId: 1
  },
  {
    keys: ["requisito", "ingreso", "admision", "convocatoria", "ficha", "examen", "ambar", "inscribi", "fechas", "agosto", "junio", "documento", "curp"],
    responseId: 2
  },
  {
    keys: ["materia", "plan", "estudio", "reticula", "clases", "matematicas", "malware", "cripto", "forense", "pentesting", "hack", "ia", "inteligencia", "redes"],
    responseId: 3
  },
  {
    keys: ["egreso", "perfil", "trabajar", "empleo", "campo", "laboral", "puesto", "hacer", "habilidades", "capacidades"],
    responseId: 4
  },
  {
    keys: ["costo", "precio", "pago", "beca", "dinero", "apoyo", "semestre", "gratis", "inscripcion"],
    responseId: 5
  },
  {
    keys: ["contacto", "telefono", "ubicacion", "donde", "direccion", "correo", "mexicali", "calles", "pagina", "web", "mapa"],
    responseId: 6
  }
];

const SALUDOS = ["hola", "buenas", "buenos dias", "buenas tardes", "que tal", "saludos", "alo", "hi"];
const DESPEDIDAS = ["adios", "bye", "gracias", "seria todo", "hasta luego", "nos vemos", "terminar"];

export function buscarRespuesta(input) {
  const limpio = input.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  
  // Saludos
  for (const saludo of SALUDOS) {
    if (limpio === saludo || limpio.startsWith(saludo + " ")) {
      return {
        audioTexto: "Hola, bienvenido al centro de atención de la carrera de Ingeniería en Ciberseguridad del Tec de Mexicali. Puedes marcar del uno al seis en tu teclado digital para conocer sobre temas específicos, o bien preguntarme libremente sobre la carrera. ¿En qué te puedo asesorar hoy?",
        texto: "¡Hola! Bienvenido al centro de atención telefónica del ITM para la carrera de **Ingeniería en Ciberseguridad**.\n\nPuedes presionar los botones numéricos del conmutador virtual o hacerme preguntas directamente aquí. ¿Cómo puedo ayudarte?"
      };
    }
  }

  // Despedidas
  for (const desp of DESPEDIDAS) {
    if (limpio.includes(desp)) {
      return {
        audioTexto: "Muchas gracias por comunicarte con nosotros. Esperamos verte pronto como parte de la comunidad de cimarrones del Instituto Tecnológico de Mexicali. ¡Que tengas un excelente día!",
        texto: "Muchas gracias por comunicarte con el Centro de Atención del ITM. Esperamos verte pronto inscrito en la carrera de **Ingeniería en Ciberseguridad**. ¡Mucho éxito!"
      };
    }
  }

  // Búsqueda por palabras clave
  let puntajes = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
  let maxPuntaje = 0;
  let ganadorId = null;

  for (const item of PALABRAS_CLAVE) {
    for (const key of item.keys) {
      if (limpio.includes(key)) {
        puntajes[item.responseId] += 1;
      }
    }
  }

  for (const id in puntajes) {
    if (puntajes[id] > maxPuntaje) {
      maxPuntaje = puntajes[id];
      ganadorId = id;
    }
  }

  if (ganadorId && maxPuntaje > 0) {
    return INFOR_CONMUTADOR[ganadorId];
  }

  // Respuestas genéricas/fallback
  return {
    audioTexto: "Disculpa, no logré entender tu consulta. Recuerda que puedes presionar los botones numéricos del uno al seis en la pantalla para recibir información sobre duración, inscripciones, materias, egreso, costos o contacto.",
    texto: "Disculpe, no he comprendido del todo su pregunta sobre la carrera de Ciberseguridad.\n\nPuede utilizar el **teclado del conmutador (botones 1 a 6)** para obtener respuestas instantáneas sobre:\n1. Duración e Información General\n2. Requisitos y Convocatoria\n3. Plan de Estudios (Materias)\n4. Perfil de Egreso\n5. Costos y Becas\n6. Contacto y Ubicación"
  };
}
