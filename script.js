


window.addEventListener('DOMContentLoaded', () => {
  // Elements
  const modeSelect = document.getElementById('modeSelect');
  const modeSingle = document.getElementById('modeSingle');
  const modeTwo = document.getElementById('modeTwo');
  const gameArea = document.getElementById('gameArea');
  const startBtn = document.getElementById('startBtn');
  const restartBtn = document.getElementById('restartBtn');
  const backBtn = document.getElementById('backBtn');
  const playerLabel = document.getElementById('player');
  const levelLabel = document.getElementById('level');
  const scoreLabel = document.getElementById('score');
  const highLabel = document.getElementById('high');
  const message = document.getElementById('message');
  const winnerBox = document.getElementById('winnerBox');
  const sound = document.getElementById('sound');
  const tiles = Array.from(document.querySelectorAll('.btn'));

  // Game state
  let gameMode = 1; // 1 = single, 2 = two player
  let sequence = [];
  let userSequence = [];
  let level = 1;
  let currentPlayer = 1; // 1 or 2
  let scores = {1:0, 2:0};
  let highScore = Number(localStorage.getItem('highScore') || 0);
  const playSpeed = 600; // ms between flashes

  highLabel.innerText = 'High Score: ' + highScore;

  // Helpers
  function showMessage(txt){ message.innerText = txt }
  function setPlayerLabel(){
    if(gameMode === 1) playerLabel.innerText = 'Solo Player';
    else playerLabel.innerText = 'Player ' + currentPlayer + ' Turn';
  }

  function showGameArea(){ modeSelect.classList.add('hidden'); gameArea.classList.remove('hidden'); }
  function showModeSelect(){ modeSelect.classList.remove('hidden'); gameArea.classList.add('hidden'); }

  // Mode buttons
  modeSingle.addEventListener('click', ()=>{ gameMode = 1; startNewMatch(); showGameArea(); });
  modeTwo.addEventListener('click', ()=>{ gameMode = 2; startNewMatch(); showGameArea(); });

  backBtn.addEventListener('click', ()=>{ showModeSelect(); });

  // Start / Restart
  startBtn.addEventListener('click', ()=>{ startRound(); });
  restartBtn.addEventListener('click', ()=>{ startNewMatch(); });

  // Tile clicks
  tiles.forEach(tile => tile.addEventListener('click', (e)=>{
    if(tilesDisabled) return; // ignore while sequence is playing
    const id = Number(tile.dataset.id);
    userSequence.push(id);
    flashTile(id);
    checkUserInput(userSequence.length - 1);
  }));

  // Visual flash
  function flashTile(id){
    const el = tiles.find(t => Number(t.dataset.id) === id);
    if(!el) return;
    el.classList.add('flash');
    try{ sound.currentTime = 0; sound.play().catch(()=>{}); }catch(e){}
    setTimeout(()=> el.classList.remove('flash'), 300);
  }

  // Play sequence
  let tilesDisabled = false;
  function playSequence(){
    tilesDisabled = true;
    let i = 0;
    showMessage('Watch the pattern...');
    const iv = setInterval(()=>{
      flashTile(sequence[i]);
      i++;
      if(i >= sequence.length){ clearInterval(iv); tilesDisabled = false; showMessage('Your turn'); }
    }, playSpeed);
  }

  // Game flow
  function startNewMatch(){
    sequence = [];
    userSequence = [];
    level = 1;
    currentPlayer = 1;
    scores = {1:0,2:0};
    levelLabel.innerText = 'Level: ' + level;
    scoreLabel.innerText = `P1: ${scores[1]} | P2: ${scores[2]}`;
    winnerBox.innerText = '';
    setPlayerLabel();
    showMessage('Press Start to begin');
  }

  function startRound(){
    userSequence = [];
    // push new random step only for the player who should gain it
    sequence.push(Math.floor(Math.random()*4));
    playSequence();
  }

  function checkUserInput(idx){
    if(userSequence[idx] !== sequence[idx]){
      // wrong input
      handleWrong();
      return;
    }

    // correct so far
    if(userSequence.length === sequence.length){
      // completed the sequence
      if(gameMode === 1){
        // single player: level up and keep going
        scores[1] = level * 10;
        level++;
        levelLabel.innerText = 'Level: ' + level;
        scoreLabel.innerText = `P1: ${scores[1]} | P2: ${scores[2]}`;
        updateHigh(scores[1]);
        showMessage('Nice! Level up.');
        setTimeout(()=> startRound(), 700);
      } else {
        // 2 player: award points to current player and switch
        scores[currentPlayer] += level * 10;
        scoreLabel.innerText = `P1: ${scores[1]} | P2: ${scores[2]}`;
        updateHigh(Math.max(scores[1], scores[2]));
        // if player 2 just finished, that means a full round completed -> level++
        if(currentPlayer === 2){ level++; levelLabel.innerText = 'Level: ' + level; }
        // switch player
        currentPlayer = currentPlayer === 1 ? 2 : 1;
        setPlayerLabel();
        showMessage('Turn switched. Press Start for next turn.');
      }
    }
  }

  function handleWrong(){
    showMessage('Wrong input!');
    if(gameMode === 1){
      // single player: game over
      winnerBox.innerText = `❌ Game Over — You reached Level ${level} | Score: ${scores[1]}`;
      updateHigh(scores[1]);
    } else {
      // 2 player: decide winner by scores
      let winnerText;
      if(scores[1] > scores[2]) winnerText = `🏆 Player 1 wins! P1: ${scores[1]} P2: ${scores[2]}`;
      else if(scores[2] > scores[1]) winnerText = `🏆 Player 2 wins! P1: ${scores[1]} P2: ${scores[2]}`;
      else winnerText = `🤝 Draw! P1: ${scores[1]} P2: ${scores[2]}`;
      winnerBox.innerText = winnerText;
      updateHigh(Math.max(scores[1], scores[2]));
    }
    // disable further clicks until restart
    tilesDisabled = true;
    showMessage('Game ended — press Restart or Change Mode');
  }

  function updateHigh(val){
    if(val > highScore){
      highScore = val;
      localStorage.setItem('highScore', highScore);
      highLabel.innerText = 'High Score: ' + highScore;
    }
  }

  // Initialize UI
  startNewMatch();
  window.addEventListener('DOMContentLoaded', () => {
const bgMusic = document.getElementById('bgMusic');
const muteMusic = document.getElementById('muteMusic');


muteMusic.addEventListener('click', ()=>{
bgMusic.muted = !bgMusic.muted;
muteMusic.innerText = bgMusic.muted ? 'Unmute' : 'Mute';
});


// Existing game code below remains...


// Mode and Game logic as implemented previously
});
});
