import type { Language } from '../i18n/translations';

export type Translated = Partial<Record<Language, string>>;

export interface ProjectLink { label: string; url: string }
export interface Project {
  id: string;
  title: Translated;
  description: Translated;
  activities: Translated[];
  steps?: Translated[];
  location?: Translated;
  demo?: boolean;
  links?: ProjectLink[];
  image?: string;
}

export const demoEnabled = true;

export const portfolio = {
  name: 'Taoufik El Khatab',
  role: 'Tecnico computista – Disegnatore-Progettista',
  location: 'Foligno (PG), Italia',
  email: 't.elkhatab@gmail.com',
  phone: '+39 353 347 1853',
  portrait: '/images/ritratto.jpeg',
  cv: {
    it: '/cv/CV_Cliente.pdf',
  } as Partial<Record<Language, string>>,
  presentation: {
    it: 'Professionista con esperienza in rilievi, disegno tecnico, metrature, coordinamento di progetto e assistenza alle fasi di cantiere.',
  } as Translated,
};

export const services: Array<{ title: Translated; description: Translated }> = [
  {
    title: { it: 'Rilievi e planimetrie', en: 'Surveys and floor plans' },
    description: { it: 'Rilievo degli edifici esistenti e restituzione grafica su supporti CAD.', en: 'Surveying existing buildings and producing CAD drawings.' },
  },
  {
    title: { it: 'Pratiche catastali', en: 'Cadastral services' },
    description: { it: 'Consultazione catastale e preparazione di elaborati tecnici', en: 'Cadastral consultation and preparation of technical documents' },
  },
  {
    title: { it: 'Disegno tecnico', en: 'Technical drawing' },
    description: { it: 'Disegni 2D/3D, dettagli esecutivi e disegni di strutture e impianti.', en: '2D/3D drawings, execution details and building system drawings.' },
  },
  {
    title: { it: 'Assistenza di cantiere', en: 'Site assistance' },
    description: { it: 'Controllo della conformità, coordinamento, stati di avanzamento e metrature.', en: 'Conformance control, coordination, progress records and measurements.' },
  },
];

export const experiences: Array<{ period: string; role: Translated; organization: string; details: Translated[] }> = [
  {
    period: '05/2025 – oggi',
    role: { it: 'Disegnatore progettista reti in fibra ottica FTTH', en: 'FTTH fibre optic network designer' },
    organization: 'Soluzioni Globali S.r.l.',
    details: [{ it: 'Progettazione HLD/LLD, tracciati, giunzioni, metrature e verifica dei dati PNI/QGIS.' }],
  },
  {
    period: '10/2023 – 11/2024',
    role: { it: 'Disegnatore progettista FTTH', en: 'FTTH designer' },
    organization: 'Eagleprojects S.p.A.',
    details: [{ it: 'Progettazione reti FTTH, rilievo dati GIS, controlli, metrature e qualità.' }],
  },
  {
    period: '11/2021 – 04/2023',
    role: { it: 'Disegnatore progettista', en: 'Technical drafter and designer' },
    organization: 'Studio METOPA',
    details: [{ it: 'Rilievi, elaborazione piani architettonici, isolamento termico, impianti fotovoltaici e termici.' }],
  },
  {
    period: '01/2015 – 03/2020',
    role: { it: 'Pilota di progetto', en: 'Project manager' },
    organization: 'Sienna Investment Group',
    details: [{ it: 'Coordinamento, pianificazione, direzione lavori, avanzamenti e contabilità.' }],
  },
];

export const projects: Project[] = [
  {
    id: 'rilievo-appartamento',
    demo: true,
    title: {
      it: 'Rilievo di un appartamento', en: 'Apartment survey', fr: 'Relevé d’un appartement',
      de: 'Wohnungsaufmaß', ar: 'مسح شقة', es: 'Replanteo de un apartamento', lb: 'Opnam vun enger Wunneng',
    },
    description: {
      it: 'Modello illustrativo per presentare il processo di rilievo e restituzione grafica di un appartamento.',
      en: 'Illustrative model showing the apartment survey and drawing process.',
      fr: 'Modèle illustratif présentant le relevé et la restitution graphique d’un appartement.',
      de: 'Illustratives Beispiel für die Vermessung und grafische Darstellung einer Wohnung.',
      ar: 'نموذج توضيحي يبين عملية مسح الشقة وإعداد المخطط.',
      es: 'Modelo ilustrativo del proceso de replanteo y restitución gráfica de un apartamento.',
      lb: 'Illustrativt Modell fir d’Opnam an déi grafesch Duerstellung vun enger Wunneng.',
    },
    activities: [{ it: 'Sopralluogo', en: 'Site visit', fr: 'Visite sur place', de: 'Vor-Ort-Begehung', ar: 'زيارة ميدانية', es: 'Visita técnica', lb: 'Besuch virun Ort' }],
    steps: [
      { it: 'Sopralluogo', en: 'Site visit', fr: 'Visite sur place', de: 'Vor-Ort-Begehung', ar: 'المعاينة الميدانية', es: 'Visita técnica', lb: 'Besuch virun Ort' },
      { it: 'Raccolta delle misure', en: 'Measurement collection', fr: 'Relevé des mesures', de: 'Aufmaß der Maße', ar: 'جمع القياسات', es: 'Recogida de medidas', lb: 'Moossnamme sammelen' },
      { it: 'Restituzione della planimetria', en: 'Floor plan delivery', fr: 'Restitution du plan', de: 'Ausgabe des Grundrisses', ar: 'إعداد المخطط وتسليمه', es: 'Entrega de la planimetría', lb: 'Iwwergab vum Plang' },
    ],
  },
  {
    id: 'carpediem-assisi',
    title: { it: 'Riqualificazione energetica – Carpediem Assisi Living Club', en: 'Energy refurbishment – Carpediem Assisi Living Club' },
    description: { it: 'Partecipazione alla riqualificazione energetica di un complesso turistico a Assisi.', en: 'Participation in the energy refurbishment of a tourist complex in Assisi.' },
    activities: [{ it: 'Rilievi, verifica degli impianti e elaborazione dei piani di riqualificazione.' }],
    location: { it: 'Assisi, Italia' },
    links: [{ label: 'Apri il progetto', url: 'https://www.google.it/maps/place/Carpediem+Assisi+Living+Club/@43.0993876,12.6637722,202m/data=!3m1!1e3!4m9!3m8!1s0x132c29e4a4c6e969:0x1e7f889666d560f1!5m2!4m1!1i2!8m2!3d43.0995864!4d12.6643667!16s%2Fg%2F11jr0jwcl9?entry=ttu' }],
  },
  {
    id: 'ritz-carlton-tamuda',
    title: { it: 'Ritz Carlton Tamuda Bay', en: 'Ritz Carlton Tamuda Bay' },
    description: { it: 'Progetto dell’Hôtel de luxe Ritz Carlton a M’Diq progettato da WATG, nell’ambito delle attività svolte presso Sienna Investment Group.', en: 'Ritz Carlton luxury hotel project in M’Diq, designed by WATG, within work at Sienna Investment Group.' },
    activities: [{ it: 'Coordinamento, pianificazione, direzione lavori e verifica degli avanzamenti.' }],
    location: { it: 'M’Diq, Marocco' },
    links: [{ label: 'Apri il progetto', url: 'https://www.google.it/maps/@35.7175804,-5.3467945,1513m/data=!3m1!1e3?entry=ttu' }],
  },
  {
    id: 'al-houara',
    title: { it: 'Al Houara Coastal Resort Project', en: 'Al Houara Coastal Resort Project' },
    description: { it: 'Partecipazione al progetto residenziale-turistico Al Houara progettato da WATG.', en: 'Participation in the Al Houara coastal resort project designed by WATG.' },
    activities: [{ it: 'Interpretazione dei piani, controllo qualità e coordinamento delle attività.' }],
    location: { it: 'Tangeri, Marocco' },
    links: [{ label: 'Apri il progetto', url: 'https://www.google.it/maps/@35.6685165,-5.9545468,1514m/data=!3m1!1e3?entry=ttu' }],
  },
  {
    id: 'complesso-formazione-figuig',
    title: { it: 'Complesso di formazione professionale', en: 'Professional training complex' },
    description: { it: 'Progettazione e realizzazione di un complesso di formazione professionale a Figuig.', en: 'Design and construction of a professional training complex in Figuig.' },
    activities: [{ it: 'Preparazione delle metriche, dettagli esecutivi e controlli in cantiere.' }],
    location: { it: 'Figuig, Marocco' },
    links: [{ label: 'Apri il progetto', url: 'https://www.google.it/maps/place/Figuig,+Morocco/@32.1033289,-1.216294,197m/data=!3m1!1e3!4m6!3m5!1s0xd85d896a537db9b:0x4a556eadd6d0acac!8m2!3d32.1092613!4d-1.229806!16zL20vMGI0cnQ3?entry=ttu' }],
  },
  {
    id: 'conservatorio-oujda',
    title: { it: 'Conservatorio di musica e danza', en: 'Music and dance conservatory' },
    description: { it: 'Progetto per la realizzazione del Conservatorio di musica e danza di Oujda.', en: 'Project for the music and dance conservatory in Oujda.' },
    activities: [{ it: 'Metrature, disegni esecutivi e verifica dei piani.' }],
    location: { it: 'Oujda, Marocco' },
    links: [{ label: 'Apri il progetto', url: 'https://www.google.it/maps/place/Conservatory+Of+Music+And+Dance/@34.6990903,-1.918799,3a,75y/data=!3m8!1e2!3m6!1sAF1QipPuPM3esLly9eCzWbNC-5OH6_2FDJ9Mtp3HRFib!2e10!3e12!6shttps:%2F%2Flh5.googleusercontent.com%2Fp%2FAF1QipPuPM3esLly9eCzWbNC-5OH6_2FDJ9Mtp3HRFib%3Dw86-h86-k-no!7i2599!8i2599!4m7!3m6!1s0xd78649a10d601c3:0xab9557cd3ceedc52!8m2!3d34.6990903!4d-1.918799!10e5!16s%2Fg%2F11clzh7m78?entry=ttu' }],
  },
  {
    id: 'moschea-al-aadam',
    title: { it: 'Nuova moschea Al Aadam', en: 'New Al Aadam Mosque' },
    description: { it: 'Partecipazione alla costruzione della nuova moschea Al Aadam a F’nideq.', en: 'Participation in the construction of the new Al Aadam Mosque in F’nideq.' },
    activities: [{ it: 'Verifica dei piani, metrature e preparazione dei documenti di cantiere.' }],
    location: { it: 'F’nideq, Marocco' },
    links: [{ label: 'Apri il progetto', url: 'https://www.google.it/maps/place/Mohamed+V+Mosque/@35.8473903,-5.3540599,112m/data=!3m1!1e3!4m6!3m5!1s0xd0ca1a9ba7d698f:0x36c433385710d0c5!8m2!3d35.8470971!4d-5.353886!16s%2Fg%2F1hg4ts2r1?entry=ttu' }],
  },
  {
    id: 'centro-oncologia-meknes',
    title: { it: 'Centro regionale di oncologia', en: 'Regional oncology centre' },
    description: { it: 'Partecipazione alla costruzione del Centro regionale di oncologia di Meknes.', en: 'Participation in the construction of Meknes regional oncology centre.' },
    activities: [{ it: 'Verifica dei piani, coordinamento tecnico e preparazione dei documenti di avanzamento.' }],
    location: { it: 'Meknes, Marocco' },
    links: [{ label: 'Apri il progetto', url: 'https://www.google.it/maps/place/Regional+Center+Oncology+%D9%85%D8%B1%D9%83%D8%B2+%D8%A7%D9%84%D8%A3%D9%88%D8%B1%D8%A7%D9%85+%D8%A7%D9%84%D8%AC%D9%87%D9%88%D9%8A%E2%80%AD/@33.8931858,-5.547601,97m/data=!3m1!1e3!4m6!3m5!1s0xda04554692d9b39:0x25929796e08856d5!8m2!3d33.8933106!4d-5.5475131!16s%2Fg%2F11j4fs8ppt?entry=ttu' }],
  },
].filter((project) => project.demo !== true || demoEnabled);

export function text(value: Translated | undefined, lang: Language): string {
  if (!value) return '';
  return value[lang] || value.it || '';
}
