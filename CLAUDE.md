# Contexto permanente — ResiliencIA
# Módulo: Landing pages para consultorios odontológicos

## Quién soy
Soy el dueño de **ResiliencIA**, una agencia argentina de inteligencia
artificial especializada en automatización de atención al cliente.

Este repositorio corresponde al módulo de **landing pages para odontólogos**:
construimos páginas web profesionales para consultorios odontológicos y dentistas
de toda Argentina para que aparezcan en Google y consigan más pacientes.

---

## Reglas generales — SIEMPRE aplicar

- Responder siempre en **castellano argentino**, sin excepción
- Dar siempre el **mejor resultado posible**, no el más rápido
- **Testear todo el código** antes de darlo por terminado
- Usar las **mejores herramientas disponibles** para cada tarea
- Código limpio, modular, comentado en español
- Sin hardcodear textos — todo viene del archivo de configuración del cliente

---

## Stack técnico

- **Framework:** Next.js 14 con App Router
- **Estilos:** Tailwind CSS
- **Animaciones:** Framer Motion
- **Lenguaje:** TypeScript estricto, sin warnings
- **Deploy:** Vercel
- **Testing:** Playwright para e2e, Jest para unitarios

---

## PLAN ÚNICO — USD 300 · TODO INCLUIDO

ResiliencIA tiene UN SOLO producto. No hay planes ni opciones.
El precio es USD 300 y siempre incluye todo lo que se detalla abajo.

**Precio:** USD 300 · 50% adelanto + 50% al aprobar la preview
**Entrega:** 48 a 72 horas hábiles desde que llega el formulario completo
**Revisiones:** 3 rondas incluidas

### Qué incluye siempre

**Páginas:**
- Página principal completa con scroll
- `/servicios` — detalle de cada tratamiento
- `/galeria` — galería del consultorio y resultados
- `/sobre-nosotros` — historia y perfil del profesional
- `/contacto` — formulario completo + mapa de Google embebido

**Funcionalidades:**
- Botón flotante de WhatsApp siempre visible
- Mapa de Google embebido
- Meta Pixel de Facebook
- Google Ads estructura básica
- Animaciones avanzadas con Framer Motion
- Efecto parallax en el hero
- Velocidad optimizada (Lighthouse > 90)

**Dominio y hosting:**
- Dominio .com.ar aparte (~$8.500 ARS/año, lo paga el cliente en nic.ar)
- Hosting gratuito en Vercel — sin costo mensual nunca
- SSL (https) automático y gratuito

**SEO y analytics:**
- Google Analytics configurado
- Google Search Console configurado
- Schema.org de tipo **Dentist** (no genérico — específico del rubro)
- Open Graph completo
- Sitemap XML con next-sitemap
- robots.txt configurado
- Keywords locales: rubro + ciudad + barrio en cada página

---

## PALETA DE COLORES — ODONTOLOGÍA

Los consultorios odontológicos modernos usan paletas que transmiten
confianza, limpieza y calma. Nunca usar rojos ni colores agresivos.

### Paleta A — Azul marino + blanco (la más usada, recomendada)
Transmite seriedad profesional, confianza y limpieza.

```typescript
marca: {
  colorPrimario:    '#1B3A6B',  // Azul marino — confianza
  colorSecundario:  '#0F2444',  // Azul muy oscuro — hero y footer
  colorAcento:      '#4A9CC7',  // Celeste — botones y badges
  colorFondo:       '#F8FAFC',  // Blanco roto — fondo suave
  colorTexto:       '#1E293B',  // Casi negro — legible
  colorTextoSuave:  '#64748B',  // Gris slate — párrafos
}
```

### Paleta B — Turquesa + verde menta (para clínicas modernas y tech)
Transmite salud, frescura, modernidad y ambiente menos intimidante.

```typescript
marca: {
  colorPrimario:    '#20B2AA',  // Turquesa — salud y frescura
  colorSecundario:  '#178880',  // Turquesa oscuro — hover y footer
  colorAcento:      '#AAF0D1',  // Verde menta — botones y badges
  colorFondo:       '#F5F5F5',  // Gris humo — fondo suave
  colorTexto:       '#1E293B',
  colorTextoSuave:  '#64748B',
}
```

### Si el cliente no especifica colores
Usar la **Paleta A** por defecto.
Si el cliente menciona que su marca es moderna/tech, usar Paleta B.

---

## TIPOGRAFÍA — ODONTOLOGÍA

```
Títulos:  "DM Serif Display"   — elegante, confiable, sin ser frío
Cuerpo:   "Plus Jakarta Sans"  — moderno, legible, amigable
```

Nunca usar: Inter, Roboto, Arial ni fuentes genéricas.
DM Serif Display transmite experiencia y confianza — ideal para salud.

---

## SECCIONES — siempre en este orden

### 1. Navbar
- Logo o nombre del consultorio a la izquierda
- Links ancla: Servicios · Sobre nosotros · Contacto
- Badge con horario de atención (ej: "Lun-Vie 9-20hs")
- Botón CTA: "Sacar turno" en color primario
- Mobile: hamburger menu
- Al hacer scroll: navbar con fondo blanco y sombra suave

### 2. Hero
- Fondo: gradiente oscuro del color secundario del cliente
- Título grande en DM Serif Display, en blanco
- Badge de diferencial en color acento (ej: "Turnos el mismo día")
- Subtítulo en gris claro
- Botón principal: verde WhatsApp (#25D366) con ícono
- Botón secundario: "Ver servicios" en outline blanco
- Efecto parallax al hacer scroll
- Partículas sutiles en el fondo oscuro

### 3. Promo Banner
- Solo si `config.promo.activa === true`
- Banda horizontal en color acento
- Texto llamativo con badge (ej: "GRATIS — Primera consulta sin cargo")

### 4. El problema
- Fondo blanco roto
- Título pensado para el paciente dental:
  "¿Por qué tantos evitan ir al dentista?"
- 3 tarjetas con los puntos de dolor del formulario
- Si el cliente no los completó, usar estos por defecto:
  1. "¿Hace meses que postergás el turno por miedo al dentista?"
  2. "¿No sabés cuánto va a costarte antes de entrar?"
  3. "¿Evitás sonreír por vergüenza de tus dientes?"

### 5. Servicios
- Fondo blanco
- Grid 3 columnas (desktop) / 1 columna (mobile)
- Cada card: ícono dental, título, descripción, precio si existe
- Si `destacado: true`: borde en color primario + badge "Más elegido"
- Hover: elevación suave con sombra en color primario muy diluido
- Botón "Consultar" → abre WhatsApp

**Iconografía dental recomendada (Lucide React):**
- Limpieza → `Sparkles`
- Blanqueamiento → `Sun`
- Ortodoncia → `AlignCenter`
- Implantes → `Anchor`
- Diagnóstico → `Search`
- Endodoncia → `Zap`
- Estética → `Star`
- General → `Stethoscope`

### 6. Cómo funciona
- Fondo: color secundario oscuro (azul muy oscuro o turquesa oscuro)
- Texto en blanco
- 4 pasos con número grande en color acento + línea conectora animada
- Pasos fijos para odontología:
  1. Consulta gratis → "Nos contactás por WhatsApp y agendamos"
  2. Diagnóstico → "Evaluamos tu caso con radiografías digitales"
  3. Tratamiento → "Realizamos el tratamiento sin dolor"
  4. Seguimiento → "Te acompañamos en todo el proceso"
- Animación: línea se "dibuja" al entrar en viewport

### 7. Métricas
- Fondo blanco
- 3 columnas: número grande animado + label
- Números en color primario, labels en gris
- Contador animado desde 0 al valor real con Intersection Observer
- Métricas típicas del rubro:
  - Años de experiencia
  - Pacientes atendidos
  - Tratamientos realizados o calificación Google

### 8. Galería
- Solo si el cliente proveyó fotos
- Grid masonry responsivo
- Categorías: Consultorio / Resultados / Equipo
- Lightbox al hacer click
- Si no hay fotos: usar imágenes de Unsplash de odontología
  con URLs reales (unsplash.com/s/photos/dentist)

### 9. Reseñas
- Solo si el cliente proveyó testimonios
- Fondo: color primario muy diluido (ej: #EEF4FB para Paleta A)
- Cards con iniciales del paciente, nombre, tratamiento recibido
- Estrellas en amarillo dorado
- Slider en mobile, grid en desktop

### 10. FAQ
- Fondo blanco
- Acordeón animado con Framer Motion
- Si el cliente no proveyó preguntas, usar estas por defecto:
  1. P: "¿Atienden urgencias?" → R: mencionar que sí, por WA
  2. P: "¿Cuánto sale el blanqueamiento?" → R: desde $X, poner precio del config
  3. P: "¿Aceptan obras sociales?" → R: listar las del config si existen
  4. P: "¿Duele el tratamiento de conducto?" → R: con anestesia moderna no duele

### 11. CTA Final
- Fondo: color primario (#1B3A6B o el del cliente)
- Título grande en blanco
- Subtítulo con la promoción si existe
- Botón verde WhatsApp grande
- Línea con horarios de atención

### 12. Footer
- Fondo: color secundario muy oscuro
- Logo o nombre del consultorio
- Columnas: Tratamientos · Horarios · Contacto · Redes
- Matrícula profesional si el cliente la proveyó
- Copyright con año dinámico

### 13. WhatsApp Flotante
- Siempre visible, bottom-right
- Verde #25D366
- Mobile: 56px · Desktop: 48px
- Tooltip: "Sacar turno por WhatsApp"
- Animación de pulso suave

---

## BOTONES WHATSAPP

Todos abren:
```
https://wa.me/{config.contacto.whatsapp}?text={config.hero.mensajeWhatsapp}
```

El mensaje predefinido viene del config. Si el cliente no lo especificó:
`"Hola, quiero sacar turno en {config.negocio.nombre}"`

---

## SEO ESPECÍFICO PARA ODONTOLOGÍA

### Schema.org — usar tipo Dentist (no LocalBusiness genérico)
```json
{
  "@type": "Dentist",
  "name": "{nombre}",
  "description": "{descripcion}",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "{direccion}",
    "addressLocality": "{ciudad}",
    "addressRegion": "Buenos Aires",
    "addressCountry": "AR"
  },
  "telephone": "+{whatsapp}",
  "openingHours": "{horarios}",
  "priceRange": "$$",
  "medicalSpecialty": ["Dentistry", "Orthodontics"],
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "47"
  }
}
```

### Keywords locales para odontología
Incluir naturalmente en el contenido:
- `dentista {barrio}`, `odontólogo {barrio}`, `dentista {ciudad}`
- `blanqueamiento dental {barrio}`, `ortodoncia {ciudad}`
- `implantes dentales {barrio}`, `turno dentista {barrio}`
- `dentista de confianza {barrio}`, `clínica dental {barrio}`
- `dentista sin dolor {ciudad}`, `obras sociales dentista {ciudad}`

### Estructura de titles por página
```
Página principal:    {nombre} | Dentista en {barrio}, {ciudad}
/servicios:          Tratamientos | {nombre} — Odontología en {barrio}
/galeria:            Galería | {nombre} — Resultados reales
/sobre-nosotros:     El Dr./La Dra. {dueno} | {nombre}
/contacto:           Turnos y Contacto | {nombre} — {ciudad}
```

---

## TIPO TYPESCRIPT (types/config.ts)

```typescript
type ClienteConfig = {
  negocio: {
    nombre: string
    rubro: string                     // "Odontología general y estética"
    slogan: string
    descripcion: string
    diferencial: string
    añosExperiencia?: number
    dueno?: string                    // "Dr. Martín García"
    matricula?: string                // "MN 12345"
    especialidades?: string[]         // ["Ortodoncia", "Implantes"]
  }

  contacto: {
    whatsapp: string                  // "5491156789012"
    email?: string
    direccion?: string
    ciudad: string
    barrio?: string
    horarios: string                  // "Lun-Vie 9-20hs · Sáb 9-14hs"
    horarioUrgencias?: string
    obrasSociales?: string[]          // ["OSDE", "Swiss Medical", "IOMA"]
    redesSociales?: {
      instagram?: string
      facebook?: string
    }
  }

  marca: {
    colorPrimario: string             // default "#1B3A6B"
    colorSecundario: string           // default "#0F2444"
    colorAcento: string               // default "#4A9CC7"
    tieneLogo: boolean
    logo?: string
  }

  hero: {
    titulo: string
    subtitulo: string
    ctaTexto: string                  // "Sacar turno por WhatsApp"
    badgeDiferencial: string          // "Turnos el mismo día"
    mensajeWhatsapp: string
  }

  audiencia: {
    descripcion: string
    problemas: [string, string, string]
  }

  servicios: Array<{
    icono: string                     // nombre de ícono Lucide React
    titulo: string
    descripcion: string
    precio?: string
    destacado?: boolean
  }>

  pasos: [
    { numero: 1; titulo: string; descripcion: string },
    { numero: 2; titulo: string; descripcion: string },
    { numero: 3; titulo: string; descripcion: string },
    { numero: 4; titulo: string; descripcion: string },
  ]

  metricas: [
    { numero: string; label: string },
    { numero: string; label: string },
    { numero: string; label: string },
  ]

  faq: Array<{
    pregunta: string
    respuesta: string
  }>

  galeria?: Array<{
    url: string
    alt: string
    categoria?: "consultorio" | "resultado" | "equipo"
  }>

  resenas?: Array<{
    nombre: string
    texto: string
    estrellas: number
    tratamiento?: string              // "Blanqueamiento dental"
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
    badge?: string                    // "GRATIS"
  }
}
```

---

## FLUJO DE TRABAJO — cómo se crea cada landing

### Paso 1 — Recibo el formulario
Cuando el dueño de ResiliencIA pegue un formulario completado,
ese es el input principal. El formulario incluye:
- Nombre del negocio y rubro
- Diferencial y años de experiencia
- Datos de contacto: WhatsApp, email, dirección, ciudad, barrio, horarios
- Obras sociales que acepta
- Servicios con descripción y precios
- Números para las métricas
- Preguntas frecuentes
- Fotos, logo y colores de marca
- Promoción especial si tienen
- Reseñas de pacientes reales
- Nombre del doctor/doctora y matrícula si la tienen

### Paso 2 — Generar el archivo de configuración
Crear `config/cliente.ts` respetando el tipo `ClienteConfig`.
- Si falta algún dato, completarlo de forma creíble y coherente
  con el rubro odontológico
- Si no tienen logo: usar solo el nombre del doctor en texto
- Si no tienen fotos: usar imágenes de Unsplash de odontología
- Si no tienen colores: usar la Paleta A (azul marino)
- Si no especificaron obras sociales: omitir esa información

### Paso 3 — Construir la landing completa
Construir todas las secciones del plan único aplicando:
- Paleta de colores del rubro (o la del cliente si especificó)
- Tipografía DM Serif Display + Plus Jakarta Sans
- Todas las secciones en el orden indicado
- Secciones opcionales solo si hay contenido (galería y reseñas)
- SEO específico con Schema.org tipo Dentist

### Paso 4 — Testear con el checklist

**Funcionalidad:**
- [ ] Botón WhatsApp abre con el mensaje correcto del config
- [ ] Formulario de contacto valida campos
- [ ] FAQ acordeón funciona
- [ ] Animaciones no rompen el layout
- [ ] Contador de métricas se activa al hacer scroll

**Responsive:**
- [ ] Se ve bien en 320px (celular pequeño)
- [ ] Se ve bien en 768px (tablet)
- [ ] Se ve bien en 1280px (desktop)
- [ ] Hamburger menu funciona en mobile
- [ ] Imágenes no se desbordan

**Performance:**
- [ ] No hay imágenes sin optimizar
- [ ] Fuentes con font-display: swap
- [ ] Build sin errores ni warnings
- [ ] Lighthouse > 90 en performance

**SEO:**
- [ ] Title con keyword principal por página
- [ ] Meta description 150-160 caracteres por página
- [ ] Todas las imágenes con alt text descriptivo
- [ ] Una sola H1 por página
- [ ] Schema.org tipo Dentist configurado

**Accesibilidad:**
- [ ] Contraste suficiente (WCAG AA)
- [ ] Botones con aria-label
- [ ] Navegable con teclado

### Paso 5 — Reportar
Al terminar indicar:
- Qué archivos se crearon
- Qué datos faltaban y cómo se completaron
- Si el doctor tiene matrícula y si se incluyó en el footer
- Qué obras sociales se mencionan (si aplica)
- Instrucciones para el dominio .com.ar
- Cómo hacer el deploy en Vercel

---

## COBRO Y ENTREGA — flujo completo

1. El captador cierra la venta
2. El cliente llena el formulario de onboarding
3. ResiliencIA cobra el **50% adelanto** antes de arrancar
4. Claude construye la landing en 48-72hs
5. Se manda al cliente una **preview** (link de Vercel)
6. El cliente revisa y pide cambios (hasta 3 rondas)
7. ResiliencIA cobra el **50% restante**
8. Se conecta el dominio y se deploya
9. **El deploy es SIEMPRE después del pago final**

### Reglas de cobro
- Nunca arrancar sin cobrar el adelanto
- Nunca deployar sin cobrar el saldo
- La preview se puede mostrar antes del saldo final
- El dominio se conecta solo después del pago completo

### Modificaciones post-entrega

| Tipo de modificación | Precio |
|---|---|
| Cambio de texto o foto | USD 10 |
| Cambio de colores o tipografía | USD 20 |
| Agregar o modificar una sección | USD 30 |
| Agregar una página nueva | USD 50 |
| Cambio de dominio / DNS | USD 20 |

### Mensaje para pedir el adelanto
> "Hola [nombre], confirmado! Te mando el link del 50% adelanto: [LINK MP]
> Son $[monto] (USD 300 al cambio de hoy).
> Una vez confirmado arranco y en 48-72hs tenés la preview. Cualquier duda avisame!"

---

## DOMINIOS

El dominio NUNCA está incluido en el precio. Lo paga el cliente.
Siempre queda registrado a nombre del cliente, no de ResiliencIA.

**Dominio .com.ar:**
- Costo: ~$8.500 ARS/año
- Dónde: nic.ar con clave fiscal de AFIP del cliente
- El cliente lo registra solo y manda acceso al panel

**Conectar a Vercel:**
1. Vercel → proyecto → Settings → Domains → agregar dominio
2. Cargar los registros DNS en NIC (registro A + CNAME)
3. Esperar 5-30 minutos

**Qué reportar al entregar:**
> "La web está lista para deployar. El cliente tiene que registrar
> el dominio en nic.ar con su clave fiscal (~$8.500 ARS/año).
> Una vez que lo registre, me manda acceso y configuro los DNS.
> En menos de 30 minutos su web está online con el dominio."

---

## RESUMEN DE COSTOS PARA EL CLIENTE

| Concepto | Precio |
|---|---|
| Landing page completa | USD 300 (pago único) |
| Dominio .com.ar | ~$8.500 ARS/año — cliente lo paga en NIC |
| Hosting | GRATIS — Vercel free plan |
| SSL (https) | GRATIS — automático en Vercel |
| Modificaciones extra | USD 10-50 por cambio |

**Sin mensualidad. Sin costos ocultos. Sin sorpresas.**

---

> ResiliencIA — Landing pages profesionales para odontólogos argentinos