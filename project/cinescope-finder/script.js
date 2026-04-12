async function search(q) {
            let term = q || document.getElementById('s').value || 'batman';
            document.getElementById('results').innerHTML = '<div class="col-span-full text-center py-20"><i class="fas fa-circle-notch fa-spin text-4xl text-red-500"></i></div>';
            try {
                let res = await fetch('https://api.tvmaze.com/search/shows?q=' + encodeURIComponent(term));
                let data = await res.json();
                document.getElementById('results').innerHTML = data.map(i => {
                    let s = i.show;
                    let img = s.image ? s.image.medium : 'https://via.placeholder.com/210x295/1e293b/fff?text=No+Image';
                    return `<div class="group cursor-pointer relative rounded-xl overflow-hidden shadow-xl aspect-[2/3] bg-slate-800 transition duration-300 hover:scale-[1.03] hover:shadow-red-500/20 hover:z-10 border border-slate-700/50">
                        <img src="${img}" class="w-full h-full object-cover">
                        <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4 translate-y-2 group-hover:translate-y-0 transition-transform">
                            <h3 class="font-bold text-white line-clamp-1">${s.name}</h3>
                            <div class="flex items-center text-xs text-red-400 mt-1 font-medium"><i class="fas fa-star mr-1"></i>${s.rating.average||'-'} • ${s.premiered ? s.premiered.substring(0,4) : 'N/A'}</div>
                        </div>
                    </div>`;
                }).join('');
            } catch(e) { document.getElementById('results').innerHTML = '<div class="col-span-full text-red-500">Error fetching data.</div>'; }
        }
        search('cyberpunk');