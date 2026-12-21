import type { Lang } from "./content";
import { pick } from "./onprem";

export function venticodeUseCases(lang: Lang) {
  const t = pick(lang);
  return [
    {
      id: "cases-software",
      title: "Software",
      items: [
        {
          icon: "cloud",
          title: t("Sviluppo SaaS", "SaaS development"),
          request: t(
            "Crea un portale in cui ogni studio medico possa vedere solo i propri appuntamenti.",
            "Build a booking portal where each clinic can only see its own appointments.",
          ),
          how: t(
            "Progetta le tabelle, scrive le API e crea il calendario. Simula due studi e verifica che gli utenti di uno non possano aprire le prenotazioni dell’altro.",
            "Designs the tables, writes the API and builds the calendar. It sets up two test clinics and checks that a user from one can’t open a booking from the other.",
          ),
          result: t(
            "Un prototipo da provare nel browser e test automatici sui permessi.",
            "A prototype you can try in the browser and automated access tests.",
          ),
        },
        {
          icon: "restart",
          title: t("Riscrittura di software", "Software rewrites"),
          request: t(
            "Riscrivi in Python il modulo di fatturazione in PHP senza cambiare i totali.",
            "Rewrite the PHP billing module in Python and keep invoice totals unchanged.",
          ),
          how: t(
            "Trasforma le fatture di esempio in test, riscrive il calcolo e confronta le due versioni voce per voce, inclusi sconti, IVA e arrotondamenti.",
            "Turns sample invoices into tests, rewrites the calculation and compares both versions line by line, including discounts, VAT and rounding.",
          ),
          result: t(
            "Il nuovo modulo e un elenco degli scostamenti da verificare prima della migrazione.",
            "The new module and a list of discrepancies to review before migration.",
          ),
        },
        {
          icon: "discovery",
          title: "Reverse engineering",
          request: t(
            "Il nostro gestionale blocca alcuni ordini. Quali regole applica?",
            "Our order system puts some orders on hold. Which rules does it apply?",
          ),
          how: t(
            "Segue il percorso dell’ordine nel codice, dalla schermata di conferma al database. Confronta un ordine accettato e uno bloccato per individuare il controllo che li distingue.",
            "Traces the order through the code from the confirmation screen to the database. It compares an accepted order with one on hold to identify the check that sets them apart.",
          ),
          result: t(
            "Una mappa delle regole con riferimenti ai file e un test che riproduce il blocco.",
            "A map of the rules with source file references and a test that reproduces the hold.",
          ),
        },
      ],
    },
    {
      id: "cases-office",
      title: t("Ufficio e clienti", "Office and customers"),
      items: [
        {
          icon: "terminal",
          title: t("Lavoro d’ufficio", "Office work"),
          request: t(
            "Riunisci i fogli Excel delle filiali e segnalami le note spese duplicate.",
            "Combine the Excel files from our branches and flag duplicate expense claims.",
          ),
          how: t(
            "Prepara uno script che uniforma date e importi, confronta dipendente, giorno e numero di ricevuta e conserva il riferimento al file di origine.",
            "Writes a script to standardise dates and amounts, match claims by employee, date and receipt number, and trace each entry back to its source file.",
          ),
          result: t(
            "Un foglio riepilogativo con i possibili duplicati evidenziati e uno script da riusare ogni mese.",
            "A summary spreadsheet with possible duplicates highlighted and a script you can reuse each month.",
          ),
        },
        {
          icon: "users",
          title: t("Assistenza clienti", "Customer support"),
          request: t(
            "Quali domande si ripetono nei ticket di questo mese? Prepara le risposte per il team.",
            "Which questions keep coming up in this month’s tickets? Draft answers for the team.",
          ),
          how: t(
            "Raggruppa i ticket esportati per argomento, cerca le risposte nel manuale del prodotto e segnala le domande che il manuale lascia aperte.",
            "Groups exported tickets by topic, looks up answers in the product manual and flags questions the manual doesn’t cover.",
          ),
          result: t(
            "Una bozza di FAQ in ordine di frequenza, con i riferimenti al manuale da verificare prima della pubblicazione.",
            "A draft FAQ ranked by frequency, with links to the relevant manual sections for review before publication.",
          ),
        },
        {
          icon: "ops",
          title: t("Presentazioni commerciali", "Sales presentations"),
          request: t(
            "Trasforma questa proposta tecnica in cinque slide per il cliente.",
            "Turn this technical proposal into five slides for the client.",
          ),
          how: t(
            "Con il plugin Design organizza la proposta intorno agli obiettivi del cliente, illustra le fasi del lavoro e riporta costi e tempi dal preventivo.",
            "Uses the Design plugin to structure the pitch around the client’s goals, illustrate project milestones and pull costs and timelines from the quote.",
          ),
          result: t(
            "Una presentazione modificabile da rivedere con il team commerciale prima dell’incontro.",
            "An editable slide deck to review with the sales team before the meeting.",
          ),
        },
      ],
    },
    {
      id: "cases-cad",
      title: t("CAD e produzione", "CAD and production"),
      items: [
        {
          icon: "sliders",
          title: t("Progettazione CAD", "CAD design"),
          request: t(
            "Crea tre varianti di questa piastra cambiando la distanza tra i fori.",
            "Create three versions of this plate with different hole spacings.",
          ),
          how: t(
            "Scrive una macro Python per FreeCAD che legge le misure dalla tua tabella, aggiorna il modello parametrico ed esporta una copia per ogni variante.",
            "Writes a Python macro for FreeCAD that reads dimensions from your table, updates the parametric model and exports a copy of each variant.",
          ),
          result: t(
            "Una macro riutilizzabile e, dopo averla eseguita in FreeCAD, tre file STEP da controllare prima della produzione.",
            "A reusable macro that produces three STEP files when you run it in FreeCAD, ready for engineering review.",
          ),
        },
        {
          icon: "overlay",
          title: t("Produzione e magazzino", "Production and inventory"),
          request: t(
            "Abbiamo tutti i componenti per assemblare 200 unità entro venerdì?",
            "Do we have the parts to assemble 200 units by Friday?",
          ),
          how: t(
            "Calcola le quantità richieste dalla distinta base, sottrae le scorte già impegnate e considera solo le consegne previste entro la scadenza.",
            "Calculates requirements from the bill of materials, deducts reserved stock from inventory and counts only deliveries due by the deadline.",
          ),
          result: t(
            "Un elenco dei componenti mancanti, con codici e quantità da ordinare o sollecitare.",
            "A shortage list with part numbers and quantities to order or chase up with suppliers.",
          ),
        },
      ],
    },
    {
      id: "cases-data",
      title: t("Analisi dei dati", "Data analysis"),
      items: [
        {
          icon: "provisioning",
          title: t("Analisi di big data", "Big data analysis"),
          request: t(
            "Tra milioni di eventi, in quale fase del pagamento aumentano gli errori?",
            "Across millions of events, which payment step is seeing more errors?",
          ),
          how: t(
            "Scrive una query SQL, la prova su un campione e la esegue nel tuo data warehouse. Esclude i duplicati e confronta il tasso di errore di ogni fase con la settimana precedente.",
            "Writes a SQL query, tests it on a sample and runs it in your data warehouse. It removes duplicates and compares each step’s error rate with the previous week.",
          ),
          result: t(
            "Una query riutilizzabile e una tabella che evidenzia dove gli errori sono aumentati di più.",
            "A reusable query and a table showing where error rates rose the most.",
          ),
        },
        {
          icon: "bars",
          title: "Business analytics",
          request: t(
            "Le vendite crescono, ma il margine cala. Quali prodotti incidono di più?",
            "Sales are up but margins are down. Which products contribute most to the drop?",
          ),
          how: t(
            "Unisce i dati di vendita e di costo per prodotto. Confronta gli ultimi due trimestri e separa l’effetto degli sconti da quello dei costi di acquisto.",
            "Matches sales and costs by product, compares the last two quarters and separates the impact of discounts from changes in purchase costs.",
          ),
          result: t(
            "Un report sui margini per prodotto e canale che ti aiuta a decidere quali prezzi o sconti rivedere.",
            "A margin report by product and channel to help you decide which prices or discounts to review.",
          ),
        },
      ],
    },
  ];
}
