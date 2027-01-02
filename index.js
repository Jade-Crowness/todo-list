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

/***/ "./src/completed_project.js"
/*!**********************************!*\
  !*** ./src/completed_project.js ***!
  \**********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   completedProjectStatus: () => (/* binding */ completedProjectStatus)\n/* harmony export */ });\nconst completedProjectStatus = (() => {\n\n    const completedProjectData = false;\n\n    const getProject = function(){\n        const content = document.querySelector(\"#content\");\n        if(completedProjectData === false) {\n            content.textContent = \"Currently there is no completed project!\";\n        }\n    }\n\n    return {completedProjectData, getProject}\n\n})();//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvY29tcGxldGVkX3Byb2plY3QuanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFPOztBQUVQOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQTs7QUFFQSxZQUFZOztBQUVaLENBQUMiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly90b2RvLWxpc3QvLi9zcmMvY29tcGxldGVkX3Byb2plY3QuanM/OGNlMSJdLCJzb3VyY2VzQ29udGVudCI6WyJleHBvcnQgY29uc3QgY29tcGxldGVkUHJvamVjdFN0YXR1cyA9ICgoKSA9PiB7XG5cbiAgICBjb25zdCBjb21wbGV0ZWRQcm9qZWN0RGF0YSA9IGZhbHNlO1xuXG4gICAgY29uc3QgZ2V0UHJvamVjdCA9IGZ1bmN0aW9uKCl7XG4gICAgICAgIGNvbnN0IGNvbnRlbnQgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI2NvbnRlbnRcIik7XG4gICAgICAgIGlmKGNvbXBsZXRlZFByb2plY3REYXRhID09PSBmYWxzZSkge1xuICAgICAgICAgICAgY29udGVudC50ZXh0Q29udGVudCA9IFwiQ3VycmVudGx5IHRoZXJlIGlzIG5vIGNvbXBsZXRlZCBwcm9qZWN0IVwiO1xuICAgICAgICB9XG4gICAgfVxuXG4gICAgcmV0dXJuIHtjb21wbGV0ZWRQcm9qZWN0RGF0YSwgZ2V0UHJvamVjdH1cblxufSkoKTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/completed_project.js\n\n}");

/***/ },

/***/ "./src/index.js"
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _ongoing_project_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./ongoing_project.js */ \"./src/ongoing_project.js\");\n/* harmony import */ var _completed_project_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./completed_project.js */ \"./src/completed_project.js\");\n/* harmony import */ var _upcoming_project_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./upcoming_project.js */ \"./src/upcoming_project.js\");\n/* harmony import */ var _side_nav_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./side_nav.js */ \"./src/side_nav.js\");\nconst openSideNav = document.querySelector(\"#open-sidenav\");\nconst closeSideNav = document.querySelector(\"#close-sidenav\");\nconst ongoingProject = document.querySelector(\"#ongoing-project\");\nconst completedProject = document.querySelector(\"#completed-project\");\nconst upcomingProject = document.querySelector(\"#upcoming-project\");\n\n\n\n\n\n\nlet currentProjectPage = \"ongoing\";\n\nif(currentProjectPage === \"ongoing\"){\n    ongoingProject.classList.add(\"current-project-page\")\n    _ongoing_project_js__WEBPACK_IMPORTED_MODULE_0__.ongoingProjectStatus.getProject();\n} \n\nongoingProject.addEventListener(\"click\", function(){\n    completedProject.classList.remove(\"current-project-page\");\n    upcomingProject.classList.remove(\"current-project-page\");\n    ongoingProject.classList.add(\"current-project-page\");\n    currentProjectPage = \"ongoing\";\n    _ongoing_project_js__WEBPACK_IMPORTED_MODULE_0__.ongoingProjectStatus.getProject()\n})\n\ncompletedProject.addEventListener(\"click\", function() {\n    ongoingProject.classList.remove(\"current-project-page\");\n    upcomingProject.classList.remove(\"current-project-page\");\n    completedProject.classList.add(\"current-project-page\");\n    currentProjectPage = \"completed\";\n    _completed_project_js__WEBPACK_IMPORTED_MODULE_1__.completedProjectStatus.getProject();\n})\n\nupcomingProject.addEventListener(\"click\", function() {\n    ongoingProject.classList.remove(\"current-project-page\");\n    completedProject.classList.remove(\"current-project-page\");\n    upcomingProject.classList.add(\"current-project-page\");\n    currentProjectPage = \"upcoming\";\n    _upcoming_project_js__WEBPACK_IMPORTED_MODULE_2__.upcomingProjectStatus.getProject();\n})\n\nopenSideNav.addEventListener(\"click\", _side_nav_js__WEBPACK_IMPORTED_MODULE_3__.sideNavFunction.open);\ncloseSideNav.addEventListener(\"click\", _side_nav_js__WEBPACK_IMPORTED_MODULE_3__.sideNavFunction.close);\n\n//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvaW5kZXguanMiLCJtYXBwaW5ncyI6Ijs7Ozs7QUFBQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUU0RDtBQUNJO0FBQ0Y7QUFDZDs7QUFFaEQ7O0FBRUE7QUFDQTtBQUNBLElBQUkscUVBQW9CO0FBQ3hCOztBQUVBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxJQUFJLHFFQUFvQjtBQUN4QixDQUFDOztBQUVEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxJQUFJLHlFQUFzQjtBQUMxQixDQUFDOztBQUVEO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7QUFDQSxJQUFJLHVFQUFxQjtBQUN6QixDQUFDOztBQUVELHNDQUFzQyx5REFBZTtBQUNyRCx1Q0FBdUMseURBQWUiLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly90b2RvLWxpc3QvLi9zcmMvaW5kZXguanM/ODNmNSJdLCJzb3VyY2VzQ29udGVudCI6WyJjb25zdCBvcGVuU2lkZU5hdiA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjb3Blbi1zaWRlbmF2XCIpO1xuY29uc3QgY2xvc2VTaWRlTmF2ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNjbG9zZS1zaWRlbmF2XCIpO1xuY29uc3Qgb25nb2luZ1Byb2plY3QgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI29uZ29pbmctcHJvamVjdFwiKTtcbmNvbnN0IGNvbXBsZXRlZFByb2plY3QgPSBkb2N1bWVudC5xdWVyeVNlbGVjdG9yKFwiI2NvbXBsZXRlZC1wcm9qZWN0XCIpO1xuY29uc3QgdXBjb21pbmdQcm9qZWN0ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiN1cGNvbWluZy1wcm9qZWN0XCIpO1xuXG5pbXBvcnQgeyBvbmdvaW5nUHJvamVjdFN0YXR1cyB9IGZyb20gXCIuL29uZ29pbmdfcHJvamVjdC5qc1wiO1xuaW1wb3J0IHsgY29tcGxldGVkUHJvamVjdFN0YXR1cyB9IGZyb20gXCIuL2NvbXBsZXRlZF9wcm9qZWN0LmpzXCI7XG5pbXBvcnQgeyB1cGNvbWluZ1Byb2plY3RTdGF0dXMgfSBmcm9tIFwiLi91cGNvbWluZ19wcm9qZWN0LmpzXCI7XG5pbXBvcnQgeyBzaWRlTmF2RnVuY3Rpb24gfSBmcm9tIFwiLi9zaWRlX25hdi5qc1wiO1xuXG5sZXQgY3VycmVudFByb2plY3RQYWdlID0gXCJvbmdvaW5nXCI7XG5cbmlmKGN1cnJlbnRQcm9qZWN0UGFnZSA9PT0gXCJvbmdvaW5nXCIpe1xuICAgIG9uZ29pbmdQcm9qZWN0LmNsYXNzTGlzdC5hZGQoXCJjdXJyZW50LXByb2plY3QtcGFnZVwiKVxuICAgIG9uZ29pbmdQcm9qZWN0U3RhdHVzLmdldFByb2plY3QoKTtcbn0gXG5cbm9uZ29pbmdQcm9qZWN0LmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCBmdW5jdGlvbigpe1xuICAgIGNvbXBsZXRlZFByb2plY3QuY2xhc3NMaXN0LnJlbW92ZShcImN1cnJlbnQtcHJvamVjdC1wYWdlXCIpO1xuICAgIHVwY29taW5nUHJvamVjdC5jbGFzc0xpc3QucmVtb3ZlKFwiY3VycmVudC1wcm9qZWN0LXBhZ2VcIik7XG4gICAgb25nb2luZ1Byb2plY3QuY2xhc3NMaXN0LmFkZChcImN1cnJlbnQtcHJvamVjdC1wYWdlXCIpO1xuICAgIGN1cnJlbnRQcm9qZWN0UGFnZSA9IFwib25nb2luZ1wiO1xuICAgIG9uZ29pbmdQcm9qZWN0U3RhdHVzLmdldFByb2plY3QoKVxufSlcblxuY29tcGxldGVkUHJvamVjdC5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgZnVuY3Rpb24oKSB7XG4gICAgb25nb2luZ1Byb2plY3QuY2xhc3NMaXN0LnJlbW92ZShcImN1cnJlbnQtcHJvamVjdC1wYWdlXCIpO1xuICAgIHVwY29taW5nUHJvamVjdC5jbGFzc0xpc3QucmVtb3ZlKFwiY3VycmVudC1wcm9qZWN0LXBhZ2VcIik7XG4gICAgY29tcGxldGVkUHJvamVjdC5jbGFzc0xpc3QuYWRkKFwiY3VycmVudC1wcm9qZWN0LXBhZ2VcIik7XG4gICAgY3VycmVudFByb2plY3RQYWdlID0gXCJjb21wbGV0ZWRcIjtcbiAgICBjb21wbGV0ZWRQcm9qZWN0U3RhdHVzLmdldFByb2plY3QoKTtcbn0pXG5cbnVwY29taW5nUHJvamVjdC5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgZnVuY3Rpb24oKSB7XG4gICAgb25nb2luZ1Byb2plY3QuY2xhc3NMaXN0LnJlbW92ZShcImN1cnJlbnQtcHJvamVjdC1wYWdlXCIpO1xuICAgIGNvbXBsZXRlZFByb2plY3QuY2xhc3NMaXN0LnJlbW92ZShcImN1cnJlbnQtcHJvamVjdC1wYWdlXCIpO1xuICAgIHVwY29taW5nUHJvamVjdC5jbGFzc0xpc3QuYWRkKFwiY3VycmVudC1wcm9qZWN0LXBhZ2VcIik7XG4gICAgY3VycmVudFByb2plY3RQYWdlID0gXCJ1cGNvbWluZ1wiO1xuICAgIHVwY29taW5nUHJvamVjdFN0YXR1cy5nZXRQcm9qZWN0KCk7XG59KVxuXG5vcGVuU2lkZU5hdi5hZGRFdmVudExpc3RlbmVyKFwiY2xpY2tcIiwgc2lkZU5hdkZ1bmN0aW9uLm9wZW4pO1xuY2xvc2VTaWRlTmF2LmFkZEV2ZW50TGlzdGVuZXIoXCJjbGlja1wiLCBzaWRlTmF2RnVuY3Rpb24uY2xvc2UpO1xuXG4iXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/index.js\n\n}");

/***/ },

/***/ "./src/ongoing_project.js"
/*!********************************!*\
  !*** ./src/ongoing_project.js ***!
  \********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   ongoingProjectStatus: () => (/* binding */ ongoingProjectStatus)\n/* harmony export */ });\nconst ongoingProjectStatus = (() => {\n\n    const ongoingProjectData = false;\n\n    const getProject = function(){\n        const content = document.querySelector(\"#content\");\n        if(ongoingProjectData === false){\n            content.textContent = \"Currently there is no ongoing project!\";\n        }\n    }\n\n    return {ongoingProjectData, getProject}\n\n})();//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvb25nb2luZ19wcm9qZWN0LmpzIiwibWFwcGluZ3MiOiI7Ozs7QUFBTzs7QUFFUDs7QUFFQTtBQUNBO0FBQ0E7QUFDQTtBQUNBO0FBQ0E7O0FBRUEsWUFBWTs7QUFFWixDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vc3JjL29uZ29pbmdfcHJvamVjdC5qcz8wZGFmIl0sInNvdXJjZXNDb250ZW50IjpbImV4cG9ydCBjb25zdCBvbmdvaW5nUHJvamVjdFN0YXR1cyA9ICgoKSA9PiB7XG5cbiAgICBjb25zdCBvbmdvaW5nUHJvamVjdERhdGEgPSBmYWxzZTtcblxuICAgIGNvbnN0IGdldFByb2plY3QgPSBmdW5jdGlvbigpe1xuICAgICAgICBjb25zdCBjb250ZW50ID0gZG9jdW1lbnQucXVlcnlTZWxlY3RvcihcIiNjb250ZW50XCIpO1xuICAgICAgICBpZihvbmdvaW5nUHJvamVjdERhdGEgPT09IGZhbHNlKXtcbiAgICAgICAgICAgIGNvbnRlbnQudGV4dENvbnRlbnQgPSBcIkN1cnJlbnRseSB0aGVyZSBpcyBubyBvbmdvaW5nIHByb2plY3QhXCI7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4ge29uZ29pbmdQcm9qZWN0RGF0YSwgZ2V0UHJvamVjdH1cblxufSkoKTsiXSwibmFtZXMiOltdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./src/ongoing_project.js\n\n}");

/***/ },

/***/ "./src/side_nav.js"
/*!*************************!*\
  !*** ./src/side_nav.js ***!
  \*************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   sideNavFunction: () => (/* binding */ sideNavFunction)\n/* harmony export */ });\nconst sideNav = document.querySelector(\"#sidenav\");\n\nconst sideNavFunction = (() => {\n    function open() {\n        sideNav.style.width = \"250px\";\n    };\n    function close() {\n        sideNav.style.width = \"0px\";\n    };\n\n    return {open, close};\n})();//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvc2lkZV9uYXYuanMiLCJtYXBwaW5ncyI6Ijs7OztBQUFBOztBQUVPO0FBQ1A7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLFlBQVk7QUFDWixDQUFDIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vdG9kby1saXN0Ly4vc3JjL3NpZGVfbmF2LmpzP2JlOTUiXSwic291cmNlc0NvbnRlbnQiOlsiY29uc3Qgc2lkZU5hdiA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjc2lkZW5hdlwiKTtcblxuZXhwb3J0IGNvbnN0IHNpZGVOYXZGdW5jdGlvbiA9ICgoKSA9PiB7XG4gICAgZnVuY3Rpb24gb3BlbigpIHtcbiAgICAgICAgc2lkZU5hdi5zdHlsZS53aWR0aCA9IFwiMjUwcHhcIjtcbiAgICB9O1xuICAgIGZ1bmN0aW9uIGNsb3NlKCkge1xuICAgICAgICBzaWRlTmF2LnN0eWxlLndpZHRoID0gXCIwcHhcIjtcbiAgICB9O1xuXG4gICAgcmV0dXJuIHtvcGVuLCBjbG9zZX07XG59KSgpOyJdLCJuYW1lcyI6W10sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./src/side_nav.js\n\n}");

/***/ },

/***/ "./src/upcoming_project.js"
/*!*********************************!*\
  !*** ./src/upcoming_project.js ***!
  \*********************************/
(__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   upcomingProjectStatus: () => (/* binding */ upcomingProjectStatus)\n/* harmony export */ });\nconst upcomingProjectStatus = (() => {\n\n    const upcomingProjectData = false;\n\n    const getProject = function(){\n        const content = document.querySelector(\"#content\");\n        if(upcomingProjectData === false){\n            content.textContent = \"Currently there is no upcoming project!\";\n        }\n    }\n\n    return {upcomingProjectData, getProject}\n\n})();//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9zcmMvdXBjb21pbmdfcHJvamVjdC5qcyIsIm1hcHBpbmdzIjoiOzs7O0FBQU87O0FBRVA7O0FBRUE7QUFDQTtBQUNBO0FBQ0E7QUFDQTtBQUNBOztBQUVBLFlBQVk7O0FBRVosQ0FBQyIsInNvdXJjZXMiOlsid2VicGFjazovL3RvZG8tbGlzdC8uL3NyYy91cGNvbWluZ19wcm9qZWN0LmpzPzFhYmQiXSwic291cmNlc0NvbnRlbnQiOlsiZXhwb3J0IGNvbnN0IHVwY29taW5nUHJvamVjdFN0YXR1cyA9ICgoKSA9PiB7XG5cbiAgICBjb25zdCB1cGNvbWluZ1Byb2plY3REYXRhID0gZmFsc2U7XG5cbiAgICBjb25zdCBnZXRQcm9qZWN0ID0gZnVuY3Rpb24oKXtcbiAgICAgICAgY29uc3QgY29udGVudCA9IGRvY3VtZW50LnF1ZXJ5U2VsZWN0b3IoXCIjY29udGVudFwiKTtcbiAgICAgICAgaWYodXBjb21pbmdQcm9qZWN0RGF0YSA9PT0gZmFsc2Upe1xuICAgICAgICAgICAgY29udGVudC50ZXh0Q29udGVudCA9IFwiQ3VycmVudGx5IHRoZXJlIGlzIG5vIHVwY29taW5nIHByb2plY3QhXCI7XG4gICAgICAgIH1cbiAgICB9XG5cbiAgICByZXR1cm4ge3VwY29taW5nUHJvamVjdERhdGEsIGdldFByb2plY3R9XG5cbn0pKCk7Il0sIm5hbWVzIjpbXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./src/upcoming_project.js\n\n}");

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