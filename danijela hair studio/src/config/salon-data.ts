export const salonData = {
  name: "Danijela Hair Studio",
  tagline: "Njega kose, boja i styling u toplom salonu stvorenom za opušten i lijep osjećaj.",
  phoneDisplay: "+385 99 123 4567",
  phoneLink: "+385991234567",
  instagram: "https://instagram.com/danijelahair.studio",
  hero: {
    eyebrow: "Phone-first rezervacije",
    titleTop: "Salon u kojem",
    titleAccent: "boja",
    titleBottom: "sjaj i mir dolaze zajedno",
    description:
      "Danijela Hair Studio spaja ženstven, smiren ambijent i moderan pristup šišanju, njezi i kolorističkim transformacijama. Za termin je dovoljan jedan poziv."
  },
  stats: [
    { value: "45 min", label: "prosječan styling termin" },
    { value: "100%", label: "rezervacije telefonom" },
    { value: "Toplo", label: "iskustvo bez žurbe" }
  ],
  services: [
    {
      name: "Šišanje i fen frizura",
      price: "od 28 €",
      detail: "Precizno šišanje uz završni styling koji ostaje postojan i lagan."
    },
    {
      name: "Bojanje i gloss",
      price: "od 45 €",
      detail: "Dimenzionalne nijanse, sjaj i personalizirani tonovi za svaku teksturu kose."
    },
    {
      name: "Pramenovi i balayage",
      price: "od 80 €",
      detail: "Mekani prijelazi i prirodna svjetlost u kosi, bez teškog dojma."
    },
    {
      name: "Svečani styling",
      price: "od 35 €",
      detail: "Valovi, podignute frizure i elegantan finiš za posebne prilike."
    }
  ],
  benefits: [
    "Konzultacija prije svakog većeg zahvata kako bi rezultat odgovarao licu, stilu i ritmu života.",
    "Umirujuća atmosfera, meke teksture i fokus na ugodno iskustvo od ulaska do izlaska iz salona.",
    "Preporuka kućne njege i održavanja boje kako bi frizura dulje izgledala svježe."
  ],
  rituals: [
    {
      title: "Personaliziran plan",
      text: "Na početku definiramo cilj: više volumena, nježniji ton, osvježenje oblika ili potpuna promjena."
    },
    {
      title: "Nježna izvedba",
      text: "Svaki korak je miran, jasan i usmjeren na zdrav izgled kose, a ne samo kratkotrajan efekt."
    },
    {
      title: "Finiš koji traje",
      text: "Na kraju dobivate styling i praktične savjete kako održati oblik i sjaj i kod kuće."
    }
  ],
  gallery: [
    {
      src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&q=80&w=900",
      alt: "Elegantna frizura s mekim valovima"
    },
    {
      src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=900",
      alt: "Detalj ženskog hair stylinga u salonu"
    },
    {
      src: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=900",
      alt: "Koloristička transformacija i sjaj kose"
    }
  ],
  testimonials: [
    {
      name: "Marina",
      text: "Atmosfera je mirna i ugodna, a kosa mi i nakon nekoliko tjedana izgleda njegovano i oblikovano."
    },
    {
      name: "Ivana",
      text: "Dobila sam boju koja izgleda prirodno, mekano i puno skuplje nego što sam očekivala."
    },
    {
      name: "Petra",
      text: "Najviše mi znači što se ovdje stvarno sluša što želim i odmah se osjeti pažnja prema detalju."
    }
  ],
  hours: [
    { day: "Ponedjeljak - Petak", time: "09:00 - 19:00" },
    { day: "Subota", time: "09:00 - 14:00" },
    { day: "Nedjelja", time: "Zatvoreno" }
  ],
  contactNote: "Telefon i Instagram link možeš promijeniti u src/config/salon-data.ts."
};
