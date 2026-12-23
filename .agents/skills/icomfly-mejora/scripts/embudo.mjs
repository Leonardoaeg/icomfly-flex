import {readFileSync} from 'node:fs'
const rows=JSON.parse(readFileSync(0,'utf8'))
if(!Array.isArray(rows))throw Error('Se requiere una lista')
const stages=['inicio','bienvenida','precio','envio','variante','datos','confirmacion']
const states=['pedido','rechazo','silencio','abierto','espera_equipo','incierto']
const reasons=['precio','envio','confianza','disponibilidad','pago','tiempo','otro','desconocido']
const stores=new Set(rows.map(r=>String(r?.tiendaId??'sin-id')))
if(stores.size>1)throw Error('Calcula cada tienda por separado')
const seen=new Set()
for(const [i,r] of rows.entries()){
 if(!r?.id||seen.has(String(r.id))||!states.includes(r.estado)||!Array.isArray(r.etapas)||r.etapas[0]!=='inicio'||r.etapas.some(e=>!stages.includes(e))||typeof r.objecionPrecio!=='boolean'||(r.estado==='rechazo'?!reasons.includes(r.motivo):!!r.motivo)||(r.motivo==='precio'&&(!r.objecionPrecio||!r.etapas.includes('precio'))))throw Error('Revisa estado, etapas, motivo o ID duplicado en fila '+(i+1))
 seen.add(String(r.id))
}
function tasa(base,f){
 const n=base.filter(f).length,d=base.length
 return {n,d,porcentaje:d?Math.round(10000*n/d)/100:null}
}
const pedido=r=>r.estado==='pedido',perdida=r=>['rechazo','silencio'].includes(r.estado)
function resumen(a){
 const b=a.filter(r=>pedido(r)||perdida(r)),p=b.filter(r=>r.etapas.includes('precio'))
 const abandono=b.filter(perdida)
 const expuestas=a.filter(r=>r.bienvenidaEntregada===true&&typeof r.respuestaInicial==='boolean')
 return {respuestaInicial:tasa(expuestas,r=>r.respuestaInicial),inicios:a.length,evaluables:b.length,indicio:b.length<20,estados:Object.fromEntries(states.map(s=>[s,a.filter(r=>r.estado===s).length])),
 pedidosSobreInicios:tasa(a,pedido),conversion:tasa(b,pedido),caida:tasa(b,perdida),
 rechazoPrecio:tasa(p,r=>r.motivo==='precio'),
 silencioTrasPrecio:tasa(p,r=>r.estado==='silencio'&&r.etapas.at(-1)==='precio'),
 recuperacionPrecio:tasa(b.filter(r=>r.objecionPrecio),pedido),
 causas:Object.fromEntries(reasons.map(m=>[m,tasa(abandono,r=>(r.motivo||'desconocido')===m)])),
 porEtapa:Object.fromEntries(stages.map(e=>[e,tasa(b.filter(r=>r.etapas.includes(e)),r=>perdida(r)&&r.etapas.at(-1)===e)]))}
}
function grupo(keys){
 const map=new Map()
 for(const r of rows){
  const k=JSON.stringify(keys.map(key=>r[key+'Id']!=null&&String(r[key+'Id']).trim()?'#'+String(r[key+'Id']):r[key]||'Sin atribución'))
  if(!map.has(k))map.set(k,[])
  map.get(k).push(r)
 }
 return [...map].map(([k,a])=>({grupo:JSON.parse(k),...resumen(a)}))
}
console.log(JSON.stringify({total:resumen(rows),productos:grupo(['producto']),campanas:grupo(['campana']),cruce:grupo(['producto','campana']),asistentesPorProducto:grupo(['producto','asistente'])}))
