// Controlador de autenticacion.
// Contiene la logica de negocio del login: verificar credenciales,
// controlar intentos fallidos, y emitir el token JWT.

const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const prisma = require('../config/database');
const logger = require('../utils/logger');
const { JWT_SECRET, JWT_EXPIRES_IN } = require('../config/env');

const MAX_INTENTOS_FALLIDOS = 5;
const MINUTOS_BLOQUEO = 15;

async function login(req, res, next) {
  const { email, password } = req.body;

  try {
    const usuario = await prisma.usuario.findUnique({ where: { email } });

    // Respuesta generica: no revela si el email existe o no (evita enumeracion de usuarios)
    const credencialesInvalidas = () =>
      res.status(401).json({ error: 'Email o contraseña incorrectos' });

    if (!usuario || !usuario.activo) {
      return credencialesInvalidas();
    }

    // Verifica si la cuenta esta temporalmente bloqueada por intentos fallidos
    if (usuario.bloqueadoHasta && usuario.bloqueadoHasta > new Date()) {
      const minutosRestantes = Math.ceil((usuario.bloqueadoHasta - new Date()) / 60000);
      return res.status(429).json({
        error: `Cuenta bloqueada temporalmente. Intenta de nuevo en ${minutosRestantes} minuto(s).`,
      });
    }

    const passwordCorrecta = await bcrypt.compare(password, usuario.passwordHash);

    if (!passwordCorrecta) {
      const nuevosIntentos = usuario.intentosFallidos + 1;
      const datosActualizacion = { intentosFallidos: nuevosIntentos };

      if (nuevosIntentos >= MAX_INTENTOS_FALLIDOS) {
        datosActualizacion.bloqueadoHasta = new Date(Date.now() + MINUTOS_BLOQUEO * 60000);
        datosActualizacion.intentosFallidos = 0;
        logger.warn(`Cuenta bloqueada por intentos fallidos: ${email}`);
      }

      await prisma.usuario.update({ where: { id: usuario.id }, data: datosActualizacion });
      return credencialesInvalidas();
    }

    // Login exitoso: resetea intentos fallidos y registra el ultimo login
    await prisma.usuario.update({
      where: { id: usuario.id },
      data: { intentosFallidos: 0, bloqueadoHasta: null, ultimoLogin: new Date() },
    });

    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, nombre: usuario.nombre },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    logger.info(`Login exitoso: ${email}`);

    return res.json({
      mensaje: 'Login exitoso',
      token,
      usuario: { id: usuario.id, nombre: usuario.nombre, email: usuario.email },
    });
  } catch (err) {
    next(err);
  }
}

async function registrar(req, res, next) {
  const { nombre, email, password } = req.body;

  try {
    const existente = await prisma.usuario.findUnique({ where: { email } });
    if (existente) {
      return res.status(409).json({ error: 'Ya existe una cuenta con ese email' });
    }

    const SALT_ROUNDS = 12;
    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

    const nuevoUsuario = await prisma.usuario.create({
      data: { nombre, email, passwordHash },
    });

    logger.info(`Nuevo usuario registrado: ${email}`);

    return res.status(201).json({
      mensaje: 'Usuario registrado exitosamente',
      usuario: { id: nuevoUsuario.id, nombre: nuevoUsuario.nombre, email: nuevoUsuario.email },
    });
  } catch (err) {
    next(err);
  }
}

async function perfil(req, res, next) {
  try {
    const usuario = await prisma.usuario.findUnique({
      where: { id: req.usuario.id },
      select: { id: true, nombre: true, email: true, ultimoLogin: true, creadoEn: true },
    });

    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    return res.json({ usuario });
  } catch (err) {
    next(err);
  }
}

module.exports = { login, registrar, perfil };
