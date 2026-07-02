document.documentElement.classList.add("js");

const projects = [

  {
    id: "dior-catalogue",
    number: "01",
    title: "Dior Beauty Interactive Catalogue",
    category: "Luxury editorial / Interactive PDF",
    type: "layout",
    description: "Interaktywny katalog beauty zaprojektowany jako projekt studencki - połączenie luksusowego layoutu, produktowego storytellingu i nawigacji jak w digital experience.",
    cover: "img/dior-hero-laptop.jpg",
    meta: ["Student concept", "Interactive PDF", "1920 × 1080 px", "InDesign / Photoshop / Illustrator"],
    links: [
      { label: "Zobacz publikację online", url: "https://indd.adobe.com/view/5b8898a3-0e0f-4fd7-bf8c-5f5ba69a9bc8" }
    ],
    sections: [
      {
        title: "Project overview",
        text: "Projekt powstał jako interaktywny katalog kosmetyków w estetyce luxury beauty. Celem było stworzenie doświadczenia bliższego cyfrowej prezentacji marki niż klasycznemu PDF-owi: z ekranem startowym, nawigacją, podziałem na kategorie, produktowymi kartami i sekcją kontaktową. Projekt jest koncepcją edukacyjną i nie jest oficjalną współpracą z marką Dior.",
        layout: "fit",
        images: [
          { src: "img/dior-hero-laptop.jpg", caption: "Hero mockup katalogu - ekran startowy w formie luksusowej prezentacji digital." }
        ]
      },
      {
        title: "Opening screen & navigation",
        text: "Pierwsze ekrany budują charakter katalogu: jasne tło, produktowe kadry, editorialowa typografia i prosta nawigacja. Użytkownik może rozpocząć przeglądanie katalogu lub przejść do wybranych kategorii produktów.",
        layout: "duo",
        images: [
          { src: "img/dior-cover.jpg", caption: "Ekran otwierający katalog z CTA „Rozpocznij”." },
          { src: "img/dior-category.jpg", caption: "Wybór kategorii: zapachy, makijaż i pielęgnacja." }
        ]
      },
      {
        title: "Product storytelling",
        text: "Strony produktowe zostały zaprojektowane jak premium editorial: duży produkt, spokojna kompozycja, opis, ikony cech i wyraźny przycisk CTA. Dzięki temu katalog nie jest tylko listą produktów, ale prowadzi odbiorcę przez kolekcję i jej atmosferę.",
        layout: "duo",
        images: [
          { src: "img/dior-miss-dior.jpg", caption: "Strona produktu Miss Dior z ikonami nut zapachowych." },
          { src: "img/dior-rouge.jpg", caption: "Strona produktu Rouge Dior z ikonami benefitów makijażowych." },
          { src: "img/dior-prestige.jpg", caption: "Strona pielęgnacji Dior Prestige - układ łączący obraz produktu z opisem." },
          { src: "img/dior-fragrance-collection.jpg", caption: "Sekcja kolekcji zapachów - produktowy storytelling i CTA." }
        ]
      },
      {
        title: "Interactive details",
        text: "W projekcie pojawiają się interakcje: przyciski nawigacyjne, przejścia między stronami, powiększenie produktu, przyciski odkrywania produktów, QR i prosty formularz kontaktowy. Całość została przygotowana jako interaktywny PDF / publikacja online.",
        layout: "duo",
        images: [
          { src: "img/dior-zoom.jpg", caption: "Widok powiększenia zdjęcia produktu jako element interaktywny." },
          { src: "img/dior-contact.jpg", caption: "Strona końcowa z formularzem, QR i komunikacją kontaktową." }
        ]
      },
      {
        title: "Design focus",
        text: "Najważniejsze obszary projektu: hierarchia typografii, rytm ekranów, spójna nawigacja, luksusowy klimat, praca z ikonami i prezentacją produktów. Projekt pokazuje mój kierunek w stronę brand & digital design: katalog, layout, interaktywność i digital experience w jednym systemie.",
        layout: "fit",
        images: [
          { src: "img/dior-cover.jpg", caption: "Finalny kierunek wizualny: jasny luksus, editorialowa typografia i dopracowany produktowy layout." }
        ]
      }
    ]
  },
  {
    id: "cv",
    number: "02",
    title: "Kreatywne CV",
    category: "Personal branding",
    type: "branding",
    description: "Projekt CV jako element osobistej identyfikacji wizualnej.",
    cover: "img/cv.jpg",
    sections: [
      {
        title: "Projekt CV",
        text: "CV zostało zaprojektowane jako wizytówka graficzna - czytelna, uporządkowana i dopasowana do charakteru portfolio.",
        layout: "fit",
        images: [
          { src: "img/cv.jpg", caption: "Kreatywne CV - projekt osobistej identyfikacji wizualnej." }
        ]
      }
    ]
  },
  {
    id: "newgens",
    number: "03",
    title: "New Gens Music",
    category: "Identyfikacja wizualna",
    type: "branding",
    description: "Branding wydarzenia muzycznego oparty na energii sceny, świetle i dynamicznej kolorystyce.",
    cover: "img/newgens1.jpg",
    sections: [
      {
        title: "System wizualny",
        text: "Projekt prowadzony plansza po planszy, żeby zachować charakter prezentacji case study i pokazać pełny system wizualny.",
        layout: "newgens",
        images: [
          { src: "img/newgens1.jpg", caption: "Główna prezentacja logo i wariantów kolorystycznych New Gens Music." },
          { src: "img/newgens2.jpg", caption: "Kolorystyka i charakter systemu." },
          { src: "img/newgens3.jpg", caption: "Plakat finałowy w wersji chłodnej." },
          { src: "img/newgens4.jpg", caption: "Plakat finałowy w wersji energetycznej." },
          { src: "img/newgens5.jpg", caption: "Plakat finałowy w wersji intensywnej." },
          { src: "img/newgens6.jpg", caption: "Zestaw wariantów plakatu." }
        ]
      }
    ]
  },
  {
    id: "freeway",
    number: "04",
    title: "Freeway",
    category: "Branding produktu",
    type: "branding",
    description: "Identyfikacja marki aparatów fotograficznych z prezentacją produktu, logo i opakowania.",
    cover: "img/freeway1.jpg",
    sections: [
      {
        title: "Prezentacja marki",
        text: "Ciemne tło, fioletowe światło i kontrastowe logo budują technologiczny klimat marki.",
        layout: "duo",
        images: [
          { src: "img/freeway1.jpg", caption: "Główna prezentacja marki Freeway z aparatem, metką i opakowaniem." },
          { src: "img/freeway2.jpg", caption: "Rozszerzona plansza prezentująca elementy identyfikacji." }
        ]
      }
    ]
  },
  {
    id: "osada",
    number: "05",
    title: "Plakat na półkolonie jeździeckie",
    category: "Projekt plakatu",
    type: "print",
    description: "Plakat promujący letni wypoczynek dla dzieci i młodzieży.",
    cover: "img/osada1.jpg",
    sections: [
      {
        title: "Plakat i zastosowania",
        text: "Projekt został przygotowany tak, żeby był czytelny, lekki i atrakcyjny dla odbiorców.",
        layout: "duo",
        images: [
          { src: "img/osada1.jpg", caption: "Główna wersja plakatu na półkolonie jeździeckie." },
          { src: "img/osada2.jpg", caption: "Drugi wariant projektu z inną kompozycją zdjęć." },
          { src: "img/osadamockup1.jpg", caption: "Mockup plakatu w przestrzeni." },
          { src: "img/osadamockup2.jpg", caption: "Prezentacja plakatu w formie materiału promocyjnego." }
        ]
      }
    ]
  },
  {
    id: "magazyn",
    number: "06",
    title: "Magazyn kulinarny",
    category: "Editorial design",
    type: "layout",
    description: "Layout magazynu inspirowany kuchnią włoską, fotografią kulinarną i rytmem składu.",
    cover: "img/magazyn1.jpg",
    sections: [
      {
        title: "Layout publikacji",
        text: "Projekt magazynu opiera się na pracy z fotografią, hierarchią tekstu i kompozycją rozkładówek.",
        layout: "duo",
        images: [
          { src: "img/magazyn1.jpg", caption: "Okładka magazynu kulinarnego." },
          { src: "img/magazyn2.jpg", caption: "Rozkładówka z sekcją o pizzy." },
          { src: "img/magazyn3.jpg", caption: "Strona z opisem składników kuchni włoskiej." },
          { src: "img/magazyn4.jpg", caption: "Rozkładówka z deserem miesiąca." },
          { src: "img/magazynmockup1.jpg", caption: "Mockup magazynu - prezentacja okładki." },
          { src: "img/magazynmockup2.jpg", caption: "Mockup rozkładówki." },
          { src: "img/magazynmockup3.jpg", caption: "Dodatkowa prezentacja layoutu." },
          { src: "img/magazynmockup4.jpg", caption: "Zestaw stron magazynu." }
        ]
      }
    ]
  },
  {
    id: "ilustracje",
    number: "07",
    title: "Ilustracje cyfrowe",
    category: "Illustration",
    type: "illustration",
    description: "Zbiór ilustracji cyfrowych, mockupów i zastosowań graficznych.",
    cover: "img/jamnik.jpg",
    sections: [
      {
        title: "Jamnik",
        text: "Ilustracja do wiersza dla dzieci. Kompozycja łączy tekst, postać i elementy przyrody w lekkim książkowym stylu.",
        layout: "fit",
        images: [
          { src: "img/jamnik.jpg", caption: "Ilustracja do wiersza - jamnik w szuwarach." }
        ]
      },
      {
        title: "Lemonek",
        text: "Seria obejmuje ilustrację myszki, mockup okładki książki, projekt opakowania i wizualizację produktu.",
        layout: "duo",
        images: [
          { src: "img/lemonek1.jpg", caption: "Ilustracja cyfrowa myszki Lemonek." },
          { src: "img/lemonek2.jpg", caption: "Mockup okładki książki." },
          { src: "img/lemonek3.jpg", caption: "Dieline opakowania herbaty dla dzieci." },
          { src: "img/lemonek4.jpg", caption: "Mockup 3D opakowania z metką." }
        ]
      },
      {
        title: "Stitch",
        text: "Dwie wersje kolorystyczne ilustracji oraz mockup pokazujący zastosowanie grafiki na produkcie.",
        layout: "duo",
        images: [
          { src: "img/stitch1.jpg", caption: "Wersja fioletowa ilustracji." },
          { src: "img/stitch2.jpg", caption: "Wersja zielona ilustracji." },
          { src: "img/stitch3.jpg", caption: "Mockup poduszki z ilustracją." }
        ]
      },
      {
        title: "Para przy aucie",
        text: "Personalizowana ilustracja w klimacie plakatu filmowego oraz gotowy produkt z wykorzystaniem grafiki.",
        layout: "duo",
        images: [
          { src: "img/paraauto1.jpg", caption: "Ilustracja personalizowana z autem." },
          { src: "img/paraauto2.jpg", caption: "Zastosowanie ilustracji w gotowym produkcie." }
        ]
      },
      {
        title: "Autobus",
        text: "Ilustracja autobusu w górskim krajobrazie oraz mockup okładki z tym motywem.",
        layout: "duo",
        images: [
          { src: "img/autobus1.jpg", caption: "Ilustracja autobusu na tle gór." },
          { src: "img/autobus2.jpg", caption: "Mockup okładki z ilustracją autobusu." }
        ]
      },
      {
        title: "Dodatkowe ilustracje",
        text: "Pojedyncze prace pokazujące różne sposoby pracy z kolorem, światłem i kompozycją.",
        layout: "duo",
        images: [
          { src: "img/extra1.jpg", caption: "Ilustracja owoców w stylu szkicowo-kolorystycznym." },
          { src: "img/extra2.jpg", caption: "Świąteczna ilustracja postaci z prezentem." },
          { src: "img/extra3.jpg", caption: "Ilustracja produktowa z mocnym światłem i kolorem." }
        ]
      }
    ]
  }
];

const serviceProcess = [
  { number: "01", title: "Brief", text: "Ustalamy cel, odbiorców, zakres i klimat wizualny projektu." },
  { number: "02", title: "Kierunek", text: "Przygotowuję koncepcję oraz spójny kierunek estetyczny." },
  { number: "03", title: "Projekt", text: "Rozwijam wybrany pomysł i dopracowuję wszystkie elementy." },
  { number: "04", title: "Finalizacja", text: "Przekazuję uporządkowane pliki i materiały gotowe do użycia." }
];

const productProcess = [
  { number: "01", title: "Wybór", text: "Wybierasz produkt i opisujesz, czego potrzebujesz." },
  { number: "02", title: "Personalizacja", text: "Ustalamy treści, kolorystykę, format i najważniejsze detale." },
  { number: "03", title: "Realizacja", text: "Tworzę projekt i przedstawiam go w czytelnej prezentacji." },
  { number: "04", title: "Gotowy plik", text: "Otrzymujesz finalne materiały dopasowane do zastosowania." }
];

const offers = [
  {
    id: "identyfikacja-wizualna",
    title: "Identyfikacja wizualna",
    category: "branding",
    categoryLabel: "Branding",
    image: "img/newgens1.jpg",
    format: "System marki",
    description: "Logo, kolorystyka, typografia i spójny język wizualny dla marki lub wydarzenia.",
    forWho: "Dla nowych marek oraz firm, które chcą uporządkować lub odświeżyć swój wizerunek.",
    included: ["Kierunek kreatywny", "Logo i jego warianty", "Paleta kolorów i typografia", "Podstawowe zasady stosowania"],
    projectId: "newgens"
  },
  {
    id: "branding-produktu",
    title: "Branding produktu",
    category: "branding",
    categoryLabel: "Branding",
    image: "img/freeway1.jpg",
    format: "Produkt + komunikacja",
    description: "Charakter produktu, opakowanie, oznaczenia i materiały wspierające jego prezentację.",
    forWho: "Dla marek wprowadzających nowy produkt albo rozwijających istniejącą linię.",
    included: ["Kierunek wizualny produktu", "Projekt etykiety lub opakowania", "Elementy komunikacji", "Mockupy prezentacyjne"],
    projectId: "freeway"
  },
  {
    id: "plakat-i-promocja",
    title: "Plakat i materiały promocyjne",
    category: "print",
    categoryLabel: "Druk",
    image: "img/osada1.jpg",
    format: "Print + digital",
    description: "Plakaty, ulotki i grafiki informacyjne przygotowane do druku oraz internetu.",
    forWho: "Dla wydarzeń, lokalnych marek, kampanii i projektów potrzebujących wyrazistego komunikatu.",
    included: ["Główny projekt plakatu", "Hierarchia treści", "Wersje do druku", "Formaty do publikacji online"],
    projectId: "osada"
  },
  {
    id: "layout-publikacji",
    title: "Layout publikacji",
    category: "layout",
    categoryLabel: "Layout",
    image: "img/magazyn1.jpg",
    format: "Editorial design",
    description: "Skład magazynów, katalogów i publikacji z dbałością o rytm, marginesy i hierarchię.",
    forWho: "Dla osób i marek, które chcą przedstawić większą ilość treści w spójnej, atrakcyjnej formie.",
    included: ["System siatki i marginesów", "Hierarchia typograficzna", "Projekt kluczowych stron", "Przygotowanie spójnego layoutu"],
    projectId: "magazyn"
  },
  {
    id: "ilustracja-cyfrowa",
    title: "Ilustracja cyfrowa",
    category: "illustration",
    categoryLabel: "Ilustracja",
    image: "img/jamnik.jpg",
    format: "Autorska grafika",
    description: "Ilustracje do książek, produktów, prezentów i komunikacji wizualnej.",
    forWho: "Dla wydawnictw, marek i osób prywatnych poszukujących indywidualnego stylu ilustracyjnego.",
    included: ["Szkic i kompozycja", "Dobór kolorystyki", "Finalna ilustracja", "Pliki dopasowane do zastosowania"],
    projectId: "ilustracje"
  },
  {
    id: "mockupy-i-prezentacje",
    title: "Mockupy i prezentacje",
    category: "print",
    categoryLabel: "Prezentacja",
    image: "img/lemonek2.jpg",
    format: "Digital showcase",
    description: "Pokazanie projektu w kontekście produktu, opakowania, publikacji lub social mediów.",
    forWho: "Dla projektów, które potrzebują profesjonalnego portfolio, case study lub prezentacji dla klienta.",
    included: ["Dobór scen i mockupów", "Spójny rytm prezentacji", "Opis i kolejność materiałów", "Gotowe plansze prezentacyjne"],
    projectId: "ilustracje"
  }
];

const products = [
  {
    id: "pakiet-identyfikacji",
    title: "Identyfikacja wizualna marki",
    category: "branding",
    categoryLabel: "Branding",
    image: "img/newgens1.jpg",
    format: "Rozbudowany pakiet",
    description: "Kompletny wizualny start marki: logo, kolorystyka, typografia i zasady komunikacji.",
    forWho: "Dla nowej marki, wydarzenia lub projektu, który potrzebuje spójnego i rozpoznawalnego wizerunku.",
    included: ["Logo główne i warianty", "Paleta kolorystyczna", "Dobór typografii", "Mini przewodnik po marce"],
    projectId: "newgens"
  },
  {
    id: "mini-branding",
    title: "Mini branding",
    category: "branding",
    categoryLabel: "Branding",
    image: "img/freeway1.jpg",
    format: "Kompaktowy pakiet",
    description: "Logo, kolorystyka i podstawowa prezentacja marki w lekkiej, uporządkowanej formie.",
    forWho: "Dla małych marek i projektów osobistych, które chcą zacząć od najważniejszych elementów.",
    included: ["Logo i prosty wariant", "Podstawowa paleta kolorów", "Dobór fontów", "Plansza prezentująca kierunek"],
    projectId: "freeway"
  },
  {
    id: "plakat-personalizowany",
    title: "Plakat personalizowany",
    category: "print",
    categoryLabel: "Druk",
    image: "img/osada1.jpg",
    format: "Projekt do druku",
    description: "Autorski plakat dekoracyjny albo promocyjny przygotowany pod konkretny temat.",
    forWho: "Dla wydarzeń, wnętrz i osób szukających projektu stworzonego specjalnie dla nich.",
    included: ["Indywidualna kompozycja", "Typografia i kolorystyka", "Plik wysokiej jakości", "Wersja dopasowana do formatu"],
    projectId: "osada"
  },
  {
    id: "okladka-publikacja",
    title: "Okładka / publikacja",
    category: "print",
    categoryLabel: "Editorial",
    image: "img/magazyn1.jpg",
    format: "Okładka lub layout",
    description: "Projekt okładki, rozkładówki albo krótkiej publikacji z czytelną hierarchią treści.",
    forWho: "Dla autorów, małych wydawnictw i marek przygotowujących materiał drukowany lub cyfrowy.",
    included: ["Koncepcja wizualna", "Projekt okładki lub stron", "Dobór typografii", "Pliki do wybranego zastosowania"],
    projectId: "magazyn"
  },
  {
    id: "opakowanie-etykieta",
    title: "Opakowanie / etykieta",
    category: "print",
    categoryLabel: "Packaging",
    image: "img/lemonek4.jpg",
    format: "Projekt produktu",
    description: "Etykieta, pudełko albo wizualna oprawa produktu dopasowana do charakteru marki.",
    forWho: "Dla rękodzielników i małych marek, które chcą profesjonalnie zaprezentować swój produkt.",
    included: ["Kierunek stylistyczny", "Projekt frontu i kluczowych boków", "Układ informacji", "Mockup prezentacyjny"],
    projectId: "ilustracje"
  },
  {
    id: "ilustracja-personalizowana",
    title: "Personalizowana ilustracja",
    category: "illustration",
    categoryLabel: "Ilustracja",
    image: "img/paraauto1.jpg",
    format: "Projekt na zamówienie",
    description: "Ilustracja osoby, pary, miejsca lub ważnej historii przygotowana jako wyjątkowy prezent.",
    forWho: "Dla osób, które chcą zachować wspomnienie w autorskiej, dopracowanej formie wizualnej.",
    included: ["Indywidualny pomysł", "Szkic kompozycji", "Finalna ilustracja kolorystyczna", "Plik do druku lub publikacji"],
    projectId: "ilustracje"
  }
];

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");
const progress = document.getElementById("progress");
const topBtn = document.getElementById("topBtn");

if (menuBtn && nav) {
  const setMenuState = (isOpen) => {
    nav.classList.toggle("open", isOpen);
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  };

  menuBtn.addEventListener("click", () => {
    setMenuState(!nav.classList.contains("open"));
  });

  document.addEventListener("click", (event) => {
    if (!nav.contains(event.target) && !menuBtn.contains(event.target)) {
      setMenuState(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      setMenuState(false);
      menuBtn.focus();
    }
  });
}

const currentPage = window.location.pathname.split("/").pop() || "index.html";
document.querySelectorAll("#nav a").forEach((link) => {
  const linkPage = link.getAttribute("href");
  const isProjectDetail = currentPage === "projekt.html" && linkPage === "projekty.html";
  const isProductDetail = currentPage === "produkt.html" && linkPage === "produkty.html";
  const isServiceDetail = currentPage === "usluga.html" && linkPage === "oferta.html";

  if (linkPage === currentPage || isProjectDetail || isProductDetail || isServiceDetail) {
    link.setAttribute("aria-current", "page");
  }
});

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  const percent = height > 0 ? (scrollTop / height) * 100 : 0;

  if (progress) progress.style.width = percent + "%";
  if (topBtn) topBtn.classList.toggle("show", scrollTop > 500);

  revealOnScroll();
});

if (topBtn) {
  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function revealOnScroll() {
  const elements = document.querySelectorAll(".reveal");

  elements.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (top < windowHeight * 1.06) {
      el.classList.add("visible");
    }
  });
}

window.addEventListener("load", revealOnScroll);
setTimeout(revealOnScroll, 200);

function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "project-card reveal";
  card.setAttribute("role", "link");
  card.setAttribute("tabindex", "0");

  card.addEventListener("click", () => {
    window.location.href = `projekt.html?id=${project.id}`;
  });

  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      window.location.href = `projekt.html?id=${project.id}`;
    }
  });

  card.innerHTML = `
    <div class="project-copy">
      <span>${project.number} / ${project.category}</span>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <strong>Zobacz projekt</strong>
    </div>

    <div class="project-image">
      <img loading="lazy" src="${project.cover}" alt="${project.title}">
    </div>
  `;

  return card;
}

const homeProjects = document.getElementById("homeProjects");
if (homeProjects) {
  projects.forEach((project) => {
    homeProjects.appendChild(createProjectCard(project));
  });
  revealOnScroll();
}

const projectsGrid = document.getElementById("projectsGrid");
if (projectsGrid) {
  projects.forEach((project) => {
    projectsGrid.appendChild(createProjectCard(project));
  });
  revealOnScroll();
}

const projectDetail = document.getElementById("projectDetail");

if (projectDetail) {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id") || "newgens";
  const project = projects.find((item) => item.id === id);

  if (!project) {
    projectDetail.innerHTML = `
      <div class="detail-head reveal">
        <p class="label">Portfolio</p>
        <h1>Nie znaleziono projektu</h1>
        <p>Wróć do listy projektów i wybierz realizację ponownie.</p>
      </div>
    `;
  } else {
    document.title = `${project.title} - Maria Domasat`;

    const sectionsHTML = project.sections.map((section) => {
      let wrapperClass = "image-stack";

      if (section.layout === "fit") wrapperClass = "image-fit";
      if (section.layout === "duo") wrapperClass = "image-duo";
      if (section.layout === "trio") wrapperClass = "image-trio";
      if (section.layout === "newgens") wrapperClass = "image-stack newgens-flow";

      const imagesHTML = section.images.map((image) => {
        return `
          <figure class="image-card reveal">
            <img loading="lazy" src="${image.src}" alt="${image.caption}" class="open-image" tabindex="0" role="button" aria-label="Powiększ: ${image.caption}">
            <figcaption>${image.caption}</figcaption>
          </figure>
        `;
      }).join("");

      return `
        <section class="detail-block reveal">
          <h2>${section.title}</h2>
          <p>${section.text}</p>
          <div class="${wrapperClass}">
            ${imagesHTML}
          </div>
        </section>
      `;
    }).join("");

    const metaHTML = project.meta ? `
      <div class="detail-meta reveal">
        ${project.meta.map((item) => `<span>${item}</span>`).join("")}
      </div>
    ` : "";

    const linksHTML = project.links ? `
      <div class="detail-actions reveal">
        ${project.links.map((link) => `<a href="${link.url}" target="_blank" rel="noopener">${link.label}</a>`).join("")}
      </div>
    ` : "";

    projectDetail.innerHTML = `
      <div class="detail-head reveal">
        <p class="label">${project.number} / ${project.category}</p>
        <h1>${project.title}</h1>
        <p>${project.description}</p>
        ${metaHTML}
        ${linksHTML}
      </div>
      ${sectionsHTML}
    `;
  }

  revealOnScroll();
}

function renderCards(containerId, data, filterAttr, cardClass, detailPage) {
  const container = document.getElementById(containerId);
  if (!container) return;

  function render(filter) {
    container.innerHTML = "";

    data
      .filter((item) => filter === "all" || item.category === filter)
      .forEach((item, index) => {
        const card = document.createElement("a");
        card.className = `${cardClass} reveal`;
        card.href = `${detailPage}?id=${item.id}`;

        card.innerHTML = `
          <div class="commerce-card-media">
            <img loading="lazy" src="${item.image}" alt="${item.title}">
            <span class="commerce-card-number">${String(index + 1).padStart(2, "0")}</span>
          </div>
          <div class="commerce-card-body">
            <div class="commerce-card-meta">
              <span>${item.categoryLabel}</span>
              <span>${item.format}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <strong>Zobacz szczegóły <span aria-hidden="true">↗</span></strong>
          </div>
        `;

        container.appendChild(card);
      });

    revealOnScroll();
  }

  render("all");

  document.querySelectorAll(`[${filterAttr}]`).forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(`[${filterAttr}]`).forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      render(button.getAttribute(filterAttr));
    });
  });
}

renderCards("offerList", offers, "data-filter", "offer-card", "usluga.html");
renderCards("productsList", products, "data-product-filter", "product-card", "produkt.html");

function renderCommerceDetail(containerId, data, options) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const params = new URLSearchParams(window.location.search);
  const item = data.find((entry) => entry.id === params.get("id"));

  if (!item) {
    container.innerHTML = `
      <div class="commercial-empty reveal">
        <p class="label">${options.kind}</p>
        <h1>Nie znaleziono tej strony</h1>
        <p>Wróć do listy i wybierz jedną z dostępnych propozycji.</p>
        <a class="btn btn-main" href="${options.listPage}">${options.backLabel}</a>
      </div>
    `;
    revealOnScroll();
    return;
  }

  document.title = `${item.title} - Maria Domasat`;

  const includedHTML = item.included
    .map((entry, index) => `
      <li>
        <span>${String(index + 1).padStart(2, "0")}</span>
        <p>${entry}</p>
      </li>
    `)
    .join("");

  const processHTML = options.process
    .map((step) => `
      <article class="process-card">
        <span>${step.number}</span>
        <h3>${step.title}</h3>
        <p>${step.text}</p>
      </article>
    `)
    .join("");

  const mailSubject = encodeURIComponent(`${options.kind}: ${item.title}`);
  const relatedProject = item.projectId
    ? `<a class="btn btn-ghost" href="projekt.html?id=${item.projectId}">Zobacz podobną realizację</a>`
    : "";

  container.innerHTML = `
    <a class="back-link reveal" href="${options.listPage}">← ${options.backLabel}</a>

    <section class="commercial-hero grid-12">
      <div class="commercial-copy reveal">
        <p class="label">${options.kind} / ${item.categoryLabel}</p>
        <h1>${item.title}</h1>
        <p class="commercial-lead">${item.description}</p>
        <div class="commercial-meta">
          <span>${item.categoryLabel}</span>
          <span>${item.format}</span>
          <span>Wycena indywidualna</span>
        </div>
        <div class="buttons">
          <a class="btn btn-main" href="mailto:maness.design@gmail.com?subject=${mailSubject}">Zapytaj o wycenę</a>
          ${relatedProject}
        </div>
      </div>

      <figure class="commercial-visual reveal">
        <img src="${item.image}" alt="${item.title}">
        <figcaption>${item.format}</figcaption>
      </figure>
    </section>

    <section class="commercial-info grid-12 reveal">
      <div class="included-block">
        <p class="label">Zakres</p>
        <h2>Co może obejmować?</h2>
        <ul>${includedHTML}</ul>
      </div>
      <aside class="for-who-card">
        <p class="label">Dla kogo</p>
        <p>${item.forWho}</p>
        <a href="kontakt.html">Porozmawiajmy o projekcie <span aria-hidden="true">↗</span></a>
      </aside>
    </section>

    <section class="commercial-process reveal">
      <div class="section-head">
        <p class="label">Proces</p>
        <h2>Od pomysłu do gotowego projektu</h2>
      </div>
      <div class="process-grid">${processHTML}</div>
    </section>

    <section class="commercial-cta reveal">
      <p class="label">Zacznijmy</p>
      <h2>Masz pomysł? Nadajmy mu formę.</h2>
      <p>Opisz krótko projekt, zastosowanie i materiały, których potrzebujesz.</p>
      <a class="btn btn-main" href="mailto:maness.design@gmail.com?subject=${mailSubject}">Napisz wiadomość</a>
    </section>
  `;

  revealOnScroll();
}

renderCommerceDetail("productDetail", products, {
  kind: "Produkt",
  listPage: "produkty.html",
  backLabel: "Wróć do produktów",
  process: productProcess
});

renderCommerceDetail("serviceDetail", offers, {
  kind: "Usługa",
  listPage: "oferta.html",
  backLabel: "Wróć do oferty",
  process: serviceProcess
});

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const closeLightbox = document.getElementById("closeLightbox");
const emptyLightboxImage = "data:image/gif;base64,R0lGODlhAQABAAAAACw=";
let lastFocusedImage = null;

function openLightbox(image) {
  if (!lightbox || !lightboxImg || !closeLightbox) return;

  lastFocusedImage = image;
  lightboxImg.src = image.src;
  lightboxImg.alt = image.alt;
  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.classList.add("lightbox-open");
  closeLightbox.focus();
}

function closeLightboxView() {
  if (!lightbox || !lightboxImg) return;

  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lightbox-open");
  lightboxImg.src = emptyLightboxImage;

  if (lastFocusedImage) lastFocusedImage.focus();
}

document.addEventListener("click", (event) => {
  if (event.target.classList.contains("open-image")) {
    openLightbox(event.target);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.target.classList.contains("open-image") && ["Enter", " "].includes(event.key)) {
    event.preventDefault();
    openLightbox(event.target);
  }
});

if (closeLightbox) {
  closeLightbox.addEventListener("click", closeLightboxView);
}

if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightboxView();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lightbox?.classList.contains("active")) {
    closeLightboxView();
  }
});

const loginForm = document.getElementById("loginForm");
const formMessage = document.getElementById("formMessage");

if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value;

    if (email.includes("@")) {
      formMessage.textContent = "Logowanie przebiegło pomyślnie.";
    } else {
      formMessage.textContent = "Wpisz poprawny adres e-mail.";
    }
  });
}

const siteFooter = document.querySelector("footer");

if (siteFooter) {
  siteFooter.className = "site-footer grid-12";
  siteFooter.innerHTML = `
    <div class="footer-brand">
      <span>Maria Domasat</span>
      <strong>Maness Design</strong>
      <p>Branding, druk, layout i ilustracja cyfrowa.</p>
    </div>
    <div class="footer-column">
      <span>Przejdź do</span>
      <a href="projekty.html">Projekty</a>
      <a href="produkty.html">Produkty</a>
      <a href="oferta.html">Oferta</a>
    </div>
    <div class="footer-column">
      <span>Kontakt</span>
      <a href="mailto:maness.design@gmail.com">E-mail</a>
      <a href="https://www.instagram.com/maness.design/" target="_blank" rel="noopener">Instagram</a>
      <a href="privacy.html">Privacy / Terms</a>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Maria Domasat</span>
      <span>Portfolio / Maness Design</span>
    </div>
  `;
}
