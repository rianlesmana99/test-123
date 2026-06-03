const rock = document.getElementById("rock")
const paper = document.getElementById("paper")
const scissors = document.getElementById("scissors")
const playerImage = document.getElementById("player")
const computerImage = document.getElementById("computer")

rock.onclick = function(){
    const loc = "rock.jpg"
    playerImage.src = loc
    let con = Math.floor(Math.random() * 3) + 1

    if (con === 1) {
        computerImage.src = "rock.jpg"
        alert("Draw!!!")
    }

    if (con === 2) {
        computerImage.src = "paper.jpg"
        alert("You lose!!")
    }

    if (con === 3) {
        computerImage.src = "scissors.jpg"
        alert("You win!!!")
    }

}

paper.onclick =function() {
    const loc = "paper.jpg"
    playerImage.src = loc
    let con = Math.floor(Math.random() * 3) + 1
    if (con === 1) {
        computerImage.src = "rock.jpg"
        alert("you lose!!")
    }

    if (con === 2) {
        computerImage.src = "paper.jpg"
        alert("you win!!")
    }

    if (con === 3) {
        computerImage.src = "scissors.jpg"
        alert("draww!!")
    }
}

scissors.onclick = function() {
    const loc = "scissors.jpg"
    playerImage.src = loc
    let con = Math.floor(Math.random() * 3) + 1
    if (con === 1) {
        computerImage.src = "rock.jpg"
        alert("you lose!!")
    }

    if (con === 2) {
        computerImage.src = "paper.jpg"
        alert("you win!!")
    }

    if (con === 3) {
        computerImage.src = "scissors.jpg"
        alert("draw game!!")
    }
}