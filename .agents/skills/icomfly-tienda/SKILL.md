---
name: icomfly-tienda
description: "Crear una tienda adicional dentro de la misma cuenta y plan de iComfly, verificar condiciones, preparar su conexión independiente y abrir un chat de gestión guiado. También para retomar el alta o configurar una tienda recién creada."
---
# Alta de tienda en iComfly

## Entrada
Distingue diseñar el proceso de ejecutarlo. «Nueva tienda iComfly» inicia una entrevista. «Gestionar tienda existente» salta la creación. Si la solicitud incluye abrir un chat, hazlo en el proyecto de destino tan pronto quede identificado. Nunca crees una tienda de prueba para probar el skill. Usa español y recoge solo lo pendiente, en grupos de hasta tres preguntas. Ofrece editar, aprobar o pausar. Muestra la etapa, la tienda y lo que se hará al aprobar.

## 1. Cuenta y cupo
En el proyecto de origen ejecuta primero info_tienda con su conector. Confirma con el propietario y el panel la cuenta y tienda de origen. El nombre del plan por sí solo no acredita cupos, facturación compartida ni gratuidad. Inspecciona selector, suscripción y condiciones visibles. Comprueba si la tienda ya existe por nombre y país, y por ID si está disponible. Si existe, ofrece retomar. Ante homónimos, resuelve con ID.

Pregunta si falta «¿Cómo se llamará la tienda, en qué país venderá y qué tipo de productos manejará?». Sugiere moneda y zona horaria para validarlas, sin asumir que son las del origen. No pidas teléfono, claves o conexiones todavía. Resume nombre, país, cuenta, plan, coste y límites observados. Si hay cobro, cambio de plan, cupo agotado o no se puede comprobar que está incluida, detén el alta. Para este encargo solo se permite el mismo plan. Consulta al usuario por evidencia de la suscripción o confirmación del proveedor, sin contactarlo por iniciativa propia. Puedes seguir preparando el borrador.

## 2. Alta con autorización
Antes de crear, obtener aprobación explícita del resumen si aún no existe. Comprueba herramientas reales de la sesión. Si el MCP no ofrece alta, usa el panel autorizado. En iComfly, abre el selector superior de tienda → Crear nueva tienda → Nombre de la tienda → Selecciona el país. Revisa el nombre y la selección antes de pulsar Crear. Si se muestra otro coste o términos nuevos, detente antes de aceptarlos. No crear cuentas ni contratar otro plan. No copiar números de WhatsApp, catálogos, memorias, píxeles, flujos, políticas ni personal.

Comprueba alta en el selector y verifica el identificador real y la suscripción del destino. Si hay un error de red, revisa el selector antes de repetir. Si no se puede confirmar el ID, registra «alta por verificar» y no repitas Crear. Cambiar de tienda en el navegador no cambia la identidad del MCP. Ninguna escritura de destino debe pasar por el conector de origen.

## 3. Aislamiento y chat
Con el ID real, diferente del de origen, prepara un proyecto local aislado. Desde la carpeta de este skill ejecuta con Node 18 o posterior:

    node scripts/proyecto.mjs ID_ORIGEN ID_DESTINO

El script crea exclusivamente archivos locales en la carpeta personal iComfly-Tiendas, sin activar servicios, acceder a GitHub ni copiar conexiones. Si ya existe, comprueba identidad y continúa en esa carpeta. No reemplaces trabajo del usuario. Las copias locales de los ocho skills operativos son independientes. No publiques sus datos en el repositorio de skills ni heredes los hooks del origen.

Abre la ruta devuelta como proyecto de Codex con codex app y esa ruta, o mediante la interfaz si está disponible. Consulta list_projects y compara la ruta absoluta exacta. Si el usuario pidió el chat de gestión, busca primero uno del mismo ID en ese proyecto. Reutilízalo cuando exista. De lo contrario usa create_thread con el projectId verificado, entorno local y título «iComfly · Gestión · NOMBRE · ID». Usa el primer mensaje de references/gestion.md. Nunca abras el chat de gestión dentro del proyecto de origen. Si el proyecto aún no aparece, da la ruta y el mensaje inicial listo para pegar. Si no está autorizado abrir el chat, ofrece el mensaje. Reporta por separado proyecto preparado, chat creado y MCP validado. No generes chats en cadena.

## 4. Trabajo dentro del chat nuevo
El chat de destino realiza la entrevista de references/gestion.md. Si se invoca este skill para continuar un alta ya iniciada, comprueba su registro privado y retoma la siguiente decisión sin volver a crear tienda o chat. En destino usa únicamente el alias asignado. Ningún secreto se solicita en el chat. Si falta MCP, se puede preparar el borrador de configuración sin escribir. Verifica cada cambio en vivo. Mantén separados alta, configuración y lanzamiento.
