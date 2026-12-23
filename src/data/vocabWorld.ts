import { VocabCategory, VocabWord } from "../types";
import worldBanner from "../assets/images/vocab_world_banner_1797973652970.jpg";

// Compact helper for world entries (countries + grouped attractions + concepts)
const w = (
  id: string,
  es: string,
  ro: string,
  pronunciation: string,
  exampleEs: string,
  exampleRo: string,
  iconKey: string,
  extras?: Partial<VocabWord>
): VocabWord => ({
  id,
  es,
  ro,
  pronunciation,
  exampleEs,
  exampleRo,
  iconKey,
  ...extras,
});

const WORLD_WORDS: VocabWord[] = [
  // === NOȚIUNI DE BAZĂ (10) ===
  w("wd-c1", "mundo", "lume", "mun-do", "Quiero viajar por todo el mundo.", "Vreau să călătoresc în toată lumea.", "globe", { article: "el", plural: "los mundos", group: "Concepte generale" }),
  w("wd-c2", "país", "țară", "pa-is", "España es un país muy acogedor.", "Spania este o țară foarte primitoare.", "flag", { article: "el", plural: "los países", group: "Concepte generale" }),
  w("wd-c3", "continente", "continent", "con-ti-nen-te", "Hay cinco continentes habitados.", "Sunt cinci continente locuite.", "compass", { article: "el", plural: "los continentes", group: "Concepte generale" }),
  w("wd-c4", "capital", "capitală", "ca-pi-tal", "Madrid es la capital de España.", "Madrid este capitala Spaniei.", "landmark", { article: "la", plural: "las capitales", group: "Concepte generale" }),
  w("wd-c5", "frontera", "graniță / frontieră", "fron-te-ra", "Cruzamos la frontera en tren.", "Trecem granița cu trenul.", "map_pin", { article: "la", plural: "las fronteras", group: "Concepte generale" }),
  w("wd-c6", "idioma", "limbă (vorbită)", "i-dio-ma", "¿Qué idiomas hablas?", "Ce limbi vorbești?", "languages", { article: "el", plural: "los idiomas", group: "Concepte generale" }),
  w("wd-c7", "nacionalidad", "naționalitate", "na-thio-na-li-dad", "¿Cuál es tu nacionalidad?", "Care este naționalitatea ta?", "badge", { article: "la", plural: "las nacionalidades", group: "Concepte generale" }),
  w("wd-c8", "bandera", "steag / drapel", "ban-de-ra", "La bandera española es roja y amarilla.", "Steagul spaniol este roșu și galben.", "flag", { article: "la", plural: "las banderas", group: "Concepte generale" }),
  w("wd-c9", "mapa", "hartă", "ma-pa", "Mira el mapa para encontrar el país.", "Uită-te pe hartă ca să găsești țara.", "map", { article: "el", plural: "los mapas", group: "Concepte generale" }),
  w("wd-c10", "océano", "ocean", "o-the-a-no", "El océano Atlántico baña Galicia.", "Oceanul Atlantic scaldă Galicia.", "waves", { article: "el", plural: "los océanos", group: "Concepte generale" }),

  // === ESPAÑA ===
  w("wd-es", "España", "Spania", "es-pa-nia", "Vivo en España desde hace un año.", "Locuiesc în Spania de un an.", "flag", {
    flagCode: "es", group: "España", nationality: "español / española (los españoles)", language: "el español / castellano",
  }),
  w("wd-es-a1", "la Sagrada Familia", "Sagrada Familia", "sa-gra-da fa-mi-lia", "La Sagrada Familia está en Barcelona.", "Sagrada Familia este în Barcelona.", "landmark", { flagCode: "es", group: "España", isAttraction: true }),
  w("wd-es-a2", "la Alhambra", "Alhambra", "a-lam-bra", "La Alhambra de Granada es impresionante.", "Alhambra din Granada este impresionantă.", "landmark", { flagCode: "es", group: "España", isAttraction: true }),
  w("wd-es-a3", "el Museo del Prado", "Muzeul Prado", "mu-se-o del pra-do", "Visitamos el Museo del Prado en Madrid.", "Vizităm Muzeul Prado din Madrid.", "landmark", { flagCode: "es", group: "España", isAttraction: true }),
  w("wd-es-a4", "la Plaza Mayor", "Plaza Mayor", "pla-tha ma-ior", "Tomamos un café en la Plaza Mayor.", "Bem o cafea în Plaza Mayor.", "landmark", { flagCode: "es", group: "España", isAttraction: true }),

  // === RUMANÍA ===
  w("wd-ro", "Rumanía", "România", "ru-ma-ni-a", "Rumanía tiene montañas preciosas.", "România are munți superbi.", "flag", {
    flagCode: "ro", group: "Rumanía", nationality: "rumano / rumana (los rumanos)", language: "el rumano",
  }),
  w("wd-ro-a1", "el Castillo de Bran", "Castelul Bran", "cas-ti-io de bran", "El Castillo de Bran está en Transilvania.", "Castelul Bran este în Transilvania.", "landmark", { flagCode: "ro", group: "Rumanía", isAttraction: true }),
  w("wd-ro-a2", "el Palacio del Parlamento", "Palatul Parlamentului", "pa-la-thio del par-la-men-to", "El Palacio del Parlamento está en Bucarest.", "Palatul Parlamentului este în București.", "landmark", { flagCode: "ro", group: "Rumanía", isAttraction: true }),
  w("wd-ro-a3", "el Delta del Danubio", "Delta Dunării", "del-ta del da-nu-bio", "En el Delta del Danubio hay muchas aves.", "În Delta Dunării sunt multe păsări.", "landmark", { flagCode: "ro", group: "Rumanía", isAttraction: true }),

  // === FRANCIA ===
  w("wd-fr", "Francia", "Franța", "fran-thia", "Francia está al norte de España.", "Franța este la nord de Spania.", "flag", {
    flagCode: "fr", group: "Francia", nationality: "francés / francesa (los franceses)", language: "el francés",
  }),
  w("wd-fr-a1", "la Torre Eiffel", "Turnul Eiffel", "to-rre ei-fel", "La Torre Eiffel brilla por la noche en París.", "Turnul Eiffel strălucește noaptea la Paris.", "landmark", { flagCode: "fr", group: "Francia", isAttraction: true }),
  w("wd-fr-a2", "el Museo del Louvre", "Muzeul Luvru", "mu-se-o del lu-vre", "Vimos la Mona Lisa en el Louvre.", "Am văzut Mona Lisa la Luvru.", "landmark", { flagCode: "fr", group: "Francia", isAttraction: true }),
  w("wd-fr-a3", "el Arco de Triunfo", "Arcul de Triumf", "ar-co de triun-fo", "El Arco de Triunfo está en los Campos Elíseos.", "Arcul de Triumf este pe Champs-Élysées.", "landmark", { flagCode: "fr", group: "Francia", isAttraction: true }),
  w("wd-fr-a4", "el Palacio de Versalles", "Palatul Versailles", "pa-la-thio de ver-sa-ies", "Los jardines de Versalles son enormes.", "Grădinile de la Versailles sunt enorme.", "landmark", { flagCode: "fr", group: "Francia", isAttraction: true }),

  // === ALEMANIA ===
  w("wd-de", "Alemania", "Germania", "a-le-ma-nia", "Mi hermana trabaja en Alemania.", "Sora mea lucrează în Germania.", "flag", {
    flagCode: "de", group: "Alemania", nationality: "alemán / alemana (los alemanes)", language: "el alemán",
  }),
  w("wd-de-a1", "la Puerta de Brandeburgo", "Poarta Brandenburg", "puer-ta de bran-de-bur-go", "La Puerta de Brandeburgo es el símbolo de Berlín.", "Poarta Brandenburg este simbolul Berlinului.", "landmark", { flagCode: "de", group: "Alemania", isAttraction: true }),
  w("wd-de-a2", "el Castillo de Neuschwanstein", "Castelul Neuschwanstein", "cas-ti-io de noi-shvan-shtain", "El castillo de Neuschwanstein está en Baviera.", "Castelul Neuschwanstein este în Bavaria.", "landmark", { flagCode: "de", group: "Alemania", isAttraction: true }),

  // === ITALIA ===
  w("wd-it", "Italia", "Italia", "i-ta-lia", "Italia es famosa por su arte y comida.", "Italia este celebră pentru arta și mâncarea ei.", "flag", {
    flagCode: "it", group: "Italia", nationality: "italiano / italiana (los italianos)", language: "el italiano",
  }),
  w("wd-it-a1", "el Coliseo", "Colosseumul", "co-li-se-o", "El Coliseo está en el centro de Roma.", "Colosseumul este în centrul Romei.", "landmark", { flagCode: "it", group: "Italia", isAttraction: true }),
  w("wd-it-a2", "la Torre de Pisa", "Turnul din Pisa", "to-rre de pi-sa", "La Torre de Pisa está inclinada.", "Turnul din Pisa este înclinat.", "landmark", { flagCode: "it", group: "Italia", isAttraction: true }),
  w("wd-it-a3", "la Fontana di Trevi", "Fontana di Trevi", "fon-ta-na di tre-vi", "Lanzamos una moneda a la Fontana di Trevi.", "Aruncăm o monedă în Fontana di Trevi.", "landmark", { flagCode: "it", group: "Italia", isAttraction: true }),
  w("wd-it-a4", "la Ciudad del Vaticano", "Vaticanul", "thiu-dad del va-ti-ca-no", "La Basílica de San Pedro está en el Vaticano.", "Bazilica Sf. Petru este în Vatican.", "landmark", { flagCode: "it", group: "Italia", isAttraction: true }),

  // === REINO UNIDO ===
  w("wd-gb", "Reino Unido", "Regatul Unit (Marea Britanie)", "rei-no u-ni-do", "Londres es la capital del Reino Unido.", "Londra este capitala Regatului Unit.", "flag", {
    flagCode: "gb", group: "Reino Unido", nationality: "británico / británica (inglés / inglesa)", language: "el inglés",
  }),
  w("wd-gb-a1", "el Big Ben", "Big Ben", "big ben", "El Big Ben marca la hora en Londres.", "Big Ben arată ora în Londra.", "landmark", { flagCode: "gb", group: "Reino Unido", isAttraction: true }),
  w("wd-gb-a2", "el Palacio de Buckingham", "Palatul Buckingham", "pa-la-thio de ba-king-ham", "Vimos el cambio de guardia en Buckingham.", "Am văzut schimbarea gărzii la Buckingham.", "landmark", { flagCode: "gb", group: "Reino Unido", isAttraction: true }),
  w("wd-gb-a3", "Stonehenge", "Stonehenge", "sto-nen-he", "Stonehenge es un monumento muy antiguo.", "Stonehenge este un monument foarte vechi.", "landmark", { flagCode: "gb", group: "Reino Unido", isAttraction: true }),

  // === PORTUGAL ===
  w("wd-pt", "Portugal", "Portugalia", "por-tu-gal", "Portugal y España comparten la península.", "Portugalia și Spania împart peninsula.", "flag", {
    flagCode: "pt", group: "Portugal", nationality: "portugués / portuguesa (los portugueses)", language: "el portugués",
  }),
  w("wd-pt-a1", "la Torre de Belém", "Turnul Belém", "to-rre de be-lem", "La Torre de Belém está junto al río en Lisboa.", "Turnul Belém este lângă râu în Lisabona.", "landmark", { flagCode: "pt", group: "Portugal", isAttraction: true }),
  w("wd-pt-a2", "el Palacio da Pena", "Palatul Pena", "pa-la-thio da pe-na", "El Palacio da Pena en Sintra tiene colores vivos.", "Palatul Pena din Sintra are culori vii.", "landmark", { flagCode: "pt", group: "Portugal", isAttraction: true }),

  // === GRECIA ===
  w("wd-gr", "Grecia", "Grecia", "gre-thia", "En verano viajamos a las islas de Grecia.", "Vara călătorim în insulele Greciei.", "flag", {
    flagCode: "gr", group: "Grecia", nationality: "griego / griega (los griegos)", language: "el griego",
  }),
  w("wd-gr-a1", "la Acrópolis de Atenas", "Acropola din Atena", "a-cro-po-lis de a-te-nas", "La Acrópolis se ve desde toda Atenas.", "Acropola se vede din toată Atena.", "landmark", { flagCode: "gr", group: "Grecia", isAttraction: true }),
  w("wd-gr-a2", "el Partenón", "Partenonul", "par-te-non", "El Partenón es un templo griego clásico.", "Partenonul este un templu grecesc clasic.", "landmark", { flagCode: "gr", group: "Grecia", isAttraction: true }),

  // === PAÍSES BAJOS ===
  w("wd-nl", "Países Bajos", "Țările de Jos (Olanda)", "pa-i-ses ba-hos", "En Países Bajos todos van en bicicleta.", "În Olanda toată lumea merge cu bicicleta.", "flag", {
    flagCode: "nl", group: "Países Bajos", nationality: "neerlandés / neerlandesa (holandés)", language: "el neerlandés / holandés",
  }),
  w("wd-nl-a1", "el Museo Van Gogh", "Muzeul Van Gogh", "mu-se-o van goh", "El Museo Van Gogh está en Ámsterdam.", "Muzeul Van Gogh este în Amsterdam.", "landmark", { flagCode: "nl", group: "Países Bajos", isAttraction: true }),
  w("wd-nl-a2", "los molinos de Kinderdijk", "morile din Kinderdijk", "mo-li-nos de kin-der-daik", "Los molinos de viento son muy típicos.", "Morile de vânt sunt foarte tipice.", "landmark", { flagCode: "nl", group: "Países Bajos", isAttraction: true }),

  // === SUIZA ===
  w("wd-ch", "Suiza", "Elveția", "sui-tha", "Suiza es conocida por sus relojes y montañas.", "Elveția e cunoscută pentru ceasuri și munți.", "flag", {
    flagCode: "ch", group: "Suiza", nationality: "suizo / suiza (los suizos)", language: "alemán, francés, italiano",
  }),
  w("wd-ch-a1", "el Monte Cervino", "Vârful Matterhorn (Cervino)", "mon-te ther-vi-no", "El Monte Cervino está en los Alpes suizos.", "Vârful Matterhorn este în Alpii elvețieni.", "landmark", { flagCode: "ch", group: "Suiza", isAttraction: true }),

  // === AUSTRIA ===
  w("wd-at", "Austria", "Austria", "aus-tria", "Viena es famosa por la música clásica.", "Viena este celebră pentru muzica clasică.", "flag", {
    flagCode: "at", group: "Austria", nationality: "austriaco / austriaca (los austriacos)", language: "el alemán",
  }),
  w("wd-at-a1", "el Palacio de Schönbrunn", "Palatul Schönbrunn", "pa-la-thio de shon-brun", "El Palacio de Schönbrunn está en Viena.", "Palatul Schönbrunn este în Viena.", "landmark", { flagCode: "at", group: "Austria", isAttraction: true }),

  // === RUSIA ===
  w("wd-ru", "Rusia", "Rusia", "ru-sia", "Rusia es el país más grande del mundo.", "Rusia este cea mai mare țară din lume.", "flag", {
    flagCode: "ru", group: "Rusia", nationality: "ruso / rusa (los rusos)", language: "el ruso",
  }),
  w("wd-ru-a1", "el Kremlin", "Kremlinul", "crem-lin", "El Kremlin está en el centro de Moscú.", "Kremlinul este în centrul Moscovei.", "landmark", { flagCode: "ru", group: "Rusia", isAttraction: true }),
  w("wd-ru-a2", "la Plaza Roja", "Piața Roșie", "pla-tha ro-ha", "La Plaza Roja es famosa por su catedral.", "Piața Roșie este celebră pentru catedrala sa.", "landmark", { flagCode: "ru", group: "Rusia", isAttraction: true }),

  // === TURQUÍA ===
  w("wd-tr", "Turquía", "Turcia", "tur-chi-a", "Estambul está entre Europa y Asia.", "Istanbul se află între Europa și Asia.", "flag", {
    flagCode: "tr", group: "Turquía", nationality: "turco / turca (los turcos)", language: "el turco",
  }),
  w("wd-tr-a1", "Santa Sofía", "Sfânta Sofia (Hagia Sophia)", "san-ta so-fi-a", "Santa Sofía está en Estambul.", "Sfânta Sofia este în Istanbul.", "landmark", { flagCode: "tr", group: "Turquía", isAttraction: true }),
  w("wd-tr-a2", "Capadocia", "Cappadocia", "ca-pa-do-thia", "En Capadocia vuelan globos al amanecer.", "În Cappadocia zboară baloane în zori.", "landmark", { flagCode: "tr", group: "Turquía", isAttraction: true }),

  // === SUECIA ===
  w("wd-se", "Suecia", "Suedia", "sue-thia", "Estocolmo está construido sobre islas.", "Stockholm este construit pe insule.", "flag", {
    flagCode: "se", group: "Suecia", nationality: "sueco / sueca (los suecos)", language: "el sueco",
  }),
  w("wd-se-a1", "el Museo Vasa", "Muzeul Vasa", "mu-se-o va-sa", "El Museo Vasa guarda un barco histórico.", "Muzeul Vasa adăpostește o corabie istorică.", "landmark", { flagCode: "se", group: "Suecia", isAttraction: true }),

  // === NORUEGA ===
  w("wd-no", "Noruega", "Norvegia", "no-rue-ga", "En Noruega puedes ver la aurora boreal.", "În Norvegia poți vedea aurora boreală.", "flag", {
    flagCode: "no", group: "Noruega", nationality: "noruego / noruega (los noruegos)", language: "el noruego",
  }),
  w("wd-no-a1", "los fiordos noruegos", "fiordurile norvegiene", "fior-dos no-rue-gos", "Los fiordos noruegos son impresionantes.", "Fiordurile norvegiene sunt impresionante.", "landmark", { flagCode: "no", group: "Noruega", isAttraction: true }),

  // === IRLANDA ===
  w("wd-ie", "Irlanda", "Irlanda", "ir-lan-da", "Irlanda tiene paisajes verdes todo el año.", "Irlanda are peisaje verzi tot anul.", "flag", {
    flagCode: "ie", group: "Irlanda", nationality: "irlandés / irlandesa (los irlandeses)", language: "el inglés / el irlandés",
  }),
  w("wd-ie-a1", "los Acantilados de Moher", "Stâncile Moher", "a-can-ti-la-dos de mo-her", "Los Acantilados de Moher miran al Atlántico.", "Stâncile Moher dau spre Atlantic.", "landmark", { flagCode: "ie", group: "Irlanda", isAttraction: true }),

  // === POLONIA ===
  w("wd-pl", "Polonia", "Polonia", "po-lo-nia", "Cracovia es una ciudad histórica de Polonia.", "Cracovia este un oraș istoric din Polonia.", "flag", {
    flagCode: "pl", group: "Polonia", nationality: "polaco / polaca (los polacos)", language: "el polaco",
  }),
  w("wd-pl-a1", "la Plaza del Mercado de Cracovia", "Piața Centrală din Cracovia", "pla-tha del mer-ca-do", "La Plaza del Mercado es enorme y bonita.", "Piața Centrală este enormă și frumoasă.", "landmark", { flagCode: "pl", group: "Polonia", isAttraction: true }),

  // === ESTADOS UNIDOS ===
  w("wd-us", "Estados Unidos", "Statele Unite (America)", "es-ta-dos u-ni-dos", "Viajé a Estados Unidos en otoño.", "Am călătorit în Statele Unite toamna.", "flag", {
    flagCode: "us", group: "Estados Unidos", nationality: "estadounidense (norteamericano)", language: "el inglés",
  }),
  w("wd-us-a1", "la Estatua de la Libertad", "Statuia Libertății", "es-ta-tua de la li-ber-tad", "La Estatua de la Libertad está en Nueva York.", "Statuia Libertății este în New York.", "landmark", { flagCode: "us", group: "Estados Unidos", isAttraction: true }),
  w("wd-us-a2", "el Gran Cañón", "Marele Canion", "gran ca-nion", "El Gran Cañón está en Arizona.", "Marele Canion este în Arizona.", "landmark", { flagCode: "us", group: "Estados Unidos", isAttraction: true }),
  w("wd-us-a3", "el Puente Golden Gate", "Podul Golden Gate", "puen-te gol-den geit", "El Golden Gate cruza la bahía de San Francisco.", "Golden Gate traversează golful San Francisco.", "landmark", { flagCode: "us", group: "Estados Unidos", isAttraction: true }),
  w("wd-us-a4", "Times Square", "Times Square", "taims scuer", "Times Square está lleno de luces.", "Times Square este plin de lumini.", "landmark", { flagCode: "us", group: "Estados Unidos", isAttraction: true }),

  // === CANADÁ ===
  w("wd-ca", "Canadá", "Canada", "ca-na-da", "Canadá tiene bosques y lagos infinitos.", "Canada are păduri și lacuri nesfârșite.", "flag", {
    flagCode: "ca", group: "Canadá", nationality: "canadiense (los canadienses)", language: "el inglés y el francés",
  }),
  w("wd-ca-a1", "las Cataratas del Niágara", "Cascada Niagara", "ca-ta-ra-tas del nia-ga-ra", "Las Cataratas del Niágara son muy potentes.", "Cascada Niagara este foarte puternică.", "landmark", { flagCode: "ca", group: "Canadá", isAttraction: true }),
  w("wd-ca-a2", "la Torre CN", "Turnul CN (Toronto)", "to-rre the e-ne", "La Torre CN domina Toronto.", "Turnul CN domină Toronto.", "landmark", { flagCode: "ca", group: "Canadá", isAttraction: true }),

  // === MÉXICO ===
  w("wd-mx", "México", "Mexic", "me-hi-co", "En México también se habla español.", "În Mexic se vorbește tot spaniolă.", "flag", {
    flagCode: "mx", group: "México", nationality: "mexicano / mexicana (los mexicanos)", language: "el español",
  }),
  w("wd-mx-a1", "Chichén Itzá", "Chichén Itzá", "ci-cen it-tha", "Chichén Itzá es una antigua ciudad maya.", "Chichén Itzá este un vechi oraș maya.", "landmark", { flagCode: "mx", group: "México", isAttraction: true }),
  w("wd-mx-a2", "Teotihuacán", "Teotihuacán", "te-o-ti-ua-can", "Subimos las pirámides de Teotihuacán.", "Am urcat piramidele din Teotihuacán.", "landmark", { flagCode: "mx", group: "México", isAttraction: true }),

  // === BRASIL ===
  w("wd-br", "Brasil", "Brazilia", "bra-sil", "Brasil es el país más grande de Sudamérica.", "Brazilia este cea mai mare țară din America de Sud.", "flag", {
    flagCode: "br", group: "Brasil", nationality: "brasileño / brasileña (los brasileños)", language: "el portugués",
  }),
  w("wd-br-a1", "el Cristo Redentor", "Cristos Mântuitorul", "cris-to re-den-tor", "El Cristo Redentor está en Río de Janeiro.", "Cristos Mântuitorul este la Rio de Janeiro.", "landmark", { flagCode: "br", group: "Brasil", isAttraction: true }),
  w("wd-br-a2", "el Pan de Azúcar", "Muntele Pão de Açúcar", "pan de a-thu-car", "Subimos en teleférico al Pan de Azúcar.", "Am urcat cu telecabina pe Pão de Açúcar.", "landmark", { flagCode: "br", group: "Brasil", isAttraction: true }),
  w("wd-br-a3", "las Cataratas del Iguazú", "Cascadele Iguazu", "ca-ta-ra-tas del i-gua-thu", "Las Cataratas del Iguazú están entre Brasil y Argentina.", "Cascadele Iguazu sunt între Brazilia și Argentina.", "landmark", { flagCode: "br", group: "Brasil", isAttraction: true }),

  // === ARGENTINA ===
  w("wd-ar", "Argentina", "Argentina", "ar-hen-ti-na", "En Argentina el tango es muy famoso.", "În Argentina tangoul este foarte celebru.", "flag", {
    flagCode: "ar", group: "Argentina", nationality: "argentino / argentina (los argentinos)", language: "el español",
  }),
  w("wd-ar-a1", "el Glaciar Perito Moreno", "Ghețarul Perito Moreno", "gla-thiar pe-ri-to mo-re-no", "El Perito Moreno está en la Patagonia.", "Perito Moreno este în Patagonia.", "landmark", { flagCode: "ar", group: "Argentina", isAttraction: true }),
  w("wd-ar-a2", "el Obelisco de Buenos Aires", "Obeliscul din Buenos Aires", "o-be-lis-co de bue-nos ai-res", "El Obelisco está en la Avenida 9 de Julio.", "Obeliscul este pe Avenida 9 de Julio.", "landmark", { flagCode: "ar", group: "Argentina", isAttraction: true }),

  // === PERÚ ===
  w("wd-pe", "Perú", "Peru", "pe-ru", "La gastronomía de Perú es muy valorada.", "Gastronomia din Peru este foarte apreciată.", "flag", {
    flagCode: "pe", group: "Perú", nationality: "peruano / peruana (los peruanos)", language: "el español / el quechua",
  }),
  w("wd-pe-a1", "Machu Picchu", "Machu Picchu", "ma-ciu pi-ciu", "Machu Picchu está en lo alto de los Andes.", "Machu Picchu este sus în munții Anzi.", "landmark", { flagCode: "pe", group: "Perú", isAttraction: true }),

  // === CHILE ===
  w("wd-cl", "Chile", "Chile", "ci-le", "Chile es un país muy largo y estrecho.", "Chile este o țară foarte lungă și îngustă.", "flag", {
    flagCode: "cl", group: "Chile", nationality: "chileno / chilena (los chilenos)", language: "el español",
  }),
  w("wd-cl-a1", "la Isla de Pascua", "Insula Paștelui", "is-la de pas-cua", "En la Isla de Pascua están los moáis.", "Pe Insula Paștelui se află statuile moai.", "landmark", { flagCode: "cl", group: "Chile", isAttraction: true }),

  // === COLOMBIA ===
  w("wd-co", "Colombia", "Columbia", "co-lom-bia", "Colombia produce un café excelente.", "Columbia produce o cafea excelentă.", "flag", {
    flagCode: "co", group: "Colombia", nationality: "colombiano / colombiana (los colombianos)", language: "el español",
  }),
  w("wd-co-a1", "la Ciudad Amurallada de Cartagena", "Cetatea Cartagena", "thiu-dad a-mu-ra-ia-da", "Cartagena conserva murallas coloniales.", "Cartagena păstrează ziduri coloniale.", "landmark", { flagCode: "co", group: "Colombia", isAttraction: true }),

  // === EGIPTO ===
  w("wd-eg", "Egipto", "Egipt", "e-hip-to", "Egipto tiene una historia milenaria.", "Egiptul are o istorie milenară.", "flag", {
    flagCode: "eg", group: "Egipto", nationality: "egipcio / egipcia (los egipcios)", language: "el árabe",
  }),
  w("wd-eg-a1", "las Pirámides de Guiza", "Piramidele din Giza", "pi-ra-mi-des de ghi-tha", "Las Pirámides de Guiza están cerca de El Cairo.", "Piramidele din Giza sunt lângă Cairo.", "landmark", { flagCode: "eg", group: "Egipto", isAttraction: true }),
  w("wd-eg-a2", "la Gran Esfinge", "Marele Sfinx", "gran es-fin-he", "La Gran Esfinge vigila el desierto.", "Marele Sfinx veghează deșertul.", "landmark", { flagCode: "eg", group: "Egipto", isAttraction: true }),

  // === MARRUECOS ===
  w("wd-ma", "Marruecos", "Maroc", "ma-rrue-cos", "Marruecos está muy cerca del sur de España.", "Marocul este foarte aproape de sudul Spaniei.", "flag", {
    flagCode: "ma", group: "Marruecos", nationality: "marroquí (los marroquíes)", language: "el árabe / el bereber",
  }),
  w("wd-ma-a1", "la plaza Yamaa el Fna", "Piața Jemaa el-Fnaa (Marrakech)", "pla-tha ia-ma el fna", "Por la tarde la plaza se llena de vida.", "Seara piața se umple de viață.", "landmark", { flagCode: "ma", group: "Marruecos", isAttraction: true }),

  // === SUDÁFRICA ===
  w("wd-za", "Sudáfrica", "Africa de Sud", "su-da-fri-ca", "Sudáfrica tiene fauna muy variada.", "Africa de Sud are o faună foarte variată.", "flag", {
    flagCode: "za", group: "Sudáfrica", nationality: "sudafricano / sudafricana", language: "el inglés / zulú / afrikáans",
  }),
  w("wd-za-a1", "la Montaña de la Mesa", "Muntele Masa (Table Mountain)", "mon-ta-nia de la me-sa", "La Montaña de la Mesa domina Ciudad del Cabo.", "Muntele Masa domină Cape Town.", "landmark", { flagCode: "za", group: "Sudáfrica", isAttraction: true }),

  // === INDIA ===
  w("wd-in", "India", "India", "in-dia", "India tiene una cultura llena de color.", "India are o cultură plină de culoare.", "flag", {
    flagCode: "in", group: "India", nationality: "indio / india (los indios)", language: "el hindi y el inglés",
  }),
  w("wd-in-a1", "el Taj Mahal", "Taj Mahal", "tah ma-hal", "El Taj Mahal está en la ciudad de Agra.", "Taj Mahal este în orașul Agra.", "landmark", { flagCode: "in", group: "India", isAttraction: true }),
  w("wd-in-a2", "el Fuerte Rojo", "Fortul Roșu (Delhi)", "fuer-te ro-ho", "El Fuerte Rojo está en Nueva Delhi.", "Fortul Roșu este în New Delhi.", "landmark", { flagCode: "in", group: "India", isAttraction: true }),

  // === CHINA ===
  w("wd-cn", "China", "China", "ci-na", "China tiene más de mil millones de habitantes.", "China are peste un miliard de locuitori.", "flag", {
    flagCode: "cn", group: "China", nationality: "chino / china (los chinos)", language: "el chino mandarín",
  }),
  w("wd-cn-a1", "la Gran Muralla China", "Marele Zid Chinezesc", "gran mu-ra-ia ci-na", "La Gran Muralla cruza montañas enteras.", "Marele Zid traversează munți întregi.", "landmark", { flagCode: "cn", group: "China", isAttraction: true }),
  w("wd-cn-a2", "la Ciudad Prohibida", "Orașul Interzis", "thiu-dad pro-i-bi-da", "La Ciudad Prohibida está en Pekín.", "Orașul Interzis este în Beijing.", "landmark", { flagCode: "cn", group: "China", isAttraction: true }),

  // === JAPÓN ===
  w("wd-jp", "Japón", "Japonia", "ha-pon", "Japón mezcla tradición y tecnología.", "Japonia îmbină tradiția și tehnologia.", "flag", {
    flagCode: "jp", group: "Japón", nationality: "japonés / japonesa (los japoneses)", language: "el japonés",
  }),
  w("wd-jp-a1", "el Monte Fuji", "Muntele Fuji", "mon-te fu-hi", "El Monte Fuji tiene la cima nevada.", "Muntele Fuji are vârful înzăpezit.", "landmark", { flagCode: "jp", group: "Japón", isAttraction: true }),
  w("wd-jp-a2", "el Templo Fushimi Inari", "Templul Fushimi Inari (Kyoto)", "tem-plo fu-shi-mi", "Tiene miles de puertas rojas en Kioto.", "Are mii de porți roșii în Kyoto.", "landmark", { flagCode: "jp", group: "Japón", isAttraction: true }),

  // === COREA DEL SUR ===
  w("wd-kr", "Corea del Sur", "Coreea de Sud", "co-re-a del sur", "Seúl es la capital de Corea del Sur.", "Seul este capitala Coreei de Sud.", "flag", {
    flagCode: "kr", group: "Corea del Sur", nationality: "coreano / coreana (los coreanos)", language: "el coreano",
  }),
  w("wd-kr-a1", "el Palacio Gyeongbokgung", "Palatul Gyeongbokgung", "pa-la-thio gyeong-bok-gung", "Es el palacio real más famoso de Seúl.", "Este cel mai celebru palat regal din Seul.", "landmark", { flagCode: "kr", group: "Corea del Sur", isAttraction: true }),

  // === TAILANDIA ===
  w("wd-th", "Tailandia", "Thailanda", "tai-lan-dia", "Tailandia tiene playas y templos dorados.", "Thailanda are plaje și temple aurii.", "flag", {
    flagCode: "th", group: "Tailandia", nationality: "tailandés / tailandesa", language: "el tailandés",
  }),
  w("wd-th-a1", "el Gran Palacio de Bangkok", "Marele Palat din Bangkok", "gran pa-la-thio de ban-gok", "El Gran Palacio brilla en Bangkok.", "Marele Palat strălucește în Bangkok.", "landmark", { flagCode: "th", group: "Tailandia", isAttraction: true }),

  // === AUSTRALIA ===
  w("wd-au", "Australia", "Australia", "aus-tra-lia", "Australia está en el hemisferio sur.", "Australia este în emisfera sudică.", "flag", {
    flagCode: "au", group: "Australia", nationality: "australiano / australiana", language: "el inglés",
  }),
  w("wd-au-a1", "la Ópera de Sídney", "Opera din Sydney", "o-pe-ra de sid-nei", "La Ópera de Sídney tiene forma de velas.", "Opera din Sydney are formă de vele.", "landmark", { flagCode: "au", group: "Australia", isAttraction: true }),
  w("wd-au-a2", "la Gran Barrera de Coral", "Marea Barieră de Corali", "gran ba-rre-ra de co-ral", "La Gran Barrera está llena de peces.", "Marea Barieră este plină de pești.", "landmark", { flagCode: "au", group: "Australia", isAttraction: true }),
];

export const WORLD_CATEGORY: VocabCategory = {
  id: "world",
  titleRo: "În jurul lumii",
  titleEs: "Alrededor del mundo",
  description: "34 de țări cu steag, naționalitate și limbă, plus atracțiile lor turistice celebre grupate direct lângă fiecare țară.",
  accent: "blue",
  bannerImage: worldBanner,
  grammarTip: "În spaniolă, numele limbilor și naționalitățile se scriu ÎNTOTDEAUNA cu literă mică (el español, francés, rumano), spre deosebire de engleză. Țările se scriu cu majusculă (Francia, Alemania, Brasil).",
  words: WORLD_WORDS,
};
