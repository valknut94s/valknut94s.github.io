'use strict';
const el=id=>document.getElementById(id);
const url=new URL('./',location.href);
const publicPage=location.protocol==='https:' && location.hostname.endsWith('.github.io');
const account=location.hostname.split('.')[0];
const repo=url.pathname.split('/')[1]||location.hostname;
const project=account+'/'+repo;
const photo=el('shot');
function gallery(cover){
 photo.src=cover?'cover.png':'interfaz.png';
 el('toggle').textContent=cover?'Ver interfaz':'Ver portada';
}
el('toggle').onclick=()=>gallery(photo.src.endsWith('/interfaz.png'));
document.querySelectorAll('.preview').forEach(btn=>btn.onclick=()=>{gallery(false);el('view').showModal()});
document.querySelectorAll('.close').forEach(btn=>btn.onclick=()=>btn.closest('dialog').close());
document.querySelectorAll('dialog').forEach(d=>d.addEventListener('click',e=>{if(e.target===d)d.close()}));
el('share').onclick=()=>{
 el('local').hidden=publicPage;
 el('net').hidden=!publicPage;
 el('social').showModal();
};
el('fb').href='https://www.facebook.com/sharer/sharer.php?u='+encodeURIComponent(url.href);
el('wa').href='https://wa.me/?text='+encodeURIComponent('PCDRed para VirtualDJ · '+url.href);
el('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText(url.href);el('copy').textContent='¡Copiado!'}
 catch{el('copy').textContent=url.href}
};
if(publicPage){
 el('news').href='https://github.com/'+project+'/releases';
 el('news').textContent='Ver publicaciones en GitHub ↗';
 fetch('https://api.github.com/repos/'+project+'/releases/tags/r42')
 .then(res=>res.ok?res.json():null).then(data=>{
 const asset=data?.assets?.find(a=>a.name==='PCDRed-R42.zip'&&a.size===2691315);
 if(!asset)return;
 el('count').textContent=' · '+asset.download_count.toLocaleString('es')+' descargas en GitHub';
 el('download').href='https://github.com/'+project+'/releases/download/r42/PCDRed-R42.zip';
 }).catch(()=>{});
}
const analyticsToken='';
if(publicPage && /^[a-f0-9]{32}$/i.test(analyticsToken)){
 const notice=el('geo');
 notice.hidden=false;
 notice.textContent='Cloudflare Web Analytics ofrece estadísticas agregadas de visitas por país.';
 const s=document.createElement('script');
 s.src='https://static.cloudflareinsights.com/beacon.min.js';
 s.setAttribute('data-cf-beacon',JSON.stringify({token:analyticsToken}));
 document.head.append(s);
}
