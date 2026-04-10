//Navbar

const toggleMenu = () => {
    const menuBtn = document.getElementById("menu-btn");
    const menuItems = document.getElementById("menu-items");
    
    menuBtn.classList.toggle("open");
    menuItems.classList.toggle("open");
  };
  
  const closeMenu = () => {
    const menuBtn = document.getElementById("menu-btn");
    const menuItems = document.getElementById("menu-items");
    menuBtn.classList.remove("open");
    menuItems.classList.remove("open");
  };

  document.addEventListener('click', (event) => {
    const header = document.querySelector('header');
    const menuBtn = document.getElementById("menu-btn");
    const menuItems = document.getElementById("menu-items");

    if (!header.contains(event.target) && menuItems.classList.contains('open')) {
      menuBtn.classList.remove("open");
      menuItems.classList.remove("open");
    }
  });