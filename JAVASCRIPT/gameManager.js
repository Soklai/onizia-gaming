// Import instance
import { ChoiceClasse } from "./choiceClasse.js";
import { Map } from "./map.js";
import { UiManager } from "./uiManager.js";
import { Player } from './player.js';
import { IA } from "./ia.js";

// Import static
import { Classe } from "./classe.js";
import { Effect } from "./effect.js";
import { Spell } from "./spell.js";
import { Weather } from "./weather.js";
import { Debug } from "./debug.js";

export class GameManager{
  constructor(AllPseudo, AllChoiceClasse){
    // Instance
    this._map = null;
    this._uiManager = null;
    this._ia = null; 
    this._debug = null;
    
    this._allPseudo = AllPseudo;
    this._allChoiceClasse = AllChoiceClasse;
    
    // Position
    this._startPosPathAllPlayer = null;
    this._startPosTileAllPlayer = null;
    this._respawnPosTileAllPlayer = null;
    
    this._orderPlayer = [];
    this._endGame = null;
           
    // Turn
    this._turn = null;
    this._currentUseSpell = null;
    this._maxUseSpellTurn = null;
    
    this._player1 = null;
    this._player2 = null;
    this._player3 = null;
    this._player4 = null;
    
    this._slotBase = [ [null, null, null, null], [null, null, null, null] ];
    this._allPlayer = [];
    this._allTeam = [[], []];
    this._currentPlayer = null;
    this._selectedPlayer = null;
    
    // Button Action
    this._contAction = null;
    this._buttonMove = null;
    this._buttonPass = null;

    // Hand
    this._contHand = null;
  
    this._tileHand = [];    
    this._tileHandText = [];
    this._tileHandIcon = [];
    this._tileHandHidden = [];
  }

  // Load game
  async load() {
    
    await this.loadElement();

    await this.loadEvent();

    await this.loadVariable();

    await this.displayElem();

    await this.startGame();

  }
  async startGame(){    
    // Load map
    await this._map.load();
    await this.wait(250);
    
    // Load ui manager
    await this._uiManager.load();
    await this.wait(250);

    await this.showGame();
    await this.wait(250);
    
    // Load player
    await this.loadPlayer();
    await this.wait(250);

    this.turnManager();
  }
  
  async loadElement(){    
    // Action
    this._contAction = document.getElementById("contAction");
    this._buttonMove = document.getElementById("buttonMove");
    this._buttonPass = document.getElementById("buttonPass");
    
    // Hand
    this._contHand = document.getElementById("contHand");
    for(let i = 0; i < 5; i++) this._tileHand[i] = document.getElementById(`tileHand${i}`); 
    for(let i = 0; i < 5; i++) this._tileHandText[i] = this._tileHand[i].querySelector('.tileHandText');
    for(let i = 0; i < 5; i++) this._tileHandIcon[i] = this._tileHand[i].querySelector('.tileHandIcon');
    for(let i = 0; i < 5; i++) this._tileHandHidden[i] = this._tileHand[i].querySelector('#tileHandHidden');
    
  }
  async loadEvent(){
    // Button Action
    this._buttonMove.addEventListener("click", () => { this.clickMoveButton(); } );
    this._buttonPass.addEventListener("click", () => { this.clickPassButton(); });

    // Button base
    document.addEventListener("pointerdown", e => e.target.closest(".buttonBase")?.classList.add("pressed"));
    document.addEventListener("pointerup", e => e.target.closest(".buttonBase")?.classList.remove("pressed"));
    document.addEventListener("pointercancel", e => e.target.closest(".buttonBase")?.classList.remove("pressed"));

    // Tile hand
    for(let i = 0; i < 5; i++) this._tileHand[i].addEventListener("click", async () => { this.clickTileHand(i); });
  }
  async loadVariable(){
    // Instance
    this._map = new Map();
    this._uiManager = new UiManager();
    this._ia = new IA(this);
    
    // Start pos player
    this._startPosPathAllPlayer = [ [1, -1], [1, -1] ];/* [ 34 test die ] [ 70 test victory ] [1 = start pos & die] */
    this._startPosTileAllPlayer = [ [134, 59], [226, 298] ]; /*[ 134 | 226 tile start ] [ 179 | 181 tile victory] */
    this._respawnPosTileAllPlayer = [ [134, 134], [226, 226] ]; /*[ 134 | 226 tile start ] [ 179 | 181 tile victory] */
    
    this._endGame = false;
    
    // Turn
    this._turn = 0;
    this._currentUseSpell = 0;
    this._maxUseSpellTurn = 3;
    
    this._player1 = null;
    this._player2 = null;
    this._player3 = null;
    this._player4 = null;
    
    this._allPlayer = [];
    this._allTeam = [[], []];
    this._orderPlayer = [];
    
    this._slotBase = [ [null, null, null, null], [null, null, null, null] ];  
    this._currentPlayer = null;
    this._selectedPlayer = null;

  }
  async showGame(){
    this._uiManager.gameCont.classList.add("visible");
    this._uiManager.contUi.classList.add("visible");
  }
  
  async displayElem(){
    // Action
    this._contAction.classList.remove("displayNone");
    
    // Hand
    this._contHand.classList.remove("displayNone");
  }
  async displayNoneElem(){
    // Action
    this._contAction.classList.add("displayNone");
    
    // Hand
    this._contHand.classList.add("displayNone");  
  }

  // Player
  async loadPlayer(){
    // On instancie les joueurs
    this._player1 = new Player(this, this._uiManager, this._allPseudo[0], this._allChoiceClasse[0], 0, 0, this._startPosTileAllPlayer[0][0], this._startPosPathAllPlayer[0][0], this._respawnPosTileAllPlayer[0][0], this._map.team0Path, false);
    this._player2 = new Player(this, this._uiManager, this._allPseudo[2], this._allChoiceClasse[2], 1, 0, this._startPosTileAllPlayer[1][0], this._startPosPathAllPlayer[1][0], this._respawnPosTileAllPlayer[1][0], this._map.team1Path, true);
    this._player3 = new Player(this, this._uiManager, this._allPseudo[1], this._allChoiceClasse[1], 0, 1, this._startPosTileAllPlayer[0][1], this._startPosPathAllPlayer[0][1], this._respawnPosTileAllPlayer[0][1], this._map.team0Path, false);
    this._player4 = new Player(this, this._uiManager, this._allPseudo[3], this._allChoiceClasse[3], 1, 1, this._startPosTileAllPlayer[1][1], this._startPosPathAllPlayer[1][1], this._respawnPosTileAllPlayer[1][1], this._map.team1Path, true);      

    // Charge les joueurs 
    await this._player1.load();
    await this._player2.load();
    await this._player3.load();
    await this._player4.load();

    // Une fois charger remplie le tableau all player
    this._allPlayer.push(this._player1);
    this._allPlayer.push(this._player2);
    this._allPlayer.push(this._player3);
    this._allPlayer.push(this._player4);

    for(let index = 0; index < this._allPlayer.length; index++){
      if (this._allPlayer[index].teamIndex === 0){
        this._allTeam[0].push(this._allPlayer[index]);
      }
      else{
        this._allTeam[1].push(this._allPlayer[index]);
      }    
    }
    
    // Dispatche les joueurs entre la position start et les bases
    await this.loadPlayerStartPos(this._player1);
    await this.loadPlayerStartPos(this._player2);
    await this.loadPlayerStartBase(this._player3);
    await this.loadPlayerStartBase(this._player4);
    
    // Change l'ordre de commencement des joueurs
    for(let index = 0; index < this._allPlayer.length; index++ ){
      this._orderPlayer.push(this._allPlayer[index]);
    }

    // Rend visible les joueurs
    await this._player1.isVisible();
    await this._player2.isVisible();
    await this._player3.isVisible();
    await this._player4.isVisible();
  }
  async loadPlayerStartPos(player){
    
    // Déplace le joueur sur la position de départ & et le regard vers la prochaine case
    await player.teleportPosTile(player.posTile); 
    player.characterDirection(1);
  }
  async loadPlayerStartBase(player){
    
    // Déclare le joueur mort
    player.isDie = true;
    
    // Reset les class
    player.character.classList.remove(`dir-up`, `dir-right`, `dir-down`, `dir-left`, `is-${player.classe._id}-idle`, `is-${player.classe._id}-walk`);
    player.character.classList.add(`is-${player.classe._id}-die`);
    
    // Déplace le joueur dans un slot libre de ça base & Applique 3 tour de respawn
    const slot = await this.goSlotBase(player);
    player.currentTurnRespawn = 3 * (slot + 1);   
  }
  
  // Base
  async goSlotBase(player) {    
    const teamIndex = player?.teamIndex ?? alert("error fatal: teamIndex");
    
    for (let i = 0; i < this._slotBase[teamIndex].length; i++) {
      if (this._slotBase[teamIndex][i] === null) {
        this._slotBase[teamIndex][i] = player;
        await player.teleportPosTile(this._map.allPosBase[teamIndex][i]);
        return i;
      }
    }

  return null;
}
  removePlayerBase(player){
    // Parcour les bases
    for( let index = 0; index < 2; index++){

      // Parcour les slots
      for( let slot = 0; slot < 4; slot++){

        // Si le slot contient un joueur
        if (this._slotBase[index][slot] === player ) {

          // Vide le slot & break
          this._slotBase[index][slot] = null;
          break;
        }
      }
    }
  }

  // Getter setter local
  
  // Slot base
  get slotBase(){
    return this._slotBase;
  }
  setSlotBase(index, value){
    this._slotBase= value;
  }

  // Player
  get player1() {
    return this._player1;
  }
  get player2() {
    return this._player2;
  }
  get player3() {
    return this._player3;
  }
  get player4() {
    return this._player4;
  }
  
  get allPlayer() {
    return this._allPlayer;
  }
  set allPlayer(value) {
    this._allPlayer = value
  }

  get allTeam() {
    return this._allTeam;
  }
  set allTeam(value) {
    this._allTeam = value
  }
  
  get currentPlayer() {
    return this._currentPlayer;
  }
  set currentPlayer(value) {
    this._currentPlayer = value
  }
  
  get selectedPlayer() {
    return this._selectedPlayer;
  }
  set selectedPlayer(value) {
    this._selectedPlayer = value;
  }

  get currentUseSpell(){
    return this._currentUseSpell;
  }
  set currentUseSpell(value){
    this._currentUseSpell = value;
  }

  get maxUseSpellTurn(){
    return this._maxUseSpellTurn;
  }

  // Instance
  get map(){
    return this._map;
  }
  get uiManager(){
    return this._uiManager;
  }

  // Can
  canPass(){
    if (!this._currentPlayer.isPlayerIA &&
        !this._currentPlayer.isTurnFinish &&
        !this._currentPlayer.isWalking){
      
      return true;
    }
    else{
      return false;
    }
    
    return false;
  }
  cantPass(){
    if (this._currentPlayer.isPlayerIA) this.addTextLog("Ce n'est pas a votre tour de jouer !");
    if (this._currentPlayer.isTurnFinish) this.addTextLog("Ce n'est pas a votre tour de jouer !");
    if (this._currentPlayer.isDie) this.addTextLog("Vous êtes mort !");
    if (this._currentPlayer.isCast) this.addTextLog("Vous lancer un sort impossible de marcher !")
    if (this._currentPlayer.isWalking) this.addTextLog("Vous marcher impossible de passer votre tour !")
  }
  canMove(){
    if (!this._currentPlayer.isPlayerIA &&
        !this._currentPlayer.isTurnFinish &&
        this._currentPlayer.pm > 0 &&
        !this._currentPlayer.isDie &&
        !this._currentPlayer.isCast){
      
      return true;
    }
    else{
      return false;
    }
    
    return false;
  }
  cantMove(){
    if (this._currentPlayer.isPlayerIA) this._uiManager.addTextLog("Ce n'est pas a votre tour de jouer !");
    if (this._currentPlayer.isTurnFinish) this._uiManager.addTextLog("Ce n'est pas a votre tour de jouer !");
    if (this._currentPlayer.pm <= 0) this._uiManager.addTextLog("Vous n'avez plus de point de mouvement !");
    if (this._currentPlayer.isDie) this._uiManager.addTextLog("Vous êtes mort !");
    if (this._currentPlayer.isCast) this._uiManager.addTextLog("Vous lancer un sort impossible de marcher !")
  }

  // Action
  async clickMoveButton(){    
    if (this.canMove()){
      // Ajoute un node path
      this._currentPlayer.addNodePath(1, 1);
        
      if(!this._currentPlayer.isWalking){ await this._currentPlayer.move(1); }
    }
    else{
      this.cantMove();
    }
  }
  clickPassButton(){    
    if(this.canPass()){   
      this.endTurnPlayer();
    }
    else{
      this.cantPass();
    }
  }
  
  // Tile hand/
  async clickTileHand(index){    
    if(!this._currentPlayer.isPlayerIA &&
       !this._currentPlayer.isTurnFinish){
      
      await this._currentPlayer.useSpell(index, this._selectedPlayer);
    }
    else{
      if (this._currentPlayer.isPlayerIA) this._uiManager.addTextLog("Ce n'est pas a votre tour de jouer !");
      if (this._currentPlayer.isTurnFinish) this._uiManager.addTextLog("Ce n'est pas a votre tour de jouer !");
    }
  }
  updateShowHandSpell(state){
    if(state){
      for(let i = 0; i < this._tileHand.length; i++) this._tileHandIcon[i].style.backgroundImage = this._currentPlayer.listSpell[i]._icon;
      for(let i = 0; i < this._tileHand.length; i++) this._tileHand[i].style.display = "flex";
      this.hiddenSpell();
    }
    else{
      for(let i = 0; i < this._tileHand.length; i++) this._tileHandIcon[i].style.backgroundImage = "";
      for(let i = 0; i < this._tileHand.length; i++) this._tileHand[i].style.display = "none";
    }
  }
  hiddenSpell(){
    const hand = this._currentPlayer.listSpell;
    
    // Parcourt tout les tiles
    for (let i = 0; i < this.currentPlayer.listSpell.length; i++) {
      // Stock la liste du joueur actuel
      const card = hand[i];

      // Si le cooldown est suppérieur a zéro on cache le sort
      if(card._cooldown > 0){
        if(!this._currentPlayer.isPlayerIA) this._tileHandHidden[i].classList.add("tileHandHidden"); 
        this._tileHandText[i].textContent = card._cooldown; 
      }
      // Si le cooldown est inférieur ou égale a zéro on affiche
      else{
        if(!this._currentPlayer.isPlayerIA) this._tileHandHidden[i].classList.remove("tileHandHidden");
        this._tileHandText[i].textContent = ""; 
      }
    }
  }
  calculCooldown(){
    // Stock la liste de spell du joueur actuel
    const listSpell = this._currentPlayer.listSpell;

    // Parcour tout les sorts
    for(let i = 0; i < listSpell.length; i++){

      // Si le cooldown est suppérieur a zéro
      if(listSpell[i]._cooldown > 0){
        listSpell[i]._cooldown --; 
      }
      else{
        this.hiddenSpell();
      }
    }
    
  }

  // Turn manager
  async turnManager(){
    while(!this._endGame){
      //await this._uiManager.showAlertPhase(true, "Phase des joueurs");
      await this.loadWeather();
       
      await this._uiManager.showAlertPhase(true, "Phase des joueurs");
      await this.turnPlayer();
       
      await this._uiManager.showAlertPhase(true, "Phase de réapparition");
      await this.respawnManager();        
    }
  }
  async turnPlayer(){
    for(let index = 0; index < this._orderPlayer.length; index++ ){
      
      // On fait commencer les joueurs dans un ordre & et on autorise a jouer chacun leur tour
      this._currentPlayer = this._orderPlayer[index];
      this._currentPlayer.isTurnFinish = false; 

      // Si le joueur n'est pas mort
      if(!this._currentPlayer.isDie){
        
        // On indique au joueur quelle personnage joue actuellement
        this._currentPlayer.character.classList.add("isTurnPlay");
        this._uiManager.addTextLog(this._currentPlayer.name + " commence sont tour !");
        this._uiManager.currentInfoPlayer(this._currentPlayer);
        
        // On met a jour l'interface
        if(this._currentPlayer.isPlayerIA){
          this.updateShowHandSpell(false);
        }
        else{
          this.updateShowHandSpell(true);
        }

        // Si le joueur est une IA
        if(this._currentPlayer.isPlayerIA) { this._ia.turnPlayerIA(); }      
      }
      // Si le joueur est mort
      else{
        this.endTurnPlayer(); 
      }     
      
      await this.waitFinishTurn( () => this._currentPlayer.isTurnFinish === true);
    }
  }
  endTurnPlayer(){
    //Calcul effect
    this._currentUseSpell = 0;
    this._currentPlayer.calculEffect();
    this.calculCooldown();
    //this.hiddenSpell();
    
    // Reset les nodes path & isTurnPlayer
    this._currentPlayer._posNodePath.length = 0;
    this._currentPlayer.character.classList.remove("isTurnPlay");

    // Si le joueur selectionné est différent de null
    if(this._selectedPlayer != null){
      
      // Fait disparaitre le conteneur Target & supprime le profile
      this._selectedPlayer.contTarget.style.display = "none";
      this._uiManager._elemCharacterInfoPlayerRight.style.backgroundImage = ""; 

      // Reset le texte information player & met a jour la variable selected
      this._uiManager._elemTextInfoPlayerRight.textContent = "";
      this._selectedPlayer = null;
    }

    // Annonce la fin du tour 
    if (!this._currentPlayer.isDie) this._uiManager.addTextLog(this._currentPlayer.name + " a terminé sont tour !");
    this._currentPlayer.isTurnFinish = true;
  } 
  async respawnManager(){
    // Parcour tout les joueurs
    for(let index = 0; index < this._allPlayer.length; index++){
      
      // Si le joueur est mort
      if(this._allPlayer[index].isDie){

        // Diminue de 1 le nombre de tour restant pour respawn & réssucite le joueur si le nombre de tour restant = 0
        this._allPlayer[index].currentTurnRespawn -= 1;
        if(this._allPlayer[index].currentTurnRespawn === 0) await this._allPlayer[index].revive();
      }
    }
  }

  // Weather
  async loadWeather(){
    
    const randomWeather = this.getRandomInt(3); 
    
    switch(randomWeather){
        
      case 0: /* Sun */
        await this._uiManager.showAlertPhase(true, "Phase météo: Soleil");       
        await Weather.sun().apply(this, this._uiManager, this._effect);
        break;

      case 1: /* Blizzard */
        await this._uiManager.showAlertPhase(true, "Phase météo: Blizzard");       
        await Weather.blizzard().apply(this, this._uiManager, this._effect);
        break;

      case 2: /* Storm */
        await this._uiManager.showAlertPhase(true, "Phase météo: Tempête");       
        await Weather.wind().apply(this, this._uiManager, this._effect);  
        break;

      case 3:
        break;

      case 4:
        break;

      case 5:
        break;

      default:
        console.log("default");
    }
  }
  
  // IS
  isTilePlayer(positionTile, player){
    // Parcour tout les joueurs
    for( let index= 0; index < this._allPlayer.length; index++){  
      
      // Si la position de la tuile d'arriver = la position d'un joueur
      if(positionTile === this._allPlayer[index].posTile){
       
        // Retourne le joueur 
        return this._allPlayer[index];
      }  
    }
    
    // Sécurité retourne null
    return null;
  }
  hasPlayerOnPath(player, forceMove, direction){
    // Variable
    let posTile = player.posTile;

    // Répéte en fonction de forceMove
    for(let i = 1; i < forceMove; i++){

      if(direction === -1){ posTile = player.getPosTileDirection(-i); }
      else{ posTile = player.getPosTileDirection(i); }

      // Parcour tout les joueurs
      for(let j = 0; j < this._allPlayer.length; j++){
        
        // Si un joueur = la position de la tuile d'arriver on retourne le joueur
        if(this._allPlayer[j].posTile === posTile) return this._allPlayer[j];
        else{} /*console.log(this._allPlayer[j].name + " ne se trouve pas sur la case");*/
      }
      
      //console.log("Aucun joueur sur la case");
    }
    
    //Si aucun joueur sur le chemin
    //console.log("Aucun joueur sur le chemin");
    return null;
  }
  numberCaseToPlayer(currentPlayer, playerTarget){
    let numberCase = 0;
    let currentPosTile = 0;
    
    for(let i = 0; i < 99; i++){
      if (currentPlayer.getPosTileDirection(i) === playerTarget.posTile){ numberCase = i; break;}
    }
    
    return numberCase;
  }
  isTileTeamPlayer(positionTile, player){
    // Variable
    const playerIsTile = this.isTilePlayer(positionTile, player);

    // Si le joueur est dans la même équipe
    if(playerIsTile != null && playerIsTile.teamIndex === player.teamIndex){    
      return true;
    }
    // Si aucun joueur
    else if(playerIsTile === null ){
      return false;
    }
    // Si le joueur est dans l'équipe opposé
    else{
      return false;
    }

    // Sécurité retourne null
    return null;
  } 
  isTileWall(){
    // Parcour les positions de toute les cases murs
    for(let i = 0; i < this._map.allPosWall.length; i++){
      
      // Si le joueur actuel = la position d'une case mur retourne true
      if(this._currentPlayer.posTile === this._map.allPosWall[i]){
        return true;
      }
    }
    // Sécurité retourne false
    return false;
  }
  
  friendClosestToVictory(){
    let listFriend = this._allPlayer;
    let bestFriendPath = null;   
    let bestFriend = null;

    // Parcour tout les joueurs
    for(let i = 0; i < listFriend.length; i++){
       
      // Si le joueur est plus proche que le meilleur
      if( (bestFriendPath === null && listFriend[i]?.teamIndex === this._currentPlayer?.teamIndex) ||
          (listFriend[i]?.posPath > bestFriendPath?.posPath && listFriend[i]?.teamIndex === this._currentPlayer?.teamIndex) ){
        
        bestFriendPath = listFriend[i];
      }
    }

     // Ajoute le meilleur dans le tableau de son équipe
    if(!bestFriendPath?.isDie) bestFriend = bestFriendPath;
   
    return bestFriend;
  }
  ennemieClosestToVictory(){    
    let listEnnemie = this._allPlayer;
    let bestEnnemiePath = null;   
    let bestEnnemie = null;

    // Parcour tout les joueurs
    for(let i = 0; i < listEnnemie.length; i++){
      
      // Si le joueur est plus proche que le meilleur
      if( (bestEnnemiePath === null && listEnnemie[i].teamIndex !== this._currentPlayer.teamIndex) ||
          (listEnnemie[i].posPath > bestEnnemiePath.posPath && listEnnemie[i].teamIndex !== this._currentPlayer.teamIndex) ){
        
        bestEnnemiePath = listEnnemie[i];
      }
    }

     // Ajoute le meilleur dans le tableau de son équipe
    if(!bestEnnemiePath?.isDie) bestEnnemie = bestEnnemiePath;
   
    return bestEnnemie;
  }

  // Victory
  victoryPlayer(posTilePlayer, player){
    
    // Si la position du joueur = 180
    if(posTilePlayer === 180){

      // On stop le jeu & affiche la fenêtre de victoire
      this._endGame = true;
      this._uiManager.showVictory(true, player, this);
    } 
  }

  // Random
  getRandomIntTab(tab){
    return Math.floor(Math.random() * tab.length);
  }
  getRandomInt(maxRange){
    return Math.floor(Math.random() * maxRange);
  }
  
  // Wait
  async wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  async waitAnimation(element) {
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
  async waitFinishTurn(getterCondition, valeurAttendue = true) {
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
  async waitTransition(element) {
    return new Promise(resolve => {
      let resolved = false;

      const handler = () => {
        if (!resolved) {
          resolved = true;
          element.removeEventListener('transitionend', handler);
          resolve();
        }
      };

      element.addEventListener('transitionend', handler, { once: true });

      // SÉCURITÉ ANTI-BLOCAGE : Si au bout de 5 seconde la transition ne répond pas, on force la suite !
      setTimeout(() => {
        if (!resolved) {
          resolved = true;
          element.removeEventListener('transitionend', handler);
          resolve();
        }
      }, 5000);
    });
  }
}