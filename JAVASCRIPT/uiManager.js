import { Classe } from "./classe.js";

export class UiManager{
  constructor(){
    
    // Container
    this._gameCont = null;
    this._contUi = null;
    this._alertPhase = null;
    
    // Weather
    this._listWeather = null;
    this._elemWeather = null;

    // Info player
    this._contInfoPlayer = null;

    // Right
    this._contInfoPlayerRight = null;
    this._elemCharacterInfoPlayerRight = null;
    this._elemTextInfoPlayerRight = null;

    // Left
    this._contInfoPlayerLeft = null;
    this._elemCharacterInfoPlayerLeft = null;
    this._elemTextInfoPlayerLeft = null;

    // Log fight
    this._logFight = null;
    this._textLogFight = [];
    this._maxLineLog = 50;
    this._numberLineLog = 0;

    // Victory
    this._contVictory = null;
    this._contButtonVictory = null;
    this._textVictory = null;
    
    this._buttonRestart = null;
    this._buttonQuit = null;
  }

  //Load
  async load(){
    // Load elem
    await this.loadElement();

    // Load event
    await this.loadEvent();

    // Load loadVariable
    await this.loadVariable();

    // Display elem
    await this.displayElem();
  }
  async loadElement(){    
    // Game container
    this._gameCont = document.getElementById("gameCont");   
    this._contUi = document.getElementById("contUi");
    this._alertPhase = document.getElementById("alertPhase");
    
    // Weather
    this._elemWeather = document.getElementById("elemWeather");

    // Info player base
    this._contInfoPlayer = document.getElementById("contInfoPlayer");

    // Info player right
    this._contInfoPlayerRight = document.getElementById("contInfoPlayerRight");
    this._elemCharacterInfoPlayerRight = document.getElementById("elemCharacterInfoPlayerRight");
    this._elemTextInfoPlayerRight = document.getElementById("elemTextInfoPlayerRight");

    // Info player left
    this._contInfoPlayerLeft = document.getElementById("contInfoPlayerLeft");
    this._elemCharacterInfoPlayerLeft = document.getElementById("elemCharacterInfoPlayerLeft");
    this._elemTextInfoPlayerLeft = document.getElementById("elemTextInfoPlayerLeft");
    
    // Log fight 
    this._logFight = document.getElementById("logFight");

    // Victory
    this._contVictory = document.getElementById("contVictory");
    this._contButtonVictory = document.getElementById("contButtonVictory");
    this._textVictory = document.getElementById("textVictory");

    this._buttonRestart = document.getElementById("buttonRestart");
    this._buttonQuit = document.getElementById("buttonQuit");
  }
  async loadEvent(){
    // Button Victory
    this._buttonQuit.addEventListener("click", () => { this.clickQuitButton(); });
    this._buttonRestart.addEventListener("click", () => { this.clickRestartButton(); });
  }
  async loadVariable(){    
    // Slots card
    this._slots = [];
    
    // Weather
    this._listWeather = ["weather-snow", "weather-rain", "weather-wind"/*, "fog", "rain", "solar storm"*/];     
  }
  async displayElem(){
    // Container
    this._gameCont.style.display = "flex";
    this._contUi.style.display = "flex";
    
    // Info player
    this._contInfoPlayer.style.display = "flex";

    // Right
    this._contInfoPlayerRight.style.display = "flex";
    this._elemCharacterInfoPlayerRight.style.display = "block";
    this._elemTextInfoPlayerRight.style.display = "block";

    // Left
    this._contInfoPlayerLeft.style.display = "flex";
    this._elemCharacterInfoPlayerLeft.style.display = "block";
    this._elemTextInfoPlayerLeft.style.display = "block";

    // Log fight
    this._logFight.style.display = "block";
  }

  // Getter Setter

  // Game container
  get gameCont(){
    return this._gameCont;
  }
  set gameCont(value){
    this._gameCont = value;
  }

  get contUi(){
    return this._contUi;
  }
  set contUi(value){
    this._contUi = value;
  }
  
  // Log Fight
  get textLogFight() {
    return this._textLogFight;
  }
  set textLogFight(value) {
    this._textLogFight = value;
  }
  
  get maxLineLog() {
    return this._maxLineLog;
  }
  set maxLineLog(value) {
    this._maxLineLog = value;
  }

  // Other
  get elemWeather() {
    return this._elemWeather;
  }

  set elemWeather(value){
    this._elemWeather = value;
  }

  // Phase turn 
  async showAlertPhase(state, text){
    if(state){
      this._alertPhase.textContent = text;
      this._alertPhase.classList.remove("displayNone");
      void this._alertPhase.offsetWidth;
      
      this._alertPhase.classList.add("visible");
      await this.waitTransition(this._alertPhase);

      //await this.wait(1000);
      await this.showAlertPhase(false);
    }
    else{
      this._alertPhase.classList.remove("visible");
      await this.waitTransition(this._alertPhase);
  
      this._alertPhase.classList.add("displayNone");
      this._alertPhase.textContent = "";
    }
  }
  textAlertPhase(value){
    this._alertPhase.textContent = value;
  }

  // Victory
  showVictory(value, player, game){
    if(value){
      // Affiche le conteneur et déclare le joueur gagnant
      this._contVictory.classList.remove("displayNone");
      
      if(player.isPlayerIA) isTeamIa = this._textVictory.textContent = "Les gagnants sont l'équipe IA de " + game.allTeam[player.teamIndex][0].name + " & " + game.allTeam[player.teamIndex][1].name;
      else isTeamIa = this._textVictory.textContent = "Les gagnants sont l'équipe de " + game.allTeam[player.teamIndex][0].name + " & " + game.allTeam[player.teamIndex][1].name; 
    }
    else{
      this._contVictory.classList.add("displayNone");
      this._textVictory.textContent = "";
    }  
  }
  textVictory(value){
    this._textVictory.textContent = value;
  }
  clickRestartButton(){
    window.location.reload();
  }
  clickQuitButton(){
    window.location.replace("index.html");
  }
  
  // Log fight
  addTextLogFight(text, caster, target) {
    // Si le nombre de ligne dépasse le maximum autorisé
    if (this._textLogFight.length >= this._maxLineLog) { this._textLogFight.shift(); }

    // Ajoute le texte & retour a la ligne & gestion du scroll
    this._textLogFight.push( caster + ":" + text + target);
    this._logFight.textContent = this._textLogFight.join("\n");
    this._logFight.scrollTop = this._logFight.scrollHeight;
  }
  addTextLog(text) {
    // Si le nombre de ligne dépasse le maximum autorisé
    if (this._textLogFight.length >= this._maxLineLog) { this._textLogFight.shift(); }

    // Ajoute le texte & retour a la ligne & gestion du scroll
    this._textLogFight.push(text);
    this._logFight.textContent = this._textLogFight.join("\n");
    this._logFight.scrollTop = this._logFight.scrollHeight;
  }
  removeLineTextLogFight(index){
    this._textLogFight.splice(index, 1);
  }

  // Info player
  profileSelectedPlayer(selectedPlayer){
    const classe = selectedPlayer.classe._id;
    this._elemCharacterInfoPlayerRight.style.backgroundImage = `url('IMAGE/CHARACTER/${classe}/profile.png')`;
  }
  currentInfoPlayer(currentPlayer){
    const classeId = currentPlayer.classe._id;    
    this._elemCharacterInfoPlayerLeft.style.backgroundImage = `url('IMAGE/CHARACTER/${classeId}/profile.png')`; 
    this._elemTextInfoPlayerLeft.textContent = currentPlayer ? `${currentPlayer.name}: ${currentPlayer.pm} pm` : "";    
  }
  targetInfoPlayer(selectedPlayer){
    // Si aucun joueur selectioné
    if(selectedPlayer === null){
      
      // Reset Texte & Profile
      this._elemTextInfoPlayerRight.textContent = selectedPlayer ? `${selectedPlayer.name}: ${selectedPlayer.pm} pm` : "";
      this._elemCharacterInfoPlayerRight.style.backgroundImage = ""; 
    }
    // Si le joueur selectionné est mort
    else if(selectedPlayer.isDie){
      
      // Ajoute le profile du joueur selectionné & pseudo & pm
      this.profileSelectedPlayer(selectedPlayer);
      this._elemTextInfoPlayerRight.textContent = selectedPlayer ? `${selectedPlayer.name}: ${selectedPlayer.currentTurnRespawn} tour` : "";
    }
    // Si un joueur est déjà selectionné
    else{

      // Ajoute le profile du joueur selectionné & pseudo & pm
      this.profileSelectedPlayer(selectedPlayer); 
      this._elemTextInfoPlayerRight.textContent = selectedPlayer ? `${selectedPlayer.name}: ${selectedPlayer.pm} pm` : "";
    }
  }

  paintTileElement(element, color){
    element.style.backgroundColor = color;
  }

  textEffectInfoPlayer(target) {
    return target.effect.map(effect => `[${effect._name}`).join("");
  }

  // Wait
  async wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  waitAnimation(element) {
    return new Promise(resolve => {
      element.addEventListener('animationend', resolve, { once: true });
    });

    // SÉCURITÉ ANTI-BLOCAGE : Si au bout de 5 seconde la transition ne répond pas, on force la suite !
      setTimeout(() => {
        if (!resolved) {
          resolved = true;
          element.removeEventListener('transitionend', handler);
          resolve();
        }
      }, 5000);
  }
  waitFinishTurn(getterCondition, valeurAttendue = true) {
    return new Promise((resolve) => {
      // Si la condition est déjà remplie tout de suite
      if (getterCondition() === valeurAttendue) {
        return resolve();
      }

      // Sinon, on vérifie régulièrement (intervalle léger de 50ms)
      const interval = setInterval(() => {
        if (getterCondition() === valeurAttendue) {
          clearInterval(interval);
          resolve();
        }
      }, 50);
    });
  }
  async waitTransition(element, fallbackMs = 1500) {
  if (!element) return Promise.resolve();

  const style = getComputedStyle(element);
  const duration = parseFloat(style.transitionDuration) || 0;
  const delay = parseFloat(style.transitionDelay) || 0;

  if (duration + delay <= 0) {
    return Promise.resolve();
  }

  return new Promise(resolve => {
    let settled = false;
    let timer = null;

    const done = () => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      element.removeEventListener("transitionend", done);
      resolve();
    };

    element.addEventListener("transitionend", done, { once: true });
    timer = setTimeout(done, (duration + delay) * 1000 + fallbackMs);
  });
}

}