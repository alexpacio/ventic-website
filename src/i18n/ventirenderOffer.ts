import type { Lang } from "./content";
import { LICMAN_URL, pick } from "./onprem";
import sizes from "./ventirenderDownloads.json";

// Mirror of the monthly Ventirender plan in Licman's catalog/products.json.
export const version = "0.1.3";
export const buyUrl = LICMAN_URL + "showcase?product=ventirender";
export const demoUrl = LICMAN_URL + "app?view=products";
const root = `https://ventic-public-release-artifacts.s3.fra.databucket.eu/ventirender/${version}/`;
export const checksums = root + "SHA256SUMS";

export function ventirenderPackages(lang: Lang) {
  const t = pick(lang);
  const number = new Intl.NumberFormat(t("it-IT", "en-GB"), { maximumFractionDigits: 0 });
  const file = (suffix: keyof typeof sizes) => ({
    href: `${root}Ventirender-${version}${suffix}`,
    size: number.format(sizes[suffix] / 1_000_000) + " MB",
  });
  const smartscreen = t("Se SmartScreen lo blocca: Ulteriori informazioni → Esegui comunque.", "If SmartScreen blocks it: More info → Run anyway.");
  return [
    {
      ...file(".dmg"), title: "Mac", type: "DMG", detail: "Apple Silicon",
      body: t("Trascina Ventirender in Applicazioni. Se macOS lo blocca: Impostazioni di Sistema → Privacy e sicurezza → Apri comunque.", "Drag Ventirender to Applications. If macOS blocks it: System Settings → Privacy & Security → Open Anyway."),
    },
    { ...file("-x64-setup.exe"), title: "Windows x64", type: "EXE", detail: "Intel, AMD", body: smartscreen },
    { ...file("-arm64-setup.exe"), title: "Windows ARM64", type: "EXE", detail: "Snapdragon", body: smartscreen },
  ];
}
