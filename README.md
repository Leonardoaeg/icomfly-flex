# iComfly · Flex Clothing
Proyecto privado para gestionar iComfly desde Codex. Incluye [nueve skills](.agents/skills), [continuidad](CONTINUIDAD.md) y [configuración del MCP](LEEME.md).

## Primer uso en otro equipo
Inicia sesión en GitHub con acceso al repositorio. Con Git instalado, ejecuta una vez en una carpeta nueva o utiliza **Clone repository** en GitHub Desktop.

~~~sh
git clone https://github.com/Leonardoaeg/icomfly-flex.git
cd icomfly-flex
~~~

Abre la carpeta clonada en Codex. Configura icomgly en ese equipo siguiendo el paso 2 de [LEEME.md](LEEME.md). Prueba «Ejecuta únicamente info_tienda y verifica Flex Clothing». Luego escribe «Inicio iComfly». El ZIP sirve como copia puntual. Para sincronizar usa el clon.

## Sincronización automática en ambos computadores
Usa el clon de Git y abre su raíz en Codex. La automatización requiere Git, Node.js 18 o posterior disponibles en el entorno de Codex y una conexión de GitHub con acceso de escritura al repositorio privado. Comprueba con `git fetch origin`, `node --version` y `git --version`. El conector de iComfly se configura aparte.

### Activación única en cada equipo
1. Si ya tienes el clon en main, revisa `git status` y ejecuta `git pull --ff-only origin main` con el árbol limpio. Si solo tienes un ZIP, usa un clon nuevo y conserva aparte las mejoras locales.
2. Abre la raíz del clon como proyecto de confianza en Codex. Revisa [.codex/hooks.json](.codex/hooks.json) y [sincronizar.mjs](sincronizar.mjs). Desde la raíz abre la CLI con `codex`, escribe `/hooks` y aprueba las dos acciones del proyecto en el mismo perfil que utilizarás. Si cambia la definición, Codex puede pedir revisión de nuevo.
3. Inicia una sesión nueva en esa carpeta. No hace falta solicitar sincronización en cada chat. Para una comprobación manual ejecuta `node sincronizar.mjs inicio` y consulta `.git/flex-sync.log`. Si Git necesita iniciar sesión, hazlo manualmente con `git fetch origin`.

### Funcionamiento
- Al iniciar o reanudar una sesión, SessionStart descarga main solo si puede avanzar sin sobrescribir trabajo local. Abrir una carpeta sin empezar ni reanudar una sesión no dispara este evento.
- Al finalizar un turno principal, Stop registra y sube mejoras guardadas en .agents/skills. Incluye SKILL.md, agents/openai.yaml, referencias Markdown y scripts .mjs de los skills de iComfly. No copia instalaciones personales, el ZIP, los chats, el catálogo ni los cambios locales de otros directorios. No configura la tienda.
- Los archivos en esas rutas se pueden enviar sin otra confirmación, incluso si ya estaban modificados antes del turno. No dejes allí borradores privados. Hay filtros básicos de secretos, no una garantía de detección. Un envío interrumpido se vuelve a intentar al iniciar o terminar otro turno.
- Si hay conflictos, eliminaciones, archivos no admitidos, cambios ya preparados u otra rama, revisa el aviso, `git status` y el registro local. Si las dos copias cambiaron, pide a Codex comparar los cambios y conciliarlos sin descartar nada. No fuerces el envío. Si quedó un archivo .git/flex-sync.lock tras un cierre inesperado, comprueba que su proceso ya terminó antes de retirarlo.
- Para pausar la sincronización en un equipo, desactiva ambas acciones en `/hooks`. Los cambios de GitHub llegan a la otra copia al iniciar o reanudar la siguiente sesión, sin un servicio permanente.

[Documentación de hooks de Codex](https://developers.openai.com/codex/hooks/)

## Privacidad
Mantén este repositorio privado. No guardes URL privadas del conector, claves, conversaciones identificables ni sesiones. Usa privado/ para material exclusivamente local. El historial de Git guarda las versiones del proyecto.
