import LegalPage, { LegalLink, type LegalSection } from '../components/LegalPage'
import { CLINIC } from '../data/clinic'

const email = <LegalLink href={`mailto:${CLINIC.email}`}>{CLINIC.email}</LegalLink>
const phone = <LegalLink href={`tel:${CLINIC.phone}`}>{CLINIC.phone}</LegalLink>

const sections: LegalSection[] = [
  {
    id: 'bendra',
    title: 'Bendrosios nuostatos',
    blocks: [
      <>Šios taisyklės galioja visiems {CLINIC.legalName} (juridinio asmens kodas {CLINIC.legalCode}, adresas {CLINIC.address}; toliau – Klinika) pacientams, jų atstovams ir lydintiems asmenims.</>,
      'Taisyklės parengtos pagal Lietuvos Respublikos sveikatos priežiūros įstaigų įstatymo 46 straipsnį ir Lietuvos Respublikos pacientų teisių ir žalos sveikatai atlyginimo įstatymą (toliau – Pacientų teisių įstatymas).',
      'Pacientas su taisyklėmis susipažįsta pasirašytinai prieš pradedant teikti paslaugas. Jos skelbiamos Klinikoje ir šiame puslapyje.',
    ],
  },
  {
    id: 'darbo-laikas',
    title: 'Darbo laikas',
    blocks: [
      { intro: 'Klinika dirba:', list: CLINIC.hours.map((h) => `${h.day}: ${h.time.toLowerCase()}`) },
      'Klinika nedirba valstybinių švenčių dienomis. Apie kitus darbo laiko pakeitimus skelbiame svetainėje arba informuojame užsiregistravusius pacientus.',
    ],
  },
  {
    id: 'registracija',
    title: 'Registracija ir atvykimas',
    blocks: [
      <>Vizitui registruojama tel. {phone}, el. paštu {email}, per <LegalLink href="/kontaktai/#registracija">svetainės formą</LegalLink> arba atvykus į Kliniką. Svetainės forma išsiųsta užklausa tampa registracija tik tada, kai Klinika patvirtina vizito laiką.</>,
      'Pacientas gali pasirinkti gydytoją. Jei pasirinktas gydytojas artimiausiu metu negali priimti, siūlomas kitas laikas arba kitas tos pačios kvalifikacijos specialistas.',
      'Atvykęs pacientas pateikia asmens tapatybę patvirtinantį dokumentą, išskyrus būtinosios medicinos pagalbos atvejus. Per pirmą vizitą taip pat pildoma sveikatos būklės anketa, todėl prašome atvykti keliomis minutėmis anksčiau.',
      'Jei pacientas negali atvykti sutartu laiku, apie tai privalo pranešti ne vėliau kaip prieš 24 valandas iki vizito pradžios (Pacientų teisių įstatymo 12 straipsnio 3 dalis).',
      'Pavėlavus vizitas gali būti sutrumpintas arba perkeltas, jei likusio laiko nepakanka saugiai atlikti procedūrą. Jei dėl ankstesnio paciento gydymo ar skubaus atvejo vėluoja gydytojas, apie tai informuojame ir prireikus siūlome kitą laiką.',
    ],
  },
  {
    id: 'skubi-pagalba',
    title: 'Skubi pagalba',
    blocks: [
      <>Dėl stipraus skausmo, tinimo, kraujavimo ar dantų traumos skambinkite tel. {phone}. Tokius pacientus darbo metu stengiamės priimti kuo skubiau, todėl kitų pacientų vizitai gali šiek tiek vėluoti.</>,
      'Jei sunku kvėpuoti ar ryti, sparčiai didėja veido ar kaklo tinimas arba nesustoja stiprus kraujavimas, nedelsdami skambinkite bendruoju pagalbos numeriu 112.',
    ],
  },
  {
    id: 'sutikimas',
    title: 'Informavimas ir sutikimas gydytis',
    blocks: [
      'Prieš gydymą gydytojas suprantamai paaiškina diagnozę, galimus gydymo būdus ir jų alternatyvas, eigą, riziką, galimas komplikacijas, prognozę, atsisakymo gydytis pasekmes ir kainą.',
      'Paslaugos teikiamos tik gavus paciento sutikimą. Prieš chirurgines ir kitas invazines procedūras teisės aktų nustatytais atvejais pasirašomas rašytinis sutikimas.',
      'Pacientas gali atsisakyti siūlomo gydymo ar jį nutraukti. Teisės aktų numatytais atvejais atsisakymas patvirtinamas raštu.',
    ],
  },
  {
    id: 'nepilnameciai',
    title: 'Nepilnamečiai pacientai',
    blocks: [
      'Pacientai nuo 16 metų dėl gydymo sprendžia patys, išskyrus įstatymų numatytus atvejus.',
      'Pacientai iki 16 metų gydomi tik gavus vieno iš tėvų, globėjo ar rūpintojo sutikimą, išskyrus būtinosios medicinos pagalbos ir kitus įstatymų numatytus atvejus. Klinika gali paprašyti atstovavimą patvirtinančio dokumento.',
      'Jei vaiką lydi kitas asmuo, prieš vizitą susisiekite su Klinika dėl reikalingo atstovo sutikimo.',
    ],
  },
  {
    id: 'teises',
    title: 'Paciento teisės',
    blocks: [
      { intro: 'Pacientas turi teisę:', list: [
        'gauti kokybiškas paslaugas ir pagarbų, orumo nežeminantį elgesį;',
        'pasirinkti sveikatos priežiūros įstaigą ir specialistą, gauti kito tos pačios kvalifikacijos specialisto nuomonę;',
        'žinoti jį gydančio specialisto vardą, pavardę, pareigas ir kvalifikaciją;',
        'gauti informaciją apie savo sveikatą, paslaugas ir jų kainas arba raštu tokios informacijos apie sveikatą atsisakyti;',
        'susipažinti su savo medicinos dokumentais, gauti jų kopijas ir prašyti ištaisyti netikslumus;',
        'į privataus gyvenimo neliečiamumą ir informacijos apie sveikatą konfidencialumą;',
        'pateikti skundą ir reikalauti atlyginti sveikatai padarytą žalą.',
      ] },
    ],
  },
  {
    id: 'pareigos',
    title: 'Paciento pareigos',
    blocks: [
      { intro: 'Pacientas privalo:', list: [
        'susipažinti su šiomis taisyklėmis ir jų laikytis;',
        'kiek įmanoma išsamiau informuoti apie savo sveikatą, persirgtas ligas, operacijas, vartojamus vaistus, alergijas, nėštumą ir šių duomenų pasikeitimus;',
        'vykdyti gydytojo paskyrimus ir rekomendacijas, atvykti į kontrolinius vizitus arba informuoti, kad jų atsisako;',
        'pranešti apie nukrypimus nuo paskirto gydymo ir pablogėjusią savijautą;',
        'pagarbiai elgtis su darbuotojais ir kitais pacientais;',
        'tausoti Klinikos turtą ir laiku atsiskaityti už suteiktas paslaugas.',
      ] },
      'Klinikoje draudžiama rūkyti, būti neblaiviam ar apsvaigusiam, be leidimo įeiti į procedūrų patalpas ir be jose esančių asmenų sutikimo juos filmuoti ar fotografuoti.',
    ],
  },
  {
    id: 'atsisakymas',
    title: 'Atsisakymas teikti paslaugas',
    blocks: [
      'Paslaugą galima atsisakyti teikti arba nutraukti, jei pacientas kelia grėsmę darbuotojų ar kitų pacientų sveikatai ar gyvybei arba nederamu ir nepagarbiu elgesiu žemina specialisto garbę ir orumą ir taip trukdo teikti kokybiškas paslaugas.',
      'Pastaroji nuostata dėl nederamo elgesio netaikoma, kai tokį elgesį lemia paciento sveikatos būklė arba kai teikiama būtinoji medicinos pagalba.',
      'Sprendimą priima gydantis specialistas, prireikus pasitaręs su Klinikos vadovu. Pacientui paaiškinamos priežastys, o sprendimas ir jo motyvai įrašomi medicinos dokumentuose.',
      'Klinika taip pat gali atidėti planinę procedūrą, jei ją atlikti nesaugu dėl paciento sveikatos būklės arba trūksta gydymui būtinos informacijos.',
    ],
  },
  {
    id: 'kainos',
    title: 'Mokamos paslaugos ir atsiskaitymas',
    blocks: [
      <>Klinikos paslaugos yra mokamos, išskyrus 11 skyriuje nurodytus atvejus. Paslaugų sąrašas ir kainos skelbiami <LegalLink href="/kainos/">kainų puslapyje</LegalLink> ir Klinikoje. Kaip apskaičiuojamos kainos, galima sužinoti Klinikoje.</>,
      'Preliminari kaina pacientui pasakoma prieš gydymą. Ji gali keistis, jei gydymo metu paaiškėja nauja klinikinė situacija. Tokiu atveju tolesnis gydymas ir jo kaina pirmiausia suderinami su pacientu.',
      'Už suteiktas paslaugas atsiskaitoma vizito dieną, jei raštu nesusitarta kitaip. Ilgesnio gydymo mokėjimo etapai nurodomi gydymo plane.',
      'Nuolaidos ir akcijos taikomos pagal skelbiamas jų sąlygas ir tarpusavyje nesumuojamos, jei nenurodyta kitaip.',
    ],
  },
  {
    id: 'kompensavimas',
    title: 'Nemokamos ir kompensuojamos paslaugos',
    blocks: [
      <>Dantų protezavimo išlaidos gali būti kompensuojamos Privalomojo sveikatos draudimo fondo lėšomis, kai pacientas tam turi teisę pagal galiojančią tvarką. Išsamiau: <LegalLink href="/paslaugos/kompensacija-protezavimui/">kompensacija protezavimui</LegalLink>.</>,
      'Kompensuojamos tik teisės aktuose numatytos paslaugos ir sumos. Už pacientui parinktas brangesnes priemones ar papildomas paslaugas, kurių fondas nekompensuoja, moka pacientas. Apie priemoką informuojama iš anksto.',
      'Pirminė konsultacija nemokama pacientams, tęsiantiems gydymą Klinikoje, pagal registracijos metu patvirtintas sąlygas.',
    ],
  },
  {
    id: 'garantija',
    title: 'Garantija gaminiams',
    blocks: [
      'Gydymo rezultatas priklauso ir nuo organizmo savybių, burnos higienos bei rekomendacijų laikymosi, todėl pačiam gydymui terminuota garantija nesuteikiama.',
      'Nenuimamiems dantų protezams ir kitiems gaminiams, kuriems garantiją suteikia gamintojas, taikomas garantinis terminas ir sąlygos nurodomi pacientui raštu.',
      'Pastebėjus gaminio defektą ar pakitimą, reikia kuo greičiau kreiptis į Kliniką. Šios nuostatos neriboja įstatymuose numatytų paciento teisių, įskaitant teisę į žalos atlyginimą.',
    ],
  },
  {
    id: 'informacija',
    title: 'Informacija apie sveikatą ir dokumentų kopijos',
    blocks: [
      'Informacija apie sveikatą teikiama pačiam pacientui, patvirtinusiam tapatybę, o apie pacientą iki 16 metų – jo atstovui. Artimiesiems ir kitiems asmenims ji teikiama tik paciento rašytiniu sutikimu arba įstatymų numatytais atvejais.',
      'Telefonu ar el. paštu informacijos apie sveikatą neteikiame, jei negalime įsitikinti asmens tapatybe.',
      'Medicinos dokumentų kopijos, nuorašai ir rentgeno nuotraukos išduodami pagal paciento ar jo atstovo prašymą, patvirtinus tapatybę. Parengiame juos kuo greičiau, bet ne vėliau kaip per vieną mėnesį. Pirmoji kopija nemokama.',
      'Kitiems fiziniams ir juridiniams asmenims dokumentai teikiami tik paciento rašytiniu sutikimu arba pagal rašytinį prašymą, kuriame nurodytas įstatyme numatytas teisinis pagrindas, naudojimo tikslas ir reikalinga apimtis.',
      <>Kaip tvarkomi asmens duomenys, paaiškinta <LegalLink href="/privatumo-politika/">Privatumo politikoje</LegalLink>.</>,
    ],
  },
  {
    id: 'siuntimas',
    title: 'Lankymas ir siuntimas į kitas įstaigas',
    blocks: [
      'Klinika teikia tik ambulatorines paslaugas, todėl pacientai nėra guldomi ir lankymo ar išrašymo iš stacionaro tvarka netaikoma.',
      'Lydintis asmuo laukia laukiamajame. Procedūros metu kabinete jis gali būti pacientui pageidaujant ir gydytojui sutikus, jei tai netrukdo gydymui.',
      'Jei reikia tyrimų ar gydymo, kurių Klinika neteikia, gydytojas paaiškina priežastis, rekomenduoja kreiptis į kitą įstaigą ir pateikia gydymo tęstinumui reikalingą informaciją.',
    ],
  },
  {
    id: 'skundai',
    title: 'Skundai ir ginčai',
    blocks: [
      'Kilus nesutarimui, pirmiausia kviečiame kalbėtis su gydančiu specialistu arba Klinikos vadovu.',
      <>Skundą dėl pažeistų teisių pacientas ar jo atstovas gali pateikti Klinikai atvykęs, registruotu paštu, per kurjerį arba el. paštu {email}, jei galima nustatyti pareiškėjo tapatybę. Terminas – vieni metai nuo dienos, kai sužinota apie pažeidimą, bet ne daugiau kaip treji metai nuo pažeidimo.</>,
      'Skunde nurodoma, kokios teisės pažeistos, aplinkybės ir reikalavimai, pridedami turimi dokumentai. Atstovas prideda atstovavimą patvirtinantį dokumentą. Apie trūkumus pranešame per 3 darbo dienas, o jiems ištaisyti suteikiama 30 dienų.',
      'Skundą nemokamai išnagrinėjame ir raštu atsakome ne vėliau kaip per 20 darbo dienų nuo gavimo. Trūkumų šalinimo laikas į šį terminą neįskaičiuojamas.',
      { intro: 'Jei pacientas nesutinka su Klinikos sprendimu, skundas nepriimamas arba į jį laiku neatsakoma, galima kreiptis į teismą arba į:', list: [
        <>Valstybinę akreditavimo sveikatos priežiūros veiklai tarnybą – dėl paslaugų prieinamumo ir kokybės (<LegalLink href="https://vaspvt.lrv.lt">vaspvt.lrv.lt</LegalLink>);</>,
        <>Valstybinę ligonių kasą – dėl privalomojo sveikatos draudimo (<LegalLink href="https://ligoniukasa.lrv.lt">ligoniukasa.lrv.lt</LegalLink>);</>,
        <>Lietuvos bioetikos komitetą – dėl bioetikos reikalavimų (<LegalLink href="https://bioetika.lrv.lt">bioetika.lrv.lt</LegalLink>).</>,
      ] },
      <>Dėl sveikatai padarytos žalos atlyginimo per 3 metus nuo dienos, kai apie žalą sužinota ar turėjo būti sužinota, kreipiamasi į Pacientų sveikatai padarytos žalos nustatymo komisiją prie Sveikatos apsaugos ministerijos (<LegalLink href="https://sam.lrv.lt">sam.lrv.lt</LegalLink>).</>,
    ],
  },
  {
    id: 'daiktai',
    title: 'Asmeniniai ir vertingi daiktai',
    blocks: [
      'Klinika nepriima saugoti ir neregistruoja pacientų pinigų, brangiųjų metalų dirbinių, brangių protezų ir kitų vertingų daiktų. Prašome jų nepalikti be priežiūros.',
      'Rasti daiktai saugomi registratūroje ir grąžinami savininkui.',
    ],
  },
  {
    id: 'sauga',
    title: 'Darbų ir pacientų sauga',
    blocks: [
      'Klinika laikosi Lietuvos Respublikos darbuotojų saugos ir sveikatos įstatymo, higienos normų, infekcijų kontrolės, radiacinės ir priešgaisrinės saugos reikalavimų.',
      'Prieš rentgeno tyrimą būtina pasakyti apie esamą ar galimą nėštumą.',
      'Kilus gaisrui ar kitam pavojui, pacientai ir lankytojai vykdo darbuotojų nurodymus.',
    ],
  },
]

export default function Taisykles() {
  return (
    <LegalPage
      title="Klinikos vidaus tvarkos taisyklės"
      description="Bangų klinikos vidaus tvarkos taisyklės: registracija ir vizito atšaukimas, pacientų teisės ir pareigos, atsiskaitymas, garantija, dokumentai ir skundai."
      canonical="https://www.banguklinika.lt/taisykles/"
      updated="Redakcija: 2026 m. gruodžio 30 d."
      intro="Taisyklėse rasite, kaip registruotis ir atšaukti vizitą, kokias teises ir pareigas turite, kaip atsiskaitoma už paslaugas ir kaip sprendžiami nesutarimai."
      contentsLabel="Turinys"
      sections={sections}
      numbered
    />
  )
}
