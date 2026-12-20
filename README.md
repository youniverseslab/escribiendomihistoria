# Escribiendo mi historia

Una máquina de escribir en el navegador para escribir libros, memorias y novelas.

- Una máquina de escribir clásica dibujada en la pantalla: carro y rodillo que se desplazan con la hoja, palanca de retorno, regla de columnas, cinta bicolor, bobinas y teclado de teclas redondas que se hunden al escribir (y se pueden pulsar con el ratón).
- Aspecto de época: papel envejecido con fibras, manchas de óxido y un pliegue; esmalte negro gastado y arañado; cromo deslustrado; teclas de cristal amarilleadas; tinta irregular que se funde con el papel; escritorio de madera.
- Botón con una máquina de escribir en la barra superior para activar o quitar el sonido.
- Sonido suave de teclas, campanilla al final de la línea y retorno de carro, todo generado en el navegador sin archivos de audio.
- El carro se mueve. La hoja se desplaza con cada letra y cada letra queda con un golpe de tinta ligeramente distinto.
- Hojas de 60 columnas por 30 líneas. Cuando una se llena, la máquina mete una nueva.
- **Skins**: Clásica (de época), Minimalista (la primera versión), Portátil años 60 (verde menta) y Nocturna.
- **Plantillas** (14): diario, carta, memorias, cuaderno de viaje, novela, cuento, poema, guion, receta, lista de la compra, lista de tareas, invitación, felicitación y discurso. Los huecos `[así]` se rellenan escribiendo encima y se salta al siguiente con Tab o Ctrl + . En las listas, Intro continúa sola la viñeta, el número o la casilla.
- Editor completo dentro de la máquina: clic para poner el cursor, flechas, Inicio/Fin, selección con ratón o Mayús, copiar, cortar, pegar, deshacer y rehacer. El carro se mueve hasta el cursor.
- Varios manuscritos en una biblioteca, con guardado automático.
- Vista **Leer** para ver todas las hojas e imprimir o guardar como PDF.
- Vista **Corregir** para arreglar cualquier parte del texto.
- **Modo purista** (no se puede borrar) y cinta negra, azul, roja o sepia.
- Zoom − / + (o Alt + rueda del ratón) para acercar o alejar la máquina; se recuerda la próxima vez.
- Funciona en el móvil.

## Dónde está

- **Web:** https://youniverseslab.github.io/escribiendomihistoria
- **Repositorio:** https://github.com/youniverseslab/escribiendomihistoria (rama `main`; GitHub Pages la sirve desde la raíz). Para publicar un cambio basta con subirlo a `main`: en uno o dos minutos está en la web.
- Forma parte de **YOUNIVERSES Lab** y comparte dirección con las demás apps del Lab, así que también comparte el almacenamiento del navegador. Sus datos usan nombres propios (`tintatecla.…`) y entran en la copia de seguridad de https://youniverseslab.github.io/copia.
- **Para retomarlo en otro chat:** lee también el `CONTEXTO.md` del repositorio privado `youniverseslab/projects-datos` (cómo se trabaja en el Lab) y, al terminar, actualiza la ficha de Escribiendo mi historia en PROjects (estado y siguiente paso).

## Sin dependencias y sin conexión

Desde el 16/12/2026 no carga nada de fuera:

- Las tipografías Courier Prime y EB Garamond están en `fuentes/` y se declaran en `css/fuentes.css`. Son los mismos archivos y las mismas declaraciones que servía Google Fonts, comprobados byte a byte en el navegador. Salen de los paquetes `@fontsource` de npm.
- **Funciona sin conexión** con `sw.js`, que usa la caché `escribiendo-vN` y solo borra sus propias copias. Primero intenta la red, así que siempre se ve la última versión.
  - Al instalarse guarda la página, los estilos, el código, las imágenes y las tipografías latinas. Las de otros alfabetos las guarda la primera vez que se usan.
  - Sin conexión ignora el `?v=` de las direcciones.
  - **Al añadir o renombrar un archivo, ponlo en la lista de `sw.js` y sube la versión.**

## Dónde se guardan los textos

Cada persona escribe en **su propio navegador**: los textos se guardan en el `localStorage` de ese navegador y no se envían a ningún servidor. Por eso:

- Si alguien borra los datos del navegador, pierde lo que no haya respaldado. Desde **Biblioteca → Copia de seguridad (.json)** se descarga todo.
- Para seguir escribiendo en otro equipo: hacer una copia en uno e importarla en el otro.

Si en el futuro quieres cuentas de usuario, sincronizar entre dispositivos o que la gente publique y comparta sus libros, hará falta un servicio con base de datos (por ejemplo Supabase o Firebase), porque GitHub Pages solo sirve archivos estáticos.

## Atajos

| Tecla | Acción |
|---|---|
| Intro | Retorno de carro |
| Ctrl/⌘ + Intro | Saca la hoja (salto de página o capítulo nuevo) |
| Tab | Tabulador |
| Retroceso | Borra la última letra (salvo en modo purista) |
| Ctrl/⌘ + S | Guarda ahora |

## Personalizar

En `app.js`, al principio:

```js
const COLS = 60;   // columnas por línea
const LINES = 30;  // líneas por hoja
```

Si cambias `COLS`, cambia también `60ch` en `styles.css` (clases `.paper` y `.page`).

## Comprobación automática

En cada subida, GitHub ejecuta `node scripts/comprobar.mjs` (`.github/workflows/comprobar.yml`). Revisa que el JavaScript no tenga errores de sintaxis (también el de dentro de los HTML), que los JSON se puedan leer y que existan los archivos a los que apuntan los HTML, los CSS, el manifest y la lista del service worker. Si algo falla, la subida sale con una ✗ roja y llega un correo. Se puede lanzar a mano antes de subir. Es el mismo script en todas las apps del Lab que lo usan.

## Si tras subir una versión nueva algo no funciona

GitHub Pages tarda un par de minutos en publicar y el navegador puede guardar copias antiguas. Recarga la página forzando con **Ctrl + F5** (en Mac, **⌘ + Mayús + R**).

## Licencia

El código de Escribiendo mi historia es software libre: puedes usarlo, estudiarlo, modificarlo y compartirlo bajo los términos de la [GNU General Public License, versión 3 o posterior](LICENSE). Si distribuyes una versión modificada, también debe ser software libre bajo la misma licencia y con su código disponible.

Copyright © 2026 YOUNIVERSES. El nombre, el logotipo y la marca YOUNIVERSES no forman parte de la licencia: no se pueden usar sin permiso (por ejemplo, para presentar como oficial una versión modificada).

Lo de terceros conserva su propia licencia:

- Tipografías de `fuentes/`: Courier Prime, EB Garamond (SIL Open Font License 1.1). El texto de cada licencia, con su autor, está en `fuentes/licencias/`.
