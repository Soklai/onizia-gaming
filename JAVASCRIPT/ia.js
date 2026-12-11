export class IA{
  constructor(GameInstance){
    // Instance
    this._game = GameInstance;

    this._iaModel = 1; /* Facile */
    this._orderPrioCast = [];
  }
  
  // Turn Manager
  async turnPlayerIA() {
    if (!this._game.currentPlayer.isDie) {
      await this.allModelIA(this._iaModel);
    }
    
    this._game.endTurnPlayer();     
  }

  // All model IA
  async allModelIA(){
    switch(this._iaModel){
      case 0: /* Full move */
        await this.move(1, true);
        break;

      case 1: /* Easy */
        await this.loadOrderPrioCast();
        await this.spellPrioCast();
        await this.move(1, true);
        break;

      case 2: /* Normal */
        await this.loadOrderPrioCast();
        await this.spellPrioCast();
        await this.move(1, true);
        break;

      case 3: /* Hard */
        await this.loadOrderPrioCast();
        await this.spellPrioCast();
        await this.move(1, true);
        break;

      default:
        console.log("Default");
    }   
  }
  
  // Order prio cast
  async loadOrderPrioCast(){
    switch(this._game.currentPlayer.classe._id){
      case "guerrier":
        this._orderPrioCast = ["motivation", "appuie", "charge", "avance", "recule"];
        break;
      
      case "archer":
        this._orderPrioCast = ["grappin", "flechepropulsive", "flecherecule", "avance", "recule"];
        break;

      case "pretre":
        this._orderPrioCast = ["purification" ,"resurrection", "bouclier", "avance", "recule"];
        break;

      case "demon":
        this._orderPrioCast = ["exilprolonge", "malediction", "silence", "avance", "recule"];
        break;

      case "assassin":
        this._orderPrioCast = ["execution", "affaiblissement", "poison", "avance", "recule"];
        break;

      case "druide":
        this._orderPrioCast = ["amplification", "celerite", "armuresylvestre", "avance", "recule"];
        break;

      default:
        console.log("Default");
    }
  }

  // Target
  targetPrio(spell, currentPlayer){
    console.log(spell._name + " | " + currentPlayer.name);
    
    let target = null;
    const currentTeamIndex = currentPlayer.teamIndex;
    let ennemieTeamIndex = currentTeamIndex;
    if(ennemieTeamIndex === 0) ennemieTeamIndex = 1;
    else ennemieTeamIndex = 0;
      
    const bestFriendVictory = this._game.friendClosestToVictory();
    const bestEnnemieVictory = this._game.ennemieClosestToVictory();                       
    //console.log(bestFriendVictory?.name + " | " + bestEnnemieVictory?.name);
    
    switch(spell._type){
      case "Bonus":
        if(this._iaModel === 1){ target = currentPlayer; }
        if(this._iaModel === 2){ target = bestFriendVictory; }
        break;

      case "Malus":
        if(this._iaModel === 1){ target = bestEnnemieVictory; }
        if(this._iaModel === 2){ target = bestEnnemieVictory; }
        break;

      case "Deplacement-perso":
        if(this._iaModel === 1){ target = currentPlayer; }
        if(this._iaModel === 2){ target = currentPlayer; }
        break;

      case "Deplacement-libre":
        if(this._iaModel === 1){
          if(spell._id === "avance") target = currentPlayer;
          else if(spell._id === "recule") target = bestEnnemieVictory;
          else if(spell._id === "flechepropulsive") target = currentPlayer;
          else if(spell._id === "flecherecule") target = bestEnnemieVictory;
          else target = bestEnnemieVictory;
           
        }
        if(this._iaModel === 2){
          if(spell._id === "avance") target = currentPlayer;
          else if(spell._id === "recule") target = bestEnnemieVictory;
          else if(spell._id === "flechepropulsive") target = currentPlayer;
          else if(spell._id === "flecherecule") target = bestEnnemieVictory;
          else target = bestEnnemieVictory;    
        }
        break;

      case "Mort-bonus":
        if(this._iaModel === 1){ if(this._game.slotBase[currentTeamIndex][0] !== null){ target = this._game.slotBase[currentTeamIndex][0]; } }
        if(this._iaModel === 2){ if(this._game.slotBase[currentTeamIndex][0] !== null){ target = this._game.slotBase[currentTeamIndex][0]; } } 
        break;

      case "Mort-malus":
        if(this._iaModel === 1){ if(this._game.slotBase[ennemieTeamIndex][0] !== null){ target = this._game.slotBase[ennemieTeamIndex][0]; } }
        if(this._iaModel === 2){ if(this._game.slotBase[ennemieTeamIndex][0] !== null){ target = this._game.slotBase[ennemieTeamIndex][0]; } } 
        break;
        
      default:
        console.log("default !");
    }
                          
    return target;
  }

  // Spell
  async spellPrioCast(){ 
    let target = "";
    let indexSpell = null;

    // Parcour tout les sorts prioritaire
    for(let i = 0; i < this._orderPrioCast.length; i++){ 
      
      // Trouve l'index du sort prioritaire
      indexSpell = this.findIndexSpellHand(this._game.currentPlayer.listSpell, this._orderPrioCast[i]);
      
        // Si le sort existe
        if(indexSpell != null){

          // Applique sur la cible prioritaire
          target = this.targetPrio(this._game.currentPlayer.listSpell[indexSpell], this._game.currentPlayer);
          await this.useConditionSpell(this._game.currentPlayer, indexSpell, target); 
        }
        else{
          console.log("indexSpell = null");
        }

        // Temps d'attente entre chaque sort
        await this.wait(500);
        if(this._game.currentPlayer.listSpell.length === 0) break;
      }
  }
  
  // Move
  async move(dir, repeat) {
    if(repeat){
      this._game.currentPlayer.addNodePath(this._game.currentPlayer.pm, dir);
    }      
    else {
      this._game.currentPlayer.addNodePath(1, dir);
    }
    
    await this._game.currentPlayer.move(dir);
  }

  findIndexSpellHand(hand, id){  
    for(let i = 0; i < hand.length; i++){
      if(hand[i]._id === id){
        return i;
      }
    }
  
    return null;
  }

  async useConditionSpell(playerIa, indexSpell, target){
    const isPathPlayer = this._game.hasPlayerOnPath(playerIa, this._game.currentPlayer.listSpell[indexSpell]._force);
    const spell = this._game.currentPlayer.listSpell[indexSpell];
    
    switch(spell._id){
      case "appuie":
        // Parcour tout les pm
        for(let i = 0; i <= playerIa.pm; i++){
          
          // Parcour tout les mûrs
          for(let j = 0; j < this._game.map.allPosWall.length; j++){
            
            if(playerIa.getPosTileDirection(i) === this._game.map.allPosWall[j]){
            
              // Avance jusqu'a la position de la case bleue
              for(let y = 0; y < i; y++){ await this.move(1, false); }
            }
          }    
        }
        
        let isEchec = await this._game.currentPlayer.useSpell(indexSpell, target);
        if (!isEchec) return true;   
        else return false;
        break;

      /*case "recule":
        if(target.teamIndex != caster.teamIndex || isPathPlayer === null) await this._game.currentPlayer.useCard(indexSpell, target);
        else{ console.log("Impossible d'utiliser recule sinon je me tue !"); return false; }    
        break;

      case "avance":
        if(isPathPlayer?.teamIndex != target.teamIndex || isPathPlayer === null) await this._game.currentPlayer.useCard(indexSpell, target);
        else{ console.log("Impossible d'utiliser avance sinon il tue un allié !"); return false; } 
        break;

      case "charge":
        if(isPathPlayer?.teamIndex != playerIa.teamIndex || isPathPlayer === null) await this._game.currentPlayer.useCard(indexSpell, target);
        else{ console.log("Impossible d'utiliser charge sinon il tue un allié !"); return false; }
        break;

      case "flecherecule":
        if(isPathPlayer === null) await this._game.currentPlayer.useCard(indexSpell, target);
        else{ console.log("Impossible d'utiliser Flèche de recule sinon je me tue !"); return false; }    
        break;

      case "flechepropulsive":
        if(isPathPlayer?.teamIndex != target.teamIndex || isPathPlayer === null) await this._game.currentPlayer.useCard(indexSpell, target);
        else{ console.log("Impossible d'utiliser Flèche propulsive sinon il tue un allié !"); return false; } 
        break;*/
      
      default:
        // Other spell
        await this._game.currentPlayer.useSpell(indexSpell, target); 
    }
  }
  
  // Wait
  async wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}


