let bagitems = [];
onLoad();

function onLoad() { 
    let bagitemsStr = localStorage.getItem('bagitems');
    bagitems = bagitemsStr ? JSON.parse(bagitemsStr) : [];
    DisplayItemsonHomePage();
    displayBagItem();
}

function addtobag (itemid) {
    bagitems.push(itemid);
    localStorage.setItem('bagitems', JSON.stringify(bagitems));
    displayBagItem();
}

function displayBagItem() {
    let bagItemCountElement = document.querySelector('.bag-item-count');
    if (bagitems.length > 0) {
        bagItemCountElement.style.visibility ='visible';
         bagItemCountElement.innerText = bagitems.length;

    }else {
        bagItemCountElement.style.visibility ='hidden';
    }
   

}




function DisplayItemsonHomePage () {
    // Select the container
let itemsContainerElement = document.querySelector('.items-container');
if (!itemsContainerElement) {
    return;
}
let innerHtml = '';

items.forEach(item => {
  innerHtml += `
    <div class="item-container">
        <img class="item-image" src="${item.image}" alt="item image">
        <div class="rating">
           ${item.rating.stars} ⭐ | ${item.rating.count}
        </div>
        <div class="company-name">${item.company}</div>
        <div class="item-name">${item.item_name}</div>
        <div class="prices">
            <span class="current-price">Rs ${item.current_price}</span>
            <span class="original-price">Rs ${item.original_price}</span>
            <span class="Discount">(${item.discount_percentage}% OFF)</span>
        </div>
        <button class="btn-add-bag" onclick="addtobag(${item.id})">Add To Bag</button>
    </div>
  `;
});

// Render into container
itemsContainerElement.innerHTML = innerHtml;


};


