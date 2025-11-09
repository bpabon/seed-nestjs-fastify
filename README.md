# 🚀 NestJS Fastify Seed Project

Seed base para crear microservicios y aplicaciones HTTP con **NestJS** usando **Fastify** como adaptador principal.  
Incluye configuración avanzada para **microservicios con NATS**, **manejo global de excepciones**, **logging**, **ORM con TypeORM**, **Swagger**, **seguridad**, y más.
## 🧩 Características Principales

- ⚡ **Servidor HTTP** con **Fastify**  
- 📨 **Microservicios** con **NATS** usando `MessagePattern`  
- 📘 **Swagger** totalmente configurado para documentación automática de la API  
- 🛡️ **Seguridad** preconfigurada con:
  - `Helmet` (protección de cabeceras)
  - `CORS` habilitado
  - `Rate Limiting`
  - `Compression`
- 💥 **Manejo Global de Errores** mediante `global-exception.filter`
- 🪵 **Sistema de Logs** centralizado con **Winston**
- 🧱 **Patrón Adaptador** aplicado en la capa de infraestructura
- ⚙️ **Configuración modular** para entorno, TypeORM, Swagger y NATS
- 🧭 **ORM TypeORM** con soporte de **migraciones**
- 🧰 **Estructura limpia** con separación por capas (Domain, Application, Infrastructure)

## 📂 Estructura del Proyecto

```bash
📦src
 ┣ 📂config                # Configuración general (ORM, Swagger, envs, validaciones, etc.)
 ┃ ┣ 📂keys                # Llaves para JWT u otras firmas
 ┃ ┣ 📂swagger             # Configuración de Swagger
 ┃ ┣ 📂typeorm             # Configuración de TypeORM y migraciones
 ┃ ┗ 📜*.ts                # Configuración centralizada
 ┣ 📂database              # Migraciones generadas
 ┣ 📂infrastructure        # Infraestructura global (DB, Swagger, etc.)
 ┣ 📂modules               # Módulos del dominio (ejemplo: Users)
 ┃ ┗ 📂users
 ┃   ┣ 📂application       # Casos de uso (Use Cases)
 ┃   ┣ 📂domain            # Entidades y repositorios de dominio
 ┃   ┣ 📂infraestructure   # Controladores, repositorios ORM y DTOs
 ┃   ┗ 📜users.module.ts   # Módulo del dominio Users
 ┣ 📂shared                # Componentes compartidos
 ┃ ┣ 📂adapters            # Adaptadores para Fastify y seguridad
 ┃ ┣ 📂errors              # Manejo centralizado de errores
 ┃ ┗ 📂logger              # Logger con Winston
 ┣ 📜app.module.ts         # Módulo raíz
 ┣ 📜bootstrap.ts          # Inicialización de la aplicación
 ┗ 📜main.ts               # Entry point
```
## ⚙️ Configuración del Entorno

Copiar el archivo .env.example a .env y modificar según tu entorno:
```bash
cp .env.example .env
```
## 📦 Compilación y ejecución

```bash
pnpm run build       # Compilar proyecto
pnpm run start       # Iniciar en modo producción
pnpm run start:dev   # Iniciar en modo desarrollo (watch)
pnpm run start:debug # Iniciar en modo debug
```

## 🗄️ Migraciones con TypeORM

```bash
pnpm run migration:generate ./src/database/migrations/NewGeneratedMigration   # Generar migración
pnpm run migration:create ./src/database/migrations/NewMigration             # Crear migración vacía
pnpm run migration:run                                                        # Ejecutar migraciones
pnpm run migration:revert                                                     # Revertir última migración
```
## Comandos para crear estructura de carpetas

Creación de modulo

- nest g mo modules/nameModel
  Creación de service
- nest g s modules/nameModel/services/name.service
  Creación de capa de infraestructura
- nest g co modules/nameModel/infrastructure/controllers/name.controller
- nest g cl modules/nameModel/infrastructure/controllers/dto/request.dto
- nest g cl modules/nameModel/infrastructure/persistence/name.entity
  Creación de capa de domain
- nest g cl modules/nameModel/domain/repositories/name.repository
  Creación de capa de application
- nest g cl modules/nameModel/application/use-cases/name.usecase
## 🐳 Iniciar servicios con Docker
```bash
pnpm run docker:dev
```
## 🏗️ Instalación
```bash
1. Clonar el repositorio
git clone https://github.com/bpabon/seed-nestjs-fastify.git

2. Ingresar al proyecto 
cd seed-nestjs-fastify

3. Instalar dependencias
pnpm install

4. Ejecutar contenedor
pnpm run docker:dev

5. Correr migraciones
pnpm run migration:run 

6. Iniciar servicios dev
pnpm run  start:dev

```
## 📖 Documentación de la API

Una vez levantado el servidor, accede a la documentación con Swagger en:

👉 http://localhost:3001/api/docs

## 📌 Notas

- Este proyecto está diseñado como semilla/base para acelerar la creación de nuevos proyectos.

- La combinación de DDD + Patrón Adaptador permite desacoplar la lógica de negocio de la infraestructura.

- La modularidad facilita la incorporación de nuevos módulos de dominio.

### Autor

- [Branm Aldair Pabon Villamizar](https://github.com/bpabon)
- [![portfolio](https://img.shields.io/badge/my_portfolio-000?style=for-the-badge&logo=ko-fi&logoColor=white)](https://portafilio-person-portafolio3103032-frontend-3eea11f21b7b3a6e28.gitlab.io/)
- [![linkedin](https://img.shields.io/badge/linkedin-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/branm-aldair-pabon-villamizar-63ab88210)