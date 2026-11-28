// Configuración de la conexión a Supabase.
// 1) En Supabase entra a Project Settings → API Keys (o al botón "Connect").
// 2) Copia la Project URL y la clave publishable (empieza con sb_publishable_) o la clave anon (legacy).
// 3) Pégalas aquí abajo, entre las comillas, y guarda el archivo.
// Esta clave es pública por diseño: está bien que vaya en la página.
window.ERP_CONFIG = {
  supabaseUrl: "PEGA_AQUI_TU_PROJECT_URL",   // ejemplo: https://abcdefghijkl.supabase.co
  supabaseKey: "PEGA_AQUI_TU_CLAVE_PUBLICA"  // ejemplo: sb_publishable_xxxxxxxx
};
