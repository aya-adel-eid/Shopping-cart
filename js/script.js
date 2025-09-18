let addCartBtn=document.getElementById("add-cart");
let rowData=document.getElementById("rowData");
let cart=document.getElementById("openCart");
let showCart=document.getElementById("shopping-cart");
let closeCart=document.getElementById("clossCart");
let cartitem=document.getElementById("items");
let counter=document.getElementById("count");
let currentIndex;
 let productList;
 let listCart;
 let count=0;
 if(localStorage.getItem("count")!==null){
    count=parseInt(localStorage.getItem("count"));
    counter.innerHTML=count;
 }

if(localStorage.getItem("cart")!==null){
listCart=JSON.parse(localStorage.getItem("cart"));
dispalyCart(listCart)
}
else{
    listCart=[];
}
async function getApi(){
    let urlApi=await fetch(`https://fakestoreapi.com/products`);
   let productList=await urlApi.json();
    console.log(productList);
    displayCrude(productList)
}
getApi()
function displayCrude(arr){
    let box=``;
    for(let i=0;i<arr.length;i++){
        currentIndex=i;
        box+=`
        <div class="col-lg-3 col-md-6">
            <div class="inner text-center">
            <div class="img">
            <img src="${arr[i].image}" class="w-100" alt="">
            </div>
              <div class="body ">
                <h2>${arr[i].title.split(" ", 2).join(" ")}</h2>
                <p>${arr[i].description.split(" ",7).join(" ")}</p>
                <p class="price">${arr[i].price}$</p>
                <button class="btn bg-warning d-inline-block" id="add-cart" onclick="addCart(${arr[i].id})">Add to cart</button>

              </div>
            </div>
          </div>
        `
    }
    rowData.innerHTML=box;
}
cart.addEventListener("click",()=>{
showCart.classList.remove("d-none");
showCart.classList.add("d-block");
})
closeCart.addEventListener("click",()=>{
showCart.classList.add("d-none");
showCart.classList.remove("d-block");
})
async function addCart(id){
console.log(id);
let req= await fetch(`https://fakestoreapi.com/products/${id}`);
 let item=await req.json();
 listCart.push(item);
 count++;
 counter.innerHTML=count;
 localStorage.setItem("count",JSON.stringify(count))
 localStorage.setItem("cart",JSON.stringify(listCart));
 dispalyCart(listCart)
console.log(listCart);
}
function dispalyCart(data){
    let contain=``;
    for(let i=0;i<data.length;i++){
        contain+=`
        <div class="items d-flex  align-items-center">
    <div class="img">
      <img src="${data[i].image}" alt="">
     </div>
     <div class="body ms-auto d-flex align-items-center">
      <span class="name mx-4">${data[i].title.split(" ", 1).join(" ")}</span>
      <span class="price mx-4">${data[i].price}$</span>
      <span class="quantity mx-4">2</span>
      <button class="btn btn-danger" onclick="deletee(${i})"><i class="fa-solid fa-trash"></i></button>
     </div>
  </div>
        `
    }
    cartitem.innerHTML=contain;
}
function deletee(index){
    listCart.splice(index,1);
    dispalyCart(listCart);
    localStorage.setItem("cart",JSON.stringify(listCart));
    if(count>0){
        count--;
        counter.innerHTML=count;
        localStorage.setItem("count",JSON.stringify(count))
    }
    else count=0;

}

