import { Effect } from "./effect.js";

export class Weather{
  constructor(Name, Id, Detail, Force, Turn, Apply){
    this._name = Name;
    this._id = Id;
    this._detail = Detail;
    this._force = Force;
    this._turn = Turn;
    this._apply = Apply;
  }

  apply(game, ui, effect){
    return this._apply(game, ui, effect);
  }

  static waitAnimation(element, fallbackMs = 5000) {
  if (!element) return;

  return new Promise(resolve => {
    let settled = false;

    const done = () => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      element.removeEventListener("animationend", done);
      resolve();
    };

    const timer = setTimeout(done, fallbackMs);
    element.addEventListener("animationend", done, { once: true });
  });
}

  static sun(){
    const name = "Soleil";
    const id = "soleil";
    const force = 2;
    const turn = 1;
    const detail = `${name}: Augmente les points de mouvements de tout les joueurs de +${force} pendant ${turn} tour.`;
    
    return new Weather(
      name,
      id,
      detail,
      force,
      turn,
      async (game, ui) => {
        
        // Ajoute la class sur l'élément weather
        ui.elemWeather.classList.add("weather-sun");
        
        // Déclare la météo dans le log fight
        ui.addTextLog(detail);

        // Parcour tout les joueurs
        for(let i = 0; i < game.allPlayer.length; i++){

          // Si le joueur est pas mort
          if(!game.allPlayer[i].isDie){

            // Ajoute l'effet au joueur & l'applique
            game.allPlayer[i].addEffect(Effect.addPm(force, turn));
          } 
        }
        
        // Reset les class sur l'elem weather
        await Weather.waitAnimation(ui.elemWeather);
        ui.elemWeather.classList.remove(`weather-sun`, `weather-snow`, `weather-fog`, `weather-rain`, `weather-wind`);  
      }
    );
  }

  static blizzard(){
    const name = "Blizzard";
    const id = "blizzard";
    const force = 2;
    const turn = 1;
    const detail = `${name}: Diminue les points de mouvements de tout les joueurs de -${force} pendant ${turn} tour.`;
    
    return new Weather(
      name,
      id,
      detail,
      force,
      turn,
      async (game, ui) => {
        
        // Déclare la météo dans le log fight
        ui.addTextLog(detail);

        // Ajoute la class sur l'élément weather
        await ui.elemWeather.classList.add("weather-snow");
        
        // Parcour tout les joueurs
        for(let i = 0; i < game.allPlayer.length; i++){

          // Si le joueur est pas mort
          if(!game.allPlayer[i].isDie){

            // Ajoute l'effet au joueur & l'applique
            game.allPlayer[i].addEffect(Effect.removePm(force, turn));
          } 
        }

        
        // Reset les class sur l'elem weather
        await Weather.waitAnimation(ui.elemWeather);
        ui.elemWeather.classList.remove(`weather-sun`, `weather-snow`, `weather-fog`, `weather-rain`, `weather-wind`);  
      }
    );    
  }

  static wind(){
    const name = "Tempête";
    const id = "tempete";
    const force = 2;
    const turn = 0;
    const detail = [`${name}: Avance tout les joueurs de ${force} cases.`, `${name}: Recule tout les joueurs de ${force} cases.`];
    let direction = 0;
    
    return new Weather(
      name,
      id,
      detail,
      force,
      turn,
      async (game, ui) => {

        const random = game.getRandomInt(2);
        
        // Ajoute la class sur l'élément weather
        ui.elemWeather.classList.add("weather-wind");

        // Avance tout les joueurs
        if(random === 0 ) {
          direction = 1;
          ui.addTextLog(detail[0]);    
        }
        // Recule tout les joueurs
        else{
          direction = -1;
          ui.addTextLog(detail[1]);
        }

        // Parcour tout les joueurs
        for(let i = 0; i < game.allPlayer.length; i++){

          // Si le joueur n'est pas mort on le déplace
          if(!game.allPlayer[i].isDie) await game.allPlayer[i].spellMove(direction, force);
        }

        // Reset les class sur l'elem weather
        ui.elemWeather.classList.remove(`weather-sun`, `weather-snow`, `weather-fog`, `weather-rain`, `weather-wind`);  
      }
    );
  }
  
  static rain(){
    
  }

  static fog(){
    
  }
}