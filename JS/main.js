var productName = document.getElementById("productName");
var productPrice = document.getElementById("productPrice");
var productCategory = document.getElementById("productCategory");
var productDescription = document.getElementById("productDescription");
var productFile = document.getElementById("productFile");
var tbody = document.getElementById("tbody");
var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");
var productSearch = document.getElementById("productSearch");
var validationMsg = document.getElementById("validationMsg");
var requiredMsg = document.getElementById("requiredMsg");
var priceRequiredMsg = document.getElementById("priceRequiredMsg");
var priceRange = document.getElementById("priceRange");
var categoryRequiredMsg = document.getElementById("categoryRequiredMsg");
var categoryValidation = document.getElementById("categoryValidation");
var requiredDescriptionMsg = document.getElementById("requiredDescriptionMsg");
var descriptionValidation = document.getElementById("descriptionValidation");
var currentLengthDescription = document.getElementById(
  "currentLengthDescription",
);

// Array for product list (Global variable) .
var productList;

// Check local storage .
if (localStorage.getItem("productList")) {
  productList = JSON.parse(localStorage.getItem("productList"));
  displayProducts(productList);
} else {
  // Local storage is empty .
  productList = [];
  displayProducts(productList);
}

// Function to add product .
function addProduct() {
  if (
    productNameRequired() &&
    productPriceRequired() &&
    productCategoryRequird() &&
    productDescriptionRequired()
  ) {
    if (
      productNameValidation() &&
      productPriceRangeValidation() &&
      productCategoryValidation() &&
      productDescriptionLengthValidation()
    ) {
      var product = {
        name: productName.value,
        price: productPrice.value,
        cat: productCategory.value,
        description: productDescription.value,
        file: productFile.files[0].name,
      };
      productList.push(product);

      // Argument .
      displayProducts(productList);
      saveToLocalStorage(productList);

      // Calling clear inputs function .
      clearInputsFileds();
    }
  }
}

// Function to display products .
// Paramters .
function displayProducts(list, term = "") {
  // console.log(list);
  if (list.length > 0) {
    var box = "";
    for (var i = 0; i < list.length; i++) {
      box += `<tr>
            <td><p>${i + 1}</p></td>
            <td><img src="./Images/${list[i].file}" alt="" /></td>
            <td><p class="text-capitalize">${term ? list[i].name.toLowerCase().replace(term, `<span class="text-warning">${term}</span>`) : list[i].name}</p></td>
            <td><P>${list[i].price} JD</P></td>
            <td><p class="text-capitalize">${term ? list[i].cat.toLowerCase().replace(term, `<span class="text-warning">${term}</span>`) : list[i].cat}</p></td>
            <td><p class="text-capitalize">${term ? list[i].description.toLowerCase().replace(term, `<span class="text-warning">${term}</span>`) : list[i].description}</p></td>
            <td>
              <span onclick="deleteProduct(${i})" ><i class="fa-solid fa-trash text-danger mx-1"></i></span>
              <span onclick="setFormToUpdate(${i})"><i class="fa-solid fa-pen text-warning mx-1"></i></span>
            </td>
          </tr>`;
    }
    tbody.innerHTML = box;
  } else {
    tbody.innerHTML = `<tr><td colspan="7"><p class="alert alert-warning text-center">No match found</p></td></tr>`;
  }
}

// Function to clear fileds .
function clearInputsFileds() {
  productName.value = "";
  productPrice.value = "";
  productCategory.value = "";
  productDescription.value = "";
  productFile.value = "";
}

// Function to delete product .
function deleteProduct(index) {
  productList.splice(index, 1);
  displayProducts(productList);
  saveToLocalStorage(productList);
}

// Function to save to local storage .
function saveToLocalStorage(pList) {
  localStorage.setItem("productList", JSON.stringify(pList));
}

// Function to set the form to update .
function setFormToUpdate(index) {
  productName.value = productList[index].name;
  productPrice.value = productList[index].price;
  productCategory.value = productList[index].cat;
  productDescription.value = productList[index].description;

  // Change action button .
  addBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");

  updateBtn.setAttribute("data-index", index);
}

// Function to update product .
function updateProduct() {
  var updateIndex = updateBtn.getAttribute("data-index");
  productList[updateIndex].name = productName.value;
  productList[updateIndex].price = productPrice.value;
  productList[updateIndex].cat = productCategory.value;
  productList[updateIndex].description = productDescription.value;

  saveToLocalStorage(productList);
  displayProducts(productList);

  // Change action button .
  addBtn.classList.remove("d-none");
  updateBtn.classList.add("d-none");

  clearInputsFileds();
}

// Function to search on all products .
function searchAllProducts() {
  var searchTerm = productSearch.value.toLowerCase();
  // console.log(searchProduct);
  var searchList = [];
  for (var i = 0; i < productList.length; i++) {
    if (
      productList[i].name.toLowerCase().includes(searchTerm) ||
      productList[i].cat.toLowerCase().includes(searchTerm) ||
      productList[i].description.toLowerCase().includes(searchTerm)
    ) {
      // console.log("Found", i, productList[i]);
      searchList.push(productList[i]);
    }
    displayProducts(searchList, searchTerm);
  }
}

// Function for product name validation .
function productNameValidation() {
  var regex = /[A-Z][a-z]{3,9}$/;
  if (regex.test(productName.value)) {
    // console.log("Match");
    requiredMsg.classList.replace("d-block", "d-none");
    validationMsg.classList.replace("d-block", "d-none");
    productName.classList.remove("is-invalid");
    productName.classList.add("is-valid");
    return true;
  } else {
    // console.log("Not match");
    validationMsg.classList.replace("d-none", "d-block");
    productName.classList.remove("is-valid");
    productName.classList.add("is-invalid");
    return false;
  }
}

// Function for required product name .
function productNameRequired() {
  if (productName.value == "") {
    requiredMsg.classList.replace("d-none", "d-block");
    return false;
  } else {
    requiredMsg.classList.replace("d-block", "d-none");
    return true;
  }
}

// Function for required product price .
function productPriceRequired() {
  if (productPrice.value == "") {
    priceRequiredMsg.classList.replace("d-none", "d-block");
    return false;
  } else {
    priceRequiredMsg.classList.replace("d-block", "d-none");
    return true;
  }
}

// Function for product price range validation .
function productPriceRangeValidation() {
  var regex = /^[5-9][0-9]{2}$/;
  if (regex.test(productPrice.value)) {
    // console.log("Match");
    priceRequiredMsg.classList.replace("d-block", "d-none");
    priceRange.classList.replace("d-block", "d-none");
    productPrice.classList.add("is-valid");
    productPrice.classList.remove("is-invalid");
    return true;
  } else {
    // console.log("Not match");
    priceRange.classList.replace("d-none", "d-block");
    productPrice.classList.add("is-invalid");
    productPrice.classList.remove("is-valid");
    return false;
  }
}

// Function for required product category .
function productCategoryRequird() {
  if (productCategory.value == "") {
    categoryRequiredMsg.classList.replace("d-none", "d-block");
    return false;
  } else {
    categoryRequiredMsg.classList.replace("d-block", "d-none");
    return true;
  }
}

// Function for product category validation .
function productCategoryValidation() {
  var regex = /^(Phone|Tv|Electronics|Tablets)$/;
  if (regex.test(productCategory.value)) {
    // console.log("Match");
    categoryValidation.classList.replace("d-block", "d-none");
    categoryRequiredMsg.classList.replace("d-block", "d-none");
    categoryValidation.classList.add("is-valid");
    categoryValidation.classList.remove("is-invalid");
    return true;
  } else {
    // console.log("Not match");
    categoryValidation.classList.replace("d-none", "d-block");
    categoryValidation.classList.add("is-invalid");
    categoryValidation.classList.remove("is-valid");
    return false;
  }
}

// Function for required product description .
function productDescriptionRequired() {
  var testDescriptionValue = productDescription.value;
  console.log(testDescriptionValue);
  if (testDescriptionValue == "") {
    // console.log("Empty");
    requiredDescriptionMsg.classList.replace("d-none", "d-block");
    return false;
  } else {
    // console.log("Non empty");
    requiredDescriptionMsg.classList.replace("d-none", "d-block");
    return true;
  }
}

// Function for product description validation .
function productDescriptionLengthValidation() {
  var descriptionLength = productDescription.value;
  currentLengthDescription.innerHTML = ` ${descriptionLength.length}`;
  // console.log(descriptionLength.length);
  if (descriptionLength.length >= 5 && descriptionLength.length <= 20) {
    // console.log("Match");
    requiredDescriptionMsg.classList.replace("d-block", "d-none");
    descriptionValidation.classList.replace("d-block", "d-none");
    productDescription.classList.add("is-valid");
    productDescription.classList.remove("is-invalid");
    return true;
  } else {
    // console.log("Not match");
    descriptionValidation.classList.replace("d-none", "d-block");
    productDescription.classList.add("is-invalid");
    productDescription.classList.remove("is-valid");
    return false;
  }
}
