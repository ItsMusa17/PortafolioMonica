

window.PORTAFOLIO = {

  /* ---------------------------------------------------------------------
     DATOS GENERALES  (EDITAR si cambia algún dato)
     --------------------------------------------------------------------- */
  autor: {
    nombre: "Monica Isabel Lopez Alcocer",
    alias: "Mon_17",
    carrera: "Ingeniería en Tecnologías de la Información",
    asignatura: "CNO IV – Seguridad Informática",
    institucion: "Universidad Politécnica de San Luis Potosí",
    periodo: "Noveno Semestre",
    ubicacion: "San Luis Potosí, S.L.P.",
    correo: "Monicaetar@gmail.com",
    telefono: "+52 (440) 245 9187",
    foto: "assets/img/profile/yo.png",
    // EDITAR: si tienes repositorio público, escribe aquí la URL; si no, déjalo vacío ("").
    repositorio: ""
  },

  parciales: [
    {
      numero: 1,
      pagina: "parcial1.html",
      carpeta: "parcial1/",
      titulo: "Fundamentos de Ciberseguridad",
      resumen: "Conceptos base para proteger la información: confidencialidad, integridad, disponibilidad, riesgos, vulnerabilidades y ataques más comunes.",
      actividades: [
        {
          numero: 1,
          titulo: "Análisis de ciberataque",
          archivo: "actividad_1.html",
          descripcion: "En esta actividad se analiza el ciberataque sufrido por el Banco de Chile en 2018, en el que se utilizó malware como distracción mientras se realizaban transferencias fraudulentas mediante el sistema SWIFT por aproximadamente 10 millones de dólares.",
          publicada: true
        },
        {
          numero: 2,
          titulo: "Aqui empíeza mi portafolio",
          archivo: "actividad_2.html",
          descripcion: "Esta actividad consiste en crear y publicar la estructura inicial de un portafolio digital para la materia de Seguridad Informática. El sitio debe ser funcional, accesible y consistente.",
          publicada: true
        },
        {
          numero: 3,
          titulo: "No presiones Esc... todavia",
          archivo: "actividad_3.html",
          descripcion: "Esta actividad consiste en desarrollar y documentar un programa que registre eventos del teclado, almacenándolos en un archivo local con fecha y hora.",
          publicada: true
        },
        {
          numero: 4,
          titulo: "Una página demasiado convincente",
          archivo: "actividad_4.html",
          descripcion: "Esta actividad consiste en simular un ataque de phishing en un entorno controlado utilizando Social-Engineer Toolkit (SET), con el objetivo de analizar la captura de credenciales ficticias e identificar medidas para prevenir este tipo de amenazas.",
          publicada: true
        },
        {
          numero: 5,
          titulo: "El arte del engaño",
          archivo: "actividad_5.html",
          descripcion: "Análisis de un caso real de ingeniería social a partir de un video.",
          publicada: true
        }
      ]
    },
    {
      numero: 2,
      pagina: "parcial2.html",
      carpeta: "parcial2/",
      titulo: "Sistemas de Gestión de la Seguridad",
      resumen: "Políticas, controles y procedimientos que permiten administrar los riesgos y mantener protegida la información dentro de una organización.",
      actividades: [
         {
          numero: 13,
          titulo: "Red Team Report: Pentesting de My File Server 1",
          archivo: "actividad_13.html",
          descripcion: "Informe de pentesting (caja negra) sobre la máquina VulnHub \"My File Server: 1\": desde credenciales expuestas en el sitio web hasta escalada de privilegios a root mediante Dirty COW (CVE-2016-5195).",
          publicada: true
        },
        {
          numero: 14,
          titulo: "Ciberseguridad en una mirada",
          archivo: "actividad_14.html",
          descripcion: "Diseño de una infografía profesional en formato vertical que explica de forma visual y sintética un tema de ciberseguridad: qué es, qué riesgos implica y cómo se mitiga.",
          publicada: true
        }
      ]
    },
    {
      numero: 3,
      pagina: "parcial3.html",
      carpeta: "parcial3/",
      titulo: "Temas Actuales en Seguridad Informática",
      resumen: "Nuevas formas de ataque, riesgos presentes en internet y estrategias actuales para proteger dispositivos, redes y datos.",
      actividades: [
        {
          numero: 15,
          titulo: "La fotografía como testigo",
          archivo: "actividad_15.html",
          descripcion: "Análisis forense de metadatos: qué revela un documento de INTERPOL sobre quién lo creó, y cómo los datos EXIF de una fotografía delatan la cámara, la fecha e incluso la ubicación GPS exacta donde se tomó.",
          publicada: true
        },
        {
          numero: 16,
          titulo: "La verdad en los bits",
          archivo: "actividad_16.html",
          descripcion: "Adquisición forense bit a bit de una memoria USB con FTK Imager: elección del disco físico correcto, imagen Raw (dd) y verificación de integridad con hash MD5 y SHA-1, aplicado a un caso de fraude bancario.",
          publicada: true
        },
        {
          numero: 17,
          titulo: "La memoria del crimen",
          archivo: "actividad_17.html",
          descripcion: "Análisis forense de memoria volátil con Volatility sobre el caso OtterCTF: contraseña en texto claro, dirección IP, servidor remoto, correos y la cartera de Bitcoin de un ransomware, a partir de un solo volcado de RAM.",
          publicada: true
        },
        {
          numero: 18,
          titulo: "La huella digital",
          archivo: "actividad_18.html",
          descripcion: "Análisis forense de disco con Autopsy sobre el caso Hacking Case del NIST: verificación de integridad, sistema operativo, propietario registrado y el alias \"Mr. Evil\" vinculado al sospechoso Greg Schardt.",
          publicada: true
        },
        {
          numero: 19,
          titulo: "Los primeros minutos cuentan",
          archivo: "actividad_19.html",
          descripcion: "Adquisición de evidencia en caliente (live response) con cmd y PowerShell sobre dos equipos Windows 11: servicios, cuentas, conexiones de red y un script remoto ejecutado en memoria detectado en el historial de PowerShell.",
          publicada: true
        }
      ]
    }
  ]
};
