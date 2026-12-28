// এখানে নিজের তথ্য বসান
const info={name:"প্রান্ত বড়ুয়া",messenger:"@pranta.barua.788280",whatsapp:"8801338264879",email:"prantabarua4432@gmail.com"};
const $=id=>document.getElementById(id);
$("name").textContent=info.name;
$("m").href="https://m.me/"+info.messenger;
$("w").href="https://wa.me/"+info.whatsapp;
$("e").href="mailto:"+info.email;
const f=$("fab"),b=f.querySelector("button");
b.onclick=()=>b.setAttribute("aria-expanded",f.classList.toggle("open"));
