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

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _ongoing_project_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ongoing_project.js */ \"./src/ongoing_project.js\");\n/* harmony import */ var _side_nav_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./side_nav.js */ \"./src/side_nav.js\");\nconst openSideNav = document.querySelector(\"#open-sidenav\");\nconst closeSideNav = document.querySelector(\"#close-sidenav\");\n\n\n\n\nif(_ongoing_project_js__WEBPACK_IMPORTED_MODULE_0__.ongoingProjectStatus.ongoingProjectData == false) {\n    _ongoing_project_js__WEBPACK_IMPORTED_MODULE_0__.ongoingProjectStatus.noProject();\n}\n\nopenSideNav.addEventListener(\"click\", _side_nav_js__WEBPACK_IMPORTED_MODULE_1__.sideNavFunction.open);\ncloseSideNav.addEventListener(\"click\", _side_nav_js__WEBPACK_IMPORTED_MODULE_1__.sideNavFunction.close);\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7O0FBQUE7QUFDQTs7QUFFNEQ7QUFDWjs7QUFFaEQsR0FBRyxxRUFBb0I7QUFDdkIsSUFBSSxxRUFBb0I7QUFDeEI7O0FBRUEsc0NBQXNDLHlEQUFlO0FBQ3JELHVDQUF1Qyx5REFBZSIsInNvdXJjZXMiOlsid2VicGFjazovL3RvZG8tbGlzdC8uL3NyYy9pbmRleC5qcz84M2Y1Il0sInNvdXJjZXNDb250ZW50IjpbImNvbnN0IG9wZW5TaWRlTmF2ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNvcGVuLXNpZGVuYXZcIik7XG5jb25zdCBjbG9zZVNpZGVOYXYgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI2Nsb3NlLXNpZGVuYXZcIik7XG5cbmltcG9ydCB7IG9uZ29pbmdQcm9qZWN0U3RhdHVzIH0gZnJvbSBcIi4vb25nb2luZ19wcm9qZWN0LmpzXCI7XG5pbXBvcnQgeyBzaWRlTmF2RnVuY3Rpb24gfSBmcm9tIFwiLi9zaWRlX25hdi5qc1wiO1xuXG5pZihvbmdvaW5nUHJvamVjdFN0YXR1cy5vbmdvaW5nUHJvamVjdERhdGEgPT0gZmFsc2UpIHtcbiAgICBvbmdvaW5nUHJvamVjdFN0YXR1cy5ub1Byb2plY3QoKTtcbn1cblxub3BlblNpZGVOYXYuYWRkRXZlbnRMaXN0ZW5lcihcImNsaWNrXCIsIHNpZGVOYXZGdW5jdGlvbi5vcGVuKTtcbmNsb3NlU2lkZU5hdi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgc2lkZU5hdkZ1bmN0aW9uLmNsb3NlKTtcblxuIl0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ },

/***/ "./src/ongoing_project.js"
/*!********************************!*\
  !*** ./src/ongoing_project.js ***!
  \********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   ongoingProjectStatus: () => (/* binding */ ongoingProjectStatus)\n/* harmony export */ });\nconst ongoingProjectStatus = (() => {\n\n    const ongoingProjectData = false;\n\n    const noProject = function(){\n        const content = document.querySelector(\"#content\");\n        content.textContent = \"Currently there is no project!\";\n    }\n\n    return {ongoingProjectData, noProject}\n\n})();//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvb25nb2luZ19wcm9qZWN0LmpzIiwibWFwcGluZ3MiOiI7Ozs7QUFBTzs7QUFFUDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSxZQUFZOztBQUVaLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly90b2RvLWxpc3QvLi9zcmMvb25nb2luZ19wcm9qZWN0LmpzPzBkYWYiXSwic291cmNlc0NvbnRlbnQiOlsiZXhwb3J0IGNvbnN0IG9uZ29pbmdQcm9qZWN0U3RhdHVzID0gKCgpID0+IHtcblxuICAgIGNvbnN0IG9uZ29pbmdQcm9qZWN0RGF0YSA9IGZhbHNlO1xuXG4gICAgY29uc3Qgbm9Qcm9qZWN0ID0gZnVuY3Rpb24oKXtcbiAgICAgICAgY29uc3QgY29udGVudCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjY29udGVudFwiKTtcbiAgICAgICAgY29udGVudC50ZXh0Q29udGVudCA9IFwiQ3VycmVudGx5IHRoZXJlIGlzIG5vIHByb2plY3QhXCI7XG4gICAgfVxuXG4gICAgcmV0dXJuIHtvbmdvaW5nUHJvamVjdERhdGEsIG5vUHJvamVjdH1cblxufSkoKTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/ongoing_project.js\n\n}");

/***/ },

/***/ "./src/side_nav.js"
/*!*************************!*\
  !*** ./src/side_nav.js ***!
  \*************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   sideNavFunction: () => (/* binding */ sideNavFunction)\n/* harmony export */ });\nconst sideNav = document.querySelector(\"#sidenav\");\n\nconst sideNavFunction = (() => {\n    function open() {\n        sideNav.style.width = \"250px\";\n    };\n    function close() {\n        sideNav.style.width = \"0px\";\n    };\n\n    return {open, close};\n})();//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvc2lkZV9uYXYuanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFBOztBQUVPO0FBQ1A7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLFlBQVk7QUFDWixDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vc3JjL3NpZGVfbmF2LmpzP2JlOTUiXSwic291cmNlc0NvbnRlbnQiOlsiY29uc3Qgc2lkZU5hdiA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjc2lkZW5hdlwiKTtcblxuZXhwb3J0IGNvbnN0IHNpZGVOYXZGdW5jdGlvbiA9ICgoKSA9PiB7XG4gICAgZnVuY3Rpb24gb3BlbigpIHtcbiAgICAgICAgc2lkZU5hdi5zdHlsZS53aWR0aCA9IFwiMjUwcHhcIjtcbiAgICB9O1xuICAgIGZ1bmN0aW9uIGNsb3NlKCkge1xuICAgICAgICBzaWRlTmF2LnN0eWxlLndpZHRoID0gXCIwcHhcIjtcbiAgICB9O1xuXG4gICAgcmV0dXJuIHtvcGVuLCBjbG9zZX07XG59KSgpOyJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/side_nav.js\n\n}");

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