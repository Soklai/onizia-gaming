export class Effect {
  constructor(Name, Type, Force, Turn, ApplyEffect, RemoveEffect){
    this._name = Name;
    this._type = Type;
    this._force = Force;
    this._turn = Turn;
    this._applyEffect = ApplyEffect;
    this._removeEffect = RemoveEffect;
  }

  applyEffect(caster, target){
    return this._applyEffect(caster, target);
  }
  removeEffect(caster, target){
    return this._removeEffect(caster, target);
  }

  static addPm(force, turn) {
    return new Effect(
      "+pm",
      "bonus",
      force,
      turn,
      (caster, target) => {     
        target.pm += force;
        target.effectPm += force;
      },
      (caster, target) => {        
        target.pm -= force;
        target.effectPm -= force;
      }
    );
  }

  static removePm(force, turn){
    return new Effect(
      "-pm",
      "malus",
      force,
      turn,
      (caster, target) => {
        target.removePm(force);
        target.effectPm -= force;
      },
      (caster, target) => {
        target.addPm(force);
        target.effectPm += force;
      }
    );
  }
  
  static addCantCastBonus(turn) {
    return new Effect(
      "Silence bonus",
      "malus",
      0,
      turn,
      (caster, target) => {        
        target.isCastBonus = false;
      },
      (caster, target) => {        
        target.isCastBonus = true; 
      }
    );
  }

  static addCantCastMalus(turn) {
    return new Effect(
      "Silence malus",
      "malus",
      0,
      turn,
      (caster, target) => {        
        target.isCastMalus = false;
      },
      (caster, target) => {        
        target.isCastMalus= true; 
      }
    );
  }

  static addCantCastDeplacement(turn) {
    return new Effect(
      "Silence déplacement",
      "malus",
      0,
      turn,
      (caster, target) => {        
        target.isCastDeplacement = false;
      },
      (caster, target) => {        
        target.isCastDeplacement = true; 
      }
    );
  }
  
  static addShieldBonus(turn = 1) {
    return new Effect(
      "Bouclier bonus",
      "bonus",
      0,
      turn,
      (caster, target) => {
        target.isShieldBonus = true;    
      },
      (caster, target) => {
        target.isShieldBonus = false;
      }
    );
  }

  static addShieldMalus(turn = 1) {
    return new Effect(
      "Bouclier malus",
      "bonus",
      0,
      turn,
      (caster, target) => {
        target.isShieldMalus = true;    
      },
      (caster, target) => {
        target.isShieldMalus = false;
      }
    );
  }

  static addShieldDeplacement(turn = 1) {
    return new Effect(
      "Bouclier deplacement",
      "bonus",
      0,
      turn,
      (caster, target) => {
        target.isShieldDeplacement = true;    
      },
      (caster, target) => {
        target.isShieldDeplacement = false;
      }
    );
  }
  
  static addPower(turn = 1) {
    return new Effect(
      "Puissance",
      "bonus",
      0,
      turn,
      (caster, target) => {
        target.isPower = true;    
      },
      (caster, target) => {
        target.isPower = false;
      }
    );
  }
}// End Effect