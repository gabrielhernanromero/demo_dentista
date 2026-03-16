# Prompt — Landing page para consultorio odontológico
# ResiliencIA — Demo dentista

Sos un experto en desarrollo web moderno con criterio de diseño de nivel agencia top.
Quiero que construyas una landing page profesional para un consultorio odontológico
usando los datos del formulario que te voy a pasar.

El resultado tiene que verse extraordinario: moderno, que transmita confianza,
limpieza y profesionalismo. Que el paciente sienta que está en buenas manos
antes de hacer la primera consulta.

---

## Stack técnico
- Next.js 14 con App Router
- Tailwind CSS
- Framer Motion para animaciones
- TypeScript estricto, sin warnings

---

## Paleta de colores — ODONTOLOGÍA

Los consultorios odontológicos modernos usan paletas que transmiten
confianza, limpieza y calma. Usá esta paleta como base y ajustá
levemente según los colores que el cliente especifique en el formulario.

### Paleta principal — Azul marino + blanco + acento celeste
```
--color-primario:    #1B3A6B   /* Azul marino — confianza, profesionalismo */
--color-secundario:  #FFFFFF   /* Blanco — limpieza, higiene */
--color-acento:      #4A9CC7   /* Celeste — calma, modernidad */
--color-fondo:       #F8FAFC   /* Blanco roto — suave, no agresivo */
--color-texto:       #1E293B   /* Casi negro — legible, serio */
--color-texto-suave: #64748B   /* Gris slate — párrafos y subtítulos */
--color-borde:       #E2E8F0   /* Gris muy claro — separadores sutiles */
--color-exito:       #059669   /* Verde — para métricas positivas */
```

### Por qué esta paleta funciona para odontología
- El azul marino comunica confianza y seriedad profesional
- El blanco refuerza la sensación de limpieza e higiene
- El celeste reduce la ansiedad del paciente
- El fondo blanco roto es más humano que el blanco puro de hospital
- Nunca usar rojos ni colores agresivos en este rubro

### Variante oscura — para el Hero y CTA final
```
--hero-fondo:        #0F2444   /* Azul muy oscuro */
--hero-gradiente:    linear-gradient(135deg, #0F2444 0%, #1B3A6B 60%, #1E4D8C 100%)
--hero-acento:       #4A9CC7   /* Celeste brillante sobre fondo oscuro */
--hero-texto:        #FFFFFF
--hero-texto-suave:  #94B4CC
```

---

## Tipografía — ODONTOLOGÍA

```
Títulos:  "DM Serif Display" — elegante, confiable, sin ser frío
Cuerpo:   "Plus Jakarta Sans" — moderno, legible, amigable
Accent:   "DM Serif Display" italic — para citas y testimonios
```

Por qué DM Serif Display: combina la seriedad de una serif con
calidez moderna. Transmite experiencia y confianza sin parecer
anticuado. Muy usada en clínicas de salud premium internacionales.

---

## Estructura de carpetas

```
LandingPage/
├── app/
│   ├── page.tsx                    ← página principal
│   ├── servicios/page.tsx
│   ├── galeria/page.tsx
│   ├── sobre-nosotros/page.tsx
│   ├── contacto/page.tsx
│   └── layout.tsx
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── PromoBanner.tsx
│   ├── Problema.tsx
│   ├── Servicios.tsx
│   ├── ComoFunciona.tsx
│   ├── Metricas.tsx
│   ├── Galeria.tsx
│   ├── Resenas.tsx
│   ├── FAQ.tsx
│   ├── CTAFinal.tsx
│   ├── Footer.tsx
│   └── WhatsAppFlotante.tsx
├── config/
│   └── cliente.ts                  ← datos del consultorio
└── types/
    └── config.ts
```

---

## Tipo TypeScript (types/config.ts)

```typescript
type ClienteConfig = {
  negocio: {
    nombre: string
    rubro: string
    slogan: string
    descripcion: string
    diferencial: string
    añosExperiencia?: number
    dueno?: string
    matricula?: string              // N° de matrícula profesional
    especialidades?: string[]       // ["Ortodoncia", "Implantes"]
  }

  contacto: {
    whatsapp: string
    email?: string
    direccion?: string
    ciudad: string
    barrio?: string
    horarios: string
    horarioUrgencias?: string       // "Urgencias: consultar por WA"
    obrasSociales?: string[]        // ["OSDE", "Swiss Medical"]
    redesSociales?: {
      instagram?: string
      facebook?: string
    }
  }

  marca: {
    colorPrimario: string           // default "#1B3A6B"
    colorAcento: string             // default "#4A9CC7"
    tieneLogo: boolean
    logo?: string
  }

  hero: {
    titulo: string
    subtitulo: string
    ctaTexto: string
    badgeDiferencial: string        // "Turnos el mismo día"
    mensajeWhatsapp: string         // Texto predefinido del WA
  }

  audiencia: {
    descripcion: string
    problemas: [string, string, string]   // Exactamente 3
  }

  servicios: Array<{
    icono: string
    titulo: string
    descripcion: string
    precio?: string
    destacado?: boolean             // Para marcar el más popular
  }>

  pasos: [                          // Siempre 4 pasos
    { numero: 1; titulo: string; descripcion: string },
    { numero: 2; titulo: string; descripcion: string },
    { numero: 3; titulo: string; descripcion: string },
    { numero: 4; titulo: string; descripcion: string },
  ]

  metricas: [                       // Siempre 3 métricas
    { numero: string; label: string; icono?: string },
    { numero: string; label: string; icono?: string },
    { numero: string; label: string; icono?: string },
  ]

  faq: Array<{
    pregunta: string
    respuesta: string
  }>

  galeria?: Array<{
    url: string
    alt: string
    categoria?: "consultorio" | "equipo" | "resultado"
  }>

  resenas?: Array<{
    nombre: string
    texto: string
    estrellas: number
    tratamiento?: string            // "Blanqueamiento dental"
  }>

  seo: {
    title: string
    description: string
    keywords: string[]
    ciudad: string
    barrio: string
  }

  promo?: {
    texto: string
    activa: boolean
    badge?: string                  // "GRATIS" o "NUEVO"
  }
}
```

---

## Secciones — descripción detallada

### 1. Navbar
- Logo o nombre del consultorio a la izquierda
- Links: Servicios · Sobre nosotros · Contacto
- Badge pequeño con horario de atención (ej: "Lun-Vie 9-20hs")
- Botón CTA: "Sacar turno" en azul marino
- En mobile: hamburger menu
- Al hacer scroll: navbar con fondo blanco y sombra suave

### 2. Hero
- Fondo: gradiente azul oscuro (--hero-gradiente)
- Título en DM Serif Display, grande, en blanco
- Badge de diferencial en celeste claro (ej: "Turnos el mismo día")
- Subtítulo en gris claro, tamaño mediano
- Botón principal verde WhatsApp con ícono
- Botón secundario: "Ver servicios" en outline blanco
- Imagen de fondo: overlay sutil de patrón geométrico o dientes
- Animación de entrada con Framer Motion (fade + slide up)
- Partículas o puntos sutiles en el fondo oscuro

### 3. Promo Banner
- Solo si config.promo.activa === true
- Banda horizontal azul celeste
- Texto llamativo con badge (ej: "GRATIS — Primera consulta sin cargo")
- Botón "Reservar ahora" en blanco

### 4. Problema
- Fondo blanco roto (#F8FAFC)
- Título: "¿Por qué muchos evitan ir al dentista?"
- 3 tarjetas con ícono, título y descripción de dolor
- Íconos representativos del rubro (reloj, dinero, miedo)
- Paleta: cards con borde celeste suave y fondo blanco
- Transición suave al hacer scroll

### 5. Servicios
- Fondo blanco
- Grid de cards 3 columnas (desktop) / 1 columna (mobile)
- Cada card: ícono, título, descripción, precio si existe
- Card destacada (destacado: true): borde azul marino y badge
- Hover: elevación suave con sombra azul muy sutil
- Botón "Consultar" en cada card → abre WhatsApp

### 6. Cómo funciona
- Fondo azul marino muy oscuro (#0F2444)
- Título y texto en blanco
- 4 pasos con número grande en celeste, línea conectora animada
- Pasos: Consulta → Diagnóstico → Tratamiento → Seguimiento
- Animación: la línea se "dibuja" al entrar en viewport

### 7. Métricas
- Fondo blanco
- 3 columnas con número grande animado + label
- Números en azul marino, labels en gris
- Contador animado desde 0 al valor real con Intersection Observer
- Separadores verticales sutiles entre métricas

### 8. Galería (solo si hay fotos)
- Grid masonry responsivo
- Categorías: Consultorio / Equipo / Resultados
- Lightbox al hacer click
- Si no hay fotos: omitir sección completamente

### 9. Reseñas (solo si hay testimonios)
- Fondo azul marino muy suave (#EEF4FB)
- Cards con avatar iniciales, nombre, tratamiento y texto
- Estrellas en amarillo dorado
- Slider en mobile, grid en desktop
- Si no hay reseñas: omitir sección completamente

### 10. FAQ
- Fondo blanco
- Acordeón animado con Framer Motion
- Ícono + en celeste, cambia a - al abrir
- Respuestas con line-height generoso para legibilidad

### 11. CTA Final
- Fondo azul marino (#1B3A6B)
- Título grande en blanco
- Subtítulo con la promoción (primera consulta gratis)
- Botón verde WhatsApp grande y destacado
- Línea con horarios de atención
- Partículas sutiles en el fondo

### 12. Footer
- Fondo azul muy oscuro (#0A1929)
- Logo o nombre a la izquierda
- Columnas: Servicios · Horarios · Contacto · Redes
- Copyright con año dinámico
- Texto de matrícula profesional si existe

### 13. WhatsApp Flotante
- Siempre visible en bottom-right
- Verde WhatsApp (#25D366)
- En mobile: más grande (56px)
- En desktop: más chico (48px)
- Tooltip al hacer hover: "Sacar turno por WhatsApp"
- Animación de pulso suave para llamar la atención

---

## Botones WhatsApp

Todos abren:
```
https://wa.me/{config.contacto.whatsapp}?text={config.hero.mensajeWhatsapp}
```

El mensaje predefinido viene del config. Ejemplo:
`"Hola, quiero sacar turno en Dr. García Odontología"`

---

## SEO específico para odontología

Cada página debe tener:

**Página principal:**
- Title: `{nombre} | Dentista en {barrio}, {ciudad}`
- Description: `{slogan}. {diferencial}. Turnos disponibles. {ciudad}.`
- Keywords: dentista {barrio}, odontólogo {ciudad}, blanqueamiento dental {barrio}, etc.

**Schema.org LocalBusiness para odontología:**
```json
{
  "@type": "Dentist",
  "name": "{nombre}",
  "address": { "streetAddress": "{direccion}", "addressLocality": "{ciudad}" },
  "telephone": "+{whatsapp}",
  "openingHours": "{horarios}",
  "priceRange": "$$",
  "image": "{logo o foto consultorio}",
  "aggregateRating": { "@type": "AggregateRating", "ratingValue": "4.9" }
}
```

---

## Animaciones con Framer Motion

```typescript
// Variante estándar para entrada de secciones
const fadeUp = {
  hidden:  { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
}

// Para cards — entrada en cascada
const stagger = {
  visible: { transition: { staggerChildren: 0.12 } }
}

// Para el contador de métricas
// Usar useInView + useMotionValue + useTransform

// Para la línea conectora de "Cómo funciona"
// pathLength de 0 a 1 al entrar en viewport
```

---

## Datos del cliente

A continuación van los datos reales del consultorio.
Generá el archivo `config/cliente.ts` con toda esta información
y construí la landing completa.

---

[PEGAR AQUÍ EL FORMULARIO COMPLETADO DEL CLIENTE]

---

## Instrucciones de calidad

- Sin hardcodear ningún texto — todo viene del config
- Las secciones opcionales (Galería, Reseñas, Promo) se ocultan
  automáticamente si no hay datos
- Código limpio, modular y comentado en español
- Sin warnings de TypeScript
- Imágenes: si el cliente no proveyó fotos, usar imágenes de Unsplash
  del rubro odontología con URLs reales (unsplash.com/s/photos/dentist)
- Mobile first en todos los componentes

## Entrega

1. Generá `config/cliente.ts` con los datos del formulario
2. Construí todos los componentes
3. Instalá dependencias con `npm install`
4. Dejá corriendo con `npm run dev`
5. Reportame:
   - Qué archivos creaste
   - Qué datos faltaban y cómo los completaste
   - URL del preview local
   - Cómo conectar el dominio cuando el cliente lo registre
