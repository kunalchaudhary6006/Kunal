function send(e) {
            e.preventDefault();
            const i = document.getElementById('msg');
            const c = document.getElementById('chat');
            const v = i.value.trim();
            if(!v) return;
            c.innerHTML += `<div class="flex justify-end"><div class="bg-indigo-600 text-white px-4 py-2 rounded-2xl rounded-tr-none max-w-[80%] shadow-sm">${v}</div></div>`;
            i.value = '';
            c.scrollTop = c.scrollHeight;
            setTimeout(() => {
                c.innerHTML += `<div class="flex"><div class="bg-gray-700 text-white px-4 py-2 rounded-2xl rounded-tl-none max-w-[80%] shadow-sm">That's interesting! Tell me more. 🤖</div></div>`;
                c.scrollTop = c.scrollHeight;
            }, 800);
        }