let playing = false;
        let p = 0;
        let interval;
        function togglePlay() {
            playing = !playing;
            document.getElementById('playIcon').className = playing ? "fas fa-pause" : "fas fa-play ml-1";
            if(playing) interval = setInterval(()=>{ p+=0.5; if(p>100)p=0; document.getElementById('progress').style.width=Math.min(p,100)+'%'; let s=Math.floor(p/100*225); document.getElementById('curr').innerText = Math.floor(s/60)+':'+(s%60).toString().padStart(2,'0'); }, 100);
            else clearInterval(interval);
        }