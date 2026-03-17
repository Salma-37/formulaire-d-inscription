const form = document.getElementById("inscriptionForm");
const dateNaissance = document.getElementById("dateNaissance");
const motDePasse = document.getElementById("motDePasse");
const confirmationMotDePasse = document.getElementById("confirmationMotDePasse");

function verifierAge() {

const today = new Date();
const birth = new Date(dateNaissance.value);

let age = today.getFullYear() - birth.getFullYear();

const m = today.getMonth() - birth.getMonth();

if(m < 0 || (m === 0 && today.getDate() < birth.getDate())){
age--;
}

if(age < 18){

dateNaissance.setCustomValidity("Vous devez avoir au moins 18 ans");

return false;

}

dateNaissance.setCustomValidity("");

return true;

}

function verifierMotDePasse(){

if(confirmationMotDePasse.value !== motDePasse.value){

confirmationMotDePasse.setCustomValidity("Les mots de passe ne correspondent pas");

return false;

}

confirmationMotDePasse.setCustomValidity("");

return true;

}

form.addEventListener("submit", function(e){

if(!verifierAge() || !verifierMotDePasse()){

e.preventDefault();

}

});