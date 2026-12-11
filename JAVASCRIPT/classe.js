import { Spell } from './spell.js';

export class Classe{
  constructor(Name, Id, Detail, ListSpell){
    this._name = Name;
    this._id = Id;
    this._detail = Detail;
    this._listSpell = ListSpell;   
  }

  static test(){
    return new Classe(
      "Guerrier",
      "guerrier",
      "Le test",
      [Spell.ralentissement(), Spell.ralentissement(), Spell.ralentissement()]
    );
  }
  
  static guerrier(){
    return new Classe(
      "Guerrier",
      "guerrier",
      "Le Guerrier se déplace facilement sur le terrain grâce à sa bonne mobilité, mais il manque de sorts défensifs.",
      [Spell.charge(), Spell.appuie(), Spell.motivation(), Spell.avance(), Spell.recule()]
    );
  }

  static archer(){
    return new Classe(
      "Archer",
      "archer",
      "L'Archer contrôle bien le terrain avec ses sorts de déplacement, mais sa défense reste moyenne.",
      [Spell.flecheRecule(), Spell.grappin(), Spell.flechePropulsive(), Spell.avance(), Spell.recule()]
    );
  }

  static pretre(){
    return new Classe(
      "Prêtre",
      "pretre",
      "Le Prêtre offre une bonne défense générale, mais manque de mobilité.",
      [Spell.bouclier(), Spell.purification(), Spell.resurrection(), Spell.avance(), Spell.recule()]
    );
  }

  static demon(){
    return new Classe(
      "Démon",
      "demon",
      "Le Démon entrave fortement l'adversaire, mais reste peu mobile.",
      [Spell.exilProlonge(), Spell.malediction(), Spell.silence(), Spell.avance(), Spell.recule()]
    );
  }

  static assassin(){
    return new Classe(
      "Assassin",
      "assassin",
      "L'Assassin entrave durablement l'adversaire jusqu'à son exécution, mais manque fortement de défense.",
      [Spell.execution(), Spell.affaiblissement(), Spell.poison(), Spell.avance(), Spell.recule()]
    );
  }

  static druide(){
    return new Classe(
      "Druide",
      "druide",
      "Le Druide renforce ses alliés, mais reste très peu offensif.",
      [Spell.amplification(), Spell.armureSylvestre(), Spell.celerite(), Spell.avance(), Spell.recule()]
    );
  }

  static getIndex() {
    return [
      Classe.guerrier(),
      Classe.archer(),
      Classe.pretre(),
      Classe.demon(),
      Classe.assassin(),
      Classe.druide()
    ];
  }
}