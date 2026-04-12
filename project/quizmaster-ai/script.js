const qs=[{q:"What keyword declares a block-scoped variable?", a:["var","let","function","const"], c:1},{q:"Which symbol is used for strict equality?", a:["==","!=", "===", "=>"], c:2},{q:"Inside which HTML element do we put JavaScript?", a:["<js>","<scripting>","<javascript>","<script>"], c:3}];
        let curr=0, score=0;
        function start() { curr=0; score=0; showQ(); }
        function showQ() {
            if(curr>=qs.length) return end();
            let q = qs[curr];
            document.getElementById('app').innerHTML = `
                <div class="text-sm text-slate-400 font-bold mb-4 uppercase tracking-widest">Question ${curr+1} of ${qs.length}</div>
                <h2 class="text-xl font-bold mb-6">${q.q}</h2>
                <div class="space-y-3">
                    ${q.a.map((ans, i) => `<button onclick="guess(${i})" class="w-full text-left p-4 rounded-xl bg-slate-700 hover:bg-blue-600 transition border border-slate-600 hover:border-transparent font-medium">${ans}</button>`).join('')}
                </div>`;
        }
        function guess(i) { if(i === qs[curr].c) score++; curr++; showQ(); }
        function end() {
            document.getElementById('app').innerHTML = `<div class="text-center"><h2 class="text-3xl font-black mb-2">${score === qs.length ? 'Perfect!' : 'All Done!'}</h2><p class="text-slate-400 mb-6">You scored ${score} out of ${qs.length}.</p><button onclick="start()" class="px-6 py-3 rounded-lg bg-slate-700 hover:bg-slate-600 transition font-bold">Play Again</button></div>`;
        }