async function searchRecipe(){
            const q=document.getElementById('recipe-search').value||'chicken';
            const res=await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s='+q);
            const data=await res.json();
            const c=document.getElementById('recipes');
            if(!data.meals){c.innerHTML='<p>No recipes found.</p>';return;}
            c.innerHTML=data.meals.map(m=>`<div class="bg-gray-800 rounded-xl overflow-hidden shadow-lg"><img src="${m.strMealThumb}" class="w-full h-48 object-cover"><div class="p-4"><h3 class="font-bold text-lg truncate">${m.strMeal}</h3><p class="text-sm text-gray-400 mb-4">${m.strArea} ${m.strCategory}</p><a href="${m.strYoutube}" target="_blank" class="block text-center bg-gray-700 text-white px-4 py-2 rounded hover:bg-orange-500 transition">Watch Video</a></div></div>`).join('');
        }
        searchRecipe();