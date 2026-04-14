/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/css-loader/dist/cjs.js!./src/styles.css"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/cjs.js!./src/styles.css ***!
  \**************************************************************/
(module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/noSourceMaps.js */ \"./node_modules/css-loader/dist/runtime/noSourceMaps.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../node_modules/css-loader/dist/runtime/api.js */ \"./node_modules/css-loader/dist/runtime/api.js\");\n/* harmony import */ var _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1__);\n// Imports\n\n\nvar ___CSS_LOADER_EXPORT___ = _node_modules_css_loader_dist_runtime_api_js__WEBPACK_IMPORTED_MODULE_1___default()((_node_modules_css_loader_dist_runtime_noSourceMaps_js__WEBPACK_IMPORTED_MODULE_0___default()));\n___CSS_LOADER_EXPORT___.push([module.id, \"@import url(https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Zen+Kaku+Gothic+New:wght@300;400&display=swap);\"]);\n// Module\n___CSS_LOADER_EXPORT___.push([module.id, `:root {\r\n  --red: #C0392B;\r\n  --red-light: #FDEDEC;\r\n  --red-dark: #922B21;\r\n  --ink: #1a1a1a;\r\n  --ink-soft: #4a4a4a;\r\n  --ink-muted: #8a8a8a;\r\n  --paper: #faf9f7;\r\n  --paper-warm: #f3f0eb;\r\n  --border: #e0dbd4;\r\n  --white: #ffffff;\r\n}\r\n \r\n* {\r\n  box-sizing: border-box;\r\n  margin: 0;\r\n  padding: 0;\r\n}\r\n \r\nbody {\r\n  background-color: var(--paper);\r\n  color: var(--ink);\r\n  font-family: 'Zen Kaku Gothic New', sans-serif;\r\n  font-weight: 300;\r\n  min-height: 100vh;\r\n}\r\n \r\n/* ─── HEADER & NAV ─── */\r\n \r\nheader {\r\n  position: sticky;\r\n  top: 0;\r\n  z-index: 100;\r\n  background: var(--paper);\r\n  border-bottom: 1px solid var(--border);\r\n}\r\n \r\nnav {\r\n  max-width: 1100px;\r\n  margin: 0 auto;\r\n  padding: 0 2rem;\r\n  height: 64px;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n}\r\n \r\nnav::before {\r\n  content: \"桜\";\r\n  font-family: 'Cormorant Garamond', serif;\r\n  font-size: 28px;\r\n  color: var(--red);\r\n  letter-spacing: 2px;\r\n}\r\n \r\nnav ul {\r\n  list-style: none;\r\n  display: flex;\r\n  gap: 8px;\r\n}\r\n \r\nnav button {\r\n  background: transparent;\r\n  border: 1px solid transparent;\r\n  padding: 7px 22px;\r\n  border-radius: 2px;\r\n  font-family: 'Zen Kaku Gothic New', sans-serif;\r\n  font-size: 13px;\r\n  font-weight: 300;\r\n  letter-spacing: 2px;\r\n  color: var(--ink-soft);\r\n  cursor: pointer;\r\n  transition: all 0.2s ease;\r\n}\r\n \r\nnav button:hover {\r\n  border-color: var(--border);\r\n  color: var(--ink);\r\n}\r\n \r\nnav button:active {\r\n  background: var(--red);\r\n  color: var(--white);\r\n  border-color: var(--red);\r\n}\r\n \r\n/* ─── CONTENT WRAPPER ─── */\r\n \r\n#content {\r\n  max-width: 1100px;\r\n  margin: 0 auto;\r\n  padding: 0 2rem;\r\n}\r\n \r\n/* ─── INTRODUCTION (HOME HERO) ─── */\r\n \r\n.introduction {\r\n  min-height: 80vh;\r\n  display: flex;\r\n  flex-direction: column;\r\n  justify-content: center;\r\n  padding: 6rem 0 4rem;\r\n  position: relative;\r\n  z-index: 1;\r\n  border-bottom: 1px solid var(--border);\r\n}\r\n \r\n.introduction::after {\r\n  content: \"和食\";\r\n  position: absolute;\r\n  right: 0;\r\n  top: 50%;\r\n  transform: translateY(-50%);\r\n  z-index: -1;\r\n  font-family: 'Cormorant Garamond', serif;\r\n  font-size: 160px;\r\n  color: var(--border);\r\n  line-height: 1;\r\n  user-select: none;\r\n  pointer-events: none;\r\n}\r\n \r\n.introduction .presentation {\r\n  font-family: 'Zen Kaku Gothic New', sans-serif;\r\n  font-size: 14px;\r\n  font-weight: 400;\r\n  letter-spacing: 5px;\r\n  text-transform: uppercase;\r\n  color: var(--red);\r\n  margin-bottom: 1.5rem;\r\n}\r\n \r\n.introduction .title {\r\n  font-family: 'Cormorant Garamond', serif;\r\n  font-size: clamp(42px, 7vw, 80px);\r\n  font-weight: 300;\r\n  line-height: 1.1;\r\n  color: var(--ink);\r\n  margin-bottom: 1rem;\r\n  max-width: 700px;\r\n}\r\n \r\n.introduction .slogan {\r\n  font-family: 'Cormorant Garamond', serif;\r\n  font-size: 22px;\r\n  font-weight: 400;\r\n  font-style: italic;\r\n  color: var(--ink-muted);\r\n  letter-spacing: 8px;\r\n  margin-bottom: 1.5rem;\r\n}\r\n \r\n.introduction p {\r\n  font-size: 18px;\r\n  color: var(--ink-soft);\r\n  line-height: 1.8;\r\n  max-width: 420px;\r\n  margin-bottom: 2.5rem;\r\n}\r\n \r\n#reservationButton {\r\n  align-self: flex-start;\r\n  padding: 12px 36px;\r\n  background: var(--red);\r\n  color: var(--white);\r\n  border: none;\r\n  border-radius: 2px;\r\n  font-family: 'Zen Kaku Gothic New', sans-serif;\r\n  font-size: 13px;\r\n  font-weight: 400;\r\n  letter-spacing: 3px;\r\n  cursor: pointer;\r\n  transition: background 0.2s ease;\r\n}\r\n \r\n#reservationButton:hover {\r\n  background: var(--red-dark);\r\n}\r\n \r\n/* ─── MENU DESCRIPTION ─── */\r\n \r\n.menuDescription {\r\n  padding: 4rem 0 2rem;\r\n  text-align: center;\r\n  border-bottom: 1px solid var(--border);\r\n  margin-bottom: 3rem;\r\n}\r\n \r\n.menuDescription .presentation {\r\n  font-size: 14px;\r\n  font-weight: 400;\r\n  letter-spacing: 5px;\r\n  text-transform: uppercase;\r\n  color: var(--red);\r\n  margin-bottom: 0.75rem;\r\n}\r\n \r\n.menuDescription .title {\r\n  font-family: 'Cormorant Garamond', serif;\r\n  font-size: 38px;\r\n  font-weight: 300;\r\n  color: var(--ink);\r\n  margin-bottom: 0.5rem;\r\n}\r\n \r\n.menuDescription p {\r\n  font-size: 18px;\r\n  font-weight: 400;\r\n  color: var(--ink-muted);\r\n  letter-spacing: 6px;\r\n}\r\n \r\n/* ─── MENU CARDS ─── */\r\n \r\n.menuCards {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));\r\n  gap: 16px;\r\n  padding-bottom: 4rem;\r\n}\r\n \r\n.menuCards .item {\r\n  background: var(--white);\r\n  border: 1px solid var(--border);\r\n  border-radius: 4px;\r\n  overflow: hidden;\r\n  transition: border-color 0.2s ease, transform 0.2s ease;\r\n}\r\n \r\n.menuCards .item:hover {\r\n  border-color: var(--red);\r\n  transform: translateY(-2px);\r\n}\r\n \r\n.menuCards .item img {\r\n  width: 100%;\r\n  height: 160px;\r\n  object-fit: cover;\r\n  display: block;\r\n  border-bottom: 1px solid var(--border);\r\n}\r\n \r\n.menuCards .item .title {\r\n  font-family: 'Cormorant Garamond', serif;\r\n  font-size: 18px;\r\n  font-weight: 400;\r\n  color: var(--ink);\r\n  padding: 14px 16px 12px;\r\n  line-height: 1.3;\r\n}\r\n \r\n/* ─── CONTACT INTRODUCTION ─── */\r\n \r\n.contactIntroduction {\r\n  padding: 5rem 0 3rem;\r\n  border-bottom: 1px solid var(--border);\r\n  margin-bottom: 3rem;\r\n  position: relative;\r\n  overflow: hidden;\r\n}\r\n \r\n.contactIntroduction::after {\r\n  content: \"お問い合わせ\";\r\n  position: absolute;\r\n  right: 20px;\r\n  top: 50%;\r\n  transform: translateY(-50%);\r\n  font-family: 'Cormorant Garamond', serif;\r\n  font-size: 5rem;\r\n  color: var(--border);\r\n  line-height: 1;\r\n  user-select: none;\r\n  pointer-events: none;\r\n  writing-mode: vertical-rl;\r\n}\r\n\r\n@media(max-width: 960px) {\r\n    .contactIntroduction::after {\r\n        content: \"\";\r\n    }\r\n}\r\n \r\n.contactIntroduction .presentation {\r\n  font-size: 11px;\r\n  font-weight: 400;\r\n  letter-spacing: 5px;\r\n  text-transform: uppercase;\r\n  color: var(--red);\r\n  margin-bottom: 1rem;\r\n}\r\n \r\n.contactIntroduction .title {\r\n  font-family: 'Cormorant Garamond', serif;\r\n  font-size: clamp(32px, 5vw, 52px);\r\n  font-weight: 300;\r\n  color: var(--ink);\r\n  margin-bottom: 1rem;\r\n  line-height: 1.2;\r\n  max-width: 500px;\r\n}\r\n \r\n.contactIntroduction p {\r\n  font-size: 14px;\r\n  color: var(--ink-soft);\r\n  line-height: 1.8;\r\n  max-width: 400px;\r\n}\r\n \r\n/* ─── CONTACT INFO CARDS ─── */\r\n \r\n.cards {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));\r\n  gap: 14px;\r\n  margin-bottom: 2.5rem;\r\n}\r\n \r\n.cards .item {\r\n  background: var(--paper-warm);\r\n  border: 1px solid var(--border);\r\n  border-radius: 4px;\r\n  padding: 1.25rem;\r\n}\r\n \r\n.cards .item h3 {\r\n  font-family: 'Zen Kaku Gothic New', sans-serif;\r\n  font-size: 1.5rem;\r\n  font-weight: 400;\r\n  letter-spacing: 3px;\r\n  text-transform: uppercase;\r\n  color: var(--ink-muted);\r\n  margin-bottom: 8px;\r\n}\r\n \r\n.cards .item p {\r\n  font-size: 1rem;\r\n  color: var(--ink);\r\n  line-height: 1.7;\r\n}\r\n \r\n.cards .item p:last-child {\r\n  font-size: 1.2rem;\r\n  font-weight: 400;\r\n  color: var(--ink-muted);\r\n  letter-spacing: 2px;\r\n  margin-top: 4px;\r\n}\r\n \r\n/* ─── CONTACT FORM ─── */\r\n \r\n.forms {\r\n  background: var(--white);\r\n  border: 1px solid var(--border);\r\n  border-radius: 4px;\r\n  padding: 2rem;\r\n  margin-bottom: 4rem;\r\n}\r\n \r\n.forms h3 {\r\n  font-family: 'Cormorant Garamond', serif;\r\n  font-size: 26px;\r\n  font-weight: 400;\r\n  color: var(--ink);\r\n  margin-bottom: 1rem;\r\n}\r\n \r\n.forms h3 + p,\r\n.forms > p {\r\n  font-size: 11px;\r\n  color: var(--ink-muted);\r\n  letter-spacing: 4px;\r\n  margin-bottom: 1.75rem;\r\n}\r\n \r\n.forms form {\r\n  display: grid;\r\n  grid-template-columns: 1fr 1fr;\r\n  gap: 14px;\r\n}\r\n \r\n.forms label {\r\n  display: block;\r\n  font-size: 11px;\r\n  font-weight: 500;\r\n  letter-spacing: 2px;\r\n  text-transform: uppercase;\r\n  color: var(--ink-muted);\r\n  margin-bottom: 5px;\r\n}\r\n \r\n.forms input[type=\"text\"],\r\n.forms input[type=\"email\"],\r\n.forms input[type=\"number\"],\r\n.forms select,\r\n.forms textarea {\r\n  width: 100%;\r\n  padding: 9px 12px;\r\n  background: var(--paper);\r\n  border: 1px solid var(--border);\r\n  border-radius: 2px;\r\n  font-family: 'Zen Kaku Gothic New', sans-serif;\r\n  font-size: 13px;\r\n  font-weight: 300;\r\n  color: var(--ink);\r\n  outline: none;\r\n  transition: border-color 0.2s ease;\r\n  appearance: none;\r\n}\r\n \r\n.forms input:focus,\r\n.forms select:focus,\r\n.forms textarea:focus {\r\n  border-color: var(--red);\r\n}\r\n \r\n.forms textarea {\r\n  height: 100px;\r\n  resize: none;\r\n  grid-column: 1 / -1;\r\n}\r\n \r\n.forms input[type=\"text\"]:nth-of-type(1),\r\n.forms input[type=\"email\"] {\r\n  grid-column: span 1;\r\n}\r\n \r\n.forms h3,\r\n.forms > p {\r\n  grid-column: 1 / -1;\r\n}\r\n \r\n#sendButton {\r\n  grid-column: 1 / -1;\r\n  justify-self: start;\r\n  padding: 11px 36px;\r\n  background: var(--red);\r\n  color: var(--white);\r\n  border: none;\r\n  border-radius: 2px;\r\n  font-family: 'Zen Kaku Gothic New', sans-serif;\r\n  font-size: 13px;\r\n  font-weight: 400;\r\n  letter-spacing: 3px;\r\n  cursor: pointer;\r\n  transition: background 0.2s ease;\r\n}\r\n \r\n#sendButton:hover {\r\n  background: var(--red-dark);\r\n}\r\n \r\n.forms input[type=\"number\"]::-webkit-inner-spin-button,\r\n.forms input[type=\"number\"]::-webkit-outer-spin-button {\r\n  appearance: none;\r\n}`, \"\"]);\n// Exports\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (___CSS_LOADER_EXPORT___);\n\n\n//# sourceURL=webpack://restaurant-page/./src/styles.css?./node_modules/css-loader/dist/cjs.js\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/api.js"
/*!*****************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/api.js ***!
  \*****************************************************/
(module) {

eval("{\n\n/*\n  MIT License http://www.opensource.org/licenses/mit-license.php\n  Author Tobias Koppers @sokra\n*/\nmodule.exports = function (cssWithMappingToString) {\n  var list = [];\n\n  // return the list of modules as css string\n  list.toString = function toString() {\n    return this.map(function (item) {\n      var content = \"\";\n      var needLayer = typeof item[5] !== \"undefined\";\n      if (item[4]) {\n        content += \"@supports (\".concat(item[4], \") {\");\n      }\n      if (item[2]) {\n        content += \"@media \".concat(item[2], \" {\");\n      }\n      if (needLayer) {\n        content += \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\");\n      }\n      content += cssWithMappingToString(item);\n      if (needLayer) {\n        content += \"}\";\n      }\n      if (item[2]) {\n        content += \"}\";\n      }\n      if (item[4]) {\n        content += \"}\";\n      }\n      return content;\n    }).join(\"\");\n  };\n\n  // import a list of modules into the list\n  list.i = function i(modules, media, dedupe, supports, layer) {\n    if (typeof modules === \"string\") {\n      modules = [[null, modules, undefined]];\n    }\n    var alreadyImportedModules = {};\n    if (dedupe) {\n      for (var k = 0; k < this.length; k++) {\n        var id = this[k][0];\n        if (id != null) {\n          alreadyImportedModules[id] = true;\n        }\n      }\n    }\n    for (var _k = 0; _k < modules.length; _k++) {\n      var item = [].concat(modules[_k]);\n      if (dedupe && alreadyImportedModules[item[0]]) {\n        continue;\n      }\n      if (typeof layer !== \"undefined\") {\n        if (typeof item[5] === \"undefined\") {\n          item[5] = layer;\n        } else {\n          item[1] = \"@layer\".concat(item[5].length > 0 ? \" \".concat(item[5]) : \"\", \" {\").concat(item[1], \"}\");\n          item[5] = layer;\n        }\n      }\n      if (media) {\n        if (!item[2]) {\n          item[2] = media;\n        } else {\n          item[1] = \"@media \".concat(item[2], \" {\").concat(item[1], \"}\");\n          item[2] = media;\n        }\n      }\n      if (supports) {\n        if (!item[4]) {\n          item[4] = \"\".concat(supports);\n        } else {\n          item[1] = \"@supports (\".concat(item[4], \") {\").concat(item[1], \"}\");\n          item[4] = supports;\n        }\n      }\n      list.push(item);\n    }\n  };\n  return list;\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/css-loader/dist/runtime/api.js?\n}");

/***/ },

/***/ "./node_modules/css-loader/dist/runtime/noSourceMaps.js"
/*!**************************************************************!*\
  !*** ./node_modules/css-loader/dist/runtime/noSourceMaps.js ***!
  \**************************************************************/
(module) {

eval("{\n\nmodule.exports = function (i) {\n  return i[1];\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/css-loader/dist/runtime/noSourceMaps.js?\n}");

/***/ },

/***/ "./src/styles.css"
/*!************************!*\
  !*** ./src/styles.css ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js */ \"./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleDomAPI.js */ \"./node_modules/style-loader/dist/runtime/styleDomAPI.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertBySelector.js */ \"./node_modules/style-loader/dist/runtime/insertBySelector.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js */ \"./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/insertStyleElement.js */ \"./node_modules/style-loader/dist/runtime/insertStyleElement.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4__);\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! !../node_modules/style-loader/dist/runtime/styleTagTransform.js */ \"./node_modules/style-loader/dist/runtime/styleTagTransform.js\");\n/* harmony import */ var _node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5__);\n/* harmony import */ var _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! !!../node_modules/css-loader/dist/cjs.js!./styles.css */ \"./node_modules/css-loader/dist/cjs.js!./src/styles.css\");\n\n      \n      \n      \n      \n      \n      \n      \n      \n      \n\nvar options = {};\n\noptions.styleTagTransform = (_node_modules_style_loader_dist_runtime_styleTagTransform_js__WEBPACK_IMPORTED_MODULE_5___default());\noptions.setAttributes = (_node_modules_style_loader_dist_runtime_setAttributesWithoutAttributes_js__WEBPACK_IMPORTED_MODULE_3___default());\noptions.insert = _node_modules_style_loader_dist_runtime_insertBySelector_js__WEBPACK_IMPORTED_MODULE_2___default().bind(null, \"head\");\noptions.domAPI = (_node_modules_style_loader_dist_runtime_styleDomAPI_js__WEBPACK_IMPORTED_MODULE_1___default());\noptions.insertStyleElement = (_node_modules_style_loader_dist_runtime_insertStyleElement_js__WEBPACK_IMPORTED_MODULE_4___default());\n\nvar update = _node_modules_style_loader_dist_runtime_injectStylesIntoStyleTag_js__WEBPACK_IMPORTED_MODULE_0___default()(_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"], options);\n\n\n\n\n       /* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (_node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"] && _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals ? _node_modules_css_loader_dist_cjs_js_styles_css__WEBPACK_IMPORTED_MODULE_6__[\"default\"].locals : undefined);\n\n\n//# sourceURL=webpack://restaurant-page/./src/styles.css?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js"
/*!****************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js ***!
  \****************************************************************************/
(module) {

eval("{\n\nvar stylesInDOM = [];\nfunction getIndexByIdentifier(identifier) {\n  var result = -1;\n  for (var i = 0; i < stylesInDOM.length; i++) {\n    if (stylesInDOM[i].identifier === identifier) {\n      result = i;\n      break;\n    }\n  }\n  return result;\n}\nfunction modulesToDom(list, options) {\n  var idCountMap = {};\n  var identifiers = [];\n  for (var i = 0; i < list.length; i++) {\n    var item = list[i];\n    var id = options.base ? item[0] + options.base : item[0];\n    var count = idCountMap[id] || 0;\n    var identifier = \"\".concat(id, \" \").concat(count);\n    idCountMap[id] = count + 1;\n    var indexByIdentifier = getIndexByIdentifier(identifier);\n    var obj = {\n      css: item[1],\n      media: item[2],\n      sourceMap: item[3],\n      supports: item[4],\n      layer: item[5]\n    };\n    if (indexByIdentifier !== -1) {\n      stylesInDOM[indexByIdentifier].references++;\n      stylesInDOM[indexByIdentifier].updater(obj);\n    } else {\n      var updater = addElementStyle(obj, options);\n      options.byIndex = i;\n      stylesInDOM.splice(i, 0, {\n        identifier: identifier,\n        updater: updater,\n        references: 1\n      });\n    }\n    identifiers.push(identifier);\n  }\n  return identifiers;\n}\nfunction addElementStyle(obj, options) {\n  var api = options.domAPI(options);\n  api.update(obj);\n  var updater = function updater(newObj) {\n    if (newObj) {\n      if (newObj.css === obj.css && newObj.media === obj.media && newObj.sourceMap === obj.sourceMap && newObj.supports === obj.supports && newObj.layer === obj.layer) {\n        return;\n      }\n      api.update(obj = newObj);\n    } else {\n      api.remove();\n    }\n  };\n  return updater;\n}\nmodule.exports = function (list, options) {\n  options = options || {};\n  list = list || [];\n  var lastIdentifiers = modulesToDom(list, options);\n  return function update(newList) {\n    newList = newList || [];\n    for (var i = 0; i < lastIdentifiers.length; i++) {\n      var identifier = lastIdentifiers[i];\n      var index = getIndexByIdentifier(identifier);\n      stylesInDOM[index].references--;\n    }\n    var newLastIdentifiers = modulesToDom(newList, options);\n    for (var _i = 0; _i < lastIdentifiers.length; _i++) {\n      var _identifier = lastIdentifiers[_i];\n      var _index = getIndexByIdentifier(_identifier);\n      if (stylesInDOM[_index].references === 0) {\n        stylesInDOM[_index].updater();\n        stylesInDOM.splice(_index, 1);\n      }\n    }\n    lastIdentifiers = newLastIdentifiers;\n  };\n};\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/injectStylesIntoStyleTag.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertBySelector.js"
/*!********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertBySelector.js ***!
  \********************************************************************/
(module) {

eval("{\n\nvar memo = {};\n\n/* istanbul ignore next  */\nfunction getTarget(target) {\n  if (typeof memo[target] === \"undefined\") {\n    var styleTarget = document.querySelector(target);\n\n    // Special case to return head of iframe instead of iframe itself\n    if (window.HTMLIFrameElement && styleTarget instanceof window.HTMLIFrameElement) {\n      try {\n        // This will throw an exception if access to iframe is blocked\n        // due to cross-origin restrictions\n        styleTarget = styleTarget.contentDocument.head;\n      } catch (e) {\n        // istanbul ignore next\n        styleTarget = null;\n      }\n    }\n    memo[target] = styleTarget;\n  }\n  return memo[target];\n}\n\n/* istanbul ignore next  */\nfunction insertBySelector(insert, style) {\n  var target = getTarget(insert);\n  if (!target) {\n    throw new Error(\"Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.\");\n  }\n  target.appendChild(style);\n}\nmodule.exports = insertBySelector;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/insertBySelector.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/insertStyleElement.js"
/*!**********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/insertStyleElement.js ***!
  \**********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction insertStyleElement(options) {\n  var element = document.createElement(\"style\");\n  options.setAttributes(element, options.attributes);\n  options.insert(element, options.options);\n  return element;\n}\nmodule.exports = insertStyleElement;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/insertStyleElement.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js"
/*!**********************************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js ***!
  \**********************************************************************************/
(module, __unused_webpack_exports, __webpack_require__) {

eval("{\n\n/* istanbul ignore next  */\nfunction setAttributesWithoutAttributes(styleElement) {\n  var nonce =  true ? __webpack_require__.nc : 0;\n  if (nonce) {\n    styleElement.setAttribute(\"nonce\", nonce);\n  }\n}\nmodule.exports = setAttributesWithoutAttributes;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/setAttributesWithoutAttributes.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleDomAPI.js"
/*!***************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleDomAPI.js ***!
  \***************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction apply(styleElement, options, obj) {\n  var css = \"\";\n  if (obj.supports) {\n    css += \"@supports (\".concat(obj.supports, \") {\");\n  }\n  if (obj.media) {\n    css += \"@media \".concat(obj.media, \" {\");\n  }\n  var needLayer = typeof obj.layer !== \"undefined\";\n  if (needLayer) {\n    css += \"@layer\".concat(obj.layer.length > 0 ? \" \".concat(obj.layer) : \"\", \" {\");\n  }\n  css += obj.css;\n  if (needLayer) {\n    css += \"}\";\n  }\n  if (obj.media) {\n    css += \"}\";\n  }\n  if (obj.supports) {\n    css += \"}\";\n  }\n  var sourceMap = obj.sourceMap;\n  if (sourceMap && typeof btoa !== \"undefined\") {\n    css += \"\\n/*# sourceMappingURL=data:application/json;base64,\".concat(btoa(unescape(encodeURIComponent(JSON.stringify(sourceMap)))), \" */\");\n  }\n\n  // For old IE\n  /* istanbul ignore if  */\n  options.styleTagTransform(css, styleElement, options.options);\n}\nfunction removeStyleElement(styleElement) {\n  // istanbul ignore if\n  if (styleElement.parentNode === null) {\n    return false;\n  }\n  styleElement.parentNode.removeChild(styleElement);\n}\n\n/* istanbul ignore next  */\nfunction domAPI(options) {\n  if (typeof document === \"undefined\") {\n    return {\n      update: function update() {},\n      remove: function remove() {}\n    };\n  }\n  var styleElement = options.insertStyleElement(options);\n  return {\n    update: function update(obj) {\n      apply(styleElement, options, obj);\n    },\n    remove: function remove() {\n      removeStyleElement(styleElement);\n    }\n  };\n}\nmodule.exports = domAPI;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/styleDomAPI.js?\n}");

/***/ },

/***/ "./node_modules/style-loader/dist/runtime/styleTagTransform.js"
/*!*********************************************************************!*\
  !*** ./node_modules/style-loader/dist/runtime/styleTagTransform.js ***!
  \*********************************************************************/
(module) {

eval("{\n\n/* istanbul ignore next  */\nfunction styleTagTransform(css, styleElement) {\n  if (styleElement.styleSheet) {\n    styleElement.styleSheet.cssText = css;\n  } else {\n    while (styleElement.firstChild) {\n      styleElement.removeChild(styleElement.firstChild);\n    }\n    styleElement.appendChild(document.createTextNode(css));\n  }\n}\nmodule.exports = styleTagTransform;\n\n//# sourceURL=webpack://restaurant-page/./node_modules/style-loader/dist/runtime/styleTagTransform.js?\n}");

/***/ },

/***/ "./src/api.js"
/*!********************!*\
  !*** ./src/api.js ***!
  \********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   api: () => (/* binding */ api)\n/* harmony export */ });\nconst api = (() => {\r\n    const getMeals = async () => {\r\n        const response = await fetch(\"https://www.themealdb.com/api/json/v1/1/filter.php?a=Japanese\");\r\n        const data = await response.json();\r\n        console.log(data);\r\n        return data.meals;\r\n    }\r\n\r\n    return {\r\n        getMeals\r\n    }\r\n})()\r\n\r\n\n\n//# sourceURL=webpack://restaurant-page/./src/api.js?\n}");

/***/ },

/***/ "./src/contact.js"
/*!************************!*\
  !*** ./src/contact.js ***!
  \************************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   contact: () => (/* binding */ contact)\n/* harmony export */ });\nconst contact = (() => {\r\n    const renderContactIntroduction = () => {\r\n        const div = document.createElement(\"div\");\r\n        div.setAttribute(\"class\", \"contactIntroduction\");\r\n        div.innerHTML = `\r\n            <h3 class=\"presentation\">Get in touch</h3>\r\n            <h1 class=\"title\">We'd love to hear from you</h1> \r\n            <p>Reservations, private events or simply a question — we are always happy to help.</p>\r\n        `;\r\n\r\n        document.querySelector(\"#content\").appendChild(div);\r\n    }\r\n\r\n    const renderCards = () => {\r\n        const div = document.createElement(\"div\");\r\n        div.setAttribute(\"class\", \"cards\");\r\n        div.innerHTML = `\r\n            <div class=\"item\">\r\n                <h3>Address</h3>\r\n                <p>142 Blossom Street, New York</p>\r\n                <p>ニューヨーク</p>\r\n            </div>\r\n            <div class=\"item\">\r\n                <h3>Hours</h3>\r\n                <p>Mon - Fri: 12pm - 10pm</p>\r\n                <p>営業時間</p>\r\n            </div>\r\n            <div class=\"item\">\r\n                <h3>Phone</h3>\r\n                <p>+1 (212) 555-0198</p>\r\n                <p>お電話</p>\r\n            </div>\r\n            <div class=\"item\">\r\n                <h3>Email</h3>\r\n                <p>hello@sakura-nyc.com</p>\r\n                <p>メール</p>\r\n            </div>\r\n        `;\r\n        document.querySelector(\"#content\").appendChild(div);\r\n    }\r\n\r\n    const renderForms = () => {\r\n        const div = document.createElement(\"div\");\r\n        div.setAttribute(\"class\", \"forms\");\r\n        div.innerHTML = `\r\n            <h3>Send us a message</h3>\r\n            <form>\r\n                <label>Name</label>\r\n                <input type=\"text\" id=\"name\" required>\r\n\r\n                <label>Email</label>\r\n                <input type=\"email\" id=\"email\" required>\r\n\r\n                <label>Subject</label>\r\n                <select id=\"subject\" name=\"subject\">\r\n                    <option value=\"reservation\">Table reservation</option>\r\n                    <option value=\"event\">Private event</option>\r\n                    <option value=\"enquiry\">General enquiry</option>\r\n                </select>\r\n\r\n                <label>Guests</label>\r\n                <input type=\"number\" id=\"guests\" name=\"guests\" placeholder=\"2\" min=\"1\" max=\"20\" />\r\n                \r\n                <label>Message</label>\r\n                <input type=\"text\" id=\"message\" required>\r\n                <button id=\"sendButton\">Send</button>\r\n            </form>\r\n        `;\r\n\r\n        document.querySelector(\"#content\").appendChild(div);\r\n    }\r\n\r\n    const render = () => {\r\n        renderContactIntroduction();\r\n        renderCards();\r\n        renderForms();\r\n    }\r\n\r\n    return {\r\n        render\r\n    }\r\n})()\r\n\r\n\n\n//# sourceURL=webpack://restaurant-page/./src/contact.js?\n}");

/***/ },

/***/ "./src/home.js"
/*!*********************!*\
  !*** ./src/home.js ***!
  \*********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   home: () => (/* binding */ home)\n/* harmony export */ });\n/* harmony import */ var _api_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./api.js */ \"./src/api.js\");\n\r\n\r\nconst home = (() => {\r\n    const renderIntroduction = () => {\r\n        const div = document.createElement(\"div\");\r\n        div.setAttribute(\"class\", \"introduction\");\r\n        div.innerHTML = `\r\n            <h3 class=\"presentation\">Authentic Japanese Cuisine</h3>\r\n            <h1 class=\"title\">Where every dish tells a story</h1> \r\n            <h3 class=\"slogan\">一期一会</h2> \r\n            <p>Rooted in tradition, refined with care. Each plate is crafted with seasonal ingredients and generations of technique.</p>\r\n            <button id=\"reservationButton\">Reserve a table</button>\r\n        `;\r\n\r\n        document.querySelector(\"#content\").appendChild(div);\r\n    }\r\n\r\n    const renderMenuDescription = () => {\r\n        const div = document.createElement(\"div\");\r\n        div.setAttribute(\"class\", \"menuDescription\");\r\n        div.innerHTML = `\r\n            <h3 class=\"presentation\">Our menu</h3>\r\n            <h2 class=\"title\">Chef's selections</h1> \r\n            <p>おすすめ料理</p>\r\n        `;\r\n\r\n        document.querySelector(\"#content\").appendChild(div);\r\n    }\r\n\r\n    const renderMenuItems = async () => {\r\n        const meals = await _api_js__WEBPACK_IMPORTED_MODULE_0__.api.getMeals();\r\n        const container = document.createElement(\"div\");\r\n        container.setAttribute(\"class\", \"menuCards\");\r\n        \r\n        for(let i = 0; i < meals.length - 1; i++) {\r\n            const card = document.createElement(\"div\");\r\n            card.setAttribute(\"class\", \"item\");\r\n            card.innerHTML = `\r\n                <img src=\"${meals[i].strMealThumb}\" />\r\n                <h3 class=\"title\">${meals[i].strMeal}</h3>\r\n            `;\r\n\r\n            container.appendChild(card);\r\n        }\r\n\r\n        document.querySelector(\"#content\").appendChild(container);\r\n    }\r\n\r\n    const render = () => {\r\n        renderIntroduction();\r\n        renderMenuDescription();\r\n        renderMenuItems();\r\n    }\r\n\r\n    return {\r\n        render\r\n    }\r\n})()\r\n\r\n\n\n//# sourceURL=webpack://restaurant-page/./src/home.js?\n}");

/***/ },

/***/ "./src/script.js"
/*!***********************!*\
  !*** ./src/script.js ***!
  \***********************/
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _home_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./home.js */ \"./src/home.js\");\n/* harmony import */ var _contact_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./contact.js */ \"./src/contact.js\");\n/* harmony import */ var _styles_css__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./styles.css */ \"./src/styles.css\");\n\r\n\r\n\r\n\r\nconst content = document.querySelector(\"#content\");\r\nconst homeLink = document.querySelector(\"#homeLink\");\r\nconst contactLink= document.querySelector(\"#contactLink\");\r\n\r\n_home_js__WEBPACK_IMPORTED_MODULE_0__.home.render();\r\n\r\nhomeLink.addEventListener(\"click\", () => {\r\n    content.innerHTML = \"\";\r\n    _home_js__WEBPACK_IMPORTED_MODULE_0__.home.render();\r\n})\r\n\r\ncontactLink.addEventListener(\"click\", () => {\r\n    content.innerHTML = \"\";\r\n    _contact_js__WEBPACK_IMPORTED_MODULE_1__.contact.render();\r\n})\r\n\n\n//# sourceURL=webpack://restaurant-page/./src/script.js?\n}");

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			id: moduleId,
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		if (!(moduleId in __webpack_modules__)) {
/******/ 			delete __webpack_module_cache__[moduleId];
/******/ 			var e = new Error("Cannot find module '" + moduleId + "'");
/******/ 			e.code = 'MODULE_NOT_FOUND';
/******/ 			throw e;
/******/ 		}
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/nonce */
/******/ 	(() => {
/******/ 		__webpack_require__.nc = undefined;
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/script.js");
/******/ 	
/******/ })()
;