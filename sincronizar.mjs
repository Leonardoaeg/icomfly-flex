import {execFileSync} from 'node:child_process'
import {existsSync,readFileSync,writeFileSync,unlinkSync,lstatSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
const root=fileURLToPath(new URL('.',import.meta.url))
const url='https://github.com/Leonardoaeg/icomfly-flex.git'
const mode=process.argv[2]
const env={...process.env,GIT_TERMINAL_PROMPT:'0',GCM_INTERACTIVE:'never'}
const git=(...args)=>execFileSync('git',args,{cwd:root,env,encoding:'utf8',timeout:24000,stdio:['ignore','pipe','pipe'],windowsHide:true}).trimEnd()
const list=(...args)=>git(...args).split('\0').filter(Boolean)
function check(ok,msg){if(!ok)throw new Error(msg)}
let lock,held=false,status
const note=msg=>{if(status)writeFileSync(status,new Date().toISOString()+' '+msg+'\n')}
const allowed=/^\.agents\/skills\/(?:icomfly-[a-z0-9-]+|operador-icomfly)\/(?:SKILL\.md|agents\/openai\.yaml|(?:references|referencias)\/[\w.-]+\.md|scripts\/[\w.-]+\.mjs)$/
function validate(path,body){
 check(allowed.test(path)&&body.length<500000&&!body.includes('\0'),'Archivo fuera del alcance automático')
 check(!/(?:icf_[\w-]{8,}|api\.icomfly\.com\/mcp\/[^\s]+|github_pat_|gh[pousr]_[\w-]{12,}|-----BEGIN .*PRIVATE KEY|bearer\s+[\w.-]{12,}|\b3\d{9}\b|[\w.+-]+@[\w.-]+\.[a-z]{2,}|^(?:<<<<<<<|=======|>>>>>>>))/im.test(body),'Posible secreto, dato personal o conflicto en un skill')
 if(path.endsWith('/SKILL.md'))check(body.startsWith('---')&&body.includes('name: '+path.split('/')[2])&&body.includes('description:'),'Ficha de skill incompleta')
}
function sync(){
 check(['inicio','fin'].includes(mode),'Usa inicio o fin')
 check(resolve(git('rev-parse','--show-toplevel'))===resolve(root),'Raíz inesperada')
 const dir=git('rev-parse','--absolute-git-dir')
 lock=resolve(dir,'flex-sync.lock')
 status=resolve(dir,'flex-sync.log')
 check(!existsSync(lock),'Otra sincronización en curso. Revisa flex-sync.lock si persiste')
 writeFileSync(lock,String(process.pid),{flag:'wx'});held=true
 check(git('remote','get-url','--all','origin')===url&&git('remote','get-url','--push','--all','origin')===url,'Origen distinto al repositorio privado')
 check(git('branch','--show-current')==='main','Solo se sincroniza main')
 check(!['MERGE_HEAD','rebase-merge','rebase-apply','CHERRY_PICK_HEAD','REVERT_HEAD','index.lock'].some(k=>existsSync(resolve(dir,k))),'Git tiene una operación pendiente')
 check(!git('diff','--cached','--name-only'),'Hay archivos preparados manualmente')
 const changes=list('ls-files','-m','-o','--exclude-standard','-z','--','.agents/skills/')
 const pending=resolve(dir,'flex-pending')
 if(mode==='fin'&&!changes.length&&!existsSync(pending))return
 git('fetch','--no-tags','origin','refs/heads/main:refs/remotes/origin/main')
 const head=git('rev-parse','HEAD'), remote=git('rev-parse','origin/main')
 if(existsSync(pending)){
   check(readFileSync(pending,'utf8')===head,'Revisar publicación pendiente')
   if(head!==remote){
     check(git('rev-parse','HEAD^')===remote,'Ambos equipos tienen cambios. Conciliar sin sobrescribir')
     git('push','origin',head+':refs/heads/main')
   }
   unlinkSync(pending)
 }else if(head!==remote){
   check(git('merge-base','HEAD','origin/main')===head,'Hay commits locales. Revisar antes de integrar')
   check(!git('status','--porcelain'),'Hay cambios locales y remotos. Revisa antes de integrar')
   git('merge','--ff-only',remote)
   note('Actualizado a '+remote)
   console.log(JSON.stringify({systemMessage:'iComfly actualizado. Relee los skills del proyecto antes de usarlos.'}))
   return
 }
 if(!changes.length||mode==='inicio'){note(changes.length?'Cambios locales pendientes del fin de turno':'Al día '+head);return}
 for(const f of changes){
   check(allowed.test(f)&&existsSync(resolve(root,f))&&lstatSync(resolve(root,f)).isFile(),'Eliminación o archivo inesperado. Revisión manual')
   validate(f,readFileSync(resolve(root,f),'utf8'))
 }
 // Índice temporal independiente. No añadir cambios de otros trabajos.
 const idx=resolve(dir,'flex-index-'+process.pid)
 env.GIT_INDEX_FILE=idx
 try{
   git('read-tree',head)
   git('add','--',...changes)
   const files=list('diff','--cached','--name-only','-z')
   if(!files.length)return
   for(const f of files){
     check(git('ls-files','-s','--',f).startsWith('100'),'Tipo de archivo inesperado')
     validate(f,git('show',':'+f))
     if(f.endsWith('.mjs'))execFileSync(process.execPath,['--check'],{input:git('show',':'+f),stdio:['pipe','ignore','pipe']})
   }
   const tree=git('write-tree')
   const commit=git('-c','user.name=Leonardoaeg','-c','user.email=Leonardoaeg@users.noreply.github.com','commit-tree',tree,'-p',head,'-m','Actualiza skills de iComfly desde Codex')
   delete env.GIT_INDEX_FILE
   check(!git('diff','--cached','--name-only')&&git('branch','--show-current')==='main','Cambió el índice o la rama')
   git('update-ref','refs/heads/main',commit,head)
   git('restore','--staged','--source='+commit,'--',...files)
   writeFileSync(pending,commit)
   git('push','origin',commit+':refs/heads/main')
   unlinkSync(pending)
   note('Publicado '+commit)
   console.log(JSON.stringify({systemMessage:'Skills de iComfly publicados en GitHub '+commit.slice(0,8)}))
 }finally{delete env.GIT_INDEX_FILE;if(existsSync(idx))unlinkSync(idx)}
}
try{sync()}catch(e){
 const msg='Sincronización de iComfly en pausa. '+(e.cmd||e.code?'Comprueba Git, red y acceso a GitHub.':e.message)
 if(held)note(msg)
 console.error(msg); console.log(JSON.stringify({systemMessage:msg}));process.exitCode=1
}finally{if(held)unlinkSync(lock)}

