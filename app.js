
let bot = document.querySelector(".snake");



let x = 0;
let y = 0;



document.addEventListener("keydown", (e) => {
    if(e.key === 'd' || e.key === 'в'){

        x = x + 20;
        bot.style.left = `${x}px`;
    }
});

