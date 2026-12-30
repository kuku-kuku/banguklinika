import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import SEO from '../components/SEO'
import { TableOfContents } from '../components/TableOfContents'
import { useRef } from 'react'
import ReviewsCarousel from '../components/ReviewsCarousel'
import RelatedServices from '../components/RelatedServices'

// Animacijų nustatymai
const container = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut', staggerChildren: 0.06 } }
}
const item = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
}

// UI helpers
const sectionWrap = 'mb-12 scroll-mt-36 2xl:scroll-mt-24'
const whiteCard = 'bg-brand-50 p-6 sm:p-8 rounded-2xl border border-brand/20 shadow-soft'
const innerCard = 'bg-white p-5 rounded-xl border border-slate-200 shadow-sm'

// Kainų dizaino žetonai
const P  = '#002045'
const S  = '#006b5f'
const SL = '#ecf5fb'

// Ikonos
function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0 text-brand" aria-hidden>
      <path d="M20 6L9 17l-5-5" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

const tocSections = [
  { id: 'kainos', label: 'Kainos' },
  { id: 'kas-yra', label: 'Kas yra vaikų dantų higiena?' },
  { id: 'daznis', label: 'Kada reikalinga?' },
  { id: 'paslaugos', label: 'Kaip vyksta procedūra?' },
  { id: 'saugumas', label: 'Ar saugu vaikams?' },
  { id: 'kodel-rinktis', label: 'Kodėl verta rinktis mus?' }
]

export default function DantuHigienaVaikams() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.banguklinika.lt/paslaugos/dantu-higiena-vaikams/#service",
    "name": "Dantų higiena vaikams Klaipėdoje",
    "serviceType": "Dantų higiena vaikams",
    "description": "Dantų higienos vaikams paslauga teikiama Bangų odontologijos klinikoje Klaipėdoje. Profesionali, saugi ir neskausminga vaikų dantų priežiūra.",
    "url": "https://www.banguklinika.lt/paslaugos/dantu-higiena-vaikams/",
    "areaServed": { "@type": "City", "name": "Klaipėda" },
    "provider": { "@id": "https://www.banguklinika.lt/#dentist" },
  }

  const pageRef = useRef(null)

  return (
    <AnimatedSection>
      <SEO
        title="Dantų higiena vaikams Klaipėdoje - Bangų klinika"
        description="Profesionali dantų higiena vaikams Klaipėdoje☑️saugi, neskausminga ir vaiko amžių atitinkanti procedūra☑️kaina nuo 70€.⏩Registruokite savo vaiką jau šiandien."
        keywords="dantu higiena vaikams, vaiku odontologija, apnasu salinimas, fluoravimas, klaipeda"
        structuredData={structuredData}
      />

      <motion.div
        ref={pageRef}
        className="max-w-screen-2xl mx-auto px-8 xl:px-28 2xl:px-8 2xl:flex 2xl:gap-8 2xl:items-start"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <TableOfContents sections={tocSections} rootRef={pageRef} cta={{ label: 'Registruotis vizitui', to: '/kontaktai' }} />

        <div className="min-w-0 flex-1">
          {/* HERO */}
          <motion.header className="mb-10 text-left" variants={item}>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-darkblue-700 mb-6">
              Dantų higiena vaikams Klaipėdoje
            </h1>

            <div>
              <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed">
                <p className="mb-4">
                  Vaikų dantų priežiūra yra svarbi nuo pat pirmųjų dantų išdygimo. Nors pieniniai dantys yra
                  laikini, jų būklė turi tiesioginės įtakos kramtymo funkcijai, kalbos raidai, nuolatinių dantų
                  užuomazgų formavimuisi bei visos burnos ertmės sveikatai. Dėl šios priežasties kasdienė dantų
                  priežiūra namuose turi būti derinama su reguliaria profesionalia kontrole odontologijos
                  klinikoje.
                </p>
                <p>
                  Bangų odontologijos klinikoje Klaipėdoje dantų higiena vaikams atliekama laikantis šiuolaikinių
                  odontologijos principų, atsižvelgiant į vaiko amžių, elgseną ir individualią burnos būklę.
                  Procedūros tikslas nėra tik apnašų pašalinimas – tai ir ankstyvas ėduonies rizikos įvertinimas,
                  burnos higienos įpročių korekcija bei vaiko adaptacija prie odontologinės priežiūros be baimės.
                </p>
              </div>
            </div>

            <div className="flex justify-start mt-6">
              <Link
                to="/kontaktai"
                className="btn-primary btn-glow rounded-full px-8 py-3 font-semibold text-lg inline-block shadow-lg hover:shadow-xl transition transform hover:-translate-y-1"
              >
                Registruotis vizitui
              </Link>
            </div>

            {/* KAINOS */}
            <motion.section id="kainos" className="mt-8 scroll-mt-36 2xl:scroll-mt-24" variants={item}>
              <div className="rounded-3xl border border-sky-200/40 p-7 sm:p-10 lg:p-12" style={{ backgroundColor: SL }}>
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                  <div>
                    <h2 className="text-3xl font-extrabold tracking-tight mb-2" style={{ color: P }}>
                      Dantų higienos vaikams kainos
                    </h2>
                    <p className="text-slate-600">
                      Dantų higienos vaikams kaina priklauso nuo vaiko amžiaus, burnos būklės ir procedūros apimties. Prieš atliekant procedūrą visuomet įvertinama burnos ertmės būklė ir parenkamas jauniausiam pacientui tinkamiausias priežiūros planas.
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 shadow-sm hover:shadow-xl transition-all" style={{ borderColor: S }}>
                    <h3 className="text-lg font-extrabold mb-4" style={{ color: P }}>Vaikų dantų higiena</h3>
                    <div className="divide-y divide-slate-100">
                      {[
                        ['Dantų higiena vaikams', 'nuo 70 €'],
                      ].map(([name, price], i) => (
                        <div key={i} className="flex justify-between items-center py-2.5">
                          <span className="text-slate-600 text-sm">{name}</span>
                          <span className="font-bold text-sm shrink-0 ml-3" style={{ color: P }}>{price}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <p className="text-slate-500 text-sm mt-6">
                  Tiksli dantų higienos vaikams Klaipėdoje kaina aptariama vizito metu, atsižvelgiant į konkrečią klinikinę situaciją. Skaidri kainodara ir individualus dėmesys leidžia tėvams jaustis ramiai, o vaikams – saugiai.
                </p>
              </div>
            </motion.section>
          </motion.header>

          {/* ═══════════════════════════════════════════════════════════════
              DOCTOR CTA
          ══════════════════════════════════════════════════════════════════ */}
          <motion.div className="mt-8 mb-12" variants={item}>
            <div className="bg-white rounded-[28px] border border-sky-200 shadow-soft overflow-hidden">
              <div className="grid lg:grid-cols-[5fr_4fr] gap-0 items-stretch">
                {/* Left: content */}
                <div className="p-6 sm:p-8 lg:p-10">
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-darkblue-700 mb-4">
                    Kviečiame registruotis konsultacijai Bangų klinikoje
                  </h2>
                  <p className="text-slate-700 leading-relaxed mb-4">
                    Jeigu turite klausimų ar norite sužinoti daugiau apie gydymo galimybes, kviečiame registruotis konsultacijai Bangų odontologijos klinikoje. Vizito metu įvertinsime Jūsų burnos būklę, atsakysime į rūpimus klausimus ir padėsime suprasti visą gydymo eigą.
                  </p>
                  <p className="text-slate-700 leading-relaxed mb-6">
                    Bangų odontologijos klinikoje siekiame, kad kiekvienas pacientas jaustųsi užtikrintai – nuo pirmosios konsultacijos iki galutinio rezultato. Registruokitės ir ženkite pirmą žingsnį link sveikos šypsenos.
                  </p>
                  <div className="bg-sky-50 rounded-xl p-5 border border-sky-200 mb-8">
                    <p className="font-semibold text-darkblue-700 mb-3">Konsultacijos metu:</p>
                    <ul className="space-y-2 text-slate-700">
                      {[
                        'atliekamas išsamus klinikinis įvertinimas',
                        'aptariami galimi gydymo metodai',
                        'paaiškinami procedūros etapai ir terminai',
                        'sudaromas individualus gydymo planas',
                      ].map((t, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <span className="mt-1"><CheckIcon /></span>
                          <span className="leading-relaxed">{t}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    to="/kontaktai"
                    className="btn-primary btn-glow rounded-full px-7 py-3 font-semibold text-base inline-block shadow-lg hover:shadow-xl transition"
                  >
                    Registruotis vizitui
                  </Link>
                </div>
                {/* Right: doctor photo */}
                <div className="relative bg-sky-50">
                  <img
                    src="/team/Donatas_light.jpg"
                    alt="Bangų odontologijos klinikos gydytojas"
                    className="w-full lg:absolute lg:inset-0 lg:h-full object-contain"
                  loading="lazy"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,white_0%,transparent_15%)] hidden lg:block" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* ═══════════════════════════════════════════════════════════════
              REVIEWS
          ══════════════════════════════════════════════════════════════════ */}
          <motion.div className="mb-10 no-x-scroll pan-y" variants={item}>
            <ReviewsCarousel />
          </motion.div>

          {/* KAS YRA */}
          <motion.section id="kas-yra" className={sectionWrap} variants={item}>
            <div className={whiteCard}>
              <h2 className="text-xl sm:text-2xl font-semibold text-darkblue-700 mb-4">Kas yra vaikų dantų higiena ir kodėl ji svarbi?</h2>

              <div className="space-y-4 text-slate-700 leading-relaxed">
                <p>
                  Vaikų dantų higiena – tai profesionali profilaktinė procedūra, kurios metu nuo dantų paviršių
                  pašalinamos minkštosios apnašos, pigmentiniai nešvarumai bei, esant poreikiui, pradiniai dantų
                  akmenys. Tai viena svarbiausių priemonių siekiant užkirsti kelią vaikų ėduoniui, gingivitui ir
                  ankstyvam emalio pažeidimui.
                </p>
                <p>
                  Vaikų burnos higiena skiriasi nuo suaugusiųjų, nes vaikų dantų emalis yra plonesnis, o apnašos
                  susidaro greičiau dėl dažnesnio užkandžiavimo ir dar tik formuojamų higienos įgūdžių. Net ir
                  tais atvejais, kai dantys valomi du kartus per dieną, dažnai lieka vietų, kurių vaikas
                  nepasiekia, ypač krūminių dantų vagelėse ar prie dantenų krašto.
                </p>
                <p>
                  Profesionali burnos higiena vaikams Klaipėdoje yra ne tik valymo procedūra. Tai ir diagnostinis
                  etapas, kurio metu vertinama, ar nėra pradinio ėduonies požymių, emalio demineralizacijos,
                  dantenų uždegimo ar netaisyklingos apnašų kaupimosi zonų. Tėvams suteikiamos individualios
                  rekomendacijos, kaip pagerinti kasdienę burnos priežiūrą namuose.
                </p>
                <p>
                  Svarbu suprasti, kad dantų higiena vaikams nėra skirta tik esant problemoms. Tai profilaktinė
                  priemonė, leidžianti išvengti sudėtingesnio gydymo ateityje ir užtikrinti, kad vaiko nuolatiniai
                  dantys formuotųsi sveikoje aplinkoje.
                </p>
              </div>
            </div>
          </motion.section>

          {/* VIZITO DAŽNIS */}
          <motion.section id="daznis" className={sectionWrap} variants={item}>
            <div className={whiteCard}>
              <h2 className="text-xl sm:text-2xl font-semibold text-darkblue-700 mb-4">Kada vaikui reikalinga profesionali burnos higiena?</h2>

              <p className="text-slate-700 leading-relaxed mb-6">
                Profesionali burnos higiena vaikams rekomenduojama nuo to momento, kai susiformuoja pilnas
                pieninių dantų sąkandis, dažniausiai apie 2–3 metų amžių, tačiau poreikis vertinamas individualiai.
              </p>

              <div className="space-y-3 mb-6">
                <h3 className="font-semibold text-darkblue-700">Dažniausiai ši procedūra reikalinga, kai:</h3>
                <div className="grid gap-3">
                  {[
                    'ant dantų matomos gelsvos, rusvos ar tamsios apnašos',
                    'pastebimas blogas burnos kvapas, nepaisant reguliaraus valymo',
                    'dantenos parausta ar kraujuoja valant dantis',
                    'vaikas turi padidėjusią ėduonies riziką',
                    'nešiojami ortodontiniai aparatai',
                    'dantys greitai „apsineša“ apnašomis nepaisant higienos',
                  ].map((text, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                      <span className="mt-1">
                        <CheckIcon />
                      </span>
                      <span className="text-slate-700">{text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-4 text-slate-700 leading-relaxed">
                <p>
                  Vaikų burnos higiena taip pat tampa ypač svarbi keičiantis sąkandžiui, kai pradeda dygti
                  nuolatiniai dantys. Šiuo laikotarpiu emalis yra jautresnis, o apnašų kaupimasis gali greitai
                  lemti pradinius ėduonies židinius.
                </p>
                <p>
                  Rekomenduojamas dažnis priklauso nuo individualios situacijos, tačiau dažniausiai profesionali
                  dantų higiena vaikams atliekama kas 6–12 mėnesių, o esant didesnei rizikai – dažniau.
                </p>
              </div>
            </div>
          </motion.section>

          {/* KAIP VYKSTA */}
          <motion.section id="paslaugos" className={sectionWrap} variants={item}>
            <div className={whiteCard}>
              <h2 className="text-xl sm:text-2xl font-semibold text-darkblue-700 mb-4">Kaip atliekama vaikų dantų higiena klinikoje?</h2>

              <p className="text-slate-700 leading-relaxed mb-6">
                Vaikų dantų higiena Bangų odontologijos klinikoje atliekama nuosekliai, užtikrinant vaiko
                komfortą ir emocinį saugumą kiekviename etape. Procedūra pritaikoma pagal vaiko amžių,
                bendradarbiavimą ir apnašų kiekį.
              </p>

              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <div className={innerCard}>
                  <div className="text-4xl font-bold text-brand/20 mb-2">01</div>
                  <h3 className="font-bold text-darkblue-700 mb-2">Burnos būklės įvertinimas</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Atliekama dantų ir dantenų apžiūra, įvertinamas apnašų kiekis, emalio būklė bei galimi
                    ėduonies rizikos veiksniai. Esant poreikiui, naudojami specialūs indikatoriai, parodantys
                    apnašų kaupimosi zonas.
                  </p>
                </div>

                <div className={innerCard}>
                  <div className="text-4xl font-bold text-brand/20 mb-2">02</div>
                  <h3 className="font-bold text-darkblue-700 mb-2">Apnašų pašalinimas</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Švelniai pašalinamos minkštosios ir, jei reikia, kietesnės apnašos. Vaikams taikomi saugūs,
                    amžiui pritaikyti metodai, vengiant bet kokio diskomforto.
                  </p>
                </div>

                <div className={innerCard}>
                  <div className="text-4xl font-bold text-brand/20 mb-2">03</div>
                  <h3 className="font-bold text-darkblue-700 mb-2">Dantų poliravimas</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Dantų paviršiai poliruojami specialiomis priemonėmis, kad būtų sumažintas apnašų kaupimosi
                    greitis ir atkurta natūrali emalio švara.
                  </p>
                </div>

                <div className={innerCard}>
                  <div className="text-4xl font-bold text-brand/20 mb-2">04</div>
                  <h3 className="font-bold text-darkblue-700 mb-2">Fluoravimo ir profilaktikos rekomendacijos</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Esant poreikiui, atliekamas emalio stiprinimas fluoro preparatais. Tėvams suteikiamos
                    individualios rekomendacijos dėl dantų pastos pasirinkimo, valymo technikos ir tarpdančių
                    priežiūros.
                  </p>
                </div>

                <div className={innerCard}>
                  <div className="text-4xl font-bold text-brand/20 mb-2">05</div>
                  <h3 className="font-bold text-darkblue-700 mb-2">Įpročių formavimo konsultacija</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Paaiškinama, kaip taisyklingai prižiūrėti vaikų dantis kasdien, kokių klaidų vengti ir kaip
                    sumažinti ėduonies riziką ilgalaikėje perspektyvoje.
                  </p>
                </div>
              </div>
            </div>
          </motion.section>

          {/* SAUGUMAS */}
          <motion.section id="saugumas" className={sectionWrap} variants={item}>
            <div className={whiteCard}>
              <h2 className="text-xl sm:text-2xl font-semibold text-darkblue-700 mb-4">Ar vaikų dantų higiena yra saugi ir kaip jai pasiruošti?</h2>

              <div className="space-y-4 text-slate-700 leading-relaxed">
                <p>
                  Vaikų dantų higiena yra visiškai saugi, neskausminga ir neinvazinė procedūra, kai ji atliekama
                  laikantis odontologinių standartų ir pritaikant metodus pagal vaiko amžių. Dažniausiai vaikai
                  nejaučia jokio skausmo, o pagrindinis iššūkis yra emocinis pasiruošimas.
                </p>
                <p>
                  Prieš vizitą rekomenduojama vaikui paprastai paaiškinti, kad gydytojas apžiūrės ir nuvalys
                  dantukus. Vengiant gąsdinančių formuluočių ir perteklinio dramatizavimo, vaiko patirtis
                  dažniausiai būna rami ir pozityvi.
                </p>
                <p>
                  Bangų odontologijos klinikoje didelis dėmesys skiriamas adaptacijai – procedūra atliekama
                  neskubant, aiškiai paaiškinant kiekvieną veiksmą vaikui suprantama kalba. Jei reikia, daromos
                  pertraukos, kad vaikas jaustųsi saugiai.
                </p>
                <p>
                  Tėvams svarbu suprasti, kad ankstyvas ir reguliarus vizitas pas odontologą bei profesionali
                  burnos higiena vaikams ženkliai sumažina ėduonies, dantenų uždegimų ir sudėtingesnio gydymo
                  riziką ateityje.
                </p>
              </div>
            </div>
          </motion.section>

          {/* KODĖL RINKTIS */}
          <motion.section id="kodel-rinktis" className={sectionWrap} variants={item}>
            <div className={whiteCard}>
              <h2 className="text-xl sm:text-2xl font-semibold text-darkblue-700 mb-4">
                Kodėl verta rinktis Bangų odontologijos kliniką Klaipėdoje?
              </h2>

              <div className="space-y-4 text-slate-700 leading-relaxed">
                <p>
                  Renkantis vaikų dantų higienos paslaugą svarbiausia yra ne tik procedūros kokybė, bet ir
                  patirtis, kurią vaikas įgyja jos metu. Bangų odontologijos klinikoje dantų higiena vaikams
                  atliekama laikantis individualaus, švelnaus ir aiškaus komunikacijos modelio, kuris padeda
                  formuoti teigiamą požiūrį į odontologinę priežiūrą.
                </p>
                <p>
                  Kiekvienas vaikas vertinamas individualiai, atsižvelgiant į jo amžių, burnos būklę ir emocinį
                  pasirengimą. Klinikoje siekiama ne tik pašalinti apnašas, bet ir užkirsti kelią jų greitam
                  susidarymui ateityje, todėl daug dėmesio skiriama tėvų edukacijai ir praktinėms
                  rekomendacijoms.
                </p>
                <p>
                  Tėvai vertina aiškią komunikaciją, profesionalų požiūrį į profilaktiką ir nuoseklų dėmesį vaiko
                  emocinei savijautai. Dėl šių priežasčių Bangų odontologijos klinika tampa patikimu pasirinkimu
                  šeimoms, siekiančioms ilgalaikės vaikų burnos sveikatos ir stabilios dantų priežiūros sistemos
                  nuo ankstyvo amžiaus.
                </p>
              </div>
            </div>
          </motion.section>

          {/* CTA */}
          <motion.div className="mt-8 mb-12 text-left" variants={item}>
            <div className={whiteCard}>
              <h2 className="text-xl sm:text-2xl font-semibold text-darkblue-700 mb-4">
                Kviečiame registruotis dantų higienai vaikams Bangų klinikoje
              </h2>

              <div className="text-slate-700 max-w-3xl leading-relaxed mb-8 space-y-4">
                <p>
                  Jeigu norite pasirūpinti savo vaiko burnos sveikata nuo pat mažens, kviečiame registruotis dantų higienos
                  vizitui Bangų odontologijos klinikoje. Vizito metu bus įvertinta vaiko burnos būklė, atliktas apnašų
                  pašalinimas, dantų poliravimas ir fluoravimas, o Jūs gausite naudingų patarimų kasdienei burnos priežiūrai.
                </p>
                <p>
                  Bangų odontologijos klinikoje siekiame, kad kiekvienas vaiko apsilankymas pas odontologą būtų malonus,
                  saugus ir nekeltų streso. Čia Jūsų laukia rūpestingi specialistai ir šilta aplinka, pritaikyta mažiesiems
                  pacientams.
                </p>
                <p>
                  Registruokite savo vaiką dantų higienos procedūrai ir pasirūpinkite jo sveika šypsena jau šiandien.
                </p>
              </div>

              <Link
                to="/kontaktai"
                className="btn-primary btn-glow rounded-full px-8 py-4 font-semibold text-lg inline-block hover:shadow-xl transition transform hover:-translate-y-1"
              >
                Registruotis vizitui
              </Link>
            </div>
          </motion.div>


          {/* ═══════════════════════════════════════════════════════════════
              SUSIJUSIOS / KITOS PASLAUGOS
          ══════════════════════════════════════════════════════════════════ */}
          <RelatedServices />

        </div>
      </motion.div>
    </AnimatedSection>
  )
}
