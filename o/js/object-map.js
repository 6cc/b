
// ==UserScript==
// @name        clipper
// @namespace   Violentmonkey Scripts
// @icon        
// @version     0.0.2
//
// @match       *://*/*
// @grant       none
//
// @author      -
// @description
// ==/UserScript==

const creatUnit = (elemContent) => {
  const dateLocal = new Date().toLocaleString();
  const nowBase36 = Date.now().toString(36);
  const selectText = window.getSelection().toString();
  const templatedResult = `
>　　　　　　　　6//?r=⭐　&d=${dateLocal}　&b=${nowBase36}
## ${document.title}
${location.href}

${selectText}
${elemContent}
`;
  return templatedResult;
};

const articulate = (text, volume) => {
  const utterThis = new SpeechSynthesisUtterance(text);
  utterThis.volume = volume || 1;
  speechSynthesis.speak(utterThis);
};

const keyMap = {
  ',': () => {
    const unit = creatUnit(elemContent);
    navigator.clipboard.writeText(unit);
    const title = document.title.slice(0, 15);
    const hourNow = new Date().getHours();
    const autoVol = hourNow > 10 ? NaN : .2;
    const utter = articulate(title, autoVol);
  },

  '.': () => {
    console.log(obj);
  },
  
  '[': async () => {
    try {
      const url = 'https://qqvvv.github.io/r/e/b_o/js/live2d-mashiro.js';
      const module = await import(url);
    } catch (error) {
      console.error(error);
    }
  },

  ']': () => {
    console.log(obj);
  },

  '\\': () => {
    console.log(obj);
  },

  ';': () => {
    console.log(obj);
  },
};

let hoveredElem = '';
let elemContent = '';

document.addEventListener('mouseover', (event) => {
  hoveredElem = event.target;
  elemContent = hoveredElem.innerText
  || hoveredElem.href
  || hoveredElem.src
  || hoveredElem.value;
});

document.addEventListener('keydown', (event) => {
  if (event.altKey && event.key in keyMap) {
    keyMap[event.key]();
  }
});