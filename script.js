const container = document.querySelector("#container"); // find the container box in the HTML

let gridSize = 16; // the grid will be 16x16

function howmanybuttons() {
    let question = prompt("How many squares do you want ?")//asks the user for input and stores it inside the variable

    gridSize = parseInt(question);//pareseInt turns a string into and int
    container.innerHTML = "";//clears all the previous squares


    for (let i = 0; i < gridSize * gridSize; i++) { // repeat 256 times, once per square
        const square = document.createElement("div"); // create a brand new empty div
        square.classList.add("square"); // label it "square" so CSS can size and style it
        square.addEventListener("mouseover", (event) => {
            square.classList.add("active"); // when mouse enters, turn it black
        });
        container.appendChild(square); // drop the square into the container on the page
    }
}
document.querySelector("#btn1").addEventListener("click", howmanybuttons);

