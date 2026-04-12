let balance = 24500;
        let txs = [{desc: "Salary", amt: 5000, type: 'in'}, {desc: "Rent", amt: -1200, type: 'out'}];
        function render() {
            document.body.innerHTML = document.body.innerHTML.replace(/\$\d+/, '$' + balance);
            document.getElementById('tx').innerHTML = txs.map(t => `
                <li class="flex justify-between items-center p-3 hover:bg-gray-700 rounded transition">
                    <span class="font-medium">${t.desc}</span>
                    <span class="font-bold ${t.type === 'in' ? 'text-green-400' : 'text-red-400'}">${t.amt > 0 ? '+' : ''}${t.amt}</span>
                </li>`).join('');
        }
        function addTx() {
            const v = parseInt(document.getElementById('amt').value);
            if(v) { balance += v; txs.unshift({desc: "Manual Entry", amt: v, type: v > 0 ? 'in' : 'out'}); render(); }
        }
        render();