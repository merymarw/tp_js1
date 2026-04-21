// ===========================
// EXERCICE 1 : Changer le texte
// ===========================
function changerTexte() {
    const valeur = document.querySelector('#inputTexte1').value;
    if (valeur.trim() === '') return;
    document.querySelector('#texte1').innerText = valeur;
}

// ===========================
// EXERCICE 2 : Changer la couleur
// ===========================
function changerCouleur() {
    document.querySelector('#titre2').style.color = 'red';
}

function changerCouleurVert() {
    document.querySelector('#titre2').style.color = 'green';
}

function changerCouleurBleu() {
    document.querySelector('#titre2').style.color = 'blue';
}

// ===========================
// EXERCICE 3 : Ajouter du HTML
// ===========================
function ajouterContenu() {
    const titre = document.querySelector('#inputTitre3').value;
    const paragraphe = document.querySelector('#inputParagraphe3').value;
    if (titre.trim() === '' && paragraphe.trim() === '') return;
    document.querySelector('#conteneur3').innerHTML = '<h4>' + titre + '</h4><p>' + paragraphe + '</p>';
}

function effacerContenu() {
    document.querySelector('#conteneur3').innerHTML = '';
}

// ===========================
// EXERCICE 4 : classList
// ===========================
function ajouterClasse() {
    const el = document.querySelector('#paragraphe4');
    el.classList.add('rouge', 'grand-texte');
}

function enleverClasse() {
    const el = document.querySelector('#paragraphe4');
    el.classList.remove('rouge', 'grand-texte');
}

function basculerClasse() {
    document.querySelector('#paragraphe4').classList.toggle('bordure');
}

// ===========================
// EXERCICE 5 : Plusieurs éléments
// ===========================
function colorierTous() {
    const items = document.querySelectorAll('.item');
    for (let i = 0; i < items.length; i++) {
        items[i].classList.add('fond-jaune');
    }
}

function numeroteTous() {
    const items = document.querySelectorAll('.item');
    for (let i = 0; i < items.length; i++) {
        const texteBase = items[i].innerText.replace(/^\d+\.\s*/, '');
        items[i].innerText = (i + 1) + '. ' + texteBase;
    }
}

// ===========================
// EXERCICE 6 : Sélecteur de couleur
// ===========================
function changerFond(couleur, boite) {
    document.body.style.backgroundColor = couleur;
    const boites = document.querySelectorAll('.boite');
    for (let i = 0; i < boites.length; i++) {
        boites[i].classList.remove('actif');
    }
    boite.classList.add('actif');
}

function reinitialiserFond() {
    document.body.style.backgroundColor = '#f5f5f5';
    const boites = document.querySelectorAll('.boite');
    for (let i = 0; i < boites.length; i++) {
        boites[i].classList.remove('actif');
    }
}

// ===========================
// EXERCICE 7 : Formulaire dynamique
// ===========================
function afficherNom() {
    const nom = document.querySelector('#nom').value;
    document.querySelector('#affichage7').innerText = nom ? 'Bonjour ' + nom + ' !' : 'Votre nom apparaîtra ici';
}

function appliquerCouleur() {
    const couleur = document.querySelector('#couleur').value;
    document.querySelector('#affichage7').style.color = couleur || '';
}

// ===========================
// EXERCICE 8 : Liste TODO
// ===========================
function ajouterTache() {
    const input = document.querySelector('#tache');
    const valeur = input.value.trim();
    if (!valeur) return;
    const liste = document.querySelector('#listeTaches');
    liste.innerHTML += '<li>' + valeur + ' <button onclick="supprimerTache(this)">X</button></li>';
    input.value = '';
}

function supprimerTache(bouton) {
    bouton.parentElement.remove();
}

function effacerTout() {
    document.querySelector('#listeTaches').innerHTML = '';
}

// ===========================
// EXERCICE 9 : Compteur
// ===========================
let valeurCompteur = 0;

function incrementer() {
    valeurCompteur++;
    document.querySelector('#compteur').innerText = valeurCompteur;
    ajusterCouleur(valeurCompteur);
}

function decrementer() {
    valeurCompteur--;
    document.querySelector('#compteur').innerText = valeurCompteur;
    ajusterCouleur(valeurCompteur);
}

function reinitialiser() {
    valeurCompteur = 0;
    document.querySelector('#compteur').innerText = 0;
    ajusterCouleur(0);
}

function ajusterCouleur(valeur) {
    const el = document.querySelector('#compteur');
    if (valeur < 0) {
        el.style.color = 'red';
    } else if (valeur > 0) {
        el.style.color = 'green';
    } else {
        el.style.color = 'black';
    }
}

// ===========================
// EXERCICE 10 : Onglets
// ===========================
function afficherOnglet(numero) {
    // 1. Cacher tous les contenus
    const contenus = document.querySelectorAll('.contenu-onglet');
    for (let i = 0; i < contenus.length; i++) {
        contenus[i].classList.remove('visible');
        contenus[i].classList.add('cache');
    }
    // 2. Afficher le contenu sélectionné
    document.querySelector('#contenu' + numero).classList.remove('cache');
    document.querySelector('#contenu' + numero).classList.add('visible');
    // 3. Enlever la classe "actif" de tous les boutons
    const onglets = document.querySelectorAll('.onglet');
    for (let i = 0; i < onglets.length; i++) {
        onglets[i].classList.remove('actif');
    }
    // 4. Ajouter la classe "actif" au bouton cliqué
    onglets[numero - 1].classList.add('actif');
}