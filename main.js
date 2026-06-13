/* navigation */
const burger = document.getElementById('burger');
const liens = document.getElementById('liens');

burger.addEventListener('click',()=>{ 
  const isOpen = burger.classList.toggle('open');
  liens.classList.toggle('open',isOpen);
  burger.setAttribute('aria-expanded',isOpen);
  document.body.style.overflow = isOpen ? 'hiden':'';
})

Liens.querySelectorAll('a').forEach(link => {
  link.addEventListener('click',() => { 
    burger.classList.remove('open');
    Liens.classList.remove('open');
    burger.setAttribute('aria-expanded',false);
    document.body.style.overflow = '';
  })
  
});


/* Contact */
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  // Validation navigateur
  if (!form.checkValidity()) {
    status.textContent = "Veuillez remplir correctement les champs ❌";
    status.style.color = "red";
    return;
  }

  const data = new FormData(form);

  try {
    const response = await fetch("https://formspree.io/f/xvzbwqvg", {
      method: "POST",
      body: data,
      headers: {
        'Accept': 'application/json'
      }
    });

    if (response.ok) {
      status.textContent = "Message envoyé avec succès ✅";
      status.style.color = "#00bfff";
      form.reset();
    } else {
      status.textContent = "Une erreur est survenue ❌";
      status.style.color = "red";
    }

  } catch (error) {
    status.textContent = "Problème de connexion ❌";
    status.style.color = "red";
  }
});
event.preventDefault();

     