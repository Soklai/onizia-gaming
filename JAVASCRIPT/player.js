import { Classe } from './classe.js';
import { Effect } from './effect.js';

export class Player{  
  constructor(Game, UiManager, Name, Classe, TeamIndex, PlayerIndex, PosTile, PosPath, RespawnPosTile, Path, IsPlayerIa){
    // Instance 
    this._game = Game;
    this._uiManager = UiManager;
    
    //Name & Index
    this._name = Name;
    this._classe = Classe;
    this._teamIndex = TeamIndex;
    this._playerIndex = PlayerIndex;

    // PM
    this._pm = null;
    this._pmMax = null;
    this._effectPm = null;

    // Position
    this._respawnPosPath = null;
    this._respawnPosTile = RespawnPosTile;
    
    this._posPath = PosPath;
    this._posTile = PosTile;

    this._posX = null; 
    this._posY = null;

    this._posCharacter = null;
    this._path = Path;

    // List spell
    this._listSpell = [];
    
    // Element
    this._character = null;
    this._animSpell = null;
    this._contTarget = null;
    
    this._sizeCharacterHeight = null;
    this._sizeCharacterWidth = null; 

    // Is
    this._isCast = null;
    this._isWalking = null;
    this._isDie = null;
    
    this._isTurnFinish = null;
    this._isPlayerIA = IsPlayerIa;
    
    this._isCastDeplacement = null;
    this._isCastBonus = null;
    this._isCastMalus = null;
    
    this._isShieldMalus = null;
    this._isShieldBonus = null;
    this._isShieldDeplacement = null;
    
    this._isPower = null;

    // Other
    this._currentTurnRespawn = null;
    
    this._posNodePath = [];
    this._effect = [];
  }

  // Load
  async load(){
    // Charge toute les variables
    await this.loadVariable();
    
    // Charge tout les éléments
    await this.loadElement();

    // Charge tout les événements
    await this.loadEvent();
        
    // Le joueur commence en position Idle
  }
  async loadVariable(){
    // Check
    //console.log("Chargement des variables..");

    // PM
    this._pm = 4;
    this._pmMax = 4;

    this._posX = 0; 
    this._posY = 0;

    this._posCharacter = 0;

    // Hand & Deck
    this._listSpell = this._classe._listSpell;
    this._listSpell = this._listSpell.map((spell) => spell.clone());
    
    this._sizeCharacterHeight = 64;
    this._sizeCharacterWidth = 64; 

    // Is
    this._isCast = false;
    this._isWalking = false;
    this._isDie = false;
    
    this._isTurnFinish = true;
  
    this._isCastDeplacement = true;
    this._isCastBonus = true;
    this._isCastMalus = true;
    
    this._isShieldMalus = false;
    this._isShieldBonus = false;
    this._isShieldDeplacement = false;
    
    this._isPower = false;

    // Other
    this._currentTurnRespawn = 0;
    
    this._posNodePath = [];
    this._effect = [];

    // Check
    //console.log("Chargement des variables ok !");
  }
  async loadElement(){
    // Character
    this._character = document.createElement("div");
    this._character.classList.add("character", "displayNone", "is-invisible");
    this._uiManager.gameCont.appendChild(this._character);
    
    // Animation spell
    this._animSpell = document.createElement("div");
    this._animSpell.classList.add("animSpell", "displayNone");
    this._character.appendChild(this._animSpell);
    
    // Container target
    this._contTarget = document.createElement("div");
    this._contTarget.classList.add("contTarget", "displayNone");
    this._character.appendChild(this._contTarget);

    this._character.classList.add(`is-${this.classe._id}-idle`);
  }
  async loadEvent(){
    // Check
    //console.log("Chargement des événements..");
    
    // Target conteneur
    this._character.addEventListener("click", () => { this.targetCharacter(); }); 

    // Check
    //console.log("Chargement des événements ok !");
  }
  async displayNoneElem(){
    this._character.classList.add("displayNone");
    this._contTarget.classList.add("displayNone");
    this._animSpell.classList.add("displayNone");
  }
  
  // Getter Setter local

  // Name
  get name(){
    return this._name;
  }
  set name(value){
    this._name = value;
  }

  // PM
  get pm(){
    return this._pm;
  }
  set pm(value){
    this._pm = value;

    if (this._pm < 0) this._pm = 0;
    if (this._game.currentPlayer === this) this._uiManager.currentInfoPlayer(this);
    if (this._game.selectedPlayer === this) this._uiManager.targetInfoPlayer(this);
  }
  
  addPm(value){
    this._pm += value;
    if (this._game.currentPlayer === this) this._uiManager.currentInfoPlayer(this);
    if (this._game.selectedPlayer === this) this._uiManager.targetInfoPlayer(this);
  }
  removePm(value){ 
    this._pm -= value;
    
    if(this._pm < 2) this._pm = 2;
    if (this._game.currentPlayer === this) this._uiManager.currentInfoPlayer(this);
    if (this._game.selectedPlayer === this) this._uiManager.targetInfoPlayer(this);
  }

  get pmMax(){
    return this._pmMax;
  }
  set pmMax(value){
    this._pmMax = value;
  }

  get effectPm(){
    return this._effectPm;
  }
  set effectPm(value){
    this._effectPm = value;
  }

  // Is
  get isDie(){
    return this._isDie;
  }
  set isDie(value){
    this._isDie = value;
  }

  get isWalking(){
    return this._isWalking;
  }
  set isWalking(value){
    this._isWalking = value;
  }

  get isPlayerIA(){
    return this._isPlayerIA;
  }
  set isPlayerIA(value){
    this._isPlayerIA = value;
  }

  get isTurnFinish(){
    return this._isTurnFinish; 
  }
  set isTurnFinish(value){ 
    this._isTurnFinish = value;
  }

  get isCast(){
    return this._isCast;
  }
  set isCast(value){
    this._isCast = value;
  }

  get isCastBonus(){
    return this._isCastBonus;
  }
  set isCastBonus(value){
    this._isCastBonus = value;
  }

  get isCastMalus(){
    return this._isCastMalus;
  }
  set isCastMalus(value){
    this._isCastMalus = value;
  }

  get isCastDeplacement(){
    return this._isCastDeplacement;
  }
  set isCastDeplacement(value){
    this._isCastDeplacement = value;
  }

  get isShieldBonus(){
    return this._isShieldBonus;
  }
  set isShieldBonus(value){
    this._isShieldBonus = value;
  }

  get isShieldMalus(){
    return this._isShieldMalus;
  }
  set isShieldMalus(value){
    this._isShieldMalus = value;
  }

  get isShieldDeplacement(){
    return this._isShieldDeplacement;
  }
  set isShieldDeplacement(value){
    this._isShieldDeplacement = value;
  }

  get isPower(){
    return this._isPower;
  }
  set isPower(value){
    this._isPower = value;
  }

  // Pos Tile & Path
  get startPosPath(){
    return this._startPosPath;
  }
  set startPosPath(value){
    this._startPosPath = value;

    if(this._startPosPath < 0) this._startPosPath = 0;
  }
  
  get respawnPosPath(){
    return this._respawnPosPath;
  }
  set respawnPosPath(value){
    this._respawnPosPath = value;

    if(this._respawnPosPath < 0) this._respawnPosPath = 0;
  }

  get startPosTile(){
    return this._startPosTile;
  }
  set startPosTile(value){
    this._startPosTile = value;

    if(this._startPosTile < 0) this._startPosTile = 0;
  }
  
  get respawnPosTile(){
    return this._respawnPosTile;
  }
  set respawnPosTile(value){
    this._respawnPosTile = value;

    if(this._respawnPosTile < 0) this._respawnPosTile = 0;
  }

  get posPath(){
    return this._posPath;
  }
  set posPath(value){
    this._posPath = value;
    
    if(this._posPath < 0) this._posPath = 0;
  }

  get posX(){
    return this._posX;
  }
  set posX(value){
    this._posX = value;

    if(this._posX < 0) this._posX = 0;
  }

  get posY(){
    return this._posY;
  }
  set posY(value){
    this._posY = value;

    if(this._posY < 0) this._posY = 0;
  }

  get path(){
    return this._path;
  }
  set path(value){
    this._path = value;
  }

  // Pos tile
  get posTile(){
    return this._posTile;
  }
  set posTile(value){
    this._posTile = value;

    if(this._posTile < 0) this._posTile = 0;
  }

  // Hand
  get listSpell(){
    return this._listSpell;
  }
  set listSpell(value){ 
    this._listSpell = value;
  }

  // Animation
  get animSpell(){
    return this._animSpell;
  }
  set animSpell(value){
    this._animSpell = value;
  }
  
  // Character
  get character(){
    return this._character;
  }
  set character(value){
    this._character = value;
  }

  // Container target
  get contTarget(){
    return this._contTarget;
  }
  set contTarget(value){
    this._contTarget = value;
  }

  // Turn respawn
  get currentTurnRespawn(){
    return this._currentTurnRespawn;
  }
  set currentTurnRespawn(value){ 
    this._currentTurnRespawn = value;
    
    if(this._currentTurnRespawn < 0) this._currentTurnRespawn = 0;
    if (this._game.currentPlayer === this) this._uiManager.currentInfoPlayer(this);
    if (this._game.selectedPlayer === this) this._uiManager.targetInfoPlayer(this);
    this.isCurrentTurnRespawn();
  }

  // Id
  get teamIndex(){
    return this._teamIndex;
  }
  get playerIndex(){
    return this._playerIndex;
  }
  get classe(){
    return this._classe;
  }
  set classe(value){
    this._classe = value;
  }

  get effect(){
    return this._effect;
  }
  addEffect(effect){
    this._effect.push(effect);
    effect.applyEffect(this, this);
  }
  deleteEffect(index){
    this._effect[index].removeEffect(this, this);
    this._effect.splice(index, 1);
  }
  deleteAllMalus(){
    // Parcour tout les effets
    for(let i = 0; i < this._effect.length; i++){
      
      // Si l'effet est un malus
      if (this._effect[i]._type === "malus"){
        this._effect[i].removeEffect(this, this);
      }
    }
  }
  deleteAllBonus(){
    // Parcour tout les effets
    for(let i = 0; i < this._effect.length; i++){
      
      // Si l'effet est un bonus
      if (this._effect[i]._type === "bonus"){
        this._effect[i].removeEffect(this, this);
      }
    }
  }
  inverseBonusToMalus(){
    // Parcour tout les effets
    for(let i = 0; i < this._effect.length; i++){
      
      switch(this._effect[i]._name){
          
        case "+pm":
          const force = this._effect[i]._force ?? alert();
          const turn = this._effect[i]._turn ?? alert();
            
          this.deleteEffect(i);
          this.addEffect(Effect.removePm(force, turn));
          break;

        default:
          console.log("Différent du type pm");
          
      }
    }
  }
  inverseMalusToBonus(){
    // Parcour tout les effets
    for(let i = 0; i < this._effect.length; i++){
      let effect = this._effect[i]._type;
      
      switch(effect._type){

        case "removePm":
          const force = effect?._force ?? 0;
          const turn = effect?._turn ?? 0;
            
          effect.removeEffect(this, this);
          effect.push(Effect.addPm(force, turn));
          break;
          
      }
    }
  }
  calculEffect() {
    this._pm = this._pmMax + this._effectPm;
    if(this._pm < 2 ) this._pm = 2;
    
    for (let i = this._effect.length - 1; i >= 0; i--) {
      
      this._effect[i]._turn--;
    
      if (this._effect[i]._turn <= 0) {   
        this.deleteEffect(i);
      } 
      else {
        console.log(this._effect[i]._turn);
      }
    }
  }
  
  // Get position
  getPosTileDirection(direction){
    let posPathDirection = this._posPath + direction;
    let posTileDirection = this._path[posPathDirection];
    return posTileDirection;
  }
  getPosPathDirection(direction){
    return this._posPath + direction;
  }
  getPosPathToPosTile(){
    return this._path[this._posPath];
  }

  getPosTileToPosPath(posTile){
    for(let i = 0; i < this._path.length; i++){
      
      console.log("PosTile: " + posTile + "Path: " + this._path[i]);
      
      if(this._path[i] === posTile){
        console.log("Return: " + i);
        return i;
      }
    }
    
    console.log("Error path !");
    return -1;
  }
  getPosXY(posTile) {
    const tileEl = this._game.map.gridTileLevel0?.[posTile] ?? alert("error fatale getPosXY" + tileEl);
    return tileEl.getBoundingClientRect();
  }
  getPosXYDirection(dir) {
    const newTileDir = this.getPosTileDirection(dir);
    if (!newTileDir) return null;
    return newTileDir.getBoundingClientRect();
  }  

  // Gestion Die & Revive
  async revive(){
    // Variable
    const isTeamPlayer =  this._game.isTileTeamPlayer(this._respawnPosTile, this);
    
    // Si le joueur sur la case de spawn n'est pas dans la même équipe ou null
    if(!isTeamPlayer){
      
      // Rend invisible le joueur
      this._character.classList.add(`is-invisible`);
      await this.waitTransition(this._character);
      
      // Check la case d'arriver 
      const isTilePlayer = this._game.isTilePlayer(this._respawnPosTile, this);
      if (isTilePlayer != null) await isTilePlayer.die();
      
      // Met a jour la position & Téléporte le joueur
      this._posPath = this._respawnPosPath;
      this._posTile = this._respawnPosTile;    
      this.teleportPosTile(this._posTile);
  
      // Change la direction du perso et reset la posX de l'animation
      this.characterDirection(1);
      this._character.style.backgroundPositionX = `0px`;
  
      // Rend visible et active idle
      this._character.classList.remove(`is-${this.classe._id}-die`);
      this._character.classList.add(`is-${this.classe._id}-idle`);
  
      // Supprime dans la base le joueur et le rend visible
      this._game.removePlayerBase(this);   
      this._character.classList.remove(`is-invisible`); 
      await this.waitTransition(this._character);
  
      // Déclare le joueur ressucité & Réactive l'animation
      this._character.style.animation = '';
      this._isDie = false;
      this._uiManager.addTextLog(this._name + " est ressucité !");    
    }
    // Si le joueur sur la case d'arrivé est dans la même équipe
    else{
      this._game.uiManager.addTextLog(`Un allié bloque la case de résurection`);
    }
  }
  async die(){
    // On déclare le joueur mort
    this._isDie = true;
    this._game.uiManager.addTextLog(this._name + " est mort !");
       
    // Reset les class
    this._character.classList.remove(`dir-up`, `dir-right`, `dir-down`, `dir-left`, `is-${this.classe._id}-idle`, `is-${this.classe._id}-walk`);
    
    // Active l'animation de mort
    this._character.classList.add(`is-${this.classe._id}-die`);
    await this.waitAnimation(this._character);
    
    //Rend invisible
    this._character.classList.remove(`is-visible`);
    await this.waitTransition(this._character);
    
    // Ajoute le joueur dans ça base et met a jour le nombre de tour pour revivre 
    this._game.goSlotBase(this);
    this.currentTurnRespawn = 3;
    
    // Rend le joueur visible
    this._character.classList.add(`is-visible`);
    await this.waitTransition(this._character);

    // Appel a la fin du tour 
    if(this._game.currentPlayer === this) this._game.endTurnPlayer();
  }
  isCurrentTurnRespawn(){
    // Si le joueur est mort
    if(this._isDie){
      // Tour 0
      if(this._currentTurnRespawn === 0){
        this._currentTurnRespawn = 0;
        this.choiceFrame(this._character, 0);
      }
      // Tour 1
      else if(this._currentTurnRespawn === 1){
        this.choiceFrame(this._character, 2);
      } 
      // Tour 2
      else if(this._currentTurnRespawn === 2){
        this.choiceFrame(this._character, 4);
      }
      // Tour 3
      else if(this._currentTurnRespawn >= 3){
        this.choiceFrame(this._character, 6);
      }       
    }
  }
    
  async useSpell(index, target) {
    // Variable
    const spell = this._listSpell[index];
    let echecSpell = false;

    // Il peut lancer un sort ?
    if (this.canCast(target, spell)) {
      // Vérouille 
      this._isCast = true;
      
      await this.castAnimation();
      // Lance le cast et retourne si le sort a echoué
      echecSpell = await spell.cast(this, target, spell, this._game);

      // Echec du sort
      if (!echecSpell){
        this._game.currentUseSpell++;
        if (!this.isPlayerIA) this._game.updateShowHandSpell(true); 
      } 
      else{
        if (!this.isPlayerIA) this._uiManager.addTextLog(`${this.name} lance ${spell._name} mais a echoué !`);      
      }

      // Dévérouille
      this._isCast = false;
    }
    // Il n'e peut pas lancer le sort
    else {      
      // Gestion des cibles invalide ou des conditions de sort non réunie
      this.echecUseSpell(spell, target);
    }

    // Retourne le bool de l'échec
    return echecSpell;
  }
  echecUseSpell(spell, target){ 
    // IA | retourne la fonction directement pour eviter le spam dans le log fight
    if (this._game.currentPlayer.isPlayerIA) return;

    // Gestion des erreurs sur l'étât actuel du joueur 
    if (!this._isCastBonus || !this._isCastMalus || !this._isCastDeplacement){ this._uiManager.addTextLog(`[${spell._name}]: Vous êtes sous silence !`); return }
    if (this._isDie){ this._uiManager.addTextLog(`[${spell._name}]: Vous êtes mort !`); return }
    if (this._isWalking){ this._uiManager.addTextLog(`[${spell._name}]: Impossible de lancer de sort en marchant !`); return; }
    if (this._isCast){ this._uiManager.addTextLog(`[${spell._name}]: Lancer de sort déjà actif !`); return; }
    if (spell._cooldown > 0 ){ this._uiManager.addTextLog(`[${spell._name}]: Le sort est en cour de rechargement, ${spell._cooldown} tour restant !`); return; }
    if (this._game.currentUseSpell >= this._game.maxUseSpellTurn){ this._uiManager.addTextLog(`[${spell._name}]: Vous avez déjà utilisé, ${this._game.maxUseSpellTurn} sorts !`); return; }
    
  // Gestion des erreurs sur la target
    if (target === null){ this._uiManager.addTextLog(`[${spell._name}]: Aucune cible sélectionnée !`); return; }     
    if (target.isShieldBonus || target.isShieldMalus || target.isShieldDeplacement){ this._uiManager.addTextLog(`[${spell._name}]: ${target.name} est protéger par une protection !`); return; }
    if (target.isDie){ this._uiManager.addTextLog(`[${spell._name}]: Impossible ${target.name} est mort !`); return; }
    if (!target.isDie && spell._id === "resurrection"){ this._uiManager.addTextLog(`[${spell._name}]: Impossible ${target.name} est vivant !`); return; }
  }  

  // Move
  async move(direction){   
    while(this._posNodePath.length > 0){
      if(this.canMove()){     
        // Vérouille
        this._isWalking = true;

        // On check la case d'arriver et tue la cible sur la case
        const isTilePlayer = this._game.isTilePlayer(this.getPosTileDirection(direction), this);
        if(isTilePlayer){
          // On reset pour eviter de marcher surplace
          this._character.classList.remove(`is-${this._classe._id}-walk`);
          this._character.classList.add(`is-${this._classe._id}-idle`);
  
          await isTilePlayer.die();
        }
        
        // On lance l'animation de marche vers la position
        await this.moveAnimation(direction);
        
        if(!this._isDie) {
          
          // On met a jour la position
          this._posTile = this.getPosTileDirection(direction);
          this._posPath = this.getPosPathDirection(direction);          
          
          // On Retire 1 PM & 1 Node Path
          this._pm--;
          this.removeNodePath();

          // Met a jour l'information du joueur actuel & Teste la victoire
          this._uiManager.currentInfoPlayer(this); 
          this._game.victoryPlayer(this._posTile, this);
        }

        // Gestion dynamique du z-index du joueur & et dévérouille la marche
        this._character.style.zIndex = 99 + this._posTile;
        this._isWalking = false;   
      }
      else{
        break;
      }
    }

    // Remove la class de marche et ajoute celle Idle
    this._character.classList.remove(`is-${this.classe._id}-walk`);
    this._character.classList.add(`is-${this.classe._id}-idle`);
  }
  async spellMove(direction, force){
    for(let i = 0; i < force; i++){
      if(this._posPath + direction >= 0){
        
        // On check la case d'arriver
        const isTilePlayer = this._game.isTilePlayer(this.getPosTileDirection(direction), this);
        if(isTilePlayer) await isTilePlayer.die();

        // Active l'animation de marche
        await this.moveAnimation(direction);   

        // Si le joueur n'est pas mort
        if(!this._isDie) {
          
          // On met a jour la position
          this._posTile = this.getPosTileDirection(direction);
          this._posPath = this.getPosPathDirection(direction);          

          // Test la victoire
          this._game.victoryPlayer(this._posTile, this);
        }

        // Gestion dynamique du z-index du joueur
        this._character.style.zIndex = 99 + this._posTile;
      }

      // Remove la class de marche et ajoute celle de Idle
      this._character.classList.remove(`is-${this.classe._id}-walk`);
      this._character.classList.add(`is-${this.classe._id}-idle`);    
    }
  }
  
  // Animation
  async spellAnimation(spell){
    // Variable
    const targetAnim = this._animSpell;

    // Ajoute l'image du sort sur le conteneur du joueur ciblé et la fait apparaitre
    targetAnim.style.backgroundImage = spell._animation;
    targetAnim.classList.remove("displayNone");

    // Applique la class du sort
    targetAnim.classList.add(`${spell._id}`);
    await this.waitAnimation(this._animSpell);

    // Remove la class du sort et fait disparaitre l'élement
    targetAnim.classList.remove(`${spell._id}`);
    targetAnim.classList.add("displayNone");
  }
  async moveAnimation(direction) {
    // Reset les class du joueur et ajoute la marche
    this._character.classList.remove(`is-${this._classe._id}-idle`, `is-${this._classe._id}-die`, 'is-invisible');
    void this._character.offsetHeight;
    this._character.classList.add(`is-${this._classe._id}-walk`);

    // Le regard du joueur vers la direction de la prochaine case et ordone le déplacement du joueur
    this.characterDirection(direction);
    this.goPosTile(this.getPosTileDirection(direction), direction);

    // Applique un temps d'attente pour une animation de 1 pas
    await this.wait(400);
  }
  async castAnimation() {
    // Reset les class du joueur et ajoute la marche
    this._character.classList.remove(`is-${this._classe._id}-idle`, `is-${this._classe._id}-die`, 'is-invisible', `is-${this._classe._id}-spellcast`);
    this._character.classList.add(`is-${this._classe._id}-spellcast`);
    
    // Applique un temps d'attente pour une animation de 1 pas
    await this.waitAnimation(this._character);
    this._character.classList.remove(`is-${this._classe._id}-idle`, `is-${this._classe._id}-die`, 'is-invisible', `is-${this._classe._id}-spellcast`);
    this._character.classList.add(`is-${this._classe._id}-idle`);
  }
  choiceFrame(element, numeroFrame, largeurTotale = 320, nombreFrames = 5) {
    if (numeroFrame < 1) numeroFrame = 1;
    if (numeroFrame > nombreFrames) numeroFrame = nombreFrames;

    const largeurFrame = largeurTotale / nombreFrames;

    const decalageX = -(numeroFrame - 1) * largeurFrame;
    
    // Réactive l'animation et change la posX du background
    element.style.animation = "none";
    element.style.backgroundPositionX = `${decalageX}px`;
  }

  // Character direction
  characterDirection(direction){ 
    // Variable
    let dir = ``;
    const currentTile = this._posTile; 
    const nextTile = this.getPosTileDirection(direction);
    
    // Reset les class
    this._character.classList.remove(`dir-up`, `dir-right`, `dir-down`, `dir-left`, `is-${this._classe._id}-die`);
    
    // Applique la direction en fonction de la nouvelle tuile
    if (currentTile - 19 === nextTile)  dir = 'up';
    if (currentTile + 19 === nextTile)  dir = 'down';
    if (currentTile - 1 === nextTile)  dir = 'left';
    if (currentTile + 1 === nextTile)  dir = 'right';

    // Ajoute la nouvelle direction
    this._character.classList.add(`dir-${dir}`);
  }
  characterDirectionForced(dirForced){
    let dir = `${dirForced}`;
    this._character.classList.remove(`dir-up`, `dir-right`, `dir-down`, `dir-left`);
    this._character.classList.add(`dir-${dir}`);
  }
  
  async goPosTile(posTile) {
    const gridEl = this._game.map?.gridTile ?? alert("error fatal grid");
    const tileRect = this.getPosXY(posTile);
  
    if (!gridEl || !this._character || !tileRect){ alert("error fatal goPosTile: " + gridEl + " | " + this._character + " | " + tileRect); return;}
    
    const gridRect = gridEl.getBoundingClientRect();
    if (gridRect.width === 0 || tileRect.width === 0){ alert("error fatal goPosTile: 0 width"); return;}
  
    const targetX = (tileRect.left - gridRect.left) + (tileRect.width / 2) - (this._sizeCharacterWidth / 2);
    const targetY = (tileRect.top - gridRect.top) + (tileRect.height / 2) - (this._sizeCharacterHeight / 2) - 40;
  
    this._character.style.left = `${targetX}px`;
    this._character.style.top = `${targetY}px`;
  }
  goPosTileElem(posTile, element) {
    const gridEl = this._game.map?.gridTile ?? alert("error fatale: Grid Tile");
    const tileRect = this.getPosXY(posTile);
  
    if (!gridEl || !element || !tileRect){ alert("error fatal goPosTileElem: " + gridEl + " | " + this._character + " | " + tileRect); return; }
  
    const gridRect = gridEl.getBoundingClientRect();
    if (gridRect.width === 0 || tileRect.width === 0){ alert("error fatal goPosTileElement: 0 width"); return; }
  
    const targetX = (tileRect.left - gridRect.left) + (tileRect.width / 2) - (64 / 2);
    const targetY = (tileRect.top - gridRect.top) + (tileRect.height / 2) - (64 / 2);
  
    element.style.left = `${targetX}px`;
    element.style.top = `${targetY + 128}px`;
  }
  async teleportPosTile(posTile) {
    const gridEl = this._game.map.gridTile;
    const tileRect = this.getPosXY(posTile);

    if (!gridEl || !this._character || !tileRect){ alert("error fatal teleportPosTile: " + gridEl + " | " + this._character + " | " + tileRect); return; }

    const gridRect = gridEl.getBoundingClientRect();
    if (gridRect.width === 0 || tileRect.width === 0) {alert("error fatal teleportPosTile"); return;}
  
    const targetX = (tileRect.left - gridRect.left) + (tileRect.width / 2) - (this._sizeCharacterWidth / 2);
    const targetY = (tileRect.top - gridRect.top) + (tileRect.height / 2) - (this._sizeCharacterHeight / 2) - 40;
  
    this._character.style.transition = "none";
    this._character.style.left = `${targetX}px`;
    this._character.style.top = `${targetY}px`;
  
    void this._character.offsetWidth;
    this._character.style.transition = "";
  
    this._posTile = posTile;
    this._posPath = this.getPosTileToPosPath(posTile);
  }

  // Node Path
  addNodePath(count, direction){
    
    if(this._posNodePath.length < this._pm){
      
      for(let i = 0; i < count; i++){

        let newPosNode = this.getPosTileDirection(this._posNodePath.length + direction);

        // Parcour toute les positions tile du path
        for(let j = 0; j < this._path.length; j++){

          // Si la nouvelle position correspond a celle d'une du path
          if(newPosNode === this._path[j]){
            
            // Ajoute une nouvelle position de Node Path et Paint celui-ci
            this._posNodePath.push(newPosNode);
            this._uiManager.paintTileElement(this._game.map.gridPathLevel[this._posNodePath[this._posNodePath.length - 1]], "white");
          }
        }

        console.log("Impossible d'avancer plus loin");
      }
    }
  }
  removeNodePath(){

    // Enlève la couleur du Node Path et le supprime
    this._uiManager.paintTileElement(this._game.map.gridPathLevel[this._posNodePath[0]], "");
    this._posNodePath.shift();
  }

  // Can
  canCast(target, spell) {
    
    // Le lanceur ne peut pas agir
    if (this._isDie || this._isCast || this._isWalking || spell._cooldown > 0 || this._game.currentUseSpell >= this._game.maxUseSpellTurn) {
      return false;
    }
  
    // La cible est invalide
    if (!target ||
       (target.isDie && spell._id !== "resurrection" && spell._id !== "exilprolonge") ||
       (!target.isDie && (spell._id === "resurrection" || spell._id === "exilprolonge"))
       ) {
      
      return false;
    }
  
    // Gestion spécifique si la cible a une interdiction de cast spécifique
    if (!this._isCastBonus || !this._isCastMalus || !this._isCastDeplacement ) {
      
      // Si anti bonus
      if (!this._isCastBonus){
        if ( (spell._type === "Malus" && this._isCastMalus) ||
             (spell._type === "Deplacement-libre" && this._isCastDeplacement) ||
             (spell._type === "Deplacement-perso" && this._isCastDeplacement)) return true;
        else return false;
      }
      
      // Si anti malus
      else if (!this._isCastMalus){
        if ( (spell._type === "Bonus" && this._isCastBonus) ||
             (spell._type === "Deplacement-libre" && this._isCastDeplacement) ||
             (spell._type === "Deplacement-perso" && this._isCastDeplacement)) return true;
        else return false;
      }
      
      // Si anti déplacement  
      else if (!this._isCastDeplacement){
        if ( (spell._type === "Bonus" && this._isCastBonus) || (spell._type === "Malus" && this._isCastMalus) ) return true;
        else return false;
      }
    }

    // Gestion spécifique si la cible a un bouclier
    if (target.isShieldBonus || target.isShieldMalus || !target.isShieldDeplacement ) {
      if (target.isShieldBonus){
        if( (spell._type === "Malus" && !target.isShieldMalus) ||
            (spell._type === "Deplacement-libre" && !target.isShieldDeplacement) ||
            (spell._type === "Deplacement-perso" && !target.isShieldDeplacement)) return true;
        else return false;
      }
      else if (target.isShieldMalus){
        if( (spell._type === "Bonus" && !target.isShieldBonus) ||
            (spell._type === "Deplacement-libre" && !target.isShieldDeplacement) ||
            (spell._type === "Deplacement-perso" && !target.isShieldDeplacement) ) return true;
        else return false;
      }
      else if (target.isShieldDeplacement){
        if( (spell._type === "Bonus" && !target.isShieldBonus) || (spell._type === "Malus" && !target.isShieldMalus) ) return true;
        else return false;
      }
    }
      
    // Si la cible n'a pas de bouclier ou d'anti cast, comportement normal par défaut 
    return true; 
  }
  canMove(){
    if(this._pm > 0 && 
       !this._isWalking && 
       !this._isCast){
      return true;
    }
    else{
      return false;
    }
    
    return false;
  }

  // Other
  getRandomIndexDeck(){
    // Retourne un index aléatoire en fonction de la taille du deck
    return Math.floor(Math.random() * this._deck.length);
  }
  getSpellIndexByName(name){   
    for(let i = 0; i < this._listSpell.length; i++){
      if(this._listSpell[i]._name === name) { return i; }
    }
    
    return null;
  }
  targetCharacter() {
    // Si aucune cible
    if(this._game.selectedPlayer === null){
      // Fait apparaitre le conteneur Target du joueur selectionné et met a jour la variable
      this._contTarget.style.display = "block";
      this._game.selectedPlayer = this;
    }
    // Si il re-clique sur le même joueur
    else if(this._game.selectedPlayer === this){
      // Fait disparaitre le conteneur Target du joueur selectionné et met a jour la variable
      this._contTarget.style.display = "none";
      this._game.selectedPlayer = null;
    }
    // Si je clique sur un autre joueur
    else{
      // Fait diparaitre le conteneur Target de l'ancien joueur selectionné et met a jour la variable
      this._game.selectedPlayer._contTarget.style.display = "none";
      this._game.selectedPlayer = null;

      // Fait apparaitre le conteneur Target du nouveau joueur selectionné et met a jour la variable
      this._contTarget.style.display = "block";
      this._game.selectedPlayer = this;
    }

    // Met a jour l'information du joueur selectionné
    this._uiManager.targetInfoPlayer(this._game.selectedPlayer);
  } 
  async isVisible(){
    this._character.classList.remove("displayNone");
    await this.wait(100);
    this._character.classList.remove("is-invisible");
    await this.waitTransition(this._character);   
  }

  async wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
  async waitAnimation(element, fallbackMs = 1500) {
  if (!element) return Promise.resolve();

  return new Promise(resolve => {
    let settled = false;
    let timer = null;

    const done = () => {
      if (settled) return;
      settled = true;
      if (timer) clearTimeout(timer);
      element.removeEventListener("animationend", done);
      resolve();
    };

    element.addEventListener("animationend", done, { once: true });
    timer = setTimeout(done, fallbackMs);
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