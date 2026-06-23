# Call Center Virtual - Ingeniería en Ciberseguridad (ITM)

Este es un paquete autocontenido para la simulación interactiva del call center de la carrera de Ingeniería en Ciberseguridad del **Instituto Tecnológico de Mexicali (ITM)**.

## Contenido del Paquete

*   `index.html`: Estructura de la aplicación web (teléfono y retícula interactiva).
*   `index.css`: Diseño en modo oscuro/neón, adaptable a dispositivos móviles y animaciones.
*   `app.js`: Lógica principal (integración de voz, micrófono y controles de llamada).
*   `audio-manager.js`: Generador de sonidos telefónicos usando la API Web Audio nativa.
*   `chatbot-brain.js`: Base de conocimientos del programa de Ciberseguridad del ITM.

## Requisitos de Ejecución

Dado que la aplicación hace uso de módulos modernos de JavaScript (`type="module"`) y APIs de audio avanzadas, **debe ser servida mediante un servidor local (HTTP)**. Si abres el archivo `index.html` haciendo doble clic directamente, las políticas de seguridad del navegador (CORS) bloquearán la carga de los archivos.

### Instrucciones para arrancar la aplicación:

#### Opción A: Usando Python (Recomendado)
Si tienes Python instalado:
1. Abre una terminal o línea de comandos dentro de esta carpeta.
2. Ejecuta el comando:
   ```bash
   python -m http.server 8080
   ```
3. Abre tu navegador web y entra a: **[http://localhost:8080](http://localhost:8080)**

#### Opción B: Usando Node.js (npx)
Si tienes Node.js instalado:
1. Abre una terminal dentro de esta carpeta.
2. Ejecuta el comando:
   ```bash
   npx http-server -p 8080
   ```
3. Abre tu navegador web en: **[http://localhost:8080](http://localhost:8080)**

#### Opción C: Servidor Web Estático
Puedes subir estos 5 archivos a cualquier servidor web estático (como GitHub Pages, Vercel, Netlify, Firebase Hosting, o un servidor Apache/Nginx tradicional) y funcionará de inmediato sin necesidad de compilar o instalar dependencias adicionales.
