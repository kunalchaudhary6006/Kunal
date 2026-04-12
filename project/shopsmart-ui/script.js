const prods = [
            {name: 'Premium Headphones', price: '$299', img: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80'},
            {name: 'Mechanical Keyboard', price: '$149', img: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80'},
            {name: 'Wireless Mouse', price: '$89', img: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80'},
            {name: '4K Monitor', price: '$499', img: 'https://images.unsplash.com/photo-1527443154391-507e9dc6c5cc?w=500&q=80'}
        ];
        let cart = 0;
        function addToCart() { cart++; document.getElementById('cart-counter').innerText = cart; }
        document.getElementById('products').innerHTML = prods.map(p => `
            <div class="bg-white dark:bg-gray-800 rounded-2xl p-4 shadow border border-gray-100 dark:border-gray-700">
                <img src="${p.img}" class="w-full h-48 object-cover rounded-xl mb-4">
                <h3 class="font-bold text-lg mb-1">${p.name}</h3>
                <p class="text-indigo-500 font-bold mb-4">${p.price}</p>
                <button class="w-full bg-indigo-500 text-white py-2 rounded-lg hover:bg-indigo-600 transition" onclick="addToCart()">Add to Cart</button>
            </div>
        `).join('');