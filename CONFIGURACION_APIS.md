# Configuración de APIs para Proyecto Detox

Este documento explica cómo configurar las APIs de terceros para que funcionen las características de formulario de contacto y donaciones.

## 🔧 APIs Necesarias

### 1. Resend (Para envío de emails)

**¿Qué es?** Servicio moderno para envío de emails transaccionales.

**Pasos para configurar:**
1. Visita [resend.com](https://resend.com)
2. Crea una cuenta gratuita
3. Ve a "API Keys" en el dashboard
4. Crea una nueva API key
5. Copia la clave y pégala en `.env.local` como `RESEND_API_KEY`

**Plan gratuito:** 3,000 emails/mes

### 2. Stripe (Para procesamiento de pagos)

**¿Qué es?** Plataforma líder para procesamiento de pagos en línea.

**Pasos para configurar:**
1. Visita [stripe.com](https://stripe.com)
2. Crea una cuenta
3. Ve a "Developers" → "API keys"
4. Copia la "Secret key" y pégala como `STRIPE_SECRET_KEY`
5. Copia la "Publishable key" y pégala como `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`

**Importante:** Usa las claves de TEST para desarrollo, las de LIVE para producción.

## 📝 Configuración de Variables de Entorno

Crea un archivo `.env.local` en la raíz del proyecto:

```bash
# Resend
RESEND_API_KEY=re_tu_clave_aqui

# Stripe
STRIPE_SECRET_KEY=sk_test_tu_clave_aqui
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_tu_clave_aqui

# Base URL
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

## 🚀 Funcionalidades Implementadas

### Formulario de Contacto
- ✅ Validación de campos en frontend y backend
- ✅ Envío de email de confirmación al usuario
- ✅ Notificación al administrador con los datos
- ✅ Estados de carga y mensajes de error/éxito
- ✅ Limpieza automática del formulario tras envío exitoso

### Sistema de Donaciones
- ✅ Modal interactivo con montos predefinidos
- ✅ Opción de monto personalizado
- ✅ Integración con Stripe para procesamiento seguro
- ✅ Validación de montos mínimos
- ✅ Estados de carga durante el procesamiento
- ✅ Mensajes de confirmación

## 🔒 Seguridad

- Las claves secretas nunca se exponen al frontend
- Validación tanto en cliente como servidor
- Sanitización de datos de entrada
- Uso de HTTPS en producción

## 📧 Personalización de Emails

Para personalizar los emails, edita el archivo `src/app/api/contact/route.ts`:

1. Cambia el email de administrador en la línea del `to`
2. Personaliza el HTML de los emails
3. Ajusta el dominio en el `from`

## 💰 Configuración de Stripe en Producción

1. Activa tu cuenta de Stripe
2. Configura webhooks para eventos de pago
3. Cambia a las claves de producción
4. Configura los métodos de pago deseados

## 🆘 Solución de Problemas

### Email no se envía
- Verifica que la API key de Resend sea correcta
- Asegúrate de tener créditos en tu cuenta
- Revisa los logs en el dashboard de Resend

### Pagos no funcionan
- Verifica las claves de Stripe
- Asegúrate de usar las claves de test en desarrollo
- Revisa los logs en el dashboard de Stripe

### Error de CORS
- Verifica que `NEXT_PUBLIC_BASE_URL` esté configurado correctamente
- En producción, asegúrate de configurar el dominio correcto

## 📞 Soporte

Si necesitas ayuda adicional:
- Documentación de Resend: [resend.com/docs](https://resend.com/docs)
- Documentación de Stripe: [stripe.com/docs](https://stripe.com/docs)
- Soporte de Next.js: [nextjs.org/docs](https://nextjs.org/docs)
