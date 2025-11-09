// Replace this phone number with your WA number in international format (no +, no leading 0).
// Example: "6281234567890" for +62 812 3456 7890
const WA_NUMBER = "6281234567890";

function el(q){return document.querySelector(q)}
function elAll(q){return document.querySelectorAll(q)}

// set years in footer placeholders
['#year','#year2','#year3','#year4','#year5'].forEach(id=>{
  let node = document.querySelector(id);
  if(node) node.textContent = new Date().getFullYear();
});

// Build WA link with prefilled text
function waLink(text){
  const base = `https://wa.me/${WA_NUMBER}?text=`;
  return base + encodeURIComponent(text);
}

// Attach to product buttons
elAll('.btn[data-name]').forEach(btn=>{
  btn.addEventListener('click', (e)=>{
    e.preventDefault();
    const name = btn.dataset.name || "Produk";
    const defaultMsg = `Halo Mama Rental, saya mau pesan *${name}*. Mohon info ketersediaan dan harga. Terima kasih.`;
    window.open(waLink(defaultMsg), '_blank');
  });
});

// Floating WA buttons
['waBtn','waBtn2','waBtn3','waBtn4','waBtn5'].forEach(id=>{
  const b = el('#'+id);
  if(b){
    b.href = waLink('Halo Mama Rental, saya ingin informasi sewa.');
  }
});

// Mobile nav toggle
const toggles = elAll('.nav-toggle');
toggles.forEach(t=>{
  t.addEventListener('click', ()=>{
    const nav = t.parentElement.querySelector('.nav');
    if(nav) nav.style.display = (nav.style.display === 'flex')? 'none' : 'flex';
  })
});
// Replace this phone number with your WA number in international format (no +, no leading 0).
// Example: "6281234567890" for +62 812 3456 7890
const WA_NUMBER = "6281234567890";

function el(q){return document.querySelector(q)}
function elAll(q){return document.querySelectorAll(q)}

// set years in footer placeholders
['#year','#year2','#year3','#year4','#year5'].forEach(id=>{
  let node = document.querySelector(id);
  if(node) node.textContent = new Date().getFullYear();
});

// Build WA link with prefilled text
function waLink(text){
  const base = `https://wa.me/${WA_NUMBER}?text=`;
  return base + encodeURIComponent(text);
}

// Attach to product buttons
elAll('.btn[data-name]').forEach(btn=>{
  btn.addEventListener('click', (e)=>{
    e.preventDefault();
    const name = btn.dataset.name || "Produk";
    const defaultMsg = `Halo Mama Rental, saya mau pesan *${name}*. Mohon info ketersediaan dan harga. Terima kasih.`;
    window.open(waLink(defaultMsg), '_blank');
  });
});

// Floating WA buttons
['waBtn','waBtn2','waBtn3','waBtn4','waBtn5'].forEach(id=>{
  const b = el('#'+id);
  if(b){
    b.href = waLink('Halo Mama Rental, saya ingin informasi sewa.');
  }
});

// Mobile nav toggle
const toggles = elAll('.nav-toggle');
toggles.forEach(t=>{
  t.addEventListener('click', ()=>{
    const nav = t.parentElement.querySelector('.nav');
    if(nav) nav.style.display = (nav.style.display === 'flex')? 'none' : 'flex';
  })
});
