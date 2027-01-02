export const upcomingProjectStatus = (() => {

    const upcomingProjectData = false;

    const getProject = function(){
        const content = document.querySelector("#content");
        if(upcomingProjectData === false){
            content.textContent = "Currently there is no upcoming project!";
        }
    }

    return {upcomingProjectData, getProject}

})();