// Hunts de level alto, parte 3: as três áreas do Winter Update 2026 (Banner's Return, 30/11/2026).
// Bichos, vida, exp, mitigação e resistências: TibiaWiki (Infobox Creature), consulta em 12/12/2026.
// Acesso e scorch level: TibiaWiki, Banner's Return Quest/Spoiler. Densidade e dificuldade comparada: tibia.com, notícia
// "Winter Update 2026" (Updates/15.40.bc14e9 na TibiaWiki). A TibiaWiki ainda não lista ataques nem separa as creatures por
// área; a divisão abaixo segue o tibia.com (omega knights no Onyx Massif e na Darkfire Gorge, Builders na Red Gullet) e o
// spoiler (Builders também nos telhados da Darkfire Gorge). Elemento e charm calculados a partir das resistências.
import type { Hunt } from "./hunts";
import { SET_DEATH, c } from "./hunts-high";

const BANNER = "Banner's Return Quest (Premium e The Order of the Stag Quest concluída)";
const SEM_ATAQUES = "A TibiaWiki ainda não lista.";

const OMEGA_COMUNS = [
  { ...c("Omega Battler", 11200, 9000, 3.45, [97, 104, 114, 107, 82, 108, 90], SEM_ATAQUES), weight: 1 },
  { ...c("Omega Bulwark", 11400, 8600, 3.73, [95, 112, 106, 106, 92, 104, 96], SEM_ATAQUES), weight: 1 },
  { ...c("Omega Bastion", 10600, 8400, 3.92, [95, 110, 108, 105, 92, 109, 96], SEM_ATAQUES), weight: 1 },
];
const BUILDERS = [
  { ...c("Omega Cinderflayer", 31400, 45500, 3.92, [94, 110, 108, 105, 92, 109, 96], SEM_ATAQUES), weight: 1 },
  { ...c("Omega Moonbreaker", 33800, 48500, 3.73, [92, 112, 106, 106, 92, 104, 96], SEM_ATAQUES), weight: 1 },
  { ...c("Omega Rampart", 34500, 50500, 3.45, [94, 104, 114, 107, 82, 108, 92], SEM_ATAQUES), weight: 1 },
];
const ELEMENTO =
  "DEATH: 104 a 112% nas creatures. Fogo: 82 a 92%. Energia: 104 a 109%. O elemento que mais entra é holy (106 a 114%), bom para charm e para outras vocações.";
const JOGO = [
  "Master of Decay + Aura of Exposed Weakness.",
  "Rotação de death: Great Death Beam e Death Echo; fogo e energia só entram convertidos pela stance.",
  "Charm: Divine Wrath (holy, 106 a 114% em todas as creatures).",
];

export const HIGH_HUNTS_3: Hunt[] = [
  {
    id: "onyx-massif",
    name: "Onyx Massif (Omega knights)",
    city: "Bounac",
    access: `${BANNER}. Depois de descobrir quem matou a unidade da Captain Banner, o barco do Angler (a noroeste de Bounac) leva à ilha. Densidade de creatures moderada: o tibia.com diz que é um pouco mais fácil que a Bloodfire Gorge.`,
    floors: ["Área: Omega Battler, Omega Bulwark, Omega Bastion."],
    creatures: OMEGA_COMUNS,
    element: ELEMENTO,
    set: SET_DEATH,
    play: JOGO,
  },
  {
    id: "darkfire-gorge",
    name: "Darkfire Gorge (Omega knights)",
    city: "Bounac",
    access: `${BANNER}. Passagem pela porta do Ash Sentry no Onyx Massif, depois de levar a ele um orb de água (loot do Ash Jellyfish) e um orb de fogo (carregado em 10 Fire Elementals). Mais densa e aberta: o tibia.com diz que é um pouco mais difícil que a Bloodfire Gorge.`,
    floors: ["Chão: Omega Battler, Omega Bulwark, Omega Bastion.", "Telhados: os Builders (Omega Cinderflayer, Omega Moonbreaker, Omega Rampart)."],
    creatures: [...OMEGA_COMUNS, ...BUILDERS],
    element: ELEMENTO,
    set: SET_DEATH,
    play: JOGO,
    warning: "Matar 25 Builders aqui libera a entrada da Red Gullet (kills feitas antes da missão também contam).",
  },
  {
    id: "red-gullet",
    name: "Red Gullet (Builders)",
    city: "Bounac",
    access: `${BANNER}. Entrada liberada depois de matar 25 Builders nos telhados da Darkfire Gorge. Menos densa, mas os Builders atacam e defendem bem mais: o tibia.com diz que quem sofre no Onyx Massif ou na Darkfire Gorge vai ter dificuldade aqui.`,
    floors: ["Área: Omega Cinderflayer, Omega Moonbreaker, Omega Rampart."],
    creatures: BUILDERS,
    element: ELEMENTO,
    set: SET_DEATH,
    play: [
      ...JOGO,
      "Rings of the Gullet (Draining, Rending, Siphoning e Warding): level 300, vendidos pelo Ash Sentry; só funcionam dentro da Red Gullet. A TibiaWiki ainda não lista o efeito de cada um.",
    ],
    warning:
      "Scorch level: a dificuldade da Red Gullet também depende do scorch level do jogador. Para subir um nível, mate 250 Builders e use o Blood Onyx Core para chamar o Onyx Beast (75.000 de vida); matá-lo sobe 1 nível e zera a contagem. No nível 4 abre a sala do boss Banner's Nemesis.",
  },
];
