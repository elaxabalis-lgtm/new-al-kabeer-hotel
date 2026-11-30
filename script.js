const items=[
{name:'Zinger Burger',cat:'burger',desc:'Crispy chicken burger'},
{name:'Chicken Burger',cat:'burger',desc:'Classic chicken burger'},
{name:'Chicken Shawarma',cat:'roll',desc:'Chicken shawarma wrap'},
{name:'Chicken Roll',cat:'roll',desc:'Fresh chicken roll'},
{name:'Chicken Pizza',cat:'pizza',desc:'Pizza — confirm size and price'},
{name:'French Fries',cat:'sides',desc:'Crispy fries'},
{name:'Loaded Fries',cat:'sides',desc:'Loaded fries'}
];
let cart={};
const products=document.getElementById('products'),cartBox=document.getElementById('cart');
function renderProducts(filter='all'){products.innerHTML='';items.filter(x=>filter==='all'||x.cat===filter).forEach(x=>{let d=document.createElement('article');d.className='product';d.innerHTML=`<h3>${x.name}</h3><p>${x.desc}<br><small>Price on request</small></p><button>Add to Cart</button>`;d.querySelector('button').onclick=()=>{cart[x.name]=(cart[x.name]||0)+1;renderCart()};products.append(d)})}
function renderCart(){cartBox.innerHTML='';let count=0;Object.entries(cart).forEach(([name,qty])=>{count+=qty;let row=document.createElement('div');row.className='cartrow';row.innerHTML=`<span>${name}</span><span><button aria-label="decrease">−</button> ${qty} <button aria-label="increase">+</button> <button aria-label="remove">×</button></span>`;let bs=row.querySelectorAll('button');bs[0].onclick=()=>{cart[name]--;if(cart[name]<=0)delete cart[name];renderCart()};bs[1].onclick=()=>{cart[name]++;renderCart()};bs[2].onclick=()=>{delete cart[name];renderCart()};cartBox.append(row)});document.getElementById('total').textContent=count?`${count} item(s) · Prices confirmed by hotel on WhatsApp`:'Your cart is empty'}
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{document.querySelector('.filters .active')?.classList.remove('active');b.classList.add('active');renderProducts(b.dataset.filter)});
document.getElementById('orderType').onchange=e=>document.getElementById('addressWrap').hidden=e.target.value!=='Delivery';
document.getElementById('payment').onchange=e=>{document.getElementById('proofWrap').hidden=e.target.value!=='Easypaisa';document.getElementById('proof').required=e.target.value==='Easypaisa'};
document.getElementById('orderForm').onsubmit=e=>{e.preventDefault();if(!Object.keys(cart).length){alert('Please add items to your cart first.');return}let f=e.target,pay=document.getElementById('payment').value;let lines=Object.entries(cart).map(([n,q])=>`• ${n} x ${q}`).join('%0A');let msg=`New website order%0AName: ${encodeURIComponent(document.getElementById('customer').value)}%0AOrder: ${lines}%0AType: ${encodeURIComponent(document.getElementById('orderType').value)}%0AAddress: ${encodeURIComponent(document.getElementById('address').value||'N/A')}%0APayment: ${encodeURIComponent(pay)}%0AInstructions: ${encodeURIComponent(document.getElementById('notes').value)}%0APlease confirm total and availability.`;if(pay==='Easypaisa'){let file=document.getElementById('proof').files[0];if(!file){alert('Please upload your Easypaisa payment screenshot.');return}alert('WhatsApp will open. Please attach your Easypaisa screenshot in the chat before sending the order.')}window.open('https://wa.me/923349848209?text='+msg,'_blank')};
renderProducts();renderCart();