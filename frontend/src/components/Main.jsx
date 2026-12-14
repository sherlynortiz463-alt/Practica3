import React, { useState, useEffect } from 'react';

const CULTIVOS_BASE_INICIALES = [
  { clave: "Jitomate", nombre: "Jitomate 🍅", desc: "Es una verdura muy utilizada en el area de gastronomia en todos lados." },
  { clave: "Cebolla", nombre: "Cebolla 🧅", desc: "Requiere sustratos livianos." },
  { clave: "Lechuga", nombre: "Lechuga 🥬", desc: "La lechuga requiere de muchos cuidados e igul es mjuy utilizada en la gastronimia." },
  { clave: "Espinaca", nombre: "Espinaca 🥬", desc: "Tiene densidad de nutriente aun que tarda un poco en dar frutos" },
  { clave: "Fresa", nombre: "Fresa 🍓", desc: "Es una de las pocas frutas que se adapta a su entorno rrapidamente pero que necesita cuidados" },
  { clave: "Albahaca", nombre: "Albahaca 🌿", desc: "Es una planta aromática de rápido crecimiento" },
  { clave: "Cilantro", nombre: "Cilantro ☘️", desc: "Este es una planta muy utilizada ya que su crecimiento es veloz y que alcortarlo vuelve a crecer sin necesidad de sembrar de nuevo." },
  { clave: "Acelga", nombre: "Acelga 🥬", desc: "Es una planta que crece muy rrapido." },
  { clave: "Pimiento", nombre: "Pimiento 🫑", desc: "Es una verdura con una gran y rapida produccion." },
  { clave: "Rábano", nombre: "Rábano 🫜", desc: "Este tiene un desarrollo rrapido e igual es mumy utilizado en la gastronomia" }
];

const GASTOS_INICIALES = [
  { material: "Botellas", cantidad: "15", costo: "$3 c/u = $45" },
  { material: "Desechos", cantidad: "Indefinida", costo: "$0" },
  { material: "Pulque", cantidad: "2L", costo: "$15" },
  { material: "Ceniza", cantidad: "1 Costal", costo: "$0" },
  { material: "Zacate molido", cantidad: "1 Costal", costo: "$50" },
  { material: "Lama", cantidad: "1 Costal", costo: "$0" }
];

const TUTORIALES_INICIALES = [
  { titulo: "Cómo hacer un huerto vertical", url: "https://www.youtube.com/results?search_query=+tutoriales+CULTIVOS+VERTICALES" },
  { titulo: "Sistema de Riego por Goteo para Cultivos Verticales", url: "https://www.youtube.com/results?search_query=+tutoriales+CULTIVOS+VERTICALES" },
  { titulo: "Guía de Hidroponía Vertical y Cuidado de Hortalizas", url: "https://www.youtube.com/results?search_query=+tutoriales+CULTIVOS+VERTICALES" }
];

const CONTACTO_INICIAL = {
  telefono: "712-210-1834",
  correo: "sherlynortiz463@gmail.com",
  faceboock:"SOMOS Santiago Casandeje"
};

const parsearDias = (texto) =>
  String(texto || '')
    .split(',')
    .map((n) => parseInt(n.trim(), 10))
    .filter((n) => !Number.isNaN(n) && n >= 1 && n <= 31);

export default function Main({ vista, idioma = 'es', usuario }) {
  const esAdmin = usuario?.role === 'admin' || usuario?.username === 'admin';

  const [cultivosBase, setCultivosBase] = useState(() => {
    const guardados = localStorage.getItem('cultivos_verticales_v1');
    return guardados ? JSON.parse(guardados) : CULTIVOS_BASE_INICIALES;
  });

  useEffect(() => {
    localStorage.setItem('cultivos_verticales_v1', JSON.stringify(cultivosBase));
  }, [cultivosBase]);

  const [contenidoExtra, setContenidoExtra] = useState(() => {
    const guardados = localStorage.getItem('contenido_extra_vertical_v1');
    if (!guardados) {
      return {
        bienvenidaTitulo: null,
        bienvenidaTexto: null,
        beneficiosTitulo: null,
        beneficiosTexto: null,
        gastosMateriales: GASTOS_INICIALES,
        totalGastos: "~$110",
        tutoriales: TUTORIALES_INICIALES,
        contacto: CONTACTO_INICIAL,
        calendarioOverrides: {}
      };
    }
    try {
      return JSON.parse(guardados);
    } catch {
      return {
        bienvenidaTitulo: null,
        bienvenidaTexto: null,
        beneficiosTitulo: null,
        beneficiosTexto: null,
        gastosMateriales: GASTOS_INICIALES,
        totalGastos: "~$110",
        tutoriales: TUTORIALES_INICIALES,
        contacto: CONTACTO_INICIAL,
        calendarioOverrides: {}
      };
    }
  });

  useEffect(() => {
    localStorage.setItem('contenido_extra_vertical_v1', JSON.stringify(contenidoExtra));
  }, [contenidoExtra]);

  const [cultivoSeleccionado, setCultivoSeleccionado] = useState(
    cultivosBase[0]?.clave || 'Jitomate'
  );
  const [mesSeleccionado, setMesSeleccionado] = useState('Enero');

  // Estados exclusivos del panel de administrador - Cultivos
  const [editandoClave, setEditandoClave] = useState(null);
  const [nombreCultivo, setNombreCultivo] = useState('');
  const [descCultivo, setDescCultivo] = useState('');

  const [editBienvenida, setEditBienvenida] = useState(false);
  const [formBienvenidaTitulo, setFormBienvenidaTitulo] = useState('');
  const [formBienvenidaTexto, setFormBienvenidaTexto] = useState('');

  const [editBeneficios, setEditBeneficios] = useState(false);
  const [formBeneficiosTitulo, setFormBeneficiosTitulo] = useState('');
  const [formBeneficiosTexto, setFormBeneficiosTexto] = useState('');

  const [siembraInput, setSiembraInput] = useState('');
  const [riegoInput, setRiegoInput] = useState('');
  const [cosechaInput, setCosechaInput] = useState('');

  const [editGastoIdx, setEditGastoIdx] = useState(null);
  const [formMaterial, setFormMaterial] = useState('');
  const [formCantidad, setFormCantidad] = useState('');
  const [formCosto, setFormCosto] = useState('');
  const [formTotalGastos, setFormTotalGastos] = useState('');

  const [editTutorialIdx, setEditTutorialIdx] = useState(null);
  const [formTutorialTitulo, setFormTutorialTitulo] = useState('');
  const [formTutorialUrl, setFormTutorialUrl] = useState('');

  const [editContacto, setEditContacto] = useState(false);
  const [formTel, setFormTel] = useState('');
  const [formCorreo, setFormCorreo] = useState('');

  const [nombreBitacora, setNombreBitacora] = useState('');
  const [avancesBitacora, setAvancesBitacora] = useState('');
  const [registrosBitacora, setRegistrosBitacora] = useState(() => {
    const guardados = localStorage.getItem('bitacora_vertical_v1');
    return guardados ? JSON.parse(guardados) : [];
  });
  const [editBitacoraId, setEditBitacoraId] = useState(null);

  useEffect(() => {
    localStorage.setItem('bitacora_vertical_v1', JSON.stringify(registrosBitacora));
  }, [registrosBitacora]);

  const traducciones = {
    es: {
      bienvenidaTitulo: "Bienvenido(a) Cultivo Vertical",
      bienvenidaTexto: "Te damos la bienvenida a nuestro proyecto, que fue creado con el proposito de orientarte para que logres crear desde cero tu cultivo vertical en el cual tendras informacion de los cultivos, de sus fechas a regar, etc lo basico y lo que utilizaras. el estado de tus sensores, programar tareas clave en el calendario y revisar el balance de costos y beneficios para la comunidad.",
      cultivosTitulo: "Cultivos",
      calendarioTitulo: "Calendario de cultivos",
      calendarioSub: "Selecciona un mes y un cultivo para consultar su informacion",
      mesLabel: "Mes:",
      cultivoLabel: "Cultivo:",
      siembra: "Siembra",
      riego: "Riego",
      cosecha: "Cosecha",
      diasSemana: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
      meses: [
        "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
        "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"
      ],
      gastosTitulo: "Gastos y Materiales",
      gastosSub: "Relación de materiales requeridos cuyos materiales tienen un costo aprocimado, no exacto.",
      colMaterial: "Material",
      colCantidad: "Cantidad",
      colCosto: "Costo",
      total: "Total:",
      gastosMateriales: GASTOS_INICIALES,
      tutorialesTitulo: "Tutoriales y Videos de Ayuda",
      tutorialesSub: "Aprende de forma visual cómo construir tu sistema de cultivo vertical:",
      tutoriales: TUTORIALES_INICIALES,
      bitacoraTitulo: "Bitacora de registro",
      bitacoraSub: "Aqui puedes ingresar los avances de tus cultivos.",
      placeholderNombre: "Tu nombre",
      placeholderAvances: "Escribe aquí tu experiencia y tus avances",
      contactoTitulo: "Contacto de ayuda",
      telLabel: "Numero telefonico:",
      correoLabel: "Correo electronico:",
      beneficiosTitulo: "Beneficios para la Comunidad",
      beneficiosTexto: "Los cultivos verticales son beneficio para todos, aprendemos al igual que con eso y de eso comemos es una forma de ganar, obviamente dependiendo de las personas, ya sea para comercio o consumo propio este, esta diseñado y enfocado en la economia ya que es un recurso que todos podemos emplear y recrear en un espacio sobrante de nuestro hogar en el que igual ahorramos hasta un 95% aprox. de agua ."
    },
    en: {
      bienvenidaTitulo: "Welcome to Vertical Farming",
      bienvenidaTexto: "Welcome to our project, created to guide you in building your vertical garden from scratch where you will find crop info, watering dates, sensor status, key calendar tasks, and the cost-benefit balance for the community.",
      cultivosTitulo: "Crops",
      calendarioTitulo: "Crop Calendar",
      calendarioSub: "Select a month and a crop to view its information",
      mesLabel: "Month:",
      cultivoLabel: "Crop:",
      siembra: "Planting",
      riego: "Watering",
      cosecha: "Harvest",
      diasSemana: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      meses: [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
      ],
      gastosTitulo: "Expenses and Materials",
      gastosSub: "List of required materials with approximate, non-exact costs.",
      colMaterial: "Material",
      colCantidad: "Quantity",
      colCosto: "Cost",
      total: "Total:",
      gastosMateriales: [
        { material: "Bottles", cantidad: "15", costo: "$3 each = $45" },
        { material: "Organic waste", cantidad: "Undefined", costo: "$0" },
        { material: "Pulque", cantidad: "2L", costo: "$15" },
        { material: "Ash", cantidad: "1 Sack", costo: "$0" },
        { material: "Ground grass", cantidad: "1 Sack", costo: "$50" },
        { material: "Silt / Moss", cantidad: "1 Sack", costo: "$0" }
      ],
      tutorialesTitulo: "Tutorials and Help Videos",
      tutorialesSub: "Visually learn how to build your vertical farming system:",
      tutoriales: [
        { titulo: "How to make a vertical garden", url: "https://youtu.be/3YM-Hgmd1Qo?si=OqQ2dYEKs0Ygnd6t" },
        { titulo: "Drip Irrigation System for Vertical Crops", url: "https://www.youtube.com/embed/S2pT1nCj12s" },
        { titulo: "Vertical Hydroponics Guide and Vegetable Care", url: "https://www.youtube.com/embed/wX4NOnlK_-0" }
      ],
      bitacoraTitulo: "Logbook",
      bitacoraSub: "Here you can record the progress of your crops.",
      placeholderNombre: "Your name",
      placeholderAvances: "Write your experience and progress here",
      contactoTitulo: "Help Contact",
      telLabel: "Phone number:",
      correoLabel: "Email:",
      beneficiosTitulo: "Benefits for the Community",
      beneficiosTexto: "Vertical crops benefit everyone; we learn and eat from them, whether for trade or self-consumption. It is designed for economy as anyone can recreate it in a spare home space while saving up to approx. 95% of water."
    },
    fr: {
      bienvenidaTitulo: "Bienvenue dans la Culture Verticale",
      bienvenidaTexto: "Bienvenue dans notre projet, conçu pour vous guider dans la création de votre jardin vertical à partir de zéro : informations sur les cultures, dates d'arrosage, capteurs, calendrier et bilan coûts-avantages.",
      cultivosTitulo: "Cultures",
      calendarioTitulo: "Calendrier des cultures",
      calendarioSub: "Sélectionnez un mois et une culture pour consulter ses informations",
      mesLabel: "Mois :",
      cultivoLabel: "Culture :",
      siembra: "Semis",
      riego: "Arrosage",
      cosecha: "Récolte",
      diasSemana: ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"],
      meses: [
        "Janvier", "Février", "Mars", "Avril", "Mai", "Juin",
        "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"
      ],
      gastosTitulo: "Dépenses et Matériaux",
      gastosSub: "Liste des matériaux requis avec des coûts approximatifs.",
      colMaterial: "Matériau",
      colCantidad: "Quantité",
      colCosto: "Coût",
      total: "Total :",
      gastosMateriales: [
        { material: "Bouteilles", cantidad: "15", costo: "3 $ chacune = 45 $" },
        { material: "Déchets organiques", cantidad: "Indéfinie", costo: "0 $" },
        { material: "Pulque", cantidad: "2L", costo: "15 $" },
        { material: "Cendre", cantidad: "1 Sac", costo: "0 $" },
        { material: "Herbe broyée", cantidad: "1 Sac", costo: "50 $" },
        { material: "Limon / Mousse", cantidad: "1 Sac", costo: "0 $" }
      ],
      tutorialesTitulo: "Tutoriels et Vidéos d'aide",
      tutorialesSub: "Apprenez visuellement comment construire votre système vertical :",
      tutoriales: [
        { titulo: "Comment faire un jardin vertical", url: "https://youtu.be/3YM-Hgmd1Qo?si=OqQ2dYEKs0Ygnd6t" },
        { titulo: "Système d'irrigation goutte-à-goutte pour cultures verticales", url: "https://www.youtube.com/embed/S2pT1nCj12s" },
        { titulo: "Guide d'hydroponie verticale et soin des légumes", url: "https://www.youtube.com/embed/wX4NOnlK_-0" }
      ],
      bitacoraTitulo: "Journal de bord",
      bitacoraSub: "Ici, vous pouvez enregistrer les progrès de vos cultures.",
      placeholderNombre: "Votre nom",
      placeholderAvances: "Écrivez votre expérience et vos progrès ici",
      contactoTitulo: "Contact d'aide",
      telLabel: "Numéro de téléphone :",
      correoLabel: "Courriel :",
      beneficiosTitulo: "Avantages pour la Communauté",
      beneficiosTexto: "Les cultures verticales profitent à tous, pour le commerce ou la consommation personnelle, tout en économisant jusqu'à 95 % d'eau dans un petit espace."
    },
    pt: {
      bienvenidaTitulo: "Bem-vindo(a) ao Cultivo Vertical",
      bienvenidaTexto: "Damos as boas-vindas ao nosso projeto, criado para orientá-lo a construir seu cultivo vertical do zero, com informações sobre cultivos, datas de rega, sensores, calendário e balanço de custos.",
      cultivosTitulo: "Cultivos",
      calendarioTitulo: "Calendário de Cultivos",
      calendarioSub: "Selecione um mês e um cultivo para consultar suas informações",
      mesLabel: "Mês:",
      cultivoLabel: "Cultivo:",
      siembra: "Plantio",
      riego: "Rega",
      cosecha: "Colheita",
      diasSemana: ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"],
      meses: [
        "Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho",
        "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"
      ],
      gastosTitulo: "Gastos e Materiais",
      gastosSub: "Lista de materiais necessários com custos aproximados.",
      colMaterial: "Material",
      colCantidad: "Quantidade",
      colCosto: "Custo",
      total: "Total:",
      gastosMateriales: [
        { material: "Garrafas", quantidade: "15", costo: "$3 cada = $45" },
        { material: "Resíduos orgânicos", quantidade: "Indefinida", costo: "$0" },
        { material: "Pulque", quantidade: "2L", costo: "$15" },
        { material: "Cinza", quantidade: "1 Saco", costo: "$0" },
        { material: "Grama moída", quantidade: "1 Saco", costo: "$50" },
        { material: "Lodo / Musgo", quantidade: "1 Saco", costo: "$0" }
      ],
      tutorialesTitulo: "Tutoriais e Vídeos de Ajuda",
      tutorialesSub: "Aprenda visualmente como construir seu sistema de cultivo vertical:",
      tutoriales: [
        { titulo: "Como fazer uma horta vertical", url: "https://youtu.be/3YM-Hgmd1Qo?si=OqQ2dYEKs0Ygnd6t" },
        { titulo: "Sistema de Irrigação por Gotejamento para Cultivos Verticais", url: "https://www.youtube.com/embed/S2pT1nCj12s" },
        { titulo: "Guia de Hidroponia Vertical e Cuidado de Hortaliças", url: "https://www.youtube.com/embed/wX4NOnlK_-0" }
      ],
      bitacoraTitulo: "Diário de Registro",
      bitacoraSub: "Aqui você pode registrar o progresso dos seus cultivos.",
      placeholderNombre: "Seu nome",
      placeholderAvances: "Escreva aqui sua experiência e seus avanços",
      contactoTitulo: "Contato de Ajuda",
      telLabel: "Número de telefone:",
      correoLabel: "E-mail:",
      beneficiosTitulo: "Benefícios para a Comunidade",
      beneficiosTexto: "Os cultivos verticais beneficiam a todos, seja para comércio ou consumo próprio, economizando até aproximadamente 95% de água em espaços reduzidos."
    },
    de: {
      bienvenidaTitulo: "Willkommen beim Vertikalen Anbau",
      bienvenidaTexto: "Willkommen zu unserem Projekt, das Ihnen hilft, Ihren vertikalen Garten von Grund auf aufzubauen: Pflanzeninfos, Bewässerungsdaten, Sensoren, Kalender und Kosten-Nutzen-Bilanz.",
      cultivosTitulo: "Pflanzen",
      calendarioTitulo: "Pflanzenkalender",
      calendarioSub: "Wählen Sie einen Monat und eine Pflanze aus, um Informationen anzuzeigen",
      mesLabel: "Monat:",
      cultivoLabel: "Pflanze:",
      siembra: "Aussaat",
      riego: "Bewässerung",
      cosecha: "Ernte",
      diasSemana: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"],
      meses: [
        "Januar", "Februar", "März", "April", "Mai", "Juni",
        "Juli", "August", "September", "Oktober", "November", "Dezember"
      ],
      gastosTitulo: "Ausgaben und Materialien",
      gastosSub: "Liste der benötigten Materialien mit ungefähren Kosten.",
      colMaterial: "Material",
      colCantidad: "Menge",
      colCosto: "Kosten",
      total: "Gesamt:",
      gastosMateriales: [
        { material: "Flaschen", cantidad: "15", costo: "3 $ Stück = 45 $" },
        { material: "Bioabfall", cantidad: "Unbestimmt", costo: "0 $" },
        { material: "Pulque", cantidad: "2L", costo: "15 $" },
        { material: "Asche", cantidad: "1 Sack", costo: "0 $" },
        { material: "Gemahlenes Gras", cantidad: "1 Sack", costo: "50 $" },
        { material: "Schlamm / Moos", cantidad: "1 Sack", costo: "0 $" }
      ],
      tutorialesTitulo: "Tutorials und Hilfsvideos",
      tutorialesSub: "Lernen Sie visuell, wie Sie Ihr vertikales Anbausystem bauen:",
      tutoriales: [
        { titulo: "Wie man einen vertikalen Garten anlegt", url: "https://youtu.be/3YM-Hgmd1Qo?si=OqQ2dYEKs0Ygnd6t" },
        { titulo: "Tropfbewässerungssystem für vertikale Kulturen", url: "https://www.youtube.com/embed/S2pT1nCj12s" },
        { titulo: "Leitfaden für vertikale Hydroponik und Gemüsepflege", url: "https://www.youtube.com/embed/wX4NOnlK_-0" }
      ],
      bitacoraTitulo: "Logbuch",
      bitacoraSub: "Hier können Sie die Fortschritte Ihrer Pflanzen festhalten.",
      placeholderNombre: "Ihr Name",
      placeholderAvances: "Schreiben Sie hier Ihre Erfahrungen und Fortschritte",
      contactoTitulo: "Hilfekontakt",
      telLabel: "Telefonnummer:",
      correoLabel: "E-Mail:",
      beneficiosTitulo: "Vorteile für die Gemeinschaft",
      beneficiosTexto: "Vertikaler Anbau nützt allen – für den Eigenbedarf oder Handel – und spart bis zu 95 % Wasser auf kleinstem Raum."
    },
    it: {
      bienvenidaTitulo: "Benvenuto nella Coltivazione Verticale",
      bienvenidaTexto: "Benvenuto nel nostro progetto, creato per guidarti nella realizzazione da zero del tuo orto verticale: informazioni sulle colture, irrigazione, sensori, calendario e bilancio costi-benefici.",
      cultivosTitulo: "Colture",
      calendarioTitulo: "Calendario delle colture",
      calendarioSub: "Seleziona un mese e una coltura per consultarne le informazioni",
      mesLabel: "Mese:",
      cultivoLabel: "Coltura:",
      siembra: "Semina",
      riego: "Irrigazione",
      cosecha: "Raccolta",
      diasSemana: ["Dom", "Lun", "Mar", "Mer", "Gio", "Ven", "Sab"],
      meses: [
        "Gennaio", "Febbraio", "Marzo", "Aprile", "Maggio", "Giugno",
        "Luglio", "Agosto", "Settembre", "Ottobre", "Novembre", "Dicembre"
      ],
      gastosTitulo: "Spese e Materiali",
      gastosSub: "Elenco dei materiali necessari con costi approssimativi.",
      colMaterial: "Materiale",
      colCantidad: "Quantità",
      colCosto: "Costo",
      total: "Totale:",
      gastosMateriales: [
        { material: "Bottiglie", cantidad: "15", costo: "$3 cad. = $45" },
        { material: "Rifiuti organici", cantidad: "Indefinita", costo: "$0" },
        { material: "Pulque", cantidad: "2L", costo: "$15" },
        { material: "Cenere", cantidad: "1 Sacco", costo: "$0" },
        { material: "Erba macinata", cantidad: "1 Sacco", costo: "$50" },
        { material: "Limo / Muschio", cantidad: "1 Sacco", costo: "$0" }
      ],
      tutorialesTitulo: "Tutorial e Video di Aiuto",
      tutorialesSub: "Impara visivamente come costruire il tuo sistema verticale:",
      tutoriales: [
        { titulo: "Come fare un orto verticale", url: "https://youtu.be/3YM-Hgmd1Qo?si=OqQ2dYEKs0Ygnd6t" },
        { titulo: "Sistema di Irrigazione a Goccia per Colture Verticali", url: "https://www.youtube.com/embed/S2pT1nCj12s" },
        { titulo: "Guida all'Idroponia Verticale e Cura degli Ortaggi", url: "https://www.youtube.com/embed/wX4NOnlK_-0" }
      ],
      bitacoraTitulo: "Diario di bordo",
      bitacoraSub: "Qui puoi registrare i progressi delle tue colture.",
      placeholderNombre: "Il tuo nome",
      placeholderAvances: "Scrivi qui la tua esperienza e i tuoi progressi",
      contactoTitulo: "Contatto di assistenza",
      telLabel: "Numero di telefono:",
      correoLabel: "Email:",
      beneficiosTitulo: "Benefici per la Comunità",
      beneficiosTexto: "Le colture verticali vanno a vantaggio di tutti, per il consumo proprio o il commercio, risparmiando fino al 95% di acqua in poco spazio."
    },
    ja: {
      bienvenidaTitulo: "垂直農法へようこそ",
      bienvenidaTexto: "ゼロから垂直農園を作るためのガイドプロジェクトへようこそ。作物の情報、水やりの日程、センサーの状態、カレンダーのタスク、コミュニティの費用対効果を確認できます。",
      cultivosTitulo: "作物一覧",
      calendarioTitulo: "栽培カレンダー",
      calendarioSub: "月と作物を選択して情報を確認してください",
      mesLabel: "月:",
      cultivoLabel: "作物:",
      siembra: "種まき",
      riego: "水やり",
      cosecha: "収穫",
      diasSemana: ["日", "月", "火", "水", "木", "金", "土"],
      meses: [
        "1月", "2月", "3月", "4月", "5月", "6月",
        "7月", "8月", "9月", "10月", "11月", "12月"
      ],
      gastosTitulo: "費用と材料",
      gastosSub: "必要な材料とおおよその費用のリストです。",
      colMaterial: "材料",
      colCantidad: "数量",
      colCosto: "費用",
      total: "合計:",
      gastosMateriales: [
        { material: "ペットボトル", cantidad: "15本", costo: "$3 × 15 = $45" },
        { material: "生ごみ（有機廃棄物）", cantidad: "適量", costo: "$0" },
        { material: "プルケ", cantidad: "2L", costo: "$15" },
        { material: "灰", cantidad: "1袋", costo: "$0" },
        { material: "粉砕した草", cantidad: "1袋", costo: "$50" },
        { material: "泥・苔", cantidad: "1袋", costo: "$0" }
      ],
      tutorialesTitulo: "チュートリアルと解説動画",
      tutorialesSub: "垂直農法システムの作り方を動画で学びましょう：",
      tutoriales: [
        { titulo: "垂直菜園の作り方", url: "https://youtu.be/3YM-Hgmd1Qo?si=OqQ2dYEKs0Ygnd6t" },
        { titulo: "垂直農法向け点滴灌漑システム", url: "https://www.youtube.com/embed/S2pT1nCj12s" },
        { titulo: "垂直水耕栽培ガイドと野菜のお手入れ", url: "https://www.youtube.com/embed/wX4NOnlK_-0" }
      ],
      bitacoraTitulo: "栽培日誌",
      bitacoraSub: "作物の成長記録をここに入力できます。",
      placeholderNombre: "お名前",
      placeholderAvances: "経験や成長の記録をここに書いてください",
      contactoTitulo: "お問い合わせ",
      telLabel: "電話番号:",
      correoLabel: "メールアドレス:",
      beneficiosTitulo: "コミュニティへのメリット",
      beneficiosTexto: "垂直農法は自家消費にも販売にも役立ち、自宅の空きスペースを活用しながら最大約95%の節水が可能です。"
    }
  };

  const nombresPorIdioma = {
    en: {
      Jitomate: "Tomato 🍅",
      Cebolla: "Onion 🧅",
      Lechuga: "Lettuce 🥬",
      Espinaca: "Spinach 🥬",
      Fresa: "Strawberry 🍓",
      Albahaca: "Basil 🌿",
      Cilantro: "Cilantro ☘️",
      Acelga: "Swiss Chard 🥬",
      Pimiento: "Bell Pepper 🫑",
      Rábano: "Radish 🫜"
    },
    fr: {
      Jitomate: "Tomate 🍅",
      Cebolla: "Oignon 🧅",
      Lechuga: "Laitue 🥬",
      Espinaca: "Épinard 🥬",
      Fresa: "Fraise 🍓",
      Albahaca: "Basilic 🌿",
      Cilantro: "Coriandre ☘️",
      Acelga: "Blette 🥬",
      Pimiento: "Poivron 🫑",
      Rábano: "Radis 🫜"
    },
    pt: {
      Jitomate: "Tomate 🍅",
      Cebolla: "Cebola 🧅",
      Lechuga: "Alface 🥬",
      Espinaca: "Espinafre 🥬",
      Fresa: "Morango 🍓",
      Albahaca: "Manjericão 🌿",
      Cilantro: "Coentro ☘️",
      Acelga: "Acelga 🥬",
      Pimiento: "Pimentão 🫑",
      Rábano: "Rabanete 🫜"
    },
    de: {
      Jitomate: "Tomate 🍅",
      Cebolla: "Zwiebel 🧅",
      Lechuga: "Kopfsalat 🥬",
      Espinaca: "Spinat 🥬",
      Fresa: "Erdbeere 🍓",
      Albahaca: "Basilikum 🌿",
      Cilantro: "Koriander ☘️",
      Acelga: "Mangold 🥬",
      Pimiento: "Paprika 🫑",
      Rábano: "Radieschen 🫜"
    },
    it: {
      Jitomate: "Pomodoro 🍅",
      Cebolla: "Cipolla 🧅",
      Lechuga: "Lattuga 🥬",
      Espinaca: "Spinaci 🥬",
      Fresa: "Fragola 🍓",
      Albahaca: "Basilico 🌿",
      Cilantro: "Coriandolo ☘️",
      Acelga: "Bietola 🥬",
      Pimiento: "Peperone 🫑",
      Rábano: "Ravanello 🫜"
    },
    ja: {
      Jitomate: "トマト 🍅",
      Cebolla: "玉ねぎ 🧅",
      Lechuga: "レタス 🥬",
      Espinaca: "ほうれん草 🥬",
      Fresa: "いちご 🍓",
      Albahaca: "バジル 🌿",
      Cilantro: "パクチー ☘️",
      Acelga: "スイスチャード 🥬",
      Pimiento: "ピーマン 🫑",
      Rábano: "ラディッシュ 🫜"
    }
  };

  const t = traducciones[idioma] || traducciones.es;
  const meses = t.meses;
  const cultivosList = cultivosBase.map((c) => ({
    ...c,
    nombre: idioma === 'es' ? c.nombre : (nombresPorIdioma[idioma]?.[c.clave] || c.nombre)
  }));

  const bienvenidaTituloMostrado = contenidoExtra.bienvenidaTitulo || t.bienvenidaTitulo;
  const bienvenidaTextoMostrado = contenidoExtra.bienvenidaTexto || t.bienvenidaTexto;
  const beneficiosTituloMostrado = contenidoExtra.beneficiosTitulo || t.beneficiosTitulo;
  const beneficiosTextoMostrado = contenidoExtra.beneficiosTexto || t.beneficiosTexto;
  const gastosMateriales = contenidoExtra.gastosMateriales || t.gastosMateriales;
  const totalGastosMostrado = contenidoExtra.totalGastos || "~$110";
  const tutoriales = contenidoExtra.tutoriales || t.tutoriales;
  const contactoMostrado = contenidoExtra.contacto || CONTACTO_INICIAL;

  const limpiarFormularioCultivo = () => {
    setEditandoClave(null);
    setNombreCultivo('');
    setDescCultivo('');
  };

  const handleGuardarCultivo = (e) => {
    e.preventDefault();
    if (!esAdmin) return;

    const nombreLimpio = nombreCultivo.trim();
    const descLimpia = descCultivo.trim();
    if (!nombreLimpio || !descLimpia) return;

    if (editandoClave) {
      setCultivosBase((prev) =>
        prev.map((c) =>
          c.clave === editandoClave
            ? { ...c, nombre: nombreLimpio, desc: descLimpia }
            : c
        )
      );
    } else {
      const claveUnica = `${nombreLimpio.split(' ')[0]}_${Date.now()}`;
      setCultivosBase((prev) => [
        ...prev,
        { clave: claveUnica, nombre: nombreLimpio, desc: descLimpia }
      ]);
      setCultivoSeleccionado(claveUnica);
    }

    limpiarFormularioCultivo();
  };

  const handleIniciarEdicionCultivo = (cultivo) => {
    if (!esAdmin) return;
    setEditandoClave(cultivo.clave);
    setNombreCultivo(cultivo.nombre);
    setDescCultivo(cultivo.desc);
  };

  const handleEliminarCultivo = (clave) => {
    if (!esAdmin) return;
    if (!window.confirm('¿Deseas eliminar este cultivo?')) return;

    const restantes = cultivosBase.filter((c) => c.clave !== clave);
    setCultivosBase(restantes);
    if (cultivoSeleccionado === clave) {
      setCultivoSeleccionado(restantes[0]?.clave || '');
    }
    if (editandoClave === clave) {
      limpiarFormularioCultivo();
    }
  };

  const obtenerEventosCultivo = (cultivo, mesIdx) => {
    const offset = (mesIdx >= 0 ? mesIdx : 0) % 3;
    const cultivoObj = cultivosList.find(c => c.clave === cultivo || c.nombre === cultivo);
    const clave = cultivoObj ? cultivoObj.clave : cultivo.split(" ")[0];

    const keyOverride = `${clave}_${mesIdx >= 0 ? mesIdx : 0}`;
    if (contenidoExtra.calendarioOverrides?.[keyOverride]) {
      return contenidoExtra.calendarioOverrides[keyOverride];
    }

    switch (clave) {
      case 'Jitomate': return { siembra: [1 + offset, 15], riego: [3, 6, 9, 12, 18, 21, 24, 27, 30], cosecha: [28] };
      case 'Cebolla': return { siembra: [2, 16], riego: [4, 7, 11, 14, 19, 22, 25, 29], cosecha: [30] };
      case 'Lechuga': return { siembra: [1, 10, 20], riego: [3, 6, 9, 12, 15, 18, 21, 24, 27], cosecha: [15, 28] };
      case 'Espinaca': return { siembra: [5, 20], riego: [2, 8, 13, 17, 23, 26], cosecha: [25] };
      case 'Fresa': return { siembra: [3, 18], riego: [1, 5, 8, 12, 15, 19, 22, 26, 29], cosecha: [27, 31] };
      case 'Albahaca': return { siembra: [4, 14], riego: [2, 6, 12, 13, 17, 21, 25, 28], cosecha: [26] };
      case 'Cilantro': return { siembra: [1, 12, 22], riego: [3, 7, 10, 15, 18, 24, 27], cosecha: [20] };
      case 'Acelga': return { siembra: [6, 21], riego: [2, 5, 9, 14, 16, 20, 25, 29], cosecha: [30] };
      case 'Pimiento': return { siembra: [2, 15], riego: [4, 8, 11, 13, 18, 22, 26, 30], cosecha: [29] };
      case 'Rábano': return { siembra: [1, 10, 20], riego: [2, 4, 7, 9, 12, 14, 17, 19, 22, 24, 27], cosecha: [25] };
      default: return { siembra: [1], riego: [3, 6], cosecha: [28] };
    }
  };

  const mesIndex = meses.indexOf(mesSeleccionado);
  const eventosActuales = obtenerEventosCultivo(cultivoSeleccionado, mesIndex);

  useEffect(() => {
    const idx = meses.indexOf(mesSeleccionado);
    const eventos = obtenerEventosCultivo(cultivoSeleccionado, idx);
    setSiembraInput(eventos.siembra.join(', '));
    setRiegoInput(eventos.riego.join(', '));
    setCosechaInput(eventos.cosecha.join(', '));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cultivoSeleccionado, mesSeleccionado, contenidoExtra.calendarioOverrides]);

  const handleGuardarCalendarioAdmin = (e) => {
    e.preventDefault();
    if (!esAdmin) return;
    const cultivoObj = cultivosList.find(c => c.clave === cultivoSeleccionado || c.nombre === cultivoSeleccionado);
    const clave = cultivoObj ? cultivoObj.clave : cultivoSeleccionado.split(" ")[0];
    const keyOverride = `${clave}_${mesIndex >= 0 ? mesIndex : 0}`;

    setContenidoExtra((prev) => ({
      ...prev,
      calendarioOverrides: {
        ...(prev.calendarioOverrides || {}),
        [keyOverride]: {
          siembra: parsearDias(siembraInput),
          riego: parsearDias(riegoInput),
          cosecha: parsearDias(cosechaInput)
        }
      }
    }));
  };

  const limpiarFormGasto = () => {
    setEditGastoIdx(null);
    setFormMaterial('');
    setFormCantidad('');
    setFormCosto('');
  };

  const handleGuardarGastoAdmin = (e) => {
    e.preventDefault();
    if (!esAdmin || !formMaterial.trim()) return;

    const nuevoItem = {
      material: formMaterial.trim(),
      cantidad: formCantidad.trim() || '1',
      costo: formCosto.trim() || '$0'
    };

    setContenidoExtra((prev) => {
      const lista = [...(prev.gastosMateriales || GASTOS_INICIALES)];
      if (editGastoIdx !== null) {
        lista[editGastoIdx] = nuevoItem;
      } else {
        lista.push(nuevoItem);
      }
      return { ...prev, gastosMateriales: lista };
    });

    limpiarFormGasto();
  };

  const handleBorrarGastoAdmin = (idx) => {
    if (!esAdmin) return;
    setContenidoExtra((prev) => ({
      ...prev,
      gastosMateriales: (prev.gastosMateriales || GASTOS_INICIALES).filter((_, i) => i !== idx)
    }));
    if (editGastoIdx === idx) limpiarFormGasto();
  };

  const limpiarFormTutorial = () => {
    setEditTutorialIdx(null);
    setFormTutorialTitulo('');
    setFormTutorialUrl('');
  };

  const handleGuardarTutorialAdmin = (e) => {
    e.preventDefault();
    if (!esAdmin || !formTutorialTitulo.trim() || !formTutorialUrl.trim()) return;

    const nuevoVid = {
      titulo: formTutorialTitulo.trim(),
      url: formTutorialUrl.trim()
    };

    setContenidoExtra((prev) => {
      const lista = [...(prev.tutoriales || TUTORIALES_INICIALES)];
      if (editTutorialIdx !== null) {
        lista[editTutorialIdx] = nuevoVid;
      } else {
        lista.push(nuevoVid);
      }
      return { ...prev, tutoriales: lista };
    });

    limpiarFormTutorial();
  };

  const handleBorrarTutorialAdmin = (idx) => {
    if (!esAdmin) return;
    setContenidoExtra((prev) => ({
      ...prev,
      tutoriales: (prev.tutoriales || TUTORIALES_INICIALES).filter((_, i) => i !== idx)
    }));
    if (editTutorialIdx === idx) limpiarFormTutorial();
  };

  const contenedorFlex = {
    display: 'flex',
    gap: '20px',
    flexWrap: 'wrap',
    alignItems: 'center'
  };

  const estiloImagen = {
    maxWidth: '280px',
    width: '100%',
    height: 'auto',
    borderRadius: '8px',
    objectFit: 'cover',
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
  };

  const cajaAdminStyle = {
    marginTop: '1rem',
    padding: '14px',
    borderRadius: '8px',
    background: '#f8fafc',
    border: '1px solid #cbd5e1',
    display: 'grid',
    gap: '10px'
  };

  return (
    <main>
      {vista === 'bienvenida' && (
        <div className="card">
          <div style={contenedorFlex}>
            <div style={{ flex: '1', minWidth: '250px' }}>
              <h2>{bienvenidaTituloMostrado}</h2>
              {esAdmin && (
                <div style={{
                  marginTop: '10px',
                  padding: '8px 12px',
                  background: '#fef3c7',
                  border: '1px solid #f59e0b',
                  borderRadius: '6px',
                  color: '#92400e',
                  fontWeight: 'bold'
                }}>
                  Modo Administrador activo: puedes editar todas las pestañas.
                </div>
              )}
              <p style={{ marginTop: '1rem', lineHeight: '1.6' }}>
                {bienvenidaTextoMostrado}
              </p>

              {esAdmin && !editBienvenida && (
                <button
                  type="button"
                  onClick={() => {
                    setFormBienvenidaTitulo(bienvenidaTituloMostrado);
                    setFormBienvenidaTexto(bienvenidaTextoMostrado);
                    setEditBienvenida(true);
                  }}
                  style={{ marginTop: '12px', padding: '6px 12px', borderRadius: '4px', border: 'none', background: '#2563eb', color: '#fff', cursor: 'pointer' }}
                >
                  Editar bienvenida
                </button>
              )}

              {esAdmin && editBienvenida && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setContenidoExtra((prev) => ({
                      ...prev,
                      bienvenidaTitulo: formBienvenidaTitulo.trim() || t.bienvenidaTitulo,
                      bienvenidaTexto: formBienvenidaTexto.trim() || t.bienvenidaTexto
                    }));
                    setEditBienvenida(false);
                  }}
                  style={cajaAdminStyle}
                >
                  <input
                    type="text"
                    value={formBienvenidaTitulo}
                    onChange={(e) => setFormBienvenidaTitulo(e.target.value)}
                    style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                    required
                  />
                  <textarea
                    rows="4"
                    value={formBienvenidaTexto}
                    onChange={(e) => setFormBienvenidaTexto(e.target.value)}
                    style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                    required
                  />
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button type="submit" className="btn">Guardar</button>
                    <button type="button" className="btn btn-secondary" onClick={() => setEditBienvenida(false)}>Cancelar</button>
                  </div>
                </form>
              )}
            </div>
            <img src="https://th.bing.com/th/id/OIP.TcNoK1Kc1CbVHQDh8URQgQHaE8?w=257&h=180&c=7&r=0&o=7&pid=1.7&rm=3" alt="Bienvenida Huerto" style={estiloImagen} />
          </div>
        </div>
      )}

      {vista === 'cultivos' && (
        <div className="card">
          <h2>{t.cultivosTitulo}</h2>

          {esAdmin && (
            <form onSubmit={handleGuardarCultivo} style={cajaAdminStyle}>
              <strong>{editandoClave ? 'Editar cultivo (Admin)' : 'Agregar nuevo cultivo (Admin)'}</strong>
              <input
                type="text"
                placeholder="Nombre del cultivo (ej. Zanahoria 🥕)"
                value={nombreCultivo}
                onChange={(e) => setNombreCultivo(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                required
              />
              <textarea
                placeholder="Descripción o cuidados del cultivo"
                value={descCultivo}
                onChange={(e) => setDescCultivo(e.target.value)}
                rows="2"
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                required
              />
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="submit" className="btn">
                  {editandoClave ? 'Guardar cambios' : 'Agregar cultivo'}
                </button>
                {editandoClave && (
                  <button type="button" className="btn btn-secondary" onClick={limpiarFormularioCultivo}>
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          )}

          <div style={{ ...contenedorFlex, alignItems: 'flex-start', marginTop: '1rem' }}>
            <div className="grid-container" style={{ flex: '1', minWidth: '300px' }}>
              {cultivosList.map((c) => (
                <div key={c.clave} className="crop-card">
                  <h3>{c.nombre}</h3>
                  <p style={{ marginTop: '0.5rem', color: '#1d1010' }}>{c.desc}</p>
                  {esAdmin && (
                    <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                      <button
                        type="button"
                        onClick={() => handleIniciarEdicionCultivo(c)}
                        style={{ padding: '4px 10px', borderRadius: '4px', border: 'none', background: '#2563eb', color: '#fff', cursor: 'pointer' }}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleEliminarCultivo(c.clave)}
                        style={{ padding: '4px 10px', borderRadius: '4px', border: 'none', background: '#dc2626', color: '#fff', cursor: 'pointer' }}
                      >
                        Eliminar
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_GYLc213VAskfTYJgxZ1iJJ80zjVE59pAaBbNWAh6eg&s=10" alt="Cultivos Verticales" style={{ ...estiloImagen, alignSelf: 'center' }} />
          </div>
        </div>
      )}

      {vista === 'calendario' && (
        <div className="card">
          <h2>{t.calendarioTitulo}</h2>
          <p>{t.calendarioSub}</p>

          <div style={{ margin: '1rem 0', display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
            <div>
              <label style={{ fontWeight: 'bold', marginRight: '8px' }}>{t.mesLabel}</label>
              <select
                value={mesSeleccionado}
                onChange={(e) => setMesSeleccionado(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem' }}
              >
                {meses.map((m, index) => (
                  <option key={index} value={m}>{m}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={{ fontWeight: 'bold', marginRight: '8px' }}>{t.cultivoLabel}</label>
              <select
                value={cultivoSeleccionado}
                onChange={(e) => setCultivoSeleccionado(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc', fontSize: '1rem' }}
              >
                {cultivosList.map((c) => (
                  <option key={c.clave} value={c.clave}>{c.nombre}</option>
                ))}
              </select>
            </div>
          </div>

          {esAdmin && (
            <form onSubmit={handleGuardarCalendarioAdmin} style={cajaAdminStyle}>
              <strong>Editar días del calendario ({mesSeleccionado} - {cultivoSeleccionado})</strong>
              <input
                type="text"
                placeholder="Días de siembra separados por coma (ej. 1, 15)"
                value={siembraInput}
                onChange={(e) => setSiembraInput(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
              />
              <input
                type="text"
                placeholder="Días de riego separados por coma (ej. 3, 6, 9)"
                value={riegoInput}
                onChange={(e) => setRiegoInput(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
              />
              <input
                type="text"
                placeholder="Días de cosecha separados por coma (ej. 28)"
                value={cosechaInput}
                onChange={(e) => setCosechaInput(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
              />
              <button type="submit" className="btn">Guardar calendario</button>
            </form>
          )}

          <div style={{ margin: '1rem 0' }}>
            <span style={{ background: '#fff9c4', padding: '5px 10px', borderRadius: '4px', border: '1px solid #fbc02d' }}>🟡 {t.siembra}</span>
            <span style={{ background: '#bbdefb', padding: '5px 10px', borderRadius: '4px', border: '1px solid #2196f3', marginLeft: '10px' }}>🔵 {t.riego}</span>
            <span style={{ background: '#c8e6c9', padding: '5px 10px', borderRadius: '4px', border: '1px solid #4caf50', marginLeft: '10px' }}>🟢 {t.cosecha}</span>
          </div>

          <div style={{ ...contenedorFlex, alignItems: 'flex-start' }}>
            <div className="calendar-grid" style={{ flex: '1', minWidth: '300px' }}>
              {t.diasSemana.map((diaSemana, idx) => (
                <div key={idx} className="calendar-day-header">{diaSemana}</div>
              ))}
              {Array.from({ length: 31 }, (_, i) => i + 1).map((dia) => {
                let clase = "";
                let badge = null;
                if (eventosActuales.siembra.includes(dia)) {
                  clase = "event-siembra";
                  badge = "🟡";
                } else if (eventosActuales.riego.includes(dia)) {
                  clase = "event-riego";
                  badge = "🔵";
                } else if (eventosActuales.cosecha.includes(dia)) {
                  clase = "event-cosecha";
                  badge = "🟢";
                }

                return (
                  <div key={dia} className={`calendar-day ${clase}`}>
                    <span>{dia}</span>
                    {badge && <span style={{ marginLeft: '4px' }}>{badge}</span>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {vista === 'gastos' && (
        <div className="card">
          <h2>{t.gastosTitulo}</h2>
          <p>{t.gastosSub}</p>

          {esAdmin && (
            <form onSubmit={handleGuardarGastoAdmin} style={cajaAdminStyle}>
              <strong>{editGastoIdx !== null ? 'Editar material (Admin)' : 'Agregar material (Admin)'}</strong>
              <input
                type="text"
                placeholder={t.colMaterial}
                value={formMaterial}
                onChange={(e) => setFormMaterial(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                required
              />
              <input
                type="text"
                placeholder={t.colCantidad}
                value={formCantidad}
                onChange={(e) => setFormCantidad(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
              />
              <input
                type="text"
                placeholder={t.colCosto}
                value={formCosto}
                onChange={(e) => setFormCosto(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
              />
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="submit" className="btn">
                  {editGastoIdx !== null ? 'Guardar material' : 'Agregar material'}
                </button>
                {editGastoIdx !== null && (
                  <button type="button" className="btn btn-secondary" onClick={limpiarFormGasto}>
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          )}

          <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '1rem' }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc', padding: '8px' }}>{t.colMaterial}</th>
                <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc', padding: '8px' }}>{t.colCantidad}</th>
                <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc', padding: '8px' }}>{t.colCosto}</th>
                {esAdmin && <th style={{ textAlign: 'left', borderBottom: '1px solid #ccc', padding: '8px' }}>Acciones</th>}
              </tr>
            </thead>
            <tbody>
              {gastosMateriales.map((item, idx) => (
                <tr key={idx}>
                  <td style={{ borderBottom: '1px solid #eee', padding: '8px' }}>{item.material}</td>
                  <td style={{ borderBottom: '1px solid #eee', padding: '8px' }}>{item.cantidad}</td>
                  <td style={{ borderBottom: '1px solid #eee', padding: '8px' }}>{item.costo}</td>
                  {esAdmin && (
                    <td style={{ borderBottom: '1px solid #eee', padding: '8px', display: 'flex', gap: '6px' }}>
                      <button
                        type="button"
                        onClick={() => {
                          setEditGastoIdx(idx);
                          setFormMaterial(item.material);
                          setFormCantidad(item.cantidad);
                          setFormCosto(item.costo);
                        }}
                        style={{ padding: '4px 8px', borderRadius: '4px', border: 'none', background: '#2563eb', color: '#fff', cursor: 'pointer' }}
                      >
                        Editar
                      </button>
                      <button
                        type="button"
                        onClick={() => handleBorrarGastoAdmin(idx)}
                        style={{ padding: '4px 8px', borderRadius: '4px', border: 'none', background: '#dc2626', color: '#fff', cursor: 'pointer' }}
                      >
                        Eliminar
                      </button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>

          <p style={{ marginTop: '12px', fontWeight: 'bold' }}>{t.total} {totalGastosMostrado}</p>
          {esAdmin && (
            <div style={{ display: 'flex', gap: '8px', marginTop: '8px', alignItems: 'center' }}>
              <input
                type="text"
                placeholder="Total estimado (ej. ~$110)"
                value={formTotalGastos}
                onChange={(e) => setFormTotalGastos(e.target.value)}
                style={{ padding: '6px 8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
              />
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  if (!formTotalGastos.trim()) return;
                  setContenidoExtra((prev) => ({ ...prev, totalGastos: formTotalGastos.trim() }));
                  setFormTotalGastos('');
                }}
              >
                Actualizar total
              </button>
            </div>
          )}
        </div>
      )}

      {vista === 'tutoriales' && (
        <div className="card">
          <h2>{t.tutorialesTitulo}</h2>
          <p>{t.tutorialesSub}</p>

          {esAdmin && (
            <form onSubmit={handleGuardarTutorialAdmin} style={cajaAdminStyle}>
              <strong>{editTutorialIdx !== null ? 'Editar tutorial (Admin)' : 'Agregar tutorial (Admin)'}</strong>
              <input
                type="text"
                placeholder="Título del video o guía"
                value={formTutorialTitulo}
                onChange={(e) => setFormTutorialTitulo(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                required
              />
              <input
                type="text"
                placeholder="URL (https://...)"
                value={formTutorialUrl}
                onChange={(e) => setFormTutorialUrl(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                required
              />
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="submit" className="btn">
                  {editTutorialIdx !== null ? 'Guardar tutorial' : 'Agregar tutorial'}
                </button>
                {editTutorialIdx !== null && (
                  <button type="button" className="btn btn-secondary" onClick={limpiarFormTutorial}>
                    Cancelar
                  </button>
                )}
              </div>
            </form>
          )}

          <ul style={{ marginTop: '1rem', lineHeight: '2' }}>
            {tutoriales.map((vid, idx) => (
              <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <a href={vid.url} target="_blank" rel="noopener noreferrer">{vid.titulo}</a>
                {esAdmin && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        setEditTutorialIdx(idx);
                        setFormTutorialTitulo(vid.titulo);
                        setFormTutorialUrl(vid.url);
                      }}
                      style={{ padding: '2px 8px', borderRadius: '4px', border: 'none', background: '#2563eb', color: '#fff', cursor: 'pointer' }}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => handleBorrarTutorialAdmin(idx)}
                      style={{ padding: '2px 8px', borderRadius: '4px', border: 'none', background: '#dc2626', color: '#fff', cursor: 'pointer' }}
                    >
                      Eliminar
                    </button>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}

      {vista === 'bitacora' && (
        <div className="card">
          <h2>{t.bitacoraTitulo}</h2>
          <p>{t.bitacoraSub}</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (!nombreBitacora.trim() || !avancesBitacora.trim()) return;

              if (editBitacoraId !== null && esAdmin) {
                setRegistrosBitacora((prev) =>
                  prev.map((reg) =>
                    reg.id === editBitacoraId
                      ? { ...reg, nombre: nombreBitacora.trim(), avances: avancesBitacora.trim() }
                      : reg
                  )
                );
                setEditBitacoraId(null);
              } else {
                setRegistrosBitacora((prev) => [
                  { id: Date.now(), nombre: nombreBitacora.trim(), avances: avancesBitacora.trim() },
                  ...prev
                ]);
              }
              setNombreBitacora('');
              setAvancesBitacora('');
            }}
            style={{ display: 'grid', gap: '10px', marginTop: '1rem' }}
          >
            <input
              type="text"
              placeholder={t.placeholderNombre}
              value={nombreBitacora}
              onChange={(e) => setNombreBitacora(e.target.value)}
              style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
              required
            />
            <textarea
              placeholder={t.placeholderAvances}
              value={avancesBitacora}
              onChange={(e) => setAvancesBitacora(e.target.value)}
              rows="3"
              style={{ padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
              required
            />
            <div style={{ display: 'flex', gap: '8px' }}>
              <button type="submit" className="btn">
                {editBitacoraId !== null && esAdmin ? 'Actualizar registro' : 'Guardar'}
              </button>
              {editBitacoraId !== null && esAdmin && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setEditBitacoraId(null);
                    setNombreBitacora('');
                    setAvancesBitacora('');
                  }}
                >
                  Cancelar
                </button>
              )}
            </div>
          </form>

          <div style={{ marginTop: '1rem', display: 'grid', gap: '10px' }}>
            {registrosBitacora.map((reg) => (
              <div key={reg.id} className="crop-card">
                <strong>{reg.nombre}</strong>
                <p style={{ marginTop: '4px' }}>{reg.avances}</p>
                {esAdmin && (
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
                    <button
                      type="button"
                      onClick={() => {
                        setEditBitacoraId(reg.id);
                        setNombreBitacora(reg.nombre);
                        setAvancesBitacora(reg.avances);
                      }}
                      style={{ padding: '4px 8px', borderRadius: '4px', border: 'none', background: '#2563eb', color: '#fff', cursor: 'pointer' }}
                    >
                      Editar
                    </button>
                    <button
                      type="button"
                      onClick={() => setRegistrosBitacora((prev) => prev.filter((item) => item.id !== reg.id))}
                      style={{ padding: '4px 8px', borderRadius: '4px', border: 'none', background: '#dc2626', color: '#fff', cursor: 'pointer' }}
                    >
                      Eliminar
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {vista === 'contacto' && (
        <div className="card">
          <h2>{t.contactoTitulo}</h2>
          <p style={{ marginTop: '0.75rem' }}><strong>{t.telLabel}</strong> {contactoMostrado.telefono}</p>
          <p style={{ marginTop: '0.5rem' }}><strong>{t.correoLabel}</strong> {contactoMostrado.correo}</p>

          {esAdmin && !editContacto && (
            <button
              type="button"
              onClick={() => {
                setFormTel(contactoMostrado.telefono);
                setFormCorreo(contactoMostrado.correo);
                setEditContacto(true);
              }}
              style={{ marginTop: '12px', padding: '6px 12px', borderRadius: '4px', border: 'none', background: '#2563eb', color: '#fff', cursor: 'pointer' }}
            >
              Editar contacto
            </button>
          )}

          {esAdmin && editContacto && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setContenidoExtra((prev) => ({
                  ...prev,
                  contacto: {
                    telefono: formTel.trim() || CONTACTO_INICIAL.telefono,
                    correo: formCorreo.trim() || CONTACTO_INICIAL.correo
                  }
                }));
                setEditContacto(false);
              }}
              style={cajaAdminStyle}
            >
              <input
                type="text"
                placeholder={t.telLabel}
                value={formTel}
                onChange={(e) => setFormTel(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                required
              />
              <input
                type="email"
                placeholder={t.correoLabel}
                value={formCorreo}
                onChange={(e) => setFormCorreo(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                required
              />
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="submit" className="btn">Guardar contacto</button>
                <button type="button" className="btn btn-secondary" onClick={() => setEditContacto(false)}>Cancelar</button>
              </div>
            </form>
          )}
        </div>
      )}

      {vista === 'beneficios' && (
        <div className="card">
          <h2>{beneficiosTituloMostrado}</h2>
          <p style={{ marginTop: '1rem', lineHeight: '1.6' }}>{beneficiosTextoMostrado}</p>

          {esAdmin && !editBeneficios && (
            <button
              type="button"
              onClick={() => {
                setFormBeneficiosTitulo(beneficiosTituloMostrado);
                setFormBeneficiosTexto(beneficiosTextoMostrado);
                setEditBeneficios(true);
              }}
              style={{ marginTop: '12px', padding: '6px 12px', borderRadius: '4px', border: 'none', background: '#2563eb', color: '#fff', cursor: 'pointer' }}
            >
              Editar beneficios
            </button>
          )}

          {esAdmin && editBeneficios && (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setContenidoExtra((prev) => ({
                  ...prev,
                  beneficiosTitulo: formBeneficiosTitulo.trim() || t.beneficiosTitulo,
                  beneficiosTexto: formBeneficiosTexto.trim() || t.beneficiosTexto
                }));
                setEditBeneficios(false);
              }}
              style={cajaAdminStyle}
            >
              <input
                type="text"
                value={formBeneficiosTitulo}
                onChange={(e) => setFormBeneficiosTitulo(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                required
              />
              <textarea
                rows="4"
                value={formBeneficiosTexto}
                onChange={(e) => setFormBeneficiosTexto(e.target.value)}
                style={{ padding: '8px', borderRadius: '4px', border: '1px solid #cbd5e1' }}
                required
              />
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="submit" className="btn">Guardar beneficios</button>
                <button type="button" className="btn btn-secondary" onClick={() => setEditBeneficios(false)}>Cancelar</button>
              </div>
            </form>
          )}
        </div>
      )}
    </main>
  );
}