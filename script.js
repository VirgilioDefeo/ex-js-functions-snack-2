// Crea una funzione che somma due numeri.
function somma(a, b){
    return a + b
}
console.log(somma(3, 5));

// Crea una funzione dichiarativa chiamata somma che accetta due numeri e restituisce la loro somma.
const somm = function(a, b){
    return a + b
}
console.log(somm(5, 9));

// Poi, definisci la stessa funzione somma ma come funzione anonima assegnata a una variabile
// Quindi, riscrivi la funzione somma con la sintassi delle arrow functions.

const som = (a, b) => a + b
console.log(som(43, 9));


// 🏆 Snack 2
// Crea una arrow function che calcola il quadrato di un numero.
// Definisci una funzione chiamata quadrato che accetta un numero e restituisce il suo quadrato in una sola riga.
const quadrato = num => num * num 
console.log(quadrato(3));

// 🏆 Snack 3
// Crea una funzione eseguiOperazione
// Definisci una funzione eseguiOperazione che accetta tre parametri: due numeri e una funzione operatore (callback). La funzione deve eseguire l'operazione fornita sui due numeri.
const soma = (a, b) => a + b;
const moltiplica = (a, b) => a * b;
const eseguiOperazione = (a, b, operazione) => operazione(a, b)

console.log(eseguiOperazione(3, 4, soma));
console.log(eseguiOperazione(3, 4, moltiplica));

// 🏆 Snack 4
// Crea un generatore di funzioni creaTimer
// Scrivi una funzione creaTimer che accetta un tempo (in ms) e restituisce una nuova funzione che avvia un setTimeout per stampare "Tempo scaduto!".

function creaTimer(ms){
    return function(){
        setTimeout(() => {
            console.log("tempo scaduto!");
            
        }, ms);
    }
}

const timer3s = creaTimer(3000)
timer3s()


// 🏆 Snack 5
// Crea una funzione stampaOgniSecondo con setInterval.
// Definisci una funzione che accetta un messaggio e lo stampa ogni secondo.

// Nota: Questa funzione creerà un loop infinito. Interrompilo manualmente o usa clearInterval() in un altro script.

function stampaOgniSecondo(mess){
    letIntervalId = null
    return function(){
        IntervalId = setInterval(() => {
            console.log("LOOOOOOOPPPP infinitooo");
            
        }, mess);
        setTimeout(() => {
            clearInterval(IntervalId)
            IntervalId = null 
            console.log("Intervallo interrotto");
            
        }, 5000);
    }
}
const  stampa = stampaOgniSecondo(1000)
stampa()


// 🏆 Snack 6
// Crea un contatore automatico con setInterval
// Definisci una funzione creaContatoreAutomatico che accetta un intervallo di tempo e restituisce una funzione che avvia un setInterval, incrementando un contatore e stampandolo.
function creaContatoreAutomatico(ms){
    let contatore = 0
    let intervalId = null
    return function start(){
        if(intervalId)
            return
       intervalId =  setInterval(() => {
            contatore++
            console.log(contatore);
        }, ms);
        setTimeout(() => {
            clearInterval(intervalId)
        }, 5000);
    }
}
const contatore = creaContatoreAutomatico(1000)
contatore()



// 🏆 Snack 7
// Crea una funzione che ferma un timer dopo un certo tempo
// Scrivi una funzione eseguiEferma che accetta un messaggio, un tempo di avvio e un tempo di stop. Il messaggio deve essere stampato a intervalli regolari, ma si deve fermare dopo il tempo di stop.


function eseguiEferma(mess, avvio , stop){
    const id = setInterval(() => {
        console.log(mess);
    }, avvio);
    setTimeout(() => {
        clearInterval(id)
        console.log("Timer fermato!!!!!!!");
    }, stop);
}

eseguiEferma("ciao virg", 1000, 5000)


// 🎯 Snack 8 (Bonus)
// Crea una funzione che simula un conto alla rovescia
// Scrivi una funzione contoAllaRovescia che accetta un numero n e stampa il conto alla rovescia da n a 0, con un intervallo di 1 secondo tra ogni numero. Quando arriva a 0, stampa "Tempo scaduto!" e interrompe il timer.


function contoAllaRovescia(n){
    console.log(n); // stampo n iniziale 
    const id = setInterval(() => {
        n-- // diminuisco numero 
        if( n >= 0){
            console.log(n);
        }
        if(n === 0){
            console.log("tempo scaduto!");
            clearInterval(id)
        }
    }, 1000);
    
}

contoAllaRovescia(20)



// 🎯 Snack 9 (Bonus)
// Creare una funzione che esegue una sequenza di operazioni con ritardi
// Scrivi una funzione sequenzaOperazioni che accetta un array di operazioni (funzioni) e un tempo di intervallo.

// Ogni operazione deve essere eseguita in sequenza con un ritardo uguale al tempo di intervallo.


function sequenzaOperazioni(operazioni, intervallo){
      operazioni.forEach((operazione, i) => {
     setTimeout(() => {
        operazione()
     }, i * intervallo);
 });
  }

//esempio
 sequenzaOperazioni([
 () => console.log("operazione 1"),
 () => console.log("operazione 2"),
 () => console.log("operazione 3")

 ], 2000)


//BONUS 10
//  Creare un throttler per limitare l’esecuzione di una funzione
// Scrivi una funzione creaThrottler che accetta una funzione e un tempo `limite`.

// Restituisce una nuova funzione che, quando chiamata ripetutamente, esegue l'operazione originale al massimo una volta ogni n millisecondi.



 function  creaThrottler(fn, limite){
     let ultimaEsecuzione = 0

    return function(...args) {
        const adesso = Date.now();
        if(adesso - ultimaEsecuzione >= limite) {
            fn(...args)
            ultimaEsecuzione = adesso
        } else {
            console.log("X ignorato (chiamato troppo presto!) ");
            
         }
     }
 }


 const throttledLog = creaThrottler(() => console.log("Eseguito!"), 2000);
 throttledLog() // eseguito
 throttledLog() //ignorato
 setTimeout(throttledLog, 2500); // eseguito
