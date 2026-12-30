export const CLINIC = {
  name: "Bangų Odontologijos Klinika",
  legalName: "UAB „Bangų klinika“",
  legalCode: "301533381",
  phone: "+37067191399",
  email: "info@banguklinika.lt",
  address: "Bangų g. 7-3, Klaipėda",
  mapEmbed: "https://www.google.com/maps?q=Bang%C5%B3%20g.%207-3%2C%20Klaip%C4%97da&output=embed",
  hours: [
    { day: "I–IV", time: "9:00–18:00" },
    { day: "V", time: "9:00–16:00" },
    { day: "VI–VII", time: "Nedirbame" }
  ]
}

const LV_DAYS = ["Pr–Ct", "Pk", "Se–Sv"]

/** Darbo laikas puslapio kalba. */
export const clinicHours = (lang: "lt" | "lv") =>
  lang === "lt"
    ? CLINIC.hours
    : CLINIC.hours.map((h, i) => ({ day: LV_DAYS[i], time: h.time === "Nedirbame" ? "Slēgts" : h.time }))
