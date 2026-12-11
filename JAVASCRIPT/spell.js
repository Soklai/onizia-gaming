import { Effect } from './effect.js';

export class Spell {
  constructor(Name, Id, Detail, Type, Icon, Animation, Force, TurnEffect, Effect, Direction, TurnRecharge, Cooldown, Attack){
    this._name = Name;
    this._id = Id;
    this._detail = Detail;
    this._type = Type;
    this._icon = Icon;
    this._animation = Animation;
    this._force = Force;
    this._turnEffect = TurnEffect;
    this._effect = Effect;
    this._direction = Direction;
    this._turnRecharge = TurnRecharge;
    this._cooldown = Cooldown;
    this._attack = Attack;
  }

  cast(caster, target, spell, game){
    return this._attack(caster, target, spell, game);
  }

  clone() {
    return new Spell(
      this._name,
      this._id,
      this._detail,
      this._type,
      this._icon,
      this._animation,
      this._force,
      this._turnEffect,
      this._effect,
      this._direction,
      this._turnRecharge,
      0,
      this._attack
    );
  }

  // --- Spell BDD ---

  // Base
  static recule(force = 2){
    const name = "Recule";
    const id = "recule";
    const detail = "La cible recule de 2 cases.";
    const type = "Deplacement-libre";
    const icon = "url('IMAGE/SPELL/ICON/recule.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/haste.png')";
    const turnEffect = 0;
    const effect = null;
    const direction = -1;
    const turnRecharge = 1;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) => {
        // Variable local
        let forceFinale = force;

        // Amplification
        if(caster.isPower) forceFinale *= 2;

        // Add text log fight
        if (target === caster) game.uiManager.addTextLog(`${caster.name} lance ${spell._name} qui recule lui même, de ${forceFinale} cases`); 
        else game.uiManager.addTextLog(`${caster.name} lance ${spell._name} qui recule ${target.name} de ${forceFinale} cases`); 

        // Spell Animation | spell move
        target.spellAnimation(spell);    
        await target.spellMove(spell._direction, forceFinale);
        
        // Reset power | return state echec
        spell._cooldown = turnRecharge;
        caster.isPower = false;
        return false;
      }
    );
  }      
  static avance(force = 2){
    const name = "Avance";
    const id = "avance";
    const detail = "La cible avance de 2 cases.";
    const type = "Deplacement-libre";
    const icon = "url('IMAGE/SPELL/ICON/avance.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/haste.png')";
    const turnEffect = 0;
    const effect = null;
    const direction = 1;
    const turnRecharge = 1;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) => {
        // Variable local
        let forceFinale = force;

        // Amplification
        if(caster.isPower) forceFinale *= 2;

        // Add text log fight
        if (target === caster) game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur lui même, qui avance de ${forceFinale} cases`); 
        else game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur ${target.name} qui avance de ${forceFinale} cases`); 

        // Spell animation | spell move
        target.spellAnimation(spell);
        await target.spellMove(spell._direction, forceFinale);

        // Reset power | return state echec
        spell._cooldown = turnRecharge;
        caster.isPower = false;
        return false;
      } 
    );   
  }
  static ralentissement(force = 1, turnEffect = 1) {
    const name = "Ralentissement";
    const id = "ralentissement";
    const detail = "La cible perd 2 points de mouvements.";
    const type = "Malus";
    const icon = "url('IMAGE/SPELL/ICON/ralentissement.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/slow.png')";
    const effect = Effect.removePm(force, turnEffect);
    const direction = 0;
    const turnRecharge = 1;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      effect,
      force,
      turnEffect,
      Effect.removePm(force, turnEffect),
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) => {
        // Variable local
        let forceFinale = force;

        // Amplification
        if(caster.isPower) forceFinale *= 2;

        // Add text log fight
        if (target === caster) game.uiManager.addTextLog(`${caster.name} lance ${spell._name} -${forceFinale} pm sur lui même`); 
        else game.uiManager.addTextLog(`${caster.name} lance ${spell._name} -${forceFinale} pm sur ${target.name}`); 
        
        // Add effect | spell animation
        target.addEffect(Effect.removePm(forceFinale, turnEffect));
        await target.spellAnimation(spell);

        // Reset power | return state echec
        spell._cooldown = turnRecharge;
        caster.isPower = false;
        return false;
      }
    );
  }

  // Guerrier
  static charge(force = 3){
    const name = "Charge";
    const id = "charge";
    const detail = "Vous avancez de 3 cases.";
    const type = "Deplacement-perso";
    const icon = "url('IMAGE/SPELL/ICON/charge.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/rage.png')";
    const turnEffect = 0;
    const effect = null;
    const direction = 1;
    const turnRecharge = 1;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) => {
        // Variable local
        let forceFinale = force;

        // Amplification
        if(caster.isPower) forceFinale *= 2;

        // Add text log fight | spell animation | spell move
        game.uiManager.addTextLog(`${caster.name} lance ${name} qui vous avance de ${forceFinale} cases`);     
        caster.spellAnimation(spell);
        await caster.spellMove(direction, forceFinale);

        //Cooldown | reset power | return state echec
        spell._cooldown = turnRecharge;
        caster.isPower = false;
        return false;
      } 
    );   
  }
  static appuie(force = 5){
    const name = "Appuie";
    const id = "appuie";
    const detail = "Avance de 5 cases, s'active uniquement sur une case bleue.";
    const type = "Deplacement-perso";
    const icon = "url('IMAGE/SPELL/ICON/appuie.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/haste.png')";
    const turnEffect = 0;
    const effect = null;
    const direction = 1;
    const turnRecharge = 1;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) => {
        
        // Variable local
        let forceFinale = force;

        // Amplification
        if(caster.isPower) forceFinale *= 2;

        // Parcour tout les mûrs
        for(let i = 0; i < caster._game.map.allPosWall.length; i++){

          // Si le lanceur se trouve sur une case mûr
          if(caster.posTile === game.map.allPosWall[i]){
            
            // Ajoute le texte dans log fight & animation & move
            game.uiManager.addTextLog(`${caster.name} lance ${spell._name} qui permet d'avancer de ${forceFinale} cases`); 
            caster.spellAnimation(spell);
            await caster.spellMove(direction, forceFinale);

            //Cooldown | reset power | return state echec
            spell._cooldown = turnRecharge;
            caster.isPower = false;
            return false;
          }
        }
        
        return true;
      }
    );     
  }
  static motivation(force = 2, turnEffect = 1){
    const name = "Motivation";
    const id = "motivation";
    const detail = "Ajoute 2 point de mouvement a tout les alliés, pendant 1 tour.";
    const type = "Bonus";
    const icon = "url('IMAGE/SPELL/ICON/motivation.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/haste.png')";
    const effect = Effect.addPm(force, turnEffect);
    const direction = 1;
    const turnRecharge = 2;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) => {
        /// Variable local
        let forceFinale = force;

        // Amplification
        if(caster.isPower) forceFinale *= 2;

        // Add text log fight
        game.uiManager.addTextLog(`${caster.name} lance ${spell._name} +${forceFinale} pm sur tout vos joueurs pendant ${turnEffect} tour.`); 

        // Parcour tout les joueur de l'équipe
        for(let i = 0; i < game.allTeam[caster.teamIndex].length; i++){
          
          // Add effect all player team caster
          if(!game.allTeam[caster.teamIndex][i].isDie) game.allTeam[caster.teamIndex][i].addEffect(Effect.addPm(forceFinale, turnEffect));
        }
        
        // Spell animation 
        await target.spellAnimation(spell);
        
        //Cooldown | reset power | return state echec
        spell._cooldown = turnRecharge;
        caster.isPower = false;
        return false;
      }
    );
  }

  // Archer
  static flecheRecule(force = 3){
    const name = "Flèche de recule";
    const id = "flecherecule";
    const detail = "Recule la cible de 3 cases";
    const type = "Deplacement-libre";
    const icon = "url('IMAGE/SPELL/ICON/flecherecule.png')";
    const animation = "url('IMAGE/SPELL/EFFECT/haste.png')";
    const turnEffect = 0;
    const effect = null;
    const direction = -1;
    const turnRecharge = 1;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) => {
        // Variable local
        let forceFinale = force;

        // Amplification
        if(caster.isPower) forceFinale *= 2;

        // Add text log fight
        if (target === caster) game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur lui même, qui recule de ${forceFinale} cases`); 
        else game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur ${target.name} qui recule de ${forceFinale} cases`); 

        // Spell animation | spell move
        target.spellAnimation(spell);
        await target.spellMove(spell._direction, forceFinale);

        //Cooldown | reset power | return state echec
        spell._cooldown = turnRecharge;
        caster.isPower = false;
        return false;
      } 
    );   
  }
  static grappin(force = 5){
    const name = "Grappin";
    const id = "grappin";
    const detail = "Avance de 5 cases en direction de la case bleue la plus proche.";
    const type = "Deplacement-perso";
    const icon = "url('IMAGE/SPELL/ICON/grappin.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/haste.png')";
    const turnEffect = 0;
    const effect = null;
    const direction = 1;
    const turnRecharge = 2;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) => {
        // Variable local
        let forceFinale = force;

        // Amplification
        if(caster.isPower) forceFinale *= 2;

        // Add text log fight & spell animation
        game.uiManager.addTextLog(`${caster.name} lance ${spell._name} qui permet d'avancer de ${forceFinale} cases en direction de la prochaine case bleue.`); 
        caster.spellAnimation(spell);

        // Parcour toute la force
        for(let i = 0; i < forceFinale; i++){
          await caster.spellMove(spell._direction, 1);

          // Parcour tout les murs
          for (let j = 0; j < game.map.allPosWall.length; j++){
            
            // Si il arrive sur une case bleue avant d'avoir conssommé toute la force
            if(caster.posTile === game.map.allPosWall[j]){    
              //Cooldown | reset power | return state echec
              spell._cooldown = turnRecharge;
              caster.isPower = false;
              return false;
            }
          }
        }
        
        //Cooldown | reset power | return state echec
        spell._cooldown = turnRecharge;
        caster.isPower = false;
        return false;
      }
    );     
  }
  static flechePropulsive(force = 3){
    const name = "Flèche propulsive";
    const id = "flechepropulsive";
    const detail = "Avance la cible de 3 cases";
    const type = "Deplacement-libre";
    const icon = "url('IMAGE/SPELL/ICON/flechepropulsive.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/haste.png')";
    const turnEffect = 0;
    const effect = null;
    const direction = 1;
    const turnRecharge = 1;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) => {
        // Variable local
        let forceFinale = force;

        // Amplification
        if(caster.isPower) forceFinale *= 2;

        // Add text log fight
        if (target === caster) game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur lui même, qui avance de ${forceFinale} cases`); 
        else game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur ${target.name} qui avance de ${forceFinale} cases`); 

        // Spell animation | spell move
        target.spellAnimation(spell);
        await target.spellMove(spell._direction, forceFinale);

        //Cooldown | reset power | return state echec
        spell._cooldown = turnRecharge;
        caster.isPower = false;
        return false;
      } 
    );   
  }
  
  // Prêtre
  static bouclier(turnEffect = 1){
    const name = "Bouclier";
    const id = "bouclier";
    const detail = "La cible est immunisé contre les sorts de type malus, pendant 1 tour.";
    const type = "Bonus";
    const icon = "url('IMAGE/SPELL/ICON/bouclier.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/shield.png')";
    const force = 0;  
    const effect = Effect.addShieldMalus(turnEffect);
    const direction = 0;
    const turnRecharge = 2;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) =>{  
        // Variable local
        let turnFinale = turnEffect;
 
        // Si sur lui même 2 tours a cause du endTurn
        if(target === caster){
          if (caster.isPower) turnFinale = 3;
          else turnFinale = 2;
          game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur lui même, pendant ${turnFinale} tour`);
        } 
        // Si une autre cible
        else{
          if (caster.isPower > 1) turnFinale = 2;
          else turnFinale = 1;
          game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur ${target.name} pendant ${turnFinale} tour`);   
        }    
        
        // Add effect | spell animation
        target.addEffect(Effect.addShieldMalus(turnFinale));       
        await target.spellAnimation(spell);       

        //Cooldown | reset power | return state echec
        spell._cooldown = turnRecharge;
        caster.isPower = false;
        return false;
      }
    );
  }
  static purification(){
    const name = "Purification";
    const id = "purification";
    const detail = "Supprime tout les malus sur la cible.";
    const type = "Bonus";
    const icon = "url('IMAGE/SPELL/ICON/purification.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/heal.png')";
    const force = 0;
    const turnEffect = 0;
    const effect = null;
    const direction = 0;
    const turnRecharge = 2;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) =>{
        
        // Add text log fight
        if (target === caster) game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur lui même.`); 
        else game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur ${target.name}`); 

        // Reset malus | spell animation | return state echec
        target.deleteAllMalus();
        await target.spellAnimation(spell);
        
        //Cooldown | reset power | return state echec
        spell._cooldown = turnRecharge;
        caster.isPower = false;
        return false;
      }
    );
  }
  static resurrection(){
    const name = "Résurrection";
    const id = "resurrection";
    const detail = "La cible morte revient a la vie.";
    const type = "Mort-bonus";
    const icon = "url('IMAGE/SPELL/ICON/resurrection.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/heal.png')";
    const force = 0;
    const turnEffect = 0;
    const effect = null;
    const direction = 0;
    const turnRecharge = 5;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) =>{      
        
        // Add text log fight
        game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur ${target.name} qui revient a la vie.`); 
        
        // Revive target | spell animation | return state echec
        target.revive();
        await target.spellAnimation(spell);
        
        //Cooldown | reset power | return state echec
        spell._cooldown = turnRecharge;
        caster.isPower = false;
        return false;
      }
    );
  }

  // Démon
  static exilProlonge(force = 1){
    const name = "Exil prolongé";
    const id = "exilprolonge";
    const detail = "Ajoute a la cible morte +1 tour de réapparition.";
    const type = "Mort-malus";
    const icon = "url('IMAGE/SPELL/ICON/exilprolonge.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/bleed.png')";
    const turnEffect = 0;
    const effect = null;
    const direction = 0;
    const turnRecharge = 2;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) =>{
        // Variable local
        let forceFinale = force;
        
        // Amplification
        if(caster.isPower) forceFinale *= 2;
       
        // Add text log fight
        game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur ${target.name} qui subit +${forceFinale} tour de réapparition.`); 
        
        // Add effect | spell animation
        target.currentTurnRespawn += forceFinale;
        await target.spellAnimation(spell);

        //Cooldown | reset power | return state echec
        spell._cooldown = turnRecharge;
        caster.isPower = false;
        return false;
      }
    );
  }
  static malediction(){
    const name = "Malédiction";
    const id = "malediction";
    const detail = "Les bonus de la cible devienne des malus.";
    const type = "Malus";
    const icon = "url('IMAGE/SPELL/ICON/malediction.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/silence.png')";
    const force = 0;
    const turnEffect = 0;
    const effect = null;
    const direction = 0;
    const turnRecharge = 2;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) => {
        
        // Add text log fight
        if (target === caster) game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur lui même, tout les bonus devienne des malus.`); 
        else game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur ${target.name}, tout les bonus devienne des malus.`); 
        
        // Inverse effect | spell animation | return state echec
        target.inverseBonusToMalus();
        await target.spellAnimation(spell);
        
        //Cooldown | reset power | return state echec
        spell._cooldown = turnRecharge;
        caster.isPower = false;
        return false;
      }
    );
  }
  static silence(turnEffect = 1){
    const name = "Silence";
    const id = "silence";
    const detail = "La cible n'e peut pas utiliser de sort de Malus et Bonus pendant 1 tour.";
    const type = "Malus";
    const icon = "url('IMAGE/SPELL/ICON/silence.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/silence.png')";
    const force = 0;
    const effect = [Effect.addCantCastMalus(turnEffect), Effect.addCantCastBonus(turnEffect)];
    const direction = 0;
    const turnRecharge = 2;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) => {
        // Variable local
        let turnFinale = turnEffect;

        // Amplification
        if(caster.isPower) turnFinale *= 2;
  
        // Add text log fight
        if (target === caster) game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur lui même, il n'e peut plus utiliser de sort de type Malus ou Bonus pendant ${turnFinale} tour`); 
        else game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur ${target.name} il n'e peut plus utiliser de sort pendant ${turnFinale} tour`); 

        // Add effect | spell animation
        target.addEffect(Effect.addCantCastMalus(turnFinale));                
        target.addEffect(Effect.addCantCastBonus(turnFinale));                     
        await target.spellAnimation(spell);       

        //Cooldown | reset power | return state echec
        spell._cooldown = turnRecharge;
        caster.isPower = false;
        return false;
      }
    );
  }

  // Assassin
  static affaiblissement(turnEffect = 1){
    const name = "Affaiblissement";
    const id = "affaiblissement";
    const detail = "La cible n'e peut pas utiliser de sort de type déplacement sur lui même pendant 2 tours.";
    const type = "Malus";
    const icon = "url('IMAGE/SPELL/ICON/affaiblissement.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/poison.png')";
    const force = 0;
    const effect = Effect.addCantCastDeplacement(turnEffect);
    const direction = 0;
    const turnRecharge = 2;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) => {
        // Variable local
        let turnFinale = turnEffect;

        // Amplification
        if(caster.isPower) turnFinale *= 2;

        // Add text log fight
        if (target === caster) game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur lui même, qui l'empêche d'utiliser des sort de type déplacement pendant ${turnFinale} tour.`); 
        else game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur ${target.name} qui l'empêche d'utiliser des sort de type déplacement, pendant ${turnFinale} tour.`); 

        // Add effect | Spell animation
        target.addEffect(Effect.addCantCastDeplacement(turnFinale));
        await target.spellAnimation(spell);

        //Cooldown | reset power | return state echec
        spell._cooldown = turnRecharge;
        caster.isPower = false;
        return false;
      }
    );
  }
  static execution(force = 5){
    const name = "Éxecution";
    const id = "execution";
    const detail = "Si un joueur adverse se trouve sur les 5 prochaines cases, il avance a côté de lui et le tue.";
    const type = "Malus";
    const icon = "url('IMAGE/SPELL/ICON/execution.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/bleed.png')";
    const turnEffect = 0;
    const effect = null;
    const direction = 0;
    const turnRecharge = 1;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) => {
        // Variable local
        let forceSpell = force;
        
        // Amplification & Player is path ?
        if(caster.isPower) forceSpell *= 2;
        const playerPath = game.hasPlayerOnPath(caster, forceSpell);
     
        // Si aucun joueur est sur le chemin
        if(playerPath === null){

          // return state echec
          return true;
        }
        
        // Si un joueur adverse est sur le chemin
        else if (playerPath.teamIndex != caster.teamIndex){
          const forceFinale = game.numberCaseToPlayer(caster, target);
          
          if (forceFinale <= forceSpell && forceFinale > 0){

            // Add text log fight
            game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur ${target.name} qui se déplace a côté de lui et le tue`); 

            // Spell move | Spell animation | Player path die 
            await caster.spellMove(1, forceFinale - 1);
            await target.spellAnimation(spell);
            await playerPath.die();

            //Cooldown | reset power | return state echec
            spell._cooldown = turnRecharge;
            caster.isPower = false;
            return false;
          }
            
          // Si un joueur de la même équipe est sur le chemin
          else{
            // Return state echec
            return true;
          }           
        }
      }
    );
  }
  static poison(force = 1, turnEffect = 5){
    const name = "Poison";
    const id = "poison";
    const detail = "La cible perd 1 point de mouvement pendant 5 tours.";
    const type = "Malus";
    const icon = "url('IMAGE/SPELL/ICON/poison.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/poison.png')";
    const effect = Effect.removePm(force, turnEffect);
    const direction = 0;
    const turnRecharge = 1;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) => {
        // Variable local
        let turnFinale = turnEffect;

        // Amplification
        if(caster.isPower) turnFinale *= 2;
          
        // Add text log fight
        if (target === caster) game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur lui même qui perd -${spell._force} pm, pendant ${turnFinale} tours.`); 
        else game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur ${target.name} qui perd -${spell._force} pm, pendant ${turnFinale} tours.`); 

        // Add effect & spell animation
        target.addEffect(Effect.removePm(force, turnFinale));
        await target.spellAnimation(spell);

        //Cooldown | reset power | return state echec
        spell._cooldown = turnRecharge;
        caster.isPower = false;
        return false;
      }
    );
  }
  
  // Druide
  static amplification(turnEffect = 1){
    const name = "Amplification";
    const id = "amplification";
    const detail = "Le prochain sort de la cible vois son effet doublé pendant 1 tour.";
    const type = "Bonus";
    const icon = "url('IMAGE/SPELL/ICON/amplification.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/heal.png')";
    const force = 0;
    const effect = Effect.addPower(turnEffect);
    const direction = 0;
    const turnRecharge = 2;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) => {
        
        // Add text log fight
        if (target === caster) game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur lui même, il augmente la puissance du prochain sort par deux, pendant 1 tour.`); 
        else game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur ${target.name}, il augmente la puissance du prochain sort par deux, pendant 1 tour.`); 

        // Add effect & spell animation
        target.addEffect(Effect.addPower(turnEffect));
        await target.spellAnimation(spell);

        //Cooldown | return state echec
        spell._cooldown = turnRecharge;
        return false;
      }
    );
  }
  static armureSylvestre(turnEffect = 1){
    const name = "Armure sylvestre";
    const id = "armuresylvestre";
    const detail = "La cible est immunisé contre les malus de type déplacement.";
    const type = "Bonus";
    const icon = "url('IMAGE/SPELL/ICON/armuresylvestre.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/shield.png')";
    const force = 0;
    const effect = Effect.addShieldDeplacement(turnEffect);
    const direction = 0;
    const turnRecharge = 2;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) => {
        // Variable local
        let turnFinale = turnEffect;

        // Amplification
        if(caster.isPower) turnFinale *= 2;

        // Add text
        if (target === caster) game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur lui même, qui le protège des malus de type déplacement, pendant ${turnFinale} tour`); 
        else game.uiManager.addTextLog(`${caster.name} lance ${spell._name} sur ${target.name} qui le protège des malus de type déplacement, pendant ${turnFinale} tour`); 

        // Apply effect & Spell animation
        target.addEffect(Effect.addShieldDeplacement(turnFinale));
        await target.spellAnimation(spell);

        //Cooldown | reset power | return state echec
        spell._cooldown = turnRecharge;
        caster.isPower = false;
        return false;
      }
    );
  }
  static celerite(force = 2, turnEffect = 1){
    const name = "Célérité";
    const id = "celerite";
    const detail = "Ajoute 2 points de mouvements a la cible pendant 1 tour.";
    const type = "Bonus";
    const icon = "url('IMAGE/SPELL/ICON/celerite.jpg')";
    const animation = "url('IMAGE/SPELL/EFFECT/haste.png')";
    const effect = Effect.addPm(force, turnEffect);
    const direction = 0;
    const turnRecharge = 1;
    let cooldown = 0;
    
    return new Spell(
      name,
      id,
      detail,
      type,
      icon,
      animation,
      force,
      turnEffect,
      effect,
      direction,
      turnRecharge,
      cooldown,
      async (caster, target, spell, game) => {
        // Variable local
        let forceFinale = force;

        // Amplification
        if(caster.isPower) forceFinale *= 2;
        
        // Ajoute le texte dans le log fight
        if (target === caster) game.uiManager.addTextLog(`${caster.name} lance ${spell._name} +${forceFinale} pm sur lui même`); 
        else game.uiManager.addTextLog(`${caster.name} lance ${spell._name} +${forceFinale} pm sur ${target.name}`); 

        // Ajoute & Applique & animation
        target.addEffect(Effect.addPm(forceFinale, turnEffect));
        await target.spellAnimation(spell);
        
        //Cooldown | reset power | return state echec
        spell._cooldown = turnRecharge;
        caster.isPower = false;
        return false;
      }
    );
  }
  
} // End Spell