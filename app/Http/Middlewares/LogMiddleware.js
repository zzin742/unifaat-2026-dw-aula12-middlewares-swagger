import fs from 'fs';
import path from 'path';
import CONSTANTS from '../../../bootstrap/config.js';

/**
 * Middleware de log de requisições.
 *
 * Registra cada chamada feita à API em:
 *   - console (via console.log)
 *   - arquivo ./storage/logs/log.txt (uma linha por requisição)
 *
 * Formato da linha:
 *   [data iso] Metodo :: Rota
 *
 * Exemplo:
 *   [2026-05-21T14:30:00.000Z] GET :: /courses
 *
 * Após registrar, repassa o controle para o próximo middleware/controlador.
 */
export default function LogMiddleware(request, response, next) {
    const timestamp = new Date().toISOString();
    const method = request.method;
    const route = request.originalUrl;

    const logLine = `[${timestamp}] ${method} :: ${route}`;

    console.log(logLine);

    const logFile = path.resolve(CONSTANTS.DIR, 'storage', 'logs', 'log.txt');
    fs.appendFileSync(logFile, logLine + '\n');

    next();
}
