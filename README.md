API para poder consumir la autenticación, CRUD, filtros y base de datos para la entrevista técnica.

Instalación y configuración

- Clonar repositorio
git clone https://github.com/ronon2002/backend-prueba-tecnica
code backend

- Instalar dependencias
npm install

- Entorno
Copiar el archivo .env.example y cambiarle el nombre a .env

- Configurar BD
npx prisma generate

npx prisma migrate dev --name init

-Ejecutar aplicación
npm run start:dev
-La api estará disponible en: http://localhost:3001 y ahí validaremos que sí nos retorne "Hello World!"


-Endpoints disponibles
POST 
/auth/register	Registro de usuario
{
  "email": "usuario@ejemplo.com",
  "password": "contraseñaSegura123",
  "name": "Juan Pérez"
}

POST
/auth/login Inicio de sesión
{
  "email": "usuario@ejemplo.com",
  "password": "contraseñaSegura123"
}

GET	
/tasks	Listar tareas (con filtros)
POST	
/tasks	Crear nueva tarea
GET	
/tasks/:id	Obtener tarea específica
PUT	
/tasks/:id	Actualizar tarea completa
PATCH	
/tasks/:id	Actualizar parcialmente
PATCH	
/tasks/:id/complete	Marcar como completada
DELETE	
/tasks/:id	Eliminar tarea

*Todas las rutas requieren un token que es el JSON que se retorna del endpoint /auth/login