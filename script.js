function getComputerChoice(params) {
    let randomNumber = Math.random();

    //to make choice from computer
    if (randomNumber < 0.33){
        return 'rock';
    }
    else if (randomNumber < 0.66){
        return 'paper';
    }
    else return 'scissors';
}

function getHumanChoice(params) {
   var choice = prompt("Enter Your Move");
   return choice.toLowerCase();
}





function playGame(params) {
    var humanScore = 0;
    var computerScore = 0;
function playRound(humanChoice, computerChoice){
if (humanChoice == computerChoice){
console.log('Its a tie!')
}else if ( humanChoice == 'rock' && computerChoice == 'scissors'){
    console.log('computer picked scissors you win!');
    humanScore++;
}else if (humanChoice == 'rock' && computerChoice == 'paper'){
    console.log('computer picked paper you lose!');
    computerScore++;
}else if (humanChoice == 'paper' && computerChoice == 'rock'){
    console.log('computer picked rock you win!');
    humanScore++;
}else if (humanChoice == 'paper' && computerChoice == 'scissors'){
    console.log('computer picked scissors you lose!');
    computerScore++;
}else if (humanChoice == 'scissors' && computerChoice == 'paper'){
    console.log('computer picked paper you win!');
    humanScore++;
}else {
    console.log('computer picked rock you lose!');
    computerScore++;}
}


for(let i = 0; i <5; i++){
var humanSelect = getHumanChoice();
var computerSelect = getComputerChoice();

playRound(humanSelect, computerSelect);}
if(humanScore> computerScore){
    console.log('You Win!!');
}else if (humanScore == computerScore){
    console.log('Its a tie!');
    
}else{
    console.log('The Clanker Wins :('
    );
}

}

playGame();