# 🎬 Netflix Clone

### Catalogo di film e recensioni con React

**Progetto settimanale – Week 9 | EPICODE**

Un'interfaccia ispirata a Netflix, realizzata con **React**, **React Bootstrap** e due API esterne per consultare informazioni sui film e gestire le recensioni.

[Repository GitHub](https://github.com/m1ri-C4/progetto-settimana-9)

---

## 📖 Descrizione

L'applicazione riproduce una pagina di catalogo in stile Netflix. La schermata iniziale presenta tre sezioni dedicate a **Fast**, **The Lord of the Rings** e **Star Wars**. Le locandine vengono recuperate tramite **OMDb API** e mostrate in una griglia responsive.

Selezionando una locandina si apre una **modale** con le informazioni del film e un'area dedicata alle recensioni. Le recensioni vengono lette, inserite ed eliminate tramite la **Strive School API**.

È inoltre possibile cercare titoli tramite la barra di ricerca della navbar: durante la ricerca, le tre sezioni iniziali vengono sostituite dai risultati pertinenti.

## ✨ Funzionalità

- **Tre gallerie iniziali**: Fast, The Lord of the Rings e Star Wars.
- **Ricerca dinamica** tramite input controllato, con aggiornamento dei risultati in base al testo digitato.
- **Debounce di 400 ms** per ridurre le richieste mentre cambia la ricerca.
- **AbortController** per annullare richieste precedenti non più necessarie.
- **Card responsive** con locandine e immagine sostitutiva quando il poster è assente o non si carica.
- **Modale** che mostra anno, genere, regista, durata, valutazione IMDb e trama del film.
- **Recensioni associate al film** tramite il relativo `imdbID`.
- **GET / POST / DELETE** per leggere, pubblicare ed eliminare recensioni.
- **Aggiornamento delle recensioni** dopo l'invio, senza ricaricare la pagina.
- **Spinner e messaggi di errore** nelle sezioni che prevedono caricamento o richieste API.
- **Navbar responsive**, footer e interfaccia scura realizzati con React Bootstrap.

> **Nota:** la select “Genres” (incluse le opzioni Fantasy e Azione aggiunte localmente) è un elemento grafico e **non applica filtri**. Anche i link secondari della navbar e del footer sono principalmente elementi di interfaccia. Attualmente, quando OMDb non trova un titolo, il componente mostra l'errore restituito dall'API; non è presente una schermata personalizzata “Nessun film trovato”.

## 🛠️ Tecnologie utilizzate

| Tecnologia | Utilizzo |
| --- | --- |
| React 19 | Componenti, props, state e ciclo di vita |
| JavaScript (ES6+) | Logica applicativa, fetch e gestione degli eventi |
| Vite 8 | Ambiente di sviluppo e build |
| React Bootstrap 2 / Bootstrap 5 | Navbar, griglia, card, modale, form e responsive design |
| React Icons | Icone della navigazione e del footer |
| OMDb API | Ricerca e dettagli di film e serie |
| Strive School API | Gestione delle recensioni con token Bearer |
| CSS | Personalizzazioni grafiche e proporzioni dei poster |

## 🔌 API utilizzate

### OMDb API

La [OMDb API](https://www.omdbapi.com/) fornisce i dati sui film.

**Ricerca per titolo:**

```text
GET https://www.omdbapi.com/?apikey=API_KEY&s=Batman
```

Il parametro `s` restituisce un elenco di risultati, tra cui `Title`, `Year`, `imdbID` e `Poster`.

**Dettaglio di un film:**

```text
GET https://www.omdbapi.com/?apikey=API_KEY&i=IMDB_ID
```

Il parametro `i` permette di recuperare le informazioni dettagliate relative a uno specifico `imdbID`.

### Strive School API

La Strive School API gestisce le recensioni attraverso l'endpoint:

```text
https://striveschool-api.herokuapp.com/api/comments/
```

| Metodo | Operazione |
| --- | --- |
| `GET /comments/{imdbID}` | Recupera le recensioni associate al film |
| `POST /comments/` | Inserisce una recensione con commento, voto ed `elementId` |
| `DELETE /comments/{commentId}` | Elimina una recensione tramite il suo `_id` |

Le richieste utilizzano un token nell'header `Authorization: Bearer ...`.

## 🧩 Componenti e struttura

```text
src/
├── assets/
│   ├── netflix.logo.png
│   └── no-poster.png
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
│   ├── CommentList.jsx
│   └── PostComment.jsx
├── data/
│   └── api.js
├── App.jsx
├── App.css
├── main.jsx
└── index.css
```

**Ruoli principali:**

- **`App.jsx`**: conserva la query nello state e la condivide con `Navigation` e `Home` tramite props.
- **`Navigation.jsx`**: presenta la barra di navigazione e l'input di ricerca controllato.
- **`Home.jsx`**: sceglie se mostrare le tre saghe iniziali oppure una galleria dei risultati.
- **`MovieGallery.jsx`**: esegue le ricerche OMDb, gestisce debounce e annullamento delle richieste, renderizza le card e controlla la modale.
- **`MovieCard.jsx`**: mostra una locandina cliccabile e gestisce i poster non disponibili.
- **`MovieModal.jsx`**: contiene dettagli e recensioni del film selezionato.
- **`MovieDetails.jsx`**: recupera informazioni aggiuntive tramite `imdbID`.
- **`GetComment.jsx`**: recupera le recensioni, permette la loro eliminazione e contiene il form di inserimento.
- **`CommentList.jsx`**: visualizza commenti, voti e autori.
- **`PostComment.jsx`**: invia una nuova recensione e richiede l'aggiornamento della lista.
- **`Footer.jsx`**: riproduce il footer in stile Netflix.
- **`data/api.js`**: centralizza endpoint e variabili d'ambiente delle API.

## 💡 Logiche interessanti del progetto

### 1. State condiviso tra navbar e pagina

La query è gestita dal componente padre `App` e passata ai componenti figli tramite props:

```jsx
class App extends Component {
    state = { query: "" };

    render() {
        return (
            <>
                <Navigation
                    query={this.state.query}
                    changeQuery={(value) => this.setState({ query: value })}
                />
                <Home query={this.state.query} />
                <Footer />
            </>
        );
    }
}
```

In `Home` un rendering condizionale sostituisce le tre gallerie con i risultati quando `query.trim()` non è vuota.

### 2. Debounce e AbortController

`MovieGallery` attende **400 ms** dopo la modifica della ricerca prima di lanciare una nuova richiesta. Il controller interrompe le richieste precedenti:

```jsx
componentDidUpdate(prevProps) {
    if (prevProps.search !== this.props.search) {
        this.controller?.abort();
        clearTimeout(this.searchTimeout);

        this.searchTimeout = setTimeout(() => {
            this.fetchMovies();
        }, 400);
    }
}

componentWillUnmount() {
    clearTimeout(this.searchTimeout);
    this.controller?.abort();
}
```

In `fetchMovies`, la chiamata utilizza `signal: controller.signal` per consentire l'annullamento.

### 3. Recupero dei dettagli tramite `imdbID`

Il click su una card seleziona il film. La modale passa il suo identificativo al componente `MovieDetails`, che interroga OMDb tramite il parametro `i`:

```jsx
<MovieDetails
    key={movie.imdbID}
    movieId={movie.imdbID}
/>
```

### 4. Fallback delle locandine

Per i film privi di poster, la card utilizza un'immagine locale. `onError` gestisce anche i link non funzionanti:

```jsx
<Card.Img
    src={movie.Poster === "N/A" ? noPoster : movie.Poster}
    alt={movie.Title}
    onError={(e) => {
        if (e.currentTarget.src !== noPoster) {
            e.currentTarget.src = noPoster;
        }
    }}
/>
```

### 5. Recensioni: aggiornamento dopo il POST

Dopo un POST riuscito, `PostComment` richiama la funzione di aggiornamento ricevuta dal componente padre:

```jsx
this.setState({ comment: "", rate: "" });
this.props.refresh();
```

La prop è passata da `GetComment`:

```jsx
<PostComment
    imdbID={this.props.imdbID}
    refresh={this.getComments}
/>
```

### 6. Eliminazione senza ricaricare la pagina

Dopo una DELETE riuscita, lo state delle recensioni viene aggiornato con `filter()`:

```jsx
this.setState((prevState) => ({
    comments: prevState.comments.filter((item) => item._id !== id)
}));
```

## 🚀 Installazione e avvio

**1. Clona la repository:**

```bash
git clone https://github.com/m1ri-C4/progetto-settimana-9.git
cd progetto-settimana-9
```

**2. Installa le dipendenze:**

```bash
npm install
```

**3. Crea un file `.env.local` nella cartella principale del progetto:**

```env
VITE_OMDB_KEY=la_tua_chiave_omdb
VITE_TOKEN=il_tuo_token_strive
```

Per le chiavi e la documentazione consulta [OMDb API](https://www.omdbapi.com/) e la documentazione fornita per la Strive School API.

> **Attenzione:** non caricare credenziali reali su GitHub. Le variabili `VITE_` sono accessibili nel codice frontend compilato: per un'applicazione pubblica con credenziali riservate è necessario un backend che le protegga.

**4. Avvia il progetto:**

```bash
npm run dev
```

**5. Genera una build di produzione (opzionale):**

```bash
npm run build
```

## 📱 Interfaccia

La pagina adotta un tema scuro ispirato a Netflix. Il layout si adatta a diverse dimensioni di schermo tramite il sistema di griglie di Bootstrap, la navbar collassabile e media query CSS personalizzate.

---

**Progetto didattico, fatto con Epicode.**

