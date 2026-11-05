import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import AnimatedSection from '../components/AnimatedSection'
import SEO from '../components/SEO'
import { TableOfContents } from '../components/TableOfContents'
import { useRef } from 'react'
import ReviewsCarousel from '../components/ReviewsCarousel'
import RelatedServices from '../components/RelatedServices'
import BeforeAfterSlider from '../components/BeforeAfterSlider'

// Animacijų nustatymai
const container = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut', staggerChildren: 0.06 } }
}
const item = {
  hidden: { opacity: 0, y: 8 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
}

// UI helper klasės
const sectionWrap = 'mb-14 scroll-mt-36 2xl:scroll-mt-24'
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

function StarIcon() {
  return (
    <svg className="w-8 h-8 text-brand mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={1.5}
        d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"
      />
    </svg>
  )
}

// Prieš / po atvejai. Nuotraukos: public/estetinis-plombavimas/<slug>-pries.webp ir <slug>-po.webp
const cases = [
  {
    slug: 'nudile-krastai',
    title: 'Nudilę dantų kraštai',
    desc: 'Nudilus kandamiesiems kraštams, dantys gali atrodyti trumpesni, pasikeisti jų forma. Kompozitine medžiaga galima atkurti prarastus audinius.',
  },
  {
    slug: 'nuskiles-kampas',
    title: 'Nuskilęs danties kampas',
    desc: 'Net ir nedidelis nuskilimas gali pakeisti danties formą ir bendrą šypsenos vaizdą. Plombuojant galima atkurti prarastą danties dalį, jo formą ir kraštą, priderinant kompozitinės medžiagos spalvą prie natūralaus danties.',
  },
  {
    slug: 'nevienodo-ilgio',
    title: 'Nevienodo ilgio priekiniai dantys',
    desc: 'Kai priekiniai dantys skiriasi ilgiu, jų kandamieji kraštai gali sudaryti nelygią šypsenos liniją. Estetiniu plombavimu galima pakoreguoti dantų ilgį ir kraštus, atsižvelgiant į natūralią dantų formą bei sąkandį.',
  },
  {
    slug: 'tarpai',
    title: 'Tarpai tarp dantų',
    desc: 'Kai kuriais atvejais nedidelius tarpdančių tarpus galima sumažinti kompozitine medžiaga, koreguojant dantų formą ir proporcijas.',
  },
  {
    slug: 'po-ortodontinio',
    title: 'Formos korekcijos po ortodontinio gydymo',
    desc: 'Po ortodontinio gydymo dantų padėtis gali būti taisyklinga, tačiau jų forma, ilgis ar kandamieji kraštai vis dar gali būti nevienodi. Estetinio dantų plombavimo metu galima koreguoti ir atkurti dantų formą bei proporcijas.',
  },
  {
    slug: 'harmonija',
    title: 'Tiesūs dantys, bet trūksta harmonijos',
    desc: 'Kartais dantų padėtis yra taisyklinga, tačiau jų forma, ilgis ar proporcijos tarpusavyje nedera. Tokiais atvejais estetiniu plombavimu galima koreguoti dantų formą ir proporcijas, siekiant vientisesnio šypsenos vaizdo.',
  },
]

const tocSections = [
  { id: 'kainos', label: 'Kainos' },
  { id: 'kas-yra', label: 'Kas yra estetinis plombavimas?' },
  { id: 'problemos', label: 'Kokias problemas sprendžia?' },
  { id: 'atvejai', label: 'Atvejai prieš / po' },
  { id: 'procesas', label: 'Kaip atliekamas?' },
  { id: 'privalumai', label: 'Privalumai' },
  { id: 'rezultato-trukme', label: 'Rezultato trukmė' },
  { id: 'po-plombavimo', label: 'Po plombavimo' },
  { id: 'ar-saugu', label: 'Ar saugus?' },
  { id: 'kodel-mes', label: 'Kodėl Bangų klinika?' }
]

export default function EstetinisPlombavimas() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": "https://www.banguklinika.lt/paslaugos/estetinis-plombavimas/#service",
    "name": "Estetinis plombavimas Klaipėdoje",
    "serviceType": "Estetinis plombavimas",
    "description": "Estetinio plombavimo paslauga teikiama Bangų odontologijos klinikoje Klaipėdoje. Paslauga skirta atkurti dantų formą, spalvą ir estetiką pacientams Klaipėdos mieste.",
    "url": "https://www.banguklinika.lt/paslaugos/estetinis-plombavimas/",
    "areaServed": { "@type": "City", "name": "Klaipėda" },
    "provider": { "@id": "https://www.banguklinika.lt/#dentist" },
  }

  const pageRef = useRef(null)

  return (
    <AnimatedSection>
      <SEO
        title="Estetinis dantų plombavimas Klaipėdoje nuo 150€"
        description="Netenkina dantų forma ar spalva?⏩Estetinis dantų plombavimas Klaipėdoje leidžia greitai ir estetiškai atkurti šypseną. Kreipkitės į Bangų kliniką jau šiandien."
        keywords="estetinis plombavimas, dantu restauracija, sypsenos korekcija, tarpai tarp dantu, klaipeda"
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
          {/* HERO / ĮŽANGA */}
          <motion.header className="mb-12 text-left" variants={item}>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-darkblue-700 mb-6">
              Estetinis dantų plombavimas Klaipėdoje
            </h1>

            <div className={`mb-8`}>
              <div className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-4">
                <p>
                  Šypsenos estetika turi didelę įtaką pasitikėjimui savimi ir bendrai savijautai. Net ir nedideli dantų defektai – nuskilimai,
                  nudilimai, tarpai ar spalvos netolygumai – gali pastebimai keisti šypsenos vaizdą. Tokiais atvejais estetinis plombavimas tampa
                  greitu ir efektyviu sprendimu, leidžiančiu atkurti natūralią dantų išvaizdą be sudėtingų ir ilgalaikių procedūrų.
                </p>
                <p>
                  Bangų odontologijos klinikoje Klaipėdoje atliekamas dantų estetinis plombavimas yra viena iš pagrindinių estetinės odontologijos
                  paslaugų. Procedūros metu siekiama ne tik pagerinti dantų išvaizdą, bet ir maksimaliai išsaugoti natūralų danties audinį.
                  Individualus požiūris, modernios medžiagos ir kruopštus darbas leidžia pasiekti harmoningą ir natūraliai atrodančią šypseną.
                </p>
              </div>
            </div>

            <div className="flex justify-start">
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
                      Estetinio plombavimo kainos
                    </h2>
                    <p className="text-slate-600">
                      Estetinio plombavimo kaina priklauso nuo restauruojamo danties būklės, pažeidimo apimties ir reikalingų estetinių korekcijų. Prieš procedūrą visuomet atliekama konsultacija, kurios metu įvertinama situacija ir parenkamas tinkamiausias gydymo sprendimas, leidžiantis pasiekti optimalų estetinį ir funkcinį rezultatą.
                    </p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-5">
                  <div className="bg-white p-6 sm:p-8 rounded-3xl border-2 shadow-sm hover:shadow-xl transition-all" style={{ borderColor: S }}>
                    <h3 className="text-lg font-extrabold mb-4" style={{ color: P }}>Estetinis plombavimas</h3>
                    <div className="divide-y divide-slate-100">
                      {[
                        ['Estetinis vieno danties plombavimas', '150 – 200 €'],
                        ['Estetinės plombos poliravimas (atnaujinimas)', 'nuo 29 €'],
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
                  Tiksli procedūros apimtis ir galutinė kaina aptariama individualios konsultacijos metu, atsižvelgiant į paciento poreikius ir norimą rezultatą. Skaidri kainodara leidžia priimti užtikrintą sprendimą dėl estetinės odontologijos paslaugų Klaipėdoje – mūsų klinikoje.
                </p>
              </div>
            </motion.section>
          </motion.header>

          {/* DOCTOR CTA*/}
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
                    src="/team/Odeta-light.jpg"
                    alt="Odeta Balsienė – odontologė Bangų klinikoje"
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

          {/* KAS YRA ESTETINIS PLOMBAVIMAS */}
          <motion.section id="kas-yra" className={sectionWrap} variants={item}>
            <div className={whiteCard}>
              <h2 className="text-xl sm:text-2xl font-semibold text-darkblue-700 mb-4">Kas yra estetinis plombavimas?</h2>

              <div className="space-y-4 text-slate-700 leading-relaxed">
                <p>
                  Estetinis plombavimas – tai odontologinė procedūra, kurios metu dantys atkuriami sluoksniavimo metodu, naudojant aukštos estetikos
                  restauracines medžiagas. Šis metodas leidžia tiksliai atkurti danties formą, spalvą, paviršiaus tekstūrą ir natūralų blizgesį,
                  kartu maksimaliai apsaugant sveikus danties audinius.
                </p>
                <p>
                  Estetinio plombavimo metu gali būti atstatomi nudilę, nuskilę, ėduonies ar kitaip pažeisti dantys, taip pat koreguojama jų forma,
                  uždaromi tarpai tarp dantų ar švelniai pakoreguojamas dantų atspalvis. Priklausomai nuo situacijos, galima koreguoti vieną dantį arba
                  net kelis priekinius dantis vieno vizito metu, todėl rezultatas dažnai pasiekiamas tą pačią dieną.
                </p>
                <p>
                  Bangų odontologijos klinikoje naudojamos modernios restauracinės medžiagos leidžia minimaliai keisti kietuosius danties audinius ir
                  išlaikyti ilgalaikį rezultatą. Vieno danties restauracija vidutiniškai trunka apie 1,5 valandos, o prieš procedūrą dažniausiai
                  rekomenduojama atlikti profesionalią burnos higieną, kad būtų užtikrintas optimalus estetinis ir funkcinis rezultatas.
                </p>
              </div>
            </div>
          </motion.section>

          {/* PROBLEMOS */}
          <motion.section id="problemos" className={sectionWrap} variants={item}>
            <div className={whiteCard}>
              <h2 className="text-xl sm:text-2xl font-semibold text-darkblue-700 mb-6">
                Kokias problemas galima išspręsti estetiniu plombavimu?
              </h2>

              <p className="text-slate-700 leading-relaxed mb-6">
                Estetinis plombavimas yra universali procedūra, leidžianti išspręsti įvairias – tiek estetines, tiek funkcines – dantų problemas.
                Dėl sluoksniavimo technikos ir modernių restauracinių medžiagų galima itin tiksliai atkurti natūralią dantų išvaizdą, pritaikant ją
                prie visos šypsenos proporcijų.
              </p>

              <h3 className="font-semibold text-darkblue-700 mb-4">
                Dažniausiai estetiniu plombavimu sprendžiamos šios problemos:
              </h3>

              <div className="grid sm:grid-cols-1 gap-3">
                {[
                  'Nudilę ar nuskilę dantys, kai pažeistas danties kraštas ar paviršius',
                  'Ėduonies pažeisti dantys, kai svarbu ne tik gydymas, bet ir estetiškas atstatymas',
                  'Tarpai tarp dantų (diastemos), ypač priekinių dantų srityje',
                  'Netaisyklinga dantų forma ar ilgis, kai dantys atrodo per trumpi ar nevienodi',
                  'Spalvos netolygumai, kurių neįmanoma pašalinti dantų balinimu'
                ].map((text, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 rounded-xl bg-white border border-slate-200 shadow-sm">
                    <span className="mt-1">
                      <CheckIcon />
                    </span>
                    <span className="text-slate-700">{text}</span>
                  </div>
                ))}
              </div>

              <p className="text-slate-700 leading-relaxed mt-6">
                Priklausomai nuo situacijos, estetiniu plombavimu galima koreguoti vieną dantį arba kelis dantis vienu metu. Vieno vizito metu dažnai
                atkuriami 4–6 priekiniai dantys, todėl pacientas rezultatą mato tą pačią dieną.
              </p>
            </div>
          </motion.section>

          {/* ═══════════════════════════════════════════════════════════════
              ATVEJAI PRIEŠ / PO
          ══════════════════════════════════════════════════════════════════ */}
          <motion.section id="atvejai" className={sectionWrap} variants={item}>
            <div className="rounded-3xl overflow-hidden border border-sky-200/40" style={{ backgroundColor: SL }}>
              <div className="p-7 sm:p-10 lg:p-12">
                <div className="text-center mb-10 lg:mb-14">
                  <h2 className="text-3xl font-extrabold tracking-tight mb-3" style={{ color: P }}>
                    Keli dažniausi atvejai, kada gali būti atliekamas estetinis plombavimas
                  </h2>
                  <div className="h-1.5 w-20 mx-auto rounded-full" style={{ backgroundColor: S }} />
                  <p className="text-slate-500 text-sm mt-4">Patraukite slankiklį ir palyginkite rezultatą prieš ir po procedūros.</p>
                </div>

                <div className="space-y-12 lg:space-y-16">
                  {cases.map((c, i) => (
                    <div key={c.slug} className="grid md:grid-cols-2 gap-6 md:gap-10 lg:gap-14 items-center">
                      <div className={i % 2 === 1 ? 'md:order-2' : ''}>
                        <BeforeAfterSlider
                          beforeSrc={`/estetinis-plombavimas/${c.slug}-pries.webp`}
                          afterSrc={`/estetinis-plombavimas/${c.slug}-po.webp`}
                          beforeAlt={`${c.title} – prieš estetinį plombavimą`}
                          afterAlt={`${c.title} – po estetinio plombavimo`}
                          heightClass="aspect-[3/2]"
                        />
                      </div>
                      <div className={i % 2 === 1 ? 'md:order-1' : ''}>
                        <h3 className="text-2xl sm:text-[1.75rem] font-bold tracking-tight mb-3" style={{ color: P }}>
                          {c.title}
                        </h3>
                        <p className="text-slate-600 leading-relaxed">{c.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.section>

          {/* PROCESAS */}
          <motion.section id="procesas" className={sectionWrap} variants={item}>
            <div className={whiteCard}>
              <h2 className="text-xl sm:text-2xl font-semibold text-darkblue-700 mb-6">
                Kaip atliekamas estetinis plombavimas?
              </h2>

              <p className="text-slate-700 leading-relaxed mb-6">
                Estetinis plombavimas Bangų odontologijos klinikoje atliekamas laikantis nuoseklios ir kruopščiai suplanuotos procedūros eigos,
                užtikrinančios tiek estetiką, tiek dantų ilgaamžiškumą. Kiekvienas etapas pritaikomas individualiai, atsižvelgiant į paciento dantų
                būklę ir norimą pasiekti rezultatą.
              </p>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
                  <div className="text-6xl font-bold text-brand/10 absolute top-0 right-4 select-none pointer-events-none">
                    01
                  </div>
                  <h3 className="font-bold text-darkblue-700 mb-2 relative z-10">Konsultacija ir planavimas</h3>
                  <p className="text-sm text-slate-600 leading-relaxed relative z-10">
                    Procedūra pradedama išsamia apžiūra, kurios metu įvertinama dantų būklė, forma, spalva ir sąkandis. Aptariami paciento lūkesčiai ir
                    galimos korekcijos ribos, siekiant natūralaus rezultato.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
                  <div className="text-6xl font-bold text-brand/10 absolute top-0 right-4 select-none pointer-events-none">
                    02
                  </div>
                  <h3 className="font-bold text-darkblue-700 mb-2 relative z-10">Pasiruošimas procedūrai</h3>
                  <p className="text-sm text-slate-600 leading-relaxed relative z-10">
                    Prieš estetinį plombavimą dažniausiai rekomenduojama atlikti profesionalią burnos higieną. Tai padeda užtikrinti švarų dantų
                    paviršių ir geresnį restauracinių medžiagų sukibimą.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
                  <div className="text-6xl font-bold text-brand/10 absolute top-0 right-4 select-none pointer-events-none">
                    03
                  </div>
                  <h3 className="font-bold text-darkblue-700 mb-2 relative z-10">Dantų restauravimas sluoksniais</h3>
                  <p className="text-sm text-slate-600 leading-relaxed relative z-10">
                    Naudojant modernias plombines medžiagas, dantis atkuriamas sluoksniais, formuojant natūralią danties anatomiją ir atspalvį. Vieno
                    danties restauracija vidutiniškai trunka apie 1,5 valandos, o darbas atliekamas maksimaliai tausojant sveikus danties audinius.
                  </p>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm relative overflow-hidden">
                  <div className="text-6xl font-bold text-brand/10 absolute top-0 right-4 select-none pointer-events-none">
                    04
                  </div>
                  <h3 className="font-bold text-darkblue-700 mb-2 relative z-10">Galutinis formavimas ir poliravimas</h3>
                  <p className="text-sm text-slate-600 leading-relaxed relative z-10">
                    Procedūra užbaigiama kruopščiu dantų paviršiaus poliravimu, kad atkurti dantys būtų lygūs, blizgūs ir harmoningai įsilietų į bendrą
                    šypsenos vaizdą.
                  </p>
                </div>
              </div>

              <div className={`${innerCard} mt-6`}>
                <p className="text-slate-700 leading-relaxed">
                  Toks nuoseklus procesas leidžia pasiekti estetišką, natūralų ir ilgalaikį rezultatą.
                </p>
              </div>
            </div>
          </motion.section>

          {/* PRIVALUMAI */}
          <motion.section id="privalumai" className={sectionWrap} variants={item}>
            <div className={whiteCard}>
              <h2 className="text-xl sm:text-2xl font-semibold text-darkblue-700 mb-4">Kokie estetinio plombavimo privalumai?</h2>

              <div className="space-y-4 text-slate-700 leading-relaxed">
                <p>
                  Estetinis plombavimas vertinamas kaip viena universaliausių estetinės odontologijos procedūrų, nes leidžia pasiekti ryškų rezultatą
                  minimaliai invaziniu būdu. Šis metodas tinka pacientams, kurie nori pagerinti šypsenos estetiką, išsaugant kuo daugiau natūralaus
                  danties audinio.
                </p>
                <p>
                  Vienas pagrindinių estetinio plombavimo privalumų – greitas rezultatas. Dažnu atveju vieno vizito metu galima atkurti net 4–6
                  priekinius dantis, todėl šypsenos pokytis matomas tą pačią dieną.
                </p>
                <p>
                  Procedūros metu naudojamos modernios restauracinės medžiagos, kurios leidžia itin tiksliai atkurti dantų spalvą, formą ir paviršiaus
                  tekstūrą. Dantys atkuriami sluoksniais, todėl galutinis vaizdas atrodo natūraliai ir harmoningai įsilieja į bendrą šypsenos
                  estetiką.
                </p>
                <p>
                  Svarbus privalumas – minimalus dantų šlifavimas arba tam tikrais atvejais visai jokio. Tai leidžia maksimaliai išsaugoti sveikus
                  kietuosius audinius, o pati procedūra yra tausojanti ir saugi.
                </p>
              </div>
            </div>
          </motion.section>

          {/* REZULTATO TRUKME */}
          <motion.section id="rezultato-trukme" className={sectionWrap} variants={item}>
            <div className={whiteCard}>
              <h2 className="text-xl sm:text-2xl font-semibold text-darkblue-700 mb-4">Kiek laiko išlieka estetinio plombavimo rezultatas?</h2>

              <div className="space-y-4 text-slate-700 leading-relaxed">
                <p>
                  Estetinio plombavimo rezultato ilgaamžiškumas priklauso nuo kelių veiksnių, todėl kiekvieno paciento atvejis yra individualus.
                  Tinkamai atliktas estetinis plombavimas ir atsakinga priežiūra leidžia džiaugtis estetišku ir funkcionaliu rezultatu daugelį metų.
                </p>
                <p>
                  Didžiausią įtaką rezultatui turi kasdieniai burnos priežiūros įpročiai. Reguliarus dantų valymas, tarpdančių higiena ir
                  profilaktiniai vizitai pas odontologą padeda išlaikyti restauracijų estetinę išvaizdą ir struktūrinį stabilumą.
                </p>
                <p>
                  Rezultato trukmei įtakos turi ir restauracijos vieta bei apimtis. Laikui bėgant restauracijos gali natūraliai dėvėtis, todėl kai
                  kuriais atvejais gali prireikti nedidelių korekcijų ar poliravimo.
                </p>
              </div>
            </div>
          </motion.section>

          {/* PO PLOMBAVIMO */}
          <motion.section id="po-plombavimo" className={sectionWrap} variants={item}>
            <div className={whiteCard}>
              <h2 className="text-xl sm:text-2xl font-semibold text-darkblue-700 mb-4">Ką svarbu žinoti po estetinio plombavimo?</h2>

              <div className="space-y-4 text-slate-700 leading-relaxed">
                <p>
                  Po estetinio plombavimo procedūros pacientai dažniausiai iš karto pastebi šypsenos estetikos pagerėjimą. Atkurtų dantų paviršiai
                  tampa lygūs, blizgūs ir natūraliai dera su likusiais dantimis. Vis dėlto pirmosiomis dienomis po procedūros svarbu laikytis tam
                  tikrų rekomendacijų, kad rezultatas išliktų kuo ilgiau.
                </p>

                <div className={innerCard}>
                  <p className="mb-4">
                    Pirmąsias valandas po procedūros rekomenduojama vengti labai kieto ar itin dažančio maisto ir gėrimų, ypač jei buvo atkuriami
                    priekiniai dantys. Taip pat patariama nenaudoti dantų kaip įrankių ir vengti didelio mechaninio krūvio restauruotai vietai.
                  </p>
                  <p>
                    Kasdienė burnos priežiūra po estetinio plombavimo turėtų būti švelni, bet nuosekli. Rekomenduojama valyti dantis minkštu arba
                    vidutinio minkštumo šepetėliu, naudoti neabrazyvią dantų pastą ir reguliariai valyti tarpdančius.
                  </p>
                </div>

                <p>
                  Reguliarūs profilaktiniai vizitai ir, esant poreikiui, estetinės plombos poliravimas padeda išsaugoti restauracijų blizgesį, spalvą
                  ir bendrą estetinį vaizdą.
                </p>
              </div>
            </div>
          </motion.section>

          {/* AR SAUGU */}
          <motion.section id="ar-saugu" className={sectionWrap} variants={item}>
            <div className={whiteCard}>
              <h2 className="text-xl sm:text-2xl font-semibold text-darkblue-700 mb-4">Ar estetinis plombavimas yra saugus?</h2>

              <div className="space-y-4 text-slate-700 leading-relaxed">
                <p>
                  Estetinis plombavimas yra saugi ir plačiai taikoma odontologinė procedūra, kai ji atliekama laikantis šiuolaikinių gydymo standartų
                  ir naudojant kokybiškas restauracines medžiagas. Bangų odontologijos klinikoje ši procedūra planuojama individualiai, siekiant
                  maksimaliai apsaugoti natūralius danties audinius ir užtikrinti ilgalaikį rezultatą.
                </p>
                <p>
                  Procedūros metu naudojamos modernios plombinės medžiagos pasižymi geru biologiniu suderinamumu, tvirtumu ir estetinėmis savybėmis.
                  Dantys atkuriami sluoksniais, todėl išsaugoma jų natūrali struktūra, o intervencija yra minimali.
                </p>
                <p>
                  Svarbu pabrėžti, kad saugumas priklauso ne tik nuo medžiagų, bet ir nuo tinkamo planavimo bei specialisto patirties. Prieš procedūrą
                  įvertinama dantų būklė, sąkandis ir paciento lūkesčiai.
                </p>
              </div>
            </div>
          </motion.section>

          {/* KODEL MES */}
          <motion.section id="kodel-mes" className={sectionWrap} variants={item}>
            <div className={whiteCard}>
              <h2 className="text-xl sm:text-2xl font-semibold text-darkblue-700 mb-4">Kodėl verta rinktis Bangų odontologijos kliniką Klaipėdoje?</h2>

              <div className="space-y-4 text-slate-700 leading-relaxed">
                <p>
                  Renkantis estetinį plombavimą svarbu pasitikėti klinika, kurioje vyrauja profesionali patirtis, estetinė nuovoka ir atsakingas
                  požiūris į kiekvieną pacientą. Bangų odontologijos klinikoje estetinė odontologija grindžiama individualiais sprendimais ir kruopščiu
                  darbo planavimu.
                </p>
                <p>
                  Klinikoje dirbantys specialistai didelį dėmesį skiria ne tik techniniam procedūros atlikimui, bet ir galutiniam estetikos pojūčiui –
                  atkuriama dantų forma, proporcijos ir spalvos dermė visoje šypsenoje. Naudojamos modernios technologijos ir aukštos kokybės medžiagos
                  leidžia pasiekti natūraliai atrodantį ir ilgalaikį rezultatą.
                </p>
                <p>
                  Pacientai vertina aiškią komunikaciją, skaidrią kainodarą ir nuoseklų požiūrį į gydymą, o teigiami atsiliepimai dažnai pabrėžia
                  profesionalų bendravimą, kruopštumą ir džiuginantį galutinį rezultatą.
                </p>
              </div>
            </div>
          </motion.section>

          {/* CTA */}
          <motion.div className="mt-8 mb-12 text-left" variants={item}>
            <div className={whiteCard}>
              <h2 className="text-xl sm:text-2xl font-semibold text-darkblue-700 mb-4">Kviečiame registruotis estetiniam plombavimui Bangų klinikoje</h2>

              <p className="text-slate-700 mb-8 max-w-3xl leading-relaxed">
                Jeigu ieškote patikimos odontologijos klinikos, kurioje atliekamas saugus ir estetiškai aukštos kokybės dantų estetinis plombavimas,
                kviečiame apsilankyti Bangų odontologijos klinikoje. Čia Jūsų laukia individualus požiūris, modernios technologijos ir patyrę
                specialistai, siekiantys natūralaus bei ilgalaikio rezultato.
                <br />
                <br />
                Registruokitės konsultacijai ir ženkite pirmą žingsnį link harmoningos, tvarkingos ir pasitikėjimą suteikiančios šypsenos.
              </p>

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