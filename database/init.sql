-- ============================================================
-- Script de inicializacion de base de datos - PostgreSQL
-- Proyecto: proyecto-login
-- ============================================================

-- 1. CREACION DE LA BASE DE DATOS
-- Ejecutar esta linea conectado a la BD "postgres" (la BD por defecto),
-- NO dentro de una transaccion. Si usas psql, ejecuta esta linea sola.
-- CREATE DATABASE proyecto_login_db;

-- Una vez creada, conectate a ella antes de correr el resto del script:
-- \c proyecto_login_db

-- ============================================================
-- 2. CREACION DE LA TABLA DE USUARIOS (para login)
-- ============================================================

CREATE TABLE IF NOT EXISTS usuarios (
    id                  SERIAL PRIMARY KEY,
    nombre              VARCHAR(100) NOT NULL,
    email               VARCHAR(150) NOT NULL UNIQUE,
    password_hash       VARCHAR(255) NOT NULL,
    activo              BOOLEAN NOT NULL DEFAULT TRUE,
    intentos_fallidos   INTEGER NOT NULL DEFAULT 0,
    bloqueado_hasta     TIMESTAMP NULL,
    ultimo_login        TIMESTAMP NULL,
    creado_en           TIMESTAMP NOT NULL DEFAULT NOW(),
    actualizado_en      TIMESTAMP NOT NULL DEFAULT NOW()
);

-- Indice adicional sobre email para acelerar busquedas en el login
-- (UNIQUE ya crea un indice, esto es solo referencia si se agregan mas columnas de busqueda)
CREATE INDEX IF NOT EXISTS idx_usuarios_activo ON usuarios (activo);

-- Trigger para actualizar automaticamente "actualizado_en" en cada UPDATE
CREATE OR REPLACE FUNCTION actualizar_timestamp()
RETURNS TRIGGER AS $$
BEGIN
    NEW.actualizado_en = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_usuarios_actualizado ON usuarios;
CREATE TRIGGER trg_usuarios_actualizado
    BEFORE UPDATE ON usuarios
    FOR EACH ROW
    EXECUTE FUNCTION actualizar_timestamp();

-- ============================================================
-- 3. INSERCION DE DATOS DE PRUEBA
-- ============================================================
-- IMPORTANTE: NUNCA insertes contraseñas en texto plano en la base de datos.
-- El valor REEMPLAZAR_CON_HASH_BCRYPT debe sustituirse por un hash real
-- generado con bcrypt. Este proyecto incluye database/generar-hash.js
-- para generarlo facilmente:
--
--   1. npm install          (instala bcrypt, ya esta en package.json)
--   2. node database/generar-hash.js Password123
--   3. Copia el hash que imprime y pegalo abajo en lugar de REEMPLAZAR_CON_HASH_BCRYPT
--
-- La contraseña de prueba sugerida es: Password123

INSERT INTO usuarios (nombre, email, password_hash, activo)
VALUES
    ('Usuario de Prueba', 'usuario.prueba@example.com',
     'REEMPLAZAR_CON_HASH_BCRYPT', TRUE),
    ('Admin Demo', 'admin.demo@example.com',
     'REEMPLAZAR_CON_HASH_BCRYPT', TRUE)
ON CONFLICT (email) DO NOTHING;

-- ============================================================
-- 4. VERIFICACION
-- ============================================================
-- SELECT id, nombre, email, activo, creado_en FROM usuarios;
