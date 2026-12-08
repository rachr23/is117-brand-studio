"use strict";

(() => {
  const form = document.querySelector("#product-form");
  if (!form) return;

  const sizeError = document.querySelector("#size-error");
  const bagCount = document.querySelector("#bag-count");
  const bagStatus = document.querySelector("#bag-status");
  const bagItems = document.querySelector("#bag-items");
  const clearBag = document.querySelector("#clear-bag");
  const sizes = ["S", "M", "L", "XL"];
  const bag = [];
  let orders = [];
  const $ = id => document.getElementById(id);
  const money = n => "$" + n.toFixed(2);
  try { const b = JSON.parse(localStorage.getItem("unform-main-bag") || "[]"); if(Array.isArray(b)) bag.push(...b.filter(s=>sizes.includes(s))); const h=JSON.parse(localStorage.getItem("unform-main-orders")||"[]"); if(Array.isArray(h)) orders=h.filter(o=>o&&Array.isArray(o.items)&&o.items.every(s=>sizes.includes(s))); } catch {}
  const save=()=>{try{localStorage.setItem("unform-main-bag",JSON.stringify(bag));localStorage.setItem("unform-main-orders",JSON.stringify(orders));}catch{$("storage-status").textContent="Browser storage unavailable; orders may not survive refresh.";}};
  const summary=items=>sizes.map(s=>[s,items.filter(i=>i===s).length]).filter(x=>x[1]).map(([s,q])=>"Size "+s+" × "+q).join(", ");
  const renderHistory=()=>{const root=$("saved-orders");root.replaceChildren();for(const o of orders){const li=document.createElement("li");li.textContent=o.id+" · "+new Date(o.date).toLocaleString()+" · "+summary(o.items)+" · "+money(o.items.length*28);root.append(li);}if(!orders.length){const li=document.createElement("li");li.textContent="No demo orders yet.";root.append(li);}};

  const renderBag = () => {
    bagCount.textContent = String(bag.length);
    $("bag-total").textContent=money(bag.length*28);
    $("review-order").disabled=!bag.length;
    $("checkout-review").hidden=true;
    save();
    clearBag.disabled = bag.length === 0;
    bagItems.replaceChildren();
    sizes.forEach((size) => {
      const quantity = bag.filter((item) => item === size).length;
      if (!quantity) return;
      const item = document.createElement("li");
      item.textContent = `White T-shirt · Size ${size} · Quantity ${quantity}`;
      bagItems.append(item);
    });
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = form.querySelector('input[name="size"]:checked');
    if (!selected || !sizes.includes(selected.value)) {
      sizeError.hidden = false;
      form.querySelectorAll('input[name="size"]').forEach((input) => {
        input.setAttribute("aria-invalid", "true");
      });
      form.querySelector('input[name="size"]').focus();
      return;
    }

    sizeError.hidden = true;
    bag.push(selected.value);
    renderBag();
    const itemWord = bag.length === 1 ? "item" : "items";
    bagStatus.textContent = `Added a white T-shirt in size ${selected.value}. Your demo bag has ${bag.length} ${itemWord}.`;
  });

  form.addEventListener("change", () => {
    sizeError.hidden = true;
    form.querySelectorAll('input[name="size"]').forEach((input) => {
      input.removeAttribute("aria-invalid");
    });
  });

  $("review-order").onclick=()=>{if(!bag.length)return;$("review-summary").textContent=summary(bag)+" · Total "+money(bag.length*28);$("checkout-review").hidden=false;$("place-order").focus();};
  $("cancel-order").onclick=()=>{$("checkout-review").hidden=true;$("review-order").focus();};
  $("place-order").onclick=()=>{if(!bag.length)return;const id="UF-"+(globalThis.crypto?.randomUUID?.()||Date.now().toString(36)).slice(0,12).toUpperCase();orders.unshift({id,date:new Date().toISOString(),items:[...bag]});bag.length=0;renderBag();renderHistory();bagStatus.textContent="Demo order "+id+" confirmed. No payment processed.";clearBag.focus();};
  renderBag();renderHistory();if(bag.length)bagStatus.textContent="Your saved demo bag has "+bag.length+" item(s).";
  clearBag.addEventListener("click", () => {
    bag.length = 0;
    renderBag();
    bagStatus.textContent =
      "Your demo bag is empty. Choose a size to try it again.";
    form.querySelector('input[name="size"]:checked')?.focus();
  });
})();
