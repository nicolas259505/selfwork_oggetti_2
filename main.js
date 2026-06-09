let rubrica = {
    contatti : [
    {nome: 'Nicola', 
    telefono: '3331111111'
},
    {nome: 'Lorenzo', 
    telefono: '3332222222'
},
    {nome: 'Paola', 
    telefono: '3333333333'
},
    {nome: 'Jenny', 
    telefono: '3334444444'
}
],
// Mostra tutti i contatti in rubrica
mostraContatti : function(){

    this.contatti.forEach((contatto) => {
        console.log(`${contatto.nome} - ${contatto.telefono}`);
    });
  
},

// Mostrare un singolo contatto in rubrica, ho cercato il metodo find, sulla pagina consigliata dal professore durante la lezione

mostraContatto : function(nome){

    let contattoTrovato = this.contatti.find((contatto) => contatto.nome === nome);

    if(contattoTrovato){

        console.log(`${contattoTrovato.nome} - ${contattoTrovato.telefono}`);
    }else{
        console.log(`${nome} non trovato in rubrica`);
    }
    
},
// Metodo per aggiungere un nuovo contatto in rubrica
aggiungiContatto : function(name, number){

    this.contatti.push({nome : name, telefono : number});
    console.log(`${name} è stato aggiunto alla rubrica con il numero ${number}`);
},

// Metodo per rimuovere contatti in rubrica
rimuoviContatto : function(nome_rimosso){
    // Ho usato il metodo findIndex sempre trovandolo dalla pagina copnsigliata dal professore poichè mi sembrava il metodo più adatto
    let contattoIndex = this.contatti.findIndex((contatto) => contatto.nome === nome_rimosso);

    if(contattoIndex >= 0){

        
        console.log(`${nome_rimosso} è stato rimosso dalla rubrica`);

        this.contatti.splice(contattoIndex, 1);

    }else{
        console.log(`${nome_rimosso} non è stato trovato in rubrica`);
    };
},

// Metodo per modificare un contatto in rubrica
modificaContatto : function(contattoDaModificare, nuovoNome, nuovoNumero){

    let i = this.contatti.findIndex((contatto) => contatto.nome === contattoDaModificare);

    if( i >= 0){

        this.contatti[i].nome = nuovoNome;
        this.contatti[i].telefono = nuovoNumero;

        console.log(`${contattoDaModificare} è stato modificato in ${nuovoNome} con il nuovo numero ${nuovoNumero}`); 
    }else{
        console.log(`${contattoDaModificare} non è presente in rubrica`);
    }
}

};

rubrica.mostraContatti();
// così lo cerchiamo da inserimento del contatto direttamente in console
// rubrica.mostraContatto( prompt(`Inserisci il nome da cercare in rubrica`));

rubrica.mostraContatto(`Lorenzo`);
rubrica.aggiungiContatto(`Nicolas` , `3456789102`);
rubrica.aggiungiContatto(`Giovanni` , `3456789103`);
rubrica.aggiungiContatto(`Celeste` , `3456789101`);
rubrica.mostraContatti();

rubrica.rimuoviContatto(`Jenny`);

rubrica.mostraContatti();

rubrica.modificaContatto(`Nicola`, `Fabio`, `3512530976`);
// Test per vedere se funzionava la funzione con un contatto non esistente in rubrica
// rubrica.modificaContatto(`Michele`, `Fabio`, `3512530976`)

rubrica.mostraContatti();