const STORAGE_KEY = "employee-management-records";
const $ = (id) => document.getElementById(id);
let employees = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
if (!employees.length) {
  employees = [
    {id:1,name:"Aarav Mehta",email:"aarav@example.com",department:"Engineering",role:"Frontend Developer",status:"Active"},
    {id:2,name:"Diya Kapoor",email:"diya@example.com",department:"Human Resources",role:"HR Executive",status:"Active"},
    {id:3,name:"Rohan Verma",email:"rohan@example.com",department:"Operations",role:"Team Coordinator",status:"On leave"}
  ];
  save();
}
$("today").textContent = new Date().toLocaleDateString("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(employees));render();}
function render(){
  const q=$("search").value.toLowerCase();
  const filtered=employees.filter(e=>[e.name,e.email,e.department,e.role].some(v=>v.toLowerCase().includes(q)));
  $("totalCount").textContent=employees.length;
  $("activeCount").textContent=employees.filter(e=>e.status==="Active").length;
  $("deptCount").textContent=new Set(employees.map(e=>e.department)).size;
  $("employeeRows").innerHTML=filtered.map(e=>`<tr><td>${escapeHTML(e.name)}</td><td>${escapeHTML(e.email)}</td><td>${escapeHTML(e.department)}</td><td>${escapeHTML(e.role)}</td><td><span class="pill ${e.status==="Active"?"":"leave"}">${escapeHTML(e.status)}</span></td><td><button class="delete" data-delete="${e.id}">Delete</button></td></tr>`).join("");
  $("empty").hidden=filtered.length>0;
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function openDialog(){$("employeeDialog").showModal();}
$("addTop").addEventListener("click",openDialog);
$("closeDialog").addEventListener("click",()=>$("employeeDialog").close());
$("search").addEventListener("input",render);
$("employeeRows").addEventListener("click",e=>{
  const id=Number(e.target.dataset.delete);
  if(id && confirm("Delete this employee record?")){employees=employees.filter(emp=>emp.id!==id);save();}
});
$("employeeForm").addEventListener("submit",e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(e.target).entries());
  employees.push({id:Date.now(),...data});
  save();e.target.reset();$("employeeDialog").close();
});
render();
