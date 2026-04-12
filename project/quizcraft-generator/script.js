function gen() {
            let t = document.getElementById('topic').value || 'Random Topic';
            document.getElementById('ui').innerHTML = '<div class="text-center py-10"><i class="fas fa-circle-notch fa-spin text-3xl text-pink-500 mb-4"></i><p class="text-gray-400 animate-pulse">Synthesizing questions for "'+t+'"...</p></div>';
            setTimeout(() => {
                document.getElementById('ui').innerHTML = `
                    <div class="bg-gray-800 p-5 rounded-xl border border-gray-700 text-left mb-4"><h3 class="font-bold text-pink-400 mb-2">Q1. What is the core principle of ${t}?</h3><div class="space-y-2"><div class="p-3 bg-gray-900 rounded-lg border border-gray-700 cursor-pointer hover:border-gray-500 transition">A) The primary theory</div><div class="p-3 bg-gray-900 rounded-lg border border-gray-700 cursor-pointer hover:border-gray-500 transition">B) The secondary effect</div></div></div>
                    <button onclick="location.reload()" class="w-full text-gray-400 hover:text-white font-bold py-2 mt-4">Start Over</button>
                `;
            }, 2500);
        }