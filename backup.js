// backup.js
const cron = require('node-cron');
const fs = require('fs');
const path = require('path');

// Tarea programada: Se ejecuta todos los días a la medianoche (00:00)
cron.schedule('0 0 * * *', () => {
  const fecha = new Date().toISOString().split('T')[0];
  const logMensaje = `Backup completado para la fecha: ${fecha}\n`;
  const logPath = path.join(__dirname, 'backups.log');

  fs.appendFile(logPath, logMensaje, (err) => {
    if (err) throw err;
    console.log(`[Automatización] Registro de backup guardado exitosamente: ${fecha}`);
  });
});

console.log("Servicio de automatización de backups iniciado...");