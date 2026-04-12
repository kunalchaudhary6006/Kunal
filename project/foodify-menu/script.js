const items = [
            {n:"Classic Cheeseburger", p:8.99, c:"Burgers", cat:"Burgers", img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200"},
            {n:"Pepperoni Pizza", p:14.99, c:"Pizza", cat:"Pizza", img:"https://images.unsplash.com/photo-1628840042765-356cda07504e?w=200"},
            {n:"Double Smash", p:11.99, c:"Burgers", cat:"Burgers", img:"https://images.unsplash.com/photo-1594212586058-29cecb3689b5?w=200"}
        ];
        let tot = 0;
        function render(fil) {
            document.getElementById('menu').innerHTML = items.filter(i=>fil==='All'||i.cat===fil).map(i=>`
                <div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-4">
                    <img src="${i.img}" class="w-24 h-24 rounded-xl object-cover">
                    <div class="flex-1 flex flex-col justify-between">
                        <div><h3 class="font-bold leading-tight mb-1">${i.n}</h3><p class="text-orange-500 font-bold">$${i.p}</p></div>
                        <button onclick="add(${i.p})" class="self-start text-xs bg-gray-100 font-bold px-4 py-2 rounded-lg hover:bg-orange-50 hover:text-orange-600 transition">+ ADD</button>
                    </div>
                </div>`).join('');
        }
        function f(cat) { 
            Array.from(document.getElementById('filters').children).forEach(b=>{b.className="px-5 py-2 font-bold rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 whitespace-nowrap";if(b.innerText.includes(cat))b.className="px-5 py-2 font-bold rounded-full bg-orange-500 text-white whitespace-nowrap";});
            render(cat); 
        }
        function add(p) { tot+=p; document.getElementById('total').innerText = '$'+tot.toFixed(2); }
        render('All');