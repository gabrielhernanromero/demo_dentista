import { ClienteConfig } from '@/types/config'

const dentistaGarcia: ClienteConfig = {
  slug: 'dentista-garcia',

  negocio: {
    nombre: 'Dr. Martín García Odontología',
    rubro: 'Odontología general y estética',
    slogan: 'Odontología estética y familiar en Palermo con más de 15 años de experiencia',
    descripcion:
      'Odontología estética y familiar en Palermo con más de 15 años de experiencia, atención sin dolor y turnos disponibles el mismo día.',
    diferencial:
      'Atendemos urgencias el mismo día, trabajamos con anestesia computarizada sin aguja visible y ofrecemos blanqueamiento profesional en una sola sesión. Financiación hasta 12 cuotas sin interés.',
    añosExperiencia: 15,
    dueno: 'Dr. Martín García',
    matricula: 'MN 48.312',
    especialidades: [
      'Odontología general',
      'Ortodoncia y alineadores',
      'Implantes dentales',
      'Estética dental',
      'Endodoncia',
    ],
  },

  contacto: {
    whatsapp: '5491156789012',
    email: 'turnos@drgarciaodontologia.com.ar',
    direccion: 'Thames 1456, Piso 2',
    ciudad: 'Buenos Aires',
    barrio: 'Palermo',
    horarios: 'Lun-Vie 9-20hs · Sáb 9-14hs',
    horarioUrgencias: 'Urgencias el mismo día por WhatsApp',
    obrasSociales: [
      'OSDE',
      'Swiss Medical',
      'Medicus',
      'IOMA',
      'PAMI',
      'Accord Salud',
      'Galeno',
      'Sancor Salud',
    ],
    redesSociales: {
      instagram: '@drgarcia.odontologia',
      facebook: 'facebook.com/drgarciaodontologia',
    },
  },

  marca: {
    colorPrimario: '#1B3A6B',
    colorSecundario: '#0F2444',
    colorAcento: '#4A9CC7',
    tieneLogo: false,
  },

  hero: {
    titulo: 'Tu sonrisa perfecta comienza con el dentista que no duele',
    subtitulo:
      'Odontología estética y familiar en Palermo. Turnos el mismo día, primera consulta sin cargo y financiación en cuotas.',
    ctaTexto: 'Sacar turno por WhatsApp',
    badgeDiferencial: 'Primera consulta GRATIS',
    mensajeWhatsapp: 'Hola, quiero sacar turno en Dr. García Odontología 🦷',
  },

  audiencia: {
    descripcion:
      'Pacientes en Palermo y CABA que postergan el dentista por miedo, costo o falta de turnos disponibles.',
    problemas: [
      '¿Hace meses que postergás el turno por miedo al dolor?',
      '¿No sabés cuánto va a costarte antes de entrar al consultorio?',
      '¿Llamás y te dicen que el próximo turno es en semanas?',
    ],
  },

  servicios: [
    {
      icono: 'Sun',
      titulo: 'Blanqueamiento dental',
      descripcion:
        'Blanqueamiento profesional en consultorio en una sola sesión de 60 min. Resultados inmediatos y duraderos.',
      precio: 'Desde $80.000 ARS',
      destacado: true,
    },
    {
      icono: 'AlignCenter',
      titulo: 'Ortodoncia con alineadores',
      descripcion:
        'Alineadores transparentes tipo Invisalign. Corregí tu sonrisa sin brackets metálicos.',
      precio: 'Desde $250.000 ARS',
    },
    {
      icono: 'Anchor',
      titulo: 'Implantes dentales',
      descripcion:
        'Implante de titanio con corona de porcelana. La solución definitiva para dientes perdidos.',
      precio: 'Desde $400.000 ARS',
    },
    {
      icono: 'Stethoscope',
      titulo: 'Odontología general',
      descripcion:
        'Consultas, caries, limpiezas, extracciones y endodoncias. Atención integral para toda la familia.',
      precio: 'Desde $15.000 ARS',
    },
    {
      icono: 'Star',
      titulo: 'Carillas de porcelana',
      descripcion:
        'Carillas ultrafinas que transforman tu sonrisa en pocas sesiones.',
      precio: 'Desde $120.000 ARS',
    },
    {
      icono: 'Search',
      titulo: 'Consulta y diagnóstico',
      descripcion:
        'Evaluación completa con radiografías digitales. Primera consulta sin cargo.',
      precio: 'GRATIS',
    },
  ],

  pasos: [
    {
      numero: 1,
      titulo: 'Sacar turno',
      descripcion:
        'Escribinos por WhatsApp y te damos turno en menos de 24 horas. Primera consulta completamente sin cargo.',
    },
    {
      numero: 2,
      titulo: 'Diagnóstico sin dolor',
      descripcion:
        'Te hacemos una evaluación completa con radiografías digitales. Te explicamos todo antes de empezar — sin sorpresas.',
    },
    {
      numero: 3,
      titulo: 'Tratamiento personalizado',
      descripcion:
        'Trabajamos con tecnología de última generación y anestesia computarizada. Sin dolor, sin miedo, a tu ritmo.',
    },
    {
      numero: 4,
      titulo: 'Tu nueva sonrisa',
      descripcion:
        'Te acompañamos en el seguimiento. Estamos disponibles por WhatsApp ante cualquier duda después del tratamiento.',
    },
  ],

  metricas: [
    { numero: '15', label: 'Años de experiencia' },
    { numero: '3000', label: 'Pacientes atendidos' },
    { numero: '8500', label: 'Tratamientos realizados' },
  ],

  faq: [
    {
      pregunta: '¿La primera consulta es realmente gratis?',
      respuesta:
        'Sí, 100% gratis y sin compromiso. Te hacemos una evaluación completa con radiografías digitales, te explicamos qué tratamientos necesitás y te damos un presupuesto detallado. Recién ahí decidís si querés seguir.',
    },
    {
      pregunta: '¿Duele el tratamiento de conducto (endodoncia)?',
      respuesta:
        'Con la tecnología que usamos hoy, no. Trabajamos con anestesia computarizada STA que elimina el dolor de la inyección y garantiza que el procedimiento sea completamente indoloro. La mayoría de los pacientes se sorprende de lo tranquilo que fue.',
    },
    {
      pregunta: '¿Cuánto tarda el blanqueamiento y cuánto dura el resultado?',
      respuesta:
        'El blanqueamiento en consultorio dura 60 minutos y los resultados son inmediatos. Podés aclarar tu sonrisa entre 4 y 8 tonos en una sola sesión. Con buena higiene, los resultados duran entre 1 y 2 años. Precio desde $80.000 ARS con financiación disponible.',
    },
    {
      pregunta: '¿Atienden urgencias dentales?',
      respuesta:
        'Sí. Si tenés un dolor intenso, una pieza rota o una urgencia, escribinos por WhatsApp y te damos turno el mismo día dentro de nuestro horario de atención (Lun-Vie 9-20hs, Sáb 9-14hs). No te dejamos con dolor esperando.',
    },
  ],

  galeria: [
    // Consultorio
    {
      url: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80',
      alt: 'Consultorio odontológico moderno y profesional',
      categoria: 'consultorio',
    },
    {
      url: 'https://images.unsplash.com/photo-1606811971618-4486d14f3f99?w=800&q=80',
      alt: 'Sala de espera cómoda y moderna del consultorio',
      categoria: 'consultorio',
    },
    {
      url: 'https://images.unsplash.com/photo-1598256989040-55a87060f47f?w=800&q=80',
      alt: 'Equipamiento odontológico de última generación',
      categoria: 'consultorio',
    },
    {
      url: 'https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?w=800&q=80',
      alt: 'Unidad dental moderna y esterilizada',
      categoria: 'consultorio',
    },
    {
      url: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&q=80',
      alt: 'Consultorio con tecnología digital de diagnóstico',
      categoria: 'consultorio',
    },
    // Equipo
    {
      url: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80',
      alt: 'Dr. García atendiendo a un paciente con dedicación',
      categoria: 'equipo',
    },
    {
      url: 'https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=800&q=80',
      alt: 'Dentista realizando diagnóstico con tecnología digital',
      categoria: 'equipo',
    },
    {
      url: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=800&q=80',
      alt: 'Equipo profesional de odontología en Palermo',
      categoria: 'equipo',
    },
    // Resultados
    {
      url: 'https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=800&q=80',
      alt: 'Resultado de blanqueamiento dental profesional — sonrisa brillante',
      categoria: 'resultado',
    },
    {
      url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&q=80',
      alt: 'Resultado de ortodoncia con alineadores transparentes',
      categoria: 'resultado',
    },
    {
      url: 'https://images.unsplash.com/photo-1606265752439-1f18756aa5fc?w=800&q=80',
      alt: 'Paciente satisfecha con resultado de tratamiento estético dental',
      categoria: 'resultado',
    },
    {
      url: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=800&q=80',
      alt: 'Sonrisa natural y saludable tras tratamiento de carillas',
      categoria: 'resultado',
    },
  ],

  resenas: [
    {
      nombre: 'María L.',
      texto:
        'Hacía años que no iba al dentista por miedo. El Dr. García y su equipo me trataron con una paciencia increíble. Nada dolió, me explicaron todo paso a paso y el resultado del blanqueamiento superó mis expectativas. Ya les recomendé a toda mi familia.',
      estrellas: 5,
      tratamiento: 'Blanqueamiento dental',
    },
    {
      nombre: 'Carlos M.',
      texto:
        'Fui por una urgencia un martes a las 6 de la tarde y me atendieron ese mismo día. El diagnóstico fue claro, el precio justo y me solucionaron el problema en una sola visita. Nunca más voy a un dentista que no sea el Dr. García. Diez puntos.',
      estrellas: 5,
      tratamiento: 'Urgencia — endodoncia',
    },
    {
      nombre: 'Sofía R.',
      texto:
        'Llevo 8 meses con los alineadores y el cambio es increíble. El Dr. García es muy detallista y siempre disponible por WhatsApp para responder dudas. El consultorio es moderno, impecable y no hay que esperar. Lo recomiendo sin dudarlo.',
      estrellas: 5,
      tratamiento: 'Ortodoncia con alineadores',
    },
    {
      nombre: 'Diego F.',
      texto:
        'Le tenía un miedo terrible al dentista desde chico. Un amigo me recomendó al Dr. García y fue una experiencia totalmente distinta. La anestesia no duele, el equipo es amable y el consultorio está impecable. Ahora voy sin problema dos veces por año.',
      estrellas: 5,
      tratamiento: 'Odontología general',
    },
  ],

  seo: {
    title: 'Dr. García Odontología | Dentista en Palermo, Buenos Aires',
    description:
      'Odontología estética y familiar en Palermo. Primera consulta gratis, turnos el mismo día, sin dolor. Blanqueamiento, ortodoncia e implantes. ☎ WhatsApp.',
    keywords: [
      'dentista palermo',
      'odontólogo palermo',
      'dentista buenos aires',
      'blanqueamiento dental palermo',
      'ortodoncia palermo',
      'implantes dentales palermo',
      'turno dentista palermo',
      'dentista sin dolor palermo',
      'dentista urgencias palermo',
      'carillas porcelana palermo',
      'alineadores invisibles palermo',
      'dentista obras sociales palermo',
      'OSDE dentista palermo',
    ],
    ciudad: 'Buenos Aires',
    barrio: 'Palermo',
  },

  promo: {
    texto:
      'Primera consulta de diagnóstico y evaluación completamente SIN CARGO — Sin compromiso, sin costo. Solo escribinos y agendamos.',
    activa: true,
    badge: 'GRATIS',
  },
}

export default dentistaGarcia
