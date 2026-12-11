export class Debug {
  static _debugWindow = null;
  static _text = null;
  static _debugButton = null;
  
  // Alert error
  static _contAlertError = null;
  static _textAlertError = null;
  static _buttonAlertError = null;
  
  static async load() {
    await Debug.loadElem();
    await Debug.loadEvent();
    await Debug.loadVariable();
    await Debug.displayElem();
  }

  static async loadElem() {
    Debug._debugWindow = document.getElementById("debugWindow");
    Debug._text = document.getElementById("debugText");
    Debug._debugButton = document.getElementById("debugButton");
    
    // Alert error
    Debug._contAlertError = document.getElementById("contAlertError");
    Debug._textAlertError = document.getElementById("textAlertError");
    Debug._buttonAlertError = document.getElementById("buttonAlertError");
    
  }

  static async loadEvent() {
    // Debug
    Debug._debugButton.addEventListener("click", () => { Debug.testFunction(); });
    
    // Alert error
    Debug._buttonAlertError.addEventListener("click", () => { Debug.clickButtonAlertError(); });
  }

  static async loadVariable() {}

  static async displayElem() {
    //Debug._debugWindow.classList.remove("displayNone");
  }

  static async displayNoneElem() {
    if (Debug._debugWindow) {
      Debug._debugWindow.classList.add("displayNone");
    }
  }

  // Debug
  static get text() {
    return Debug._text;
  }

  static set text(value) {
    if (Debug._text) {
      Debug._text.textContent = value;
    }
  }

  static async testFunction(object) {
    
  }

  // Alert error
  static async showAlertError(state, text){
    if(state){
      Debug._textAlertError.textContent = text;
      Debug._contAlertError.classList.remove("displayNone");
    }
    else{
      Debug._textAlertError.textContent = "";
      Debug._contAlertError.classList.add("displayNone");
    }
  }

  static async clickButtonAlertError(){
    Debug.showAlertError(false, null);
  }
}