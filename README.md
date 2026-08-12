# Proyecto Login - Arquitectura MVC + PostgreSQL + Prisma

Aplicacion base con modulo de autenticacion (login/registro), pensada como
punto de partida seguro para un proyecto productivo.

## Stack

- **Backend:** Node.js + Express (arquitectura MVC)
- **Base de datos:** PostgreSQL
- **ORM:** Prisma
- **Autenticacion:** JWT + bcrypt
- **Front:** HTML/CSS/JS puro (servido como archivos estaticos)

## Estructura del proyecto

```
proyecto-login/
├── src/
│   ├── config/         # Conexion a BD y variables de entorno
│   ├── controllers/     # Logica de negocio (auth)
│   ├── middlewares/     # Seguridad: auth, validacion, rate limit, errores
│   ├── routes/          # Definicion de endpoints
│   ├── utils/            # Logger
│   └── server.js        # Punto de entrada del servidor
├── prisma/
│   └── schema.prisma     # Modelo de datos (Usuario)
├── database/
│   ├── init.sql          # Script SQL: crear BD, tabla, datos de prueba
│   └── generar-hash.js   # Utilidad para generar hash bcrypt de prueba
├── public/               # Front: login.html, css, js
├── .env.example           # Plantilla de variables de entorno
└── .gitignore
```

## Instalacion

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variables de entorno

```bash
cp .env.example .env
```

Edita `.env` y coloca tu cadena de conexion real a PostgreSQL y un `JWT_SECRET`
largo y aleatorio.

### 3. Crear la base de datos

Con PostgreSQL corriendo localmente:

```bash
psql -U postgres -c "CREATE DATABASE proyecto_login_db;"
psql -U postgres -d proyecto_login_db -f database/init.sql
```

### 4. Generar el hash de la contraseña de prueba

El script `init.sql` trae un marcador `REEMPLAZAR_CON_HASH_BCRYPT` que debes
sustituir por un hash real antes de insertar los datos de prueba:

```bash
node database/generar-hash.js Password123
```

Copia el resultado y reemplaza el marcador en `database/init.sql`, luego
vuelve a ejecutar el `INSERT` (o todo el script).

### 5. Sincronizar Prisma con la base de datos

```bash
npx prisma generate
npx prisma db pull   # si la tabla ya existe (creada por init.sql)
```

O, si prefieres que Prisma cree la tabla por ti en vez de usar init.sql:

```bash
npx prisma migrate dev --name init
```

### 6. Levantar el servidor

```bash
npm run dev
```

Abre `http://localhost:3000` para ver la pagina de login.

## Usuarios de prueba

| Email | Contraseña |
|---|---|
| usuario.prueba@example.com | Password123 (o la que hayas generado) |
| admin.demo@example.com | Password123 (o la que hayas generado) |

## Seguridad implementada

- Contraseñas cifradas con bcrypt (12 salt rounds)
- Bloqueo temporal de cuenta tras 5 intentos fallidos de login
- Rate limiting (limite estricto en `/api/auth/login`)
- Validacion de entradas con `express-validator`
- Cabeceras HTTP seguras con `helmet`
- CORS restringido a un origen especifico
- JWT con expiracion configurable
- Manejo de errores que no expone detalles internos en produccion
- Variables sensibles fuera del codigo (`.env`, ignorado por Git)
