const { program } = require('commander');

program
  .name('infinity-cli')
  .description('CLI para gestión de máquinas recreativas')
  .version('1.0.0');

program
  .command('estado')
  .description('Muestra el estado general de las máquinas')
  .action(async () => {
    try {
        console.log("Consultando el sistema...");
        console.log("- Pac-Man: Operativa");
        console.log("- Street Fighter II: En mantenimiento");
    } catch (error) {
        console.error("Error al conectar con el servidor.");
    }
  });

program.parse();