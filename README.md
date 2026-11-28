# Roble Fino ERP — Guía para publicarlo en GitHub Pages con Supabase

Esta versión de la app no depende de claude.ai. Cualquier persona la abre con una liga normal (por ejemplo `https://tu-usuario.github.io/roble-fino-erp/`) y todos comparten la misma base de datos. Lo que alguien captura, los demás lo ven en unos 5 segundos.

- **Supabase** guarda los datos en una base PostgreSQL gratuita.
- **GitHub Pages** publica la página gratis.

Tiempo estimado: 20 minutos. Solo una persona del equipo necesita hacerlo.

## Archivos

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app completa. |
| `config.js` | Aquí se pegan la dirección y la clave de Supabase. Es el único archivo que hay que editar. |
| `supabase_schema.sql` | Crea las 12 tablas, sus relaciones y permisos, y carga los datos iniciales. |
| `README.md` | Esta guía. |

---

## Parte 1. Crear la base de datos en Supabase

1. Entra a <https://supabase.com> y elige **Start your project**. Puedes iniciar sesión con tu cuenta de GitHub.
2. Pulsa **New project**:
   - **Name:** `roble-fino-erp`.
   - **Database password:** inventa una y guárdala. La app no la necesita.
   - **Region:** la más cercana, por ejemplo *East US*.
   - Pulsa **Create new project** y espera uno o dos minutos a que termine.
3. En el menú izquierdo abre **SQL Editor** y pulsa **New query**.
4. Abre `supabase_schema.sql`, copia **todo** su contenido, pégalo en el editor y pulsa **Run**.
   - Al final debe aparecer una tabla con 12 renglones: config 1, clientes 5, proveedores 5, productos 10, bom 19, cuentas 17, empleados 13, compras 8, recepciones 7, produccion 5, ventas 10, tesoreria 15.
   - Si Supabase muestra un aviso de "destructive operation", acepta. Es por el `drop table` del inicio, que solo borra estas mismas tablas.
5. En el menú izquierdo abre **Table Editor**: verás las 12 tablas con sus datos. Sirven como evidencia para el reporte.

## Parte 2. Copiar la dirección y la clave

1. Pulsa el botón **Connect** (arriba) o ve a **Project Settings → API Keys**.
2. Copia dos cosas:
   - **Project URL**, algo como `https://abcdefghijkl.supabase.co`.
   - **Publishable key**, que empieza con `sb_publishable_…`. Si tu proyecto muestra claves "legacy", también sirve la **anon public**, que empieza con `eyJ…`.
   - **No uses** la *secret key* ni la *service_role*: esas no deben ir en una página.
3. Abre `config.js` con cualquier editor de texto y pega los valores entre las comillas:

```js
window.ERP_CONFIG = {
  supabaseUrl: "https://abcdefghijkl.supabase.co",
  supabaseKey: "sb_publishable_xxxxxxxxxxxxxxxx"
};
```

## Parte 3. Publicar en GitHub Pages

1. Entra a <https://github.com>, pulsa **+ → New repository**.
   - **Repository name:** `roble-fino-erp`.
   - Déjalo como **Public**. GitHub Pages gratis requiere un repositorio público.
   - Pulsa **Create repository**.
2. En el repositorio nuevo pulsa **uploading an existing file** (o **Add file → Upload files**).
3. Arrastra `index.html`, `config.js` y `README.md`. **No subas** `supabase_schema.sql` si no quieres; no hace falta para que funcione. Pulsa **Commit changes**.
4. Ve a **Settings → Pages**:
   - **Source:** *Deploy from a branch*.
   - **Branch:** `main` y carpeta `/ (root)`. Pulsa **Save**.
5. Espera uno o dos minutos y recarga esa página. Arriba aparecerá la liga: `https://TU-USUARIO.github.io/roble-fino-erp/`.

## Parte 4. Comprobar que funciona

1. Abre la liga. Arriba a la derecha debe decir **"Conectado a Supabase · 100 registros"**.
2. Ábrela también en otra computadora o en el celular.
3. En una de las dos, crea una factura en **Ventas**. En la otra aparecerá sola en unos 5 segundos, junto con el inventario y las pólizas actualizados.
4. En Supabase, en **Table Editor → ventas**, verás la fila nueva.

---

## Preguntas frecuentes

**Dice "Falta configurar Supabase".** No se pegaron los valores en `config.js`, o se subió el archivo sin los cambios. Edítalo directo en GitHub (abre el archivo y pulsa el lápiz) y vuelve a hacer *Commit*.

**Dice "La clave de Supabase no es válida".** Revisa que copiaste la clave *publishable* o *anon* completa, sin espacios.

**Dice "Sin conexión con Supabase".** Revisa la Project URL. Además, los proyectos gratuitos de Supabase se **pausan tras una semana sin uso**: entra a supabase.com y pulsa **Restore project**. Hazlo un día antes de la presentación.

**¿Cómo dejo los datos como al inicio después de ensayar?** Hay dos formas:
- Borra en la app, con el botón *Eliminar*, los documentos que agregaste. Empieza por el último: primero cobros, luego facturas, recepciones y órdenes.
- Vuelve a correr `supabase_schema.sql` completo en el SQL Editor. Borra todo y recarga los datos de demo.

**¿Es seguro?** Para un proyecto escolar, sí. La clave publishable es pública por diseño. Las reglas de la base solo permiten capturar y borrar transacciones y clientes; los productos, las cuentas y los empleados son de solo lectura. Aun así, cualquiera con la liga puede capturar. Después de la calificación puedes pausar o borrar el proyecto en Supabase. Para un uso real habría que agregar inicio de sesión con Supabase Auth.

**¿Qué muestra cada módulo?**

| Módulo | Qué muestra |
|---|---|
| Inicio | KPIs, ventas por producto, alertas de inventario y actividad reciente. |
| Ventas, Compras, Recepciones, Producción, Tesorería | Formularios con folio automático y validaciones, más la lista de documentos. |
| Inventario | Existencias en tiempo real. |
| Contabilidad | Pólizas automáticas y balanza de comprobación. |
| Reportes | Estado de resultados, balance general, ventas por cliente y antes/después. |
| Datos maestros | Clientes (con alta de nuevos), proveedores, productos, cuentas y empleados. |
| Base de datos | Tablas, campos, relaciones y una fila guardada como ejemplo. |
