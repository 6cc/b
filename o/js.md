/*
## #jsMeccano
```js
*/

'use strict';

const obj = JSON.parse(json);
console.log(obj);
console.info(obj);
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON/parse
// https://developer.mozilla.org/zh-CN/docs/Web/API/console
const dogName = adventurer.dog?.name;
console.assert(0);

let result;
if (a > 0) {
  
} else {
  
}
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/if...else

for (let i = 0; i < 9; i++) {
  str = str + i;
}
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for

arraySparse.forEach((element) => {
  console.log({ element });
  numCallbackRuns++;
});
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach

const user = {};
user.func2 = (x, y) => {
  return x + y;
};
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Arrow_functions
const ages = {
  default: 18,
  bob: 27,
};
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Default_parameters

const { a, b, c } = obj;
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Destructuring

'' && `Fifteen is ${a + b} and not ${2 * a + b}.`;
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Logical_AND
var o2 = false || !true;
1 / 2
a + b * c;
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Expressions_and_operators

const units = [].length;
units.push('');
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/Array
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/push
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/length

console.log(1 === 1);
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Strict_equality

console.log(1 == 1);
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Equality

const o = {
  func1: (x, y) => {
    return 1;
  },

  func2(x, y) {
    return 2;
  },

  func3: function(x, y) {
    return 3;
  },
  
  async: async (x, y) => {
    return x + y;
  },
};
const func2 = (x, y) => {
  console.debug(document.readyState);
  return x + y;
};
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Functions/Arrow_functions

import('./modules/square.js').then((module) => {
  
});
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Modules

const promise1 = new Promise((resolve, reject) => {
  resolve("Success!");
});

promise1.then((value) => {
  console.log(value);
});
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/then

(() => {
  // 语句……
})();

(async () => {
  try {
    const url = '';
    const module = await import(url);
    console.info(module);
  } catch (error) {
    console.error(error);
  }
})();
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/import
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/try...catch
const { foo, bar, } = await import('/modules/my-module.js');

const data = import('https://gcore.jsdelivr.net/gh/qqvvv/exp/md/markdown.md', {
  with: { type: 'text' },
}).then((value) => {
  console.log(value);
});

const data = await import('./data.json', {
  with: { type: 'css' },
});
document.adoptedStyleSheets.push(exampleStyles);
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/import/with
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/then

// 异步 IIFE
(async () => {
  const response = await fetch(fileURL);
  return await response.text();
})();
// https://developer.mozilla.org/zh-CN/docs/Glossary/IIFE
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/await
// https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API/Using_Fetch
// https://developer.mozilla.org/zh-CN/docs/Web/API/Response/text

const span = document.createElement('span');
span.className = 'ingredient';
span.textContent = '';
const div = document.createElement('div');
div.append(span, );
div.id = 'testqq';
el.style = '';
document.body.appendChild(div);
// https://developer.mozilla.org/zh-CN/docs/Web/API/Element/append
// https://developer.mozilla.org/zh-CN/docs/Web/API/Document/createElement
// https://developer.mozilla.org/zh-CN/docs/Web/API/Node/textContent
// https://developer.mozilla.org/zh-CN/docs/Web/API/Node/appendChild
// https://developer.mozilla.org/zh-CN/docs/Web/API/Document/getElementById
parentDiv.insertBefore(newNode, parentDiv.childNodes[0]);
// https://developer.mozilla.org/zh-CN/docs/Web/API/Node/insertBefore

const img = new Image();
img.src = '';
object.href = string;
img.naturalWidth;
img.naturalHeight;
img.width;
img.height;
// https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLImageElement/Image

const content = element.innerHTML;
// https://developer.mozilla.org/zh-CN/docs/Web/API/Element/innerHTML

const el = document.querySelector('div.user-panel.main input[name="login"]');
// https://developer.mozilla.org/zh-CN/docs/Web/API/Document/querySelector

const matches = container.querySelectorAll('li[data-active="1"]');
// https://developer.mozilla.org/zh-CN/docs/Web/API/Document/querySelectorAll

const fragment = new DocumentFragment();
// https://developer.mozilla.org/zh-CN/docs/Web/API/DocumentFragment

Array.isArray([]);
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/isArray

arr.toString();
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/toString

regex.test(str);
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/RegExp/test
const found = str.match(RegExp);
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/String/match

typeof Infinity === "number";
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/typeof

resetButton.addEventListener('click', () => {
  buttonToBeClicked.textContent = initialText;
  addListener();
});
// https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/addEventListener

if (document.readyState === "loading") {
  // 此时加载尚未完成
  document.addEventListener("DOMContentLoaded", func2);
} else {
  // `DOMContentLoaded` 已经被触发
  console.info(document.readyState);
  func2();
}
// https://developer.mozilla.org/zh-CN/docs/Web/API/Document/DOMContentLoaded_event

const beverage = age >= 21 ? "Beer" : "Juice";
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Conditional_operator

'' === ``;
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Strict_equality

null == undefined;
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Equality

const promiseA = new Promise((resolve, reject) => {
  resolve(777);
});
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise

  if (document.readyState === "complete") {
    console.count(document.readyState);
    func2();
  }
// https://developer.mozilla.org/zh-CN/docs/Web/API/Document/readyState

export function myFunction() {
  // …
}
// https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/export

/*
```
*/