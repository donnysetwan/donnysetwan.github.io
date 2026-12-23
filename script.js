const isi = document.getElementById("isi");
const NAMA = {novel:"Novel",cerpen:"Cerpen",puisi:"Puisi",blog:"Blog",lukisan:"Lukisan",fotografi:"Fotografi",kartografi:"Kartografi"};
const tgl = t => new Date(t+"T00:00").toLocaleDateString("id-ID",{day:"numeric",month:"long",year:"numeric"});
const urut = [...KARYA].sort((a,b)=>b.tanggal.localeCompare(a.tanggal));

function daftar(list){
  if(!list.length) return "<p>Belum ada karya di sini.</p>";
  return '<ul class="daftar">'+list.map(k=>`<li><a href="#/karya/${k.id}">${k.judul}</a><small>${NAMA[k.kategori]}, ${tgl(k.tanggal)}</small></li>`).join("")+"</ul>";
}
function galeri(list){
  if(!list.length) return "<p>Belum ada karya di sini.</p>";
  return '<div class="galeri">'+list.map(k=>`<a href="#/karya/${k.id}">${k.gambar?`<img src="${k.gambar}" alt="${k.judul}">`:""}${k.judul}</a>`).join("")+"</div>";
}
function tampil(){
  const [hal="", id] = location.hash.slice(2).split("/");
  const k = KARYA.find(x=>x.id===id);
  if(hal==="karya" && k)
    isi.innerHTML = `<h1>${k.judul}</h1><p><small>${NAMA[k.kategori]}, ${tgl(k.tanggal)}</small></p><br>${k.gambar?`<img src="${k.gambar}" alt="${k.judul}"><br>`:""}<div class="teks">${k.isi||""}</div>`;
  else if(NAMA[hal]){
    const list = urut.filter(x=>x.kategori===hal);
    const seni = ["lukisan","fotografi","kartografi"].includes(hal);
    isi.innerHTML = `<h1>${NAMA[hal]}</h1>`+(seni?galeri(list):daftar(list));
  }
  else if(hal==="arsip") isi.innerHTML = "<h1>Arsip</h1>"+daftar(urut);
  else if(hal==="tentang") isi.innerHTML = `<h1>Tentang Saya</h1><p class="teks">${TENTANG}</p>`;
  else isi.innerHTML = "<h1>Karya terbaru</h1>"+daftar(urut.slice(0,5));
  const aktif = hal==="karya" && k ? k.kategori : hal;
  grup.forEach(g=>g.firstElementChild.classList.toggle("aktif", !!g.querySelector(`[href="#/${aktif}"]`)));
  document.querySelectorAll("nav>a").forEach(a=>a.classList.toggle("aktif", a.hash==="#/"+aktif));
  tutup(); scrollTo(0,0);
}

const grup = document.querySelectorAll(".grup");
// Sub menu berbentuk kolom: nama kategori, lalu 4 karya terbaru
document.querySelectorAll(".sub").forEach(s=>{
  s.innerHTML = [...s.children].map(a=>{
    const kat = a.hash.slice(2);
    const baru = urut.filter(k=>k.kategori===kat).slice(0,4).map(k=>`<a href="#/karya/${k.id}">${k.judul}</a>`).join("");
    return `<div class="kolom"><a class="judul" href="#/${kat}">${NAMA[kat]}</a>${baru}</div>`;
  }).join("");
});
function tutup(kecuali){
  grup.forEach(g=>{ if(g!==kecuali){ g.classList.remove("buka"); g.firstElementChild.setAttribute("aria-expanded","false"); }});
}
function buka(g){ tutup(g); g.classList.add("buka"); g.firstElementChild.setAttribute("aria-expanded","true"); }
grup.forEach(g=>{
  g.firstElementChild.onclick=()=>buka(g);
  g.firstElementChild.onpointerenter=e=>{ if(e.pointerType==="mouse") buka(g); };
});
document.querySelector("header").onpointerleave=e=>{ if(e.pointerType==="mouse") tutup(); };
document.addEventListener("click",e=>{ if(!e.target.closest(".grup")) tutup(); });
document.addEventListener("keydown",e=>{ if(e.key==="Escape") tutup(); });

const tombol = document.getElementById("tema");
function pakai(t){
  document.documentElement.dataset.tema = t;
  tombol.textContent = t==="gelap" ? "Cerah" : "Gelap";
  try{ localStorage.setItem("tema",t); }catch(e){}
}
tombol.onclick=()=>pakai(document.documentElement.dataset.tema==="gelap"?"cerah":"gelap");
let awal="cerah"; try{ awal=localStorage.getItem("tema")||"cerah"; }catch(e){}
pakai(awal);
addEventListener("hashchange",tampil); tampil();
