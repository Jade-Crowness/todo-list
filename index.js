/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _ongoing_project_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ongoing_project.js */ \"./src/ongoing_project.js\");\n\n\nif(_ongoing_project_js__WEBPACK_IMPORTED_MODULE_0__.ongoingProjectStatus.ongoingProjectData == false) {\n    _ongoing_project_js__WEBPACK_IMPORTED_MODULE_0__.ongoingProjectStatus.noProject();\n}//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7QUFBNEQ7O0FBRTVELEdBQUcscUVBQW9CO0FBQ3ZCLElBQUkscUVBQW9CO0FBQ3hCIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vc3JjL2luZGV4LmpzPzgzZjUiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgb25nb2luZ1Byb2plY3RTdGF0dXMgfSBmcm9tIFwiLi9vbmdvaW5nX3Byb2plY3QuanNcIjtcblxuaWYob25nb2luZ1Byb2plY3RTdGF0dXMub25nb2luZ1Byb2plY3REYXRhID09IGZhbHNlKSB7XG4gICAgb25nb2luZ1Byb2plY3RTdGF0dXMubm9Qcm9qZWN0KCk7XG59Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ },

/***/ "./src/ongoing_project.js"
/*!********************************!*\
  !*** ./src/ongoing_project.js ***!
  \********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   ongoingProjectStatus: () => (/* binding */ ongoingProjectStatus)\n/* harmony export */ });\nconst ongoingProjectStatus = (() => {\n\n    const ongoingProjectData = false;\n\n    const noProject = function(){\n        const content = document.querySelector(\"#content\");\n        content.textContent = \"Currently there is no project!\";\n    }\n\n    return {ongoingProjectData, noProject}\n\n})();//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvb25nb2luZ19wcm9qZWN0LmpzIiwibWFwcGluZ3MiOiI7Ozs7QUFBTzs7QUFFUDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSxZQUFZOztBQUVaLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly90b2RvLWxpc3QvLi9zcmMvb25nb2luZ19wcm9qZWN0LmpzPzBkYWYiXSwic291cmNlc0NvbnRlbnQiOlsiZXhwb3J0IGNvbnN0IG9uZ29pbmdQcm9qZWN0U3RhdHVzID0gKCgpID0+IHtcblxuICAgIGNvbnN0IG9uZ29pbmdQcm9qZWN0RGF0YSA9IGZhbHNlO1xuXG4gICAgY29uc3Qgbm9Qcm9qZWN0ID0gZnVuY3Rpb24oKXtcbiAgICAgICAgY29uc3QgY29udGVudCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjY29udGVudFwiKTtcbiAgICAgICAgY29udGVudC50ZXh0Q29udGVudCA9IFwiQ3VycmVudGx5IHRoZXJlIGlzIG5vIHByb2plY3QhXCI7XG4gICAgfVxuXG4gICAgcmV0dXJuIHtvbmdvaW5nUHJvamVjdERhdGEsIG5vUHJvamVjdH1cblxufSkoKTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/ongoing_project.js\n\n}");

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
/******/ 			// no module.id needed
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
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		for(var key in definition) {
/******/ 			if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 				Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = (exports) => (Object.defineProperties(exports, { [Symbol.toStringTag]: { value: 'Module' }, __esModule: { value: true } }));
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval-source-map devtool is used.
/******/ 	let __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;