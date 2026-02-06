document.addEventListener('DOMContentLoaded', () => {
    const orderForm = document.getElementById('order-form');
    const orderList = document.getElementById('order-list');
    let orders = JSON.parse(localStorage.getItem('groupOrders')) || [];

    function renderOrders() {
        orderList.innerHTML = ''; // Clear current list
        orders.forEach((order, index) => {
            const listItem = document.createElement('li');
            listItem.innerHTML = `
                <span><strong>${order.name}</strong> - ${order.drinkType}: ${order.details || 'No specific details'}</span>
                <button class="remove-btn" data-index="${index}">Remove</button>
            `;
            orderList.appendChild(listItem);
        });
        attachRemoveListeners();
    }

    function addOrder(name, drinkType, details) {
        orders.push({ name, drinkType, details });
        localStorage.setItem('groupOrders', JSON.stringify(orders));
        renderOrders();
    }

    function removeOrder(index) {
        orders.splice(index, 1);
        localStorage.setItem('groupOrders', JSON.stringify(orders));
        renderOrders();
    }

    function attachRemoveListeners() {
        document.querySelectorAll('.remove-btn').forEach(button => {
            button.onclick = (event) => {
                const index = event.target.dataset.index;
                removeOrder(index);
            };
        });
    }

    orderForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent default form submission

        const name = document.getElementById('name').value.trim();
        const drinkType = document.querySelector('input[name="drink-type"]:checked').value;
        const details = document.getElementById('details').value.trim();

        if (name) {
            addOrder(name, drinkType, details);
            orderForm.reset(); // Clear the form
        } else {
            alert('Please enter your name.');
        }
    });

    // Initial render of orders when the page loads
    renderOrders();
});
