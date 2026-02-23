let winner = document.getElementById("winner")
let tryagain = document.getElementById("tryagain")
let gameover = document.getElementById("gameover")
let score = document.getElementById("score")
let chance = document.getElementById("chance")
let submit = document.getElementById("submit")
let reset = document.getElementById("reset")
let inp = document.getElementById("inp")
let body = document.getElementById("body")
let randomnum = Math.floor(Math.random() * 20) + 1
let scorevalue = 0
let chancevalue = 5
console.log(randomnum)

submit.addEventListener("click", function (){
    let usernum = Number(inp.value)

    if(usernum < 1 || usernum > 20 || isNaN(usernum)){
        alert("the number should be between 1 to 20 ")
    }


    if(usernum === randomnum){
        console.log(true)
        body.style.background = "green"
        winner.style.display = "block"
        tryagain.style.display = "none"
        gameover.style.display = "none"
        scorevalue += 1
        score.innerText = scorevalue
        randomnum = Math.floor(Math.random() * 20) + 1
        console.log(randomnum)
    }
    else{
        console.log(false)
        body.style.background = "red"
        tryagain.style.display = "block"
        winner.style.display = "none"
        chancevalue -= 1
        chance.innerText = chancevalue
        if(chancevalue === 0){
            gameover.style.display = "block"
            tryagain.style.display = "none"
            winner.style.display = "none"
            alert("Game Over! The correct number was " + randomnum)
            window.document.location.reload()
        }
    }

})

reset.addEventListener("click",function(){
    window.document.location.reload()
})