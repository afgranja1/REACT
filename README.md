# Paradise Nursery — Andrés Felipe Granja Urbano

Proyecto final de tienda de plantas de interior desarrollado con React, Redux Toolkit y React Router.

## Características
- Página de inicio con imagen de fondo, descripción de la empresa y botón **Comenzar**.
- Catálogo con 9 plantas distribuidas en 3 categorías.
- Carrito global administrado con Redux Toolkit.
- Botón de agregar que se desactiva cuando el producto ya está en el carrito.
- Navegación compartida entre Inicio, Plantas y Carrito.
- Contador dinámico, controles de cantidad, eliminación de productos y totales.
- Diseño adaptable a dispositivos móviles.

## Tecnologías
React, Vite, Redux Toolkit, React Redux, React Router y Lucide React.

## Instalación
1. Instala Node.js (versión LTS).
2. Abre una terminal en la carpeta del proyecto.
3. Ejecuta `npm install`.
4. Ejecuta `npm run dev`.
5. Abre la dirección local que muestra Vite. No abras `index.html` directamente con doble clic: la aplicación necesita Vite para resolver los módulos de React.

## Compilar para producción
Ejecuta `npm run build`. El contenido listo para desplegar quedará en `dist/`. Se utiliza HashRouter y rutas relativas para evitar errores de rutas y recursos al publicar el proyecto en GitHub Pages.

## Publicar en GitHub
Crea un repositorio público y sube el contenido de esta carpeta. Las URL solicitadas para la entrega tendrán este formato:

- `https://github.com/TU_USUARIO/TU_REPOSITORIO/blob/main/README.md`
- `https://github.com/TU_USUARIO/TU_REPOSITORIO/blob/main/src/components/AboutUs.jsx`
- `https://github.com/TU_USUARIO/TU_REPOSITORIO/blob/main/src/App.css`
- `https://github.com/TU_USUARIO/TU_REPOSITORIO/blob/main/src/App.jsx`
- `https://github.com/TU_USUARIO/TU_REPOSITORIO/blob/main/src/store/CartSlice.jsx`
- `https://github.com/TU_USUARIO/TU_REPOSITORIO/blob/main/src/pages/ProductList.jsx`
- `https://github.com/TU_USUARIO/TU_REPOSITORIO/blob/main/src/pages/CartItem.jsx`

Reemplaza `TU_USUARIO` y `TU_REPOSITORIO` por los datos reales de GitHub. No entregues enlaces de ejemplo: primero publica el repositorio y comprueba que sea público.
