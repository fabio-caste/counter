# Counter in JavaScript

🔗 **Prova l'applicazione online → [fabio-caste.github.io/counter](https://fabio-caste.github.io/counter/)**

![Screenshot del counter](img/screenshot.png)

## Descrizione

Counter con cui l'utente aumenta o diminuisce un valore con due pulsanti.
Realizzato in JavaScript puro, con interfaccia generata dinamicamente, come progetto del corso JavaScript di Start2Impact.

## Funzionalità

- Valore iniziale impostato a 0
- Pulsante **+** per aumentare il valore
- Pulsante **−** per diminuirlo (il contatore può scendere anche sotto lo zero)
- Layout responsive, adattato anche agli schermi degli smartphone
- Pulsanti accessibili ai lettori di schermo grazie all'attributo `aria-label`

## Tecnologie usate

- HTML5
- CSS3 (Flexbox, media query)
- JavaScript puro (nessuna libreria o framework)

## Struttura del progetto

```
counter/
├── index.html       → struttura base della pagina
├── css/
│   └── style.css    → stile e layout responsive
├── js/
│   └── script.js    → creazione dell'interfaccia e logica del counter
└── img/
    └── screenshot.png
```

## Come funziona il codice

L'interfaccia non è scritta nell'HTML. Il contenitore, il numero e i due pulsanti vengono creati con JavaScript tramite `document.createElement()` e inseriti nella pagina con `append()`.

Il valore del contatore è conservato nella variabile `counter`, e la logica è divisa in tre funzioni con compiti separati.

- `displayCounter()` mostra il valore attuale nella pagina
- `increaseCounter()` aumenta il valore di 1 e aggiorna la visualizzazione
- `decreaseCounter()` diminuisce il valore di 1 e aggiorna la visualizzazione

I pulsanti sono collegati alle funzioni tramite `addEventListener("click", ...)`.

## Come provarlo in locale

1. Clona il repository
   ```
   git clone https://github.com/fabio-caste/counter.git
   ```
2. Apri il file `index.html` nel browser

## Autore

**Fabio Castelletto**
- GitHub: [fabio-caste](https://github.com/fabio-caste)
- Sito: [fabiocastelletto.it](https://fabiocastelletto.it)