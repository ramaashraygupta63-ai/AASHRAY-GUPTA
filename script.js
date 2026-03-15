const adminPassword = "9005223829";

let selectMode=false;
let selectedItems=[];

function loadProducts(){

let products = JSON.parse(localStorage.getItem("products")) || [];
let container=document.getElementById("productList");

container.innerHTML="";

products.forEach((p,index)=>{

let div=document.createElement("div");
div.className="product";

div.innerHTML=`
<img src="${p.image}">
<div class="product-info">
<h3>${p.name}</h3>
<p class="price">₹${p.price}</p>
</div>
`;

div.onclick=function(){

if(selectMode){

div.classList.toggle("selected");

if(selectedItems.includes(index)){
selectedItems=selectedItems.filter(i=>i!==index);
}else{
selectedItems.push(index);
}

}

};

container.appendChild(div);

});

}

function toggleSelectMode(){

let pass=prompt("Enter Admin Password");

if(pass!==adminPassword){
alert("Wrong Password");
return;
}

selectMode=!selectMode;
selectedItems=[];

alert("Select books to delete");

}

function deleteSelected(){

let pass=prompt("Enter Admin Password");

if(pass!==adminPassword){
alert("Wrong Password");
return;
}

let products = JSON.parse(localStorage.getItem("products")) || [];

selectedItems.sort((a,b)=>b-a);

selectedItems.forEach(i=>{
products.splice(i,1);
});

localStorage.setItem("products",JSON.stringify(products));

selectMode=false;
selectedItems=[];

loadProducts();

}

function addProduct(){

let pass=document.getElementById("password").value;

if(pass!==adminPassword){
alert("Wrong password");
return;
}

let name=document.getElementById("name").value;
let price=document.getElementById("price").value;
let file=document.getElementById("image").files[0];

let reader=new FileReader();

reader.onload=function(){

let products = JSON.parse(localStorage.getItem("products")) || [];

products.push({
name:name,
price:price,
image:reader.result
});

localStorage.setItem("products",JSON.stringify(products));

loadProducts();

}

reader.readAsDataURL(file);

}

function openAdmin(){
document.getElementById("adminPanel").style.display="block";
}

function closeAdmin(){
document.getElementById("adminPanel").style.display="none";
}

loadProducts();