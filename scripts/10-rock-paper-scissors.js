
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