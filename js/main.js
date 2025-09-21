var productNameInput=document.getElementById("productName");
var productPriceInput=document.getElementById("productPrice");
var productCategoryInput=document.getElementById("productCategory");
var productDescInput=document.getElementById("productDesc");
var productimgInput=document.getElementById("productimg");
var ubdateBtn=document.getElementById("ubdateBtn");
var saveBtn=document.getElementById("saveBtn");
var addBtn=document.getElementById("addBtn")
var rowData=document.getElementById("rowData");
var searchInput=document.getElementById("searchInput")
var UpdateIndex;
 var productList=[];
if(localStorage.getItem("products")!=null){
 productList=JSON.parse(localStorage.getItem("products"));
displayproducts(productList);
}
else{
   productList=[];
}

function addProduct(){
    if(validateForm(productNameInput)&&validateForm(productPriceInput)&&
    validateForm(productCategoryInput)&&validateForm(productDescInput)&&
    validateForm(productimgInput)){
      var product={
      name:productNameInput.value,
      price:productPriceInput.value,
      category:productCategoryInput.value,
      desc:productDescInput.value,
      img:"images/"+productimgInput.files[0]?.name
    
    }
    productList.push(product);    
    console.log(productList);
    localStorage.setItem("products",JSON.stringify(productList))
    clrform()
    displayproducts(productList)
    }
}
function clrform(){
    productNameInput.value=null;
    productPriceInput.value=null;
    productCategoryInput.value=null;
    productDescInput.value=null;
}
function displayproducts(arr){
var cartoona=``;
for(var i=0;i<arr.length;i++){
cartoona+=`
 <div class="col-lg-4 col-md-6">
           <div class="card border-0 shadow">
  <img src=${arr[i].img} alt="...">
  <div class="card-body">
    <h5 class="card-title">${arr[i].name}</h5>
    <p class="card-text">${arr[i].desc}</p>
    <h6>
        <span class="fw-bold">Price: </span>${arr[i].price}
    </h6>
     <h6>
        <span class="fw-bold">Category: </span>${arr[i].category}
    </h6>
     <div class="d-flex justify-content-around">
          <button id="ubdateBtn" class="btn btn-warning" onclick="setFormForUpdate(${i})">Update</button>
    <button class="btn btn-danger" onclick="deleteProduct(${i})">Delete</button>
     </div>
  </div>
</div>
        </div>


`
}
rowData.innerHTML=cartoona;
}
function deleteProduct(deleteIndex){
  productList.splice(deleteIndex,1);
  localStorage.setItem("products",JSON.stringify(productList))
  displayproducts(productList);
}

function searchProduct(){
var searchResult=[];
for(var i=0;i<productList.length;i++){
  if(productList[i].name.toLowerCase().includes(searchInput.value.toLowerCase())){
    searchResult.push(productList[i]);    
  }
}
displayproducts(searchResult);
}
function setFormForUpdate(updateIndex){
  productNameInput.value=productList[updateIndex].name;
  productPriceInput.value=productList[updateIndex].price;
  productCategoryInput.value=productList[updateIndex].category;
  productDescInput.value=productList[updateIndex].desc;
  saveBtn.classList.remove("d-none");
  addBtn.classList.add("d-none"); 
  UpdateIndex=updateIndex;
  

}
function saveUpdates(){
productList[UpdateIndex].name=productNameInput.value;
productList[UpdateIndex].price=productPriceInput.value;
productList[UpdateIndex].category=productCategoryInput.value;
productList[UpdateIndex].desc=productDescInput.value;
productList[UpdateIndex].img="images/"+productimgInput.files[0]?.name
localStorage.setItem("products",JSON.stringify(productList));
displayproducts(productList);
clrform();
saveBtn.classList.add("d-none");
  addBtn.classList.remove("d-none")  
}
function validateForm(element){
  var regex ={
    productName:/^[A-Z][\w]{3,10}\s?\w{0,10}$/,
    productPrice:/^([1-9][0-9]{2,4}|10000)$/,
    productCategory:/^(mobile|tv|labtop|smart watch)$/i,
    productDesc:/^[\w]{4,300}$/,
    productimg:/^.{1,}\.(jpg|png|svg)$/
    

  }
  if(regex[element.id].test(element.value)){
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    return true;
  }
  else{
    element.classList.remove("is-valid");
    element.classList.add("is-invalid");
    return false;
  }
}