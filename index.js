const inputEl = document.getElementById("input-el")
const addBtnEl = document.getElementById("add-btn")
const shoppingListDisplay = document.getElementById("shopping-list")
const messageEl = document.getElementById("message-el")

const shoppingList = []

addBtnEl.addEventListener("click", function(){
    if(shoppingList.includes(inputEl.value)){
        messageEl.innerText = "The item is already exists in the shopping list."
    } else {
        messageEl.innerText = ''
        shoppingList.push(inputEl.value)
        renderShoppingList()
    }
    inputEl.value = ''
})



function renderShoppingList(){
    let html = ''
    for (let item of shoppingList){
        html += `<li class="shopping-item">
        ${item}
        </li>`
    }
    shoppingListDisplay.innerHTML = html
}
renderShoppingList()
