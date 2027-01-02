(()=>{'use strict';
const icons={
 'home':'layout-dashboard','customers':'users-round','exams':'eye','sales':'receipt-text','stock':'package-search','contactLenses':'contact-round','conversion':'arrow-left-right','reports':'chart-no-axes-combined','staff':'users','branches':'git-branch','attendance':'calendar-check','payments':'wallet','purchases':'package-plus','movements':'arrow-left-right','payroll':'hand-coins','settings':'settings',
 'patient-add':'user-round-plus','sale':'shopping-bag','patient-search':'search','reminders':'calendar-clock','contact-lenses':'contact-round','eyewear':'glasses','accounts':'chart-no-axes-combined','statistics':'chart-column','stock-movement':'package','branches-tile':'git-branch'
};
const moduleIcons={customers:'users-round',exams:'eye',sales:'receipt-text',stock:'package-search',contactLenses:'contact-round',conversion:'arrow-left-right',reports:'chart-no-axes-combined',staff:'users',branches:'git-branch',attendance:'calendar-check',payments:'wallet',purchases:'package-plus',movements:'package',payroll:'hand-coins'};
const svg=(name,cls='')=>{const i=document.createElement('i');i.setAttribute('data-lucide',name);i.className=cls;i.setAttribute('aria-hidden','true');return i};
function paint(){
 document.querySelectorAll('.reference-sidebar [data-nav],.reference-sidebar [data-module]').forEach(b=>{if(b.dataset.shawaliIconReady==='1')return;b.dataset.shawaliIconReady='1';const key=b.dataset.nav||b.dataset.module;b.prepend(svg(moduleIcons[key]||icons[key]||'circle'))});
 document.querySelectorAll('.tile .icon-sprite').forEach(el=>{if(el.dataset.shawaliIconReady==='1')return;el.dataset.shawaliIconReady='1';const key=el.getAttribute('aria-label')||'';el.className=el.className.replace(/icon-sprite(?:-\\d+)?/g,'');el.replaceChildren(svg(icons[key]||'circle'))});
 document.querySelectorAll('.saas-kpi-icon').forEach((el,i)=>{if(el.dataset.shawaliIconReady==='1')return;el.dataset.shawaliIconReady='1';el.textContent='';el.append(svg(['wallet','eye','clock-3','alert-triangle'][i]||'circle'))});
 document.querySelectorAll('.saas-shortcuts>button').forEach((b,i)=>{if(b.dataset.shawaliIconReady==='1')return;b.dataset.shawaliIconReady='1';const name=['user-round-plus','eye','receipt-text','clock-3'][i];const first=b.firstChild;if(first&&first.nodeType===3)first.textContent='';b.prepend(svg(name))});
 document.querySelectorAll('.sale-choice-icon').forEach((el,i)=>{if(el.dataset.shawaliIconReady==='1')return;el.dataset.shawaliIconReady='1';el.textContent='';el.append(svg(['glasses','file-text','sun','contact-round'][i]||'circle'))});
 document.querySelectorAll('.bottom-nav button').forEach((b,i)=>{if(b.dataset.shawaliIconReady==='1')return;b.dataset.shawaliIconReady='1';const name=b.id==='nav-settings'?'settings':b.dataset.module==='sales'?'receipt-text':b.dataset.module==='exams'?'eye':'users-round';const span=b.querySelector('span');b.insertBefore(svg(name),span||null);if(b.firstChild?.nodeType===3)b.firstChild.textContent=''});
 document.querySelectorAll('.hero-mascot').forEach(el=>{if(el.dataset.shawaliIconReady==='1')return;el.dataset.shawaliIconReady='1';el.textContent='';el.append(svg('scan-eye'))});
 document.querySelectorAll('.hero-eye').forEach(el=>{if(el.dataset.shawaliIconReady!=='1'){el.dataset.shawaliIconReady='1';el.textContent='';el.append(svg('glasses'))}});
 document.querySelectorAll('.summary-chevron,.tile-arrow,.summary-watermark').forEach(el=>el.remove());
 if(window.lucide)window.lucide.createIcons({attrs:{'stroke-width':1.8}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',paint);else paint();
const mo=new MutationObserver(()=>paint());mo.observe(document.documentElement,{childList:true,subtree:true});
window.shawaliPaintIcons=paint;
})();