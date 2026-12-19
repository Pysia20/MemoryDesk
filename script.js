// 1. get stuff
const glass = document.querySelector(".magnifying-glass");
const objects = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");
const grug = new Audio("grug.mp3")
const IamGrug = new Audio("grug-i-am-a-caveman.mp3")
const rhymesGrug = new Audio("rhymes-with-grug.mp3")


// 2. remember where the glass is (x and y)
let x = 0;
let y = 0;

// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows and change xy
    switch (event.key) {
        case "ArrowUp":
            y -= 10;
            break;
        case "ArrowDown":
            y += 10;
            break;
        case "ArrowLeft":
            x -= 10;
            break;
        case "ArrowRight":
            x += 10;
            break;
        default:
            return;
    }

    // b. limit: don't let them leave the desk
    if (x < 0) x = 0;
    if (x > 600) x = 600;
    if (y < 0) y = 0;
    if (y > 300) y = 300;

    // c. move: put the glass at the new position
    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    // d. check: is the glass on an object? zoom it and open its drawer
    stage.className = "stage";
    for (const obj of objects) {
        if (obj.offsetLeft === x && obj.offsetTop === y) {
            obj.classList.add("big");
            stage.classList.add("open-" + obj.id);
            switch (obj.id) {
                case "map":
                    IamGrug.play();
                    break;
                case "list":
                    rhymesGrug.play();
                    break;
                case "song":
                    break;
                default:
                    grug.play();
                    break;
            }
        } else {
            obj.classList.remove("big");
        }
    }
};