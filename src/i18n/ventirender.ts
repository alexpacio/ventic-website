import type { Lang } from "./content";
import { pick } from "./onprem";

export function ventirender(lang: Lang) {
  const t = pick(lang);
  return {
    title: t("Ventirender — Dallo schizzo al render con l’AI", "Ventirender — From sketch to render with AI"),
    lead: t(
      "Trasforma schizzi, viste CAD e foto in render fotorealistici con l’AI. Scegli i materiali, regola le luci e modifica ogni dettaglio.",
      "Turn sketches, CAD views and photos into photorealistic renders with AI. Choose materials, adjust lighting and refine every detail."
    ),
    scenes: [
      {
        title: t("Da schizzo", "From a sketch"),
        before: "schizzo", after: "render", split: 39,
        labels: [t("Schizzo", "Sketch"), "Render"],
        alt: t("Lo schizzo a matita e il render del soggiorno con vista sul bosco innevato", "Pencil sketch and render of a living room overlooking a snowy forest"),
      },
      {
        title: t("Da foto", "From a photo"),
        before: "stanza-grezza", after: "cucina", split: 42,
        labels: [t("Foto", "Photo"), "Render"],
        alt: t("Una stanza al grezzo e la cucina finita con isola in marmo", "An unfinished room and the fitted kitchen with a marble island"),
      },
      {
        title: t("Modifica arredo", "Edit furniture"),
        before: "render", after: "poltrona-verde", split: 78,
        labels: [t("Avorio", "Ivory"), t("Verde bosco", "Forest green")],
        alt: t("La stessa poltrona in tessuto avorio e in velluto verde bosco", "The same armchair in ivory fabric and forest green velvet"),
      },
    ],
    steps: [
      {
        file: "1-viste", title: t("Viste", "Views"),
        body: t(
          "Riunisci nello stesso progetto una pianta, lo schizzo e le schermate CAD. Scegli la vista principale e descrivi cosa deve diventare l’ambiente. Puoi partire anche da una foto del cantiere.",
          "Bring a floor plan, sketch and CAD screenshots into one project. Choose the main view and describe the space you have in mind. You can also start with a site photo."
        ),
      },
      {
        file: "2-stile", title: t("Stile", "Style"),
        body: t(
          "Ventirender ricava dalle viste una palette e un foglio di stile. Correggilo a parole e blocca ciò che vuoi mantenere, dalla luce della sera all’ottica della camera. Le tue scelte accompagnano bozze, render finali e video.",
          "Ventirender builds a palette and style sheet from your views. Adjust it in words and lock the settings you want to keep, from evening light to the camera lens. Your choices carry through to drafts, final renders and video."
        ),
      },
      {
        file: "3-materiali", title: t("Materiali", "Materials"),
        body: t(
          "Trascina la foto di un campione sul pavimento. Indica se vuoi riprendere la posa, il colore o entrambi e regola la fedeltà all’immagine. Puoi assegnare lo stesso materiale a più punti e a tutte le viste.",
          "Drag a sample photo onto the floor. Specify whether to match the pattern, the colour or both, and adjust how closely to follow the reference. Reuse one material across several points and views."
        ),
      },
      {
        file: "4-luci", title: t("Luci", "Lighting"),
        body: t(
          "Posiziona sospensioni, faretti o strisce LED sul disegno. Regola temperatura, intensità e ampiezza del fascio. Nell’anteprima vedi come cambia la stanza quando sposti il sole o riduci la luce che entra dalla vetrata.",
          "Place pendant lights, spotlights or LED strips on the drawing. Adjust colour temperature, intensity and beam width. Preview how the room changes as you move the sun or dim the light coming through the window."
        ),
      },
      {
        file: "5-render", title: t("Render", "Render"),
        body: t(
          "Scegli una bozza fedele al disegno o lascia all’AI più libertà sugli arredi. Genera fino a quattro varianti per volta nell’app, confrontale con l’originale e segna le preferite con una stella.",
          "Stick closely to the drawing or give AI more freedom to suggest furnishings. Generate up to four variants at a time in the app, compare them with the original and star your favourites."
        ),
      },
      {
        file: "6-modifica", title: t("Modifiche", "Edits"),
        body: t(
          "Seleziona un oggetto, un dettaglio o un’area a mano libera. Puoi eliminarlo o cambiarlo con una frase e una foto di riferimento. Fuori dalla selezione i pixel restano identici. Confronta il prima e il dopo e decidi se tenere la modifica.",
          "Select an object, a detail or a freehand area. Remove it or change it with a short instruction and a reference photo. Pixels outside the selection stay identical. Compare before and after to decide whether to keep the edit."
        ),
      },
      {
        file: "7-finale", title: t("Render finale", "Final render"),
        body: t(
          "Scegli quanto il render finale deve restare fedele alla bozza approvata. Con un modello compatibile puoi passare al 2K per una presentazione, al 4K per una tavola A3 o all’8K per una stampa di grande formato.",
          "Set how closely the final render should match the approved draft. With a compatible model, choose 2K for a presentation, 4K for an A3 board or 8K for a large print."
        ),
      },
      {
        file: "8-video", title: "Video",
        body: t(
          "Scegli il render di partenza e, se il modello lo consente, anche l’ultima inquadratura. Simula una camminata nella stanza o un’orbita attorno all’isola. Regola velocità, durata e audio d’ambiente ed esporta il video in MP4.",
          "Pick a starting render and, if the model supports it, the final frame. Walk through the room or orbit the kitchen island. Set the speed, duration and ambient sound, then export an MP4."
        ),
      },
      {
        file: "9-costi", title: t("Costi", "Costs"),
        body: t(
          "Simula il costo dell’intero progetto cambiando numero di bozze, modifiche, risoluzione e video. Fissa un limite di spesa e una soglia di conferma. Esporta il registro in CSV per confrontare le stime con gli importi effettivi.",
          "Estimate the whole project by adjusting drafts, edits, resolution and video count. Set a budget and a confirmation threshold. Export the log as a CSV to compare estimates with actual charges."
        ),
      },
    ],
    features: [
      {
        title: t("Disegni e foto", "Drawings and photos"),
        items: [
          [t("Sei tipi di vista", "Six kinds of view"), t("Schizzo a matita, schermata CAD, pianta, render, foto da rielaborare o ambiente da finire. Ventirender riconosce il tipo di immagine e si comporta di conseguenza. Se sbaglia, lo correggi tu.", "Pencil sketch, CAD screenshot, floor plan, render, photo to rework or unfinished room. Ventirender recognises each image and adapts to it. If it gets one wrong, you can change it.")],
          [t("Stanze da finire", "Unfinished rooms"), t("Carica la foto di un ambiente al grezzo e scrivi cosa deve diventare. Muri, aperture e inquadratura restano quelli reali. L’AI aggiunge finiture e arredi.", "Upload a photo of a bare room and describe what it should become. Walls, openings and framing stay true to the real space while AI adds finishes and furniture.")],
          [t("Correzioni allo schizzo", "Sketch corrections"), t("Modifica il disegno con una frase prima di generare il render. Il tratto a matita resta a matita e puoi sempre tornare all’originale.", "Edit the drawing with a sentence before you render it. Pencil lines stay pencil lines, and you can always go back to the original.")],
        ],
      },
      {
        title: t("Stile e materiali", "Style and materials"),
        items: [
          [t("Foglio di stile", "Style sheet"), t("Carattere, momento del giorno, esterno, palette, materiali, luce, ottica e cose da evitare. Le voci con il lucchetto restano uguali da un render all’altro.", "Character, time of day, outdoor weather, palette, materials, light, lens and things to avoid. Locked entries stay the same from one render to the next.")],
          [t("Materiali numerati", "Numbered materials"), t("Clicca un punto del disegno e assegna un campione, una descrizione o entrambi. L’AI riceve gli stessi numeri che vedi tu, così il rovere finisce sul pavimento e il velluto sulla poltrona.", "Click a point on the drawing and assign a sample, a description or both. AI receives the same numbers you see, so the oak goes on the floor and the velvet on the armchair.")],
          [t("Fedeltà al campione", "Sample fidelity"), t("Decidi da 0 a 100 quanto seguire la foto del materiale e cosa prendere: solo il colore, solo la posa o entrambi.", "Choose from 0 to 100 how closely to follow the material photo, and what to take from it: just the colour, just the pattern or both.")],
        ],
      },
      {
        title: t("Luci", "Lighting"),
        items: [
          [t("Cinque tipi di luce", "Five light types"), t("Sospensioni, faretti, strisce LED, lampade e fuoco del camino. Per ognuna regoli intensità, ampiezza e temperatura, da 1500 a 10000 K.", "Pendants, spotlights, LED strips, lamps and fireplaces. Set intensity, spread and colour temperature for each, from 1500 to 10000 K.")],
          [t("Luce da fuori", "Light from outside"), t("Imposta la direzione del sole e quanta luce entra dalle vetrate. Momento e tempo atmosferico vengono dal foglio di stile.", "Set the direction of the sun and how much light comes through the windows. Time of day and weather come from the style sheet.")],
          [t("Anteprima gratuita", "Free preview"), t("L’effetto delle luci si calcola sul tuo computer mentre sposti i cursori, senza consumare credito AI. Puoi anche copiare l’atmosfera da una foto.", "The lighting effect is worked out on your computer as you move the sliders, with no AI credit used. You can also copy the mood from a photo.")],
        ],
      },
      {
        title: t("Render e revisioni", "Renders and revisions"),
        items: [
          [t("Libertà dell’AI", "AI freedom"), t("Fedele non aggiunge nulla che non sia disegnato o richiesto. Equilibrata completa tessuti e piccoli oggetti. Libera propone arredi dove il disegno è vuoto, senza spostare muri e aperture.", "Faithful adds nothing you haven’t drawn or requested. Balanced fills in fabrics and small objects. Free suggests furnishings where the drawing is empty, without moving walls or openings.")],
          [t("Fedeltà al disegno", "Drawing fidelity"), t("La finestra è rimasta al suo posto? Ventirender confronta contorni e profondità con il disegno e assegna un punteggio da 0 a 100. Così individui le bozze da ricontrollare.", "Has the window moved? Ventirender compares outlines and depth with your drawing and gives a score from 0 to 100, so you can spot the drafts to check again.")],
          [t("Note e storico", "Notes and history"), t("Lascia una nota nel punto da correggere: guiderà la bozza successiva. Puoi ripartire da qualsiasi versione, le altre restano nello storico.", "Leave a note where you want a change and it will guide the next draft. Branch from any version while the others stay in the history.")],
        ],
      },
      {
        title: t("Modifiche mirate", "Targeted edits"),
        items: [
          [t("Selezione con un clic", "One-click selection"), t("Clicca un arredo e scegli se prenderlo intero, solo una parte o un dettaglio. Puoi aggiungere altri oggetti o disegnare l’area a mano.", "Click a piece of furniture and choose the whole object, a part or a detail. Add more objects or draw the area by hand.")],
          [t("Il resto non cambia", "Everything else stays put"), t("Fuori dalla selezione i pixel restano identici all’originale. Il cliente vede solo la modifica che ti ha chiesto.", "Outside the selection, every pixel matches the original. Your client sees only the change they asked for.")],
          [t("Tieni o scarta", "Keep or discard"), t("Confronta prima e dopo trascinando la linea sull’immagine. Anche le modifiche scartate restano nello storico.", "Drag the line across the image to compare before and after. Discarded edits stay in the history too.")],
        ],
      },
      {
        title: t("Finale e video", "Final render and video"),
        items: [
          [t("Quattro formati", "Four formats"), t("Salva in PNG, JPEG, WebP o TIFF. La risoluzione arriva fino a 8K con i modelli che la supportano.", "Save as PNG, JPEG, WebP or TIFF. Resolution goes up to 8K with models that support it.")],
          [t("Sei movimenti di camera", "Six camera moves"), t("Avvicina, allontana, laterale, orbita a sinistra o a destra e camminata ad altezza occhi. Scegli durata e velocità.", "Push in, pull out, lateral, orbit left or right, and a walkthrough at eye level. Choose the length and pace.")],
          [t("Primo e ultimo fotogramma", "First and last frame"), t("Parti da un render approvato e, se il modello lo permette, indica l’inquadratura d’arrivo. Puoi aggiungere l’audio d’ambiente.", "Start from an approved render and, if the model allows it, set the closing frame. You can add ambient sound.")],
        ],
      },
      {
        title: t("Spesa sotto controllo", "Spending control"),
        items: [
          [t("Conferma e limite", "Confirmation and limit"), t("Vedi il costo previsto prima di ogni invio. Sopra 0,50 $ l’app chiede conferma e ogni progetto parte con un limite di 20 $. Puoi cambiare entrambe le cifre.", "See the estimated cost before each request. Above $0.50 the app asks you to confirm, and each project starts with a $20 limit. You can change both amounts.")],
          [t("Lavori al sicuro", "Protected jobs"), t("Ogni richiesta viene salvata su disco prima di partire. Se l’app si chiude, alla riapertura riprende il lavoro senza pagarlo due volte.", "Each request is saved to disk before it is sent. If the app closes, it picks up the job when you reopen it, without paying twice.")],
          [t("Registro in CSV", "CSV log"), t("Confronta previsto ed effettivo per ogni richiesta ed esporta il registro per la contabilità dello studio.", "Compare estimated and actual costs for each request, and export the log for your studio’s accounts.")],
        ],
      },
      {
        title: t("In studio", "In the studio"),
        items: [
          [t("Un unico file di progetto", "One project file"), t("Esporta viste, versioni e immagini in un file .ventirender. Un collega lo apre su un altro computer e riprende da dove eri rimasto.", "Export views, versions and images as a single .ventirender file. A colleague can open it on another computer and carry on where you left off.")],
          [t("Riga di comando", "Command line"), t("Le stesse funzioni dal terminale, con risposte in JSON per gli script. Puoi aprire l’app con le immagini già caricate.", "The same features from your terminal, with JSON output for scripts. You can also open the app with your images already loaded.")],
          [t("AI locale", "Local AI"), t("Selezione degli oggetti, profondità, punteggio di fedeltà e anteprima delle luci funzionano sul tuo computer. La chiave di OpenRouter resta nel portachiavi del sistema.", "Object selection, depth, fidelity scores and lighting previews run on your computer. Your OpenRouter key stays in the system keychain.")],
        ],
      },
    ],
    requirements: [
      {
        title: "Mac",
        rows: [
          [t("Sistema", "System"), t("macOS 26 o successivo", "macOS 26 or later")],
          [t("Processore", "Processor"), "Apple Silicon"],
          [t("AI locale", "Local AI"), t("CoreML, su Neural Engine e scheda grafica", "CoreML, on the Neural Engine and GPU")],
          [t("Grafica", "Graphics"), "Metal"],
        ],
      },
      {
        title: "Windows",
        rows: [
          [t("Sistema", "System"), t("Windows 11 24H2 o successivo", "Windows 11 24H2 or later")],
          [t("Processore", "Processor"), t("x64 o ARM64", "x64 or ARM64")],
          [t("AI locale", "Local AI"), t("Windows ML con modelli ONNX, su scheda grafica o acceleratori Intel, AMD, NVIDIA e Qualcomm", "Windows ML with ONNX models, on the GPU or on Intel, AMD, NVIDIA and Qualcomm accelerators")],
          [t("Grafica", "Graphics"), "DirectX 12"],
        ],
      },
    ],
    questions: [
      [
        t("Serve un modello 3D?", "Do I need a 3D model?"),
        t("Basta uno schizzo a matita, una schermata CAD, un render di prova o una foto. Puoi importare immagini PNG, JPG, WebP e HEIC, oltre ai PDF.", "A pencil sketch, a CAD screenshot, a draft render or a photo is enough. You can import PNG, JPG, WebP, HEIC and PDF files."),
      ],
      [
        t("Quali file posso consegnare al cliente?", "Which files can I deliver to a client?"),
        t("Puoi salvare i render in PNG, JPEG, WebP o TIFF ed esportare i video in MP4. Le risoluzioni disponibili dipendono dal modello scelto.", "Save renders as PNG, JPEG, WebP or TIFF files and export videos as MP4. Available resolutions depend on your chosen model."),
      ],
      [
        t("Come collego il mio account OpenRouter?", "How do I connect my OpenRouter account?"),
        t("Apri le impostazioni di Ventirender e scegli «Accedi con OpenRouter». L’app usa il tuo account per le richieste ai modelli AI e ti mostra una stima del costo prima di ogni invio.", "Open Ventirender settings and choose “Sign in with OpenRouter”. The app uses your account for AI model requests and shows an estimate before each one."),
      ],
      [
        t("Come scelgo chi elabora le immagini?", "How do I choose who processes my images?"),
        t("Nelle impostazioni puoi chiedere a OpenRouter di escludere i fornitori che usano i dati per addestrare i modelli. La selezione degli oggetti e la stima della profondità avvengono sul tuo computer.", "In settings, you can ask OpenRouter to exclude providers that use your data for training. Object selection and depth estimation run on your computer."),
      ],
      [
        t("Cosa succede se chiudo l’app durante un render?", "What happens if I close the app during a render?"),
        t("Ventirender registra le richieste prima dell’invio. Alla riapertura del progetto riprende i lavori in sospeso. Nel registro puoi controllare le richieste ancora da verificare e i relativi addebiti.", "Ventirender records requests before sending them. When you reopen the project, it resumes pending jobs. The log shows which requests and charges still need checking."),
      ],
      [
        t("Posso automatizzare il lavoro in studio?", "Can I automate my studio workflow?"),
        t("Sì. Dalla riga di comando puoi creare progetti, generare varianti ed esportare i risultati. Usa --dry-run per vedere il costo prima dell’invio, --max-cost per limitarlo e --json per leggere i risultati da uno script.", "Yes. Use the command line to create projects, generate variants and export results. Use --dry-run to check costs in advance, --max-cost to cap spending and --json to process results in a script."),
      ],
    ],
  };
}
