(()=>{'use strict';
const icons={
'home':'layout-dashboard','customers':'users-round','exams':'eye','sales':'receipt-text','stock':'package-search','contactLenses':'contact-round','conversion':'arrow-left-right','reports':'chart-no-axes-combined','staff':'users','branches':'git-branch','attendance':'calendar-check','payments':'wallet','purchases':'package-plus','movements':'arrow-left-right','payroll':'hand-coins','settings':'settings',
'patient-add':'user-round-plus','sale':'shopping-bag','patient-search':'search','reminders':'calendar-clock','contact-lenses':'contact-round','eyewear':'glasses','accounts':'chart-no-axes-combined','statistics':'chart-column','stock-movement':'package'
};
const modules={customers:'users-round',exams:'eye',sales:'receipt-text',stock:'package-search',contactLenses:'contact-round',conversion:'arrow-left-right',reports:'chart-no-axes-combined',staff:'users',branches:'git-branch',attendance:'calendar-check',payments:'wallet',purchases:'package-plus',movements:'package',payroll:'hand-coins'};
const make=(name)=>{const n=document.createElement('i');n.setAttribute('data-lucide',name);n.setAttribute('aria-hidden','true');return n};
function paint(){
document.querySelectorAll('.reference-sidebar [data-nav],.reference-sidebar [data-module]').forEach(b=>{if(b.querySelector('[data-lucide]'))return;const k=b.dataset.nav||b.dataset.module;b.prepend(make(modules[k]||icons[k]||'circle'))});
document.querySelectorAll('.tile .icon-sprite').forEach(el=>{if(el.querySelector('[data-lucide]'))return;const k=el.getAttribute('aria-label')||'';el.className=el.className.replace(/\\bicon-sprite(?:-\\d+)?\\b/g,'');el.replaceChildren(make(icons[k]||'circle'))});
document.querySelectorAll('.sale-choice-icon').forEach((el,i)=>{if(el.querySelector('[data-lucide]'))return;el.replaceChildren(make(['glasses','file-text','sun','contact-round'][i]||'circle'))});
document.querySelectorAll('.hero-eye').forEach(el=>{if(!el.querySelector('[data-lucide]'))el.replaceChildren(make('glasses'))});
document.querySelectorAll('.hero-mascot').forEach(el=>{if(!el.querySelector('[data-lucide]'))el.replaceChildren(make('scan-eye'))});
if(window.lucide)window.lucide.createIcons({attrs:{'stroke-width':1.8}});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',paint,{once:true});else paint();
window.shawaliPaintIcons=paint;
})();