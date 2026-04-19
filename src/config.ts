import editions from "@assets/data/editions.json";
import trimToLimit from "./lib";

const currentEdition = editions.sort((a, b) => b.year - a.year)[0];

export const site = {
    name: "Automatic Condei",
    description: 'Revista Liceului de Informatică "Tiberiu Popoviciu" Cluj-Napoca',
    currentMetadata: currentEdition,
    currentEdition: currentEdition.edition,
    currentYear: currentEdition.year,
    currentTitle: currentEdition.title,
    currentDescription: trimToLimit(currentEdition.description),
    currentChiefEditors: currentEdition.chiefEditors,
    currentTeam: currentEdition.team,
    url: "https://revista.tpopoviciu.ro",
    language: "ro-RO",
} as const;
