# Dulce Estudio

## Descripción

Dulce Estudio es una plataforma de talleres y cursos de pastelería,
dirigida tanto a personas que recién comienzan como a quienes ya
tienen experiencia y quieren seguir aprendiendo.

Este proyecto corresponde al Trabajo Práctico Final Integrador de Programación Web Avanzada. Continúa el desarrollo de los TP3 y TP4 e integra Laravel, Inertia.js, React y MySQL. Incluye un catálogo público y un panel privado para administrar talleres, con autenticación, roles, permisos y subida de imágenes.

## Integrantes

- Karen Galan — Legajo FAI-5706.
- Virginia Lindor — Legajo FAI-5711.

## Tecnologías utilizadas

- React.
- JavaScript.
- Tailwind CSS.
- Vite.
- HTML.
- PHP.
- Laravel 12.
- Inertia.js 2.
- MySQL.
- Eloquent.
- Composer.

## Funcionalidades

- Catálogo público paginado y ordenado por fecha, con ocho talleres de ejemplo cargados mediante seeders.
- Filtrado de talleres por categoría.
- Búsqueda por nombre, sin distinguir mayúsculas y minúsculas.
- Combinación del filtro por categoría con la búsqueda.
- Mensaje cuando no se encuentran resultados.
- Vista de detalle de cada taller en `/eventos/{id}`.
- Categorías del filtro generadas a partir de los talleres cargados.
- Imágenes de ejemplo optimizadas en formato WebP.
- Subida de imágenes reales (JPG, PNG o WebP, hasta 2 MB) al crear y editar talleres.
- Diseño adaptable a celulares, tablets y computadoras.
- Registro, inicio y cierre de sesión implementados manualmente.
- Panel privado para crear, editar y eliminar talleres.
- Validación en Laravel con mensajes en español debajo de los campos.
- Rol Organizador asignado automáticamente al registrarse.
- Administrador con acceso a todos los talleres y organizador limitado a los que creó.
- Autorización en Laravel mediante Policies y botones condicionados por permisos en React.
- Filtros avanzados por rango de precio y fecha, combinados con búsqueda y categoría.
- Modo claro y oscuro con la preferencia guardada en el navegador.

## Estructura de componentes y estado

### Rutas

| Método | Ruta | Qué hace | Acceso |
|---|---|---|---|
| GET | `/` | Redirige a `/eventos`. | Público |
| GET | `/eventos` | Lista talleres con filtros y paginación. | Público |
| GET | `/eventos/{id}` | Muestra el detalle. Responde 404 si no existe. | Público |
| GET / POST | `/registro` | Muestra el formulario o registra una cuenta como Organizador. | Sin sesión |
| GET / POST | `/login` | Muestra el formulario o inicia sesión. | Sin sesión |
| POST | `/logout` | Cierra la sesión. | Autenticado |
| GET | `/dashboard` | Muestra los talleres que el usuario puede administrar. | Autenticado y autorizado |
| GET | `/dashboard/talleres/crear` | Muestra el formulario de creación. | Autenticado y autorizado |
| POST | `/dashboard/talleres` | Valida y guarda un taller. | Autenticado y autorizado |
| GET | `/dashboard/talleres/{id}/editar` | Muestra el formulario de edición. | Autenticado y autorizado |
| PUT | `/dashboard/talleres/{id}` | Valida y actualiza un taller. | Autenticado y autorizado |
| DELETE | `/dashboard/talleres/{id}` | Elimina un taller. | Autenticado y autorizado |

### Flujo de datos

`EventController` consulta los talleres con Eloquent y los envía a la página mediante Inertia. Cada página de React los recibe por props: `events` en `Index` y `event` en `Show`.

### Componentes

- `Pages/Events/Index.jsx`: página del catálogo. Conserva los valores de los filtros, envía las consultas a Laravel y muestra los resultados paginados.
- `Pages/Events/Show.jsx`: página con el detalle de un taller.
- `Components/Header.jsx`, `Hero.jsx` y `Footer.jsx`: encabezado, presentación y pie de página.
- `Components/ListaCategorias.jsx` y `TarjetaCategorias.jsx`: botones del filtro por categoría.
- `Components/Buscador.jsx`: campo de búsqueda por nombre.
- `Components/ListaEventos.jsx` y `TarjetaEventos.jsx`: lista de talleres y tarjeta de cada uno, con enlace al detalle.
- `utils/format.js`: funciones `formatearFecha` y `formatearPrecio`, usadas en la tarjeta y en el detalle.
- `Pages/Auth/Login.jsx` y `Registro.jsx`: formularios de inicio de sesión y registro.
- `Pages/Dashboard.jsx`: panel privado con acciones según los permisos recibidos.
- `Pages/Events/Create.jsx` y `Edit.jsx`: formularios para crear y editar talleres.
- `Components/FiltrosAvanzados.jsx`: campos para filtrar por precio y fecha.
- `Components/Paginacion.jsx`: controles para navegar por los resultados.
- `Components/BotonEliminarTaller.jsx`: confirmación y envío de la eliminación.
- `Components/ErrorCampo.jsx`: mensajes de validación debajo de los campos.
- `Components/BotonTema.jsx`: cambio de tema y guardado de la preferencia.

### Estado

En `Index.jsx`, `useState` conserva la búsqueda y la categoría seleccionada. Sus valores iniciales llegan desde Laravel mediante la prop `filtros`.

Los rangos de precio y fecha se manejan con `useForm` de Inertia:

- `precio_min` y `precio_max`: límites del precio.
- `fecha_desde` y `fecha_hasta`: límites de fecha.

React envía estos valores a `/eventos`. `EventController::index` valida los rangos, combina las condiciones y consulta los talleres con Eloquent. El filtrado se realiza en Laravel.

Los resultados se obtienen con `paginate(6)` y se envían a React mediante Inertia. `withQueryString()` conserva los filtros en los enlaces de paginación.

Las categorías del filtro se obtienen de los talleres cargados. `ListaCategorias`, `Buscador` y `FiltrosAvanzados` reciben sus valores y las funciones necesarias desde `Index`.

## Modelo de datos

El modelo principal del proyecto usa siete tablas relacionadas: usuarios, categorías, talleres, roles, permisos y las dos tablas intermedias para asignar roles y permisos.

| Tabla | Qué guarda | Campos principales |
|---|---|---|
| `users` | Las personas que usan la plataforma. | `id`, `name`, `email`, `password` |
| `events` | Los talleres. | `id`, `user_id`, `category_id`, `title`, `description`, `category`, `date`, `location`, `image`, `price` |
| `categories` | Las categorías de los talleres. | `id`, `name` (único) |
| `roles` | Los roles Administrador y Organizador. | `id`, `name` |
| `permissions` | Los permisos disponibles. | `id`, `name` |
| `role_user` | La relación entre usuarios y roles. | `role_id`, `user_id` |
| `permission_role` | La relación entre roles y permisos. | `permission_id`, `role_id` |

### Relaciones

- Un usuario tiene muchos talleres, y cada taller pertenece a un usuario (`hasMany` en `User` y `belongsTo` en `Event`).
- Una categoría tiene muchos talleres, y cada taller pertenece a una categoría (`hasMany` en `Category` y `belongsTo` en `Event`).
- Los usuarios pueden tener varios roles, y cada rol puede pertenecer a varios usuarios (`belongsToMany`, mediante `role_user`).
- Los roles pueden tener varios permisos, y cada permiso puede pertenecer a varios roles (`belongsToMany`, mediante `permission_role`).

### Claves foráneas de `events`

- `user_id` apunta a `users.id`. Si se elimina el usuario, se eliminan sus talleres.
- `category_id` apunta a `categories.id`. Si se elimina la categoría, sus talleres quedan sin categoría.

Las dos columnas aceptan valores nulos, porque se agregaron con una migración sobre una tabla que ya tenía talleres. La columna de texto `category` se mantiene por ahora, porque el listado la usa para filtrar. La relación con la tabla `categories` se establece mediante `category_id`.

## Instrucciones de ejecución

Se necesita PHP 8.2 o superior con las extensiones PDO MySQL y fileinfo habilitadas, Composer, Node.js, npm y MySQL o MariaDB. El proyecto se probó con Node.js 24 y PHP y MySQL de XAMPP.

1. Clonar el repositorio y entrar en la carpeta.

   ```bash
   git clone https://github.com/karengalan/DulceEstudio.git
   cd DulceEstudio
   ```

2. Instalar las dependencias.

   ```bash
   composer install
   npm install
   ```

3. En la primera instalación, crear el archivo `.env` y generar la clave de Laravel. En Windows, ejecutar estos comandos desde Git Bash.

   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

4. Iniciar MySQL y crear una base vacía llamada `eventos_db` en phpMyAdmin. Revisar en `.env` que los datos coincidan con la instalación local. `.env.example` trae esta configuración de ejemplo.

   ```dotenv
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=eventos_db
   DB_USERNAME=root
   DB_PASSWORD=
   ```

5. Crear las tablas y cargar los datos de ejemplo con un solo comando. Este comando borra y vuelve a crear todas las tablas de `eventos_db`.

   ```bash
   php artisan migrate:fresh --seed
   ```

   Los seeders crean los roles y permisos, un usuario administrador, un usuario organizador, las cuatro categorías y los ocho talleres.

6. Crear el enlace público para las imágenes que se suban. Sin este paso, las imágenes de los talleres nuevos no se ven en el navegador.

   ```bash
   php artisan storage:link
   ```

7. Iniciar Laravel en una terminal.

   ```bash
   php artisan serve
   ```

8. En otra terminal, dentro de la misma carpeta, iniciar Vite.

   ```bash
   npm run dev
   ```

Con ambos servidores activos, abrir [Dulce Estudio](http://127.0.0.1:8000/eventos). La página de inicio también redirige al listado de talleres.


## Subida de imágenes

Los formularios de crear y editar un taller permiten subir una imagen real. Laravel valida que sea JPG, PNG o WebP y que pese como máximo 2 MB. Al crear un taller la imagen es obligatoria, y al editarlo es opcional: si no se elige otra, se conserva la actual.

- Los archivos se guardan en `storage/app/public/events` mediante `Storage::disk('public')`.
- En la columna `image` de `events` se guarda la ruta pública, por ejemplo `/storage/events/archivo.jpg`. Las tarjetas y la vista de detalle usan esa ruta directamente.
- `php artisan storage:link` crea el acceso `public/storage`, que permite al navegador leer esos archivos.
- La clase `app/Support/ImagenEvento.php` guarda y borra las imágenes. Al reemplazar una imagen o eliminar un taller, borra el archivo anterior, pero nunca toca las imágenes de ejemplo de `public/images`.
- Las imágenes subidas no se versionan en Git. Cada instalación nueva empieza solo con las imágenes de ejemplo de los seeders.

## Usuarios de prueba

Después de ejecutar `php artisan migrate:fresh --seed` se pueden usar estas cuentas en `/login`.

| Rol | Email | Contraseña |
|---|---|---|
| Administrador | `admin@gmail.com` | `Admin1234!` |
| Organizador | `organizador@dulceestudio.com` | `Organizador1234!` |

El administrador puede ver, editar y eliminar cualquier taller. El organizador solo gestiona los talleres asociados a su usuario. De los ocho talleres de ejemplo, seis pertenecen al organizador y dos al administrador. Las personas que se registran desde la página reciben el rol Organizador.

### Seeders

| Seeder | Qué carga |
|---|---|
| `AdminSeeder` | Rol Administrador, sus permisos y el usuario administrador. |
| `OrganizadorSeeder` | Rol Organizador y sus permisos. |
| `UsuarioOrganizadorSeeder` | Usuario organizador de prueba con su rol. |
| `CategorySeeder` | Las cuatro categorías de ejemplo. |
| `EventSeeder` | Los ocho talleres, asociados a los usuarios y a las categorías. |

`DatabaseSeeder` los ejecuta en este orden, y el orden importa porque los talleres necesitan que ya existan los usuarios y las categorías.

## Capturas

### Tabla `events` en phpMyAdmin

![Tabla con los ocho talleres](public/images/tabla-events.png)

### Página `/eventos`

![Listado de talleres de Dulce Estudio](public/images/pagina-eventos.png)