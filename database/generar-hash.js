// Utilidad para generar un hash bcrypt valido para usar en datos de prueba.
// Uso: node database/generar-hash.js TuContraseña123

const bcrypt = require('bcrypt');

const password = process.argv[2];

if (!password) {
  console.error('Uso: node database/generar-hash.js <contraseña>');
  process.exit(1);
}

bcrypt.hash(password, 12).then((hash) => {
  console.log('\nHash generado (copialo en database/init.sql):\n');
  console.log(hash);
  console.log('');
});
