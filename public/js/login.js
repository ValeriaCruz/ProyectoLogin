// Front puro (HTML/JS) que consume la API REST del backend MVC via fetch().

const form = document.getElementById('form-login');
const mensajeEl = document.getElementById('mensaje');
const botonEnviar = form.querySelector('.boton-enviar');

function mostrarMensaje(texto, tipo) {
  mensajeEl.textContent = texto;
  mensajeEl.className = `mensaje ${tipo}`;
}

form.addEventListener('submit', async (evento) => {
  evento.preventDefault();
  mostrarMensaje('', '');

  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;

  botonEnviar.disabled = true;
  botonEnviar.querySelector('.boton-texto').textContent = 'Verificando...';

  try {
    const respuesta = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
      const textoError = datos.errores ? datos.errores.join(', ') : datos.error;
      mostrarMensaje(textoError || 'No se pudo iniciar sesion', 'error');
      return;
    }

    // Guarda el token para futuras peticiones autenticadas.
    // En un entorno productivo real, evalua usar cookies httpOnly en vez de localStorage
    // para reducir el riesgo de robo de token via XSS.
    localStorage.setItem('token', datos.token);

    mostrarMensaje(`Bienvenido, ${datos.usuario.nombre}`, 'exito');
  } catch (error) {
    mostrarMensaje('Error de conexion con el servidor', 'error');
  } finally {
    botonEnviar.disabled = false;
    botonEnviar.querySelector('.boton-texto').textContent = 'Entrar';
  }
});
