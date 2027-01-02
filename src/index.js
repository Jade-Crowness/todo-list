const openSideNav = document.querySelector("#open-sidenav");
const closeSideNav = document.querySelector("#close-sidenav");

import { ongoingProjectStatus } from "./ongoing_project.js";
import { sideNavFunction } from "./side_nav.js";

if(ongoingProjectStatus.ongoingProjectData == false) {
    ongoingProjectStatus.noProject();
}

openSideNav.addEventListener("click", sideNavFunction.open);
closeSideNav.addEventListener("click", sideNavFunction.close);

