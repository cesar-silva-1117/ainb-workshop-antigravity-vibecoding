const http = require('http');

// Cargar variables de entorno si existen
const API_SECRET = process.env.API_SECRET || 'default_secret';

/**
 * Procesa y valida las solicitudes entrantes al endpoint.
 */
function handleSubmit(req, res) {
    // Configurar headers de seguridad básicos
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('X-Content-Type-Options', 'nosniff');

    if (req.method !== 'POST') {
        res.writeHead(405);
        return res.end(JSON.stringify({ error: 'Método no permitido' }));
    }

    let body = '';

    req.on('data', chunk => {
        body += chunk.toString();
        // Control de tamaño para evitar Denial of Service (DoS)
        if (body.length > 1e6) {
            req.destroy();
        }
    });

    req.on('end', () => {
        try {
            const data = JSON.parse(body);

            // Validación estricta de schema y payload
            if (!data || typeof data !== 'object' || Array.isArray(data)) {
                res.writeHead(400);
                return res.end(JSON.stringify({ error: 'Payload inválido' }));
            }

            // Sanitización: rechazar campos no autorizados o sospechosos (ej. inyecciones)
            const allowedKeys = ['username', 'message'];
            const keys = Object.keys(data);
            const hasUnauthorizedKeys = keys.some(key => !allowedKeys.includes(key));

            if (hasUnauthorizedKeys || !data.username || !data.message) {
                res.writeHead(422);
                return res.end(JSON.stringify({ error: 'Datos no válidos o campos no autorizados' }));
            }

            // Registros de Log SEGUROS (Sin PII como datos personales o tokens)
            console.log(`[LOG] Solicitud procesada exitosamente a las ${new Date().toISOString()}`);

            res.writeHead(200);
            return res.end(JSON.stringify({ status: 'success', message: 'Datos procesados de forma segura' }));

        } catch (error) {
            res.writeHead(400);
            return res.end(JSON.stringify({ error: 'JSON malformado' }));
        }
    });
}

module.exports = { handleSubmit };