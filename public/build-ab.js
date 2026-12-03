"use strict";

(() => {
  const get = (id) => document.getElementById(id);
  const price = 28;
  const version = document.body.dataset.version;
  const key = "unform-build-orders-" + version;
  const money = (value) => "$" + value.toFixed(2);
  let selected = null;

  const history = () => JSON.parse(localStorage.getItem(key) || "[]");

  const render = () => {
    get("orders").replaceChildren();
    for (const order of history()) {
      const item = document.createElement("li");
      item.textContent =
        order.reference +
        " / Size " +
        order.size +
        " / Quantity " +
        order.quantity +
        " / " +
        money(order.total);
      get("orders").append(item);
    }
  };

  const summary = () =>
    "White tee / Size " +
    selected.size +
    " / Quantity " +
    selected.quantity +
    " / " +
    money(selected.total);

  const reset = () => {
    selected = null;
    get("bag").hidden = true;
    get("checkout").hidden = true;
  };

  const checkout = () => {
    get("review").textContent = summary();
    get("checkout").hidden = false;
    get("customer").focus();
  };

  get("selection").addEventListener("input", () => {
    reset();
    const quantity = Number(get("quantity").value);
    get("total").textContent =
      Number.isInteger(quantity) && quantity >= 1 && quantity <= 10
        ? money(price * quantity)
        : "Invalid quantity";
  });

  get("selection").addEventListener("submit", (event) => {
    event.preventDefault();
    const size = get("size").value;
    const quantity = Number(get("quantity").value);
    if (
      !["S", "M", "L", "XL"].includes(size) ||
      !Number.isInteger(quantity) ||
      quantity < 1 ||
      quantity > 10
    ) {
      return;
    }
    selected = { size, quantity, total: price * quantity };
    if (version === "a") {
      get("summary").textContent = summary();
      get("bag").hidden = false;
      get("checkout-button").focus();
    } else {
      checkout();
    }
  });

  get("checkout-button").addEventListener("click", checkout);
  get("remove").addEventListener("click", reset);

  get("order").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!selected || !get("customer").value.trim()) return;

    const reference = "UN-" + version.toUpperCase() + "-" + crypto.randomUUID();
    const order = { ...selected, reference };
    try {
      localStorage.setItem(key, JSON.stringify([...history(), order]));
      render();
      get("status").textContent =
        "Demo order saved: " + reference + " / " + money(order.total);
      get("order").reset();
      reset();
    } catch {
      get("status").textContent =
        "Could not save order. Enable browser storage and retry.";
    }
  });

  render();
})();
