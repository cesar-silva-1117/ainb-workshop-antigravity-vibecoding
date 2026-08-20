# Secure Endpoint Skill

## Propósito
Esta skill define los estándares obligatorios de seguridad que deben aplicarse a endpoints HTTP en Node.js, específicamente en `src/submit-endpoint.js`, para garantizar la protección de datos y prevenir vulnerabilidades.

## Reglas Obligatorias de Seguridad

1. **Validación por Schema:**
   - Todos los datos recibidos en el payload de la solicitud (`req.body`) deben ser validados contra un esquema estricto (por ejemplo, usando bibliotecas o funciones de validación de estructuras).
   - Rechazar inmediatamente cualquier campo no permitido o con tipos de datos incorrectos.

2. **Sanitización de Entradas:**
   - Limpiar y sanitizar todas las entradas de texto para prevenir inyecciones (XSS, SQLi, Command Injection).
   - Eliminar o codificar caracteres especiales maliciosos.

3. **Manejo Seguro de Secretos (Secret Manager / Variables de Entorno):**
   - Nunca incluir claves, tokens o secretos hardcodeados en el código fuente.
   - Leer credenciales exclusivamente desde variables de entorno (`process.env`) respaldadas por un `.env` no versionado.

4. **Headers de Seguridad:**
   - Incluir encabezados HTTP de seguridad esenciales (ej. `Content-Type: application/json`, `X-Content-Type-Options: nosniff`, `Strict-Transport-Security`).

5. **Registro de Logs Seguro (Sin PII):**
   - Nunca registrar información de identificación personal (PII) como nombres, correos, contraseñas o tokens en la consola o archivos de log (`console.log`).

6. **Resistencia a Pruebas Adversariales:**
   - El endpoint debe rechazar activamente payloads maliciosos, JSONs malformados, objetos anidados no autorizados o ataques de denegación de servicio por tamaño excesivo.