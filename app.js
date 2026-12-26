// IMPORTANT: Replace this with your WhatsApp number including country code, digits only.
const WHATSAPP_NUMBER = "916361124774";
const products = [
 {id:1,name:"Tomato",emoji:"🍅",price:35,unit:"kg",cat:"Daily"},
 {id:2,name:"Onion",emoji:"🧅",price:40,unit:"kg",cat:"Daily"},
 {id:3,name:"Potato",emoji:"🥔",price:32,unit:"kg",cat:"Daily"},
 {id:4,name:"Carrot",emoji:"🥕",price:60,unit:"kg",cat:"Daily"},
 {id:5,name:"Cucumber",emoji:"🥒",price:35,unit:"kg",cat:"Daily"},
 {id:6,name:"Capsicum",emoji:"🫑",price:70,unit:"kg",cat:"Daily"},
 {id:7,name:"Brinjal",emoji:"🍆",price:45,unit:"kg",cat:"Daily"},
 {id:8,name:"Cauliflower",emoji:"🥦",price:45,unit:"piece",cat:"Daily"},
 {id:9,name:"Spinach",emoji:"🥬",price:20,unit:"bunch",cat:"Greens"},
 {id:10,name:"Coriander",emoji:"🌿",price:15,unit:"bunch",cat:"Greens"},
 {id:11,name:"Green chilli",emoji:"🌶️",price:50,unit:"kg",cat:"Greens"},
 {id:12,name:"Lemon",emoji:"🍋",price:60,unit:"kg",cat:"Fruits"}
];
let cart={}; let category="All"; let deferredPrompt=null;
const $=id=>document.getElementById(id);
function renderProducts(){
 const q=$("search").value.toLowerCase();
 const shown=products.filter(p=>(category==="All"||p.cat===category)&&p.name.toLowerCase().includes(q));
 $("countLabel").textContent=shown.length+" products";
 $("products").innerHTML=shown.map(p=>`<article class="product"><div class="pimg">${p.emoji}</div><h3>${p.name}</h3><small>Per ${p.unit}</small><div class="price-row"><span class="price">₹${p.price}</span><button class="add" onclick="add(${p.id})">Add +</button></div></article>`).join("")||'<p class="empty">No vegetables found.</p>';
}
function renderCategories(){const cats=["All","Daily","Greens","Fruits"];$("categories").innerHTML=cats.map(c=>`<button class="chip ${c===category?"active":""}" onclick="setCategory('${c}')">${c}</button>`).join("")}
function setCategory(c){category=c;renderCategories();renderProducts()}
function add(id){cart[id]=(cart[id]||0)+1;renderCart()}
function change(id,n){cart[id]=(cart[id]||0)+n;if(cart[id]<=0)delete cart[id];renderCart()}
function total(){return products.reduce((s,p)=>s+p.price*(cart[p.id]||0),0)}
function renderCart(){
 const entries=products.filter(p=>cart[p.id]);
 $("cartCount").textContent=entries.reduce((s,p)=>s+cart[p.id],0);
 $("cartItems").innerHTML=entries.length?entries.map(p=>`<div class="cart-line"><div>${p.emoji} <b>${p.name}</b><br><small>₹${p.price} / ${p.unit}</small></div><div class="qty"><button onclick="change(${p.id},-1)">−</button> ${cart[p.id]} <button onclick="change(${p.id},1)">+</button></div><b>₹${p.price*cart[p.id]}</b></div>`).join(""):'<p class="empty">Your cart is empty. Add some fresh vegetables!</p>';
 $("total").textContent="₹"+total();
}
$("search").addEventListener("input",renderProducts);
$("cartFab").onclick=()=>{$("cartModal").classList.add("open");$("cartModal").setAttribute("aria-hidden","false")};
$("closeCart").onclick=()=>{$("cartModal").classList.remove("open");$("cartModal").setAttribute("aria-hidden","true")};
$("cartModal").addEventListener("click",e=>{if(e.target===$("cartModal"))$("closeCart").click()});
$("orderBtn").onclick=()=>{
 const entries=products.filter(p=>cart[p.id]);if(!entries.length){alert("Please add vegetables to your cart.");return}
 const name=$("customerName").value.trim(),phone=$("customerPhone").value.trim(),address=$("customerAddress").value.trim();
 if(!name||!phone||!address){alert("Please enter your name, mobile number and delivery address.");return}
 if(!/^[6-9]\d{9}$/.test(phone)){alert("Please enter a valid 10-digit Indian mobile number.");return}
 if(WHATSAPP_NUMBER.includes("X")){alert("Store WhatsApp number is not configured yet. Please add it in app.js.");return}
 let msg=`*NAMMA FRESH MART – NEW ORDER*%0AName: ${encodeURIComponent(name)}%0ACustomer phone: ${encodeURIComponent(phone)}%0AAddress: ${encodeURIComponent(address)}%0ADelivery: ${encodeURIComponent($("deliverySlot").value)}%0A%0A*Items*%0A`;
 entries.forEach(p=>msg+=`${encodeURIComponent(p.name)} x ${cart[p.id]} ${encodeURIComponent(p.unit)} = ₹${p.price*cart[p.id]}%0A`);
 msg+=`%0A*Estimated total: ₹${total()}*%0APlease confirm availability and delivery.`;
 window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`,"_blank");
};
renderCategories();renderProducts();renderCart();
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;$("installBtn").hidden=false});
$("installBtn").onclick=async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$("installBtn").hidden=true};
if("serviceWorker" in navigator && location.protocol.startsWith("http"))navigator.serviceWorker.register("./sw.js").catch(console.error);
