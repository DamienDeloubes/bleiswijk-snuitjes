const diensten = [
  {
    naam: "Uitlaten (30 minuten)",
    omschrijving:
      "Individuele wandeling zonder groepen, afgestemd op jouw hond.",
    afbeelding:
      "/images/gallery/oppashond-wordt-uitgelaten-terwijl-hij-stok-in-zijn-mond-heeft.jpg",
    toonKlok: true,
    doordeweeks: "€15,00",
    weekend: "€18,00",
  },
  {
    naam: "Uitlaten (60 minuten)",
    omschrijving: "Lange, rustige wandeling met extra tijd en aandacht.",
    afbeelding: "/images/gallery/oppashond-pommeraan-wordt-uitgelaten.jpg",
    toonKlok: true,
    doordeweeks: "€22,00",
    weekend: "€25,00",
  },
  {
    naam: "Dagopvang",
    omschrijving: "Persoonlijke 1-op-1 opvang overdag in huiselijke sfeer.",
    afbeelding: "/images/service/oppashond-wordt-overdag-uitgelaten.jpg",
    toonKlok: false,
    doordeweeks: "€25,00",
    weekend: "€30,00",
  },
  {
    naam: "Logeren (per nacht)",
    omschrijving: "Overnachting met volledige aandacht en vaste routines.",
    afbeelding: "/images/service/oppashond-ligt-te-slapen.jpg",
    toonKlok: false,
    doordeweeks: "€30,00",
    weekend: "€35,00",
  },
];

const periodes = [
  { titel: "Doordeweeks", tarief: "doordeweeks" },
  { titel: "Weekend", tarief: "weekend" },
] as const;

export const PrijzenLijst = () => {
  return (
    <section
      className="service_section bg_gray section_space_lg"
      style={{ backgroundImage: "url(images/shape/shape_paws_bg_2.svg)" }}
    >
      <div className="container">
        <div className="section_title text-center mb-2">
          <div className="row justify-content-center">
            <div className="col col-lg-5">
              <h2 className="title_text">
                <span className="sub_title">Eerlijke prijzen</span>
                Diensten & tarieven
              </h2>
              <p className="mb-0">
                Kies voor losse momenten of een strippenkaart. Zo is er altijd
                een optie die past bij jouw planning en jouw hond.
              </p>
            </div>
          </div>
        </div>

        <div className="row">
          {periodes.map(({ titel, tarief }) => (
            <div className="col col-lg-6" key={tarief}>
              <h3>{titel}</h3>
              <div className="services_price_items_wrap">
                {diensten.map((dienst) => (
                  <div className="service_price_item" key={dienst.naam}>
                    <div className="item_image">
                      <img src={dienst.afbeelding} alt={dienst.naam} />
                    </div>
                    <div className="item_content">
                      <div className="d-flex justify-content-between align-items-center">
                        <div className="service_time">
                          {dienst.toonKlok && <i className="fas fa-clock"></i>}
                          {dienst.naam}
                        </div>
                        <div className="item_price">
                          <span>{dienst[tarief]}</span>
                        </div>
                      </div>
                      <h3 className="item_title mb-0">{dienst.omschrijving}</h3>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
