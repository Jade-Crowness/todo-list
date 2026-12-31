export const ongoingProjectStatus = (() => {

    const ongoingProjectData = false;

    const noProject = function(){
        const content = document.querySelector("#content");
        content.textContent = "Currently there is no project!";
    }

    return {ongoingProjectData, noProject}

})();