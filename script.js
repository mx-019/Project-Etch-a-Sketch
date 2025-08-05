let noSquare = 16

const button = document.createElement("button")
button.textContent = "Resize Grid"
document.body.prepend(button)

createGrids()


button.addEventListener("click",function() {
    const input = prompt("Number of squares per side:")
    const newSize = parseInt(input)

    if (newSize >= 1 && newSize <= 100){
        noSquare = newSize
        createGrids()
    } else {
        alert ("Choose from 1 to 100")
    }
})

function createGrids(){
    const container = document.querySelector("#container")
    container.innerHTML = "" //clear 

    const cellSize = 960 / noSquare

    for (let i = 0; i <noSquare * noSquare; i++){
        const cell = document.createElement("div")
        cell.classList.add("cell1")
        cell.style.width = `${cellSize}px`
        cell.style.height = `${cellSize}px`
            
        
        let interactionCount = 0;
            
        cell.addEventListener("mouseenter", function() {
            
            if (interactionCount === 0) {
                const r = Math.floor(Math.random() * 256);
                const g = Math.floor(Math.random() * 256);
                const b = Math.floor(Math.random() * 256);
                this.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
                this.style.opacity = 0.1; 
            } 
            
            else if (interactionCount < 10) {
                const currentOpacity = parseFloat(this.style.opacity);
                this.style.opacity = (currentOpacity + 0.1).toFixed(1);
            }
            
            interactionCount++;
        });
    
        container.appendChild(cell);
    }
}

