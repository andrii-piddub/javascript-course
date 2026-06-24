
  let score = JSON.parse(localStorage.getItem('score'));
  if (!score){
    score = {
      wins: 0,
      losses: 0,
      ties : 0
    };
  }

updateScoreElement();
  // {
  //   wins:0,
  //   losses:0,
  //   ties:0
  // };

  // console.log(localStorage.getItem('score'));

  let isAutoPlaying = false;
  let intervalId;
  function autoPlay() {
    const autoPlaybutton = document.querySelector('.auto-play-button');
    if (!isAutoPlaying){
      intervalId = setInterval(()=>{
        const playerMove = pickComputerMove();
        playGame(playerMove);
      },1000);
      isAutoPlaying = true;
      document.querySelector('.auto-play-button')
      .innerHTML = 'Stop Playing';
  } else {
      clearInterval(intervalId);
      isAutoPlaying = false;
      document.querySelector('.auto-play-button')
      .innerHTML = 'AutoPlay'
  };
  };


  document.querySelector('.js-rock-button').addEventListener('click',()=>{
    playGame('rock');
  });
  document.querySelector('.js-paper-button').addEventListener('click',()=>{
    playGame('paper');
  });
  document.querySelector('.js-scissors-button').addEventListener('click',()=>{
    playGame('scissors');
  });

  document.body.addEventListener('keydown',(event)=>{
    if (event.key === 'r'){
      playGame('rock');
    } else if (event.key === 's') {
      playGame('scissors');
    } else if (event.key === 'p'){
      playGame('paper');
    } else if (event.key === 'a'){
      autoPlay();
    } else if (event.key === 'Backspace'){
        resetMessage();
      }
    });

  function playGame(playerMove) {
    let computerNumber = pickComputerMove();
    let result = '';

    if (playerMove === 'scissors') {
      if (computerNumber === 'rock') {
        result = 'You lose';
      } else if (computerNumber === 'paper') {
        result = 'You win';
      } else if (computerNumber === 'scissors') {
        result = 'Tie';
      }

    } else if (playerMove === 'paper') {
      if (computerNumber === 'rock') {
        result = 'You win';
      } else if (computerNumber === 'paper') {
        result = 'Tie';
      } else if (computerNumber === 'scissors') {
        result = 'You lose';
      }

    } else if (playerMove === 'rock') {
      if (computerNumber === 'rock') {
        result = 'Tie';
      } else if (computerNumber === 'paper') {
        result = 'You lose';
      } else if (computerNumber === 'scissors') {
        result = 'You win';
      }
    }
      if (result === 'You win'){
        score.wins +=1;
    } else if (result ==='You lose') {
        score.losses +=1;
    } else if(result === 'Tie'){
        score.ties +=1;
    }

    localStorage.setItem('score',JSON.stringify(score));

    updateScoreElement(); 
    document.querySelector('.js-result').
    innerHTML = result;
    
    document.querySelector('.js-moves').innerHTML = 
    `     
      You
      <img src="images/${playerMove}-emoji.png" class="move-icon">
      <img src="images/${computerNumber}-emoji.png" class="move-icon">
      Computer
 `;
  }
    document.querySelector('.reset-score-button').addEventListener('click',() => {
        resetMessage();
    });
    const container = document.querySelector('.js-container');

    function resetMessage(){
    if (container.innerHTML !==''){
        return;
    } else {
        container.innerHTML = `
        <div class="score">
        Are you sure you want to reset the score?
        <button class="confirmation-yes">Yes</button>
        <button class="confirmation-no">No</button>
        </div>
        `
    }
    document.querySelector('.confirmation-yes').addEventListener('click',() =>{
        resetScore();
        container.innerHTML='';

    });
    document.querySelector('.confirmation-no').addEventListener('click',() =>{
        removeMessage();
    });
};
function resetScore(){

    score.wins = 0;
    score.losses = 0;
    score.ties = 0;
    localStorage.removeItem('score');
    updateScoreElement();
};
function removeMessage(){
    container.innerHTML='';
}
  function updateScoreElement(){
    document.querySelector('.js-score')
    .innerHTML = `Wins: ${score.wins}, Losses: ${score.losses}, Ties: ${score.ties}`;
  }


  function pickComputerMove() {
    let randomNumber = Math.random();
    let computerNumber = '';

    if (randomNumber >= 0 && randomNumber <= 1 / 3) {
      computerNumber = 'rock';
    } else if (randomNumber >= 1 / 3 && randomNumber <= 2 / 3) {
      computerNumber = 'paper';
    } else if (randomNumber >= 2 / 3 && randomNumber <= 1) {
      computerNumber = 'scissors';
    }

    return computerNumber;
  }