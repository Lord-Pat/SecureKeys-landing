// Textos de la home. Edítalos aquí sin tocar el maquetado.

/** TODO: sustituir por las rutas reales de registro e inicio de sesión. */
export const ROUTES = { register: "#", login: "#" }

export const nav = [
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Seguridad", href: "#seguridad" },
  { label: "SecureKeys Connect", href: "#connect" },
  { label: "Generador", href: "#generador" },
  { label: "Preguntas", href: "#faq" },
]

export const problems = [
  {
    title: "Contraseñas dispersas.",
    text: "Notas, documentos, chats, navegadores o la propia memoria. Cuesta organizarlas y es fácil acabar reutilizándolas.",
  },
  {
    title: "Equipos desconocidos.",
    text: "Conocer los datos de una cuenta no debería bastar para llegar a tus credenciales desde cualquier dispositivo.",
  },
  {
    title: "Accesos difíciles de retirar.",
    text: "Un portátil perdido o un cambio de equipo exige poder retirar la autorización de ese dispositivo.",
  },
]

export const connectSteps = [
  { n: "01", title: "Vincula el equipo.", text: "Asocia el dispositivo a tu cuenta mediante un proceso de enrolamiento." },
  { n: "02", title: "Verifica su autorización.", text: "Comprueba criptográficamente que el equipo sigue estando permitido." },
  { n: "03", title: "Abre el canal privado.", text: "Conecta con la infraestructura de SecureKeys y te informa del estado en todo momento." },
]

export const steps = [
  { title: "Crea tu cuenta.", text: "Regístrate y verifica tu cuenta en la zona pública." },
  { title: "Instala Connect.", text: "Descárgalo desde tu cuenta e inicia la vinculación del equipo." },
  { title: "Conecta en privado.", text: "Con el equipo autorizado, Connect abre la conexión con SecureKeys." },
  { title: "Accede a tu Vault.", text: "Inicia sesión y desbloquea tu bóveda para gestionar tus credenciales." },
]

export const layers = [
  { tag: "CAPA 1 · DISPOSITIVO", title: "Dispositivos autorizados.", text: "¿Está este equipo vinculado y permitido? Tú decides cuáles pueden entrar." },
  { tag: "CAPA 2 · CANAL", title: "Conexión privada.", text: "Reduce la exposición directa a Internet de los servicios sensibles." },
  { tag: "CAPA 3 · PERSONA", title: "Identidad independiente.", text: "El acceso de red no sustituye la autenticación del usuario. Verificación adicional prevista." },
  { tag: "CAPA 4 · BÓVEDA", title: "Bóveda cifrada.", text: "Diseño zero-knowledge: los secretos se cifran y descifran en tu equipo." },
]

export const vaultFeatures = [
  "Servicio, usuario, contraseña, URL y notas",
  "Búsqueda y organización por etiquetas",
  "Generador integrado en la bóveda",
]

export const faq = [
  { q: "¿Qué es SecureKeys Connect?", a: "El cliente instalable obligatorio que vincula y verifica tu equipo para establecer la conexión con la aplicación privada." },
  { q: "¿Cómo descargo Connect?", a: "Crea una cuenta, verifícala e inicia sesión. La descarga se hace desde la zona autenticada, no desde esta página." },
  { q: "¿Puedo acceder a mi bóveda desde cualquier navegador?", a: "No. El modelo está diseñado para que la Vault solo sea accesible a través de Connect desde un equipo autorizado, y después de superar los controles de identidad y desbloqueo." },
  { q: "¿Qué pasa si pierdo mi dispositivo?", a: "Se contempla poder revocar su autorización. Revocar un equipo no elimina información que se haya copiado antes." },
  { q: "¿Puede SecureKeys leer mis contraseñas?", a: "La arquitectura prevista es zero-knowledge: el cifrado y descifrado ocurren en tu equipo y el servidor no necesita conocer tus credenciales en claro." },
  { q: "¿Con qué sistemas es compatible?", a: "La primera versión de Connect se plantea para Windows. Otros sistemas quedan pendientes." },
]
