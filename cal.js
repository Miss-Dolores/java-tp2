/*const clavier = document.querySelector(".clavier");
const ecran = document.querySelector("#ecran");

clavier.addEventListener("click", (e) => {
    if (e.target.classList.contains("touche")) {
        ecran.textContent += e.target.textContent;
    }
});

const btnDel = document.querySelector("#del");

btnDel.addEventListener("click", () => {
    let contenu = ecran.textContent;

    let nouveauContenu = contenu.slice(0, -1);

    ecran.textContent = nouveauContenu || "0";
});*/
document.addEventListener("DOMContentLoaded", () => {
    const clavier = document.querySelector(".clavier");
    const ecran = document.querySelector("#ecran");

    clavier.addEventListener("click", (e) => {
        if (e.target.classList.contains("touche")) {
            const valeur = e.target.textContent.trim();

            if (valeur === "=") {
                try {
                    ecran.textContent = eval(
                        ecran.textContent.replace("x", "*"),
                    );
                } catch {
                    ecran.textContent = "Erreur";
                }
            } else if (valeur === "On") {
                ecran.textContent = "0";
            } else {
                if (ecran.textContent === "0") ecran.textContent = "";
                ecran.textContent += valeur;
            }
        }
    });
    const btnDel = document.querySelector("#btn-clear");
    btnDel.addEventListener("click", () => {
        let contenu = ecran.textContent;
        ecran.textContent = contenu.slice(0, -1) || "0";
    });
    const btnReset = document.querySelector("#btn-reset");
    btnReset.addEventListener("click", () => {
        ecran.textContent = "0";
    });
});
const calculPourcentage = document.getElementById("calculPourcentage");
calculPourcentage.addEventListener("click", () => {
    let valeur = document.getElementById("valeur").value;
    document.getElementById("resultat").textContent = valeur / 100;
});
