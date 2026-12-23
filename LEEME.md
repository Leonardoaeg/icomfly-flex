# iComfly portátil · Flex Clothing
Paquete privado para otro equipo de confianza. No subir a repositorios públicos. No hace falta copiar todo el perfil de Codex.

## 1. Abrir el proyecto
1. Instala Codex en el segundo computador e inicia sesión con tu cuenta autorizada. Extrae TODO el ZIP, incluida la carpeta oculta .agents. En Windows usa una ruta corta como C:\Flex. En macOS conserva los archivos ocultos.
2. Abre como proyecto la carpeta que contiene AGENTS.md, CONTINUIDAD.md y .agents. Si Codex pide confianza, revisa los archivos y confía en la carpeta si es tu copia. Abre un chat nuevo.
3. Escribe «Lee AGENTS.md y CONTINUIDAD.md. Lista los nueve skills locales de .agents/skills sin conectarte todavía». Si el menú no los muestra, pide leer directamente .agents/skills/icomfly-guiado/SKILL.md. No hace falta instalar el complemento por separado. Para usar los skills en otro proyecto copia las carpetas de .agents/skills en la ubicación equivalente, sin reemplazar versiones propias.
4. Node.js se usa solo para las dos calculadoras embudo.mjs. Funcionan sin paquetes npm adicionales. Sin Node, pide el cálculo con los criterios de icomfly-caidas.

## 2. Conectar iComfly
En Flex Clothing abre Administración → Conector MCP. Obtén la URL privada de conexión de la tienda. Si el panel lo ofrece, crea una conexión separada para el nuevo equipo con los permisos necesarios. Conserva la conexión anterior. No envíes claves por chat ni pegues la URL en este proyecto.
En configuración de Codex, en servidores MCP, agrega un servidor HTTP con nombre exacto icomgly y la URL completa que genera iComfly. Si lo configuras manualmente, abre el config.toml personal de Codex, normalmente en ~/.codex/config.toml. Añade solo este bloque si todavía no existe y sustituye el marcador en privado. Si existe, revisa la conexión sin duplicarla ni sobrescribir la de otro comercio.

~~~toml
[mcp_servers.icomgly]
enabled = true
url = "REEMPLAZAR_POR_LA_URL_PRIVADA_COMPLETA"
~~~

Reabre Codex. Para comprobar la conexión envía este primer mensaje en un chat nuevo.

> Ejecuta únicamente info_tienda del MCP icomgly. Devuelve nombre, ID, moneda y zona horaria. No hagas cambios.

Resultado esperado: Flex Clothing · st_d7a0a94b41fe601d14dc9f96 · COP · America/Bogota. Si difiere, detente y revisa la conexión. No uses una dirección de otro comercio. Las sesiones de Dropi, Lucid Sales, Mastershop y el panel web de iComfly se inician por separado cuando se requieran. No se transfieren cookies ni accesos. Las pruebas reales del entrenador consumen créditos.

## 3. Empezar
- «Inicio iComfly» abre el menú.
- «Usa $icomfly-guiado para preparar un producto nuevo. Te paso el enlace de Dropi y revisamos ficha, bienvenida y reglas antes de aplicar».
- «Vamos a migrar otro producto desde Lucid Sales. Comprueba ambos proveedores y muéstrame el comparativo antes de publicar».
- «Retoma San Benito #119837. Compara los chats posteriores a la corrección con los anteriores, sin mezclar versiones. Solo lectura».
- «Audita la garantía de Combo Snake #119407. No modifiques nada».

## 4. Mapa
- .agents/skills incluye el coordinador guiado, producto, bienvenida, prompt, asistentes, chats, caídas, mejora y operador-icomfly, con referencias de WhatsApp y migración.
- manuales incluye el documento maestro, el manual operativo y un inventario histórico del MCP. Consultar los parámetros vigentes antes de cada uso.
- complemento contiene Operador iComfly 1.4.0 como referencia opcional, con el correo del autor retirado. El proyecto ya incorpora su skill.
- icomfly contiene el caso de San Benito y material comercial. CONTINUIDAD.md permite retomar el trabajo.
- En GitHub consulta README.md para sincronizar ambos equipos. El manifiesto SHA256.txt corresponde al ZIP original.

Documentación de Codex: [Skills](https://developers.openai.com/codex/skills/) y [MCP](https://developers.openai.com/codex/mcp/).

