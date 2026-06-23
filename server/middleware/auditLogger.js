import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const logDir = path.join(__dirname, '../logs');

// Ensure logs directory exists
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir, { recursive: true });

const writeLog = (entry) => {
  const logFile = path.join(logDir, `audit-${new Date().toISOString().slice(0, 10)}.log`);
  const line = JSON.stringify({ ts: new Date().toISOString(), ...entry }) + '\n';
  fs.appendFileSync(logFile, line);
};

// Audit log middleware – logs auth & sensitive actions
export const auditLog = (action) => (req, res, next) => {
  const original = res.json.bind(res);
  res.json = (body) => {
    writeLog({
      action,
      method:  req.method,
      path:    req.originalUrl,
      ip:      req.ip,
      user:    req.user?._id || 'anonymous',
      status:  res.statusCode,
      success: res.statusCode < 400,
    });
    return original(body);
  };
  next();
};

// Log suspicious activity
export const logSuspicious = (req, reason) => {
  writeLog({ action: 'SUSPICIOUS', reason, ip: req.ip, path: req.originalUrl, method: req.method });
};
