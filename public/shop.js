"use strict";

(() => {
  const form = document.querySelector("#product-form");
  if (!form) return;

  const sizeError = document.querySelector("#size-error");
  const bagCount = document.querySelector("#bag-count");
  const bagStatus = document.querySelector("#bag-status");
  const bagItems = document.querySelector("#bag-items");
  const clearBag = document.querySelector("#clear-bag");
  const buyButton = document.querySelector("#buy-button");
  const checkoutFeedback = document.querySelector("#checkout-feedback");
  const sizes = ["S", "M", "L", "XL"];
  const storageKey = "min-demo-bag";
  const bag = [];

  const saveBag = () => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(bag));
      return true;
    } catch {
      return false;
    }
  };

  const loadBag = () => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(storageKey) || "[]");
      if (!Array.isArray(saved)) return [];
      return saved.filter((size) => sizes.includes(size));
    } catch {
      return [];
    }
  };

  bag.push(...loadBag());

  const renderBag = () => {
    bagCount.textContent = String(bag.length);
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

  renderBag();
  if (bag.length) {
    const itemWord = bag.length === 1 ? "item" : "items";
    bagStatus.textContent = `Your bag has ${bag.length} ${itemWord} saved in this browser.`;
  }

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
    saveBag();
    renderBag();
    const itemWord = bag.length === 1 ? "item" : "items";
    bagStatus.textContent = `Added a white T-shirt in size ${selected.value}. Your bag has ${bag.length} ${itemWord}.`;
  });

  form.addEventListener("change", () => {
    sizeError.hidden = true;
    form.querySelectorAll('input[name="size"]').forEach((input) => {
      input.removeAttribute("aria-invalid");
    });
  });

  clearBag.addEventListener("click", () => {
    bag.length = 0;
    saveBag();
    renderBag();
    bagStatus.textContent = "Your bag is empty. Choose a size to try it again.";
    form.querySelector('input[name="size"]:checked')?.focus();
  });

  buyButton.addEventListener("click", () => {
    if (bag.length === 0) {
      const message = "Please add something to your bag first.";
      bagStatus.textContent = message;
      checkoutFeedback.textContent = message;
      checkoutFeedback.hidden = false;
      checkoutFeedback.focus();
      return;
    }

    bag.length = 0;
    saveBag();
    renderBag();
    const message =
      "Thank you for your purchase! This was a demo checkout; no payment was taken.";
    bagStatus.textContent = message;
    checkoutFeedback.textContent = message;
    checkoutFeedback.hidden = false;
    checkoutFeedback.focus();
  });
})();
