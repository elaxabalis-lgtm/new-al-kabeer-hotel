const nav=document.getElementById('nav');
const hamb=document.getElementById('hamb');
hamb.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));

const phone='923349848209';
const products={
 'zinger':{name:'Zinger Burger',category:'Burgers'},
 'chicken-burger':{name:'Chicken Burger',category:'Burgers'},
 'shawarma':{name:'Chicken Shawarma',category:'Shawarma & Rolls'},
 'roll':{name:'Chicken Roll',category:'Shawarma & Rolls'},
 'pizza':{name:'Chicken Pizza',category:'Pizza'},
 'fries':{name:'French Fries',category:'Fries & Snacks'}
};
const cart={};
const cartItems=document.getElementById('cartItems');
function count(){return Object.values(cart).reduce((n,x)=>n+x.qty,0)}
function renderCart(){
 const total=count();
 document.getElementById('cartCount').textContent=`(${total})`;
 document.getElementById('navCartCount').textContent=total;
 document.getElementById('floatCartCount').textContent=total;
 if(!total){cartItems.innerHTML='<p class="empty-cart">Your cart is empty. Add items from the menu above.</p>';return;}
 cartItems.innerHTML=Object.entries(cart).map(([id,item])=>`<div class="cart-line"><div><b>${item.name}</b><small>${item.category} · Price confirmed by hotel</small></div><div class="qty-control"><button data-action="minus" data-id="${id}" aria-label="Decrease quantity">−</button><b>${item.qty}</b><button data-action="plus" data-id="${id}" aria-label="Increase quantity">+</button><button class="remove" data-action="remove" data-id="${id}" aria-label="Remove item">×</button></div></div>`).join('');
}
document.querySelectorAll('.add-btn').forEach(btn=>btn.addEventListener('click',()=>{
 const id=btn.dataset.id;
 if(!cart[id])cart[id]={...products[id],qty:0};
 cart[id].qty++;
 renderCart();
 btn.textContent='ADDED ✓';
 setTimeout(()=>btn.textContent='+ ADD TO CART',900);
}));
cartItems.addEventListener('click',e=>{
 const b=e.target.closest('button[data-action]');if(!b)return;
 const {id,action}=b.dataset;if(!cart[id])return;
 if(action==='plus')cart[id].qty++;
 if(action==='minus')cart[id].qty--;
 if(action==='remove'||cart[id].qty<=0)delete cart[id];
 renderCart();
});
document.getElementById('clearCart').addEventListener('click',()=>{Object.keys(cart).forEach(k=>delete cart[k]);renderCart()});
const orderType=document.getElementById('orderType');
orderType.addEventListener('change',()=>document.getElementById('addressField').classList.toggle('hidden',orderType.value!=='Delivery'));
const paymentMethod=document.getElementById('paymentMethod');
const proofField=document.getElementById('paymentProofField');
const proofInput=document.getElementById('paymentScreenshot');
const proofPreview=document.getElementById('proofPreview');
paymentMethod.addEventListener('change',()=>{
 const show=paymentMethod.value==='Easypaisa';
 proofField.classList.toggle('hidden',!show);
 proofInput.required=show;
});
proofInput.addEventListener('change',()=>{
 const file=proofInput.files && proofInput.files[0];
 if(!file){proofPreview.classList.add('hidden');proofPreview.removeAttribute('src');return;}
 if(!file.type.startsWith('image/')){alert('Please upload an image screenshot.');proofInput.value='';return;}
 proofPreview.src=URL.createObjectURL(file);
 proofPreview.classList.remove('hidden');
});
document.getElementById('checkoutBtn').addEventListener('click',async()=>{
 if(!count()){alert('Please add at least one item to your cart.');return;}
 const name=document.getElementById('customerName').value.trim();
 const type=orderType.value;
 const payment=paymentMethod.value;
 const address=document.getElementById('customerAddress').value.trim();
 const notes=document.getElementById('orderNotes').value.trim();
 const proof=proofInput.files && proofInput.files[0];
 if(!name){alert('Please enter your name.');document.getElementById('customerName').focus();return;}
 if(type==='Delivery'&&!address){alert('Please enter your delivery address.');document.getElementById('customerAddress').focus();return;}
 if(payment==='Easypaisa'&&!proof){alert('Please upload your Easypaisa payment screenshot.');proofInput.focus();return;}
 const lines=Object.values(cart).map(x=>`• ${x.name} × ${x.qty}`).join('\\n');
 let message=`Assalam-o-Alaikum New Al Kabeer Hotel!\\nI would like to place an order:\\n\\n${lines}\\n\\nCustomer name: ${name}\\nOrder type: ${type}\\nPayment method: ${payment}`;
 if(type==='Delivery')message+=`\\nDelivery address: ${address}`;
 if(notes)message+=`\\nSpecial instructions: ${notes}`;
 if(payment==='Easypaisa')message+='\\nPlease verify my Easypaisa payment screenshot before preparing the order.';
 message+='\\n\\nPlease confirm my order. Thank you.';
 if(payment==='Easypaisa'&&proof&&navigator.share&&navigator.canShare){
  try{
   const shareFile=new File([proof],proof.name,{type:proof.type});
   if(navigator.canShare({files:[shareFile]})){
    await navigator.share({files:[shareFile],title:'New Al Kabeer order',text:message});
    return;
   }
  }catch(err){if(err&&err.name==='AbortError')return;}
 }
 const fallback=payment==='Easypaisa'?message+'\\n\\nPlease attach your payment screenshot in this WhatsApp chat before sending.':message;
 window.open(`https://wa.me/${phone}?text=${encodeURIComponent(fallback)}`,'_blank','noopener');
});
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{
 document.querySelectorAll('.filter').forEach(x=>x.classList.remove('active'));btn.classList.add('active');
 const f=btn.dataset.filter;
 document.querySelectorAll('.product-card').forEach(card=>card.classList.toggle('hidden',f!=='all'&&card.dataset.category!==f));
}));
document.getElementById('year').textContent=new Date().getFullYear();
renderCart();
