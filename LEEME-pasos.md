# VOLTEX — Pasos para poner en línea el inventario

El sistema es el mismo de Electro Alarmas (tu guía): una sola página
`inventario-nube.html` en GitHub Pages + datos en Firebase. Costo $0/mes.

**Mientras tanto ya puedes probarlo:** abre `inventario-nube.html` en el
navegador y entra en **modo local**. Ahí funciona todo (inventario, cobrar,
ventas, voucher) guardando en ese navegador. Cuando conectes Firebase,
la app te ofrecerá subir esos productos a la nube con un clic.

## Paso 1 — Firebase (datos y usuarios)

1. Entra a **console.firebase.google.com** con la cuenta de Google del
   negocio → **Crear un proyecto** (nombre libre, ej. `voltex`).
   Google Analytics: no hace falta.
2. Menú **Compilación → Firestore Database → Crear base de datos** →
   ubicación por defecto → **«Comenzar en modo de producción»**.
3. En Firestore, pestaña **Reglas**: borra todo y pega el contenido de
   `reglas-firestore.txt`, **reemplazando `CAMBIAR@correo.com` por tu
   correo de dueño** → **Publicar**.
4. Menú **Compilación → Authentication → Comenzar** → pestaña
   **Sign-in method** → habilita **Correo electrónico/contraseña**.
5. En Authentication, pestaña **Users → Agregar usuario**: crea tu
   usuario dueño (tu correo y tu contraseña; esa contraseña solo la
   conoces tú, no la compartas por chat).
6. Engranaje ⚙ → **Configuración del proyecto** → **Tus aplicaciones** →
   ícono **`</>` (web)** → registra la app → Firebase muestra el bloque
   `firebaseConfig`. Cópialo.

## Paso 2 — Pegar la configuración en la app

Abre `inventario-nube.html` con un editor de texto y busca
**«CONFIGURACIÓN: CAMBIAR AQUÍ»** (está al inicio del script):

1. En `FIREBASE_CONFIG` pega los valores de tu `firebaseConfig`
   (apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId).
   Ese bloque es público, no es secreto: la seguridad la ponen las reglas
   y las contraseñas.
2. En `OWNER_EMAIL` pon tu correo de dueño, **el mismo** que pusiste en
   las reglas de Firestore.
3. En el campo de ingreso (`login-email`) cambia el correo prellenado
   por el tuyo.

## Paso 3 — GitHub Pages (dónde vive la página)

Como VOLTEX es otra marca, lo limpio es otra cuenta de GitHub (tu guía,
paso 1):

1. Crea la cuenta en **github.com** (gratis), ej. `voltex-...`.
2. Crea un repositorio **público** llamado **`usuario.github.io`**
   (con tu nombre de cuenta en vez de «usuario»).
3. Sube `inventario-nube.html` al repositorio
   (*Add file → Upload files → Commit changes*; tarda 1–2 minutos).
4. La app queda en: `https://usuario.github.io/inventario-nube.html`

> Si el navegador muestra una versión vieja tras subir cambios, abre la
> dirección con un parámetro nuevo, ej. `inventario-nube.html?v=2`
> (la «v» sube con cada versión).

## Paso 4 — Primera entrada

1. Abre la dirección de la app → entra con tu correo y contraseña.
2. La pastilla superior debe decir **«☁ En línea · Administrador ·
   sincronizado»**.
3. Si ya cargaste productos en modo local en esa misma PC, verás la
   franja verde **«⬆ Subirlos a la nube»**: un clic y suben productos
   y ventas. Si no, carga productos a mano o con **Importar lista (CSV)**
   (formato: `Código;Descripción;Categoría;Precio Costo;Precio Venta;Existencia;Stock Mínimo`,
   separador `;`, decimales con coma; si dejas Precio Venta vacío, se
   calcula solo con la regla VOLTEX).

## Paso 5 — Trabajadores y prueba final

1. Con tu cuenta dentro: pestaña **👥 Usuarios** → correo + contraseña
   del trabajador → permiso **Vendedor** → *Crear usuario*.
2. Prueba su ingreso en otro dispositivo: debe ver **solo Cobrar**
   (sin inventario, sin ventas, sin valor en stock).
3. Haz una **venta de prueba** con la pistola de códigos y una
   **impresión de prueba** del voucher (impresora térmica 80 mm,
   escala 100%, sin «ajustar a página»).

## Regla de precios ya incluida

Al ingresar el **precio de costo**, el precio de venta se calcula solo
y queda editable a mano:

| Costo | Factor | Ejemplo |
|---|---|---|
| hasta $5 | ×1,8 | $4 → $6,99 |
| $5 – $20 | ×1,5 | $12 → $17,99 |
| $20 – $50 | ×1,35 | $30 → $39,99 |
| $50 – $100 | ×1,25 | $80 → $99,99 |
| más de $100 | ×1,18 | $150 → $176,99 |

Redondeo comercial a ,99 o ,50. El costo ya incluye IVA; la
instalación se cobra aparte (en Cobrar puedes agregar la línea de
servicio/instalación con su precio). Los pocos productos con garantía:
súbeles el precio a mano al ingresarlos.

## Respaldos

La app tiene botón **Respaldo** (descarga un JSON con todo) y
**Restaurar**. Descarga un respaldo de vez en cuando aunque exista la nube.
