import LegalPage, { LegalLink, type LegalSection } from '../../components/LegalPage'
import { CLINIC } from '../../data/clinic'

// Latviškas PrivatumoPolitika.tsx vertimas – keisdami tekstą atnaujinkite abu failus.
const email = <LegalLink href={`mailto:${CLINIC.email}`}>{CLINIC.email}</LegalLink>
const phone = <LegalLink href={`tel:${CLINIC.phone}`}>{CLINIC.phone}</LegalLink>
const cookies = <LegalLink href="/lv/sikdatnu-politika/">Sīkdatņu politikā</LegalLink>

const sections: LegalSection[] = [
  {
    id: 'parzinis',
    title: 'Kas apstrādā jūsu datus',
    blocks: [
      <>Datu pārzinis ir {CLINIC.legalName}, juridiskās personas kods {CLINIC.legalCode}, adrese {CLINIC.address}, Lietuva (turpmāk – Klīnika).</>,
      <>Visos personas datu jautājumos rakstiet uz {email} vai zvaniet pa tālr. {phone}.</>,
    ],
  },
  {
    id: 'dati',
    title: 'Kādus datus apstrādājam un kāpēc',
    blocks: [
      { intro: <strong>Kad sazināties ar mums vai piesakāties vizītei</strong>, list: [
        'Dati: vārds, e-pasta adrese, tālruņa numurs, ziņas saturs, vēlamais vizītes laiks.',
        'Nolūks: atbildēt uz pieprasījumu, saskaņot vizīti un par to atgādināt.',
        'Juridiskais pamats: pasākumi pēc jūsu pieprasījuma pirms līguma noslēgšanas (VDAR 6. panta 1. punkta b) apakšpunkts). Ja norādāt informāciju par veselību – veselības aprūpes sniegšana (VDAR 9. panta 2. punkta h) apakšpunkts).',
      ] },
      { intro: <strong>Kad sniedzam zobārstniecības pakalpojumus</strong>, list: [
        'Dati: identitātes un kontaktinformācija, personas kods vai dzimšanas datums, veselības stāvoklis, slimības, alerģijas, lietotās zāles, diagnozes, ārstēšanas plāns un gaita, rentgena uzņēmumi, mutes un zobu fotogrāfijas, digitālie nospiedumi, piekrišanas, nepilngadīga vai cita pacienta pārstāvja dati.',
        'Nolūks: diagnosticēt, ārstēt, nodrošināt ārstēšanas nepārtrauktību un aizpildīt obligātos medicīniskos dokumentus.',
        'Juridiskais pamats: līguma izpilde un juridisks pienākums (VDAR 6. panta 1. punkta b) un c) apakšpunkts), veselības aprūpes sniegšana (VDAR 9. panta 2. punkta h) apakšpunkts).',
      ] },
      { intro: <strong>Kad norēķināties</strong>, list: [
        'Dati: vārds, uzvārds, sniegtie pakalpojumi, summas, maksājuma veids, rēķinu un kompensācijas dati.',
        'Nolūks: pieņemt maksājumu, kārtot grāmatvedību un, ja piemērojams, pakalpojumu kompensēšanu.',
        'Juridiskais pamats: līguma izpilde un juridisks pienākums (VDAR 6. panta 1. punkta b) un c) apakšpunkts).',
      ] },
      { intro: <strong>Kad iesniedzat sūdzību vai prasību</strong>, list: [
        'Dati: kontaktinformācija, sūdzības saturs un tās izskatīšanai nepieciešamie medicīniskie dokumenti.',
        'Nolūks: izskatīt sūdzību un vajadzības gadījumā aizstāvēt likumīgas prasības.',
        'Juridiskais pamats: juridisks pienākums un leģitīmas intereses (VDAR 6. panta 1. punkta c) un f) apakšpunkts), likumīgu prasību celšana vai aizstāvēšana (VDAR 9. panta 2. punkta f) apakšpunkts).',
      ] },
      { intro: <strong>Kad apmeklējat vietni</strong>, list: [
        'Dati: IP adrese, pārlūka un ierīces tehniskie dati, informācija par vietnes lietošanu.',
        'Nolūks: nodrošināt vietnes darbību un drošību, bet ar jūsu piekrišanu – analizēt apmeklējumu un mērīt reklāmas efektivitāti.',
        'Juridiskais pamats: leģitīmas intereses (VDAR 6. panta 1. punkta f) apakšpunkts), analītikai un reklāmai – jūsu piekrišana (VDAR 6. panta 1. punkta a) apakšpunkts).',
      ] },
      'Vietnes veidlapā nerakstiet detalizētu informāciju par savu veselību. To drošāk pārrunāt vizītes laikā vai pa tālruni.',
    ],
  },
  {
    id: 'reklama',
    title: 'Reklāmas mērīšana un sīkdatnes',
    blocks: [
      <>Vietnē izmantotās sīkdatnes un to derīguma termiņi ir aprakstīti {cookies}. Turpat varat mainīt savu izvēli.</>,
      'Ja piekrītat reklāmas sīkdatnēm un nosūtāt pieprasījuma veidlapu, tajā norādītais tālruņa numurs un e-pasta adrese var tikt šifrēti ar jaucējfunkciju un nodoti Google Ads, lai novērtētu, vai pieprasījums saņemts no reklāmas. Bez piekrišanas šie dati reklāmai netiek izmantoti.',
      'Mārketinga ziņojumus sūtām tikai ar atsevišķu piekrišanu. To varat jebkurā laikā atsaukt.',
    ],
  },
  {
    id: 'fotografijas',
    title: 'Ārstēšanas fotogrāfijas',
    blocks: [
      'Ārstēšanai nepieciešamās fotogrāfijas ir medicīnisko dokumentu daļa. Vietnē, sociālajos tīklos vai citos publiskos materiālos tās publicējam tikai ar atsevišķu pacienta rakstisku piekrišanu.',
      'Atteikums dot šādu piekrišanu neietekmē ārstēšanu. Doto piekrišanu varat jebkurā laikā atsaukt – tad fotogrāfijas izņemsim no saviem kanāliem.',
    ],
  },
  {
    id: 'avoti',
    title: 'No kurienes iegūstam datus',
    blocks: [
      'Lielāko daļu datu sniedzat jūs vai jūsu pārstāvis. Ja tas nepieciešams ārstēšanai vai pakalpojumu kompensēšanai, datus varam saņemt arī no citām veselības aprūpes iestādēm, Lietuvas e-veselības sistēmas (ESPBI IS) un Lietuvas Valsts slimokases.',
      'Ja nesniegsiet datus, kas nepieciešami pakalpojuma sniegšanai vai medicīnisko dokumentu aizpildīšanai, pakalpojumu varam nesniegt. Tas neattiecas uz neatliekamo medicīnisko palīdzību.',
    ],
  },
  {
    id: 'sanemeji',
    title: 'Kam nododam datus',
    blocks: [
      { intro: 'Datus nododam tikai tādā apjomā, kāds nepieciešams konkrētajam nolūkam:', list: [
        'citām veselības aprūpes iestādēm un speciālistiem, kas piedalās jūsu ārstēšanā;',
        'zobu tehniķu laboratorijām, kas izgatavo protēzes un citus izstrādājumus;',
        'Lietuvas e-veselības sistēmai, Valsts slimokasei un citām iestādēm, ja to prasa tiesību akti;',
        'IT, vietnes mitināšanas (Vercel), e-pasta sūtīšanas (Resend) un grāmatvedības pakalpojumu sniedzējiem;',
        'Google un Meta – analītikas un reklāmas nolūkos, ja esat devis piekrišanu;',
        'apdrošinātājiem, juristiem, tiesām un tiesībaizsardzības iestādēm, ja tam ir juridisks pamats.',
      ] },
      'Pakalpojumu sniedzējiem, kas apstrādā datus mūsu vārdā, jāievēro mūsu norādījumi, konfidencialitāte un datu drošības prasības.',
      'Vietnē ir saites uz citām vietnēm, piemēram, uz Inbank finansējuma lapu. Tur sniegtos datus apstrādā attiecīgo vietņu pārziņi saskaņā ar savu privātuma politiku.',
    ],
  },
  {
    id: 'arpus-eez',
    title: 'Datu nodošana ārpus EEZ',
    blocks: [
      'Daži IT pakalpojumu sniedzēji (Vercel, Resend, Google, Meta) var apstrādāt datus Amerikas Savienotajās Valstīs. Šādā gadījumā dati tiek nodoti, pamatojoties uz Eiropas Komisijas lēmumu par ES un ASV datu privātuma regulējumu vai līguma standartklauzulām. Vairāk informācijas par piemērotajiem aizsardzības pasākumiem varat saņemt, sazinoties ar mums.',
    ],
  },
  {
    id: 'glabasana',
    title: 'Cik ilgi glabājam datus',
    blocks: [
      { list: [
        'Medicīniskos dokumentus – 15 gadus pēc pēdējā apmeklējuma, ja tiesību akti nenosaka citu termiņu.',
        'Pieprasījumus, pēc kuriem ārstēšana nav uzsākta, – līdz 12 mēnešiem pēc pēdējās sarakstes.',
        'Grāmatvedības dokumentus – tiesību aktos noteikto laiku.',
        'Sūdzības un ar tām saistītos dokumentus – 3 gadus pēc atbildes sniegšanas.',
        'Uz piekrišanu balstītus datus – līdz piekrišanas atsaukšanai vai apstrādes nolūka sasniegšanai.',
        <>Sīkdatņu datus – {cookies} norādīto laiku.</>,
      ] },
      'Ilgāk datus glabājam tikai tad, ja tie nepieciešami uzsāktam strīdam vai izmeklēšanai vai to prasa tiesību akti. Pēc termiņa beigām dati tiek iznīcināti vai anonimizēti.',
    ],
  },
  {
    id: 'drosiba',
    title: 'Konfidencialitāte un drošība',
    blocks: [
      'Visa informācija par jūsu apmeklējumiem, veselības stāvokli, diagnozi un ārstēšanu ir konfidenciāla, arī pēc pacienta nāves. Citām personām to sniedzam tikai ar jūsu rakstisku piekrišanu vai likumā paredzētos gadījumos.',
      'Datiem var piekļūt tikai tie darbinieki, kuriem tie nepieciešami darbam. Izmantojam tehniskus un organizatoriskus pasākumus, kas aizsargā datus pret zudumu, nelikumīgu piekļuvi un izpaušanu.',
    ],
  },
  {
    id: 'tiesibas',
    title: 'Jūsu tiesības',
    blocks: [
      { intro: 'Jums ir tiesības:', list: [
        'zināt, kā tiek apstrādāti jūsu dati, un saņemt to kopiju;',
        'lūgt labot neprecīzus vai papildināt nepilnīgus datus;',
        'lūgt dzēst datus vai ierobežot to apstrādi, ja tam ir juridisks pamats;',
        'iebilst pret apstrādi, kas balstīta uz leģitīmām interesēm;',
        'saņemt savus sniegtos datus pārnesamā formātā;',
        'jebkurā laikā atsaukt piekrišanu. Tas neietekmē pirms atsaukšanas veiktās apstrādes likumību.',
      ] },
      'Medicīniskos dokumentus līdz to glabāšanas termiņa beigām parasti nevaram dzēst, jo to glabāšanu nosaka tiesību akti.',
      'Automatizētus lēmumus, kas jums radītu juridiskas sekas, nepieņemam.',
      <>Pieprasījumu varat iesniegt Klīnikā vai pa e-pastu {email}. Lai neizpaustu datus citai personai, lūgsim apliecināt identitāti. Atbildēsim ne vēlāk kā viena mēneša laikā. Ja pieprasījums ir sarežģīts, termiņu varam pagarināt vēl par diviem mēnešiem un par to jūs informēsim. Pieprasījumus izskatām bez maksas, izņemot acīmredzami nepamatotus vai pārmērīgus.</>,
    ],
  },
  {
    id: 'sudzibas',
    title: 'Kur vērsties pārkāpuma gadījumā',
    blocks: [
      <>Ja uzskatāt, ka jūsu datus apstrādājam nepareizi, vispirms rakstiet mums uz {email} – centīsimies jautājumu atrisināt. Varat arī iesniegt sūdzību Lietuvas Valsts datu aizsardzības inspekcijai (Valstybinė duomenų apsaugos inspekcija, L. Sapiegos g. 17, LT-10312 Vilnius, e-pasts <LegalLink href="mailto:ada@ada.lt">ada@ada.lt</LegalLink>, <LegalLink href="https://vdai.lrv.lt">vdai.lrv.lt</LegalLink>), savas dzīvesvietas valsts uzraudzības iestādei (Latvijā – Datu valsts inspekcijai) vai vērsties tiesā.</>,
    ],
  },
  {
    id: 'izmainas',
    title: 'Politikas izmaiņas',
    blocks: ['Mainoties datu apstrādei vai tiesību aktiem, šo politiku atjaunināsim. Aktuālā versija vienmēr ir publicēta šajā lapā, un tās datums norādīts augšpusē.'],
  },
]

export default function PrivatumaPolitikaLv() {
  return (
    <LegalPage
      lang="lv"
      title="Privātuma politika"
      description="Kā Bangų klīnika apstrādā pacientu un vietnes apmeklētāju personas datus: nolūki, glabāšanas termiņi, saņēmēji un jūsu tiesības."
      canonical="https://www.banguklinika.lt/lv/privatuma-politika/"
      updated="Atjaunināta 2026. gada 30. decembrī"
      intro="Šeit paskaidrojam, kādus personas datus apstrādājam, kad sazināties ar klīniku, ārstējaties pie mums vai apmeklējat vietni, kāpēc to darām un kādas ir jūsu tiesības. Datus apstrādājam saskaņā ar Vispārīgo datu aizsardzības regulu (ES) 2016/679 (VDAR) un Lietuvas tiesību aktiem."
      contentsLabel="Saturs"
      sections={sections}
    />
  )
}
