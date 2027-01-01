"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LOOPBACK = void 0;
exports.localOnly = localOnly;
/** The servers expose the whole code graph, so they listen on this machine only. */
exports.LOOPBACK = '127.0.0.1';
const LOCAL_HOST = /^(localhost|127\.0\.0\.1)(:\d+)?$/;
/**
 * Rejects requests that other websites make through the user's browser: a foreign Origin
 * (cross-site fetch) or a foreign Host (DNS rebinding). The web UI runs on another local
 * port, so local origins get CORS access.
 */
function localOnly(req, res, next) {
    const origin = req.headers.origin;
    const originOk = !origin || LOCAL_HOST.test(origin.replace(/^http:\/\//, ''));
    if (!originOk || !LOCAL_HOST.test(req.headers.host ?? '')) {
        res.status(403).send('Forbidden');
        return;
    }
    if (origin) {
        res.header('Access-Control-Allow-Origin', origin);
        res.header('Access-Control-Allow-Headers', 'Origin, Content-Type, Accept');
        res.header('Vary', 'Origin');
    }
    next();
}
