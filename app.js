const modules = {
 sales:["المبيعات والفواتير","إنشاء الفواتير ومتابعة المبيعات."],
 exams:["فحوصات النظر","تسجيل فحص النظر والوصفات الطبية."],
 conversion:["تحويل المقاسات","أداة تحويل مقاس النظارة إلى عدسة لاصقة. يجب إدخال القيم ومراجعتها قبل اعتماد الوصفة."],
 stock:["المخزون","إدارة الإطارات والعدسات والمنتجات."],
 customers:["العملاء","ملفات العملاء وسجل الزيارات والوصفات."],
 staff:["الموظفون والدوام","إدارة الموظفين والحضور والصلاحيات."],
 branches:["الفروع","شارع جلال، الأقصى، النص."],
 reports:["التقارير","ملخصات المبيعات والمخزون والأداء."]
};
const panel=document.querySelector("#module-panel");
document.querySelectorAll("[data-module]").forEach(btn=>btn.addEventListener("click",()=>{
 const item=modules[btn.dataset.module]; if(!item)return;
 panel.querySelector("h2").textContent=item[0];
 panel.querySelector("p").textContent=item[1];
 panel.classList.add("active");
 panel.scrollIntoView({behavior:"smooth",block:"start"});
}));
document.querySelector("#close-panel").addEventListener("click",()=>panel.classList.remove("active"));