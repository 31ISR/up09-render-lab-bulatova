async function fetchData() {
    const response = await fetch('https://kitek.ktkv.dev/marketplace/api/items');
    const json = await response.json();
    return json;
}
async function renderItems() {
    const items = await fetchData();
    const container = document.querySelector('.items-grid');

    items.forEach(item => {
        const card = document.createElement('div');
        card.className = 'item-card';
        card.innerHTML = `
            <img
                src="${item.imageUrl}"
                alt="${item.title}"
                class="item-image"
                loading="lazy" />
            <div class="item-content">
                <span class="status-badge ${getStatusClass(item.status)}">
                    ${item.status}
                </span>
                <h3 class="item-title">${item.title}</h3>
                <p class="item-description">
                    ${item.description}
                </p>
                <div class="item-footer">
                    <div>
                        <div class="item-price">${item.price} ₽</div>
                        <div class="bid-info">
                            Текущая ставка: ${item.highestBid}
                            <span class="bid-count">${item.bidCount}</span>
                        </div>
                    </div>
                    <div class="item-meta">
                        <span class="item-seller">
                            Продавец: ${item.username}
                        </span>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

renderItems();