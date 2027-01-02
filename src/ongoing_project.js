export const ongoingProjectStatus = (() => {

    const ongoingProjectData = false;

    const getProject = function(){
        const content = document.querySelector("#content");
        if(ongoingProjectData === false){
            content.textContent = "Currently there is no ongoing project!";
        }
    }

    return {ongoingProjectData, getProject}

})();