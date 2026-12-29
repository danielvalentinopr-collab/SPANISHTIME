import { VocabCategory, VocabWord } from "../types";

const entries: [string,string,string,string,string,string,string][] = [
["d1","el","diente","dinte","dien-te","Hay que cuidar los dientes.","Trebuie să avem grijă de dinți."],
["d2","la","dentición","dentiție","den-ti-thion","La dentición temporal aparece en la infancia.","Dentiția temporară apare în copilărie."],
["d3","la","corona dental","coroană dentară","co-ro-na den-tal","La corona dental es la parte visible.","Coroana dentară este partea vizibilă."],
["d4","la","raíz","rădăcină","ra-ith","La raíz está dentro del hueso alveolar.","Rădăcina se află în osul alveolar."],
["d5","el","esmalte","smalț","es-mal-te","El esmalte protege la superficie dental.","Smalțul protejează suprafața dentară."],
["d6","la","dentina","dentină","den-ti-na","La dentina está debajo del esmalte.","Dentina se află sub smalț."],
["d7","la","pulpa dental","pulpă dentară","pul-pa den-tal","La pulpa dental contiene nervios y vasos.","Pulpa dentară conține nervi și vase."],
["d8","el","cemento radicular","cement radicular","the-men-to ra-di-cu-lar","El cemento cubre la raíz.","Cementul acoperă rădăcina."],
["d9","el","ligamento periodontal","ligament periodontal","li-ga-men-to pe-rio-don-tal","El ligamento une el diente al hueso.","Ligamentul unește dintele de os."],
["d10","el","hueso alveolar","os alveolar","ue-so al-be-o-lar","El hueso alveolar sostiene los dientes.","Osul alveolar susține dinții."],
["d11","la","encía","gingie","en-thia","La encía rodea el cuello del diente.","Gingia înconjoară coletul dintelui."],
["d12","el","periodonto","parodonțiu","pe-rio-don-to","El periodonto sostiene el diente.","Parodonțiul susține dintele."],
["d13","la","oclusión","ocluzie","o-clu-sion","La oclusión se evalúa al cerrar la boca.","Ocluzia se evaluează la închiderea gurii."],
["d14","la","mordida","mușcătură / raport de ocluzie","mor-di-da","La mordida debe evaluarse clínicamente.","Mușcătura trebuie evaluată clinic."],
["d15","el","incisivo","incisiv","in-thi-si-bo","El incisivo corta los alimentos.","Incisivul taie alimentele."],
["d16","el","canino","canin","ca-ni-no","El canino tiene una cúspide marcada.","Caninul are o cuspida pronunțată."],
["d17","el","premolar","premolar","pre-mo-lar","El premolar está entre el canino y el molar.","Premolarul se află între canin și molar."],
["d18","el","molar","molar","mo-lar","El molar participa en la trituración.","Molarul participă la triturare."],
["d19","la","muela del juicio","măsea de minte","mue-la del hui-thio","La muela del juicio puede quedar incluida.","Măseaua de minte poate rămâne inclusă."],
["d20","la","caries","carie","ca-ries","La caries puede afectar a la dentina.","Caria poate afecta dentina."],
["d21","la","gingivitis","gingivită","hin-gi-bi-tis","La gingivitis provoca inflamación gingival.","Gingivita provoacă inflamația gingiei."],
["d22","la","periodontitis","parodontită","pe-rio-don-ti-tis","La periodontitis afecta los tejidos de soporte.","Parodontita afectează țesuturile de susținere."],
["d23","la","pulpitis","pulpită","pul-pi-tis","La pulpitis puede causar dolor dental.","Pulpita poate provoca durere dentară."],
["d24","el","absceso dental","abces dentar","ab-the-so den-tal","El absceso dental requiere valoración profesional.","Abcesul dentar necesită evaluare profesională."],
["d25","la","maloclusión","malocluzie","ma-lo-clu-sion","La maloclusión puede alterar la mordida.","Malocluzia poate modifica mușcătura."],
["d26","la","sensibilidad dental","sensibilitate dentară","sen-si-bi-li-dad den-tal","La sensibilidad dental aparece con estímulos fríos.","Sensibilitatea dentară apare la stimuli reci."],
["d27","el","bruxismo","bruxism","bruc-sis-mo","El bruxismo puede desgastar los dientes.","Bruxismul poate uza dinții."],
["d28","la","radiografía dental","radiografie dentară","ra-dio-gra-fi-a den-tal","La radiografía dental ayuda al diagnóstico.","Radiografia dentară ajută la diagnostic."],
["d29","la","ortopantomografía","ortopantomografie","or-to-pan-to-mo-gra-fi-a","La ortopantomografía muestra ambas arcadas.","Ortopantomografia arată ambele arcade."],
["d30","la","tomografía computarizada","tomografie computerizată","to-mo-gra-fi-a com-pu-ta-ri-tha-da","La tomografía permite estudiar estructuras en 3D.","Tomografia permite studierea structurilor 3D."],
["d31","la","obturación","obturație","ob-tu-ra-thion","La obturación restaura la cavidad.","Obturația restaurează cavitatea."],
["d32","el","empaste","plombă","em-pas-te","Tengo que cambiar un empaste antiguo.","Trebuie să schimb o plombă veche."],
["d33","la","endodoncia","tratament endodontic","en-do-don-thia","La endodoncia trata el interior del diente.","Endodonția tratează interiorul dintelui."],
["d34","el","conducto radicular","canal radicular","con-duc-to ra-di-cu-lar","El conducto radicular se limpia durante el tratamiento.","Canalul radicular este curățat în timpul tratamentului."],
["d35","la","limpieza dental","curățare dentară","lim-pie-tha den-tal","La limpieza dental elimina el sarro.","Curățarea dentară îndepărtează tartrul."],
["d36","el","raspado y alisado radicular","detartraj subgingival și planare radiculară","ras-pa-do i a-li-sa-do ra-di-cu-lar","Se utiliza en el tratamiento periodontal.","Se utilizează în tratamentul parodontal."],
["d37","la","corona","coroană protetică","co-ro-na","La corona protege el diente restaurado.","Coroana protejează dintele restaurat."],
["d38","el","puente dental","punte dentară","puen-te den-tal","El puente reemplaza uno o varios dientes.","Puntea înlocuiește unul sau mai mulți dinți."],
["d39","la","prótesis removible","proteză mobilizabilă","pro-te-sis re-mo-bi-ble","La prótesis removible se puede retirar.","Proteza mobilizabilă poate fi îndepărtată."],
["d40","el","implante dental","implant dentar","im-plan-te den-tal","El implante sustituye la raíz de un diente.","Implantul înlocuiește rădăcina unui dinte."],
["d41","la","ortodoncia","ortodonție","or-to-don-thia","La ortodoncia corrige la posición dental.","Ortodonția corectează poziția dentară."],
["d42","el","bracket","bracket ortodontic","bra-quet","El bracket se adhiere a la superficie dental.","Bracketul se lipește de suprafața dintelui."],
["d43","el","alineador transparente","aligner transparent","a-li-ne-a-dor trans-pa-ren-te","El alineador transparente se cambia periódicamente.","Alignerul transparent se schimbă periodic."],
["d44","la","impresión dental","amprentă dentară","im-pre-sion den-tal","La impresión dental reproduce las arcadas.","Amprenta dentară reproduce arcadele."],
["d45","el","escáner intraoral","scanner intraoral","es-ca-ner in-tra-o-ral","El escáner intraoral registra la dentición.","Scannerul intraoral înregistrează dentiția."],
["d46","el","articulador","articulator","ar-ti-cu-la-dor","El articulador simula los movimientos mandibulares.","Articulatorul simulează mișcările mandibulare."],
["d47","la","resina compuesta","rășină compozită","re-si-na com-pues-ta","La resina compuesta se usa en restauraciones.","Rășina compozită se folosește în restaurări."],
["d48","el","ionómero de vidrio","ionomer de sticlă","io-no-me-ro de bi-drio","El ionómero de vidrio es un material restaurador.","Ionomerul de sticlă este un material restaurator."],
["d49","la","cerámica dental","ceramică dentară","the-ra-mi-ca den-tal","La cerámica dental se utiliza en prótesis.","Ceramica dentară se utilizează în protetică."],
["d50","el","zirconio","zirconiu","thir-co-nio","El zirconio se utiliza en coronas dentales.","Zirconiul se utilizează la coroanele dentare."],
["d51","la","anestesia local","anestezie locală","a-nes-te-sia lo-cal","La anestesia local reduce la sensibilidad.","Anestezia locală reduce sensibilitatea."],
["d52","el","fórceps dental","clește de extracție","for-theps den-tal","El fórceps dental se usa en cirugía oral.","Cleștele dentar se folosește în chirurgia orală."],
["d53","la","extracción dental","extracție dentară","ex-trac-thion den-tal","La extracción dental se indica tras una evaluación.","Extracția dentară este indicată după evaluare."],
["d54","el","dique de goma","digă dentară","di-ke de go-ma","El dique de goma aísla el campo operatorio.","Diga dentară izolează câmpul operator."],
["d55","la","lámpara de fotopolimerización","lampă de fotopolimerizare","lam-pa-ra de fo-to-po-li-me-ri-tha-thion","La lámpara polimeriza la resina.","Lampa polimerizează rășina."],
["d56","el","espejo dental","oglindă dentară","es-pe-ho den-tal","El espejo dental permite explorar la boca.","Oglinda dentară permite examinarea cavității orale."],
["d57","la","sonda periodontal","sondă parodontală","son-da pe-rio-don-tal","La sonda periodontal mide la profundidad de bolsa.","Sonda parodontală măsoară adâncimea pungii."],
["d58","la","turbina dental","turbină dentară","tur-bi-na den-tal","La turbina dental se utiliza en odontología restauradora.","Turbina dentară se utilizează în odontologia restauratoare."],
["d59","el","contraángulo","piesă contraunghi","con-tra-an-gu-lo","El contraángulo se conecta al micromotor.","Piesa contraunghi se conectează la micromotor."],
["d60","la","historia clínica","fișă medicală","is-to-ria cli-ni-ca","La historia clínica recoge los antecedentes del paciente.","Fișa clinică include antecedentele pacientului."],
["d61","el","odontólogo","medic dentist","o-don-to-lo-go","El odontólogo realiza la exploración bucodental.","Medicul dentist realizează examinarea orală."],
["d62","la","consulta dental","consultație stomatologică","con-sul-ta den-tal","La consulta dental empieza con una anamnesis.","Consultația stomatologică începe cu anamneza."],
["d63","la","anamnesis","anamneză","an-am-ne-sis","La anamnesis incluye preguntas sobre la salud.","Anamneza include întrebări despre starea de sănătate."],
["d64","el","diagnóstico","diagnostic","diag-nos-ti-co","El diagnóstico se basa en la exploración.","Diagnosticul se bazează pe examinare."],
["d65","el","pronóstico","prognostic","pro-nos-ti-co","El pronóstico depende de varios factores.","Prognosticul depinde de mai mulți factori."],
["d66","el","tratamiento","tratament","tra-ta-mien-to","El tratamiento se explica al paciente.","Tratamentul este explicat pacientului."],
["d67","la","cavidad oral","cavitate orală","ca-bi-dad o-ral","La cavidad oral incluye dientes y tejidos blandos.","Cavitatea orală include dinții și țesuturile moi."],
["d68","la","articulación temporomandibular","articulație temporomandibulară","ar-ti-cu-la-thion tem-po-ro-man-di-bu-lar","La articulación temporomandibular permite mover la mandíbula.","Articulația temporomandibulară permite mișcarea mandibulei."],
["d69","la","mandíbula","mandibulă","man-di-bu-la","La mandíbula es el hueso móvil de la cara.","Mandibula este osul mobil al feței."],
["d70","el","maxilar","maxilar","mak-si-lar","El maxilar forma parte del esqueleto facial.","Maxilarul face parte din scheletul feței."],
["d71","la","cúspide","cuspida","cus-pi-de","La cúspide forma parte de la superficie oclusal.","Cuspida face parte din suprafața ocluzală."],
["d72","el","surco","șanț dentar","sur-co","El surco oclusal separa las cúspides.","Șanțul ocluzal separă cuspidele."],
["d73","la","placa bacteriana","placă bacteriană","pla-ca bac-te-ria-na","La placa bacteriana se forma sobre los dientes.","Placa bacteriană se formează pe dinți."],
["d74","el","sarro","tartru dentar","sa-rro","El sarro es placa bacteriana mineralizada.","Tartrul este placă bacteriană mineralizată."],
["d75","la","recesión gingival","recesiune gingivală","re-the-sion hin-gi-bal","La recesión gingival expone parte de la raíz.","Recesiunea gingivală expune o parte a rădăcinii."]
];

const words: VocabWord[] = entries.map(([id, article, es, ro, pronunciation, exampleEs, exampleRo]) => ({
  id: "dent-" + id, article, es, ro, pronunciation, exampleEs, exampleRo,
  iconKey: es.includes("bracket") || es.includes("ortodoncia") || es.includes("alineador") ? "braces"
    : es.includes("implante") ? "implant"
    : es.includes("radiografía") || es.includes("tomografía") || es.includes("ortopantomografía") ? "xray"
    : es.includes("pulpa") || es.includes("endodoncia") || es.includes("conducto") ? "nerve"
    : es.includes("instrument") || es.includes("fórceps") || es.includes("turbina") || es.includes("contraángulo") || es.includes("sonda") || es.includes("espejo") ? "instrument"
    : es.includes("resina") || es.includes("ionómero") || es.includes("cerámica") || es.includes("zirconio") ? "material"
    : es.includes("oclusión") || es.includes("mordida") || es.includes("maloclusión") || es.includes("bruxismo") ? "bite"
    : es.includes("mandíbula") || es.includes("maxilar") ? "jaw"
    : es.includes("periodonto") || es.includes("hueso") || es.includes("ligamento") ? "bone"
    : es.includes("diagnóstico") || es.includes("pronóstico") || es.includes("historia") || es.includes("anamnesis") ? "clipboard"
    : es.includes("consulta") || es.includes("tratamiento") || es.includes("odontólogo") ? "clinic"
    : es.includes("raíz") ? "root"
    : es.includes("cavidad") ? "mouth" : "tooth",
}));

export const DENTISTRY_CATEGORY: VocabCategory = {
  id: "dentistry",
  titleRo: "Medicină Dentară",
  titleEs: "Odontología",
  description: "75 de termeni de specialitate pentru anatomie dentară, diagnostic, patologii, tratamente, instrumentar, materiale și protetică.",
  accent: "teal",
  grammarTip: "În Spania, «odontólogo/a» este medicul dentist, iar «dentista» este forma uzuală. «La muela» înseamnă măsea, iar «pieza dental» este un termen clinic pentru dinte.",
  words,
};
