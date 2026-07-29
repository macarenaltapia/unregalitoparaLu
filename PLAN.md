# Un Regalito Para Lu - Plan de implementacion

## Contexto

Pagina web para juntar plata entre amigos/familia para comprar regalos. Los visitantes ven la lista de regalos, una barra de progreso visual, y pueden contribuir dejando su nombre, monto y un mensaje. La transferencia se hace por fuera (copiando un alias bancario) y se confirma en la pagina. Los montos se guardan en la base de datos pero NO se muestran en el front.

## Diseño

### Paleta de colores

| Color         | Hex       | Uso                                      |
|--------------|-----------|-------------------------------------------|
| Blanco       | `#FFFFFF` | Fondo principal                           |
| Rosa         | `#D94F8A` | Acento principal, labels, tipografía script |
| Rosa claro   | `#F0A4C4` | Nebulosas, degradés                       |
| Azul         | `#6B8CCE` | Nebulosas, degradés                       |
| Azul claro   | `#A8C4F0` | Nebulosas                                 |
| Negro        | `#1A1A1A` | Texto principal                           |
| Gris         | `#8A7E72` | Texto secundario, labels muted            |
| Borde        | `#F0ECE6` | Bordes de cards y secciones               |

### Estilo visual

- **Fondo blanco** con nebulosas difusas como decoración ambiental
- **Editorial**: tipografía grande expresiva, contraste de fuentes
- **Inspiración**: Midnight Maven (Showit) + Unleash Your Inner Creative (Squarespace)

### Tipografía — 3 niveles

1. **Serif** (Playfair Display / Bodoni Moda) — títulos estructurales, headings
2. **Script cursiva** (Dancing Script / Parisienne) — palabras emocionales, siempre en rosa (#D94F8A)
3. **Sans-serif** (DM Sans / Inter) — cuerpo, labels (uppercase con tracking para metadata)

**Escala tipográfica (ratio ~1.5x):**
- Hero script: 56px
- Hero serif: 62px
- Labels uppercase: 13px (letter-spacing: 3px)
- H2 sección: 24px serif
- Cuerpo: 15px sans
- Metadata/labels: 11px sans uppercase (letter-spacing: 2px)

**Ejemplo hero:**
- "un regalito" → sans uppercase, gris muted, 13px
- "para" → script cursiva, rosa #D94F8A, 56px
- "Lu" → serif, negro #1A1A1A, 62px

### Nebulosas

Manchas de gradiente difuso como decoración ambiental en el fondo:
- Implementación: `radial-gradient()` múltiples o divs con `filter: blur(60px)` posicionados absolute
- Colores: rosa (#D94F8A, #F0A4C4) y azul (#6B8CCE, #A8C4F0)
- Opacidad baja: 0.10–0.16
- Donde se superponen rosa y azul se genera un violeta natural
- Cada sección tiene su propia nebulosa sutil
- No compiten con el contenido

### Glass container

Contenedor con efecto vidrio + borde degradé para el hero y elementos destacados:
- Fondo: `rgba(255, 255, 255, 0.45)`
- Blur: `backdrop-filter: blur(16px)`
- Borde: stroke 1.5px con gradiente `linear-gradient(135deg, #D94F8A, #9B6CB8, #6B8CCE)`
- Técnica: pseudo-elemento `::before` con `mask-composite: exclude` para borde gradiente
- Border-radius: 24px (hero), 18px (cards)

### Elementos UI

- **Botones pill**: border-radius 50px, dos variantes:
  - Filled rosa (#D94F8A) para CTAs principales
  - Outline negro (#1A1A1A) para acciones secundarias
- **Cards**: fondo blanco, borde sutil #F0ECE6, border-radius 14px
- **Marquee**: banner horizontal con gradiente rosa→violeta→azul, texto scrolleando
- **Barra de progreso**: gradiente `linear-gradient(90deg, #6B8CCE, #D94F8A, #F0A4C4)`
- **Mensajes**: nombre en serif italic rosa, texto en sans

## Datos

### Regalos
1. **Anorak Zara** - $165.990 - [Link](https://www.zara.com/ar/en/short-water-repellent-windproof-puffer-anorak-p03046227.html?v1=546003996)
2. **Placeholder** - $XX.XXX - (pendiente de definir)

### Alias bancario
- **macatapia** (cuenta BBVA)

## Stack

- **Next.js 14** (App Router) + **TypeScript**
- **Tailwind CSS** + **CSS animations nativas**
- **Supabase** (free tier) - base de datos
- **Vercel** - deploy gratuito

## Arquitectura

### Base de datos (Supabase)

Una sola tabla `contributions`:

| Columna      | Tipo        | Descripcion                        |
|-------------|-------------|-------------------------------------|
| id          | uuid (PK)   | Auto-generado                      |
| name        | text         | Nombre de quien contribuye         |
| amount      | integer      | Monto en pesos (solo visible en DB)|
| message     | text         | Dedicatoria                        |
| transferred | boolean      | Si ya hizo la transferencia        |
| created_at  | timestamptz  | Auto-generado                      |

**RLS (Row Level Security):**
- INSERT: habilitado para `anon` (cualquiera puede contribuir)
- SELECT: habilitado para `anon` (necesario para leer mensajes y calcular total)

### Regalos (config en codigo)

Archivo `src/data/gifts.ts` con un array de regalos ordenados por precio:

```ts
{
  id: string,
  name: string,
  price: number,
  image: string,      // ruta en /public/gifts/
  link: string,       // link al producto
  emoji: string,      // para la barra de progreso
}
```

### API Routes (Next.js)

Los montos NO deben ser visibles en el front. Se usan API routes como proxy:

- **GET `/api/contributions`** → devuelve:
  ```json
  {
    "total": 50000,
    "messages": [
      { "name": "Ana", "message": "Felicidades!", "created_at": "..." }
    ]
  }
  ```
  El total se calcula server-side. Los montos individuales nunca llegan al cliente.

- **POST `/api/contributions`** → recibe `{ name, amount, message }`, guarda en Supabase con `transferred: true`.

### Variables de entorno

```
NEXT_PUBLIC_SUPABASE_URL=...
SUPABASE_SERVICE_ROLE_KEY=...   # solo server-side, nunca expuesto
```

Se usa la service role key en las API routes para no depender de RLS (mas seguro).

## Estructura de archivos

```
src/
├── app/
│   ├── layout.tsx              # Layout principal, fuentes, metadata
│   ├── page.tsx                # Pagina principal (compone todo)
│   ├── globals.css             # Tailwind + animaciones CSS custom
│   └── api/
│       └── contributions/
│           └── route.ts        # GET y POST
├── components/
│   ├── Hero.tsx                # Titulo, descripcion, contexto
│   ├── ProgressBar.tsx         # Barra visual con hitos de regalos
│   ├── GiftList.tsx            # Grilla de cards de regalos
│   ├── GiftCard.tsx            # Card individual: imagen, nombre, precio, link
│   ├── ContributionForm.tsx    # Formulario: nombre, monto, mensaje
│   ├── PaymentInfo.tsx         # Alias para copiar + instrucciones
│   └── MessageWall.tsx         # Muro de nombre + mensaje
├── data/
│   └── gifts.ts                # Config de regalos (hardcodeado)
├── lib/
│   └── supabase.ts             # Cliente Supabase (server-side)
└── types/
    └── index.ts                # Tipos compartidos
public/
└── gifts/                      # Imagenes de los regalos
```

## Componentes - Detalle

### 1. Hero
- Titulo de la pagina (ej: "Un regalito para Lu")
- Subtitulo/descripcion corta
- Animacion: fade-in al cargar

### 2. ProgressBar
- Barra horizontal que se llena segun el total recaudado
- Los regalos aparecen como hitos sobre la barra, ordenados por precio acumulado
- Logica: regalo N se "desbloquea" cuando el total >= suma de precios de regalos 1..N
- Regalos alcanzados: color + escala completa
- Regalos pendientes: gris + opacidad reducida
- Animacion: la barra se llena con `transition: width 1.5s ease-out`, los regalos desbloqueados hacen un `scale` + `fade-in`
- Muestra el total recaudado y el objetivo total

### 3. GiftList + GiftCard
- Grilla responsive (1 col mobile, 2-3 cols desktop)
- Cada card: imagen, nombre, precio, link externo al producto
- Cards de regalos ya alcanzados tienen un badge o efecto visual (ej: borde verde, check)
- Animacion: cards aparecen con staggered fade-in al scrollear

### 4. ContributionForm
- Campos: nombre (requerido), monto (requerido, numerico), mensaje (opcional)
- Validacion client-side basica
- Al enviar: POST a `/api/contributions`
- Feedback: mensaje de exito con animacion
- Despues de enviar: se refresca el total y los mensajes

### 5. PaymentInfo
- Muestra el alias bancario en un campo destacado
- Boton "Copiar alias" que copia al clipboard y muestra feedback ("Copiado!")
- Instrucciones breves de como transferir
- Animacion: el boton cambia de estado al copiar

### 6. MessageWall
- Lista de contribuciones: nombre + mensaje
- Solo muestra los que tienen mensaje (filtra vacios)
- Ordenado por mas reciente primero
- Animacion: cada mensaje aparece con fade-in-up

## Animaciones CSS

Todas en `globals.css`, sin librerias externas:

```css
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
@keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
@keyframes scaleIn { from { transform: scale(0.8); opacity: 0; } to { transform: scale(1); opacity: 1; } }
@keyframes fillBar { from { width: 0; } }
```

Efectos hover en cards con `transition: transform 0.2s, box-shadow 0.2s`.

## Flujo del usuario

1. Entra a la pagina → ve el hero, la barra de progreso y los regalos
2. Scrollea → ve las cards de regalos con imagenes y precios
3. Decide contribuir → llena el formulario (nombre, monto, mensaje)
4. Ve la seccion de pago → copia el alias
5. Transfiere por fuera (MercadoPago, banco, etc.)
6. Vuelve y confirma enviando el formulario
7. Su mensaje aparece en el muro

## Pasos de implementacion

### Paso 1: Setup del proyecto
- Crear proyecto Next.js con TypeScript y Tailwind
- Configurar estructura de carpetas
- Configurar git

### Paso 2: Datos y backend
- Crear tabla en Supabase (SQL de creacion)
- Configurar cliente Supabase server-side
- Crear API routes (GET y POST)
- Definir archivo de regalos con datos placeholder

### Paso 3: Componentes UI
- Hero
- ProgressBar (con logica de calculo)
- GiftList + GiftCard
- ContributionForm
- PaymentInfo (alias para copiar)
- MessageWall

### Paso 4: Animaciones y polish
- Agregar animaciones CSS
- Responsive design (mobile-first)
- Estados de carga y error
- Feedback visual del formulario

### Paso 5: Deploy
- Configurar variables de entorno en Vercel
- Deploy a Vercel
- Testear flujo completo

## Verificacion

1. Abrir la pagina → se ve la barra de progreso, regalos y muro
2. Llenar formulario y enviar → se guarda en Supabase
3. Verificar que el total se actualiza y la barra avanza
4. Verificar que el mensaje aparece en el muro
5. Verificar que el monto NO aparece en el front ni en el network tab
6. Copiar alias → se copia al clipboard
7. Verificar responsive en mobile
8. Verificar animaciones
