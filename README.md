# iComfly · Flex Clothing
Proyecto privado para gestionar iComfly desde Codex. Incluye [nueve skills](.agents/skills), [continuidad](CONTINUIDAD.md) y [configuración del MCP](LEEME.md).

## Primer uso en otro equipo
Inicia sesión en GitHub con acceso al repositorio. Con Git instalado, ejecuta una vez en una carpeta nueva o utiliza **Clone repository** en GitHub Desktop.

~~~sh
git clone https://github.com/Leonardoaeg/icomfly-flex.git
cd icomfly-flex
~~~

Abre la carpeta clonada en Codex. Configura icomgly en ese equipo siguiendo el paso 2 de [LEEME.md](LEEME.md). Prueba «Ejecuta únicamente info_tienda y verifica Flex Clothing». Luego escribe «Inicio iComfly». El ZIP sirve como copia puntual. Para sincronizar usa el clon.

## Cada vez que cambies de equipo
1. Antes de trabajar, pide «Actualiza los skills desde GitHub» o ejecuta `git pull --ff-only origin main` en main. Si hay cambios locales, revísalos antes. Abre un chat nuevo después de actualizar.
2. Edita las versiones de .agents/skills dentro del proyecto en ambos equipos. Las copias personales de Codex, el complemento archivado y el ZIP no se sincronizan. Los cambios de Git no modifican la tienda.
3. Al acabar, pide «Sube a GitHub los cambios revisados de los skills». En GitHub Desktop selecciona los archivos, haz Commit y Push origin. En terminal para cambios exclusivamente en skills, revisa los archivos preparados antes de confirmar.

~~~sh
git status --short
git add -- .agents/skills
git diff --cached
git commit -m "Actualiza instrucciones de venta"
git push origin main
~~~

Si Git indica historias divergentes, conserva ambas versiones y pide a Codex comparar los cambios. Nunca fuerces el envío. Evita editar el mismo archivo a la vez en ambos equipos. La sincronización es bajo demanda.

## Privacidad
Mantén este repositorio privado. No guardes URL privadas del conector, claves, conversaciones identificables ni sesiones. Usa privado/ para material exclusivamente local. El historial de Git guarda las versiones del proyecto.
