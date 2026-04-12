function allowDrop(ev) { ev.preventDefault(); }
        function drag(ev) { ev.dataTransfer.setData("text", ev.target.id); }
        function drop(ev) {
            ev.preventDefault();
            var data = ev.dataTransfer.getData("text");
            var el = document.getElementById(data);
            if(ev.target.id === 'todo' || ev.target.id === 'prog' || ev.target.id === 'done') {
                ev.target.appendChild(el);
            } else if(ev.target.classList.contains('task')) {
                ev.target.parentNode.insertBefore(el, ev.target.nextSibling);
            }
        }