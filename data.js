let products = [
    {
        id: 1,
        name: "Tai nghe Bluetooth TWS",
        price: 320000,
        image:
        "https://picsum.photos/seed/mp19-tws/1200/800",
        description: "Chống ồn nhẹ, pin 20h, kết nối ổn định.",
    },
    {
        id: 2,
        name: "Bàn phím cơ 87 phím",
        price: 790000,
        image:
        "https://images.unsplash.com/photo-1527814050087-3793815479db?auto=format&fit=crop&w=1200&q=60",
        description: "Switch blue, led trắng, gõ sướng tay.",
    },
    {
        id: 3,
        name: "Chuột không dây công thái học",
        price: 450000,
        image:
        "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=1200&q=60",
        description: "Thiết kế ergonomic, sạc USB-C.",
    },
    {
        id: 4,
        name: "USB 64GB",
        price: 120000,
        image:
        "https://picsum.photos/seed/mp19-usb/1200/800",
        description: "Nhỏ gọn, tốc độ đọc/ghi ổn định.",
    },
    {
        id: 5,
        name: "Đế tản nhiệt laptop",
        price: 210000,
        image:
        "https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?auto=format&fit=crop&w=1200&q=60",
        description: "2 quạt gió, đỡ mỏi cổ tay.",
    },
    {
        id: 6,
        name: "Cáp sạc Type-C 1m",
        price: 80000,
        image:
        "https://picsum.photos/seed/mp19-cable/1200/800",
        description: "Bọc dù, hỗ trợ sạc nhanh.",
    },
];
let productsGrid = document.getElementById("products-grid");
let panelMeta = document.getElementsByClassName("panel-meta")[0]
let tbodyCart=document.getElementsByTagName("tbody")[0]
let cartEmpty=document.getElementById("cart-empty")
let clearAll=document.getElementById("clear-cart-btn")
let typeOfItem=document.getElementsByClassName("typeOfItem")
let totalItem=document.getElementsByClassName("totalItem")
let totalMoney=document.getElementById("stat-total")
const render = () => {
    products = JSON.parse(localStorage.getItem("product")) || products;
    productsGrid.innerHTML = ``;
    products.forEach(product => {
        let card = document.createElement("article");
        card.innerHTML = `
        <div class="card-img">
            <img
                src="${product.image}"
                alt="${product.name}"
                loading="lazy"
            />
        </div>
        <div class="card-body">
            <h3 class="card-title">${product.name}</h3>
            <p class="card-desc">${product.description}</p>
            <div class="card-footer">
                <div class="price">${product.price} VNĐ</div>
                <button class="btn btn-primary" onclick="addItemIntoCart(${product.id})">Thêm</button>
                <button class="btn btn-primary" onclick="deleteProduct(${product.id})">Xóa</button>
            </div>
        </div>
        `;
        productsGrid.appendChild(card);
    });
    localStorage.setItem("products", JSON.stringify(products));
    panelMeta.innerHTML = ``;
    let productCountBadge = document.createElement("span");
    productCountBadge.textContent = `${products.length} sản phẩm`;
    productCountBadge.classList.add("panel-meta");
    productCountBadge.id = "product-count-badge";
    panelMeta.appendChild(productCountBadge);
};
render();
const deleteProduct = (id) => {
    let index = products.findIndex(product => product.id == id);
    products.splice(index, 1);
    localStorage.setItem("products", JSON.stringify(products));
    render();
};

// Dữ liệu mẫu cho giỏ hàng (Cart Data)
let carts = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        quantity: 1,
        price: 29990000
    },
    {
        id: 2,
        name: "Tai nghe AirPods Pro 2",
        quantity: 2,
        price: 5490000
    },
    {
        id: 3,
        name: "Ốp lưng MagSafe",
        quantity: 3,
        price: 1250000
    },
    {
        id: 4,
        name: "Sạc dự phòng Anker 20k",
        quantity: 1,
        price: 950000
    }
];

    const totalMoneyOfCart=()=>{
        typeOfItem[0].innerText=carts.length
        typeOfItem[1].innerText=carts.length
        totalItem[0].innerText=carts.reduce((acc,cur)=>{
            return acc+=cur.quantity
        },0)
        totalItem[1].innerText=totalItem[0].innerText
        totalMoney.innerText=`${carts.reduce((acc,cur)=>{
        return acc+= cur.quantity*cur.price
      },0)} VNĐ`
    }

// hàm tìm index
const findIndexItemById=(idSearch)=>{
    let indexItem=carts.findIndex((item)=>{
        return item.id===idSearch
    })
    return indexItem
}

const renderCart=()=>{
      carts=JSON.parse(localStorage.getItem("Carts")) || carts
      if(carts.length==0){
        cartEmpty.style.display="block"
      }else{
        cartEmpty.style.display="none"
      }
        tbodyCart.innerHTML=""
        carts.forEach((item)=>{
            tbodyCart.innerHTML+=`
                <td>${item.name}</td>
                <td class="right">${item.price} VNĐ</td>
                 <td class="center">
                <div class="qty-controls">
                  <button class="btn btn-icon btn-ghost" onclick="decreaseQuantity(${item.id})">-</button>
                  <span class="qty">${item.quantity}</span>
                  <button class="btn btn-icon btn-ghost" onclick="increaseQuantity(${item.id})" >+</button>
                </div>
                </td>
                <td class="right">${item.price*item.quantity} VNĐ</td>
                <td class="center deteteCart"><button class="btn btn-ghost" onclick="deleteCart(${item.id})">Xóa</button></td>
            `
        })
        localStorage.setItem("Carts",JSON.stringify(carts))
    }
    totalMoneyOfCart()
    renderCart()

const decreaseQuantity=(id)=>{
    let index= findIndexItemById(id)
    if(carts[index].quantity==1){
        carts.splice(index,1)
        localStorage.setItem("Carts",JSON.stringify(carts))
      }else{
        carts[index].quantity=carts[index].quantity-1
        localStorage.setItem("Carts",JSON.stringify(carts))
      }
      totalMoneyOfCart()
      renderCart()    
}
const increaseQuantity=(id)=>{
    let index= findIndexItemById(id)
    carts[index].quantity=carts[index].quantity+1
    localStorage.setItem("Carts",JSON.stringify(carts))
    totalMoneyOfCart()
    renderCart()
}

const deleteCart=(id)=>{
    let index= findIndexItemById(id)
    if(confirm(`Bạn có chắc muốn xóa sản phẩm ra khỏi giỏ hàng không?`)){
        carts.splice(index,1)
        localStorage.setItem("Carts",JSON.stringify(carts))
        totalMoneyOfCart()
        renderCart()
      }
}

const addItemIntoCart = (id) => {
    let product = products.find(p => p.id === id)

    let indexInCart = carts.findIndex(item => item.id === id);

    if (indexInCart !== -1) {
        carts[indexInCart].quantity++;
    } else {
        let newItemCart = {
            id: product.id,
            name: product.name,
            price: product.price,
            quantity: 1
        };
        carts.push(newItemCart);
    }

    localStorage.setItem("Carts", JSON.stringify(carts));
    totalMoneyOfCart()
    renderCart();
};

clearAll.addEventListener("click",()=>{
    carts=[]
    localStorage.removeItem("Carts")
    localStorage.setItem("Carts", JSON.stringify(carts));
    totalMoneyOfCart()
    renderCart()
})