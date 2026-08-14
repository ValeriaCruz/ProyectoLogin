-- ============================================================
-- Script de inicializacion de base de datos - MySQL
-- Proyecto: proyecto-login
-- ============================================================
-- NOTA: Si usas "npx prisma migrate dev", Prisma crea esta tabla
-- automaticamente a partir de prisma/schema.prisma y NO necesitas
-- correr este script. Este archivo queda como referencia / opcion
-- manual si prefieres crear la tabla directo en phpMyAdmin.

-- ============================================================
-- 1. CREACION DE LA TABLA DE USUARIOS (para login)
-- ============================================================

CREATE TABLE IF NOT EXISTS usuarios (
    id                  INT AUTO_INCREMENT PRIMARY KEY,
    nombre              VARCHAR(100) NOT NULL,
    email               VARCHAR(150) NOT NULL UNIQUE,
    password_hash       VARCHAR(255) NOT NULL,
    activo              BOOLEAN NOT NULL DEFAULT TRUE,
    intentos_fallidos   INT NOT NULL DEFAULT 0,
    bloqueado_hasta     DATETIME NULL,
    ultimo_login        DATETIME NULL,
    creado_en           DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    actualizado_en      DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Indice adicional sobre "activo" para acelerar filtros en el login
CREATE INDEX idx_usuarios_activo ON usuarios (activo);

-- Nota: en MySQL no se necesita un trigger para "actualizado_en";
-- la clausula "ON UPDATE CURRENT_TIMESTAMP" en la columna ya lo hace automaticamente.

-- ============================================================
-- 2. INSERCION DE DATOS DE PRUEBA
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
     '$2b$12$0tHWoz3n8Mkqt7ZEUsknpupbY3Ahff.s4tlsLE4mssc3vNeKYlbWa', TRUE),
    ('Admin Demo', 'admin.demo@example.com',
     '$2b$12$0tHWoz3n8Mkqt7ZEUsknpupbY3Ahff.s4tlsLE4mssc3vNeKYlbWa', TRUE)
ON DUPLICATE KEY UPDATE email = email;

-- ============================================================
-- 3. VERIFICACION
-- ============================================================
-- SELECT id, nombre, email, activo, creado_en FROM usuarios;
