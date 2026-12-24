import {mkdirSync,readFileSync,writeFileSync,readdirSync,existsSync,lstatSync} from 'node:fs'
import {homedir} from 'node:os'
import {join,dirname,relative} from 'node:path'
import {fileURLToPath} from 'node:url'
const [from,id]=process.argv.slice(2)
const valid=x=>/^st_[a-z0-9]{6,48}$/.test(x||'')
if(!valid(from)||!valid(id)||from===id)throw Error('Se requieren dos ID de tienda válidos y diferentes')
const src=fileURLToPath(new URL('../../',import.meta.url))
const parent=join(homedir(),'iComfly-Tiendas')
const dest=join(parent,id)
const alias='icomfly_'+id
const files=new Map()
function collect(dir){
 for(const f of readdirSync(dir,{withFileTypes:true})){
  const file=join(dir,f.name)
  if(f.isDirectory()){collect(file);continue}
  if(!f.isFile()||!/(\.md|\.yaml|\.mjs)$/.test(f.name))throw Error('Archivo no admitido')
  let body=readFileSync(file,'utf8')
  if(!file.endsWith('.mjs')){
   body=body.replaceAll('icomgly',alias).replaceAll('Sofía','[asesora]').replaceAll('Herencia Joyería','[marca]').replaceAll('Colección Milagrosa','colección [nombre]')
    .replace(/En Flex Clothing propone seguimiento local apagado sin alterar cantidades al configurar catálogo\./g,'Pregunta si se debe activar el control de stock y respeta lo acordado.')
    .replace(/Preferencia del comercio en altas .*?sin cambiar cantidades\./g,'Confirma la política local antes de cambiar el seguimiento. No cambies cantidades.')
   if(/Flex Clothing|st_[a-z0-9]{12,}/i.test(body.replaceAll(alias,'')))throw Error('Revisa una referencia de otra tienda en '+f.name)
  }
  files.set(join('.agents','skills',relative(src,file)),body)
 }
}
for(const name of ['asistentes','bienvenida','caidas','chats','guiado','mejora','producto','prompt'])collect(join(src,'icomfly-'+name))
files.set('GUIA.md',readFileSync(join(src,'icomfly-tienda','references','gestion.md'),'utf8'))
files.set('AGENTS.md','# Gestión local exclusiva de '+id+'\n\nUsa solo el MCP '+alias+'. Verifica info_tienda antes de operar. Detente si el ID difiere o falta el alias. No uses conectores alternativos ni datos de otro comercio. Lee GUIA.md y ESTADO.md. Consulta las instrucciones en .agents/skills locales antes de las copias personales. Este proyecto es privado. No subas datos a GitHub. Pide aprobación de los cambios, comprueba el resultado y separa la activación. No crees otra tienda ni otro chat de alta.\n')
files.set('ESTADO.md','# Alta de '+id+'\n\nConector esperado: '+alias+'\n\nPendiente de validar identidad, plan, moneda y zona horaria. Continúa con GUIA.md desde el primer paso pendiente. No guardar claves, URLs privadas ni datos de compradores.\n')
files.set('.gitignore','*\n')
if(existsSync(parent)&&lstatSync(parent).isSymbolicLink())throw Error('Directorio enlazado')
for(let d=parent;dirname(d)!==d;d=dirname(d))if(existsSync(join(d,'.git')))throw Error('El destino debe estar fuera de otros repositorios')
mkdirSync(parent,{recursive:true,mode:0o700})
if(existsSync(dest))throw Error('Ya existe. Verifica el proyecto sin sobrescribirlo: '+dest)
mkdirSync(dest,{mode:0o700})
for(const [key,body] of files){
 const f=join(dest,key)
 mkdirSync(dirname(f),{recursive:true,mode:0o700})
 writeFileSync(f,body,{flag:'wx',mode:0o600})
}
console.log(JSON.stringify({dest,alias,archivos:files.size}))
