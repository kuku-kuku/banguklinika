import LegalPage, { LegalLink, type LegalSection } from '../components/LegalPage'
import { CLINIC } from '../data/clinic'

const email = <LegalLink href={`mailto:${CLINIC.email}`}>{CLINIC.email}</LegalLink>
const phone = <LegalLink href={`tel:${CLINIC.phone}`}>{CLINIC.phone}</LegalLink>
const cookies = <LegalLink href="/slapuku-politika/">Slapukų politikoje</LegalLink>

const sections: LegalSection[] = [
  {
    id: 'valdytojas',
    title: 'Kas tvarko jūsų duomenis',
    blocks: [
      <>Duomenų valdytojas yra {CLINIC.legalName}, juridinio asmens kodas {CLINIC.legalCode}, adresas {CLINIC.address} (toliau – Klinika).</>,
      <>Visais asmens duomenų klausimais kreipkitės el. paštu {email} arba tel. {phone}.</>,
    ],
  },
  {
    id: 'duomenys',
    title: 'Kokius duomenis tvarkome ir kodėl',
    blocks: [
      { intro: <strong>Kai kreipiatės ar registruojatės vizitui</strong>, list: [
        'Duomenys: vardas, el. pašto adresas, telefono numeris, žinutės turinys, pageidaujamas vizito laikas.',
        'Tikslas: atsakyti į užklausą, suderinti vizitą ir apie jį priminti.',
        'Teisinis pagrindas: veiksmai jūsų prašymu prieš sudarant sutartį (BDAR 6 str. 1 d. b p.). Jei nurodote informaciją apie sveikatą – sveikatos priežiūros paslaugų teikimas (BDAR 9 str. 2 d. h p.).',
      ] },
      { intro: <strong>Kai teikiame odontologijos paslaugas</strong>, list: [
        'Duomenys: tapatybės ir kontaktiniai duomenys, asmens kodas arba gimimo data, sveikatos būklė, ligos, alergijos, vartojami vaistai, diagnozės, gydymo planas ir eiga, rentgeno nuotraukos, burnos ir dantų nuotraukos, skaitmeniniai atspaudai, sutikimai, nepilnamečio ar kito paciento atstovo duomenys.',
        'Tikslas: diagnozuoti, gydyti, užtikrinti gydymo tęstinumą ir pildyti privalomus medicinos dokumentus.',
        'Teisinis pagrindas: sutarties vykdymas ir teisinė prievolė (BDAR 6 str. 1 d. b ir c p.), sveikatos priežiūros paslaugų teikimas (BDAR 9 str. 2 d. h p.).',
      ] },
      { intro: <strong>Kai atsiskaitote</strong>, list: [
        'Duomenys: vardas, pavardė, suteiktos paslaugos, sumos, mokėjimo būdas, sąskaitų ir kompensavimo duomenys.',
        'Tikslas: priimti mokėjimą, tvarkyti apskaitą ir, kai taikoma, paslaugų kompensavimą.',
        'Teisinis pagrindas: sutarties vykdymas ir teisinė prievolė (BDAR 6 str. 1 d. b ir c p.).',
      ] },
      { intro: <strong>Kai pateikiate skundą ar reikalavimą</strong>, list: [
        'Duomenys: kontaktiniai duomenys, skundo turinys ir jam išnagrinėti būtini medicinos dokumentai.',
        'Tikslas: išnagrinėti skundą ir prireikus apginti teisinius reikalavimus.',
        'Teisinis pagrindas: teisinė prievolė ir teisėtas interesas (BDAR 6 str. 1 d. c ir f p.), teisinių reikalavimų pareiškimas ar gynimas (BDAR 9 str. 2 d. f p.).',
      ] },
      { intro: <strong>Kai lankotės svetainėje</strong>, list: [
        'Duomenys: IP adresas, naršyklės ir įrenginio techniniai duomenys, naršymo svetainėje informacija.',
        'Tikslas: užtikrinti svetainės veikimą ir saugumą, o gavus sutikimą – analizuoti lankomumą ir matuoti reklamos veiksmingumą.',
        'Teisinis pagrindas: teisėtas interesas (BDAR 6 str. 1 d. f p.), analitikai ir reklamai – jūsų sutikimas (BDAR 6 str. 1 d. a p.).',
      ] },
      'Svetainės formoje nerašykite išsamios informacijos apie savo sveikatą. Ją saugiau aptarti vizito metu arba telefonu.',
    ],
  },
  {
    id: 'reklama',
    title: 'Reklamos matavimas ir slapukai',
    blocks: [
      <>Svetainėje naudojami slapukai ir jų galiojimo laikas aprašyti {cookies}. Ten pat galite pakeisti savo pasirinkimą.</>,
      'Jei sutinkate su reklaminiais slapukais ir išsiunčiate užklausos formą, jos telefono numeris ir el. pašto adresas gali būti maišos būdu užkoduoti ir perduoti „Google Ads“, kad įvertintume, ar užklausa gauta iš reklamos. Be sutikimo šie duomenys reklamai nenaudojami.',
      'Rinkodaros pranešimus siunčiame tik gavę atskirą sutikimą. Jį galite bet kada atšaukti.',
    ],
  },
  {
    id: 'nuotraukos',
    title: 'Gydymo nuotraukos',
    blocks: [
      'Nuotraukos, reikalingos gydymui, yra medicinos dokumentų dalis. Svetainėje, socialiniuose tinkluose ar kitoje viešoje medžiagoje jas skelbiame tik gavę atskirą rašytinį paciento sutikimą.',
      'Atsisakymas duoti tokį sutikimą neturi įtakos gydymui. Duotą sutikimą galite bet kada atšaukti – tuomet nuotraukas pašalinsime iš savo valdomų kanalų.',
    ],
  },
  {
    id: 'saltiniai',
    title: 'Iš kur gauname duomenis',
    blocks: [
      'Daugumą duomenų pateikiate jūs arba jūsų atstovas. Kai tai būtina gydymui ar paslaugoms kompensuoti, duomenis taip pat galime gauti iš kitų sveikatos priežiūros įstaigų, E. sveikatos sistemos (ESPBI IS) ir Valstybinės ligonių kasos.',
      'Jei nepateiksite duomenų, būtinų paslaugai suteikti ar medicinos dokumentams pildyti, paslaugos galime nesuteikti. Tai netaikoma būtinajai medicinos pagalbai.',
    ],
  },
  {
    id: 'gavejai',
    title: 'Kam perduodame duomenis',
    blocks: [
      { intro: 'Duomenis perduodame tik tiek, kiek būtina konkrečiam tikslui:', list: [
        'kitoms sveikatos priežiūros įstaigoms ir specialistams, dalyvaujantiems jūsų gydyme;',
        'dantų technikų laboratorijoms, gaminančioms protezus ir kitus gaminius;',
        'E. sveikatos sistemai, Valstybinei ligonių kasai ir kitoms institucijoms, kai to reikalauja teisės aktai;',
        'IT, svetainės prieglobos („Vercel“), el. laiškų siuntimo („Resend“) ir apskaitos paslaugų teikėjams;',
        '„Google“ ir „Meta“ – analitikos ir reklamos tikslais, jei davėte sutikimą;',
        'draudikams, teisininkams, teismams ir teisėsaugos institucijoms, kai yra teisinis pagrindas.',
      ] },
      'Mūsų vardu duomenis tvarkantys paslaugų teikėjai privalo laikytis mūsų nurodymų, konfidencialumo ir duomenų saugumo reikalavimų.',
      'Svetainėje yra nuorodų į kitas svetaines, pavyzdžiui, „Inbank“ finansavimo puslapį. Ten pateiktus duomenis tvarko tų svetainių valdytojai pagal savo privatumo politiką.',
    ],
  },
  {
    id: 'uz-ees',
    title: 'Duomenų perdavimas už EEE ribų',
    blocks: [
      'Kai kurie IT paslaugų teikėjai („Vercel“, „Resend“, „Google“, „Meta“) duomenis gali tvarkyti Jungtinėse Amerikos Valstijose. Tokiu atveju duomenys perduodami remiantis Europos Komisijos sprendimu dėl ES ir JAV duomenų privatumo sistemos arba standartinėmis sutarčių sąlygomis. Daugiau informacijos apie taikomas apsaugos priemones galite gauti kreipęsi į mus.',
    ],
  },
  {
    id: 'saugojimas',
    title: 'Kiek laiko saugome duomenis',
    blocks: [
      { list: [
        'Medicinos dokumentus – 15 metų nuo paskutinio apsilankymo, jei teisės aktai nenustato kito termino.',
        'Užklausas, po kurių gydymas nepradėtas, – iki 12 mėnesių nuo paskutinio susirašinėjimo.',
        'Buhalterinės apskaitos dokumentus – teisės aktų nustatytą laiką.',
        'Skundus ir su jais susijusius dokumentus – 3 metus nuo atsakymo pateikimo.',
        'Sutikimu pagrįstus duomenis – iki sutikimo atšaukimo arba kol pasiekiamas jų tvarkymo tikslas.',
        <>Slapukų duomenis – {cookies} nurodytą laiką.</>,
      ] },
      'Ilgiau duomenis saugome tik tada, kai jų reikia pradėtam ginčui ar tyrimui arba to reikalauja teisės aktai. Pasibaigus terminui duomenys sunaikinami arba nuasmeninami.',
    ],
  },
  {
    id: 'sauga',
    title: 'Konfidencialumas ir saugumas',
    blocks: [
      'Visa informacija apie jūsų apsilankymus, sveikatos būklę, diagnozę ir gydymą yra konfidenciali, taip pat ir po paciento mirties. Kitiems asmenims ji teikiama tik jūsų rašytiniu sutikimu arba įstatymų numatytais atvejais.',
      'Su duomenimis gali susipažinti tik tie darbuotojai, kuriems jų reikia darbui. Taikome technines ir organizacines priemones, saugančias duomenis nuo praradimo, neteisėtos prieigos ir atskleidimo.',
    ],
  },
  {
    id: 'teises',
    title: 'Jūsų teisės',
    blocks: [
      { intro: 'Jūs turite teisę:', list: [
        'žinoti, kaip tvarkomi jūsų duomenys, ir gauti jų kopiją;',
        'prašyti ištaisyti netikslius ar papildyti neišsamius duomenis;',
        'prašyti ištrinti duomenis arba apriboti jų tvarkymą, kai tam yra teisinis pagrindas;',
        'nesutikti su duomenų tvarkymu, grindžiamu teisėtu interesu;',
        'gauti savo pateiktus duomenis perkeliamu formatu;',
        'bet kada atšaukti sutikimą. Tai neturi įtakos iki atšaukimo atlikto tvarkymo teisėtumui.',
      ] },
      'Medicinos dokumentų iki jų saugojimo termino pabaigos paprastai ištrinti negalime, nes juos saugoti įpareigoja teisės aktai.',
      'Automatizuotų sprendimų, kurie jums sukeltų teisinių pasekmių, nepriimame.',
      <>Prašymą galite pateikti atvykę į Kliniką arba el. paštu {email}. Kad duomenų neatskleistume kitam asmeniui, paprašysime patvirtinti tapatybę. Atsakysime ne vėliau kaip per vieną mėnesį. Jei prašymas sudėtingas, terminą galime pratęsti dar dviem mėnesiams ir apie tai jus informuosime. Prašymus nagrinėjame nemokamai, išskyrus akivaizdžiai nepagrįstus ar neproporcingus.</>,
    ],
  },
  {
    id: 'skundai',
    title: 'Kur kreiptis dėl pažeidimo',
    blocks: [
      <>Jei manote, kad jūsų duomenis tvarkome netinkamai, pirmiausia parašykite mums {email} – pasistengsime klausimą išspręsti. Taip pat galite pateikti skundą Valstybinei duomenų apsaugos inspekcijai (L. Sapiegos g. 17, LT-10312 Vilnius, el. paštas <LegalLink href="mailto:ada@ada.lt">ada@ada.lt</LegalLink>, <LegalLink href="https://vdai.lrv.lt">vdai.lrv.lt</LegalLink>) arba kreiptis į teismą.</>,
    ],
  },
  {
    id: 'pakeitimai',
    title: 'Politikos pakeitimai',
    blocks: ['Pasikeitus duomenų tvarkymui ar teisės aktams, šią politiką atnaujinsime. Aktuali versija visada skelbiama šiame puslapyje, o jos data nurodyta viršuje.'],
  },
]

export default function PrivatumoPolitika() {
  return (
    <LegalPage
      title="Privatumo politika"
      description="Kaip Bangų klinika tvarko pacientų ir svetainės lankytojų asmens duomenis: tikslai, saugojimo terminai, gavėjai ir jūsų teisės."
      canonical="https://www.banguklinika.lt/privatumo-politika/"
      updated="Atnaujinta 2026 m. gruodžio 30 d."
      intro="Čia paaiškiname, kokius asmens duomenis tvarkome, kai kreipiatės į kliniką, gydotės pas mus arba lankotės svetainėje, kodėl tai darome ir kokias teises turite. Duomenis tvarkome pagal Bendrąjį duomenų apsaugos reglamentą (ES) 2016/679 (BDAR) ir Lietuvos teisės aktus."
      contentsLabel="Turinys"
      sections={sections}
    />
  )
}
