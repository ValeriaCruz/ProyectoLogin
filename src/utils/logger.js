// Logger simple. En un proyecto productivo real, considera Winston o Pino
// para logs estructurados y persistencia en archivos o servicios externos.

function info(mensaje, datos = {}) {
  console.log(`[INFO] ${new Date().toISOString()} - ${mensaje}`, datos);
}

function error(mensaje, err = {}) {
  console.error(`[ERROR] ${new Date().toISOString()} - ${mensaje}`, err.message || err);
}

function warn(mensaje, datos = {}) {
  console.warn(`[WARN] ${new Date().toISOString()} - ${mensaje}`, datos);
}

module.exports = { info, error, warn };
