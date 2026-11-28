# Portfolio – Taoufik El Khatab

Sito statico professionale realizzato con React, TypeScript e Vite. È configurato per essere pubblicato su GitHub Pages.

## Avvio locale

```powershell
npm install
npm run dev
```

Per controllare la versione compilata:

```powershell
npm run build
npm run preview
```

## Dati modificabili

Modifica i contenuti del cliente, i recapiti, le esperienze e i progetti in `src/data/portfolio.ts`.

- Le traduzioni dell'interfaccia sono in `src/i18n/translations.ts`.
- Se una traduzione del cliente manca, il sito usa automaticamente la versione italiana.
- Il luogo è indicato solo se configurato.
- Nessuna qualifica o iscrizione professionale viene inventata dal sito.

## Ritratto

Il ritratto attuale è stato copiato nella cartella:

```text
public/images/ritratto.jpeg
```

Per sostituirlo, salva il file autorizzato in `public/images/ritratto.jpeg`, oppure cambia il percorso `portrait` in `src/data/portfolio.ts`. Per una versione ottimizzata si consiglia un'immagine WebP in `public/images/ritratto.webp` e il relativo percorso.

## Immagine della sezione iniziale

Lo sfondo della homepage è `public/images/hero-edificio-ftth.jpg`, ricavato dall'area architettonica dell'immagine di riferimento senza testi o pulsanti. Il sito lo carica con il prefisso `import.meta.env.BASE_URL`, quindi funziona anche su GitHub Pages. Per sostituirlo, salva un'immagine autorizzata allo stesso percorso; la griglia CAD, la gru e le linee di fibra ottica restano sovrapposte.

## Curriculum PDF

Il CV PDF principale è:

```text
public/cv/CV_Cliente.pdf
```

Se sono disponibili CV distinti per lingua, aggiungi i file in `public/cv/` e configura i percorsi nel campo `cv` di `src/data/portfolio.ts`, per esempio:

```ts
cv: {
  it: '/cv/CV_Cliente.pdf',
  en: '/cv/CV_Cliente_en.pdf',
  fr: '/cv/CV_Cliente_fr.pdf',
}
```

Se manca un PDF di una lingua, il sito usa il PDF italiano e mostra la dicitura «Questo CV è disponibile nella versione italiana».

## Progetti

Le schede progetto sono definite nell'array `projects` in `src/data/portfolio.ts`. Ogni progetto può avere:

- titolo e descrizione tradotti;
- località;
- attività svolte;
- immagini in `public/images/`;
- uno o più collegamenti esterni;
- fasi o passaggi illustrativi.

Il progetto dimostrativo «Rilievo di un appartamento» può essere disattivato impostando a `false` il campo `demoEnabled` nello stesso file.

Per duplicarlo:

1. copia uno degli oggetti già presenti nell'array `projects`;
2. assegnagli un nuovo `id` univoco;
3. inserisci titoli e descrizioni;
4. aggiungi le attività reali;
5. aggiungi immagini autorizzate in `public/images/`;
6. aggiungi i collegamenti nella proprietà `links`.

Le etichette dei link possono essere quelle già previste nel modello: «Apri il progetto», «Consulta la planimetria» o «Vedi la presentazione». Mostra solo i link configurati.

Esempio:

```ts
links: [
  { label: 'Consulta la planimetria', url: '/documenti/planimetria.pdf' },
  { label: 'Vedi la presentazione', url: 'https://esempio.it/presentazione' },
]
```

Le pagine progetto sono gestite tramite URL hash, per esempio `/#/it/projects/nome-progetto`. In questo modo si aprono direttamente anche su GitHub Pages. Se la lingua viene modificata da una pagina progetto, la pagina corrente e lo stesso progetto restano conservati.

## Lingue

Sono disponibili italiano, inglese, francese, tedesco, arabo, spagnolo e lussemburghese. La lingua viene memorizzata nel browser. L'arabo attiva automaticamente `lang="ar"` e `dir="rtl"`.

## Pubblicazione su GitHub Pages

Il repository è configurato per essere pubblicato all'indirizzo:

```text
https://halaslama.github.io/portfolio-geometra/
```

Il progetto include il workflow `.github/workflows/deploy.yml`. Dopo il primo push nel ramo `main`, GitHub Actions pubblica automaticamente `dist`.

1. Crea un repository GitHub e carica i file.
2. In `vite.config.ts`, imposta `base` sul nome del repository:

```ts
export default defineConfig({
  base: '/nome-repository/',
});
```

Per un dominio personalizzato o l'utente GitHub `nomeutente.github.io`, usa `base: '/'`.

3. Attiva GitHub Pages nelle impostazioni del repository e seleziona GitHub Actions.
4. Dopo il primo push sul ramo principale, esegui la build con `npm run build`.
5. Pubblica la cartella `dist` tramite il flusso GitHub Pages oppure aggiungi un workflow Actions che esegua installazione, build e deploy.

## Collegamento cliccabile nel PDF allegato a un email

Apri il PDF da allegare nell'applicazione PDF preferita. Aggiungi un collegamento testuale o un pulsante sopra la dicitura «Portfolio e progetti» e imposta come destinazione l'indirizzo completo del sito pubblicato, per esempio:

```text
https://nomeutente.github.io/nome-repository/
```

Salva il PDF modificato e allega tale copia all'email.
