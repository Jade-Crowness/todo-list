const openSideNav = document.querySelector("#open-sidenav");
const closeSideNav = document.querySelector("#close-sidenav");
const ongoingProject = document.querySelector("#ongoing-project");
const completedProject = document.querySelector("#completed-project");
const upcomingProject = document.querySelector("#upcoming-project");

import { ongoingProjectStatus } from "./ongoing_project.js";
import { completedProjectStatus } from "./completed_project.js";
import { upcomingProjectStatus } from "./upcoming_project.js";
import { sideNavFunction } from "./side_nav.js";

let currentProjectPage = "ongoing";

if(currentProjectPage === "ongoing"){
    ongoingProject.classList.add("current-project-page")
    ongoingProjectStatus.getProject();
} 

ongoingProject.addEventListener("click", function(){
    completedProject.classList.remove("current-project-page");
    upcomingProject.classList.remove("current-project-page");
    ongoingProject.classList.add("current-project-page");
    currentProjectPage = "ongoing";
    ongoingProjectStatus.getProject()
})

completedProject.addEventListener("click", function() {
    ongoingProject.classList.remove("current-project-page");
    upcomingProject.classList.remove("current-project-page");
    completedProject.classList.add("current-project-page");
    currentProjectPage = "completed";
    completedProjectStatus.getProject();
})

upcomingProject.addEventListener("click", function() {
    ongoingProject.classList.remove("current-project-page");
    completedProject.classList.remove("current-project-page");
    upcomingProject.classList.add("current-project-page");
    currentProjectPage = "upcoming";
    upcomingProjectStatus.getProject();
})

openSideNav.addEventListener("click", sideNavFunction.open);
closeSideNav.addEventListener("click", sideNavFunction.close);

