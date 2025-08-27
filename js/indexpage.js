  const navePanaiId = document.getElementById("navbarPanalId");
      const BurgerButtenId = document.getElementById("BurgerButtenId");
     
      BurgerButtenId.addEventListener("click", function () {

    
        if (navePanaiId.classList.contains("show")) {
          navePanaiId.classList.remove("show");
        } else {
          navePanaiId.classList.add("show");
        }
      });


    window.onscroll = function () {
        let btn = document.getElementById("back-to-top");
        if (
          document.body.scrollTop > 2000 ||
          document.documentElement.scrollTop > 2000
        ) {
          btn.style.display = "block";
        } else {
          btn.style.display = "none";
        }
      };
