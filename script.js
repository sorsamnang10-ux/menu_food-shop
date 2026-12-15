const product = [
  {
    image: "images/image-baklava-desktop.jpg",
    name1: "Baklava",
    name2: "Pistachio Baklava",
    price: 4.00,
    qty: 0
  },
  {
    image: "images/image-brownie-desktop.jpg",
    name1: "Brownie",
    name2: "Salted Caramel Brownie",
    price: 5.50,
    qty: 0
  },
  {
    image: "images/image-tiramisu-desktop.jpg",
    name1: "Tiramisu",
    name2: "Classic Tiramisu",
    price: 5.50,
    qty: 0
  },
  {
    image: "images/image-panna-cotta-desktop.jpg",
    name1: "Panna Cotta",
    name2: "Vanilla Panna Cotta",
    price: 5.50,
    qty: 0
  },
  {
    image: "images/image-meringue-desktop.jpg",
    name1: "Meringue",
    name2: "Lemon Meringue Pie",
    price: 5.00,
    qty: 0
  },
  {
    image: "images/image-macaron-desktop.jpg",
    name1: "Macaron",
    name2: "Macaron Mix of Five",
    price: 8.00,
    qty: 0
  },
  {
    image: "images/image-cake-desktop.jpg",
    name1: "Cake",
    name2: "Red Velvet Cake",
    price: 4.50,
    qty: 0
  }
];

const menu_list = document.getElementById("list_menu");
function display_menu() {
  let Menucontainer1 = "";

  for (let i = 0; i < product.length; i++) {
    if (product[i].qty === 0) {
      Menucontainer1 += `
        <div class="menu_type">
          <div class="menu1">
            <img src="${product[i].image}">
            <button onclick="up_qty(${i})" class="btn_buy">
              <img src="images/icon-add-to-cart.svg">
              <p>Add to card</p>
            </button>
          </div>
          <div class="title">
            <p class="p1">${product[i].name1}</p>
            <p style="font-size: 30px; color: black; font-family: Lora, serif;">${product[i].name2}</p>
            <span>$${product[i].price.toFixed(2)}</span>
          </div>
        </div>
      `;
    } else {
      Menucontainer1 += `
        <div class="menu_type">
          <div class="menu1">
            <img class="active_border "src="${product[i].image}">
            <div class="Addbuy_btn">
              <button onclick="down_qty(${i})" class="img_btn">
                <img src="images/icon-decrement-quantity.svg">
              </button>
              <span>${product[i].qty}</span>
              <button onclick="up_qty(${i})" class="img_btn">
                <img src="images/icon-increment-quantity.svg">
              </button>
            </div>
          </div>
          <div class="title">
            <p class="p1">${product[i].name1}</p>
            <p style="font-size: 30px; color: black; font-family: Lora, serif;">${product[i].name2}</p>
            <span>$${product[i].price.toFixed(2)}</span>
          </div>
        </div>
      `;
    }
  }

  menu_list.innerHTML = Menucontainer1;
}
function up_qty(index) {
  product[index].qty += 1;
  display_menu(); 
  display_cart()
}

function down_qty(index) {
  product[index].qty -= 1;
  display_menu(); 
  display_cart()
}

display_menu();
const cart_box = document.getElementById("cart_box");

function display_cart() {
  let total_qty = 0;    
  let grand_total = 0;    
  let items_html = "";  
  for (let i = 0; i < product.length; i++) {
    if (product[i].qty > 0) {
      let item_total_price = product[i].qty * product[i].price; 
      total_qty += product[i].qty;
      grand_total += item_total_price;

      items_html += `
        <div class="infor">
          <div class="left_infor">
            <div class="name_product">
              <h3>${product[i].name2}</h3>
            </div>
            <div class="qty">
              <p>${product[i].qty}x</p>
              <p style="color: rgba(0, 0, 0, 0.392);">
                @$${product[i].price.toFixed(2)} 
                <span>$${item_total_price.toFixed(2)}</span>
              </p>
            </div>
          </div>
          <div class="cancel_btn">
            <button onclick="remove_item(${i})">
              <img src="images/icon-remove-item.svg">
            </button>
          </div>
        </div>
      `;
    }
  }

  if (total_qty === 0) {
    cart_box.innerHTML = `
      <header>
        <h1>Your Cart (0)</h1>
      </header>
      <div style="text-align: center; padding: 30px 0;">
        <img src="images/illustration-empty-cart.svg" alt="Empty Cart">
        <p style="color: #847674; margin-top: 10px;">Your added items will appear here</p>
      </div>
    `;
  } else {
    cart_box.innerHTML = `
      <header>
        <h1>Your Cart (${total_qty})</h1>
      </header>

      ${items_html}

      <div class="under_bar">
        <div class="total_price">
          <p>Order Total</p>
          <h2>$${grand_total.toFixed(2)}</h2>
        </div>
        <div class="delivery">
          <img src="images/icon-carbon-neutral.svg">
          <p>This is a <span>carbon neutral</span> delivery</p>
        </div>
      </div>
      <button onclick="confirm_order()" class="confirm_btn">CONFIRM ORDER</button>
    `;
  }
}
function remove_item(index) {
  product[index].qty = 0; 
  display_menu();         
  display_cart();        
}

  const order_modal = document.getElementById("order_modal");
const modal_content = document.getElementById("modal_content");

function confirm_order() {
  let grand_total = 0;
  let modal_items_html = "";
  for (let i = 0; i < product.length; i++) {
    if (product[i].qty > 0) {
      let item_total = product[i].qty * product[i].price;
      grand_total += item_total;

      modal_items_html += `
        <div class="modal_item_row">
          <div class="modal_item_left">
            <img src="${product[i].image}">
            <div>
              <p style="font-weight: bold; margin: 0 0 4px 0;">${product[i].name2}</p>
              <span style="color: #c73b0f; font-weight: bold;">${product[i].qty}x</span>
              <span style="color: #87635a; margin-left: 8px;">@$${product[i].price.toFixed(2)}</span>
            </div>
          </div>
          <strong style="font-size: 16px;">$${item_total.toFixed(2)}</strong>
        </div>
      `;
    }
  }
  modal_content.innerHTML = `
    <img src="images/icon-order-confirmed.svg" alt="Confirmed" style="width: 40px;">
    <h1 style="font-family: 'Lora', serif; margin: 12px 0 5px 0;">Order Confirmed</h1>
    <p style="color: #87635a; margin: 0;">We hope you enjoy your food!</p>

    <div class="modal_items">
      ${modal_items_html}
      <div style="display: flex; justify-content: space-between; align-items: center; padding-top: 15px;">
        <span>Order Total</span>
        <strong style="font-size: 22px;">$${grand_total.toFixed(2)}</strong>
      </div>
    </div>

    <button onclick="start_new_order()" class="confirm_btn">Start New Order</button>
  `;
  order_modal.style.display = "flex";
}

function start_new_order() {
  for (let i = 0; i < product.length; i++) {
    product[i].qty = 0;
  }

  order_modal.style.display = "none"; 
  display_menu();                    
  display_cart();            
}
display_cart();


