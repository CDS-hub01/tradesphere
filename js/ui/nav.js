// nav.js
// Handles the mobile hamburger menu for PUBLIC pages only.

const initMobileNav = () => {
  const toggleButton = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");

  if (!toggleButton || !menu) {
    return;
  }

  toggleButton.addEventListener("click", (event) => {
    event.stopPropagation();
    menu.classList.toggle("is-open");
  });

  document.addEventListener("click", (event) => {
    const clickedInsideMenu = menu.contains(event.target);
    const clickedToggleButton = toggleButton.contains(event.target);

    if (!clickedInsideMenu && !clickedToggleButton) {
      menu.classList.remove("is-open");
    }
  });
};

initMobileNav();
