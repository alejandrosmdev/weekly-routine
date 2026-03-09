"use client";

import { JSX, useState } from "react";

// ─── Types ─────────────────────────────────────────────────────────────────────
type PageName = "routine" | "japanese" | "invest";
type CategoryKey =
  | "sleep"
  | "prep"
  | "commute"
  | "work"
  | "gym"
  | "frontend"
  | "japanese"
  | "invest"
  | "personal"
  | "wind";
interface Category {
  label: string;
  color: string;
  text: string;
  icon: string;
}
interface Block {
  start: string;
  end: string;
  cat: CategoryKey;
  label: string;
}
interface Tip {
  icon: string;
  title: string;
  desc: string;
  color: string;
}
type DayName =
  | "Lunes"
  | "Martes"
  | "Miércoles"
  | "Jueves"
  | "Viernes"
  | "Sábado"
  | "Domingo";

interface JapaneseResource {
  name: string;
  type: "app" | "web" | "libro" | "youtube" | "extension";
  phase: number;
  desc: string;
  url?: string;
  tag?: string;
  free: boolean;
}
interface JapanesePhase {
  num: number;
  title: string;
  duration: string;
  color: string;
  desc: string;
}
interface InvestResource {
  name: string;
  type: "libro" | "youtube" | "plataforma" | "podcast" | "web";
  phase: number;
  desc: string;
  url?: string;
  tag?: string;
  owned?: boolean;
}
interface InvestPhase {
  num: number;
  title: string;
  color: string;
  desc: string;
}
interface BrokerInfo {
  name: string;
  color: string;
  pros: string[];
  cons: string[];
  bestFor: string;
}

// ─── Routine data ──────────────────────────────────────────────────────────────
const CATEGORIES: Record<CategoryKey, Category> = {
  sleep: { label: "Sueño", color: "#1a2744", text: "#4a6fa5", icon: "🌙" },
  prep: { label: "Mañana", color: "#1e2a1e", text: "#5a8a5a", icon: "☀️" },
  commute: {
    label: "Desplazamiento",
    color: "#1e1e2a",
    text: "#6a6aaa",
    icon: "🚇",
  },
  work: { label: "Trabajo", color: "#1a1a2e", text: "#4f8ef7", icon: "💻" },
  gym: { label: "Gimnasio", color: "#2a1a1a", text: "#e8734a", icon: "🏋️" },
  frontend: {
    label: "Frontend Dev",
    color: "#0d2a1e",
    text: "#3ecf8e",
    icon: "⚡",
  },
  japanese: { label: "Japonés", color: "#2a1a2a", text: "#c084fc", icon: "🗾" },
  invest: { label: "Inversión", color: "#2a2400", text: "#f5c542", icon: "📈" },
  personal: {
    label: "Personal",
    color: "#1e1e1e",
    text: "#9ca3af",
    icon: "🌿",
  },
  wind: { label: "Descanso", color: "#111827", text: "#6b7280", icon: "🌛" },
};

const DAYS: DayName[] = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo",
];

const schedule: Record<DayName, Block[]> = {
  Lunes: [
    {
      start: "07:00",
      end: "07:50",
      cat: "prep",
      label: "Levantarse · café · desayuno tranquilo",
    },
    {
      start: "07:50",
      end: "08:00",
      cat: "personal",
      label: "Preparar puesto · listo para empezar",
    },
    {
      start: "08:00",
      end: "17:00",
      cat: "work",
      label: "Trabajo (teletrabajo 🏠)",
    },
    {
      start: "17:00",
      end: "17:15",
      cat: "personal",
      label: "Snack · cambio de chip",
    },
    {
      start: "17:15",
      end: "17:35",
      cat: "commute",
      label: "Camino al gimnasio 🚶",
    },
    { start: "17:35", end: "19:05", cat: "gym", label: "Gimnasio 💪" },
    {
      start: "19:05",
      end: "19:25",
      cat: "commute",
      label: "Vuelta del gimnasio 🚶",
    },
    {
      start: "19:25",
      end: "20:10",
      cat: "personal",
      label: "Ducha · cena tranquila",
    },
    { start: "20:10", end: "21:30", cat: "frontend", label: "Frontend Dev" },
    {
      start: "21:30",
      end: "22:30",
      cat: "japanese",
      label: "Japonés — Anki + Duolingo / clase",
    },
    {
      start: "22:30",
      end: "23:00",
      cat: "personal",
      label: "Tiempo libre · serie · lectura",
    },
    {
      start: "23:00",
      end: "23:30",
      cat: "wind",
      label: "Rutina nocturna · sin pantallas",
    },
  ],
  Martes: [
    {
      start: "07:00",
      end: "07:50",
      cat: "prep",
      label: "Levantarse · café · desayuno tranquilo",
    },
    {
      start: "07:50",
      end: "08:00",
      cat: "personal",
      label: "Preparar puesto · listo para empezar",
    },
    {
      start: "08:00",
      end: "17:00",
      cat: "work",
      label: "Trabajo (teletrabajo 🏠)",
    },
    {
      start: "17:00",
      end: "17:15",
      cat: "personal",
      label: "Snack · cambio de chip",
    },
    {
      start: "17:15",
      end: "17:35",
      cat: "commute",
      label: "Camino al gimnasio 🚶",
    },
    { start: "17:35", end: "19:05", cat: "gym", label: "Gimnasio 💪" },
    {
      start: "19:05",
      end: "19:25",
      cat: "commute",
      label: "Vuelta del gimnasio 🚶",
    },
    {
      start: "19:25",
      end: "20:10",
      cat: "personal",
      label: "Ducha · cena tranquila",
    },
    { start: "20:10", end: "21:30", cat: "frontend", label: "Frontend Dev" },
    {
      start: "21:30",
      end: "22:30",
      cat: "invest",
      label: "Inversión — vídeos Mark Tilbury / análisis",
    },
    {
      start: "22:30",
      end: "23:00",
      cat: "personal",
      label: "Tiempo libre · serie · lectura",
    },
    {
      start: "23:00",
      end: "23:30",
      cat: "wind",
      label: "Rutina nocturna · sin pantallas",
    },
  ],
  Miércoles: [
    {
      start: "06:00",
      end: "06:45",
      cat: "prep",
      label: "Levantarse · preparación rápida · desayuno",
    },
    {
      start: "06:45",
      end: "07:00",
      cat: "personal",
      label: "Últimos preparativos · salida de casa",
    },
    {
      start: "07:00",
      end: "07:45",
      cat: "commute",
      label: "Desplazamiento a la oficina 🚇",
    },
    {
      start: "07:45",
      end: "08:00",
      cat: "prep",
      label: "Llegada · instalarse · café en la oficina",
    },
    {
      start: "08:00",
      end: "17:00",
      cat: "work",
      label: "Trabajo (presencial 🏢)",
    },
    { start: "17:00", end: "17:45", cat: "commute", label: "Vuelta a casa 🚇" },
    {
      start: "17:45",
      end: "18:00",
      cat: "personal",
      label: "Descompresión · snack",
    },
    {
      start: "18:00",
      end: "19:30",
      cat: "frontend",
      label: "Frontend Dev — bloque largo ⚡",
    },
    { start: "19:30", end: "20:00", cat: "personal", label: "Cena" },
    {
      start: "20:00",
      end: "21:00",
      cat: "japanese",
      label: "Japonés — gramática / escucha",
    },
    {
      start: "21:00",
      end: "22:30",
      cat: "invest",
      label: "Inversión — estudio profundo / análisis",
    },
    { start: "22:30", end: "23:00", cat: "personal", label: "Tiempo libre" },
    {
      start: "23:00",
      end: "23:30",
      cat: "wind",
      label: "Rutina nocturna · sin pantallas",
    },
  ],
  Jueves: [
    {
      start: "07:00",
      end: "07:50",
      cat: "prep",
      label: "Levantarse · café · desayuno tranquilo",
    },
    {
      start: "07:50",
      end: "08:00",
      cat: "personal",
      label: "Preparar puesto · listo para empezar",
    },
    {
      start: "08:00",
      end: "17:00",
      cat: "work",
      label: "Trabajo (teletrabajo 🏠)",
    },
    {
      start: "17:00",
      end: "17:15",
      cat: "personal",
      label: "Snack · cambio de chip",
    },
    {
      start: "17:15",
      end: "17:35",
      cat: "commute",
      label: "Camino al gimnasio 🚶",
    },
    { start: "17:35", end: "19:05", cat: "gym", label: "Gimnasio 💪" },
    {
      start: "19:05",
      end: "19:25",
      cat: "commute",
      label: "Vuelta del gimnasio 🚶",
    },
    {
      start: "19:25",
      end: "20:10",
      cat: "personal",
      label: "Ducha · cena tranquila",
    },
    {
      start: "20:10",
      end: "21:30",
      cat: "frontend",
      label: "Frontend Dev — proyecto / práctica",
    },
    {
      start: "21:30",
      end: "22:30",
      cat: "japanese",
      label: "Japonés — repaso Anki + escritura",
    },
    {
      start: "22:30",
      end: "23:00",
      cat: "personal",
      label: "Tiempo libre · serie · lectura",
    },
    {
      start: "23:00",
      end: "23:30",
      cat: "wind",
      label: "Rutina nocturna · sin pantallas",
    },
  ],
  Viernes: [
    {
      start: "07:00",
      end: "07:50",
      cat: "prep",
      label: "Levantarse · café · desayuno tranquilo",
    },
    {
      start: "07:50",
      end: "08:00",
      cat: "personal",
      label: "Preparar puesto · listo para empezar",
    },
    {
      start: "08:00",
      end: "14:00",
      cat: "work",
      label: "Trabajo (teletrabajo · jornada corta ⚡)",
    },
    {
      start: "14:00",
      end: "14:45",
      cat: "personal",
      label: "Comida tranquila · descanso post-trabajo",
    },
    {
      start: "14:45",
      end: "16:30",
      cat: "frontend",
      label: "Frontend Dev — bloque tarde libre 🚀",
    },
    {
      start: "16:30",
      end: "16:50",
      cat: "commute",
      label: "Camino al gimnasio 🚶",
    },
    {
      start: "16:50",
      end: "18:20",
      cat: "gym",
      label: "Gimnasio (viernes o sábado) 💪",
    },
    {
      start: "18:20",
      end: "18:40",
      cat: "commute",
      label: "Vuelta del gimnasio 🚶",
    },
    { start: "18:40", end: "19:10", cat: "personal", label: "Ducha" },
    {
      start: "19:10",
      end: "20:10",
      cat: "invest",
      label: "Inversión — revisión semanal de cartera 📈",
    },
    {
      start: "20:10",
      end: "23:00",
      cat: "personal",
      label: "Tiempo libre — pre-fin de semana 🎉",
    },
    { start: "23:00", end: "23:30", cat: "wind", label: "Rutina nocturna" },
  ],
  Sábado: [
    {
      start: "09:00",
      end: "10:00",
      cat: "prep",
      label: "Despertarse sin alarma · desayuno tranquilo",
    },
    {
      start: "10:00",
      end: "10:20",
      cat: "commute",
      label: "Camino al gimnasio 🚶",
    },
    {
      start: "10:20",
      end: "11:50",
      cat: "gym",
      label: "Gimnasio (si no fue el viernes) 💪",
    },
    {
      start: "11:50",
      end: "12:10",
      cat: "commute",
      label: "Vuelta del gimnasio 🚶",
    },
    {
      start: "12:10",
      end: "13:10",
      cat: "personal",
      label: "Brunch · recados · vida social",
    },
    {
      start: "13:10",
      end: "15:10",
      cat: "frontend",
      label: "Frontend Dev — proyecto personal / portfolio",
    },
    {
      start: "15:10",
      end: "16:30",
      cat: "personal",
      label: "Comida · descanso · paseo",
    },
    {
      start: "16:30",
      end: "18:00",
      cat: "invest",
      label: "Inversión — lectura / podcasts / análisis",
    },
    {
      start: "18:00",
      end: "23:30",
      cat: "personal",
      label: "Tiempo libre total — amigos · ocio · descanso",
    },
  ],
  Domingo: [
    {
      start: "09:00",
      end: "10:30",
      cat: "prep",
      label: "Despertarse sin alarma · desayuno largo",
    },
    {
      start: "10:30",
      end: "12:00",
      cat: "personal",
      label: "Tiempo libre — paseo · lectura · naturaleza",
    },
    {
      start: "12:00",
      end: "13:30",
      cat: "japanese",
      label: "Japonés — sesión larga · contenido nativo 🗾",
    },
    {
      start: "13:30",
      end: "16:00",
      cat: "personal",
      label: "Comida familiar / con amigos · descanso",
    },
    {
      start: "16:00",
      end: "17:30",
      cat: "frontend",
      label: "Frontend Dev — repaso semanal · revisión de código",
    },
    {
      start: "17:30",
      end: "19:00",
      cat: "personal",
      label: "Preparación semana — ropa · meal prep · agenda",
    },
    {
      start: "19:00",
      end: "22:00",
      cat: "personal",
      label: "Cena · relax total · serie o película",
    },
    {
      start: "22:00",
      end: "23:30",
      cat: "wind",
      label: "Rutina nocturna temprana — recarga para el lunes",
    },
  ],
};

const tips: Tip[] = [
  {
    icon: "⚡",
    title: "Frontend Dev",
    desc: "Aprovecha el viernes tarde y el miércoles para los bloques largos. Son tus sesiones más productivas.",
    color: "#3ecf8e",
  },
  {
    icon: "🗾",
    title: "Japonés",
    desc: "Anki SIEMPRE antes de dormir o por la mañana. 15 min diarios > 2h semanales.",
    color: "#c084fc",
  },
  {
    icon: "📈",
    title: "Inversión",
    desc: "Empieza con ETFs indexados (MSCI World) mientras aprendes. Revisión de cartera cada viernes.",
    color: "#f5c542",
  },
  {
    icon: "🏋️",
    title: "Energía",
    desc: "Prioriza 7.5h de sueño (ciclos de 90 min). El cansancio matutino es acumulado, no puntual.",
    color: "#e8734a",
  },
  {
    icon: "🌿",
    title: "No optimices todo",
    desc: "Deja el viernes noche y el sábado noche completamente libres. El descanso es parte del sistema.",
    color: "#9ca3af",
  },
];

// ─── Japanese data ─────────────────────────────────────────────────────────────
const japPhases: JapanesePhase[] = [
  {
    num: 1,
    title: "Alfabetos",
    duration: "2–4 semanas",
    color: "#c084fc",
    desc: "Hiragana y Katakana. Base absoluta. No avances hasta dominarlos de memoria sin mirar.",
  },
  {
    num: 2,
    title: "Gramática base",
    duration: "3–6 meses",
    color: "#a855f7",
    desc: "Estructura de frases, partículas, conjugaciones. El esqueleto del idioma.",
  },
  {
    num: 3,
    title: "Vocabulario (SRS)",
    duration: "Permanente",
    color: "#7c3aed",
    desc: "Anki con mazos curados. 15-20 cartas nuevas al día, sin saltarse días jamás.",
  },
  {
    num: 4,
    title: "Kanji",
    duration: "6–18 meses",
    color: "#6d28d9",
    desc: "Los 2136 kanji jōyō. Con contexto y vocabulario, no memorizando trazos sueltos.",
  },
  {
    num: 5,
    title: "Inmersión",
    duration: "Toda la vida",
    color: "#5b21b6",
    desc: "Contenido nativo: anime, manga, noticias, YouTube japonés. Esto acelera todo.",
  },
];

const japResources: JapaneseResource[] = [
  {
    name: "Hiragana/Katakana Pro",
    type: "app",
    phase: 1,
    free: false,
    desc: "La app más rápida para ambos silabarios con práctica de escritura y quizzes.",
    tag: "Imprescindible",
  },
  {
    name: "Anki — mazos alfabeto",
    type: "app",
    phase: 1,
    free: true,
    desc: "Descarga el mazo 'Hiragana + Katakana' en AnkiWeb. Repetición espaciada.",
  },
  {
    name: "Tofugu — Hiragana",
    type: "web",
    phase: 1,
    free: true,
    desc: "Guía visual con mnemotécnicos para cada carácter. Muy fácil de seguir.",
    url: "https://www.tofugu.com/japanese/learn-hiragana/",
  },

  {
    name: "Genki I & II",
    type: "libro",
    phase: 2,
    free: false,
    desc: "El libro de texto estándar mundial. Gramática estructurada + ejercicios. Nivel A1→B1.",
    tag: "Referencia",
  },
  {
    name: "Japanese Ammo (Misa)",
    type: "youtube",
    phase: 2,
    free: true,
    desc: "Cubre toda la gramática de Genki de forma clara y gratuita. Alternativa perfecta.",
    url: "https://www.youtube.com/@JapaneseAmmowithMisa",
    tag: "Gratis completo",
  },
  {
    name: "Bunpro",
    type: "web",
    phase: 2,
    free: false,
    desc: "SRS específico para gramática japonesa. Complemento ideal para Genki.",
    url: "https://bunpro.jp",
  },
  {
    name: "Cure Dolly (Organic)",
    type: "youtube",
    phase: 2,
    free: true,
    desc: "Gramática desde la lógica interna del japonés, sin adaptaciones al español/inglés.",
    url: "https://www.youtube.com/@organicjapanesewithcuredolly",
  },

  {
    name: "Anki",
    type: "app",
    phase: 3,
    free: true,
    desc: "El SRS por excelencia. Instala el mazo Kaishi 1.5k (recomendado) o Core 2k/6k.",
    tag: "Imprescindible",
  },
  {
    name: "Kaishi 1.5k (mazo)",
    type: "web",
    phase: 3,
    free: true,
    desc: "El mazo de vocabulario más recomendado. 1500 palabras core con audio y frases.",
    url: "https://ankiweb.net/shared/info/1196762551",
  },
  {
    name: "Jisho.org",
    type: "web",
    phase: 3,
    free: true,
    desc: "Diccionario japonés más completo. Búsqueda por kanji, romaji, inglés o dibujo.",
    url: "https://jisho.org",
    tag: "Uso diario",
  },

  {
    name: "WaniKani",
    type: "web",
    phase: 4,
    free: false,
    desc: "SRS progresivo para kanji con mnemotécnicos. Costoso pero muy efectivo.",
    url: "https://www.wanikani.com",
  },
  {
    name: "KANJIDAMAGE",
    type: "web",
    phase: 4,
    free: true,
    desc: "Alternativa gratuita a WaniKani. Kanji con mnemotécnicos y vocabulario asociado.",
    url: "http://www.kanjidamage.com",
  },
  {
    name: "RTK (Heisig)",
    type: "libro",
    phase: 4,
    free: false,
    desc: "Aprende los kanji por significado antes que lectura. Método polémico pero efectivo.",
  },

  {
    name: "Yomitan",
    type: "extension",
    phase: 5,
    free: true,
    desc: "Extensión Chrome/Firefox. Hover sobre cualquier palabra japonesa → significado al instante.",
    tag: "Game changer",
  },
  {
    name: "Animelon / Jimaku",
    type: "web",
    phase: 5,
    free: true,
    desc: "Anime con subtítulos japoneses interactivos. Clic en cada palabra para traducir.",
  },
  {
    name: "Satori Reader",
    type: "web",
    phase: 5,
    free: false,
    desc: "Historias graduadas en japonés con audio nativo. Transición perfecta a contenido real.",
    url: "https://www.satorireader.com",
  },
  {
    name: "NHK Web Easy",
    type: "web",
    phase: 5,
    free: true,
    desc: "Noticias japonesas reales en japonés simplificado. Nivel N3-N4.",
    url: "https://www3.nhk.or.jp/news/easy/",
  },
];

// ─── Investment data ───────────────────────────────────────────────────────────
const investPhases: InvestPhase[] = [
  {
    num: 1,
    title: "Mentalidad y conceptos",
    color: "#f5c542",
    desc: "Interés compuesto, DCA, horizontes temporales, tipos de activos. Sin esto todo lo demás falla.",
  },
  {
    num: 2,
    title: "Vehículos de inversión",
    color: "#f59e0b",
    desc: "ETFs indexados, fondos, acciones, bonos. Entender qué es cada uno antes de comprar nada.",
  },
  {
    num: 3,
    title: "Análisis fundamental",
    color: "#d97706",
    desc: "PER, EV/EBITDA, flujo de caja, márgenes. Para cuando quieras ir más allá de los índices.",
  },
  {
    num: 4,
    title: "Gestión de cartera",
    color: "#b45309",
    desc: "Diversificación, rebalanceo, fiscalidad española, Modelo 720, optimización de impuestos.",
  },
];

const investResources: InvestResource[] = [
  {
    name: "Mark Tilbury",
    type: "youtube",
    phase: 1,
    owned: true,
    desc: "Ya lo conoces. Mentalidad, interés compuesto y conceptos de largo plazo.",
    url: "https://www.youtube.com/@MarkTilbury",
    tag: "Ya lo conoces",
  },
  {
    name: "El inversor inteligente — Graham",
    type: "libro",
    phase: 1,
    owned: true,
    desc: "El libro fundacional del value investing. Leer después de tener base conceptual.",
    tag: "Ya lo conoces",
  },
  {
    name: "Marcos Pérez / Club de Inversión",
    type: "youtube",
    phase: 1,
    owned: false,
    desc: "Equivalente español de Mark Tilbury. Muy sólido para contexto europeo y fiscal.",
    url: "https://www.youtube.com/@elclubdeinversion",
  },
  {
    name: "Un paseo aleatorio por Wall St.",
    type: "libro",
    phase: 1,
    owned: false,
    desc: "Burton Malkiel. El argumento definitivo para la inversión indexada. Lectura obligatoria.",
    tag: "Recomendado",
  },
  {
    name: "Psychology of Money — Housel",
    type: "libro",
    phase: 1,
    owned: false,
    desc: "El lado psicológico del dinero. Cómo los sesgos arruinan buenas inversiones.",
    tag: "Muy legible",
  },

  {
    name: "JustETF",
    type: "web",
    phase: 2,
    owned: false,
    desc: "Buscador de ETFs europeos. Filtra por índice, TER, divisa, distribución.",
    url: "https://www.justetf.com/es/",
    tag: "Herramienta",
  },
  {
    name: "ETF MSCI World (acc)",
    type: "web",
    phase: 2,
    owned: false,
    desc: "El ETF de entrada más recomendado. Exposición a ~1500 empresas de 23 países.",
    tag: "Punto de entrada",
  },
  {
    name: "Bogleheads Wiki",
    type: "web",
    phase: 2,
    owned: false,
    desc: "La biblia de la inversión indexada pasiva. Filosofía, carteras modelo, estrategias.",
    url: "https://www.bogleheads.org/wiki/Main_Page",
  },
  {
    name: "Foro Bogleheads España",
    type: "web",
    phase: 2,
    owned: false,
    desc: "Comunidad española de inversión pasiva. Fiscalidad, brokers y carteras.",
    url: "https://www.bogleheads.org/forum/viewforum.php?f=70",
    tag: "Comunidad",
  },

  {
    name: "Ferran Font — Invertir en Bolsa",
    type: "youtube",
    phase: 3,
    owned: false,
    desc: "Canal español de análisis fundamental serio. Value investing con contexto europeo.",
    url: "https://www.youtube.com/@ferranfont",
  },
  {
    name: "Finviz",
    type: "web",
    phase: 3,
    owned: false,
    desc: "Screener de acciones. Filtra por PER, capitalización, sector, crecimiento.",
    url: "https://finviz.com",
    tag: "Herramienta",
  },
  {
    name: "Macrotrends",
    type: "web",
    phase: 3,
    owned: false,
    desc: "Series históricas de métricas financieras de empresas cotizadas. Gratuito.",
    url: "https://www.macrotrends.net",
  },
  {
    name: "Common Stocks, Uncommon Profits",
    type: "libro",
    phase: 3,
    owned: false,
    desc: "Philip Fisher. Análisis cualitativo del negocio, complemento perfecto a Graham.",
  },

  {
    name: "Indexa Capital",
    type: "web",
    phase: 4,
    owned: false,
    desc: "Robo-advisor español. Gestiona carteras indexadas automáticamente con optimización fiscal.",
    url: "https://indexacapital.com",
    tag: "Automatización",
  },
  {
    name: "Modelo 720 — AEAT",
    type: "web",
    phase: 4,
    owned: false,
    desc: "Si inviertes desde brokers extranjeros (IBKR, etc.) debes declararlo cada año.",
    url: "https://sede.agenciatributaria.gob.es",
    tag: "Obligatorio",
  },
];

const brokersData: BrokerInfo[] = [
  {
    name: "MyInvestor",
    color: "#3b82f6",
    bestFor: "Fondos indexados + plan largo plazo",
    pros: [
      "Fondos Vanguard/Amundi sin comisión de compra",
      "Traspaso de fondos sin tributar",
      "Cuenta remunerada",
      "Sin mínimo de inversión",
    ],
    cons: [
      "ETFs con comisión por operación",
      "Sin acciones individuales directas",
      "Interfaz básica",
    ],
  },
  {
    name: "Trade Republic",
    color: "#00b27a",
    bestFor: "ETFs y acciones · 1€ por operación",
    pros: [
      "1€ por operación (muy barato)",
      "Planes de ahorro automáticos gratuitos",
      "Interés del 4% en efectivo hasta 50k€",
      "App móvil excelente",
    ],
    cons: [
      "Solo app móvil — sin web completa",
      "Broker alemán (fiscalidad a verificar)",
      "Menos mercados que DEGIRO",
    ],
  },
  {
    name: "DEGIRO",
    color: "#ff6b35",
    bestFor: "Variedad de mercados y trading activo",
    pros: [
      "Comisiones muy bajas",
      "Acceso a muchos mercados globales",
      "ETFs gratuitos (lista mensual)",
      "Interfaz web completa",
    ],
    cons: [
      "Menos amigable para principiantes",
      "Sin cuenta remunerada",
      "Sin planes de ahorro automáticos",
    ],
  },
  {
    name: "Trading 212",
    color: "#1db954",
    bestFor: "Empezar sin comisiones + acciones fraccionadas",
    pros: [
      "0 comisiones en acciones y ETFs",
      "Acciones fraccionadas desde 1€",
      "Planes de inversión automáticos",
      "Interés en efectivo",
    ],
    cons: [
      "Regulado en Bulgaria (menos protección UE)",
      "Spreads más altos en algunos activos",
      "Mejor para cantidades pequeñas",
    ],
  },
  {
    name: "Revolut",
    color: "#7c3aed",
    bestFor: "Solo como complemento — no como broker principal",
    pros: [
      "Integrado con tu cuenta bancaria",
      "Fácil acceso rápido desde la app",
      "Criptos y acciones en la misma plataforma",
    ],
    cons: [
      "Comisiones altas en plan gratuito",
      "No recomendado para inversión seria",
      "Funcionalidades limitadas vs brokers reales",
    ],
  },
  {
    name: "Binance",
    color: "#f0b90b",
    bestFor: "Criptomonedas — cuando llegue el momento",
    pros: [
      "El mayor exchange de cripto del mundo",
      "Staking y yield farming",
      "Variedad de activos cripto altísima",
    ],
    cons: [
      "Solo cripto — sin acciones ni ETFs",
      "Regulación incierta en Europa",
      "Riesgo alto, no para principiantes",
    ],
  },
];

// ─── Helpers ───────────────────────────────────────────────────────────────────
function toMinutes(t: string): number {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}
const DAY_START = toMinutes("06:00");
const DAY_END = toMinutes("23:30");
const TOTAL_MINS = DAY_END - DAY_START;
const TYPE_ICONS: Record<string, string> = {
  app: "📱",
  web: "🌐",
  libro: "📚",
  youtube: "▶️",
  extension: "🧩",
  podcast: "🎙️",
  plataforma: "🏦",
};

// ─── Nav ───────────────────────────────────────────────────────────────────────
function Nav({
  page,
  setPage,
}: {
  page: PageName;
  setPage: (p: PageName) => void;
}): JSX.Element {
  const items: { id: PageName; label: string; icon: string }[] = [
    { id: "routine", label: "Rutina", icon: "📅" },
    { id: "japanese", label: "Japonés", icon: "🗾" },
    { id: "invest", label: "Inversión", icon: "📈" },
  ];
  return (
    <nav
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "rgba(8,12,20,0.94)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid #1a2035",
        padding: "0 32px",
        display: "flex",
        alignItems: "center",
        gap: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 8,
          marginRight: 36,
          padding: "14px 0",
          flexShrink: 0,
        }}
      >
        <span
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: 17,
            fontWeight: 700,
            color: "#fff",
          }}
        >
          Sistema
        </span>
        <span
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: 17,
            fontWeight: 300,
            fontStyle: "italic",
            color: "#4f8ef7",
          }}
        >
          Personal
        </span>
      </div>
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => setPage(item.id)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "16px 18px",
            borderBottom:
              page === item.id ? "2px solid #4f8ef7" : "2px solid transparent",
            color: page === item.id ? "#7eb8ff" : "#64748b",
            fontSize: 13,
            fontWeight: page === item.id ? 600 : 400,
            fontFamily: "'DM Sans', sans-serif",
            display: "flex",
            alignItems: "center",
            gap: 6,
            transition: "all 0.2s",
          }}
        >
          <span>{item.icon}</span> {item.label}
        </button>
      ))}
    </nav>
  );
}

// ─── Routine Page ──────────────────────────────────────────────────────────────
function RoutinePage(): JSX.Element {
  const [activeDay, setActiveDay] = useState<DayName>("Lunes");
  const [hoveredBlock, setHoveredBlock] = useState<number | null>(null);
  const blocks = schedule[activeDay];

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "28px 32px" }}>
      {/* Day tabs */}
      <div
        style={{ display: "flex", gap: 8, marginBottom: 28, flexWrap: "wrap" }}
      >
        {DAYS.map((day) => {
          const isWeekend = day === "Sábado" || day === "Domingo";
          const isActive = day === activeDay;
          const hasGym = schedule[day].some((b) => b.cat === "gym");
          return (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              style={{
                padding: "8px 16px",
                borderRadius: 8,
                cursor: "pointer",
                border: isActive ? "1px solid #4f8ef7" : "1px solid #1e2535",
                background: isActive
                  ? "rgba(79,142,247,0.12)"
                  : "rgba(255,255,255,0.02)",
                color: isActive ? "#7eb8ff" : isWeekend ? "#6b7280" : "#94a3b8",
                fontSize: 13,
                fontWeight: isActive ? 600 : 400,
                fontFamily: "'DM Sans', sans-serif",
                display: "flex",
                alignItems: "center",
                gap: 6,
                transition: "all 0.2s",
              }}
            >
              {day} {hasGym && <span style={{ fontSize: 10 }}>🏋️</span>}{" "}
              {isWeekend && <span style={{ fontSize: 10 }}>😴</span>}
            </button>
          );
        })}
      </div>

      {/* Timeline */}
      <div style={{ display: "flex", gap: 20, marginBottom: 36 }}>
        {/* Time axis */}
        <div style={{ width: 46, flexShrink: 0 }}>
          {blocks.map((b, i) => {
            const h = Math.max(
              ((toMinutes(b.end) - toMinutes(b.start)) / TOTAL_MINS) * 560,
              32,
            );
            return (
              <div
                key={i}
                style={{
                  height: h,
                  display: "flex",
                  alignItems: "flex-start",
                  paddingTop: 4,
                }}
              >
                <span
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 10,
                    color: "#3d4d63",
                  }}
                >
                  {b.start}
                </span>
              </div>
            );
          })}
          <div
            style={{ display: "flex", alignItems: "flex-start", paddingTop: 4 }}
          >
            <span
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: 10,
                color: "#3d4d63",
              }}
            >
              {blocks[blocks.length - 1].end}
            </span>
          </div>
        </div>

        {/* Blocks */}
        <div style={{ flex: 1 }}>
          {blocks.map((block, i) => {
            const cat = CATEGORIES[block.cat];
            const dur = toMinutes(block.end) - toMinutes(block.start);
            const height = Math.max((dur / TOTAL_MINS) * 560, 32);
            const isHov = hoveredBlock === i;
            const h = Math.floor(dur / 60),
              m = dur % 60;
            const dStr = h > 0 ? `${h}h${m > 0 ? ` ${m}m` : ""}` : `${m}m`;
            return (
              <div
                key={i}
                onMouseEnter={() => setHoveredBlock(i)}
                onMouseLeave={() => setHoveredBlock(null)}
                style={{
                  height,
                  background: isHov ? `${cat.color}dd` : `${cat.color}99`,
                  borderLeft: `3px solid ${cat.text}`,
                  borderRadius:
                    i === 0
                      ? "8px 8px 0 0"
                      : i === blocks.length - 1
                        ? "0 0 8px 8px"
                        : 0,
                  padding: "5px 14px",
                  marginBottom: 2,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  overflow: "hidden",
                  filter: isHov ? "brightness(1.15)" : "none",
                  transition: "filter 0.15s",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    minWidth: 0,
                  }}
                >
                  <span
                    style={{ fontSize: height < 38 ? 12 : 14, flexShrink: 0 }}
                  >
                    {cat.icon}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        color: cat.text,
                        textTransform: "uppercase",
                        letterSpacing: "0.8px",
                        lineHeight: 1,
                        marginBottom: 2,
                      }}
                    >
                      {cat.label}
                    </div>
                    {height >= 44 && (
                      <div
                        style={{
                          fontSize: 12.5,
                          color: "#94a3b8",
                          whiteSpace: "nowrap",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                        }}
                      >
                        {block.label}
                      </div>
                    )}
                  </div>
                </div>
                <span
                  style={{
                    fontFamily: "'DM Mono', monospace",
                    fontSize: 10,
                    color: cat.text,
                    opacity: 0.7,
                    flexShrink: 0,
                    marginLeft: 8,
                  }}
                >
                  {dStr}
                </span>
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div style={{ width: 140, flexShrink: 0 }}>
          <div
            style={{
              background: "#0d1420",
              border: "1px solid #1a2035",
              borderRadius: 10,
              padding: "16px 14px",
              position: "sticky",
              top: 72,
            }}
          >
            <p
              style={{
                fontSize: 10,
                color: "#4a5568",
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginBottom: 14,
                fontWeight: 600,
              }}
            >
              Resumen
            </p>
            {(
              Object.entries(
                blocks.reduce<Record<string, number>>((acc, b) => {
                  acc[b.cat] =
                    (acc[b.cat] ?? 0) + toMinutes(b.end) - toMinutes(b.start);
                  return acc;
                }, {}),
              ) as [CategoryKey, number][]
            )
              .sort(([, a], [, b]) => b - a)
              .map(([ck, mins]) => {
                const c = CATEGORIES[ck],
                  h = Math.floor(mins / 60),
                  m = mins % 60;
                return (
                  <div key={ck} style={{ marginBottom: 10 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 3,
                      }}
                    >
                      <span style={{ fontSize: 10, color: "#64748b" }}>
                        {c.icon} {c.label}
                      </span>
                      <span
                        style={{
                          fontFamily: "'DM Mono', monospace",
                          fontSize: 10,
                          color: c.text,
                        }}
                      >
                        {h > 0 ? `${h}h` : ""}
                        {m > 0 ? `${m}m` : ""}
                      </span>
                    </div>
                    <div
                      style={{
                        height: 2,
                        background: "#1a2035",
                        borderRadius: 1,
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          background: c.text,
                          borderRadius: 1,
                          width: `${(mins / TOTAL_MINS) * 100}%`,
                          opacity: 0.7,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div
        style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 36 }}
      >
        {(Object.entries(CATEGORIES) as [CategoryKey, Category][]).map(
          ([k, cat]) => (
            <div
              key={k}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                padding: "4px 10px",
                background: `${cat.color}88`,
                borderRadius: 20,
                border: `1px solid ${cat.text}33`,
              }}
            >
              <span style={{ fontSize: 10 }}>{cat.icon}</span>
              <span style={{ fontSize: 11, color: cat.text }}>{cat.label}</span>
            </div>
          ),
        )}
      </div>

      {/* Tips */}
      <div style={{ borderTop: "1px solid #1a2035", paddingTop: 28 }}>
        <p
          style={{
            fontFamily: "'Fraunces', serif",
            fontSize: 20,
            fontWeight: 700,
            marginBottom: 16,
            color: "#e2e8f0",
          }}
        >
          Claves del sistema
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: 12,
          }}
        >
          {tips.map((tip, i) => (
            <div
              key={i}
              style={{
                padding: "16px 18px",
                background: "#0d1117",
                border: `1px solid ${tip.color}33`,
                borderLeft: `3px solid ${tip.color}`,
                borderRadius: 10,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 6,
                }}
              >
                <span style={{ fontSize: 16 }}>{tip.icon}</span>
                <span
                  style={{ fontWeight: 600, fontSize: 13, color: tip.color }}
                >
                  {tip.title}
                </span>
              </div>
              <p style={{ fontSize: 12.5, color: "#64748b", lineHeight: 1.6 }}>
                {tip.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          marginTop: 24,
          padding: "18px 22px",
          background: "rgba(79,142,247,0.04)",
          border: "1px solid rgba(79,142,247,0.12)",
          borderRadius: 10,
        }}
      >
        <p
          style={{
            fontFamily: "'Fraunces', serif",
            fontStyle: "italic",
            fontSize: 15,
            color: "#4f8ef7",
            lineHeight: 1.7,
            fontWeight: 300,
          }}
        >
          "No optimices cada minuto. Optimiza los sistemas. Una rutina que
          sostienes durante años bate a cualquier plan perfecto que abandonas en
          semanas."
        </p>
      </div>
    </div>
  );
}

// ─── Japanese Page ─────────────────────────────────────────────────────────────
function JapanesePage(): JSX.Element {
  const [activePhase, setActivePhase] = useState<number>(1);
  const phase = japPhases[activePhase - 1];
  const filtered = japResources.filter((r) => r.phase === activePhase);

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "28px 32px" }}>
      <div style={{ marginBottom: 28 }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 12,
            marginBottom: 6,
          }}
        >
          <span
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 30,
              fontWeight: 700,
              color: "#fff",
            }}
          >
            Aprender
          </span>
          <span
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 30,
              fontWeight: 300,
              fontStyle: "italic",
              color: "#c084fc",
            }}
          >
            Japonés
          </span>
          <span style={{ fontSize: 26 }}>🗾</span>
        </div>
        <p style={{ color: "#64748b", fontSize: 13 }}>
          Hoja de ruta desde cero · 5 fases progresivas · Recursos curados
        </p>
      </div>

      {/* Phase tabs */}
      <div
        style={{
          display: "flex",
          gap: 2,
          marginBottom: 28,
          background: "#0d1117",
          borderRadius: 12,
          padding: 4,
          flexWrap: "wrap",
        }}
      >
        {japPhases.map((p) => (
          <button
            key={p.num}
            onClick={() => setActivePhase(p.num)}
            style={{
              flex: 1,
              minWidth: 110,
              padding: "10px 12px",
              borderRadius: 9,
              border:
                activePhase === p.num
                  ? `1px solid ${p.color}55`
                  : "1px solid transparent",
              background:
                activePhase === p.num ? `${p.color}1a` : "transparent",
              color: activePhase === p.num ? p.color : "#4a5568",
              fontSize: 11.5,
              fontWeight: activePhase === p.num ? 600 : 400,
              fontFamily: "'DM Sans', sans-serif",
              transition: "all 0.2s",
              cursor: "pointer",
              textAlign: "center" as const,
            }}
          >
            <div style={{ fontSize: 9, opacity: 0.7, marginBottom: 2 }}>
              Fase {p.num}
            </div>
            {p.title}
          </button>
        ))}
      </div>

      {/* Phase card */}
      <div
        style={{
          padding: "20px 24px",
          background: `${phase.color}0d`,
          border: `1px solid ${phase.color}33`,
          borderRadius: 12,
          marginBottom: 24,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <span
            style={{
              fontSize: 11,
              color: phase.color,
              textTransform: "uppercase",
              letterSpacing: "1px",
              fontWeight: 600,
            }}
          >
            Fase {phase.num}
          </span>
          <h2
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 22,
              color: "#fff",
              marginTop: 4,
              fontWeight: 700,
            }}
          >
            {phase.title}
          </h2>
          <p
            style={{
              color: "#94a3b8",
              fontSize: 13,
              marginTop: 6,
              lineHeight: 1.6,
            }}
          >
            {phase.desc}
          </p>
        </div>
        <div
          style={{
            padding: "6px 14px",
            background: `${phase.color}22`,
            borderRadius: 20,
            border: `1px solid ${phase.color}44`,
            whiteSpace: "nowrap" as const,
          }}
        >
          <span
            style={{
              fontSize: 11,
              color: phase.color,
              fontFamily: "'DM Mono', monospace",
            }}
          >
            ⏱ {phase.duration}
          </span>
        </div>
      </div>

      {/* Resources */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: 12,
        }}
      >
        {filtered.map((r, i) => (
          <div
            key={i}
            style={{
              padding: "16px 18px",
              background: "#0d1117",
              border: "1px solid #1a2035",
              borderLeft: `3px solid ${phase.color}`,
              borderRadius: 10,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 8,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 15 }}>{TYPE_ICONS[r.type]}</span>
                <span
                  style={{ fontWeight: 600, fontSize: 13, color: "#e2e8f0" }}
                >
                  {r.name}
                </span>
              </div>
              <span
                style={{
                  fontSize: 10,
                  padding: "2px 7px",
                  borderRadius: 10,
                  background: r.free
                    ? "rgba(62,207,142,0.12)"
                    : "rgba(248,113,113,0.1)",
                  color: r.free ? "#3ecf8e" : "#f87171",
                  fontFamily: "'DM Mono', monospace",
                  flexShrink: 0,
                }}
              >
                {r.free ? "Gratis" : "Pago"}
              </span>
            </div>
            <p
              style={{
                fontSize: 12.5,
                color: "#64748b",
                lineHeight: 1.6,
                marginBottom: r.tag || r.url ? 10 : 0,
              }}
            >
              {r.desc}
            </p>
            <div
              style={{
                display: "flex",
                gap: 6,
                flexWrap: "wrap" as const,
                alignItems: "center",
              }}
            >
              {r.tag && (
                <span
                  style={{
                    fontSize: 10,
                    padding: "2px 8px",
                    borderRadius: 10,
                    background: `${phase.color}22`,
                    color: phase.color,
                    fontWeight: 600,
                  }}
                >
                  {r.tag}
                </span>
              )}
              {r.url && (
                <a
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    fontSize: 11,
                    color: "#4f8ef7",
                    textDecoration: "none",
                  }}
                >
                  → Abrir ↗
                </a>
              )}
            </div>
          </div>
        ))}
      </div>

      <div
        style={{
          marginTop: 28,
          padding: "18px 22px",
          background: "rgba(192,132,252,0.04)",
          border: "1px solid rgba(192,132,252,0.15)",
          borderRadius: 10,
        }}
      >
        <p
          style={{
            fontSize: 11,
            color: "#9ca3af",
            marginBottom: 6,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.8px",
          }}
        >
          🗓 En tu rutina diaria
        </p>
        <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.7 }}>
          <span style={{ color: "#c084fc" }}>Anki cada día sin excepción</span>{" "}
          — 15 min, idealmente al despertar o antes de dormir. Bloques de{" "}
          <span style={{ color: "#c084fc" }}>gramática</span> en Lunes, Jueves y
          Miércoles. <span style={{ color: "#c084fc" }}>Domingo</span> sesión
          larga de inmersión con contenido nativo.
        </p>
      </div>
    </div>
  );
}

// ─── Invest Page ───────────────────────────────────────────────────────────────
function InvestPage(): JSX.Element {
  const [activePhase, setActivePhase] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<"resources" | "brokers">(
    "resources",
  );
  const phase = investPhases[activePhase - 1];
  const filtered = investResources.filter((r) => r.phase === activePhase);

  return (
    <div style={{ maxWidth: 960, margin: "0 auto", padding: "28px 32px" }}>
      <div style={{ marginBottom: 28 }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 12,
            marginBottom: 6,
          }}
        >
          <span
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 30,
              fontWeight: 700,
              color: "#fff",
            }}
          >
            Aprender a
          </span>
          <span
            style={{
              fontFamily: "'Fraunces', serif",
              fontSize: 30,
              fontWeight: 300,
              fontStyle: "italic",
              color: "#f5c542",
            }}
          >
            Invertir
          </span>
          <span style={{ fontSize: 26 }}>📈</span>
        </div>
        <p style={{ color: "#64748b", fontSize: 13 }}>
          Hoja de ruta desde cero · Recursos curados · Análisis de tus brokers
        </p>
      </div>

      {/* Tab switcher */}
      <div style={{ display: "flex", gap: 4, marginBottom: 28 }}>
        {(["resources", "brokers"] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              padding: "9px 20px",
              borderRadius: 8,
              border:
                activeTab === tab
                  ? "1px solid rgba(245,197,66,0.4)"
                  : "1px solid #1e2535",
              background:
                activeTab === tab
                  ? "rgba(245,197,66,0.12)"
                  : "rgba(255,255,255,0.02)",
              color: activeTab === tab ? "#f5c542" : "#64748b",
              fontSize: 13,
              fontWeight: activeTab === tab ? 600 : 400,
              fontFamily: "'DM Sans', sans-serif",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            {tab === "resources" ? "📚 Recursos por fase" : "🏦 Tus brokers"}
          </button>
        ))}
      </div>

      {activeTab === "resources" && (
        <>
          {/* Phase tabs */}
          <div
            style={{
              display: "flex",
              gap: 2,
              marginBottom: 28,
              background: "#0d1117",
              borderRadius: 12,
              padding: 4,
              flexWrap: "wrap" as const,
            }}
          >
            {investPhases.map((p) => (
              <button
                key={p.num}
                onClick={() => setActivePhase(p.num)}
                style={{
                  flex: 1,
                  minWidth: 130,
                  padding: "10px 12px",
                  borderRadius: 9,
                  border:
                    activePhase === p.num
                      ? `1px solid ${p.color}55`
                      : "1px solid transparent",
                  background:
                    activePhase === p.num ? `${p.color}1a` : "transparent",
                  color: activePhase === p.num ? p.color : "#4a5568",
                  fontSize: 11.5,
                  fontWeight: activePhase === p.num ? 600 : 400,
                  fontFamily: "'DM Sans', sans-serif",
                  transition: "all 0.2s",
                  cursor: "pointer",
                  textAlign: "center" as const,
                }}
              >
                <div style={{ fontSize: 9, opacity: 0.7, marginBottom: 2 }}>
                  Fase {p.num}
                </div>
                {p.title}
              </button>
            ))}
          </div>

          {/* Phase card */}
          <div
            style={{
              padding: "20px 24px",
              background: `${phase.color}0d`,
              border: `1px solid ${phase.color}33`,
              borderRadius: 12,
              marginBottom: 24,
            }}
          >
            <span
              style={{
                fontSize: 11,
                color: phase.color,
                textTransform: "uppercase",
                letterSpacing: "1px",
                fontWeight: 600,
              }}
            >
              Fase {phase.num}
            </span>
            <h2
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 22,
                color: "#fff",
                marginTop: 4,
                fontWeight: 700,
              }}
            >
              {phase.title}
            </h2>
            <p
              style={{
                color: "#94a3b8",
                fontSize: 13,
                marginTop: 6,
                lineHeight: 1.6,
              }}
            >
              {phase.desc}
            </p>
          </div>

          {/* Resources */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 12,
            }}
          >
            {filtered.map((r, i) => (
              <div
                key={i}
                style={{
                  padding: "16px 18px",
                  background: "#0d1117",
                  border: "1px solid #1a2035",
                  borderLeft: `3px solid ${phase.color}`,
                  borderRadius: 10,
                  position: "relative" as const,
                }}
              >
                {r.owned && (
                  <div
                    style={{
                      position: "absolute",
                      top: 12,
                      right: 12,
                      fontSize: 10,
                      padding: "2px 7px",
                      borderRadius: 10,
                      background: "rgba(79,142,247,0.15)",
                      color: "#4f8ef7",
                      fontWeight: 600,
                    }}
                  >
                    Ya lo conoces
                  </div>
                )}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    marginBottom: 8,
                    paddingRight: r.owned ? 84 : 0,
                  }}
                >
                  <span style={{ fontSize: 15 }}>{TYPE_ICONS[r.type]}</span>
                  <span
                    style={{ fontWeight: 600, fontSize: 13, color: "#e2e8f0" }}
                  >
                    {r.name}
                  </span>
                </div>
                <p
                  style={{
                    fontSize: 12.5,
                    color: "#64748b",
                    lineHeight: 1.6,
                    marginBottom: r.tag || r.url ? 10 : 0,
                  }}
                >
                  {r.desc}
                </p>
                <div
                  style={{
                    display: "flex",
                    gap: 6,
                    flexWrap: "wrap" as const,
                    alignItems: "center",
                  }}
                >
                  {r.tag && (
                    <span
                      style={{
                        fontSize: 10,
                        padding: "2px 8px",
                        borderRadius: 10,
                        background: `${phase.color}22`,
                        color: phase.color,
                        fontWeight: 600,
                      }}
                    >
                      {r.tag}
                    </span>
                  )}
                  {r.url && (
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        fontSize: 11,
                        color: "#4f8ef7",
                        textDecoration: "none",
                      }}
                    >
                      → Abrir ↗
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 28,
              padding: "18px 22px",
              background: "rgba(245,197,66,0.04)",
              border: "1px solid rgba(245,197,66,0.15)",
              borderRadius: 10,
            }}
          >
            <p
              style={{
                fontSize: 11,
                color: "#9ca3af",
                marginBottom: 6,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.8px",
              }}
            >
              🗓 En tu rutina diaria
            </p>
            <p style={{ fontSize: 13, color: "#64748b", lineHeight: 1.7 }}>
              <span style={{ color: "#f5c542" }}>Martes noche</span> para vídeos
              y conceptos.{" "}
              <span style={{ color: "#f5c542" }}>Miércoles noche</span> para
              análisis profundo.{" "}
              <span style={{ color: "#f5c542" }}>Viernes</span> para revisión
              semanal de cartera. No abras ninguna cuenta hasta completar las
              fases 1 y 2.
            </p>
          </div>
        </>
      )}

      {activeTab === "brokers" && (
        <>
          <p
            style={{
              color: "#64748b",
              fontSize: 13,
              marginBottom: 24,
              lineHeight: 1.6,
            }}
          >
            Ya tienes acceso a 6 plataformas. Aquí tienes un análisis honesto de
            cuándo usar cada una.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: 14,
            }}
          >
            {brokersData.map((broker, i) => (
              <div
                key={i}
                style={{
                  padding: "18px 20px",
                  background: "#0d1117",
                  border: `1px solid ${broker.color}33`,
                  borderTop: `3px solid ${broker.color}`,
                  borderRadius: 12,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 10,
                  }}
                >
                  <span
                    style={{
                      fontFamily: "'Fraunces', serif",
                      fontSize: 17,
                      fontWeight: 700,
                      color: "#fff",
                    }}
                  >
                    {broker.name}
                  </span>
                  <span
                    style={{
                      fontSize: 10,
                      padding: "2px 8px",
                      borderRadius: 10,
                      background: `${broker.color}22`,
                      color: broker.color,
                      fontWeight: 600,
                    }}
                  >
                    ✓ Tienes
                  </span>
                </div>
                <p
                  style={{
                    fontSize: 11,
                    color: broker.color,
                    fontWeight: 600,
                    marginBottom: 10,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    lineHeight: 1.4,
                  }}
                >
                  Mejor para: {broker.bestFor}
                </p>
                <div style={{ marginBottom: 8 }}>
                  {broker.pros.map((pro, j) => (
                    <div
                      key={j}
                      style={{ display: "flex", gap: 7, marginBottom: 4 }}
                    >
                      <span
                        style={{
                          color: "#3ecf8e",
                          fontSize: 11,
                          flexShrink: 0,
                          marginTop: 1,
                        }}
                      >
                        ✓
                      </span>
                      <span
                        style={{
                          fontSize: 12,
                          color: "#94a3b8",
                          lineHeight: 1.5,
                        }}
                      >
                        {pro}
                      </span>
                    </div>
                  ))}
                </div>
                <div>
                  {broker.cons.map((con, j) => (
                    <div
                      key={j}
                      style={{ display: "flex", gap: 7, marginBottom: 4 }}
                    >
                      <span
                        style={{
                          color: "#f87171",
                          fontSize: 11,
                          flexShrink: 0,
                          marginTop: 1,
                        }}
                      >
                        ✗
                      </span>
                      <span
                        style={{
                          fontSize: 12,
                          color: "#64748b",
                          lineHeight: 1.5,
                        }}
                      >
                        {con}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 28,
              padding: "20px 24px",
              background: "rgba(245,197,66,0.04)",
              border: "1px solid rgba(245,197,66,0.15)",
              borderRadius: 12,
            }}
          >
            <p
              style={{
                fontSize: 13,
                fontWeight: 600,
                color: "#f5c542",
                marginBottom: 14,
              }}
            >
              💡 Setup recomendado para empezar
            </p>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
                gap: 10,
              }}
            >
              {[
                {
                  num: "1",
                  title: "Core largo plazo",
                  broker: "MyInvestor o Trade Republic",
                  desc: "ETF MSCI World con aportación mensual automática. No tocas, dejas crecer.",
                },
                {
                  num: "2",
                  title: "Aprendizaje activo",
                  broker: "Trade Republic o DEGIRO",
                  desc: "Posiciones pequeñas en acciones individuales para practicar análisis.",
                },
                {
                  num: "3",
                  title: "Cripto (más adelante)",
                  broker: "Binance",
                  desc: "Cuando domines los otros mercados. BTC/ETH con posición pequeña del portfolio.",
                },
                {
                  num: "4",
                  title: "No usar para invertir",
                  broker: "Revolut",
                  desc: "Úsalo para pagos y cambio de divisa. Sus comisiones de inversión son las peores del grupo.",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    padding: "12px 14px",
                    background: "#080c14",
                    borderRadius: 8,
                    border: "1px solid #1a2035",
                  }}
                >
                  <div
                    style={{
                      fontSize: 10,
                      color: "#f5c542",
                      fontWeight: 600,
                      marginBottom: 4,
                    }}
                  >
                    Paso {item.num} — {item.title}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "#e2e8f0",
                      fontWeight: 600,
                      marginBottom: 4,
                    }}
                  >
                    {item.broker}
                  </div>
                  <div
                    style={{
                      fontSize: 11.5,
                      color: "#64748b",
                      lineHeight: 1.5,
                    }}
                  >
                    {item.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

// ─── Root ──────────────────────────────────────────────────────────────────────
export default function WeeklyRoutine(): JSX.Element {
  const [page, setPage] = useState<PageName>("routine");

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#080c14",
        color: "#e2e8f0",
        fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
        overflowX: "hidden",
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Mono:wght@400;500&family=Fraunces:ital,wght@0,300;0,700;1,300&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0d1117; }
        ::-webkit-scrollbar-thumb { background: #2d3748; border-radius: 2px; }
        a:hover { opacity: 0.75; }
      `}</style>

      {/* Header */}
      <div
        style={{
          padding: "28px 32px 18px",
          borderBottom: "1px solid #1a2035",
          background: "linear-gradient(180deg, #0a0e1a 0%, #080c14 100%)",
        }}
      >
        <div style={{ maxWidth: 960, margin: "0 auto" }}>
          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: 12,
              marginBottom: 4,
            }}
          >
            <span
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 34,
                fontWeight: 700,
                letterSpacing: "-1px",
                color: "#fff",
              }}
            >
              Rutina Semanal
            </span>
            <span
              style={{
                fontFamily: "'Fraunces', serif",
                fontSize: 34,
                fontWeight: 300,
                fontStyle: "italic",
                color: "#4f8ef7",
              }}
            >
              2026
            </span>
          </div>
          <p style={{ color: "#64748b", fontSize: 13 }}>
            Trabajo · Gimnasio · Frontend Dev · Japonés · Inversión
          </p>
        </div>
      </div>

      <Nav page={page} setPage={setPage} />

      {page === "routine" && <RoutinePage />}
      {page === "japanese" && <JapanesePage />}
      {page === "invest" && <InvestPage />}

      <p
        style={{
          textAlign: "center",
          color: "#1e2535",
          fontSize: 11,
          padding: "24px 0",
          fontFamily: "'DM Mono', monospace",
        }}
      >
        Sistema diseñado · {new Date().getFullYear()} — revisa y ajusta cada mes
      </p>
    </div>
  );
}
