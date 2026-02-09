import {menuArray} from '/data.js'


const menuContainer = document.getElementById('menu-container');
const orderList = document.getElementById('order-list');
const totalPriceElement = document.getElementById('total-price');
let order = [];
const menuHtml = menuArray.map(item => {
    return `
        <div class="menu-item">
            <h2>${item.name} ${item.emoji}</h2>
            <p>Ingredients: ${item.ingredients.join(', ')}</p>
            <p>Price: $${item.price}</p>
            <button id="add-to-order-${item.id}">Add to Order</button>
        </div>
    `;
}).join('');

menuContainer.innerHTML = menuHtml;

menuArray.forEach(item => {
    const addButton = document.getElementById(`add-to-order-${item.id}`);
    addButton.addEventListener('click', () => {
        order.push(item);
        updateOrder();
    });
});

function updateOrder() {
    orderList.innerHTML = '';
    let totalPrice = 0;
    order.forEach((item, index) => {
        const orderItem = document.createElement('li');
        orderItem.innerHTML = `
            ${item.name} ${item.emoji} - $${item.price}
            <button class="update-btn" data-index="${index}">Update</button>
            <button class="delete-btn" data-index="${index}">Delete</button>
        `;
        orderList.appendChild(orderItem);
        totalPrice += item.price;
    });
    totalPriceElement.textContent = `Total: $${totalPrice}`;

    const updateButtons = document.querySelectorAll('.update-btn');
    updateButtons.forEach(button => {
        button.addEventListener('click', () => {
            const index = button.getAttribute('data-index');
            const item = order[index];
            const newQuantity = prompt(`Enter new quantity for ${item.name} (current quantity: 1)`);
            if (newQuantity !== null) {
                // Update quantity logic can be added here if needed
                alert(`Quantity updated for ${item.name}`);
                updateOrder();
            }
        });
    });

    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(button => {
        button.addEventListener('click', () => {
            const index = button.getAttribute('data-index');
            order.splice(index, 1);
            updateOrder();
        });
    });
}