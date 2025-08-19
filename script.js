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

var humanScore = 0;
var computerScore = 0;

function playRound(humanChoice, computerChoice){
if (humanChoice == computerChoice){
console.log('Its a tie!')
}else if ( humanChoice == 'rock' && computerChoice == 'scissors'){
    console.log('computer picked scissors you win!');
    humanScore++;
}else if (humanChoice == 'rock' && computerChoice == 'paper'){
    console.log('');
    computerScore++;
}else if (humanChoice == 'paper' && computerChoice == 'rock'){
    console.log('');
    humanScore++;
}else if (humanChoice == 'paper' && computerChoice == 'scissors'){
    console.log('');
    computerChoice++;
}else if (humanChoice == 'scissors' && computerChoice == 'paper'){
    console.log('');
    humanChoice++;
}else {
    console.log('')
    computerChoice++;}
}