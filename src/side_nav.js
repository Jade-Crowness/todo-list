const sideNav = document.querySelector("#sidenav");

export const sideNavFunction = (() => {
    function open() {
        sideNav.style.width = "250px";
    };
    function close() {
        sideNav.style.width = "0px";
    };

    return {open, close};
})();