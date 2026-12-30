import LegalPage, { LegalLink, type LegalSection } from '../../components/LegalPage'
import { CLINIC } from '../../data/clinic'

// Latviškas Taisykles.tsx vertimas – keisdami tekstą atnaujinkite abu failus.
const email = <LegalLink href={`mailto:${CLINIC.email}`}>{CLINIC.email}</LegalLink>
const phone = <LegalLink href={`tel:${CLINIC.phone}`}>{CLINIC.phone}</LegalLink>

const sections: LegalSection[] = [
  {
    id: 'visparigi',
    title: 'Vispārīgie noteikumi',
    blocks: [
      <>Šie noteikumi attiecas uz visiem {CLINIC.legalName} (juridiskās personas kods {CLINIC.legalCode}, adrese {CLINIC.address}, Lietuva; turpmāk – Klīnika) pacientiem, viņu pārstāvjiem un pavadošajām personām.</>,
      'Noteikumi izstrādāti saskaņā ar Lietuvas Republikas Veselības aprūpes iestāžu likuma 46. pantu un Lietuvas Republikas Pacientu tiesību un veselībai nodarītā kaitējuma atlīdzināšanas likumu (turpmāk – Pacientu tiesību likums).',
      'Pacients ar noteikumiem iepazīstas un to apliecina ar parakstu pirms pakalpojumu sniegšanas. Tie ir pieejami Klīnikā un šajā lapā.',
      'Šis ir noteikumu tulkojums. Ja tas atšķiras no teksta lietuviešu valodā, noteicošais ir teksts lietuviešu valodā.',
    ],
  },
  {
    id: 'darba-laiks',
    title: 'Darba laiks',
    blocks: [
      { intro: 'Klīnika strādā:', list: CLINIC.hours.map((h) => `${h.day}: ${h.time === 'Nedirbame' ? 'slēgts' : h.time}`) },
      'Lietuvas valsts svētku dienās Klīnika nestrādā. Par citām darba laika izmaiņām paziņojam vietnē vai informējam pierakstītos pacientus.',
    ],
  },
  {
    id: 'registracija',
    title: 'Pieraksts un ierašanās',
    blocks: [
      <>Vizītei var pierakstīties pa tālr. {phone}, e-pastu {email}, <LegalLink href="/lv/kontakti/#registracija">vietnes veidlapā</LegalLink> vai Klīnikā. Vietnē nosūtīts pieprasījums kļūst par pierakstu tikai tad, kad Klīnika apstiprina vizītes laiku.</>,
      'Pacients var izvēlēties ārstu. Ja izvēlētais ārsts tuvākajā laikā nevar pieņemt, piedāvājam citu laiku vai citu tādas pašas kvalifikācijas speciālistu.',
      'Ierodoties pacients uzrāda personu apliecinošu dokumentu, izņemot neatliekamās medicīniskās palīdzības gadījumus. Pirmajā vizītē jāaizpilda arī veselības anketa, tāpēc lūdzam ierasties dažas minūtes agrāk.',
      'Ja pacients nevar ierasties norunātajā laikā, viņam par to jāpaziņo ne vēlāk kā 24 stundas pirms vizītes sākuma (Pacientu tiesību likuma 12. panta 3. daļa).',
      'Kavēšanās gadījumā vizīte var tikt saīsināta vai pārcelta, ja atlikušā laika nepietiek drošai procedūras veikšanai. Ja iepriekšējā pacienta ārstēšanas vai steidzama gadījuma dēļ kavējas ārsts, par to informējam un vajadzības gadījumā piedāvājam citu laiku.',
    ],
  },
  {
    id: 'neatliekama-palidziba',
    title: 'Steidzama palīdzība',
    blocks: [
      <>Stipru sāpju, pietūkuma, asiņošanas vai zobu traumas gadījumā zvaniet pa tālr. {phone}. Šādus pacientus darba laikā cenšamies pieņemt pēc iespējas ātrāk, tāpēc citu pacientu vizītes var nedaudz aizkavēties.</>,
      'Ja ir grūti elpot vai rīt, strauji palielinās sejas vai kakla pietūkums vai neapstājas stipra asiņošana, nekavējoties zvaniet uz vienoto palīdzības numuru 112.',
    ],
  },
  {
    id: 'piekrisana',
    title: 'Informēšana un piekrišana ārstēšanai',
    blocks: [
      'Pirms ārstēšanas ārsts saprotami izskaidro diagnozi, iespējamās ārstēšanas metodes un alternatīvas, gaitu, riskus, iespējamās komplikācijas, prognozi, atteikšanās sekas un cenu.',
      'Pakalpojumi tiek sniegti tikai ar pacienta piekrišanu. Pirms ķirurģiskām un citām invazīvām procedūrām tiesību aktos noteiktajos gadījumos tiek parakstīta rakstiska piekrišana.',
      'Pacients var atteikties no piedāvātās ārstēšanas vai to pārtraukt. Tiesību aktos paredzētajos gadījumos atteikums jāapstiprina rakstiski.',
    ],
  },
  {
    id: 'nepilngadigie',
    title: 'Nepilngadīgi pacienti',
    blocks: [
      'Pacienti no 16 gadu vecuma lēmumus par ārstēšanu pieņem paši, izņemot likumā paredzētos gadījumus.',
      'Pacientus līdz 16 gadu vecumam ārstējam tikai ar viena no vecākiem, aizbildņa vai aizgādņa piekrišanu, izņemot neatliekamās medicīniskās palīdzības un citus likumā paredzētos gadījumus. Klīnika var lūgt pārstāvību apliecinošu dokumentu.',
      'Ja bērnu pavada cita persona, pirms vizītes sazinieties ar Klīniku par nepieciešamo pārstāvja piekrišanu.',
    ],
  },
  {
    id: 'tiesibas',
    title: 'Pacienta tiesības',
    blocks: [
      { intro: 'Pacientam ir tiesības:', list: [
        'saņemt kvalitatīvus pakalpojumus un cieņpilnu attieksmi;',
        'izvēlēties veselības aprūpes iestādi un speciālistu, saņemt cita tādas pašas kvalifikācijas speciālista viedokli;',
        'zināt ārstējošā speciālista vārdu, uzvārdu, amatu un kvalifikāciju;',
        'saņemt informāciju par savu veselību, pakalpojumiem un to cenām vai rakstiski atteikties no informācijas par veselību;',
        'iepazīties ar saviem medicīniskajiem dokumentiem, saņemt to kopijas un lūgt labot neprecizitātes;',
        'uz privātās dzīves neaizskaramību un veselības informācijas konfidencialitāti;',
        'iesniegt sūdzību un prasīt atlīdzināt veselībai nodarīto kaitējumu.',
      ] },
    ],
  },
  {
    id: 'pienakumi',
    title: 'Pacienta pienākumi',
    blocks: [
      { intro: 'Pacientam ir pienākums:', list: [
        'iepazīties ar šiem noteikumiem un tos ievērot;',
        'pēc iespējas pilnīgāk informēt par savu veselību, pārslimotajām slimībām, operācijām, lietotajām zālēm, alerģijām, grūtniecību un izmaiņām šajos datos;',
        'pildīt ārsta norādījumus un ieteikumus, ierasties uz kontroles vizītēm vai informēt, ka no tām atsakās;',
        'ziņot par atkāpēm no nozīmētās ārstēšanas un pašsajūtas pasliktināšanos;',
        'cieņpilni izturēties pret darbiniekiem un citiem pacientiem;',
        'saudzēt Klīnikas īpašumu un laikus norēķināties par sniegtajiem pakalpojumiem.',
      ] },
      'Klīnikā aizliegts smēķēt, atrasties alkohola vai citu apreibinošu vielu reibumā, bez atļaujas ieiet procedūru telpās un bez tur esošo personu piekrišanas viņas filmēt vai fotografēt.',
    ],
  },
  {
    id: 'atteiksanas',
    title: 'Atteikums sniegt pakalpojumus',
    blocks: [
      'Pakalpojumu var atteikties sniegt vai pārtraukt, ja pacients apdraud darbinieku vai citu pacientu veselību vai dzīvību vai ar nepieklājīgu un necienīgu uzvedību aizskar speciālista godu un cieņu un tādējādi traucē sniegt kvalitatīvus pakalpojumus.',
      'Noteikums par nepieklājīgu uzvedību netiek piemērots, ja šādu uzvedību izraisa pacienta veselības stāvoklis vai tiek sniegta neatliekamā medicīniskā palīdzība.',
      'Lēmumu pieņem ārstējošais speciālists, vajadzības gadījumā konsultējoties ar Klīnikas vadītāju. Pacientam izskaidro iemeslus, bet lēmumu un tā pamatojumu ieraksta medicīniskajos dokumentos.',
      'Klīnika var arī atlikt plānveida procedūru, ja to veikt nav droši pacienta veselības stāvokļa dēļ vai trūkst ārstēšanai nepieciešamās informācijas.',
    ],
  },
  {
    id: 'cenas',
    title: 'Maksas pakalpojumi un norēķini',
    blocks: [
      <>Klīnikas pakalpojumi ir maksas, izņemot 11. nodaļā norādītos gadījumus. Pakalpojumu saraksts un cenas ir publicētas <LegalLink href="/lv/cenas/">cenu lapā</LegalLink> un Klīnikā. Kā tiek aprēķinātas cenas, var uzzināt Klīnikā.</>,
      'Provizorisko cenu pacientam paziņojam pirms ārstēšanas. Tā var mainīties, ja ārstēšanas laikā atklājas jauna klīniskā situācija. Tad turpmāko ārstēšanu un tās cenu vispirms saskaņojam ar pacientu.',
      'Par sniegtajiem pakalpojumiem jānorēķinās vizītes dienā, ja rakstiski nav panākta cita vienošanās. Ilgākas ārstēšanas maksājumu posmus norāda ārstēšanas plānā.',
      'Atlaides un akcijas tiek piemērotas saskaņā ar to publicētajiem nosacījumiem un netiek summētas, ja nav norādīts citādi.',
    ],
  },
  {
    id: 'kompensacija',
    title: 'Bezmaksas un kompensējamie pakalpojumi',
    blocks: [
      <>Zobu protezēšanas izdevumus var kompensēt no Lietuvas Obligātās veselības apdrošināšanas fonda līdzekļiem, ja pacientam saskaņā ar spēkā esošo kārtību ir tādas tiesības. Vairāk: <LegalLink href="/lv/pakalpojumi/protezesanas-kompensacija/">protezēšanas kompensācija</LegalLink>.</>,
      'Tiek kompensēti tikai tiesību aktos paredzētie pakalpojumi un summas. Par dārgākiem materiāliem vai papildu pakalpojumiem, ko fonds nekompensē, maksā pacients. Par piemaksu informējam iepriekš.',
      'Pirmā konsultācija ir bez maksas pacientiem, kuri turpina ārstēšanu Klīnikā, saskaņā ar pieraksta laikā apstiprinātajiem nosacījumiem.',
    ],
  },
  {
    id: 'garantija',
    title: 'Garantija izstrādājumiem',
    blocks: [
      'Ārstēšanas rezultāts ir atkarīgs arī no organisma īpatnībām, mutes higiēnas un ieteikumu ievērošanas, tāpēc pašai ārstēšanai terminēta garantija netiek sniegta.',
      'Neizņemamām zobu protēzēm un citiem izstrādājumiem, kuriem garantiju sniedz ražotājs, piemērojamo garantijas termiņu un nosacījumus pacientam norādām rakstiski.',
      'Pamanot izstrādājuma defektu vai izmaiņas, pēc iespējas ātrāk jāvēršas Klīnikā. Šie noteikumi neierobežo likumā paredzētās pacienta tiesības, tostarp tiesības uz kaitējuma atlīdzību.',
    ],
  },
  {
    id: 'informacija',
    title: 'Informācija par veselību un dokumentu kopijas',
    blocks: [
      'Informāciju par veselību sniedzam pašam pacientam, kurš apliecinājis identitāti, bet par pacientu līdz 16 gadu vecumam – viņa pārstāvim. Tuviniekiem un citām personām to sniedzam tikai ar pacienta rakstisku piekrišanu vai likumā paredzētos gadījumos.',
      'Pa tālruni vai e-pastu informāciju par veselību nesniedzam, ja nevaram pārliecināties par personas identitāti.',
      'Medicīnisko dokumentu kopijas, norakstus un rentgena uzņēmumus izsniedzam pēc pacienta vai viņa pārstāvja pieprasījuma, apliecinot identitāti. Sagatavojam tos pēc iespējas ātrāk, bet ne vēlāk kā viena mēneša laikā. Pirmā kopija ir bez maksas.',
      'Citām fiziskām un juridiskām personām dokumentus sniedzam tikai ar pacienta rakstisku piekrišanu vai pēc rakstiska pieprasījuma, kurā norādīts likumā paredzēts juridiskais pamats, izmantošanas nolūks un nepieciešamais apjoms.',
      <>Kā tiek apstrādāti personas dati, paskaidrots <LegalLink href="/lv/privatuma-politika/">Privātuma politikā</LegalLink>.</>,
    ],
  },
  {
    id: 'nosutisana',
    title: 'Apmeklēšana un nosūtīšana uz citām iestādēm',
    blocks: [
      'Klīnika sniedz tikai ambulatorus pakalpojumus, tāpēc pacienti netiek stacionēti un apmeklēšanas vai izrakstīšanas kārtība netiek piemērota.',
      'Pavadošā persona gaida uzgaidāmajā telpā. Procedūras laikā tā var atrasties kabinetā, ja to vēlas pacients un piekrīt ārsts un tas netraucē ārstēšanai.',
      'Ja nepieciešami izmeklējumi vai ārstēšana, ko Klīnika nesniedz, ārsts izskaidro iemeslus, iesaka vērsties citā iestādē un sniedz ārstēšanas turpināšanai nepieciešamo informāciju.',
    ],
  },
  {
    id: 'sudzibas',
    title: 'Sūdzības un strīdi',
    blocks: [
      'Domstarpību gadījumā vispirms aicinām runāt ar ārstējošo speciālistu vai Klīnikas vadītāju.',
      <>Sūdzību par pārkāptām tiesībām pacients vai viņa pārstāvis var iesniegt Klīnikā personīgi, ierakstītā vēstulē, ar kurjeru vai pa e-pastu {email}, ja iespējams noteikt iesniedzēja identitāti. Termiņš – viens gads no dienas, kad kļuva zināms par pārkāpumu, bet ne vairāk kā trīs gadi no pārkāpuma.</>,
      'Sūdzībā norāda, kādas tiesības pārkāptas, apstākļus un prasības, kā arī pievieno pieejamos dokumentus. Pārstāvis pievieno pārstāvību apliecinošu dokumentu. Par trūkumiem paziņojam 3 darba dienu laikā, un to novēršanai tiek dotas 30 dienas.',
      'Sūdzību izskatām bez maksas un rakstiski atbildam ne vēlāk kā 20 darba dienu laikā no saņemšanas. Trūkumu novēršanas laiks šajā termiņā netiek ieskaitīts.',
      { intro: 'Ja pacients nepiekrīt Klīnikas lēmumam, sūdzība netiek pieņemta vai uz to laikus neatbild, var vērsties tiesā vai šādās Lietuvas iestādēs:', list: [
        <>Valsts veselības aprūpes darbības akreditācijas dienestā – par pakalpojumu pieejamību un kvalitāti (<LegalLink href="https://vaspvt.lrv.lt">vaspvt.lrv.lt</LegalLink>);</>,
        <>Valsts slimokasē – par obligāto veselības apdrošināšanu (<LegalLink href="https://ligoniukasa.lrv.lt">ligoniukasa.lrv.lt</LegalLink>);</>,
        <>Lietuvas Bioētikas komitejā – par bioētikas prasībām (<LegalLink href="https://bioetika.lrv.lt">bioetika.lrv.lt</LegalLink>).</>,
      ] },
      <>Lai saņemtu atlīdzību par veselībai nodarīto kaitējumu, 3 gadu laikā no dienas, kad par kaitējumu kļuva vai vajadzēja kļūt zināmam, jāvēršas Pacientu veselībai nodarītā kaitējuma noteikšanas komisijā pie Lietuvas Veselības aizsardzības ministrijas (<LegalLink href="https://sam.lrv.lt">sam.lrv.lt</LegalLink>).</>,
    ],
  },
  {
    id: 'mantas',
    title: 'Personīgās un vērtīgās mantas',
    blocks: [
      'Klīnika nepieņem glabāšanā un nereģistrē pacientu naudu, dārgmetālu izstrādājumus, dārgas protēzes un citas vērtīgas mantas. Lūdzam neatstāt tās bez uzraudzības.',
      'Atrastās mantas glabājas reģistratūrā un tiek atdotas īpašniekam.',
    ],
  },
  {
    id: 'drosiba',
    title: 'Darba un pacientu drošība',
    blocks: [
      'Klīnika ievēro Lietuvas Republikas Darbinieku drošības un veselības likumu, higiēnas normas, infekciju kontroles, radiācijas drošības un ugunsdrošības prasības.',
      'Pirms rentgena izmeklējuma jāinformē par esošu vai iespējamu grūtniecību.',
      'Ugunsgrēka vai citu briesmu gadījumā pacienti un apmeklētāji ievēro darbinieku norādījumus.',
    ],
  },
]

export default function NoteikumiLv() {
  return (
    <LegalPage
      lang="lv"
      title="Klīnikas iekšējās kārtības noteikumi"
      description="Bangų klīnikas iekšējās kārtības noteikumi: pieraksts un vizītes atcelšana, pacientu tiesības un pienākumi, norēķini, garantija, dokumenti un sūdzības."
      canonical="https://www.banguklinika.lt/lv/noteikumi/"
      updated="Redakcija: 2026. gada 30. decembris"
      intro="Noteikumos atradīsiet, kā pierakstīties un atcelt vizīti, kādas ir jūsu tiesības un pienākumi, kā notiek norēķini par pakalpojumiem un kā tiek risinātas domstarpības."
      contentsLabel="Saturs"
      sections={sections}
      numbered
    />
  )
}
