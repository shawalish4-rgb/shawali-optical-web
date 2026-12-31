const DBKEY="shawali_optical_demo_v1";
const definitions={
 sales:{title:"المبيعات والفواتير",fields:[["customer","اسم العميل"],["item","المنتج"],["amount","المبلغ بالشيكل"],["branch","الفرع"]]},
 exams:{title:"فحوصات النظر",fields:[["customer","اسم العميل"],["date","التاريخ"],["right","العين اليمنى (SPH)"],["left","العين اليسرى (SPH)"],["note","ملاحظات"]]},
 conversion:{title:"تحويل مقاس النظارة إلى عدسة لاصقة",fields:[["eye","العين"],["sphere","قوة النظارة SPH"],["vertex","مسافة العدسة بالملم (افتراضي 12)"]]},
 stock:{title:"المخزون",fields:[["item","اسم المنتج"],["sku","رمز المنتج"],["qty","الكمية"],["price","السعر بالشيكل"]]},
 customers:{title:"العملاء",fields:[["name","اسم العميل"],["phone","رقم الهاتف"],["branch","الفرع"],["note","ملاحظات"]]},
 staff:{title:"الموظفون والدوام",fields:[["name","اسم الموظف"],["phone","رقم الهاتف"],["branch","الفرع"],["role","الدور"]]},
 branches:{title:"الفروع",fields:[["name","اسم الفرع"],["note","ملاحظات"]]},
 reports:{title:"التقارير",fields:[]}
};
let db=JSON.parse(localStorage.getItem(DBKEY)||"{}");
Object.keys(definitions).forEach(k=>db[k] ||= []);
const save=()=>localStorage.setItem(DBKEY,JSON.stringify(db));
let current="sales";
const $=s=>document.querySelector(s);
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function renderHome(){
 $("#summary-sales").textContent=db.sales.length;
 $("#summary-customers").textContent=db.customers.length;
 $("#summary-stock").textContent=db.stock.reduce((n,x)=>n+(Number(x.qty)||0),0);
 $("#summary-exams").textContent=db.exams.length;
}
function openModule(key){
 current=key;const d=definitions[key];$("#module-title").textContent=d.title;
 $("#module-panel").hidden=false;$("#module-form").innerHTML="";
 $("#module-list").innerHTML="";
 $("#module-form").hidden=key==="reports"||key==="conversion";
 $("#module-list").hidden=key==="conversion";
 if(key==="reports"){renderReports();$("#module-panel").scrollIntoView({behavior:"smooth"});return;}
 if(key==="conversion"){renderConversion();$("#module-panel").scrollIntoView({behavior:"smooth"});return;}
 $("#module-form").innerHTML=d.fields.map(([name,label])=>'<label>'+esc(label)+'<input name="'+esc(name)+'" '+(name==="amount"||name==="qty"||name==="price"?'type="number" step="any"':'')+' required></label>').join("")+'<button class="primary" type="submit">حفظ السجل</button>';
 $("#module-form").onsubmit=e=>{e.preventDefault();const obj=Object.fromEntries(new FormData(e.target).entries());obj.id=Date.now().toString();db[key].push(obj);save();e.target.reset();renderList();renderHome();};
 renderList();$("#module-panel").scrollIntoView({behavior:"smooth"});
}
function renderList(){
 const d=definitions[current],rows=db[current]||[];
 $("#module-list").innerHTML=rows.length?'<div class="table-wrap"><table><thead><tr>'+d.fields.map(f=>'<th>'+esc(f[1])+'</th>').join("")+'<th>إجراء</th></tr></thead><tbody>'+rows.map(r=>'<tr>'+d.fields.map(f=>'<td>'+esc(r[f[0]])+'</td>').join("")+'<td><button class="danger" data-delete="'+esc(r.id)+'">حذف</button></td></tr>').join("")+'</tbody></table></div>':'<p class="muted">لا توجد سجلات بعد.</p>';
 $("#module-list").querySelectorAll("[data-delete]").forEach(b=>b.onclick=()=>{if(confirm("حذف هذا السجل؟")){db[current]=db[current].filter(x=>x.id!==b.dataset.delete);save();renderList();renderHome();}});
}
function renderConversion(){
 $("#module-form").hidden=false;$("#module-form").innerHTML='<label>قوة النظارة SPH<input id="conv-sph" type="number" step=".25" value="-4.00"></label><label>مسافة العدسة بالملم<input id="conv-vertex" type="number" step=".5" value="12"></label><button class="primary" id="calc-conv" type="button">احسب القوة التقريبية</button><div class="notice" id="conv-result">أدخل القيم واضغط احسب.</div>';
 $("#calc-conv").onclick=()=>{const f=Number($("#conv-sph").value),v=Number($("#conv-vertex").value)/1000;if(!Number.isFinite(f)||!Number.isFinite(v)||v<0){$("#conv-result").textContent="تحقق من القيم المدخلة.";return;}const power=f/(1-v*f);$("#conv-result").textContent="القوة التقريبية للعدسة اللاصقة: "+(Math.round(power*4)/4).toFixed(2)+" D. النتيجة تقريبية ويجب أن يعتمدها مختص بعد فحص الملاءمة.";};
}
function renderReports(){
 $("#module-list").hidden=false;$("#module-list").innerHTML='<div class="stats"><article><span>إجمالي الفواتير</span><b>'+db.sales.length+'</b></article><article><span>إجمالي المبيعات (₪)</span><b>'+db.sales.reduce((n,x)=>n+(Number(x.amount)||0),0).toFixed(2)+'</b></article><article><span>العملاء</span><b>'+db.customers.length+'</b></article><article><span>سجلات الفحص</span><b>'+db.exams.length+'</b></article></div>';
}
document.querySelectorAll("[data-module]").forEach(b=>b.addEventListener("click",()=>openModule(b.dataset.module)));
$("#close-panel").onclick=()=>$("#module-panel").hidden=true;
$("#export-data").onclick=()=>{const blob=new Blob([JSON.stringify(db,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="shawali-optical-backup.json";a.click();URL.revokeObjectURL(a.href);};
$("#import-data").onchange=e=>{const file=e.target.files[0];if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const incoming=JSON.parse(reader.result);if(!incoming||typeof incoming!=="object")throw Error();db=incoming;Object.keys(definitions).forEach(k=>db[k] ||= []);save();renderHome();alert("تم استيراد النسخة الاحتياطية");}catch{alert("ملف النسخة الاحتياطية غير صالح");}};reader.readAsText(file);};
$("#attendance").onclick=()=>{const name=prompt("اسم الموظف لتسجيل الحضور");if(!name)return;const key="shawali_attendance";const arr=JSON.parse(localStorage.getItem(key)||"[]");arr.push({name,at:new Date().toISOString()});localStorage.setItem(key,JSON.stringify(arr));alert("تم تسجيل حضور "+name+" على هذا الجهاز.");};
renderHome();