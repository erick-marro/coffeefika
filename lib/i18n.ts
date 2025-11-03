export const languages = {
  fi: { name: "Suomi", flag: "🇫🇮" },
  en: { name: "English", flag: "🇬🇧" },
  es: { name: "Español", flag: "🇪🇸" },
} as const

export type Language = keyof typeof languages

export const defaultLanguage: Language = "fi"

export const translations = {
  fi: {
    nav: {
      home: "Etusivu",
      catalog: "Katalogi",
      process: "Prosessi",
      about: "Meistä",
      contact: "Yhteydenotto",
    },
    home: {
      title: "Coffee Fika: Suora yhteys salvadorilaiseen kahviin Suomeen",
      description:
        "Yksinomainen B2B-alusta suomalaisille jakelijoille. Ilman välikäsiä, paremmat hinnat, varmennettu laatu.",
      ctaBrowse: "Selausta B2B-katalogi",
      ctaRegister: "Rekisteröi yritykseni",
      benefits: "Miksi valita meidät?",
      benefit1Title: "Suora kauppa",
      benefit1Desc: "Ilman välikäsiä, paremmat hinnat ja lähemmät suhteet tuottajiin",
      benefit2Title: "Varmennettu laatu",
      benefit2Desc: "84+ pisteen arviointi SCA-asteikolla. Kaikki kahvimme on maisteltu ja sertifioitu",
      benefit3Title: "Yksinkertaistettu logistiikka",
      benefit3Desc: "Suora toimitus Suomesta El Salvadoriin. Yksinkertaistetut ja turvalliset menettelyt",
      stats: "Markkinatilastot",
      stat1: "kg per capita kahvinkulutus Suomessa",
      stat2: "Salvadorilaisen kahvin tuonti Suomeen 2025",
      stat3: "Säästöt välikäsien poistolla",
      cta: "Oletko valmis yhdistämään premium-salvadorilaiseen kahviin?",
      ctaSubtitle: "Liity suomalaisiin jakelijoihin, jotka jo muuttavat kahvitarjontaansa",
      ctaBrowseCatalog: "Selaa katalogi",
    },
    catalog: {
      title: "B2B-katalogi",
      description: "Valitse täydellinen kahvi jakelijanasi. Edistyneet suodattimet löytääksesi ideaalisi.",
      filterRegion: "Alue",
      filterAltitude: "Korkeus",
      filterVarietal: "Lajike",
      filterProcessing: "Käsittely",
      filterScore: "Pisteytys",
      clearFilters: "Tyhjennä suodattimet",
      showing: "Näytetään",
      products: "tuotetta",
      tastingNotes: "Makupalkin huomautukset",
      requestSample: "Pyydä näyte",
      noResults: "Yksikään tuote ei vastaa suodattimia. Yritä säätää hakua.",
    },
    process: {
      title: "Prosessimme",
      description: "Salvadorilaisesta kahvitilalta suomalaiselle jakelijanasi, läpinäkyvä ja laadukkaampi prosessi",
      step1: "Tilojen valinta",
      step1Desc:
        "Käymme ja arvioimme salvadorilaisiin tuottajiin liittyvät tiukat laatu-, kestävyys- ja jäljitettävyyskriteerit.",
      step2: "Makumaistelun ja laadun valvonta",
      step2Desc: "Sertifioidut Q-arvioijamme maisttelevat jokaisen erän. Hyväksymme vain 84+ pisteitä SCA-asteikolla.",
      step3: "B2B-digitaalialusta",
      step3Desc:
        "Suomalaiset jakelijat pääsevät yksinomaisen katalogimme, luovat tilauksia ja pyytävät näytteitä ilman välikäsiä.",
      step4: "Integroitu logistiikka",
      step4Desc: "Koordinoimme konsolidoidut konttilähetykset, hallinnoimme kaikkea tulli- ja logistiikkaasiakirjaa.",
      step5: "Toimitus Suomeen",
      step5Desc: "Kahvi saapuu suoraan suomalaisille jakelijoille, valmiina markkinointia varten todistuksilla.",
      commitments: "Laatusitoumukset",
      commitment1: "100% jäljitettävyys",
      commitment1Desc: "Jokaisella kahvinjyväalla on tarina. Täydellinen dokumentaatio tilalta jakelupisteeseen.",
      commitment2: "84+ SCA pisteet",
      commitment2Desc: "Markkinoimme vain erikoiskahvia. Jokainen erä ylittää jäykät kansainväliset laatustandardit.",
      commitment3: "Kestävyys",
      commitment3Desc:
        "Työskentelemme tuottajien kanssa, jotka ovat sitoutuneet vastuullisiin agroforestry-käytäntöihin.",
      whyDifferent: "Miksi prosessimme on erilainen?",
      efficiency: "Tehokkuus",
      efficiencyDesc:
        "Eliminoimalla välikädet vähennämme kustannuksia ja aikoja. Suomalaiset jakelijat pääsevät parempiin hintoihin ilman laadun vaarantamista.",
      transparency: "Läpinäkyvyys",
      transparencyDesc:
        "Tiedämme tarkalleen, mistä jokainen kahvi tulee. Tilojen kuvat, tuottajien tarinat ja jokaisen sadon tiedot.",
      consistency: "Johdonmukaisuus",
      consistencyDesc:
        "Q Grader -maistelujamme tiimi takaa, että jokainen erä säilyttää korkeimmat standardit. Ei epämiellyttäviä yllätyksiä.",
      support: "Tuki",
      supportDesc:
        "Makuprofiilien konsultoinnista erikoistuneeseen logistiikkaan. Olemme jakelijan kanssa jokaisessa vaiheessa.",
    },
    about: {
      title: "Meistä",
      subtitle: "Kahden kahvikulttuuri yhdistävä tarina intohimolla ja erinomaisuudella",
      storyTitle: "Meidän tarinanne",
      storyPart1:
        "Coffee Fika syntyi intohimosta yhdistää kaksi kahvikulttuuria: salvadorilaisen kahvin huippuosaaminen ja Suomen sofistikoituneet markkinat.",
      storyPart2:
        'Ymmärrämme "fikan" ei pelkästään kahvitaukona, vaan laadun hetkenä, joka ansaitsee maailman parhaan kahvin. Se hetki, jossa keskustelu virtaa, johon maun voidaan maistella hitaasti, jossa elämää arvostetaan kupissa.',
      storyPart3:
        'Tavoitteemme on varmistaa, että jokainen suomalainen jakelija pääsee kahviin, joka ei vain täytä kansainvälisiä standardeja, vaan nostaa "fika"-kokemusta premium-tasolle. Ilman välikäsiä. Ilman kompromisseja. Vain puhdasta ja parasta kahvia.',
      values: "Meidän arvot",
      valueExcellence: "Huippuosaaminen",
      valueExcellenceDesc: "Vain paras. Erikoiskahvi varmennettu, tiukat prosessit, ei kompromisseja laadusta.",
      valueConnection: "Globaali yhteys",
      valueConnectionDesc:
        "Kahvikulttuuri yhdistää. Salvadorilaisen kahvin intohimo yhdistettynä Suomen markkinan kehittyneisyyteen.",
      valueSustainability: "Kestävyys",
      valueSustainabilityDesc:
        "Huolellisesti planeetta. Työskentelemme tuottajien kanssa, jotka sitoutuvat vastuullisiin agroforestry-käytäntöihin.",
      valueTransparency: "Läpinäkyvyys",
      valueTransparencyDesc: "Ei salaisuuksia. Kaikki tiedot alkuperästä, prosessista ja erittelyistä saatavissa.",
      team: "Tiimimme",
      ceoRole: "Toimitusjohtaja ja perustaja",
      ceoName: "María González",
      ceoBio:
        "Kahvinkaupan kansainvälinen erikoistunut 15+ vuotta kokemusta. Vizionääri, joka yhdistää amerikkalaisia ja eurooppalaisia markkinoita.",
      ceoExpertise: "Kansainvälinen kauppa",
      qualityRole: "Laadun johtaja",
      qualityName: "Carlos Rodríguez",
      qualityBio:
        "SCA-sertifioitu Q-arvioija. Maistanut yli 10 000 kahvinäytettä. Intohimoinen erinomaisuudelle jokainen kupissa.",
      qualityExpertise: "Makumaistelun ja laadun",
      logisticsRole: "Logistiikan johtaja",
      logisticsName: "Anna Virtanen",
      logisticsBio:
        "Asiantuntija EU-Amerikan logistiikasta. Takaaa turvallisen ja oikea-aikaisen toimitukset. Hallinnoi tullisuhteet sujuvasti.",
      logisticsExpertise: "Kansainvälinen logistiikka",
      whyPartner: "Miksi kumppani Coffee Fikan kanssa?",
      expertise: "Syvä asiantuntemus",
      expertiseDesc:
        "Tiimimme yhdistää vuosikymmeniä kokemusta kansainvälisestä kaupasta, erikoiskahvimaistelusta ja logistiikasta. Tiedämme tarkalleen, mitä Suomen markkinat tarvitsevat.",
      advantageTitle: "Kilpailuetu",
      advantageDesc:
        "Olemme ainoa alusta, joka yhdistää suoraan Suomen ja salvadorilaisia todennettuja tuottajia ilman välikäsiä, jotka nostavat kustannuksia.",
      contactCTA: "Kyselyt? Olemme täällä auttamassa",
      contactCTASubtitle:
        "Ota yhteyttä henkilökohtaiseen konsultaatioön kahviprofiilivaihtoehdoista, määristä ja jakelumahdollisuuksista",
      getInTouch: "Ota yhteyttä",
    },
    contact: {
      title: "Yhteydenotto",
      description: "Yhdistä tiimimme henkilökohtaiseen konsultaatiooon ja B2B-tilauksiin",
      email: "Sähköposti",
      phone: "Puhelin",
      finland: "Suomi",
      elSalvador: "El Salvador",
      hours: "Palvelun aika",
      locations: "Sijainnit",
      finlandLocation: "Suomi: Toimistot Helsingissä",
      salvadorLocation: "El Salvador: San Salvador - kahvialueen alue",
      registerDistributor: "Rekisteröi jakeluyhtiö",
      companyName: "Yrityksen nimi",
      country: "Maa",
      contactPerson: "Yhteyshenkilö",
      emailLabel: "Sähköposti",
      phone2: "Puhelin",
      annualVolume: "Arvioitu vuosimäärä (pussit)",
      preferredCoffee: "Ensisijainen kahvityyppi",
      additionalMessage: "Lisäviesti",
      acceptTerms: "Hyväksyn B2B-ehdot ja valtuutan Coffee Fikan ottavan yhteyttä",
      submitButton: "Lähetä pyyntö",
      formSuccess: "Kiitos! Viestisi on lähetetty onnistuneesti. Otamme sinuun pian yhteyttä.",
      faq: "Usein kysytyt kysymykset",
      faqQ1: "Mikä on vähimmäistilausmäärä?",
      faqA1:
        "Tarjoamme joustavuutta 100 pussista alkaen. Pienempiä määriä varten neuvomme konsolidoinnista muiden jakelijoiden kanssa.",
      faqQ2: "Kuinka kauan toimitus Suomeen kestää?",
      faqA2:
        "Tyypillisesti 4-6 viikkoa tilauksen vahvistuksesta. Tarjoamme säännöllisen reaaliaikaisen kontinseurannan.",
      faqQ3: "Voinko pyytää näytteitä ennen suurempia tilauksia?",
      faqA3: "Täysin. Tarjoamme makutuslaukkuja monella lajikkeella. Kustannus vähennetään ensimmäisestä tilauksesta.",
      faqQ4: "Mitä sertifikaatteja kahvilla on?",
      faqA4:
        "Kaikella kahvillamme on 84+ SCA-pisteytys, alkuperätodistukset, täydellinen jäljitettävyys ja valinnainen orgaaninen/oikeudenmukainen kauppa -sertifiointi saatavuuden mukaan.",
    },
    footer: {
      brand: "Suora yhteys salvadorilaisen kahvin ja Suomen markkinoiden välillä",
      navigation: "Siirtyminen",
      contact: "Yhteydenotto",
      hours: "Palvelun aika",
      copyright: "© 2025 Coffee Fika. Kaikki oikeudet pidätetään.",
    },
  },
  en: {
    nav: {
      home: "Home",
      catalog: "Catalog",
      process: "Process",
      about: "About",
      contact: "Contact",
    },
    home: {
      title: "Coffee Fika: Direct Connection Salvadoran Coffee-Finland",
      description:
        "Exclusive B2B platform for Finnish distributors. No intermediaries, better prices, verified quality.",
      ctaBrowse: "Browse B2B Catalog",
      ctaRegister: "Register My Company",
      benefits: "Why choose us?",
      benefit1Title: "Direct Trade",
      benefit1Desc: "No intermediaries, better prices and closer relationships with producers",
      benefit2Title: "Verified Quality",
      benefit2Desc: "84+ score on SCA scale. All our coffee is tasted and certified",
      benefit3Title: "Simplified Logistics",
      benefit3Desc: "Direct shipment Finland-El Salvador. Simplified and secure procedures",
      stats: "Market Statistics",
      stat1: "kg per capita coffee consumption in Finland",
      stat2: "Salvadoran coffee import to Finland 2025",
      stat3: "Savings from eliminating intermediaries",
      cta: "Ready to connect with premium Salvadoran coffee?",
      ctaSubtitle: "Join Finnish distributors already transforming their coffee offering",
      ctaBrowseCatalog: "Browse Catalog",
    },
    catalog: {
      title: "B2B Catalog",
      description: "Select the perfect coffee for your distributor. Advanced filters to find your ideal.",
      filterRegion: "Region",
      filterAltitude: "Altitude",
      filterVarietal: "Varietal",
      filterProcessing: "Processing",
      filterScore: "Score",
      clearFilters: "Clear Filters",
      showing: "Showing",
      products: "products",
      tastingNotes: "Tasting Notes",
      requestSample: "Request Sample",
      noResults: "No products match your filters. Try adjusting your search.",
    },
    process: {
      title: "Our Process",
      description: "From Salvadoran coffee farm to your Finnish distributor, transparent and quality-assured process",
      step1: "Farm Selection",
      step1Desc:
        "We visit and evaluate Salvadoran producers according to strict quality, sustainability, and traceability criteria.",
      step2: "Cupping and Quality Control",
      step2Desc: "Our certified Q Graders cup each batch. We only accept coffees scoring 84+ on the SCA scale.",
      step3: "B2B Digital Platform",
      step3Desc:
        "Finnish distributors access our exclusive catalog, create orders and request samples without intermediaries.",
      step4: "Integrated Logistics",
      step4Desc: "We coordinate consolidated container shipments, manage all customs and logistics documentation.",
      step5: "Delivery to Finland",
      step5Desc:
        "Coffee arrives directly to Finnish distributors, ready for commercialization with authenticity certificates.",
      commitments: "Quality Commitments",
      commitment1: "100% Traceability",
      commitment1Desc: "Every coffee bean has a story. Complete documentation from farm to distributor door.",
      commitment2: "84+ SCA Score",
      commitment2Desc:
        "We only commercialize specialty coffee. Every batch exceeds rigorous international quality standards.",
      commitment3: "Sustainability",
      commitment3Desc: "We work with producers committed to responsible agroforestry practices.",
      whyDifferent: "Why our process is different?",
      efficiency: "Efficiency",
      efficiencyDesc:
        "By eliminating intermediaries, we reduce costs and times. Finnish distributors access better prices without compromising quality.",
      transparency: "Transparency",
      transparencyDesc:
        "We know exactly where each coffee comes from. Farm photos, producer stories and data from each harvest.",
      consistency: "Consistency",
      consistencyDesc:
        "Our Q Grader cupping team ensures every batch maintains the highest standards. No unpleasant surprises.",
      support: "Support",
      supportDesc:
        "From flavor profile consultation to specialized logistics. We are with our distributors at every step.",
    },
    about: {
      title: "About Coffee Fika",
      subtitle: "The story of how we connect two coffee cultures through passion and excellence",
      storyTitle: "Our Story",
      storyPart1:
        "Coffee Fika is born from the passion to connect two coffee cultures: the excellence of Salvadoran coffee and the sophistication of the Finnish market.",
      storyPart2:
        'We understand "fika" not as a simple coffee break, but as a moment of quality that deserves the world\'s best coffee. That instant where conversation flows, where flavors are savored slowly, where life is appreciated in a cup.',
      storyPart3:
        'Our objective is to ensure that every Finnish distributor has access to coffee that not only meets international standards, but elevates the "fika" experience to a premium level. Without intermediaries. Without compromises. Only pure and excellent coffee.',
      values: "Our Values",
      valueExcellence: "Excellence",
      valueExcellenceDesc: "Only the best. Verified specialty coffee, rigorous processes, no compromises on quality.",
      valueConnection: "Global Connection",
      valueConnectionDesc:
        "Bridging cultures. Connecting the Salvadoran coffee passion with the sophistication of the Finnish market.",
      valueSustainability: "Sustainability",
      valueSustainabilityDesc:
        "We care for the planet. We work with producers committed to responsible agroforestry practices.",
      valueTransparency: "Transparency",
      valueTransparencyDesc:
        "No secrets. All information about origin, process and specifications of each batch available.",
      team: "Our Team",
      ceoRole: "CEO & Founder",
      ceoName: "María González",
      ceoBio:
        "International coffee trade specialist with 15+ years of experience. Visionary in connecting American and European markets.",
      ceoExpertise: "International Trade",
      qualityRole: "Head of Quality",
      qualityName: "Carlos Rodríguez",
      qualityBio:
        "Certified SCA Q Grader. Has cupped over 10,000 coffee samples. Passionate about excellence in every cup.",
      qualityExpertise: "Cupping & Quality",
      logisticsRole: "Logistics Manager",
      logisticsName: "Anna Virtanen",
      logisticsBio:
        "Expert in EU-America logistics. Ensures safe and on-time deliveries. Manages customs relationships with fluency.",
      logisticsExpertise: "International Logistics",
      whyPartner: "Why partner with Coffee Fika?",
      expertise: "Deep Expertise",
      expertiseDesc:
        "Our team combines decades of experience in international trade, specialty cupping and logistics. We know exactly what the Finnish market needs.",
      advantageTitle: "Competitive Advantage",
      advantageDesc:
        "We are the only platform directly connecting Finland with verified Salvadoran producers without intermediaries increasing costs.",
      contactCTA: "Questions? We're here to help",
      contactCTASubtitle:
        "Contact us for personalized consultation on coffee profiles, volumes and distribution options",
      getInTouch: "Get in Touch",
    },
    contact: {
      title: "Contact",
      description: "Connect with our team for personalized consultation and B2B orders",
      email: "Email",
      phone: "Phone",
      finland: "Finland",
      elSalvador: "El Salvador",
      hours: "Service Hours",
      locations: "Locations",
      finlandLocation: "Finland: Offices in Helsinki",
      salvadorLocation: "El Salvador: San Salvador - Coffee Zone Area",
      registerDistributor: "Register Your Distributor",
      companyName: "Company Name",
      country: "Country",
      contactPerson: "Contact Person",
      emailLabel: "Email",
      phone2: "Phone",
      annualVolume: "Estimated Annual Volume (bags)",
      preferredCoffee: "Preferred Coffee Type",
      additionalMessage: "Additional Message",
      acceptTerms: "I accept the B2B terms and authorize Coffee Fika to contact me",
      submitButton: "Send Request",
      formSuccess: "Thank you! Your message has been sent successfully. We will contact you soon.",
      faq: "Frequently Asked Questions",
      faqQ1: "What is the minimum order volume?",
      faqA1:
        "We offer flexibility for volumes starting from 100 bags. For smaller volumes, we advise on consolidation with other distributors.",
      faqQ2: "How long does delivery to Finland take?",
      faqA2: "Typically 4-6 weeks from order confirmation. We offer real-time container tracking.",
      faqQ3: "Can I request samples before making large orders?",
      faqA3:
        "Absolutely. We offer tasting packages with multiple varieties. The cost is deducted from the first order.",
      faqQ4: "What certifications does the coffee have?",
      faqA4:
        "All our coffee has 84+ SCA score, origin certificates, complete traceability and optional organic/FairTrade certification depending on availability.",
    },
    footer: {
      brand: "Direct connection between Salvadoran coffee and the Finnish market",
      navigation: "Navigation",
      contact: "Contact",
      hours: "Service Hours",
      copyright: "© 2025 Coffee Fika. All rights reserved.",
    },
  },
  es: {
    nav: {
      home: "Inicio",
      catalog: "Catálogo",
      process: "Proceso",
      about: "Nosotros",
      contact: "Contacto",
    },
    home: {
      title: "Coffee Fika: Conexión Directa Café Salvadoreño-Finlandia",
      description:
        "Plataforma B2B exclusiva para distribuidores finlandeses. Sin intermediarios, mejores precios, calidad verificada.",
      ctaBrowse: "Acceder a Catálogo B2B",
      ctaRegister: "Registrar Mi Empresa",
      benefits: "¿Por qué elegirnos?",
      benefit1Title: "Comercio Directo",
      benefit1Desc: "Sin intermediarios, mejores precios y relaciones más cercanas con productores",
      benefit2Title: "Calidad Verificada",
      benefit2Desc: "Puntuación 84+ puntos SCA. Todo nuestro café es catado y certificado",
      benefit3Title: "Logística Simplificada",
      benefit3Desc: "Envío directo Finlandia-El Salvador. Trámites simplificados y seguros",
      stats: "Estadísticas de Mercado",
      stat1: "kg de consumo per cápita en Finlandia",
      stat2: "Café salvadoreño importado a Finlandia 2025",
      stat3: "Ahorro en intermediarios",
      cta: "¿Listo para conectarte con café salvadoreño premium?",
      ctaSubtitle: "Únete a distribuidores finlandeses que ya están transformando su oferta de café",
      ctaBrowseCatalog: "Explorar Catálogo",
    },
    catalog: {
      title: "Catálogo B2B",
      description: "Selecciona el café perfecto para tu distribuidor. Filtros avanzados para encontrar tu ideal.",
      filterRegion: "Región",
      filterAltitude: "Altitud",
      filterVarietal: "Varietal",
      filterProcessing: "Procesamiento",
      filterScore: "Puntuación",
      clearFilters: "Limpiar Filtros",
      showing: "Mostrando",
      products: "productos",
      tastingNotes: "Notas de cata",
      requestSample: "Solicitar Muestra",
      noResults: "No hay productos que coincidan con tus filtros. Intenta ajustar tu búsqueda.",
    },
    process: {
      title: "Nuestro Proceso",
      description:
        "Desde la finca salvadoreña hasta tu distribuidor finlandés, un proceso transparente y de calidad garantizada",
      step1: "Selección de Fincas",
      step1Desc:
        "Visitamos y evaluamos productores salvadoreños según estrictos criterios de calidad, prácticas sostenibles y trazabilidad.",
      step2: "Catación y Control de Calidad",
      step2Desc:
        "Nuestros Q Graders certificados catan cada lote. Solo aceptamos cafés con puntuación 84+ en escala SCA.",
      step3: "Plataforma Digital B2B",
      step3Desc:
        "Los distribuidores finlandeses acceden a nuestro catálogo exclusivo, crean pedidos y solicitan muestras sin intermediarios.",
      step4: "Logística Integrada",
      step4Desc:
        "Coordinamos envíos en contenedores consolidados, gestionamos toda la documentación aduanal y logística.",
      step5: "Entrega en Finlandia",
      step5Desc:
        "El café llega directamente a los distribuidores finlandeses, listo para comercialización con certificados de autenticidad.",
      commitments: "Compromisos de Calidad",
      commitment1: "100% Trazabilidad",
      commitment1Desc:
        "Cada grano de café tiene una historia. Documentación completa desde finca hasta puerta del distribuidor.",
      commitment2: "Puntuación 84+ SCA",
      commitment2Desc:
        "Solo comercializamos café de especialidad. Cada lote supera rigurosos estándares de calidad internacionales.",
      commitment3: "Sostenibilidad",
      commitment3Desc: "Trabajamos con productores comprometidos con prácticas agroforestales responsables.",
      whyDifferent: "¿Por qué nuestro proceso es diferente?",
      efficiency: "Eficiencia",
      efficiencyDesc:
        "Al eliminar intermediarios, reducimos costos y tiempos. Los distribuidores finlandeses acceden a mejores precios sin comprometer calidad.",
      transparency: "Transparencia",
      transparencyDesc:
        "Sabemos exactamente de dónde viene cada café. Fotos de las fincas, historias de los productores y datos de cada cosecha.",
      consistency: "Consistencia",
      consistencyDesc:
        "Nuestro equipo de catadores Q Grader garantiza que cada lote mantiene los más altos estándares. Sin sorpresas desagradables.",
      support: "Soporte",
      supportDesc:
        "Desde consultoría sobre perfiles de sabor hasta logística especializada. Estamos con nuestros distribuidores en cada paso.",
    },
    about: {
      title: "Sobre Coffee Fika",
      subtitle: "La historia de cómo conectamos dos culturas cafetaleras a través de la pasión y la excelencia",
      storyTitle: "Nuestra Historia",
      storyPart1:
        "Coffee Fika nace de la pasión por conectar dos culturas cafetaleras: la excelencia del café salvadoreño y la sofisticación del mercado finlandés.",
      storyPart2:
        'Entendemos "fika" no como una simple pausa para tomar café, sino como un momento de calidad que merece el mejor café del mundo. Es ese instante donde la conversación fluye, donde los sabores se degustan lentamente, donde la vida se aprecia en taza.',
      storyPart3:
        'Nuestro objetivo es asegurar que cada distribuidor finlandés tenga acceso a café que no solo cumpla estándares internacionales, sino que eleve la experiencia de "fika" a un nivel premium. Sin intermediarios. Sin compromisos. Solo café puro y excelente.',
      values: "Nuestros Valores",
      valueExcellence: "Excelencia",
      valueExcellenceDesc:
        "Solo lo mejor. Café de especialidad verificado, procesos rigurosos, sin compromisos en calidad.",
      valueConnection: "Conexión Global",
      valueConnectionDesc:
        "Bridging cultures. Conectando la pasión cafetera salvadoreña con la sofisticación del mercado finlandés.",
      valueSustainability: "Sostenibilidad",
      valueSustainabilityDesc:
        "Cuidamos el planeta. Trabajamos con productores comprometidos con prácticas agroforestales responsables.",
      valueTransparency: "Transparencia",
      valueTransparencyDesc:
        "Sin secretos. Toda la información sobre origen, proceso y especificaciones de cada lote disponible.",
      team: "Nuestro Equipo",
      ceoRole: "CEO & Fundadora",
      ceoName: "María González",
      ceoBio:
        "Especialista en comercio internacional de café con 15+ años de experiencia. Visionaria en conectar mercados americanos con Europa.",
      ceoExpertise: "Comercio Internacional",
      qualityRole: "Head of Quality",
      qualityName: "Carlos Rodríguez",
      qualityBio:
        "Q Grader certificado SCA. Ha catado más de 10,000 muestras de café. Apasionado por la excelencia en cada taza.",
      qualityExpertise: "Catación & Calidad",
      logisticsRole: "Logistics Manager",
      logisticsName: "Anna Virtanen",
      logisticsBio:
        "Experta en logística EU-América. Garantiza entregas seguras y a tiempo. Maneja relaciones aduanales con fluidez.",
      logisticsExpertise: "Logística Internacional",
      whyPartner: "¿Por qué asociarse con Coffee Fika?",
      expertise: "Expertise Profundo",
      expertiseDesc:
        "Nuestro equipo combina décadas de experiencia en comercio internacional, catación de especialidad y logística. Sabemos exactamente qué necesita el mercado finlandés.",
      advantageTitle: "Ventaja Competitiva",
      advantageDesc:
        "Somos la única plataforma que conecta directamente Finlandia con productores salvadoreños verificados, sin intermediarios que aumenten costos.",
      contactCTA: "¿Preguntas? Estamos aquí para ayudarte",
      contactCTASubtitle:
        "Contáctanos para consultoría personalizada sobre perfiles de café, volúmenes y opciones de distribución",
      getInTouch: "Ponte en Contacto",
    },
    contact: {
      title: "Contacto",
      description: "Conéctate con nuestro equipo para consultoría personalizada y pedidos B2B",
      email: "Email",
      phone: "Teléfono",
      finland: "Finlandia",
      elSalvador: "El Salvador",
      hours: "Horario Atención",
      locations: "Ubicaciones",
      finlandLocation: "Finlandia: Oficinas en Helsinki",
      salvadorLocation: "El Salvador: San Salvador - Zona Cafetalera",
      registerDistributor: "Registra tu Distribuidora",
      companyName: "Nombre de la Empresa",
      country: "País",
      contactPerson: "Persona de Contacto",
      emailLabel: "Email",
      phone2: "Teléfono",
      annualVolume: "Volumen Anual Estimado (sacos)",
      preferredCoffee: "Tipo de Café Preferido",
      additionalMessage: "Mensaje Adicional",
      acceptTerms: "Acepto los términos B2B y autorizo contacto por parte de Coffee Fika",
      submitButton: "Enviar Solicitud",
      formSuccess: "¡Gracias! Tu mensaje ha sido enviado correctamente. Te contactaremos pronto.",
      faq: "Preguntas Frecuentes",
      faqQ1: "¿Cuál es el volumen mínimo de pedido?",
      faqA1:
        "Ofrecemos flexibilidad para volúmenes desde 100 sacos. Para volúmenes pequeños, asesoramos sobre consolidación con otros distribuidores.",
      faqQ2: "¿Cuánto tiempo tarda la entrega a Finlandia?",
      faqA2:
        "Típicamente 4-6 semanas desde confirmación del pedido. Ofrecemos seguimiento en tiempo real del contenedor.",
      faqQ3: "¿Puedo solicitar muestras antes de hacer pedidos grandes?",
      faqA3:
        "Absolutamente. Ofrecemos paquetes de degustación con múltiples variedades. El costo se descuenta del primer pedido.",
      faqQ4: "¿Qué certificaciones tiene el café?",
      faqA4:
        "Todo nuestro café cuenta con puntuación SCA 84+, certificados de origen, trazabilidad completa y opciones de certificación orgánica/FairTrade según disponibilidad.",
    },
    footer: {
      brand: "Conexión directa entre el café salvadoreño y el mercado finlandés",
      navigation: "Navegación",
      contact: "Contacto",
      hours: "Horarios",
      copyright: "© 2025 Coffee Fika. Todos los derechos reservados.",
    },
  },
} as const

export function getTranslation(lang: Language, path: string, defaultValue = "") {
  const keys = path.split(".")
  let value: any = translations[lang]

  for (const key of keys) {
    value = value?.[key]
  }

  return value || defaultValue
}
