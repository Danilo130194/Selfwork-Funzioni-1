let tiri = Number(prompt("Quanti tiri vuoi effettuare?"));

function gioca(){

    let punteggio = 0;

    for(let i = 0; i < tiri; i++){

        let dado = Math.floor(Math.random() * 6) + 1;

        punteggio += dado;

    }

    return punteggio;
}

let giocatore1 = gioca();
let giocatore2 = gioca();

console.log("Punteggio giocatore 1:", giocatore1);
console.log("Punteggio giocatore 2:", giocatore2);

if(giocatore1 > giocatore2){

    console.log("Ha vinto il giocatore 1!");

}else if(giocatore2 > giocatore1){

    console.log("Ha vinto il giocatore 2!");

}else{

    console.log("Pareggio!");

}