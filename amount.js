const addButtonMobile = document.getElementById("add-button-mobile");
const minusButtonMobile = document.getElementById("minus-button-mobile");
const amountMobile = document.getElementById("amount-mobile");

const cartMobile = document.getElementById('cart-icon-mobile');
const amountOnCartMobile = document.getElementById('amount-on-cart-mobile');    // top-right-cart
const addToCartMobile = document.getElementById('add-to-cart-mobile');
const emptyCartMobile = document.getElementById('empty-cart-mobile');
const notEmptyCartMobile = document.getElementById('not-empty-cart-mobile');
const deleteCartContentMobile = document.getElementById('delete-cart-mobile');

const productPriceMobile = document.querySelector('.product-price-mobile');
const priceMobile = document.getElementById('price-mobile');

const numberOfProductsMobile = document.querySelector('.amount-of-product-mobile');
const totalMobile = document.querySelector('.total-mobile');


addButtonMobile.addEventListener("click", () => {
  let currentAmount = Number(amountMobile.innerHTML);
  if (currentAmount < 100) {
    currentAmount++;
    amountMobile.innerHTML = currentAmount;
  } else {
    amountMobile.innerHTML = 100;
  }
  emptyCartMobile.classList.remove('active');
  notEmptyCartMobile.classList.remove('active');
});

minusButtonMobile.addEventListener("click", () => {
  let currentAmount = Number(amountMobile.innerHTML);

  if (currentAmount > 0) {
    currentAmount--;
    amountMobile.innerHTML = currentAmount;
  } else {
    amountMobile.innerHTML = 0;
  }
  emptyCartMobile.classList.remove('active');
  notEmptyCartMobile.classList.remove('active');

});

let mobileCartHasItem = false;

addToCartMobile.addEventListener('click', ()=> {
  const amount = Number(amountMobile.innerHTML);
  if ( amount > 0) {
    mobileCartHasItem = true;

    amountOnCartMobile.classList.add('active');
    amountOnCartMobile.innerHTML = amount;

    const price = Number(priceMobile.innerHTML.replace('$',''));
    const total = price * amount;

    productPriceMobile.innerHTML = `$${price}.00`;
    numberOfProductsMobile.innerHTML = amount;
    totalMobile.innerHTML = `$${total}.00`;

    emptyCartMobile.classList.remove('active');
    notEmptyCartMobile.classList.remove('active');

  } else {
    mobileCartHasItem = false;
    amountOnCartMobile.classList.remove('active');
  }
})

cartMobile.addEventListener('click', ()=> {  
  if (!mobileCartHasItem) {
    emptyCartMobile.classList.toggle('active');
    notEmptyCartMobile.classList.remove('active');
    return;
  }
  notEmptyCartMobile.classList.toggle('active');
  emptyCartMobile.classList.remove('active');
  
})

deleteCartContentMobile.addEventListener('click', ()=> {
  mobileCartHasItem = false;

  emptyCartMobile.classList.add('active');
  notEmptyCartMobile.classList.remove('active');
  amountOnCartMobile.classList.remove('active');
  amountMobile.innerHTML = '0';
})


// DESKTOP


const addButtonDesktop = document.getElementById("add-button-desktop");
const minusButtonDesktop = document.getElementById("minus-button-desktop");
const amountDesktop = document.getElementById("amount-desktop");

const cartDesktop = document.getElementById('cart-icon-desktop');
const amountOnCartDesktop = document.getElementById('amount-on-cart-desktop');    // top-right-cart
const addToCartDesktop = document.getElementById('add-to-cart-desktop');
const emptyCartDesktop = document.getElementById('empty-cart-desktop');
const notEmptyCartDesktop = document.getElementById('not-empty-cart-desktop');
const deleteCartContentDesktop = document.getElementById('delete-cart-desktop');

const productPriceDesktop = document.querySelector('.product-price-desktop');
const priceDesktop = document.getElementById('price-desktop');

const numberOfProductsDesktop = document.querySelector('.amount-of-product-desktop');
const totalDesktop = document.querySelector('.total-desktop');

addButtonDesktop.addEventListener("click", () => {
  let currentAmount = Number(amountDesktop.innerHTML);

  if (currentAmount < 100) {
    currentAmount++;
    amountDesktop.innerHTML = currentAmount;
  } else {
    amountDesktop.innerHTML = 100;
  }
  emptyCartDesktop.classList.remove('active');
  notEmptyCartDesktop.classList.remove('active');

});

minusButtonDesktop.addEventListener("click", () => {
  let currentAmount = Number(amountDesktop.innerHTML);

  if (currentAmount > 0) {
    currentAmount--;
    amountDesktop.innerHTML = currentAmount;
  } else {
    amountDesktop.innerHTML = 0;
  }
  emptyCartDesktop.classList.remove('active');
  notEmptyCartDesktop.classList.remove('active');
});

let desktopCartHasItem = false;

addToCartDesktop.addEventListener('click', ()=> {
  const amount = Number(amountDesktop.innerHTML);
  if ( amount > 0) {
    desktopCartHasItem = true;

    amountOnCartDesktop.classList.add('active');
    amountOnCartDesktop.innerHTML = amount;

    const price = Number(priceDesktop.innerHTML.replace('$',''));
    const total = price * amount;

    productPriceDesktop.innerHTML = `$${price}.00`;
    numberOfProductsDesktop.innerHTML = amount;
    totalDesktop.innerHTML = `$${total}.00`;

    emptyCartDesktop.classList.remove('active');
    notEmptyCartDesktop.classList.remove('active');

  } else {
    desktopCartHasItem = false;
    amountOnCartDesktop.classList.remove('active');
  }
})

cartDesktop.addEventListener('click', ()=> {  
  if (!desktopCartHasItem) {
    emptyCartDesktop.classList.toggle('active');
    notEmptyCartDesktop.classList.remove('active');
    return;
  }
  notEmptyCartDesktop.classList.toggle('active');
  emptyCartDesktop.classList.remove('active');
  
})

deleteCartContentDesktop.addEventListener('click', ()=> {
  desktopCartHasItem = false;

  emptyCartDesktop.classList.add('active');
  notEmptyCartDesktop.classList.remove('active');
  amountOnCartDesktop.classList.remove('active');
  amountDesktop.innerHTML = '0';
})