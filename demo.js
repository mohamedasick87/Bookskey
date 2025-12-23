const container  = document.querySelector(".container");
const Bookname   = document.getElementById("Bookname");
const authorname = document.getElementById("authorname");
const description= document.getElementById("description");
const addpopupp  = document.getElementById("add-pop-up");

addpopupp.addEventListener("click", function(event){
  event.preventDefault();
  if(!Bookname.value.trim()) return;

  const div = document.createElement("div");
  div.setAttribute("class","book-container");
  div.innerHTML = `
    <h2>${Bookname.value}</h2>
    <h5>${authorname.value}</h5>
    <p>${description.value}</p>
    <button onclick="dlt(this)">Delete</button>
  `;
  container.append(div);

  Bookname.value = "";
  authorname.value = "";
  description.value = "";
  closePopup();
});




const overlay    = document.querySelector(".overlay");
    const addpop     = document.querySelector(".addpopup");
    const plusbtn    = document.getElementById("plusbtn");
    const cancelbtn  = document.getElementById("cancel-pop-up");
   

    function openPopup(){
      overlay.style.display = "block";
      addpop.style.display  = "block";
      overlay.style.animation = "none";
      addpop.style.animation  = "none";
      void overlay.offsetWidth;
      overlay.style.animation = "fadeIn .25s forwards";
      addpop.style.animation  = "popupIn .35s ease-out forwards";
    }

    function closePopup(){
      overlay.style.display = "none";
      addpop.style.display  = "none";
    }

    plusbtn.addEventListener("click", openPopup);

    cancelbtn.addEventListener("click", function(event){
      event.preventDefault();
      closePopup();
    });

    addpopupp.addEventListener("click", function(event){
      event.preventDefault();
      if(!Bookname.value.trim()) return;

      const div = document.createElement("div");
      div.setAttribute("class","book-container");
      div.innerHTML = `
        <h2>${Bookname.value}</h2>
        <h5>${authorname.value}</h5>
        <p>${description.value}</p>
        <button onclick="dlt(this)">Delete</button>
      `;
      container.append(div);

      Bookname.value = "";
      authorname.value = "";
      description.value = "";
      closePopup();
    });

    function dlt(btn){
      const card = btn.parentElement;
      card.style.transition = "opacity .2s ease, transform .2s ease";
      card.style.opacity = "0";
      card.style.transform = "translateY(10px)";
      setTimeout(()=> card.remove(), 210);

    }
