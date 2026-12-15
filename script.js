const buttons=document.querySelectorAll("button");
const result1=document.getElementById("result");
const playerscore1=document.getElementById("user-score");
const computerscore1=document.getElementById("computer-score");
let resetBtn=document.getElementById("resetBtn");

let playerscore=0;
let computerscore=0;
 
buttons.forEach((button) => {
    button.addEventListener("click",() => {
        const result=playround(button.id,computerplay());
        result1.textContent=result;

    });
});

resetBtn.addEventListener("click",resetScore);

function resetScore(){
    playerscore=0;
    computerscore=0;
    playerscore1.textContent=playerscore;
    computerscore1.textContent=computerscore;
    return "Score reset";
}

function computerplay(){
    const choices=["rock","paper","sciccors"];
    const randomchoice=Math.floor(Math.random()*choices.length);
    return choices[randomchoice];
}

function playround(move1,move2){
    if(move1===move2){
        return "It's a tie!";
    }
    else if(move1==="rock" && move2==="sciccors" || move1==="sciccors" && move2==="paper" || move1==="paper" && move2==="rock"){
        playerscore++;
        playerscore1.textContent=playerscore;
        return "You Win! "+ move1 +" beats " + move2;
    }
    else{
        computerscore++;
        computerscore1.textContent=computerscore;
        return "You lose! "+ move2 +" beats "+ move1;
    }
}