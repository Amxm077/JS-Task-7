let cells = document.querySelectorAll(".cell");

let cellButtons = document.querySelectorAll("#cellPalette button");

let title = document.querySelector(".head h1");

cellButtons.forEach(button => {
    button.onclick = function () {
        let color = button.style.backgroundColor;

        cells.forEach(cell => {
            cell.style.backgroundColor = color;
        });

        title.style.color = color;
    };
});


let bgButtons = document.querySelectorAll("#bgPalette button");

bgButtons.forEach(button => {
    button.onclick = function () {
        let color = button.style.backgroundColor;
        document.body.style.backgroundColor = color;
    };
});

