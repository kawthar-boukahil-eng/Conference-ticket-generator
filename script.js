if (document.body.id === "form-page") {
  // logique du formulaire
  document.getElementById("btn").addEventListener("click", function () {
    var fullname = document.getElementById("nameinput").value;

    console.log(fullname);
  });
} else if (document.body.id === "ticket-page") {
  // logique d’affichage du ticket
  document.getElementById("fullname").innerHTML = fullname
}
