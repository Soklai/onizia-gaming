// Import
import { GameManager } from "./gameManager.js";

// Import static 
import { Classe } from "./classe.js";
import { Spell } from "./spell.js";
import { Debug } from "./debug.js";

export class ChoiceClasse{
  constructor(){
    // Instance
    this._game = null;
    
    // Other
    this._selectedClasse = null;
    this._allChoiceClasse = []; 
    this._allPseudo = [];
    this._listClasse = [];

    // Cont
    this._contChoiceClasse = null;
    this._contChoiceProfile = null;
    this._contSpell = null;

    //Text
    this._labelTextPseudo = null;
    this._champTextPseudo = null;
    this._textPlayerName = null;
    this._textClasseDetail = null;
    
    // Button
    this._buttonChoiceClasse = null;

    // Profile
    this._allElemClasseProfile = []; 
    this._allContSpellDetail = [];
    this._allIconSpell = [];
    this._allTextSpell = [];    
  }

  async load(){
    // Load element
    await this.loadElem();

    // Load loadEvent
    await this.loadEvent();

    // Load loadVariable
    await this.loadVariable();

    // Display element
    await this.displayElem();
    
    // Start
    this.selectedProfile(0);
  }  
  async loadElem(){
    // Cont
    this._contChoiceClasse = document.getElementById("contChoiceClasse");
    this._contChoiceProfile = document.getElementById("contChoiceProfile");
    
    // Text
    this._labelTextPseudo = document.getElementById("labelTextPseudo");
    this._champTextPseudo = document.getElementById("champTextPseudo");
    this._textPlayerName = document.getElementById("textPlayerName");
    this._textClasseDetail = document.getElementById("textClasseDetail"); 

    // Card Profile | Icon | Text
    for(let i = 0; i < 6; i++){ this._allElemClasseProfile[i] = document.getElementById(`elemClasseProfile${i}`); }
    
    // Spell detail
    this._contSpell = document.getElementById("contSpell");
    for(let i = 0; i < 5; i++){ this._allContSpellDetail[i] = document.getElementById(`contSpellDetail${i}`); }
    for(let i = 0; i < 5; i++){ this._allIconSpell[i] = this._allContSpellDetail[i].querySelector('.iconSpell'); }  
    for(let i = 0; i < 5; i++){ this._allTextSpell[i] = this._allContSpellDetail[i].querySelector('.textSpell'); }
    
    // Button
    this._buttonChoiceClasse = document.getElementById("buttonChoiceClasse");  
  }
  async loadEvent(){
    // Champ
    this._champTextPseudo.addEventListener("change", () => { this.validePseudo(); });
    
    // Profile
    for(let i = 0; i < 6; i++){ this._allElemClasseProfile[i].addEventListener("click", ()=>{ this.selectedProfile(i); }); }

    // Button
    this._buttonChoiceClasse.addEventListener("click", ()=> { this.valideChoiceClasse(); });   
    document.addEventListener("pointerdown", e => e.target.closest(".buttonChoiceClasse")?.classList.add("pressed"));
    document.addEventListener("pointerup", e => e.target.closest(".buttonChoiceClasse")?.classList.remove("pressed"));
    document.addEventListener("pointercancel", e => e.target.closest(".buttonChoiceClasse")?.classList.remove("pressed"));
  }
  async loadVariable(){
    this._selectedClasse = null;
    this._listClasse = Classe.getIndex();

    // Text
    this._labelTextPseudo.textContent = "Nom de votre joueur 1:";    
    this._textPlayerName.textContent = `?Pseudo? quelle classe ?`;
    
    // Profile
    for(let i = 0; i < 6; i++){ this._allElemClasseProfile[i].style.backgroundImage = `url('../IMAGE/CHARACTER/${this._listClasse[i]._id}/profile.png')`; }  
    
    // Button
    this._buttonChoiceClasse.textContent = "Valide";
  }

  async displayElem(){
    this._contChoiceClasse.classList.add("visible");
  }
  async displayNoneElem(){
    this._contChoiceClasse.classList.remove("visible");
    await this.waitTransition(this._contChoiceClasse);
    this._contChoiceClasse.classList.add("displayNone");
  }

  get allChoiceClasse(){
    return this._allChoiceClasse;
  }

  get allPseudo(){
    return this._allPseudo;
  }

  // Selected classe
  get selectedClasse(){
    return this._selectedClasse;
  }
  set selectedClasse(value){
    this._selectedClasse = value;
  }

  // Champ
  set labelTextPseudo(value){
    this._labelTextPseudo.textContent = value;
  }
  get champTextPseudo(){
    return this._champTextPseudo;
  }
  set champTextPseudo(value){
    this._champTextPseudo.value = value;
  }
  
  // Text
  set textPlayerName(value){
    this._textPlayerName.textContent = value; 
  }
  set textClasseDetail(value){
    this._textClasseDetail.textContent = value; 
  }

  // Detail spell
  setAllIconSpell(value, index){
    this._allIconSpell[index].style.backgroundImage = value;
  }  
  setAllTextSpell(value, index){
    this._allTextSpell[index].textContent = value;
  }

  validePseudo(){
    if(this._champTextPseudo.value !== ""){
      this._textPlayerName.textContent = `${this._champTextPseudo.value} quelle classe ?`;
    }
    else{
      Debug.showAlertError(true, "Veuillez choisir au moins un caractère !");
    }
  }
  async valideChoiceClasse(){
    if(this._champTextPseudo.value !== "" && this._allChoiceClasse[0] !== this.selectedClasse){
      this._allChoiceClasse.push(this._selectedClasse);
      this._allPseudo.push(this._champTextPseudo.value);
    
      // Reset
      this.selectedProfile(0);
      this._textPlayerName.textContent = `?Pseudo? quelle classe ?`;
      this._champTextPseudo.value = "";
      this._labelTextPseudo.textContent = "Nom de votre joueur 2:";
  
      if(this._allChoiceClasse.length >= 2){
        let random = this.getRandomInt(6);
        this._allChoiceClasse[2] = this._listClasse[random];
        
        random = this.getRandomInt(6);
        this._allChoiceClasse[3] = this._listClasse[random];
        
        while(this._allChoiceClasse[2] === this._allChoiceClasse[3]){
          random = this.getRandomInt(6);
          this._allChoiceClasse[3] = this._listClasse[random];
        }

        this._allPseudo[2] = "Gérard";
        this._allPseudo[3] = "Shakira";

        await this.displayNoneElem();
        this._game = new GameManager(this._allPseudo, this._allChoiceClasse);
        this._game.load();
      }
    }
    else{
      if(this._champTextPseudo.value === ""){ Debug.showAlertError(true, "Veuillez choisir au moins un caractère !"); return; }
      if(this._allChoiceClasse[0] === this._selectedClasse){ Debug.showAlertError(true, "Interdiction de prendre deux fois la même classe !"); return; }
    }
  }
  
  selectedProfile(index){
    // Reset
    for(let i = 0; i < 6; i++){ this._allElemClasseProfile[i].classList.remove("targetProfile"); } 
    this._selectedClasse = null;    

    // Profile | Text detail
    this._allElemClasseProfile[index].classList.add("targetProfile");
    this._textClasseDetail.textContent = this._listClasse[index]._detail;

    // Spell icon & text
    for(let i = 0; i < 5; i++){ this._allIconSpell[i].style.backgroundImage = `${this._listClasse[index]._listSpell[i]._icon}`; }
    for(let i = 0; i < 5; i++){ this._allTextSpell[i].textContent = `${this._listClasse[index]._listSpell[i]._name}: ${this._listClasse[index]._listSpell[i]._detail}`; } 

    // Selected profile
    this._selectedClasse = this._listClasse[index];
    this._buttonChoiceClasse.textContent = `Valide ${this._listClasse[index]._name}`;
  }

  getRandomInt(maxRange){
    return Math.floor(Math.random() * maxRange);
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