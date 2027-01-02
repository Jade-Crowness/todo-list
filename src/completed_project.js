export const completedProjectStatus = (() => {

    const completedProjectData = false;

    const getProject = function(){
        const content = document.querySelector("#content");
        if(completedProjectData === false) {
            content.textContent = "Currently there is no completed project!";
        }
    }

    return {completedProjectData, getProject}

})();