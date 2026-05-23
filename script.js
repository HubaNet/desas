let speletajs = "X";
        let lauciini = [null, null, null, null, null, null, null, null, null, null];
        let spelesTurpinas = true;

        const uzvarasKombinacijas = [
            [1, 2, 3], [4, 5, 6], [7, 8, 9],
            [1, 4, 7], [2, 5, 8], [3, 6, 9],
            [1, 5, 9], [3, 5, 7]
        ];

        function speletTicTac(num){
            if (!spelesTurpinas || lauciini[num] !== null) return;

            lauciini[num] = speletajs;
            const btn = document.getElementById("id-" + num);
            
            btn.innerHTML = speletajs;
            
            if (speletajs === "X") {
                btn.classList.add("symbol-x");
            } else {
                btn.classList.add("symbol-o");
            }

            if (checkUzvara()) {
                const winnerColor = speletajs === "X" ? "var(--x-color)" : "var(--o-color)";
                document.getElementById("status").innerHTML = `🎉 Uzvar: <span style="color: ${winnerColor}; font-weight:bold; font-size:1.4em">${speletajs}</span>!`;
                spelesTurpinas = false;
                disableButtons();
                highlightWinningCells();
                return;
            }

            if (!lauciini.includes(null)) {
                document.getElementById("status").innerText = "🤝 Neizšķirts!";
                spelesTurpinas = false;
                disableButtons();
                return;
            }

            speletajs = speletajs === "X" ? "O" : "X";
            const nextColor = speletajs === "X" ? "var(--x-color)" : "var(--o-color)";
            document.getElementById("status").innerHTML = `Spēlētāja gājiens: <span style="color: ${nextColor}; font-weight:bold;">${speletajs}</span>`;
        }

        function checkUzvara() {
            for (let kombinacija of uzvarasKombinacijas) {
                const [a, b, c] = kombinacija;
                if (lauciini[a] && lauciini[a] === lauciini[b] && lauciini[a] === lauciini[c]) {
                    return true;
                }
            }
            return false;
        }

        function highlightWinningCells() {
            for (let kombinacija of uzvarasKombinacijas) {
                const [a, b, c] = kombinacija;
                if (lauciini[a] && lauciini[a] === lauciini[b] && lauciini[a] === lauciini[c]) {
                    document.getElementById("id-" + a).classList.add("winner-anim");
                    document.getElementById("id-" + b).classList.add("winner-anim");
                    document.getElementById("id-" + c).classList.add("winner-anim");
                    break;
                }
            }
        }

        function disableButtons() {
            for (let i = 1; i <= 9; i++) {
                document.getElementById("id-" + i).disabled = true;
            }
        }

        function resetGame() {
            speletajs = "X";
            spelesTurpinas = true;
            lauciini = [null, null, null, null, null, null, null, null, null, null];
            
            document.getElementById("status").innerHTML = `Spēlētāja gājiens: <span style="color: var(--x-color)">X</span>`;
            
            for (let i = 1; i <= 9; i++) {
                const btn = document.getElementById("id-" + i);
                btn.innerHTML = i;
                btn.className = "";
                btn.disabled = false;
            }
        }