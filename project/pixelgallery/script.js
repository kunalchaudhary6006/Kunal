let p=1;
        async function load() {
            const res = await fetch('https://picsum.photos/v2/list?page='+p+'&limit=12');
            const data = await res.json();
            document.getElementById('grid').innerHTML += data.map(i => `
                <div class="masonry-item relative group overflow-hidden rounded-xl bg-gray-900 cursor-zoom-in">
                    <img src="https://picsum.photos/id/${i.id}/400/${Math.floor(Math.random()*200+300)}" class="w-full object-cover transform group-hover:scale-105 transition duration-500">
                    <div class="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-end p-4 transition duration-300"><span class="font-medium text-sm border-b filter contrast-200">${i.author}</span></div>
                </div>`).join('');
            p++;
        }
        load();