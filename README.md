# Netflix Clone – React

Progetto settimanale realizzato durante il percorso Full Stack AI Developer di EPICODE, con l'obiettivo di riprodurre l'interfaccia di Netflix attraverso React, integrando API esterne per la ricerca dei film, la visualizzazione dei dettagli e la gestione delle recensioni.

## Funzionalità

- Visualizzazione dinamica dei film attraverso OMDb API.
- Tre gallerie principali:
  - Harry Potter
  - The Lord of the Rings
  - Star Wars
- Ricerca dinamica dei film attraverso la navbar.
- Filtro per genere tramite select controllata.
- Utilizzo combinato della ricerca e del filtro per genere.
- Visualizzazione di massimo sei film per galleria.
- Apertura di una modale al click sulla locandina.
- Recupero dei dettagli dei film tramite IMDb ID.
- Visualizzazione, pubblicazione ed eliminazione delle recensioni.
- Valutazione dei film da 1 a 5.
- Aggiornamento dinamico delle recensioni.
- Gestione degli errori e degli stati di caricamento.
- Messaggio dedicato in assenza di risultati.
- Immagine sostitutiva per le locandine non disponibili.
- Layout responsive ed effetti hover sulle card.

---

## Tecnologie utilizzate

| Tecnologia | Utilizzo |
|---|---|
| React | Componenti e gestione dell'interfaccia |
| Vite | Ambiente di sviluppo |
| JavaScript ES6+ | Logica applicativa |
| React Bootstrap | Componenti grafici e layout responsive |
| Bootstrap 5 | Stilizzazione e utility classes |
| React Icons | Icone dell'interfaccia |
| CSS3 | Personalizzazione grafica e animazioni |
| OMDb API | Ricerca e dettagli dei film |
| Strive School API | Gestione delle recensioni |
| Git & GitHub | Versionamento del codice |

---

## Struttura del progetto

```text
src/
├── assets/
├── components/
│   ├── fixedComponents/
│   │   ├── Navigation.jsx
│   │   ├── Home.jsx
│   │   └── Footer.jsx
│   ├── MovieGallery.jsx
│   ├── MovieCard.jsx
│   ├── MovieModal.jsx
│   ├── MovieDetails.jsx
│   ├── GetComment.jsx
│   ├── PostComment.jsx
│   └── CommentList.jsx
├── data/
│   └── api.js
├── App.jsx
├── App.css
└── main.jsx
```

## Componenti principali

| Componente | Responsabilità |
|---|---|
| App | Gestione dello state della ricerca e comunicazione tra Navbar e Home |
| Navigation | Navbar responsive e barra di ricerca controllata |
| Home | Organizzazione delle gallerie e gestione del filtro per genere |
| Footer | Informazioni e collegamenti del footer |
| MovieGallery | Recupero, filtraggio e visualizzazione dei film |
| MovieCard | Visualizzazione delle locandine e gestione del click |
| MovieModal | Modale contenente dettagli e recensioni |
| MovieDetails | Recupero delle informazioni dettagliate del film |
| GetComment | Recupero ed eliminazione delle recensioni |
| PostComment | Form controllato per la pubblicazione delle recensioni |
| CommentList | Rendering dinamico delle recensioni |

---

## API utilizzate

### OMDb API

L'applicazione utilizza due endpoint per recuperare le informazioni
relative ai film.

**Ricerca per titolo**

```http
GET https://www.omdbapi.com/?apikey=API_KEY&s=Star%20Wars
```

Restituisce una lista di film contenente titolo, anno, IMDb ID,
tipologia e locandina.

**Ricerca per IMDb ID**

```http
GET https://www.omdbapi.com/?apikey=API_KEY&i=tt0120737
```

Restituisce le informazioni dettagliate del singolo film:

- Titolo
- Anno di uscita
- Genere
- Regista
- Durata
- Valutazione IMDb
- Trama
- Locandina

### Strive School API

Utilizzata per la gestione delle recensioni associate ai film attraverso il loro IMDb ID.

| Metodo | Endpoint | Funzionalità |
|---|---|---|
| GET | `/api/comments/{imdbID}` | Recupero delle recensioni |
| POST | `/api/comments/` | Pubblicazione di una recensione |
| DELETE | `/api/comments/{commentId}` | Eliminazione di una recensione |

Le richieste vengono autenticate attraverso un Bearer Token.

---

## Implementazioni principali

### 1. Comunicazione tra componenti

Lo state della ricerca viene gestito all'interno di `App.jsx` e condiviso con i componenti figli attraverso le props.

```jsx
state = {
    query: "",
};

<Navigation
    query={this.state.query}
    changeQuery={(value) => this.setState({ query: value })}
/>

<Home query={this.state.query} />
```

La navbar aggiorna lo state del componente padre, mentre Home riceve il valore aggiornato e mostra dinamicamente le gallerie principali oppure i risultati della ricerca.

Il filtro per genere segue lo stesso principio: viene gestito nello state di Home e trasmesso a tutte le MovieGallery, compresa quella dedicata alla ricerca.

### 2. Recupero asincrono e filtro per genere

L'endpoint di ricerca di OMDb non restituisce direttamente il genere dei film.

Per questo motivo, quando viene selezionato un genere, vengono recuperati i dettagli dei singoli film attraverso il loro IMDb ID.

```jsx
if (genre !== "all") {
    movies = await Promise.all(
        movies.map((movie) =>
            this.fetchGenre(movie, controller.signal)
        )
    );

    movies = movies.filter((movie) =>
        movie.Genre?.split(", ").includes(genre)
    );
}
```

Il metodo `fetchGenre()` mantiene le informazioni originali del film e aggiunge la proprietà `Genre`.

```jsx
return {
    ...movie,
    Genre: data.Genre,
};
```

L'utilizzo di `Promise.all()` permette di eseguire le richieste in parallelo, mentre `filter()` seleziona solamente i film appartenenti al genere scelto.

Le richieste aggiuntive vengono effettuate solamente quando è attivo un filtro, evitando chiamate non necessarie durante la visualizzazione di tutti i film.

### 3. Lifecycle, debounce e AbortController

Il metodo `componentDidUpdate()` permette di rilevare le modifiche alla ricerca oppure al genere selezionato.

```jsx
componentDidUpdate(prevProps) {
    if (
        prevProps.search !== this.props.search ||
        prevProps.genre !== this.props.genre
    ) {
        this.controller?.abort();

        clearTimeout(this.searchTimeout);

        this.setState({
            isLoading: true,
            fetchError: null,
        });

        this.searchTimeout = setTimeout(() => {
            this.fetchMovies();
        }, 400);
    }
}
```

Il debounce di 400 ms evita di effettuare una richiesta API per ogni singolo carattere digitato.

AbortController permette invece di annullare le richieste precedenti quando viene effettuata una nuova ricerca o viene modificato il genere.

Le richieste e i timer vengono inoltre annullati durante lo smontaggio del componente attraverso `componentWillUnmount()`.

### 4. Aggiornamento dinamico delle recensioni

Dopo la pubblicazione di una recensione, il componente PostComment richiama il metodo ricevuto tramite props per aggiornare la lista delle recensioni.

```jsx
this.setState({
    comment: "",
    rate: "",
});

this.props.refresh();
```

In seguito all'eliminazione di una recensione, lo state viene aggiornato attraverso il metodo `filter()`.

```jsx
this.setState((prevState) => ({
    comments: prevState.comments.filter(
        (item) => item._id !== id
    ),
}));
```

Entrambe le operazioni permettono di aggiornare l'interfaccia senza ricaricare l'intera pagina.

---

## Aspetto grafico

L'interfaccia è ispirata al design di Netflix, attraverso l'utilizzo di un tema scuro e di elementi caratteristici di colore rosso.

- Navbar responsive con logo, navigazione e barra di ricerca.
- Gallerie organizzate in un massimo di sei locandine per sezione.
- Card con proporzioni uniformi.
- Effetti hover con ingrandimento e ombreggiatura.
- Transizioni CSS fluide.
- Spinner rossi durante il caricamento.
- Select per il filtraggio dinamico dei generi.
- Modali dedicate ai dettagli e alle recensioni.
- Footer ispirato all'interfaccia originale.

Il layout è realizzato attraverso il sistema a griglia di Bootstrap, adattandosi alle diverse dimensioni dello schermo.

---

## Gestione degli errori e caricamento

L'applicazione gestisce diversi stati dell'interfaccia:

- Caricamento dei dati tramite spinner.
- Errori HTTP e risposte non valide delle API.
- Assenza di risultati durante la ricerca o il filtraggio.
- Locandine mancanti o non disponibili.
- Annullamento delle richieste precedenti.

La gestione degli stati avviene attraverso il rendering condizionale dei componenti React.

---

## Installazione e avvio

Clonare la repository:

```bash
git clone https://github.com/m1ri-C4/progetto-settimana-9.git
```

Accedere alla cartella del progetto:

```bash
cd progetto-settimana-9
```

Installare le dipendenze:

```bash
npm install
```

Creare un file `.env.local` nella cartella principale:

```env
VITE_OMDB_KEY=YOUR_API_KEY
VITE_TOKEN=YOUR_STRIVE_TOKEN
```

Il file `.env.local` è escluso dal versionamento attraverso
il file `.gitignore`.

Le variabili con prefisso `VITE_` sono accessibili nel frontend e non devono essere considerate segrete in produzione.

Avviare il progetto:

```bash
npm run dev
```

Generare la build di produzione:

```bash
npm run build
```

---

## Possibili sviluppi futuri

- Implementazione della paginazione dei risultati.
- Creazione di una lista personale di film preferiti.
- Salvataggio dei preferiti attraverso LocalStorage.
- Implementazione di una cache per ridurre le richieste API.
- Possibilità di modificare le recensioni pubblicate.
- Implementazione delle modalità di visualizzazione della griglia.
- Estensione delle funzionalità di navigazione.

Attualmente il filtro per genere opera sui film restituiti dalla ricerca OMDb, non sull'intero catalogo disponibile.

---

## Obiettivi formativi

Il progetto ha permesso di consolidare le conoscenze relative a:

- Componenti funzionali e componenti a classe.
- State e props.
- Comunicazione tra componenti padre e figlio.
- Lifecycle dei componenti React.
- Form controllati.
- Rendering condizionale e dinamico.
- Operazioni GET, POST e DELETE.
- Programmazione asincrona con async/await e Promise.all().
- Metodi degli array: map(), filter(), slice().
- Debounce e AbortController.
- Gestione delle API esterne.
- Responsive design.
