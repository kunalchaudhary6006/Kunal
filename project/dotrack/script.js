let tasks = JSON.parse(localStorage.getItem('dotrack')) || ['Review Pull Requests', 'Morning Workout'];
        function render() {
            document.getElementById('taskList').innerHTML = tasks.map((t, i) => `
                <li class="flex justify-between items-center bg-slate-800/50 p-4 rounded-lg border border-slate-700 group hover:border-emerald-500/50 transition">
                    <span class="font-medium">${t}</span>
                    <button onclick="removeTask(${i})" class="text-red-400 opacity-0 group-hover:opacity-100 transition">✕</button>
                </li>`).join('');
            localStorage.setItem('dotrack', JSON.stringify(tasks));
        }
        function addTask() {
            const val = document.getElementById('taskInput').value.trim();
            if(val) { tasks.push(val); document.getElementById('taskInput').value = ''; render(); }
        }
        function removeTask(i) { tasks.splice(i, 1); render(); }
        render();