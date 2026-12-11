import { Debug } from "./debug.js";
import { ChoiceClasse } from "./choiceClasse.js";
 
async function init() {
  if (document.readyState === 'loading') {
    await new Promise((resolve) =>
      document.addEventListener('DOMContentLoaded', resolve, { once: true })
    );
  }
  
  Debug.load();
  const choiceClasse = new ChoiceClasse();
  await choiceClasse.load();
}

init();  