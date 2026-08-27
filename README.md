# Soluciones PC - E-Commerce de Productos Digitales

Una plataforma de e-commerce moderna construida para la venta de licencias de software y productos digitales.

## Arquitectura y Tecnologías
- **Frontend**: Next.js (App Router), React, Tailwind CSS
- **Backend**: API Routes y Server Actions de Next.js
- **Base de datos**: SQLite (Configurado para desarrollo por facilidad de despliegue, fácilmente escalable a PostgreSQL). ORM: Prisma.
- **Autenticación**: JWT (con la librería `jose`) y Cookies HTTPOnly. Roles de usuario (CUSTOMER y ADMIN).
- **Manejo de estado**: Zustand (para el carrito de compras).
- **Almacenamiento de archivos**: Carga local simulada en `/public/uploads`. En producción se debe integrar S3 o similar.

## Instalación y Configuración Inicial

### 1. Variables de entorno
Crea un archivo `.env` en la raíz del proyecto usando el `.env.example` como referencia.

### 2. Base de datos
Instala las dependencias y prepara la base de datos (se usa SQLite por defecto para desarrollo):

- Instalar dependencias
- npx prisma generate
- npx prisma db push

### 3. Crear productos de prueba y el Administrador
Ejecuta el script de semilla (seed) para cargar los productos iniciales y la cuenta de administrador:

- npx prisma db seed

**Credenciales del Administrador (Solo para desarrollo):**
- Email: admin@example.com
- Password: admin123
*(Importante: Cambia esta contraseña en producción o elimina el usuario generado y crea uno nuevo).*

### 4. Ejecutar el proyecto
Para levantar el servidor, ejecuta el comando de inicio en segundo plano o el script build y start.

## Integraciones pendientes para Producción
1. **Pasarela de Pagos Online:** Actualmente el flujo soporta pagos manuales (transferencia bancaria y subida de comprobante). La arquitectura está lista para integrar webhooks de Stripe/PayPal en una ruta separada.
2. **Servicio de Email:** Configurar credenciales reales de SMTP en `src/lib/email.ts` (con nodemailer).
3. **Almacenamiento en la Nube:** Cambiar el destino de `/api/upload` hacia AWS S3 o Cloudinary.
