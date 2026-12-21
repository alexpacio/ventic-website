import type { Lang } from "./content";
import { LICMAN_URL, pick } from "./onprem";
import catalogue from "./venticodeCatalog.json";

// Mirror of Licman's catalog/venticode.json and monthly Venticode plan.
// Keep the copy static so a public page view never calls the licensing service.
export const seatCents = 990;
export const buyUrl = LICMAN_URL + "showcase?product=venticode";
const productId = "5c01b242-08c0-4f83-b8b6-9865c2038d69";

export function venticodeOffer(lang: Lang) {
  const t = pick(lang);
  const price = new Intl.NumberFormat(t("it-IT", "en-IE"), { style: "currency", currency: "EUR" }).format(seatCents / 100);
  const areas = catalogue.map(row => {
    const [title, intro, ...pairs] = row[lang];
    const topics = pairs.flatMap((heading, i) => i % 2 ? [] : [{ heading, body: pairs[i + 1] }]);
    return { title, intro, topics, image: row.image && `/venticode/${row.image}.jpg` };
  });
  return {
    price,
    unit: t("per postazione al mese", "per seat per month"),
    buy: t("Acquista su Licman", "Buy on Licman"),
    pdf: t("Brochure PDF", "PDF brochure"),
    brochureUrl: `${LICMAN_URL}commercial/brochures/${productId}/document?currency=eur&language=${lang}&format=pdf`,
    subscription: t("Abbonamento mensile · IVA esclusa", "Monthly subscription · VAT excluded"),
    features: areas.filter(a => a.image),
    comparison: areas[6],
    licence: areas[7],
  };
}
