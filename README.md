# Million Luxury - Frontend

Frontend de la aplicación Million Luxury construido con Next.js 15, React 18, TypeScript y Tailwind CSS.

## 🚀 Tecnologías

- **Next.js 15** - Framework de React
- **React 18** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Framework de CSS
- **Vitest** - Framework de testing
- **Testing Library** - Utilidades para testing de componentes

## 📋 Prerrequisitos

- **Node.js** 20 o superior
- **npm** (incluido con Node.js)

## 🛠️ Instalación

1. **Clona el repositorio y navega al directorio frontend:**
   ```bash
   cd /path/to/millionluxury-monorepo-fullstack/frontend
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

## 🏃‍♂️ Ejecución

### Desarrollo

**Modo desarrollo estándar:**
```bash
npm run dev
```

**Modo desarrollo con Turbo (más rápido):**
```bash
npm run dev:turbo
```

La aplicación estará disponible en: `http://localhost:3000`

### Producción

**Construir la aplicación:**
```bash
npm run build
```

**Ejecutar en modo producción:**
```bash
npm start
```

## 🧪 Testing

**Ejecutar tests una vez:**
```bash
npm test
```

**Ejecutar tests en modo watch:**
```bash
npm run test:watch
```

**Ejecutar tests con interfaz UI:**
```bash
npm run test:ui
```

## 🐳 Docker

**Construir imagen Docker:**
```bash
docker build -t million-luxury-frontend .
```

**Ejecutar contenedor:**
```bash
docker run -p 3000:3000 million-luxury-frontend
```

**Con variable de entorno personalizada:**
```bash
docker build --build-arg NEXT_PUBLIC_API_BASE_URL=http://localhost:8080 -t million-luxury-frontend .
```

## 📁 Estructura del Proyecto

```
frontend/
├── app/                    # App Router de Next.js
│   ├── globals.css        # Estilos globales
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Página principal
│   ├── property/[id]/     # Página dinámica de propiedades
│   └── types/             # Tipos TypeScript
├── components/            # Componentes reutilizables
│   └── PropertyCard.tsx   # Componente de tarjeta de propiedad
├── utils/                 # Utilidades
│   ├── currency.ts        # Utilidades de moneda
│   └── index.ts           # Exportaciones
├── Dockerfile            # Configuración Docker
├── next.config.mjs       # Configuración de Next.js
├── tailwind.config.js    # Configuración de Tailwind
├── tsconfig.json         # Configuración de TypeScript
└── vitest.config.ts      # Configuración de testing
```

## ⚙️ Variables de Entorno

Para configurar la URL del backend, puedes usar la variable de entorno:

```bash
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
```

## 🔧 Scripts Disponibles

- `npm run dev` - Ejecuta en modo desarrollo (puerto 3000)
- `npm run dev:turbo` - Ejecuta en modo desarrollo con Turbo
- `npm run build` - Construye la aplicación para producción
- `npm start` - Ejecuta la aplicación en modo producción
- `npm test` - Ejecuta los tests una vez
- `npm run test:watch` - Ejecuta los tests en modo watch
- `npm run test:ui` - Ejecuta los tests con interfaz UI

## 📝 Notas de Desarrollo

- El proyecto utiliza **App Router** de Next.js 15
- **Tailwind CSS** está configurado para estilos
- **TypeScript** está configurado con tipos estrictos
- **Vitest** está configurado para testing con Testing Library
- **Hot reload** está optimizado para desarrollo rápido
- La aplicación está configurada para **output standalone** para Docker

## 🐛 Troubleshooting

**Error de puerto ocupado:**
Si el puerto 3000 está ocupado, puedes cambiar el puerto en los scripts del `package.json` o usar:
```bash
npx next dev -p 3001
```

**Error de dependencias:**
Si hay problemas con las dependencias, elimina `node_modules` y `package-lock.json`, luego reinstala:
```bash
rm -rf node_modules package-lock.json
npm install
```
