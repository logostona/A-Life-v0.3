var LifeSimBundle = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // ../life-sim.jsx
  var life_sim_exports = {};
  __export(life_sim_exports, {
    default: () => App
  });
  var import_react = __require("react");
  var COUNTRIES = {
    "Argentina": { cur: "AR$", cities: ["Buenos Aires", "C\xF3rdoba", "Rosario", "Mendoza"], ssm: 2010, tui: 0.08, aoc: 18 },
    "Australia": { cur: "A$", cities: ["Sydney", "Melbourne", "Brisbane", "Perth"], ssm: 2017, tui: 1, aoc: 16 },
    "Austria": { cur: "\u20AC", cities: ["Vienna", "Graz", "Salzburg", "Innsbruck"], ssm: 2019, tui: 0.08, aoc: 14 },
    "Brazil": { cur: "R$", cities: ["S\xE3o Paulo", "Rio de Janeiro", "Salvador", "Porto Alegre"], ssm: 2013, tui: 0.1, aoc: 14 },
    "Canada": { cur: "C$", cities: ["Toronto", "Montreal", "Vancouver", "Halifax"], ssm: 2005, tui: 0.8, aoc: 16 },
    "Chile": { cur: "CLP$", cities: ["Santiago", "Valpara\xEDso", "Concepci\xF3n"], ssm: 2022, tui: 0.9, aoc: 18 },
    "China": { cur: "\xA5", cities: ["Beijing", "Shanghai", "Chengdu", "Guangzhou"], ssm: 2045, tui: 0.25, aoc: 14 },
    "Colombia": { cur: "COL$", cities: ["Bogot\xE1", "Medell\xEDn", "Cali", "Cartagena"], ssm: 2016, tui: 0.4, aoc: 14 },
    "Cuba": { cur: "CUP$", cities: ["Havana", "Santiago de Cuba", "Varadero"], ssm: 2022, tui: 0.03, aoc: 16 },
    "Denmark": { cur: "kr", cities: ["Copenhagen", "Aarhus", "Odense"], ssm: 2012, tui: 0.05, aoc: 15 },
    "Egypt": { cur: "E\xA3", cities: ["Cairo", "Alexandria", "Giza"], ssm: 2075, tui: 0.1, aoc: 18 },
    "France": { cur: "\u20AC", cities: ["Paris", "Lyon", "Marseille", "Toulouse"], ssm: 2013, tui: 0.12, aoc: 15 },
    "Germany": { cur: "\u20AC", cities: ["Berlin", "Hamburg", "Cologne", "Munich"], ssm: 2017, tui: 0.06, aoc: 14 },
    "Greece": { cur: "\u20AC", cities: ["Athens", "Thessaloniki", "Patras"], ssm: 2024, tui: 0.1, aoc: 15 },
    "India": { cur: "\u20B9", cities: ["Mumbai", "Delhi", "Bengaluru", "Kolkata", "Chennai"], ssm: 2033, tui: 0.2, aoc: 18 },
    "Indonesia": { cur: "Rp", cities: ["Jakarta", "Surabaya", "Bandung", "Denpasar"], ssm: 2062, tui: 0.25, aoc: 16 },
    "Ireland": { cur: "\u20AC", cities: ["Dublin", "Cork", "Galway"], ssm: 2015, tui: 0.5, aoc: 17 },
    "Israel": { cur: "\u20AA", cities: ["Tel Aviv", "Jerusalem", "Haifa"], ssm: 2035, tui: 0.45, aoc: 16 },
    "Italy": { cur: "\u20AC", cities: ["Rome", "Milan", "Naples", "Bologna"], ssm: 2032, tui: 0.3, aoc: 14 },
    "Japan": { cur: "\xA5", cities: ["Tokyo", "Osaka", "Kyoto", "Sapporo"], ssm: 2031, tui: 0.7, aoc: 16 },
    "Kenya": { cur: "KSh", cities: ["Nairobi", "Mombasa", "Kisumu"], ssm: 2065, tui: 0.3, aoc: 18 },
    "Mexico": { cur: "MX$", cities: ["Mexico City", "Guadalajara", "Monterrey", "Oaxaca"], ssm: 2022, tui: 0.15, aoc: 17 },
    "Netherlands": { cur: "\u20AC", cities: ["Amsterdam", "Rotterdam", "Utrecht", "Eindhoven"], ssm: 2001, tui: 0.4, aoc: 16 },
    "New Zealand": { cur: "NZ$", cities: ["Auckland", "Wellington", "Christchurch"], ssm: 2013, tui: 0.7, aoc: 16 },
    "Nigeria": { cur: "\u20A6", cities: ["Lagos", "Abuja", "Kano", "Port Harcourt"], ssm: 2072, tui: 0.2, aoc: 18 },
    "Norway": { cur: "kr", cities: ["Oslo", "Bergen", "Trondheim"], ssm: 2009, tui: 0.05, aoc: 16 },
    "Philippines": { cur: "\u20B1", cities: ["Manila", "Cebu City", "Davao"], ssm: 2036, tui: 0.25, aoc: 16 },
    "Poland": { cur: "z\u0142", cities: ["Warsaw", "Krak\xF3w", "Gda\u0144sk", "Wroc\u0142aw"], ssm: 2038, tui: 0.15, aoc: 15 },
    "Portugal": { cur: "\u20AC", cities: ["Lisbon", "Porto", "Coimbra"], ssm: 2010, tui: 0.3, aoc: 16 },
    "Russia": { cur: "\u20BD", cities: ["Moscow", "Saint Petersburg", "Kazan", "Novosibirsk"], ssm: 2070, tui: 0.3, aoc: 16 },
    "South Africa": { cur: "R", cities: ["Johannesburg", "Cape Town", "Durban", "Pretoria"], ssm: 2006, tui: 0.5, aoc: 16 },
    "South Korea": { cur: "\u20A9", cities: ["Seoul", "Busan", "Incheon"], ssm: 2033, tui: 0.6, aoc: 16 },
    "Spain": { cur: "\u20AC", cities: ["Madrid", "Barcelona", "Valencia", "Seville"], ssm: 2005, tui: 0.25, aoc: 16 },
    "Sweden": { cur: "kr", cities: ["Stockholm", "Gothenburg", "Malm\xF6"], ssm: 2009, tui: 0.05, aoc: 15 },
    "Switzerland": { cur: "CHF", cities: ["Zurich", "Geneva", "Bern", "Lausanne"], ssm: 2022, tui: 0.15, aoc: 16 },
    "Thailand": { cur: "\u0E3F", cities: ["Bangkok", "Chiang Mai", "Phuket"], ssm: 2025, tui: 0.25, aoc: 15 },
    "Turkey": { cur: "\u20BA", cities: ["Istanbul", "Ankara", "Izmir", "Antalya"], ssm: 2055, tui: 0.15, aoc: 18 },
    "Ukraine": { cur: "\u20B4", cities: ["Kyiv", "Lviv", "Odesa", "Kharkiv"], ssm: 2032, tui: 0.2, aoc: 16 },
    "United Kingdom": { cur: "\xA3", cities: ["London", "Manchester", "Brighton", "Glasgow"], ssm: 2014, tui: 1.2, aoc: 16 },
    "United States": { cur: "$", cities: ["New York", "San Francisco", "Chicago", "Austin", "Atlanta"], ssm: 2015, tui: 2.2, aoc: 17 },
    "Vietnam": { cur: "\u20AB", cities: ["Hanoi", "Ho Chi Minh City", "Da Nang"], ssm: 2042, tui: 0.2, aoc: 16 }
  };
  var NAMES = {
    "Argentina": { m: ["Santiago", "Nicol\xE1s", "Facundo", "Tom\xE1s", "Lautaro", "Ignacio"], f: ["Sof\xEDa", "Valentina", "Micaela", "Julieta", "Roc\xEDo", "Camila"], n: ["Alex", "Ariel", "Cruz"], last: ["Gonz\xE1lez", "Rodr\xEDguez", "Fern\xE1ndez", "G\xF3mez", "Sosa", "Romero"] },
    "Australia": { m: ["Jack", "Cooper", "Liam", "Xavier", "Beau", "Hamish"], f: ["Chloe", "Zara", "Mia", "Isla", "Tayla", "Sienna"], n: ["Riley", "Jules", "Kai"], last: ["Nguyen", "Thompson", "Kelly", "O'Brien", "Singh", "Baker"] },
    "Austria": { m: ["Lukas", "Florian", "Sebastian", "Elias", "Maximilian", "Tobias"], f: ["Lena", "Sophie", "Johanna", "Marlene", "Valentina", "Elisabeth"], n: ["Kim", "Toni", "Noa"], last: ["Gruber", "Huber", "Wagner", "Pichler", "Steiner", "Moser"] },
    "Brazil": { m: ["Lucas", "Thiago", "Rafael", "Jo\xE3o", "Matheus", "Caio"], f: ["Ana", "Larissa", "Beatriz", "Camila", "Juliana", "Fernanda"], n: ["Alex", "Ariel", "Darci"], last: ["Silva", "Souza", "Ferreira", "Oliveira", "Costa", "Almeida"] },
    "Canada": { m: ["Liam", "\xC9tienne", "Owen", "Mathieu", "Cole", "Nathan"], f: ["Chlo\xE9", "Emma", "Sophie", "Hannah", "Jos\xE9e", "Kiara"], n: ["Jesse", "Sam", "Reese"], last: ["Tremblay", "Nguyen", "MacDonald", "Chan", "Gagnon", "Fraser"] },
    "Chile": { m: ["Mat\xEDas", "Vicente", "Benjam\xEDn", "Crist\xF3bal", "Felipe", "Sebasti\xE1n"], f: ["Javiera", "Antonia", "Catalina", "Fernanda", "Josefa", "Constanza"], n: ["Alex", "Cruz", "Ariel"], last: ["Mu\xF1oz", "Contreras", "Silva", "Rojas", "Fuentes", "Espinoza"] },
    "China": { m: ["Wei", "Jun", "Hao", "Feng", "Liang", "Bo"], f: ["Mei", "Xiuying", "Yan", "Fang", "Jia", "Ting"], n: ["Xin", "Yu", "Jing"], last: ["Zhang", "Wang", "Li", "Chen", "Liu", "Huang"] },
    "Colombia": { m: ["Santiago", "Andr\xE9s", "Juan", "Camilo", "Esteban", "Mateo"], f: ["Valeria", "Isabella", "Daniela", "Manuela", "Salom\xE9", "Luciana"], n: ["Alex", "Cruz", "Ariel"], last: ["Rodr\xEDguez", "G\xF3mez", "Restrepo", "Ospina", "Cardona", "Vargas"] },
    "Cuba": { m: ["Yoandry", "Reinier", "Alejandro", "Osvaldo", "Yunior", "Ernesto"], f: ["Yaimara", "Dayana", "Mariela", "Yanet", "Odalys", "Lisandra"], n: ["Alex", "Cruz", "Ariel"], last: ["P\xE9rez", "Rodr\xEDguez", "Hern\xE1ndez", "Vald\xE9s", "Castillo", "Ferrer"] },
    "Denmark": { m: ["Mikkel", "Jesper", "Anders", "Rasmus", "Frederik", "Emil"], f: ["Freja", "Astrid", "Mette", "Signe", "Ida", "Camilla"], n: ["Kim", "Bo", "Alex"], last: ["Jensen", "Nielsen", "S\xF8rensen", "Holm", "Kj\xE6r", "Mikkelsen"] },
    "Egypt": { m: ["Ahmed", "Mostafa", "Karim", "Youssef", "Tarek", "Hesham"], f: ["Mariam", "Salma", "Yasmin", "Heba", "Dalia", "Rania"], n: ["Nour", "Amal", "Sirin"], last: ["Hassan", "El-Sayed", "Mansour", "Fahmy", "Abdelrahman", "Shafik"] },
    "France": { m: ["Lucas", "Thibault", "Mathis", "R\xE9mi", "Baptiste", "Yanis"], f: ["L\xE9a", "Manon", "Chlo\xE9", "Amandine", "In\xE8s", "Sylvie"], n: ["Camille", "Sacha", "Charlie"], last: ["Moreau", "Dubois", "Lef\xE8vre", "Bernard", "Traor\xE9", "Rousseau"] },
    "Germany": { m: ["Lukas", "Jonas", "Matthias", "Felix", "Hendrik", "Emre"], f: ["Lena", "Annika", "Katrin", "Greta", "Ay\u015Fe", "Ingrid"], n: ["Kim", "Alex", "Toni"], last: ["Meyer", "Schneider", "Bauer", "Kr\xFCger", "Yilmaz", "Hoffmann"] },
    "Greece": { m: ["Nikos", "Yiannis", "Dimitris", "Stavros", "Kostas", "Alexandros"], f: ["Eleni", "Maria", "Katerina", "Sofia", "Despina", "Ioanna"], n: ["Alex", "Sasha", "Ari"], last: ["Papadopoulos", "Nikolaidis", "Georgiou", "Vlachos", "Pappas", "Antoniou"] },
    "India": { m: ["Arjun", "Rohit", "Vikram", "Aditya", "Imran", "Karthik"], f: ["Priya", "Ananya", "Meera", "Divya", "Fatima", "Lakshmi"], n: ["Kiran", "Anmol", "Nirmal"], last: ["Sharma", "Iyer", "Banerjee", "Patel", "Reddy", "Khan"] },
    "Indonesia": { m: ["Budi", "Agus", "Rizky", "Dimas", "Bayu", "Hendra"], f: ["Siti", "Dewi", "Ayu", "Ratna", "Fitri", "Indah"], n: ["Andi", "Cahaya", "Nur"], last: ["Wijaya", "Santoso", "Sari", "Pratama", "Halim", "Nasution"] },
    "Ireland": { m: ["Cian", "Ois\xEDn", "Declan", "Fionn", "P\xE1draig", "Eoin"], f: ["Saoirse", "Niamh", "Aoife", "R\xF3is\xEDn", "Ciara", "Sin\xE9ad"], n: ["Rory", "Casey", "Sam"], last: ["Murphy", "Kelly", "Byrne", "O'Sullivan", "Doyle", "Gallagher"] },
    "Israel": { m: ["Yonatan", "Eitan", "Avi", "Yossi", "Itai", "Daniel"], f: ["Shira", "Tamar", "Yael", "Michal", "Efrat", "Noa"], n: ["Ariel", "Amit", "Omer"], last: ["Levi", "Cohen", "Mizrahi", "Peretz", "Shapira", "Barak"] },
    "Italy": { m: ["Matteo", "Lorenzo", "Alessandro", "Davide", "Giacomo", "Federico"], f: ["Giulia", "Chiara", "Francesca", "Alessia", "Martina", "Elena"], n: ["Andrea", "Alex", "Nico"], last: ["Rossi", "Ferrari", "Conti", "Greco", "Marino", "Ricci"] },
    "Japan": { m: ["Kenji", "Haruto", "Daichi", "Ryo", "Takumi", "Yuto"], f: ["Aiko", "Sakura", "Hana", "Miyu", "Keiko", "Nanami"], n: ["Hikaru", "Akira", "Sora"], last: ["Tanaka", "Watanabe", "Sato", "Nakamura", "Kobayashi", "Yoshida"] },
    "Kenya": { m: ["Kamau", "Otieno", "Mwangi", "Juma", "Kipchoge", "Baraka"], f: ["Wanjiru", "Akinyi", "Nyokabi", "Zawadi", "Halima", "Njeri"], n: ["Amani", "Imani", "Upendo"], last: ["Otieno", "Mwangi", "Kamau", "Wanjala", "Ochieng", "Njoroge"] },
    "Mexico": { m: ["Mateo", "Diego", "Alejandro", "Javier", "Emiliano", "Rodrigo"], f: ["Ximena", "Guadalupe", "Valentina", "Luc\xEDa", "Regina", "Fernanda"], n: ["Alex", "Cruz", "Andrea"], last: ["Hern\xE1ndez", "Garc\xEDa", "Mart\xEDnez", "Ram\xEDrez", "Torres", "V\xE1zquez"] },
    "Netherlands": { m: ["Daan", "Sven", "Bram", "Joris", "Youssef", "Thijs"], f: ["Sanne", "Femke", "Anouk", "Marijke", "Fatima", "Lotte"], n: ["Robin", "Sam", "Bo"], last: ["de Vries", "Jansen", "van Dijk", "Bakker", "Visser", "Mulder"] },
    "New Zealand": { m: ["Tane", "Liam", "Hemi", "Jack", "Rawiri", "Ethan"], f: ["Aroha", "Ruby", "Anahera", "Charlotte", "Kiri", "Hine"], n: ["Ari", "Maia", "Kauri"], last: ["Ngata", "Williams", "Thompson", "Rewi", "Kahu", "Smith"] },
    "Nigeria": { m: ["Chidi", "Emeka", "Tunde", "Segun", "Ifeanyi", "Musa"], f: ["Amara", "Ngozi", "Folake", "Adaeze", "Zainab", "Chiamaka"], n: ["Kelechi", "Chika", "Ebube"], last: ["Okafor", "Adeyemi", "Balogun", "Eze", "Okonkwo", "Abubakar"] },
    "Norway": { m: ["H\xE5kon", "Ola", "Sindre", "Magnus", "Jonas", "Even"], f: ["Ingrid", "Kari", "Solveig", "Maja", "Thea", "Silje"], n: ["Kim", "Robin", "Alex"], last: ["Hansen", "Berg", "Dahl", "Solberg", "Lund", "Nyg\xE5rd"] },
    "Philippines": { m: ["Jose", "Carlo", "Miguel", "Rico", "Andres", "Paulo"], f: ["Maria", "Angeline", "Divina", "Liza", "Rosalie", "Jhoanna"], n: ["Jan", "Kris", "Alex"], last: ["Santos", "Reyes", "Dela Cruz", "Bautista", "Mendoza", "Villanueva"] },
    "Poland": { m: ["Piotr", "Jakub", "Tomasz", "Micha\u0142", "Bartek", "Kacper"], f: ["Agnieszka", "Zofia", "Magdalena", "Julia", "Ewa", "Kinga"], n: ["Alex", "Sasha", "Kim"], last: ["Kowalski", "Nowak", "Wi\u015Bniewski", "Kaczmarek", "Zieli\u0144ski", "Lewandowski"] },
    "Portugal": { m: ["Tiago", "Rui", "Diogo", "Gon\xE7alo", "Nuno", "Miguel"], f: ["Beatriz", "In\xEAs", "Matilde", "Carolina", "Rita", "Joana"], n: ["Alex", "Ariel", "Sam"], last: ["Ferreira", "Costa", "Almeida", "Rocha", "Marques", "Teixeira"] },
    "Russia": { m: ["Dmitri", "Sergei", "Nikolai", "Anton", "Ruslan", "Artyom"], f: ["Anastasia", "Olga", "Yulia", "Svetlana", "Marina", "Dasha"], n: ["Sasha", "Zhenya", "Valya"], last: ["Ivanov", "Petrova", "Sokolov", "Volkov", "Novikova", "Orlov"] },
    "South Africa": { m: ["Sipho", "Thabo", "Johan", "Bongani", "Pieter", "Tshepo"], f: ["Nomsa", "Zanele", "Anneke", "Thandiwe", "Palesa", "Refilwe"], n: ["Lerato", "Ayanda", "Katlego"], last: ["Dlamini", "Nkosi", "van der Merwe", "Botha", "Mokoena", "Naidoo"] },
    "South Korea": { m: ["Min-jun", "Ji-hoon", "Seung-ho", "Dong-hyun", "Tae-yang", "Joon-woo"], f: ["Seo-yeon", "Ha-eun", "Min-seo", "Yu-jin", "Eun-ji", "Hyun-ju"], n: ["Ji-woo", "Ha-neul", "Eun-woo"], last: ["Kim", "Lee", "Park", "Choi", "Jung", "Kang"] },
    "Spain": { m: ["Iv\xE1n", "\xC1lvaro", "Sergio", "Javier", "Mateo", "Unai"], f: ["Luc\xEDa", "Marisol", "Carmen", "Nerea", "Paula", "Elena"], n: ["Alex", "Andrea", "Cruz"], last: ["\xC1lvarez", "Fern\xE1ndez", "Iglesias", "Vidal", "Serrano", "Ortega"] },
    "Sweden": { m: ["Erik", "Johan", "Nils", "Gustav", "Mattias", "Elias"], f: ["Elin", "Ingrid", "Astrid", "Sara", "Maja", "Linnea"], n: ["Kim", "Robin", "Love"], last: ["Lindqvist", "Andersson", "Berg", "\xD6berg", "Sj\xF6berg", "Nystr\xF6m"] },
    "Switzerland": { m: ["Luca", "Noah", "Matthias", "R\xE9my", "Gian", "Elias"], f: ["Mia", "Elena", "C\xE9line", "Anouk", "Ladina", "Sarah"], n: ["Robin", "Kim", "Andrea"], last: ["M\xFCller", "Favre", "Bernasconi", "Keller", "Brunner", "Rochat"] },
    "Thailand": { m: ["Somchai", "Anan", "Kittipong", "Chaiwat", "Nattapong", "Peerapat"], f: ["Siriporn", "Malee", "Ploy", "Suda", "Kanya", "Wanida"], n: ["Fah", "Nam", "Beam"], last: ["Saetang", "Chaiyaporn", "Wongsawat", "Srisuk", "Thongchai", "Boonmee"] },
    "Turkey": { m: ["Emre", "Mustafa", "Kerem", "Burak", "Yusuf", "Levent"], f: ["Ay\u015Fe", "Zeynep", "Elif", "Merve", "Sibel", "Esra"], n: ["Deniz", "Umut", "\xD6zg\xFCr"], last: ["Y\u0131lmaz", "Kaya", "Demir", "\u015Eahin", "\xC7elik", "Arslan"] },
    "Ukraine": { m: ["Andriy", "Taras", "Dmytro", "Bohdan", "Oleh", "Yaroslav"], f: ["Oksana", "Kateryna", "Yulia", "Iryna", "Sofiia", "Lesia"], n: ["Sasha", "Zhenya", "Valya"], last: ["Shevchenko", "Kovalenko", "Bondarenko", "Tkachuk", "Melnyk", "Kravets"] },
    "United Kingdom": { m: ["Oliver", "Callum", "Harry", "Rhys", "Alfie", "Idris"], f: ["Amelia", "Niamh", "Poppy", "Freya", "Shanice", "Eleanor"], n: ["Jamie", "Charlie", "Alex"], last: ["Bennett", "Okafor", "Hughes", "Patel", "Whitfield", "Campbell"] },
    "United States": { m: ["Daniel", "Marcus", "Tyler", "Andre", "Kevin", "Ethan"], f: ["Ashley", "Naomi", "Clara", "Danielle", "Brittany", "Maya"], n: ["Jordan", "Riley", "Casey"], last: ["Bennett", "Rivera", "Johnson", "Nguyen", "Coleman", "Garc\xEDa"] },
    "Vietnam": { m: ["Tuan", "Hung", "Duc", "Bao", "Khanh", "Long"], f: ["Linh", "Mai", "Thao", "Hoa", "Trang", "Yen"], n: ["Minh", "An", "Ngoc"], last: ["Nguyen", "Tran", "Le", "Pham", "Hoang", "Vu"] }
  };
  var sexKind = (sex) => sex === "Male" ? "m" : sex === "Female" ? "f" : "n";
  function nameList(country, kind) {
    const n = NAMES[country] || NAMES["United States"];
    const l = n[kind];
    return l && l.length ? l : n.m;
  }
  var PET_DOG = ["Biscuit", "Rex", "Luna", "Pipoca", "Mochi"];
  var PET_CAT = ["Soot", "Miso", "Duchess", "Bagel", "Nyx"];
  var BOSS_NAMES = ["Ms. Krantz", "Mr. Oduya", "Ms. Ferraro", "Mr. Watanabe", "Ms. Lindt", "Mr. Baros"];
  var DECADE_ACCENT = {
    1970: "#C77D2E",
    1980: "#C2477E",
    1990: "#2E8C8A",
    2e3: "#3A6EA5",
    2010: "#7A5AA6",
    2020: "#D65A7A",
    2030: "#4E9E6B",
    2040: "#4E9E6B",
    2050: "#4E9E6B",
    2060: "#4E9E6B",
    2070: "#4E9E6B"
  };
  var INK = "#22252A";
  var PAPER = "#F6F5F1";
  var CARD = "#FFFFFF";
  var WORLD_EVENTS = {
    1973: ["The APA removes homosexuality from its list of mental disorders."],
    1977: ["Harvey Milk wins office in San Francisco \u2014 one of the first openly gay elected officials."],
    1981: ["Reports emerge of a mysterious illness among young men. The world will come to call it AIDS."],
    1987: ["Hundreds of thousands march on Washington for lesbian and gay rights."],
    1989: ["The Berlin Wall falls. Denmark becomes the first country to recognize same-sex partnerships."],
    1991: ["The Soviet Union dissolves."],
    1997: ["Ellen DeGeneres comes out on national television. 42 million people watch."],
    2001: ["The Netherlands legalizes same-sex marriage \u2014 a world first.", "Terror attacks in the United States shake the world."],
    2004: ["Massachusetts becomes the first US state with marriage equality."],
    2008: ["A global financial crisis wipes out savings and jobs worldwide."],
    2011: ["'Don't Ask, Don't Tell' is repealed in the US military."],
    2013: ["Same-sex marriage arrives in Brazil, France, England and more in a single sweeping year."],
    2015: ["The US Supreme Court legalizes same-sex marriage nationwide. Ireland does it by popular vote."],
    2019: ["Taiwan becomes the first place in Asia with marriage equality."],
    2020: ["A global pandemic locks down the world."],
    2022: ["War returns to Europe as Russia invades Ukraine."],
    2025: ["AI assistants become part of everyday life almost overnight."],
    2028: ["The first crewed mission around Mars is announced."],
    2031: ["Japan legalizes same-sex marriage after years of court rulings."],
    2032: ["Solar power becomes the cheapest energy source in most of the world."],
    2037: ["The last combustion-engine car rolls off a major production line."],
    2043: ["A quarter of the world's workforce now shares jobs with AI colleagues."]
  };
  var TIME_STEPS = [
    { label: "1d", d: 1 },
    { label: "3d", d: 3 },
    { label: "1w", d: 7 },
    { label: "2w", d: 14 },
    { label: "1m", d: 30 },
    { label: "3m", d: 91 }
  ];
  var SUBJECTS = { math: "Math", science: "Science", lit: "Literature", history: "History", arts: "Arts", lang: "Languages", geo: "Geography", music: "Music", pe: "Phys ed", tech: "Computing" };
  var INDUSTRIES = {
    retail: { name: "Retail", titles: ["Sales Associate", "Shift Lead", "Store Manager", "Regional Manager"], minYear: 0, deg: null, vibe: 0 },
    food: { name: "Food service", titles: ["Line Cook", "Chef de Partie", "Sous Chef", "Head Chef"], minYear: 0, deg: null, vibe: 0 },
    construction: { name: "Construction", titles: ["Laborer", "Foreman", "Site Manager", "Project Director"], minYear: 0, deg: null, vibe: -15 },
    tech: { name: "Tech", titles: ["Junior Developer", "Developer", "Senior Engineer", "Engineering Lead"], minYear: 1982, deg: "Computer Science", vibe: 12 },
    healthcare: { name: "Healthcare", titles: ["Orderly", "Nurse Assistant", "Nurse", "Head Nurse"], minYear: 0, deg: "Nursing", vibe: 8 },
    medicine: { name: "Medicine", titles: ["Resident", "Doctor", "Senior Physician", "Chief of Medicine"], minYear: 0, deg: "Medicine", degRequired: true, vibe: 5 },
    education: { name: "Education", titles: ["Teaching Aide", "Teacher", "Head of Department", "Principal"], minYear: 0, deg: "Education", vibe: 8 },
    finance: { name: "Finance", titles: ["Bank Teller", "Analyst", "Manager", "Director"], minYear: 0, deg: "Business", vibe: -10 },
    media: { name: "Media", titles: ["Runner", "Junior Writer", "Editor", "Executive Producer"], minYear: 0, deg: "Arts", vibe: 15 },
    law: { name: "Law", titles: ["Paralegal", "Associate", "Senior Associate", "Partner"], minYear: 0, deg: "Law", degRequired: true, vibe: -5 }
  };
  var TIER_SALARY = [0, [900, 1800], [2200, 3800], [4500, 8e3], [9e3, 16e3]];
  var MAJORS = ["Computer Science", "Medicine", "Law", "Business", "Engineering", "Arts", "Education", "Nursing"];
  function collegeFee(s, tier) {
    return Math.max(120, Math.round(COLLEGE_TIERS[tier].fee * (COUNTRIES[s.profile.country].tui ?? 1)));
  }
  var COLLEGE_TIERS = { state: { name: "State college", fee: 3500, presBonus: 0 }, uni: { name: "University", fee: 8e3, presBonus: 8 }, prestige: { name: "Prestigious university", fee: 18e3, presBonus: 18 } };
  var rnd = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  var pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  var clamp = (v) => Math.max(0, Math.min(100, v));
  function countryTol(country) {
    const ssm = COUNTRIES[country].ssm;
    return Math.max(-60, Math.min(20, Math.round((2015 - ssm) * 0.9)));
  }
  function localAcceptance(s) {
    return clamp(eraAcceptance(yearOf(s)) + countryTol(s.profile.country));
  }
  function criminalized(s) {
    return localAcceptance(s) < 12;
  }
  function ageOfConsent(s) {
    return Math.max(16, COUNTRIES[s.profile.country].aoc ?? 16);
  }
  function eraAcceptance(year) {
    const pts = [[1970, 10], [1980, 15], [1990, 25], [2e3, 40], [2010, 60], [2015, 75], [2020, 80], [2030, 85], [2040, 88], [2070, 90]];
    for (let i = 0; i < pts.length - 1; i++) {
      const [y1, v1] = pts[i], [y2, v2] = pts[i + 1];
      if (year >= y1 && year <= y2) return Math.round(v1 + (year - y1) / (y2 - y1) * (v2 - v1));
    }
    return year < 1970 ? 8 : 90;
  }
  function currentDate(s) {
    const d = new Date(s.birth.y, s.birth.m - 1, s.birth.d);
    d.setDate(d.getDate() + s.ageDays);
    return d;
  }
  function fmtDate(d) {
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  }
  function ageYears(s) {
    return Math.floor(s.ageDays / 365.25);
  }
  function ageLabel(s) {
    const y = ageYears(s);
    const m = Math.floor(s.ageDays % 365.25 / 30.44);
    return y === 0 ? `${m} mo` : `${y}y ${m}m`;
  }
  function yearOf(s) {
    return currentDate(s).getFullYear();
  }
  function push(s, text, extra) {
    s.feed.push({ date: fmtDate(currentDate(s)), text, ...extra || {} });
  }
  var sexTag = (s) => s.profile.sex === "Male" ? "M" : s.profile.sex === "Female" ? "F" : "I";
  function isQueerO(s) {
    return s.hidden.orientation !== "Straight";
  }
  function syncOrientationToGender(s) {
    if (s.flags.orientSynced) return null;
    if (!s.discovered.gender || !s.discovered.orientation) return null;
    const g = s.hidden.gender;
    if (g !== "Trans woman" && g !== "Trans man") {
      s.flags.orientSynced = true;
      return null;
    }
    const o = s.hidden.orientation;
    let next = null;
    if (g === "Trans woman") {
      if (o === "Straight") next = "Lesbian";
      else if (o === "Gay") next = "Straight";
    } else {
      if (o === "Straight") next = "Gay";
      else if (o === "Lesbian") next = "Straight";
    }
    s.flags.orientSynced = true;
    if (next && next !== o) {
      s.hidden.orientation = next;
      return next;
    }
    return null;
  }
  function isQueerG(s) {
    return s.hidden.gender !== "Cisgender";
  }
  function isOutQueer(s) {
    return s.discovered.orientation && isQueerO(s) || s.discovered.gender && isQueerG(s);
  }
  function sameSexCouple(s, p) {
    const me = sexTag(s);
    return me === "M" && p.g === "M" || me === "F" && p.g === "F" || p.g === "NB";
  }
  function marriageLegal(s, p) {
    return !sameSexCouple(s, p) || yearOf(s) >= COUNTRIES[s.profile.country].ssm;
  }
  function activePartners(s) {
    return Object.entries(s.romance).filter(([, p]) => ["dating", "serious", "engaged", "married"].includes(p.status));
  }
  function usedName(s) {
    return s.profile.usedName || s.profile.first;
  }
  function genderOptionsFor(sex) {
    const base = ["Cisgender", "Non-binary", "Genderfluid"];
    if (sex === "Male") return ["Cisgender", "Trans woman", "Non-binary", "Genderfluid"];
    if (sex === "Female") return ["Cisgender", "Trans man", "Non-binary", "Genderfluid"];
    return ["Cisgender", "Trans woman", "Trans man", "Non-binary", "Genderfluid"];
  }
  function orientOptionsFor(sex) {
    return ["Straight", sex === "Female" ? "Lesbian" : "Gay", "Bisexual", "Pansexual", "Asexual", "Fluid"];
  }
  function rollHiddenIdentity(sex, chosenO, chosenG) {
    if (chosenG && !genderOptionsFor(sex).includes(chosenG)) chosenG = "random";
    if (chosenO && !orientOptionsFor(sex).includes(chosenO) && chosenO !== "random") chosenO = "random";
    if (chosenO && chosenO !== "random" && chosenG && chosenG !== "random") return { orientation: chosenO, gender: chosenG };
    const r = Math.random() * 100;
    let orientation;
    if (r < 35) orientation = "Straight";
    else if (r < 60) orientation = sex === "Female" ? "Lesbian" : "Gay";
    else if (r < 80) orientation = "Bisexual";
    else if (r < 88) orientation = "Pansexual";
    else if (r < 95) orientation = "Asexual";
    else orientation = "Fluid";
    const g = Math.random() * 100;
    let gender;
    if (g < 60) gender = "Cisgender";
    else if (g < 80) gender = sex === "Male" ? "Trans woman" : "Trans man";
    else if (g < 95) gender = "Non-binary";
    else gender = "Genderfluid";
    return { orientation: chosenO && chosenO !== "random" ? chosenO : orientation, gender: chosenG && chosenG !== "random" ? chosenG : gender };
  }
  function makePerson(name, role, opts = {}) {
    return {
      name,
      role,
      rel: opts.rel ?? rnd(50, 80),
      warmth: opts.warmth ?? rnd(25, 95),
      kindness: opts.kindness ?? rnd(25, 95),
      loyalty: opts.loyalty ?? rnd(25, 95),
      acceptance: opts.acceptance ?? rnd(20, 90),
      politics: opts.politics ?? rnd(5, 95),
      pet: opts.pet ?? false,
      g: opts.g ?? null,
      known: [],
      lastTime: -999,
      lastTalk: -999,
      lastGift: -999
    };
  }
  function makeParents(birthYear, country) {
    const era = eraAcceptance(birthYear + 14);
    const roll = (bias) => clamp(era + rnd(-30, 30) + bias);
    return {
      mom: { ...makePerson(pick(nameList(country, "f")), "Mom", { rel: rnd(70, 95), acceptance: roll(5), politics: clamp(era + rnd(-25, 25)) }), ageAtBirth: rnd(19, 40) },
      dad: { ...makePerson(pick(nameList(country, "m")), "Dad", { rel: rnd(65, 92), acceptance: roll(-5), politics: clamp(era + rnd(-30, 20)) }), ageAtBirth: rnd(20, 45) }
    };
  }
  function candidateGender(s) {
    const me = sexTag(s), o = s.hidden.orientation;
    if (o === "Straight") return me === "M" ? "F" : "M";
    if (o === "Gay") return "M";
    if (o === "Lesbian") return "F";
    if (o === "Pansexual" || o === "Fluid") return pick(["M", "F", "NB"]);
    return pick(["M", "F"]);
  }
  function candidateName(s, g) {
    const pool = nameList(s.profile.country, g === "M" ? "m" : g === "F" ? "f" : "n");
    const used = /* @__PURE__ */ new Set([
      usedName(s),
      s.family.mom.name,
      s.family.dad.name,
      ...Object.values(s.friends).map((p) => p.name),
      ...Object.values(s.romance).map((p) => p.name)
    ]);
    const free = pool.filter((n) => !used.has(n));
    return free.length ? pick(free) : `${pick(pool)} ${pick(nameList(s.profile.country, "last"))}`;
  }
  function newCharacter(form) {
    const hidden = rollHiddenIdentity(form.sex, form.orient, form.gid);
    const clsHealth = { Poor: rnd(45, 70), Working: rnd(55, 80), Middle: rnd(60, 88), Wealthy: rnd(70, 95) }[form.cls];
    const sm = form.stSmarts != null ? +form.stSmarts : rnd(30, 90);
    const subj = {};
    for (const k in SUBJECTS) subj[k] = clamp(sm + rnd(-15, 15));
    return {
      v: 4,
      profile: { ...form, usedName: form.first },
      hidden,
      discovered: { gender: false, orientation: false },
      outTo: {},
      stats: {
        health: form.stHealth != null ? +form.stHealth : clsHealth,
        happiness: form.stHappiness != null ? +form.stHappiness : rnd(60, 90),
        smarts: sm,
        looks: form.stLooks != null ? +form.stLooks : rnd(30, 90)
      },
      emergent: {},
      money: 0,
      family: { ...makeParents(form.birthYear, form.country), ...makeSiblings(form.birthYear, form.country, form.sex) },
      relatives: makeRelatives(form.birthYear, form.country),
      friends: {},
      romance: {},
      spouse: null,
      children: {},
      conditions: {},
      suspicion: {},
      school: null,
      body: { hair: null, color: null, nails: null, pedi: false, tan: 0, wax: 0, laserFace: 0, laserBody: 0 },
      education: { stage: "pre", subjects: subj, extra: null, college: null, degree: null, debt: 0 },
      career: { job: null, sideHustle: null, quitCount: 0 },
      birth: { y: form.birthYear, m: rnd(1, 12), d: rnd(1, 28) },
      ageDays: 0,
      feed: [],
      pending: null,
      timeStep: 7,
      flags: {
        ...form.discOAt && form.discOAt !== "random" ? { discOAt: +form.discOAt } : {},
        ...form.discGAt && form.discGAt !== "random" ? { discGAt: +form.discGAt } : {},
        fam_newSibRoll: Math.random() < 0.5,
        fam_divorceRoll: Math.random() < 0.28,
        fam_deathRoll: Math.random() < 0.1,
        fam_momRemarry: Math.random() < 0.5,
        fam_dadRemarry: Math.random() < 0.5
      },
      alive: true,
      death: null
    };
  }
  function migrate(s) {
    if (!s.friends) s.friends = {};
    if (!s.children) s.children = {};
    if (!s.conditions) s.conditions = {};
    if (!s.suspicion) s.suspicion = {};
    if (!s.relatives) s.relatives = {};
    if (s.school === void 0) s.school = null;
    if (!s.body) s.body = { hair: null, color: null, nails: null, pedi: false, tan: 0, wax: 0, laserFace: 0, laserBody: 0 };
    if (s.flags && s.flags.fam_newSibRoll === void 0) {
      s.flags.fam_newSibRoll = Math.random() < 0.5;
      s.flags.fam_divorceRoll = Math.random() < 0.28;
      s.flags.fam_deathRoll = Math.random() < 0.1;
      s.flags.fam_momRemarry = Math.random() < 0.5;
      s.flags.fam_dadRemarry = Math.random() < 0.5;
    }
    if (s.flags && Array.isArray(s.flags.record)) s.flags.record = s.flags.record.map((r) => typeof r === "string" ? { id: r, deg: { pickpocket: 1, shoplift: 1, porch: 1, mischief: 1, morality: 1 }[r] ? "misdemeanor" : { arson: 1, bank: 1, train: 1, hitman: 1, murder: 1 }[r] ? "violent" : "felony", day: 0 } : r);
    if (s.education && s.education.subjects) {
      for (const k in SUBJECTS) if (s.education.subjects[k] === void 0) s.education.subjects[k] = clamp((s.stats?.smarts ?? 50) + rnd(-15, 15));
    }
    if (s.friends && s.friends.dee && !s.friends.bff) {
      s.friends.bff = s.friends.dee;
      delete s.friends.dee;
    }
    if (!s.timeStep) s.timeStep = 7;
    if (!s.romance) s.romance = {};
    if (s.spouse === void 0) s.spouse = null;
    if (!s.outTo) s.outTo = {};
    if (!s.profile.usedName) s.profile.usedName = s.profile.first;
    if (!s.education) {
      const sm = s.stats.smarts, subj = {};
      for (const k in SUBJECTS) subj[k] = clamp(sm + rnd(-15, 15));
      const a = ageYears(s);
      s.education = { stage: a < 6 ? "pre" : a < 11 ? "primary" : a < 14 ? "middle" : a < 18 ? "high" : "done", subjects: subj, extra: null, college: null, degree: null, debt: 0 };
    }
    if (!s.career) s.career = { job: null, sideHustle: null, quitCount: 0 };
    if (s.alive === void 0) s.alive = true;
    if (s.death === void 0) s.death = null;
    for (const grp of [s.family, s.friends, s.romance]) {
      for (const k of Object.keys(grp)) {
        const p = grp[k];
        if (p.politics === void 0) p.politics = rnd(5, 95);
        if (p.loyalty === void 0) p.loyalty = rnd(25, 95);
        if (!p.known) p.known = [];
        if (p.lastTime === void 0) {
          p.lastTime = -999;
          p.lastTalk = -999;
        }
        if (p.lastGift === void 0) p.lastGift = -999;
      }
    }
    s.v = 4;
    return s;
  }
  function applyFx(s, fx) {
    if (!fx) return;
    if (fx.stats) for (const k in fx.stats) s.stats[k] = clamp(s.stats[k] + fx.stats[k]);
    if (fx.money) s.money = Math.max(0, s.money + fx.money);
    if (fx.rel) {
      for (const k in fx.rel) if (s.family[k]) s.family[k].rel = clamp(s.family[k].rel + fx.rel[k]);
    }
    if (fx.relF) {
      for (const k in fx.relF) if (s.friends[k]) s.friends[k].rel = clamp(s.friends[k].rel + fx.relF[k]);
    }
    if (fx.relR) {
      for (const k in fx.relR) if (s.romance[k]) s.romance[k].rel = clamp(s.romance[k].rel + fx.relR[k]);
    }
    if (fx.subj) for (const k in fx.subj) s.education.subjects[k] = clamp(s.education.subjects[k] + fx.subj[k]);
    if (fx.emergent) for (const k in fx.emergent) {
      if (!(k in s.emergent)) s.emergent[k] = 50;
      s.emergent[k] = clamp(s.emergent[k] + fx.emergent[k]);
    }
    if (fx.addFriend) {
      const f = fx.addFriend;
      s.friends[f.key] = makePerson(f.name, f.role, { rel: f.rel, pet: f.pet });
      if (f.key === "bff") s.flags.bestFriend = true;
    }
    if (fx.addRomance) {
      const f = fx.addRomance;
      const key = "r" + (s.flags.rSeq = (s.flags.rSeq || 0) + 1);
      s.romance[key] = { ...makePerson(f.name, "Dating", { rel: f.rel ?? rnd(55, 70), g: f.g }), status: "dating", openOk: false, chem: f.chem ?? rnd(50, 90) };
    }
    if (fx.setR) {
      for (const k in fx.setR) if (s.romance[k]) Object.assign(s.romance[k], fx.setR[k]);
    }
    if (fx.breakup) doBreakup(s, fx.breakup.key, fx.breakup.hard);
    if (fx.run) fx.run(s);
    if (fx.flags) Object.assign(s.flags, fx.flags);
    if (fx.feed) push(s, fx.feed);
    if (fx.next) s.pending = fx.next;
  }
  function doBreakup(s, key, hard) {
    const p = s.romance[key];
    if (!p) return;
    const wasDeep = ["serious", "engaged", "married"].includes(p.status);
    if (p.status === "married") {
      s.spouse = null;
      s.money = Math.round(s.money * (0.5 + Math.random() * 0.2));
    }
    p.status = "ex";
    p.role = "Ex";
    p.openOk = false;
    p.exSince = s.ageDays;
    s.stats.happiness = clamp(s.stats.happiness - (wasDeep ? 12 : 6) - (hard ? 4 : 0));
    s.stats.health = clamp(s.stats.health - (wasDeep ? 2 : 0));
  }
  function gainDegree(s) {
    const c = s.education.college;
    s.education.degree = c.major;
    s.education.college = null;
    s.education.stage = "done";
    push(s, `\u{1F393} You graduated: ${c.major}, ${COLLEGE_TIERS[c.tier].name}. ${s.education.debt > 0 ? `Student debt: ${s.profile.curSym}${s.education.debt}.` : "Debt-free, somehow."}`);
    s.stats.happiness = clamp(s.stats.happiness + 8);
  }
  function comeOutWork(state) {
    const s = JSON.parse(JSON.stringify(state));
    s.outTo.work = true;
    const era = eraAcceptance(yearOf(s));
    const vibe = s.career.job ? INDUSTRIES[s.career.job.industry]?.vibe || 0 : 0;
    const score = era + vibe + rnd(-10, 10);
    if (score > 60) push(s, `\u{1F3F3}\uFE0F\u200D\u{1F308} You stopped editing pronouns in the break room. A couple of coworkers went out of their way to be kind. Mostly, work stayed work \u2014 which is exactly the point.`);
    else if (score > 35) push(s, `\u{1F3F3}\uFE0F\u200D\u{1F308} You came out at work. Reactions ranged from warm to weird. One person "has questions". HR does not, thankfully.`);
    else {
      push(s, `\u{1F3F3}\uFE0F\u200D\u{1F308} You came out at work. The temperature dropped a few degrees. Invitations dried up in some corners. You kept your head high and your work excellent.`);
      s.stats.happiness = clamp(s.stats.happiness - 4);
      if (s.career.job) s.career.job.perf = clamp(s.career.job.perf - 5);
    }
    return s;
  }
  function comeOutPublic(state) {
    const s = JSON.parse(JSON.stringify(state));
    s.outTo.public = true;
    const era = eraAcceptance(yearOf(s));
    if (era > 60) push(s, `\u{1F3F3}\uFE0F\u200D\u{1F308} You're simply, publicly you now \u2014 no more mental spreadsheets of who knows what. The relief is physical.`);
    else push(s, `\u{1F3F3}\uFE0F\u200D\u{1F308} You decided to live openly, era be damned. It costs something, some days. It pays back in not disappearing.`);
    s.stats.happiness = clamp(s.stats.happiness + 8);
    s.emergent.courage = clamp((s.emergent.courage ?? 50) + 10);
    return s;
  }
  function decadeNews(year) {
    if (year < 1980) return "The newspaper mentions activists marching after Stonewall. The adults change the subject.";
    if (year < 1992) return "The evening news covers a frightening epidemic. Nobody in the house explains it to you properly.";
    if (year < 2e3) return "A TV character came out this season. Half the neighborhood is scandalized, half quietly moved.";
    if (year < 2010) return "There's a debate on TV about whether people like some of your neighbors should be allowed to marry.";
    if (year < 2016) return "Country after country is legalizing same-sex marriage. Something is shifting.";
    if (year < 2026) return "Pride month ads are everywhere in June. Opinions online are... loud, in every direction.";
    return "Identity is discussed at school the way weather is \u2014 sometimes stormy, mostly ordinary.";
  }
  var ORIENT_DISCOVERY_TEXT = {
    Straight: `Somewhere between classes and bus rides, you realize the standard script actually fits you. Boys like girls, girls like boys, you like exactly who you're "supposed" to. Lucky roll, honestly.`,
    Gay: `It stops being deniable on an ordinary afternoon: the way your chest tightens is for boys, has always been for boys, no matter how the script reads.`,
    Lesbian: `It clicks quietly, like a key you've been holding the whole time: it's girls. It was always girls.`,
    Bisexual: `The realization isn't "either/or" \u2014 it's "both, actually," and the word for that exists, and it's yours.`,
    Pansexual: `You figure out your compass doesn't point at a gender at all. It points at people.`,
    Asexual: `While everyone else combusts over crushes, you realize you're... not. Not broken \u2014 just wired for a different kind of closeness.`,
    Fluid: `You stop trying to pin the needle down. Some seasons it moves. That's not confusion, you realize \u2014 that's just its shape.`
  };
  var MILESTONES = [
    { id: "birth", at: 0, run: (s) => ({ auto: [
      `\u{1F476} You were born in ${s.profile.city}, ${s.profile.country}, into a ${s.profile.cls.toLowerCase()}-class family.`,
      `Your mom, ${s.family.mom.name}, is ${s.family.mom.warmth > 65 ? "warm and attentive" : s.family.mom.warmth > 40 ? "caring but reserved" : "distant, often tired"}. ${s.family.mom.kindness > 60 ? "People say she's kind to a fault." : "She has a sharp edge people tiptoe around."}`,
      `Your dad, ${s.family.dad.name}, is ${s.family.dad.warmth > 65 ? "affectionate in his own loud way" : s.family.dad.warmth > 40 ? "steady, a man of routines" : "hard to read, hard to reach"}. ${s.family.dad.kindness > 60 ? "He's generous with neighbors and strangers." : "He keeps score of favors."}`
    ] }) },
    { id: "steps", at: 380, run: () => ({ auto: ["\u{1F6BC} You took your first steps. Your parents argued happily about who saw it first."] }) },
    { id: "word", at: 540, run: (s) => ({ event: { emoji: "\u{1F5E3}\uFE0F", title: "First word", text: "Everyone leans in. What comes out of your mouth first?", options: [
      { label: `"Mama"`, fx: { rel: { mom: 6 }, feed: `Your first word was "mama". ${s.family.mom.name} cried a little.` } },
      { label: `"Dada"`, fx: { rel: { dad: 6 }, feed: `Your first word was "dada". ${s.family.dad.name} told everyone for weeks.` } },
      { label: `"No."`, fx: { stats: { smarts: 2 }, feed: `Your first word was a firm "no". A personality announcement.` } }
    ] } }) },
    { id: "school", at: 2100, run: (s) => {
      s.education.stage = "primary";
      enrollSchool(s, "primary");
      return { event: { emoji: "\u{1F3EB}", title: "First day of school", text: "A classroom full of strangers. How do you walk in?", options: [
        { label: "Find one kid who looks as nervous as you", fx: { run: (st) => {
          const nm = candidateName(st, "NB");
          st.friends.bff = makePerson(nm, "Best friend", { rel: 70 });
          push(st, `\u{1F392} You sat next to a nervous kid named ${nm}. Instant, wordless alliance.`);
        }, stats: { happiness: 4 }, feed: "" } },
        { label: "Talk to everyone", fx: { run: (st) => {
          const nm = candidateName(st, "NB");
          st.friends.bff = makePerson(nm, "Friend", { rel: 55 });
          push(st, `\u{1F392} You introduced yourself to the entire class. A kid named ${nm} laughed the hardest. The teacher did not.`);
        }, stats: { happiness: 3, looks: 1 }, feed: "" } },
        { label: "Keep to yourself and observe", fx: { stats: { smarts: 3 }, feed: "You spent the day watching how everything worked. You learned a lot." } }
      ] } };
    } },
    { id: "hobby", at: 2700, run: (s) => {
      const y = yearOf(s);
      const gameLabel = y < 1985 ? "\u{1F579} Arcade games" : "\u{1F3AE} Video games";
      return { event: { emoji: "\u{1F31F}", title: "Something of your own", text: "Everyone at school seems to be 'the kid who does X'. What pulls at you?", options: [
        { label: "\u{1F3B5} Music (an old instrument at home)", fx: { flags: { hobby: "music" }, emergent: { music: 8 }, feed: "You started plinking away at music. Terribly, at first. That's how everyone starts." } },
        { label: "\u26BD Sports (the neighborhood team)", fx: { flags: { hobby: "sport" }, emergent: { athletics: 8 }, stats: { health: 2 }, feed: "You joined the neighborhood team. You mostly warmed the bench. The bench had a great view." } },
        { label: "\u{1F3A8} Drawing (the back pages of every notebook)", fx: { flags: { hobby: "art" }, emergent: { art: 8 }, feed: "Your notebooks filled with doodles. Some of them were actually good." } },
        { label: gameLabel, fx: { flags: { hobby: "games" }, emergent: { gaming: 8 }, feed: "You found your machine. High scores became a personality trait." } }
      ] } };
    } },
    { id: "playground", at: 2950, run: () => ({ event: { emoji: "\u{1F6DD}", title: "Playground", text: "A bigger kid is mocking a classmate until they cry. Others are laughing along.", options: [
      { label: "Step in and tell him to stop", fx: { emergent: { kindness: 8, courage: 6 }, stats: { happiness: 2 }, feed: "You stepped between them. Your voice shook but held. The classmate never forgot it." } },
      { label: "Quietly sit with the crying kid after", fx: { emergent: { kindness: 6 }, feed: "You didn't fight anyone. You just sat with them afterward. It mattered." } },
      { label: "Laugh with the crowd", fx: { emergent: { kindness: -6 }, stats: { happiness: 1 }, feed: "You laughed along. It felt safe. It didn't feel good." } }
    ] } }) },
    { id: "crushSeed", at: 3800, run: (s) => ({ event: {
      emoji: "\u{1F4AD}",
      title: "A strange flutter",
      text: s.hidden.orientation === "Straight" ? "There's a kid in class everyone teases you about. Your ears go red when they talk to you." : "Everyone teases boys about girls and girls about boys. Your flutter doesn't quite follow the script, and you don't have words for that yet.",
      options: [
        { label: "Ignore it, feelings are embarrassing", fx: { feed: "You shoved the feeling in a drawer. Drawers don't stay shut forever." } },
        { label: "Sit with it privately", fx: { emergent: { selfAwareness: 6 }, flags: { seedOrientation: true }, feed: "You didn't tell anyone. But you noticed. Noticing is the first step of everything." } },
        { label: "Tell your best friend", fx: { stats: { happiness: 3 }, flags: { seedOrientation: true }, feed: "You whispered it at recess. They shrugged: 'okay.' The sky did not fall." } }
      ]
    } }) },
    { id: "middleSchool", at: 4020, run: (s) => {
      s.education.stage = "middle";
      enrollSchool(s, "middle");
      return { auto: [`\u{1F3EB} Middle school: ${s.school.name}. New building, new cliques, same cafeteria smell.`] };
    } },
    { id: "mirror", at: 4400, cond: (s) => isQueerG(s), run: () => ({ event: { emoji: "\u{1FA9E}", title: "The mirror", text: "Getting dressed for a family photo, you catch your reflection and feel an odd dissonance you can't name \u2014 like wearing a costume everyone insists is just you.", options: [
      { label: "Ask to wear something different", fx: { emergent: { selfAwareness: 8 }, flags: { seedGender: true }, feed: "You asked to change clothes. Your mom frowned but allowed it. The photo felt slightly more like you." } },
      { label: "Say nothing, smile for the photo", fx: { stats: { happiness: -3 }, flags: { seedGender: true }, feed: "You smiled on cue. The photo went on the wall. You avoided looking at it." } }
    ] } }) },
    { id: "firstPhone", at: 4380, cond: (s) => yearOf(s) >= 1996, run: (s) => {
      const y = yearOf(s);
      const kind = y < 2003 ? "a chunky hand-me-down brick phone" : y < 2011 ? "a flip phone with real buttons" : "a (slightly cracked) smartphone";
      return { auto: [`\u{1F4F1} You got your first phone \u2014 ${kind}. The world got bigger and smaller at the same time.`], fx: { stats: { happiness: 3 } } };
    } },
    { id: "sleepover", at: 4600, cond: (s) => !!s.friends.bff, run: (s) => {
      const era = eraAcceptance(yearOf(s));
      return { event: {
        emoji: "\u{1F526}",
        title: "Sleepover confession",
        text: `Flashlight under the blanket, way past midnight, your oldest friend goes quiet and then says it: "I think I like someone I'm... not supposed to like." ${era < 40 ? "You both know exactly how dangerous that sentence is around here." : era < 70 ? "You've heard how some people at school talk. This is a real secret." : "It's mostly fine these days \u2014 but a secret is still a secret."}`,
        options: [
          { label: `"Okay. Tell me about them."`, fx: { relF: { bff: 12 }, emergent: { kindness: 5 }, feed: "You just listened. your oldest friend talked for an hour, lighter with every minute.", next: { emoji: "\u{1F91D}", title: "Keep it safe", text: `In the morning your oldest friend grabs your arm: "You can't tell anyone. Especially not your parents. Promise?"`, options: [
            { label: "Promise, and mean it", fx: { relF: { bff: 8 }, emergent: { loyalty: 8 }, feed: "You promised. Some promises are load-bearing. This was one." } },
            { label: `"Maybe an adult could actually help?"`, fx: { relF: { bff: -5 }, emergent: { prudence: 4 }, feed: "your oldest friend's face closed like a door. 'Forget I said anything.' It took weeks to reopen." } }
          ] } } },
          { label: "Change the subject, it's awkward", fx: { relF: { bff: -8 }, feed: "You laughed it off and put on a movie. your oldest friend didn't bring it up again. Something between you got thinner." } },
          { label: `"...me too, maybe."`, cond: (st) => st.flags.seedOrientation, fx: { relF: { bff: 15 }, emergent: { selfAwareness: 8, courage: 5 }, stats: { happiness: 4 }, feed: "The words were out before you decided to say them. your oldest friend stared, then grinned. Suddenly neither of you was alone in it." } }
        ]
      } };
    } },
    { id: "puberty", at: 4750, run: (s) => ({ auto: [`\u{1F331} Adolescence has arrived. Your body, your feelings, and your questions are all getting louder. (${decadeNews(yearOf(s))})`] }) },
    { id: "highSchool", at: 5150, run: (s) => {
      s.education.stage = "high";
      enrollSchool(s, "high");
      return { event: { emoji: "\u{1F393}", title: "High school begins", text: `${s.school.name}. Bigger school, real grades, and clubs that actually go on a record somewhere.`, options: [
        { label: "Look at the clubs on offer", fx: { run: (st) => {
          st.pending = clubsMenu(st).pending;
        } } },
        { label: "Nothing \u2014 school ends at the bell", fx: { flags: { extraChosen: true }, stats: { happiness: 2 }, feed: "You kept your afternoons free. Freedom has its own curriculum." } }
      ] } };
    } },
    { id: "discoverO", at: 5480, run: (s) => {
      s.discovered.orientation = true;
      const flip = syncOrientationToGender(s);
      const o = s.hidden.orientation;
      const lines = [`\u{1F4A1} ${ORIENT_DISCOVERY_TEXT[o]}${o !== "Straight" ? " (You can now come out to people \u2014 your pace, your order, or never. It's in the People tab.)" : ""}`];
      if (flip) lines.push(`\u{1F3F3}\uFE0F\u200D\u{1F308} Paired with what you already know about your gender, it lands as: ${o.toLowerCase()}. The label finally matches the person.`);
      return { auto: lines, fx: { emergent: { selfAwareness: 8 } } };
    } },
    { id: "discoverG", at: 5850, cond: (s) => isQueerG(s), run: (s) => {
      const g = s.hidden.gender;
      const ctry = s.profile.country;
      const targetPool = g === "Trans woman" ? nameList(ctry, "f") : g === "Trans man" ? nameList(ctry, "m") : nameList(ctry, "n");
      const opts = [pick(targetPool), pick(targetPool), pick(nameList(ctry, "n"))].filter((v, i, a) => a.indexOf(v) === i).slice(0, 3);
      return { event: {
        emoji: "\u{1F98B}",
        title: "The word for it",
        text: `The dissonance finally has a name. You are ${g.toLowerCase()}. Saying it \u2014 even silently, even just to the mirror \u2014 rearranges everything and confirms what you've somehow always known. What do you do with it?`,
        options: [
          ...opts.map((n) => ({ label: `Start becoming "${n}" \u2014 try the name on`, fx: { run: (st) => {
            st.discovered.gender = true;
            st.profile.usedName = n;
            const flip = syncOrientationToGender(st);
            if (flip) push(st, `\u{1F3F3}\uFE0F\u200D\u{1F308} Something else rearranges with it: you're ${flip.toLowerCase()}. Not who you thought you'd be attracted to \u2014 exactly who you are.`);
          }, emergent: { selfAwareness: 10, courage: 8 }, stats: { happiness: 6 }, feed: `\u{1F98B} In your head, and then in your journal, and then out loud alone in your room: ${n}. It fits like your own skin. (Coming out to people is in the People tab \u2014 your pace.)` } })),
          { label: "Keep your name, live the truth quietly for now", fx: { run: (st) => {
            st.discovered.gender = true;
            const flip = syncOrientationToGender(st);
            if (flip) push(st, `\u{1F3F3}\uFE0F\u200D\u{1F308} Something else rearranges with it: you're ${flip.toLowerCase()}.`);
          }, emergent: { selfAwareness: 8 }, feed: "\u{1F98B} You know who you are now. The world can catch up on your schedule. (Coming out options are in the People tab.)" } },
          { label: "Bury it. It's too much.", fx: { run: (st) => {
            st.discovered.gender = true;
            const flip = syncOrientationToGender(st);
            if (flip) push(st, `\u{1F3F3}\uFE0F\u200D\u{1F308} Something else rearranges with it too: ${flip.toLowerCase()}. One truth at a time is already a lot.`);
          }, stats: { happiness: -6 }, flags: { buried: true }, feed: "\u{1F98B} You pushed the knowledge down where it hums like a fridge at night. It will keep." } }
        ]
      } };
    } },
    { id: "graduation", at: 6570, run: (s) => {
      const gpa = Object.values(s.education.subjects).reduce((a, b) => a + b, 0) / Object.keys(SUBJECTS).length;
      const bonus = (s.education.extra ? 8 : 0) + { Poor: 0, Working: 2, Middle: 5, Wealthy: 12 }[s.profile.cls];
      const score = gpa + bonus;
      const opts = [];
      if (score > 82) opts.push({ label: `\u{1F3DB} ${COLLEGE_TIERS.prestige.name} \u2014 admitted! (${s.profile.curSym}${collegeFee(s, "prestige")}/yr)`, fx: { run: (st) => startCollege(st, "prestige"), feed: "" } });
      if (score > 62) opts.push({ label: `\u{1F393} ${COLLEGE_TIERS.uni.name} (${s.profile.curSym}${collegeFee(s, "uni")}/yr)`, fx: { run: (st) => startCollege(st, "uni"), feed: "" } });
      opts.push({ label: `\u{1F4D7} ${COLLEGE_TIERS.state.name} (${s.profile.curSym}${collegeFee(s, "state")}/yr)`, fx: { run: (st) => startCollege(st, "state"), feed: "" } });
      opts.push({ label: "\u{1F4BC} Skip college \u2014 straight to work", fx: { run: (st) => {
        st.education.stage = "done";
      }, feed: "\u{1F393} High school done, diploma in hand. You chose the world over the lecture hall. The job board awaits (\u{1F3AF} Act \u2192 Look for work)." } });
      return { event: {
        emoji: "\u{1F393}",
        title: "Graduation day",
        text: `Caps in the air. Final grade average: ${Math.round(gpa)}%${s.education.extra ? `, plus your ${s.education.extra} record` : ""}. ${score > 82 ? "The letters that came back include a thick envelope from a prestigious university." : score > 62 ? "Solid options on the table." : "Your options are modest but real."} What's next?`,
        options: opts
      } };
    } }
  ];
  function startCollege(st, tier) {
    const y = yearOf(st);
    const majors = MAJORS.filter((m) => m !== "Computer Science" || y >= 1978);
    st.pending = {
      emoji: "\u{1F4DA}",
      title: "Choose your major",
      text: `${COLLEGE_TIERS[tier].name}. Four years (six for Medicine). What do you study?`,
      options: majors.map((m) => ({ label: m, fx: { run: (s2) => {
        const help = { Wealthy: 1, Middle: 0.5, Working: 0.25, Poor: 0 }[s2.profile.cls];
        s2.education.college = { tier, major: m, startDay: s2.ageDays, gpa: 65, help };
        s2.education.stage = "college";
        push(s2, `\u{1F3EB} You enrolled: ${m} at ${COLLEGE_TIERS[tier].name}. ${help >= 1 ? "Family's covering tuition." : help > 0 ? "Family covers part; the rest is on you." : "Every cent of tuition is on you."}`);
      } } }))
    };
  }
  function inSchool(s) {
    return ["primary", "middle", "high"].includes(s.education.stage);
  }
  function partnerPick(s, filter) {
    const list = Object.entries(s.romance).filter(([, p]) => filter(p));
    return list.length ? pick(list) : null;
  }
  var POOL = [
    /* ——— life texture ——— */
    { id: "fever", w: 2, minAge: 1, maxAge: 90, cd: 900, run: () => ({ auto: ["\u{1F912} You caught a nasty fever. A week of soup, sweat and boredom \u2014 then it passed."], fx: { stats: { health: -2 } } }) },
    { id: "outing", w: 4, minAge: 3, maxAge: 14, cd: 90, run: (s) => ({ auto: [pick([
      `\u{1F333} ${s.family.dad.name} took you to the park. He ${s.family.dad.warmth > 55 ? "actually played, tie loosened, laughing" : "sat on a bench and checked his watch"}.`,
      `\u{1F370} ${s.family.mom.name} baked with you all afternoon. Flour everywhere. Worth it.`,
      `\u{1F4FB} A long car ride with the whole family, everyone singing badly to the radio.`
    ])], fx: { stats: { happiness: 3 } } }) },
    { id: "allowance", w: 3, minAge: 6, maxAge: 15, cd: 45, cond: (s) => !s.flags.job, run: (s) => {
      const amt = { Poor: rnd(1, 3), Working: rnd(2, 6), Middle: rnd(5, 12), Wealthy: rnd(15, 40) }[s.profile.cls];
      return { auto: [`\u{1F4B0} Allowance day: +${s.profile.curSym}${amt}.`], fx: { money: amt } };
    } },
    { id: "news", w: 2, minAge: 9, maxAge: 90, cd: 400, run: (s) => ({ auto: [`\u{1F4F0} ${decadeNews(yearOf(s))}`], fx: { stats: { smarts: 1 } } }) },
    { id: "reportCard", w: 3, minAge: 6, maxAge: 17, cd: 330, cond: inSchool, run: (s) => {
      const g = (v) => v > 80 ? "A" : v > 65 ? "B" : v > 45 ? "C" : v > 30 ? "D" : "F";
      const line = Object.entries(SUBJECTS).map(([k, n]) => `${n} ${g(s.education.subjects[k])}`).join(" \xB7 ");
      const gpa = Object.values(s.education.subjects).reduce((a, b) => a + b, 0) / Object.keys(SUBJECTS).length;
      return { auto: [`\u{1F9FE} Report card \u2014 ${line}. ${gpa > 75 ? s.family.mom.name + " put it on the fridge." : gpa < 40 ? "Dinner was very quiet that night." : "Nobody cheered, nobody yelled."}`], fx: gpa > 75 ? { stats: { happiness: 2 } } : gpa < 40 ? { stats: { happiness: -3 } } : {} };
    } },
    { id: "exam", i: 1, w: 3, minAge: 6, maxAge: 17, cd: 300, cond: inSchool, run: () => {
      const k = pick(Object.keys(SUBJECTS));
      return { event: { emoji: "\u{1F4DD}", title: `${SUBJECTS[k]} exam looming`, text: `A big ${SUBJECTS[k]} test was just announced. It goes on the record.`, options: [
        { label: "Study hard all week", fx: { subj: { [k]: 5 }, stats: { happiness: -1 }, feed: `You ground through ${SUBJECTS[k]} till it hurt. Top marks.` } },
        { label: "Study a bit, live a bit", fx: { subj: { [k]: 2 }, stats: { happiness: 2 }, feed: `Balanced week, decent ${SUBJECTS[k]} grade. No regrets.` } },
        { label: "Wing it", fx: { subj: { [k]: -2 }, stats: { happiness: 2 }, feed: `You winged the ${SUBJECTS[k]} test. It showed. The afternoon at the creek was legendary though.` } }
      ] } };
    } },
    { id: "scrape", i: 1, w: 2, minAge: 4, maxAge: 12, cd: 700, run: () => ({ event: { emoji: "\u{1F6B2}", title: "The big hill", text: "The neighborhood kids dare you to ride your bike down the steep hill.", options: [
      { label: "Send it", fx: { stats: { health: -3, happiness: 5 }, emergent: { courage: 5 }, feed: "You flew. You crashed. You bled. You became briefly famous on the block." } },
      { label: "Walk the bike down", fx: { emergent: { prudence: 5 }, feed: "You walked it down. Someone called you chicken. Your knees remained intact." } }
    ] } }) },
    { id: "stray", i: 1, w: 2, minAge: 5, maxAge: 13, once: true, cond: (s) => !s.friends.pet, run: (s) => {
      const isDog = Math.random() < 0.6;
      const name = isDog ? pick(PET_DOG) : pick(PET_CAT);
      const parentsOk = (s.family.mom.warmth + s.family.dad.warmth) / 2 > 45;
      return { event: { emoji: isDog ? "\u{1F415}" : "\u{1F408}", title: "It followed you home", text: `A scruffy stray ${isDog ? "dog" : "cat"} has decided you are its person. It's sitting on the doorstep looking hopeful.`, options: [
        { label: "Beg your parents to keep it", fx: parentsOk ? { addFriend: { key: "pet", name, role: isDog ? "Dog \u{1F415}" : "Cat \u{1F408}", rel: 80, pet: true }, stats: { happiness: 6 }, feed: `After a family council, the verdict came in: ${name} stays. Best day of the year.` } : { stats: { happiness: -4 }, feed: `Your parents said no. Firmly. You left food out on the porch for a week anyway.` } },
        { label: "Find it another home", fx: { stats: { happiness: 2 }, emergent: { kindness: 4 }, feed: `You knocked on doors until the ${isDog ? "dog" : "cat"} had a family. Not yours. Still counts.` } },
        { label: "Shoo it away", fx: { stats: { happiness: -2 }, emergent: { kindness: -3 }, feed: "You shooed it off. It looked back twice. You thought about it more than you'd admit." } }
      ] } };
    } },
    { id: "petLife", w: 3, minAge: 5, maxAge: 90, cd: 120, cond: (s) => !!s.friends.pet, run: (s) => {
      const p = s.friends.pet;
      const dog = p.role.includes("Dog");
      return { auto: [pick(dog ? [
        `\u{1F415} ${p.name} destroyed a shoe and showed zero remorse. Impossible to stay mad.`,
        `\u{1F415} ${p.name} learned to catch. The whole street applauded.`,
        `\u{1F415} Rainy day. ${p.name} smelled terrible and insisted on cuddling anyway.`
      ] : [
        `\u{1F408} ${p.name} brought you a "gift". You screamed. ${p.name} was proud.`,
        `\u{1F408} ${p.name} slept on your homework. The homework was late. Worth it.`,
        `\u{1F408} ${p.name} knocked a glass off the table while maintaining eye contact.`
      ])], fx: { stats: { happiness: 2 }, relF: { pet: 2 } } };
    } },
    { id: "hobbyBeat", i: 1, w: 2, minAge: 8, maxAge: 17, cd: 300, cond: (s) => !!s.flags.hobby, run: (s) => {
      const h = s.flags.hobby;
      const skillKey = { music: "music", sport: "athletics", art: "art", games: "gaming" }[h];
      const skill = s.emergent[skillKey] || 50;
      const good = skill > 62;
      const st = {
        music: { emoji: "\u{1F3A4}", title: "The school recital", text: "Your name is on the recital program. The gym will be full.", win: "You played it clean. Actual applause, not polite applause.", lose: "You fumbled the middle section. The floor declined to swallow you. You survived." },
        sport: { emoji: "\u{1F3C6}", title: "The big match", text: "Coach is finally putting you in \u2014 and the score is tied.", win: "You made the play. Your teammates carried the celebration for a week.", lose: "You missed the moment. Coach clapped your shoulder anyway: 'Next one's yours.'" },
        art: { emoji: "\u{1F5BC}\uFE0F", title: "The art contest", text: "The city youth art contest is taking submissions.", win: "Your piece took second place. It hung in the library for a month.", lose: "No ribbon this time. An old lady stared at your piece for five whole minutes though." },
        games: { emoji: "\u{1F47E}", title: "The tournament", text: "There's a local tournament with your game in it.", win: "You made the finals. Somewhere, a rival typed 'gg' through tears.", lose: "Knocked out early by a kid half your size. You took notes." }
      }[h];
      return { event: { emoji: st.emoji, title: st.title, text: st.text, options: [
        { label: "Give it everything", fx: good ? { emergent: { [skillKey]: 5 }, stats: { happiness: 6 }, feed: `${st.emoji} ${st.win}` } : { emergent: { [skillKey]: 6, courage: 3 }, stats: { happiness: -2 }, feed: `${st.emoji} ${st.lose}` } },
        { label: "Skip it \u2014 not ready", fx: { emergent: { prudence: 2 }, stats: { happiness: -1 }, feed: "You sat this one out. The itch to compete didn't go away." } }
      ] } };
    } },
    { id: "teenJobOffer", i: 1, w: 3, minAge: 14, maxAge: 17, once: true, cond: (s) => !s.flags.job && !s.career.job, run: (s) => {
      const y = yearOf(s);
      const j1 = y < 2005 ? { k: "paper", label: "\u{1F5DE} Paper route (early mornings)" } : { k: "delivery", label: "\u{1F6F5} Delivery gigs (weekends)" };
      return { event: { emoji: "\u{1F4BC}", title: "First real money", text: "You're old enough to earn now. A few doors are open \u2014 each shapes your weeks differently.", options: [
        { label: j1.label, fx: { flags: { job: j1.k }, emergent: { discipline: 6 }, feed: "You took the job. Your alarm clock became your nemesis. Your wallet became your friend." } },
        { label: "\u{1F6D2} Grocery store shifts", fx: { stats: { health: -1, smarts: 1 }, flags: { job: "store" }, feed: "You got the apron and the name tag. You now know exactly where everything is, forever." } },
        { label: "\u{1F9D2} Babysitting the neighbors' kid", fx: { flags: { job: "sitter" }, emergent: { kindness: 4 }, feed: "You're officially in charge of a small chaotic human on Fridays. Pays surprisingly well." } },
        { label: "Not yet \u2014 school and life first", fx: { stats: { happiness: 2, smarts: 1 }, feed: "You passed for now. Money can wait; the creek and your friends cannot." } }
      ] } };
    } },
    { id: "teenPayday", w: 4, minAge: 14, maxAge: 19, cd: 30, cond: (s) => !!s.flags.job && !s.career.job, run: (s) => {
      const amt = rnd(25, 70);
      const flavor = { paper: "\u{1F5DE} Dawn route done all month.", delivery: "\u{1F6F5} A month of weekend deliveries.", store: "\u{1F6D2} Four weeks of register duty.", sitter: "\u{1F9D2} Four Fridays of glitter, tantrums and cartoons." }[s.flags.job] || "\u{1F4BC} Payday.";
      return { auto: [`${flavor} +${s.profile.curSym}${amt}.`], fx: { money: amt } };
    } },
    { id: "dance", i: 1, w: 2, minAge: 12, maxAge: 15, once: true, run: (s) => {
      const era = eraAcceptance(yearOf(s));
      const queer = isQueerO(s) && s.flags.seedOrientation;
      return { event: {
        emoji: "\u{1FAA9}",
        title: "The school dance",
        text: queer ? `The school dance is coming. Everyone's pairing off along the expected lines. There's someone you'd actually like to go with \u2014 and it's not who anyone expects.` : "The school dance is coming. Posters everywhere. Panic levels rising.",
        options: [
          queer ? { label: "Ask the person you actually want to ask", fx: era > 60 ? { emergent: { courage: 8 }, stats: { happiness: 5 }, feed: "You asked. They said yes. A few heads turned; most people just danced. It was a good night." } : { emergent: { courage: 8 }, feed: "You asked, heart hammering.", next: { emoji: "\u{1FAC0}", title: "The answer", text: `"I want to," they whisper, "but people would talk. You know how it is here." They suggest going 'as friends' in the group.`, options: [
            { label: "Go as 'friends' \u2014 close is close", fx: { stats: { happiness: 3 }, emergent: { selfAwareness: 4 }, feed: "You danced in the group, two feet apart, grinning at a shared secret. Not everything, but not nothing." } },
            { label: "Skip the dance together instead", fx: { stats: { happiness: 5 }, emergent: { courage: 3 }, feed: "You skipped it and split a milkshake where nobody knew you. Best dance you never attended." } }
          ] } } } : { label: "Ask your crush to go", fx: Math.random() < 0.55 ? { stats: { happiness: 6 }, emergent: { courage: 6 }, feed: "They said yes. You practiced exactly one dance move. It was enough." } : { stats: { happiness: -3 }, emergent: { courage: 6 }, feed: "They already had a date. Brutal. You went with friends and had a suspiciously great time anyway." } },
          { label: "Go with your friends as a pack", fx: { stats: { happiness: 4 }, feed: "The friend group went as a unit, ruled the snack table, and invented a dance that got banned." } },
          { label: "Dances are not your scene", fx: { stats: { happiness: -1, smarts: 1 }, feed: "You stayed home. By all reports, the punch was warm and the DJ was somebody's uncle. No regrets." } }
        ]
      } };
    } },
    { id: "rumor", i: 1, w: 2, minAge: 11, maxAge: 16, once: true, cond: (s) => s.flags.seedOrientation || s.flags.seedGender, run: (s) => {
      const era = eraAcceptance(yearOf(s));
      return { event: { emoji: "\u{1F5E3}\uFE0F", title: "The rumor", text: `Someone at school has started whispering about you being "different". ${era < 40 ? "In this era, that kind of talk can turn dangerous fast." : era < 70 ? "Most kids don't care much \u2014 but the loud ones are loud." : "It's mostly a non-issue these days, but it still stings to be talked about."}`, options: [
        { label: "Confront the whisperer directly", fx: { emergent: { courage: 7 }, feed: "You walked straight up to them at lunch.", next: { emoji: "\u2696\uFE0F", title: "Face to face", text: `Caught off guard, they scoff: "It's just a joke, relax." Half the cafeteria is watching.`, options: [
          { label: `"Say it again. Louder."`, fx: { emergent: { courage: 6 }, stats: { happiness: 3 }, feed: "They didn't say it again. The whispering dried up. Some quiet kids started nodding at you in the halls." } },
          { label: `"Whatever you need to feel big."`, fx: { emergent: { selfAwareness: 5 }, feed: "You walked away on your terms. Somehow that landed harder than shouting." } }
        ] } } },
        { label: "Let your oldest friend run interference", cond: (st) => !!st.friends.bff, fx: { stats: { happiness: 2 }, relF: { bff: 6 }, feed: "your oldest friend, terrifyingly efficient, dismantled the rumor in two days flat. You owe them a lifetime of snacks." } },
        { label: "Ignore it until it dies", fx: { emergent: { prudence: 4 }, stats: { happiness: -3 }, feed: "You waited it out. Rumors starve without reactions \u2014 but the waiting cost you some sleep." } }
      ] } };
    } },
    { id: "thaw", w: 2, minAge: 13, maxAge: 90, cd: 200, cond: (s) => Object.keys(s.flags).some((k) => k.startsWith("thaw_") && s.ageDays - s.flags[k] > 180), run: (s) => {
      const k = Object.keys(s.flags).find((k2) => k2.startsWith("thaw_") && s.ageDays - s.flags[k2] > 180);
      const key = k.replace("thaw_", "");
      const p = s.family[key] || s.friends[key];
      if (!p) {
        delete s.flags[k];
        return { auto: [] };
      }
      delete s.flags[k];
      return { auto: [`\u{1F324} ${p.name} knocked on your door with ${p.warmth > 50 ? "your favorite food and watery eyes" : "an awkward cough and a genuine question"}. "I've been reading. Asking around. I want to understand." The ice is melting, slowly, the way real ice does.`], fx: key in s.family ? { rel: { [key]: 12 } } : { relF: { [key]: 12 } } };
    } },
    { id: "rift", w: 1, minAge: 13, maxAge: 90, cd: 400, cond: (s) => Object.keys(s.flags).some((k) => k.startsWith("rift_") && s.ageDays - s.flags[k] > 365), run: (s) => {
      const k = Object.keys(s.flags).find((k2) => k2.startsWith("rift_") && s.ageDays - s.flags[k2] > 365);
      const key = k.replace("rift_", "");
      const p = s.family[key] || s.friends[key];
      if (!p) {
        delete s.flags[k];
        return { auto: [] };
      }
      delete s.flags[k];
      if (p.kindness > 55) return { event: { emoji: "\u{1F54A}", title: "An olive branch", text: `${p.name} calls, voice unsteady. "I said things I keep hearing at night. I don't want to lose you over my own smallness." A year of silence hangs on your answer.`, options: [
        { label: "Meet them halfway", fx: key in s.family ? { rel: { [key]: 20 }, stats: { happiness: 6 }, feed: `You met for coffee. It was stilted, then it wasn't. Repair is slower than rupture \u2014 but it's real.` } : { relF: { [key]: 20 }, stats: { happiness: 6 }, feed: `You met for coffee. Repair is slower than rupture \u2014 but it's real.` } },
        { label: "Not yet. The wound is still open.", fx: { emergent: { selfAwareness: 4 }, feed: `"Not yet," you said, and meant the 'yet'. Boundaries are also a kind of love \u2014 for yourself.` } }
      ] } };
      return { auto: [`\u{1F9CA} The silence with ${p.name} has become geography \u2014 a country neither of you visits.`] };
    } },
    /* ——— ROMANCE ——— */
    { id: "meet", i: 1, w: 3, minAge: 15, maxAge: 75, cd: 520, cond: (s) => s.discovered.orientation && activePartners(s).length < 3, run: (s) => {
      const g = candidateGender(s);
      const name = candidateName(s, g);
      const y = yearOf(s);
      const age = ageYears(s);
      const ace = s.hidden.orientation === "Asexual";
      const venue = age < 18 ? pick(["in study hall", "through your oldest friend's chaotic friend circle", "at the record store", "in the library, reaching for the same book"]) : y < 1995 ? pick(["at a friend's party", "at work", "at the laundromat, of all places", isOutQueer(s) && eraAcceptance(y) < 50 ? "at a bar you had to know someone to find" : "at a neighborhood bar"]) : y < 2013 ? pick(["in an internet chatroom that got surprisingly sincere", "through a dating site with terrible photos", "at a friend's barbecue"]) : pick(["on a dating app (their bio was actually funny)", "at a friend's game night", "in the comments of the same niche forum"]);
      const desc = ace ? `Someone whose company feels like a warm room: ${name}. No fireworks \u2014 something steadier and rarer.` : `Someone with a laugh you keep replaying: ${name}.`;
      const spark = pick([
        `You met ${name} ${venue}. ${desc}`,
        `${name}, ${venue}. You talked for two hours and it felt like twenty minutes, which is the oldest warning sign there is.`,
        `You met ${name} ${venue} and said something stupid immediately. ${name} laughed at it \u2014 with you, not at you. Dangerous.`,
        `${name}. Met ${venue}. You've already told two people about them, which you noticed while telling the second one.`,
        `You met ${name} ${venue}. Nothing dramatic happened. You just kept finding reasons to stay in the conversation.`
      ]);
      return { event: { emoji: "\u{1F498}", title: pick(["Someone new", "A person appears", "Unexpected", "Worth noticing"]), text: spark, options: [
        { label: "Pursue it", fx: { addRomance: { name, g }, stats: { happiness: 4 }, feed: `\u{1F498} You and ${name} are seeing each other. The days got a little brighter and a little more terrifying.` } },
        { label: "Friends is enough", fx: { stats: { happiness: 1 }, run: (st) => {
          const key = "f" + (st.flags.fSeq = (st.flags.fSeq || 0) + 1);
          st.friends[key] = makePerson(name, "Friend", { rel: 55 });
        }, feed: `You kept ${name} as a friend. Good friends are also rare.` } },
        { label: "Not right now", fx: { feed: `You let the moment pass. It waved politely on its way out.` } }
      ] } };
    } },
    { id: "dtr", i: 1, w: 3, minAge: 15, maxAge: 90, cd: 200, cond: (s) => !!partnerPick(s, (p) => p.status === "dating" && p.rel > 60), run: (s) => {
      const [key, p] = partnerPick(s, (q) => q.status === "dating" && q.rel > 60);
      const others = activePartners(s).filter(([k2]) => k2 !== key);
      return { event: { emoji: "\u{1FAC0}", title: pick(["The talk", "Defining it", "The question", "Where is this going?"]), text: `${pick([
        `${p.name} sets down their cup: "What are we, exactly?" The room holds its breath.`,
        `It comes out sideways, on a walk home: "I don't know what to call you when I talk about you." ${p.name} won't look at you.`,
        `"So." ${p.name} does the thing with their hands. "Are we... doing this properly, or are we pretending we're not?"`,
        `${p.name} asks it at the worst possible moment \u2014 in a car park, engine running \u2014 because the good moments kept not happening.`
      ])}${others.length ? ` (You're also seeing ${others.map(([, o]) => o.name).join(" and ")}.)` : ""}`, options: [
        { label: "Exclusive. Just us.", fx: { setR: { [key]: { status: "serious", role: "Partner" } }, relR: { [key]: 10 }, stats: { happiness: 4 }, run: (st) => {
          activePartners(st).filter(([k2]) => k2 !== key).forEach(([k2, o]) => {
            push(st, `\u{1F494} You ended things with ${o.name} to be all-in. It stung more than expected.`);
            doBreakup(st, k2);
          });
        }, feed: `\u{1FAC0} "Just us," you said, and meant it. ${p.name} smiled like a lamp turning on.` } },
        { label: "Propose an open relationship", fx: { run: (st) => {
          const q = st.romance[key];
          const ok = q.politics > 55 || q.loyalty < 45;
          if (ok) {
            q.status = "serious";
            q.role = "Partner";
            q.openOk = true;
            activePartners(st).forEach(([, o]) => {
              o.openOk = true;
            });
            push(st, `\u{1FAC0} ${q.name} considered it honestly and agreed: committed and open, with rules you wrote together. Radical honesty as a love language.`);
          } else {
            q.rel = clamp(q.rel - 12);
            push(st, `\u{1FAC0} ${q.name} went quiet. "That's not what I want." The word 'open' now sits between you like a third chair.`);
          }
        }, feed: "" } },
        { label: "Keep it casual", fx: { relR: { [key]: -8 }, feed: `"Let's not label it," you said. ${p.name} nodded in a way that wasn't quite a nod.` } }
      ] } };
    } },
    { id: "jealousy", i: 1, w: 3, minAge: 15, maxAge: 90, cd: 1200, cond: (s) => {
      const a = activePartners(s);
      return a.length >= 2 && a.some(([, p]) => !p.openOk) && s.ageDays - (s.flags.jealousyDay || 0) > 1400;
    }, run: (s) => {
      s.flags.jealousyDay = s.ageDays;
      const a = activePartners(s);
      const [k1, p1] = a[0];
      const [k2, p2] = a[1];
      return { event: { emoji: "\u{1F525}", title: "Busted", text: `${p1.name} saw you with ${p2.name}. There is no version of this where you weren't holding hands. The call comes that night, voice flat: "Explain."`, options: [
        { label: `Choose ${p1.name} \u2014 end it with ${p2.name}`, fx: { breakup: { key: k2, hard: true }, relR: { [k1]: -15 }, feed: `You ended it with ${p2.name} and begged ${p1.name} for a second chance. You got one \u2014 on probation. Trust rebuilds at the speed of stone.` } },
        { label: `Choose ${p2.name} \u2014 end it with ${p1.name}`, fx: { breakup: { key: k1, hard: true }, feed: `You chose ${p2.name}. ${p1.name}'s last message was short enough to memorize.` } },
        { label: "Come clean and ask them both for openness", fx: { run: (st) => {
          const q1 = st.romance[k1], q2 = st.romance[k2];
          const ok1 = q1.politics > 60, ok2 = q2.politics > 60;
          if (ok1 && ok2) {
            q1.openOk = q2.openOk = true;
            q1.rel = clamp(q1.rel - 8);
            q2.rel = clamp(q2.rel - 8);
            push(st, `\u{1F525} Somehow, brutal honesty landed. New rules, written down, everyone bruised but standing. You will not get this lucky twice.`);
          } else {
            push(st, `\u{1F525} It went as well as juggling knives. You lost them both in one conversation.`);
            doBreakup(st, k1, true);
            doBreakup(st, k2, true);
          }
        }, feed: "" } }
      ] } };
    } },
    { id: "partnerCheats", i: 1, w: 1, minAge: 16, maxAge: 90, cd: 600, cond: (s) => !!partnerPick(s, (p) => ["serious", "engaged", "married"].includes(p.status) && p.loyalty < 40 && !p.openOk), run: (s) => {
      const [key, p] = partnerPick(s, (q) => ["serious", "engaged", "married"].includes(q.status) && q.loyalty < 40 && !q.openOk);
      return { event: { emoji: "\u{1F494}", title: "The lipstick-on-collar moment", text: `The evidence isn't ambiguous. ${p.name} has been seeing someone else. When you confront them, they don't even deny it \u2014 they just deflate.`, options: [
        { label: "End it. Now.", fx: { breakup: { key, hard: true }, emergent: { selfAwareness: 5 }, feed: `\u{1F494} You ended it standing up. It hurt like surgery \u2014 the kind that saves you.` } },
        { label: "Try to rebuild", fx: { relR: { [key]: -20 }, stats: { happiness: -5 }, feed: `You stayed. Some days that feels brave; other days it feels like holding your breath. Time will vote.` } }
      ] } };
    } },
    { id: "coupleBeat", w: 4, minAge: 15, maxAge: 90, cd: 90, cond: (s) => activePartners(s).length > 0, run: (s) => {
      const [key, p] = pick(activePartners(s));
      return { auto: [pick([
        `\u{1F306} ${p.name} showed up unannounced with takeout exactly when you needed it. How do they always know?`,
        `\u{1F602} You and ${p.name} laughed so hard at nothing that a stranger asked what was funny. Impossible to explain.`,
        `\u{1F327} A whole rainy Sunday with ${p.name}: records, blankets, zero productivity. Perfect.`,
        `\u{1F4AC} A tiny argument with ${p.name} about dishes that was secretly about feeling seen. You figured that out together. Growth.`
      ])], fx: { relR: { [key]: 3 }, stats: { happiness: 2 } } };
    } },
    { id: "proposal", i: 1, w: 2, minAge: 20, maxAge: 80, cd: 400, cond: (s) => !s.spouse && !!partnerPick(s, (p) => p.status === "serious" && p.rel > 78), run: (s) => {
      const [key, p] = partnerPick(s, (q) => q.status === "serious" && q.rel > 78);
      const legal = marriageLegal(s, p);
      const lawYear = COUNTRIES[s.profile.country].ssm;
      if (legal) return { event: { emoji: "\u{1F48D}", title: "The question", text: `You've been carrying the thought around like a ring box. It's ${p.name}. It's been ${p.name} for a while.`, options: [
        { label: "Propose", fx: { run: (st) => {
          const q = st.romance[key];
          if (q.rel > 82 || Math.random() < 0.8) {
            q.status = "engaged";
            q.role = "Fianc\xE9(e)";
            push(st, `\u{1F48D} You asked. ${q.name} said yes before you finished the sentence, then made you finish it anyway.`);
            st.stats.happiness = clamp(st.stats.happiness + 10);
          } else {
            q.rel = clamp(q.rel - 10);
            push(st, `\u{1F48D} You asked. ${q.name} loves you \u2014 and isn't ready. The ring went back in the drawer, heavier than before.`);
            st.stats.happiness = clamp(st.stats.happiness - 6);
          }
        }, feed: "" } },
        { label: "Not yet", fx: { feed: `The ring box stays hidden a while longer. No rush \u2014 you're building something that doesn't need a deadline.` } }
      ] } };
      return { event: { emoji: "\u{1F48D}", title: "The question (that the law won't hear)", text: `You want forever with ${p.name}. But it's ${yearOf(s)} in ${s.profile.country} \u2014 marriage between you two doesn't legally exist here yet.`, options: [
        { label: "Hold a commitment ceremony anyway", fx: { setR: { [key]: { status: "engaged", role: "Committed partner" } }, relR: { [key]: 12 }, stats: { happiness: 8 }, feed: `\u{1F56F} Rings, vows, your realest people in a living room. No paperwork \u2014 but nobody in that room doubted what they witnessed. (If the law ever changes, you can make it official.)` } },
        { label: "Wait for the law", fx: { emergent: { prudence: 3 }, feed: `You decided to wait for a wedding with legal weight. ${lawYear <= 2045 ? "History is moving \u2014 you can feel it." : "However long it takes."}` } }
      ] } };
    } },
    { id: "wedding", i: 1, w: 3, minAge: 20, maxAge: 85, cd: 200, cond: (s) => !s.spouse && !!partnerPick(s, (p) => p.status === "engaged" && marriageLegal(s, p)), run: (s) => {
      const [key, p] = partnerPick(s, (q) => q.status === "engaged" && marriageLegal(s, q));
      const same = sameSexCouple(s, p);
      const momIn = s.family.mom.deceased ? null : s.family.mom.acceptance > 45 || !same || !isOutQueer(s);
      const dadIn = s.family.dad.deceased ? null : s.family.dad.acceptance > 45 || !same || !isOutQueer(s);
      const guests = momIn && dadIn ? "Both your parents were there \u2014 your dad even cried, badly disguised as allergies." : momIn ? `Your mom came. ${s.family.dad.deceased ? "Your dad's chair sat empty, and everyone understood why." : "Your dad's chair sat empty, and you decided the day was too full to stare at it."}` : dadIn ? `Your dad showed up stiff but present. ${s.family.mom.deceased ? "Your mom's chair sat empty, and everyone understood why." : "Your mom's absence was its own guest."}` : `Your parents didn't come. Your real family \u2014 the chosen kind \u2014 filled every seat that mattered.`;
      return { event: { emoji: "\u{1F470}", title: "The wedding", text: `The date is set. You and ${p.name}. ${same ? `A marriage that people fought decades for \u2014 and now it's just... yours.` : "Everything is flowers and logistics."} How do you do it?`, options: [
        { label: "Big celebration", fx: { money: -Math.min(s.money, 3e3), run: (st) => {
          marry(st, key);
          push(st, `\u{1F470} A loud, glowing wedding. ${guests} You danced until your feet filed complaints.`);
        }, feed: "" } },
        { label: "Small and intimate", fx: { money: -Math.min(s.money, 500), run: (st) => {
          marry(st, key);
          push(st, `\u{1F470} Twelve people, one backyard, infinite fairy lights. ${guests}`);
        }, feed: "" } },
        { label: "Courthouse + diner breakfast", fx: { run: (st) => {
          marry(st, key);
          push(st, `\u{1F470} Ten minutes of paperwork, then pancakes. Married is married. ${guests}`);
        }, feed: "" } }
      ] } };
    } },
    { id: "lawChanged", w: 5, minAge: 18, maxAge: 90, cd: 100, cond: (s) => {
      const lp = partnerPick(s, (p) => p.status === "engaged" && p.role === "Committed partner");
      return lp && marriageLegal(s, lp[1]) && !s.flags.lawNoted;
    }, run: (s) => {
      s.flags.lawNoted = true;
      const [, p] = partnerPick(s, (q) => q.status === "engaged" && q.role === "Committed partner");
      return { auto: [`\u2696\uFE0F The law finally caught up with your life. Marriage with ${p.name} is now legal in ${s.profile.country}. The certificate was always just paper \u2014 and yet you both cried at the news.`] };
    } },
    { id: "anniversary", w: 2, minAge: 20, maxAge: 95, cd: 365, cond: (s) => !!s.spouse, run: (s) => {
      const p = s.romance[s.spouse];
      return { auto: [`\u{1F49E} Anniversary with ${p.name}. ${p.rel > 70 ? "You recreated your first date, badly, and laughed about everything that's changed." : "Dinner was nice. Quieter than it used to be."}`], fx: { relR: { [s.spouse]: 4 } } };
    } },
    { id: "rocky", i: 1, w: 2, minAge: 20, maxAge: 95, cd: 250, cond: (s) => !!s.spouse && s.romance[s.spouse].rel < 45, run: (s) => {
      const key = s.spouse;
      const p = s.romance[key];
      return { event: { emoji: "\u{1F32B}", title: "The distance", text: `The silences with ${p.name} have gotten furnished \u2014 you both live in them now. Something has to move.`, options: [
        { label: "Counseling / real work", fx: { relR: { [key]: 15 }, money: -200, stats: { happiness: 2 }, feed: `You both showed up, week after week. Slowly, the furniture got moved out of the silences.` } },
        { label: "A grand gesture", fx: { run: (st) => {
          const q = st.romance[key];
          if (Math.random() < 0.5) {
            q.rel = clamp(q.rel + 12);
            push(st, `You planned the trip you'd always postponed. Somewhere on day three, you found each other again.`);
          } else {
            push(st, `The gesture landed like a firework in the rain. Pretty, brief, then dark again.`);
          }
        }, money: -400, feed: "" } },
        { label: "File for divorce", fx: { run: (st) => {
          const nm = st.romance[key].name;
          doBreakup(st, key, false);
          push(st, `\u2696\uFE0F You and ${nm} divorced. The paperwork split the assets; nothing could split the years. You kept the record player and the lessons.`);
        }, feed: "" } }
      ] } };
    } },
    { id: "exRunIn", w: 1, minAge: 16, maxAge: 90, cd: 500, cond: (s) => Object.values(s.romance).some((p) => p.status === "ex"), run: (s) => {
      const [, p] = pick(Object.entries(s.romance).filter(([, q]) => q.status === "ex"));
      return { auto: [`\u{1FAE5} You ran into ${p.name} at the store. Two shopping carts, four seconds of eye contact, entire novels unspoken. You both chose the polite nod.`] };
    } },
    /* ——— COLLEGE ——— */
    { id: "tuition", i: 1, w: 4, minAge: 17, maxAge: 30, cd: 360, cond: (s) => !!s.education.college, run: (s) => {
      const c = s.education.college;
      const fee = collegeFee(s, c.tier);
      const owed = Math.round(fee * (1 - c.help));
      if (owed <= 0) return { auto: [`\u{1F3DB} Tuition came due. Family covered it. You sent a thank-you that didn't feel big enough.`] };
      if (s.money >= owed) return { event: { emoji: "\u{1F9FE}", title: "Tuition due", text: `${s.profile.curSym}${owed} due for the year. You have it \u2014 barely.`, options: [
        { label: "Pay cash", fx: { money: -owed, feed: `\u{1F9FE} Tuition paid in full. Your wallet echoes.` } },
        { label: "Take a loan, keep the cash", fx: { run: (st) => {
          st.education.debt += owed;
        }, feed: `\u{1F9FE} You took the loan. Future-you waves back with mild resentment. Debt: growing.` } }
      ] } };
      return { auto: [`\u{1F9FE} Tuition ${s.profile.curSym}${owed} \u2014 straight onto the loan pile. Total debt now ${s.profile.curSym}${s.education.debt + owed}.`], fx: { run: (st) => {
        st.education.debt += owed;
      } } };
    } },
    { id: "collegeLife", i: 1, w: 4, minAge: 17, maxAge: 30, cd: 150, cond: (s) => !!s.education.college, run: (s) => {
      const c = s.education.college;
      return { event: { emoji: "\u{1F392}", title: pick(["Midterm crunch", "The famous party", "All-nighter season"]), text: `College is a machine that runs on coffee and choices. The week is overbooked: a wall of coursework and the social event of the semester.`, options: [
        { label: "Grind the coursework", fx: { run: (st) => {
          st.education.college.gpa = clamp(st.education.college.gpa + 5);
        }, stats: { happiness: -2 }, feed: `You chose the library. GPA now ${(Math.round(clamp(c.gpa + 5) / 2.5) / 10).toFixed(1)}. The party, by all accounts, peaked at 1 a.m. without you.` } },
        { label: "Balance both, sleep neither", fx: { run: (st) => {
          st.education.college.gpa = clamp(st.education.college.gpa + 2);
        }, stats: { health: -2, happiness: 3 }, feed: `You did both and slept four hours. Legendary week. Your body has filed a complaint for later.` } },
        { label: "The party. Obviously.", fx: { run: (st) => {
          st.education.college.gpa = clamp(st.education.college.gpa - 4);
        }, stats: { happiness: 5 }, feed: `The party entered campus folklore and you were in the middle of it. The midterm... also happened.` } }
      ] } };
    } },
    { id: "dropoutRisk", i: 1, w: 3, minAge: 17, maxAge: 30, cd: 300, cond: (s) => !!s.education.college && (s.education.college.gpa < 40 || s.stats.happiness < 25), run: (s) => ({ event: { emoji: "\u{1F573}", title: "The edge", text: `${s.education.college.gpa < 40 ? "Academic probation letter, thin envelope, heavy words." : "You've stopped going to lectures. Getting out of bed is the whole syllabus."} Everything says quit.`, options: [
      { label: "Dig in \u2014 ask for help, restructure everything", fx: { run: (st) => {
        st.education.college.gpa = clamp(st.education.college.gpa + 12);
      }, stats: { happiness: 4 }, emergent: { discipline: 8 }, feed: `You asked for help \u2014 advisors, friends, extensions. Turns out that's not weakness; it's the actual skill.` } },
      { label: "Drop out", fx: { run: (st) => {
        st.education.college = null;
        st.education.stage = "done";
      }, stats: { happiness: 3 }, feed: `\u{1F573} You walked away from college. Relief first, questions later. The debt, sadly, graduated with honors.` } }
    ] } }) },
    { id: "collegeGrad", w: 1, minAge: 19, maxAge: 40, cd: 60, cond: (s) => !!s.education.college && s.ageDays - s.education.college.startDay >= (s.education.college.major === "Medicine" ? 2190 : 1460), run: (s) => {
      gainDegree(s);
      return { auto: [] };
    } },
    /* ——— CAREER ——— */
    { id: "salary", w: 6, minAge: 16, maxAge: 80, cd: 30, cond: (s) => !!s.career.job, run: (s) => {
      const j = s.career.job;
      let net = j.salary;
      let note = "";
      if (s.education.debt > 0) {
        const pay = Math.min(s.education.debt, Math.round(j.salary * 0.15));
        s.education.debt -= pay;
        net -= pay;
        note = ` (\u2212${s.profile.curSym}${pay} to loans${s.education.debt === 0 ? " \u2014 DEBT CLEARED \u{1F389}" : ""})`;
      }
      return { auto: [`\u{1F4B5} Payday: +${s.profile.curSym}${net} \u2014 ${j.title}, ${INDUSTRIES[j.industry].name}.${note}`], fx: { money: net } };
    } },
    { id: "hustleIncome", w: 3, minAge: 18, maxAge: 85, cd: 45, cond: (s) => !!s.career.sideHustle, run: (s) => {
      const h = s.career.sideHustle;
      const amt = rnd(50, 120) * h.level;
      return { auto: [`\u{1F680} Side hustle (${h.type}) brought in +${s.profile.curSym}${amt}.`], fx: { money: amt } };
    } },
    { id: "hustleGrow", i: 1, w: 2, minAge: 18, maxAge: 85, cd: 400, cond: (s) => !!s.career.sideHustle && s.career.sideHustle.level < 4, run: (s) => {
      const h = s.career.sideHustle;
      return { event: { emoji: "\u{1F4C8}", title: "The hustle wants more", text: `Your ${h.type} operation is at capacity. Growth means investment \u2014 ${s.profile.curSym}${h.level * 400} and real hours.`, options: [
        { label: `Invest ${s.profile.curSym}${h.level * 400}`, cond: (st) => st.money >= h.level * 400, fx: { money: -(h.level * 400), run: (st) => {
          st.career.sideHustle.level += 1;
        }, stats: { happiness: 3 }, feed: `\u{1F4C8} You leveled up the ${h.type} hustle. It's starting to look suspiciously like a real business.` } },
        { label: "Keep it small and sane", fx: { feed: `You kept the hustle cozy. Not everything needs to scale.` } },
        ...h.level >= 3 && s.career.job ? [{ label: "Quit the day job \u2014 go all in", fx: { run: (st) => {
          push(st, `\u{1F680} You handed in your notice and went full-time on the ${h.type} business. Terrifying. Correct? Time will tell.`);
          st.career.job = null;
          st.career.sideHustle.level += 1;
        }, feed: "" } }] : []
      ] } };
    } },
    { id: "politics1", i: 1, w: 3, minAge: 16, maxAge: 80, cd: 250, cond: (s) => !!s.career.job, run: (s) => {
      const j = s.career.job;
      return { event: { emoji: "\u{1F3E2}", title: "Credit where credit isn't due", text: `In the all-hands, a colleague presents your work \u2014 your late nights, your idea \u2014 under their name. ${j.boss} nods along, impressed at the wrong person.`, options: [
        { label: "Correct the record, publicly and calmly", fx: { run: (st) => {
          st.career.job.perf = clamp(st.career.job.perf + 8);
        }, emergent: { courage: 6 }, feed: `"Happy to walk through the details \u2014 I built it." Two sentences, zero drama, permanent respect. ${j.boss} took note.` } },
        { label: "Talk to the boss privately after", fx: { run: (st) => {
          st.career.job.perf = clamp(st.career.job.perf + 4);
        }, emergent: { prudence: 4 }, feed: `You laid it out privately with receipts. ${j.boss} fixed it quietly. The colleague avoids the coffee machine when you're there.` } },
        { label: "Let it slide", fx: { stats: { happiness: -4 }, feed: `You said nothing. The resentment took a desk next to yours and started attending all your meetings.` } }
      ] } };
    } },
    { id: "promotion", i: 1, w: 3, minAge: 17, maxAge: 75, cd: 400, cond: (s) => !!s.career.job && s.career.job.perf > 66 && s.career.job.tier < 4, run: (s) => {
      const j = s.career.job;
      const nt = INDUSTRIES[j.industry].titles[j.tier];
      const ns = rnd(...TIER_SALARY[j.tier + 1]);
      return { event: { emoji: "\u{1FA9C}", title: "The opening upstairs", text: `${j.boss} closes the door. "The ${nt} position is open. Your name keeps coming up. Interview's Thursday."`, options: [
        { label: "Go for it", fx: { run: (st) => {
          const jj = st.career.job;
          if (jj.perf > 78 || Math.random() < 0.7) {
            jj.tier += 1;
            jj.title = nt;
            jj.salary = ns;
            jj.perf = 55;
            push(st, `\u{1FA9C} You got it. ${nt}, ${st.profile.curSym}${ns}/mo. New title, new problems, better coffee.`);
            st.stats.happiness = clamp(st.stats.happiness + 6);
          } else {
            jj.perf = clamp(jj.perf + 5);
            push(st, `\u{1FA9C} They went with someone else. ${jj.boss} was honest about why, which somehow helped. Next opening has your name pencilled in.`);
          }
        }, feed: "" } },
        { label: "Pass \u2014 protect your life balance", fx: { stats: { happiness: 2 }, feed: `You passed on the ladder rung. The evenings you kept are their own promotion.` } }
      ] } };
    } },
    { id: "layoff", w: 6, minAge: 18, maxAge: 75, cd: 100, cond: (s) => !!s.career.job && [2008, 2020].includes(yearOf(s)) && !s.flags["laid" + yearOf(s)], run: (s) => {
      s.flags["laid" + yearOf(s)] = true;
      const j = s.career.job;
      if (Math.random() < 0.5) return { auto: [`\u{1F4C9} Layoffs swept through ${INDUSTRIES[j.industry].name}. Your row of desks emptied \u2014 yours survived. Survivor's guilt comes with extra workload.`] };
      const sev = j.salary * 2;
      return { auto: [`\u{1F4C9} The ${yearOf(s)} crisis reached your desk. Laid off \u2014 ${s.profile.curSym}${sev} severance and a cardboard box. (\u{1F3AF} Act \u2192 Look for work when ready.)`], fx: { money: sev, run: (st) => {
        st.career.job = null;
      }, stats: { happiness: -8 } } };
    } },
    { id: "workCloset", i: 1, w: 2, minAge: 18, maxAge: 75, cd: 400, cond: (s) => !!s.career.job && !s.outTo.work && isOutQueer(s) && activePartners(s).length > 0 && eraAcceptance(yearOf(s)) < 65, run: (s) => {
      const [, p] = pick(activePartners(s));
      return { event: { emoji: "\u{1F6AA}", title: "Watercooler assumptions", text: `Office smalltalk turns to weekend plans. "You and the missus?" a coworker asks \u2014 wrong on every count. ${p.name}'s name sits behind your teeth.`, options: [
        { label: `Correct them: "${p.name}, actually."`, fx: { run: (st) => comeOutWorkInline(st), feed: "" } },
        { label: "Vague it away \u2014 'just family stuff'", fx: { stats: { happiness: -3 }, emergent: { prudence: 2 }, feed: `You blurred yourself again. It's getting heavier, this editing.` } }
      ] } };
    } },
    { id: "workAlly", w: 1, minAge: 18, maxAge: 75, cd: 500, cond: (s) => !!s.career.job && s.outTo.work, run: (s) => {
      const era = eraAcceptance(yearOf(s));
      return era > 55 ? { auto: [`\u{1F308} A junior coworker stopped by your desk: "Seeing you just... exist openly here made it easier for me." You remember being on the other side of that sentence.`], fx: { stats: { happiness: 5 } } } : { auto: [`\u{1F9F1} A "joke" in the break room, aimed vaguely your way. You logged it, finished your coffee, and did excellent work all afternoon out of spite.`], fx: { emergent: { courage: 3 }, stats: { happiness: -2 } } };
    } },
    /* ——— HEALTH/AGE ——— */
    { id: "healthCrisis", i: 1, w: 5, minAge: 10, maxAge: 100, cd: 300, cond: (s) => s.stats.health < 15, run: (s) => ({ event: { emoji: "\u{1F3E5}", title: "Your body pulls the alarm", text: `You collapsed \u2014 dizziness, a blur of fluorescent hospital light. The doctor is kind and blunt: "This is the warning shot. There isn't usually a second."`, options: [
      { label: `Full treatment & real rest (${s.profile.curSym}500)`, cond: (st) => st.money >= 500, fx: { money: -500, stats: { health: 25 }, feed: `\u{1F3E5} Treatment, rest, an actual recovery plan. You listened to your body for once. It noticed.` } },
      { label: "Minimal care, back on your feet fast", fx: { stats: { health: 10 }, feed: `\u{1F3E5} Patched up and discharged early against advice. The warning light is still blinking on the dashboard.` } }
    ] } }) },
    { id: "aging", w: 2, minAge: 62, maxAge: 100, cd: 350, run: (s) => ({ auto: [pick([
      `\u{1F570} Your knees now forecast the weather more reliably than the news.`,
      `\u{1F570} You caught yourself telling a story that started with "back in ${yearOf(s) - 40}..." \u2014 and finished it anyway, with pride.`,
      `\u{1F570} A kid asked what music was like "in the old days". You played them the good stuff. They were, correctly, amazed.`
    ])] }) }
  ];
  function comeOutWorkInline(st) {
    const withOut = comeOutWork(st);
    Object.assign(st, JSON.parse(JSON.stringify(withOut)));
  }
  function marry(st, key) {
    const q = st.romance[key];
    q.status = "married";
    q.role = "Spouse";
    q.rel = clamp(q.rel + 10);
    st.spouse = key;
    st.stats.happiness = clamp(st.stats.happiness + 10);
    Object.entries(st.romance).forEach(([k2, o]) => {
      if (k2 !== key && ["dating", "serious"].includes(o.status) && !o.openOk) doBreakup(st, k2);
    });
  }
  var MICRO = {
    child: [
      "\u{1FA81} You spent an entire afternoon trying to make a kite out of a bin bag. It flew for four seconds. Four glorious seconds.",
      "\u{1F41B} You found a caterpillar and named it and checked on it daily until it was gone, which nobody explained properly.",
      "\u{1F9E6} You wore mismatched socks on purpose for a whole month as a statement. Nobody asked. The statement stood.",
      "\u{1F4FA} Saturday morning, cereal, cartoons, the specific quality of light. You'd recognise it instantly forty years later.",
      "\u{1F97E} A puddle of genuinely impressive depth was located and thoroughly investigated. Boots were a casualty.",
      "\u{1F388} A balloon escaped and you watched it until it was a dot, then a memory of a dot.",
      "\u{1F366} The ice cream fell off the cone. The world ended. It was rebuilt, with sprinkles, within ten minutes.",
      "\u{1F426} You tried to teach a bird to trust you using bread and enormous patience. Progress: minimal. Commitment: total.",
      "\u{1F366} You heard the ice-cream truck from three streets away and made it in time. Athletic peak.",
      "\u{1F327} You jumped in every single puddle on the way home. Every one.",
      "\u{1F6CF} You built a blanket fort of unprecedented structural ambition.",
      "\u{1F41B} You found a caterpillar and named it. It's your coworker now.",
      "\u{1F388} A balloon escaped your hand and you watched it go for a long, philosophical minute.",
      "\u{1F4FA} Saturday cartoons with cereal. Civilization has peaked.",
      "\u{1F9E6} You slid down the hallway in socks and stuck the landing. Nobody saw. Legendary anyway.",
      "\u{1F58D} You drew on the wall. It was art. The jury (mom) disagreed.",
      "\u{1F31F} You stayed up past bedtime and touched the forbidden hour of nine p.m.",
      "\u{1F41C} You spent forty minutes watching an ant carry something enormous. Respect.",
      "\u{1F382} You got the corner piece with the frosting flower. Justice exists.",
      "\u{1F9E2} You wore your cap backwards and felt 40% cooler. Science.",
      "\u{1F4DA} The teacher read aloud and did all the voices. Best class ever.",
      "\u{1F36A} You negotiated a second cookie through sheer persistence. Future lawyer.",
      "\u{1F6BF} You discovered the bathroom has incredible echo acoustics. Concert held.",
      "\u{1F308} A double rainbow. You reported it door to door.",
      "\u{1F9B7} You wiggled a loose tooth all day. Gross and fascinating.",
      "\u26A1 Thunderstorm blackout \u2014 candles, shadows, family weirdly close and cozy."
    ],
    teen: [
      "\u{1F3A7} You listened to the same song forty times because it was saying the thing you couldn't.",
      "\u{1F4F1} A conversation that went on until 2 a.m. about nothing, which was somehow the most important nothing.",
      "\u{1F6AA} You slammed a door and then felt stupid about it while still committed to the position.",
      "\u{1FA9E} You practised a facial expression in the mirror for use in public. It never once got deployed correctly.",
      "\u{1F6F9} You fell off something you shouldn't have been on, in front of people whose opinion mattered enormously.",
      "\u{1F4DA} A teacher said one offhand encouraging thing that you have not forgotten and they do not remember.",
      "\u{1F9C3} A group of you sat on a wall for three hours doing nothing. The best three hours of that month.",
      "\u{1F576} You developed a personality based largely on one film you'd seen once. It suited you, briefly.",
      "\u{1F3A7} You found a song so good you listened to it eleven times in a row.",
      "\u{1FA9E} You practiced comebacks in the mirror for arguments that already happened.",
      "\u{1F4DD} You wrote something in the margins of your notebook you'd die before showing anyone.",
      "\u{1F355} The group split one pizza five ways and solved zero of the world's problems, loudly.",
      "\u{1F634} You fell asleep at 4 p.m. 'for ten minutes' and woke up in a different day, confused.",
      "\u{1F45F} New shoes. You checked how they looked while walking at least thirty times.",
      "\u{1F4D6} A book wrecked you a little, in a good way. You told no one.",
      "\u{1F319} You climbed onto the roof to think. Mostly you just got cold, but importantly.",
      "\u{1F933} Someone took a photo of you that you actually liked. Rare artifact, archived.",
      "\u{1F9EA} Chemistry class: something briefly caught fire. Best lesson of the semester.",
      "\u{1F68C} You and a stranger on the bus both laughed at the same overheard nonsense.",
      "\u{1F4AC} A three-hour conversation about absolutely nothing. Necessary.",
      "\u{1F947} You beat your own tiny record at your own tiny game. Undefeated champion.",
      "\u{1F303} The city/town looked different at dusk somehow. You noticed. That's new.",
      "\u{1F624} You slammed your door, felt powerful, then quietly opened it for the cat/snacks.",
      "\u{1F3AC} A movie became your entire personality for a week."
    ],
    adult: [
      "\u2615 You bought the expensive coffee on a bad morning and it worked, which felt like cheating.",
      "\u{1F9FE} An hour lost to admin that could not be delegated, celebrated, or remembered.",
      "\u{1F306} You walked home the long way for no reason and the city looked like it was auditioning for something.",
      "\u{1F6C1} The specific medicinal quality of a bath after a genuinely terrible week.",
      "\u{1F4DE} You let it ring out, then felt guilty, then called back, then it was fine.",
      "\u{1F9FA} You did all the laundry, all of it, and stood looking at the empty basket like a monument.",
      "\u{1F689} A stranger on a train said something unexpectedly kind and you thought about it for days.",
      "\u{1F35C} You ate the same meal four nights running because deciding was beyond you. It was a good meal.",
      "\u{1F9FA} You folded all the laundry the same day you washed it. Historians will speak of this.",
      "\u{1F373} You cooked a real dinner from an actual recipe. Only one substitution panic.",
      "\u2615 The first sip of coffee on a quiet morning did more than any philosophy.",
      "\u{1F9FE} You did paperwork like an adult and rewarded yourself like a child. Balanced.",
      "\u{1F6CB} You cancelled plans and felt guilty for exactly eleven minutes, then great.",
      "\u{1FAB4} You bought a plant, promising this one will be different. It believes you.",
      "\u{1F3B6} An old song ambushed you in a store and took you straight back a decade.",
      "\u{1F6B6} A long walk with no destination fixed a problem you couldn't name.",
      "\u{1F9F9} You cleaned one drawer and felt like you'd reorganized your whole life.",
      "\u{1F4DE} A phone call you'd dreaded turned out fine. They always do. You'll dread the next one anyway.",
      "\u{1F35C} You perfected your comfort-food order. It knows things about you.",
      "\u{1F6E0} You fixed a thing yourself. You will mention this, casually, for months.",
      "\u{1F305} You were up early enough to see the street empty and gold. Worth it, once.",
      "\u{1F4A1} You had a shower thought so good you told someone. They were polite about it.",
      "\u{1F9E6} One sock remains missing. The investigation continues.",
      "\u{1F4E6} You finally returned the thing. Freedom.",
      "\u{1FAD9} The jar opened on YOUR first try in front of witnesses.",
      "\u{1F5FA} You daydreamed a whole alternate life during one commute. Nice place, that life."
    ],
    elder: [
      "\u{1FA91} You have a chair now. It is yours. Everyone knows it is yours.",
      "\u{1F4FB} You heard a song from a decade you lived through and every detail came back uninvited.",
      "\u{1F333} A tree you remember being planted is now taller than the house. That one landed oddly.",
      "\u{1F97E} A walk that used to take twenty minutes takes thirty-five, and you notice more things.",
      "\u{1F4D6} You reread a book you loved at twenty and it was a completely different book.",
      "\u{1FAD6} Someone younger asked your advice and actually listened. You floated for the rest of the week.",
      "\u{1FAD6} The good teapot came out. It's always the good teapot now \u2014 that's the wisdom.",
      "\u{1F4FB} The station played 'the classics' and you knew every word before the singer did.",
      "\u{1F9F6} Your hands remembered a craft your head forgot you knew.",
      "\u{1F426} You've begun greeting specific neighborhood birds. They expect it now.",
      "\u{1F4F8} An old photo fell out of a book and stopped time for a while.",
      "\u{1F33B} The garden did something spectacular and you told everyone within range.",
      "\u{1F372} You made the recipe from memory. It tasted like a kitchen from 50 years ago.",
      "\u{1F9D3} A young person held the door and called you 'sir/ma'am'. You allowed it, regally.",
      "\u{1F570} You woke at dawn without an alarm, out of pure habit and mild spite.",
      "\u{1F4EC} You wrote someone an actual letter. On paper. It felt like casting a spell."
    ]
  };
  var EXTRA_POOL = [
    { id: "microChild", w: 9, minAge: 3, maxAge: 11, cd: 40, run: () => ({ auto: [pick(MICRO.child)], fx: { stats: { happiness: rnd(1, 3), health: rnd(0, 1) } } }) },
    { id: "microTeen", w: 9, minAge: 12, maxAge: 17, cd: 40, run: () => ({ auto: [pick(MICRO.teen)], fx: { stats: { happiness: rnd(1, 3), smarts: rnd(0, 1) } } }) },
    { id: "microAdult", w: 9, minAge: 18, maxAge: 59, cd: 40, run: () => ({ auto: [pick(MICRO.adult)], fx: { stats: { happiness: rnd(1, 3), health: rnd(0, 1) } } }) },
    { id: "microElder", w: 9, minAge: 60, maxAge: 105, cd: 40, run: () => ({ auto: [pick(MICRO.elder)], fx: { stats: { happiness: rnd(1, 3), health: rnd(0, 1) } } }) },
    /* — childhood dilemmas — */
    { id: "toothFairy", i: 1, w: 2, minAge: 5, maxAge: 8, once: true, run: () => ({ event: { emoji: "\u{1F9B7}", title: "The tooth", text: "Your first tooth is out. Family protocol says under the pillow.", options: [
      { label: "Under the pillow, by the book", fx: { stats: { happiness: 3 }, money: 3, feed: "\u{1F9B7} Morning delivered a coin. The system works." } },
      { label: "Stay up to catch the tooth fairy", fx: { stats: { smarts: 2 }, feed: "\u{1F9B7} You lasted until 11:04 p.m. Woke to a coin and deep suspicion. First scientific inquiry: inconclusive." } }
    ] } }) },
    { id: "schoolPlay", i: 1, w: 2, minAge: 6, maxAge: 11, once: true, run: () => ({ event: { emoji: "\u{1F3AD}", title: "The school play", text: "The class is staging a play. The teacher looks around for volunteers.", options: [
      { label: "Raise your hand for the lead", fx: { emergent: { courage: 6 }, stats: { happiness: 3 }, feed: "\u{1F3AD} You got the lead, forgot one line, improvised, got the biggest laugh of the night." } },
      { label: "Backstage crew \u2014 power behind the curtain", fx: { emergent: { prudence: 3 }, stats: { smarts: 2 }, feed: "\u{1F3AD} You ran the curtain and the lights. Nothing worked without you. Nobody clapped for you. Both facts are true." } },
      { label: "Be a tree. Literally.", fx: { stats: { happiness: 2 }, feed: "\u{1F3AD} You were Tree #2. You committed to the role. A star is born, slowly, like a tree." } }
    ] } }) },
    { id: "lieCaught", i: 1, w: 2, minAge: 5, maxAge: 10, once: true, run: (s) => ({ event: { emoji: "\u{1F36A}", title: "The crumb evidence", text: `The last cookies are gone. ${s.family.mom.name} asks, calmly, if you know anything about it. There are crumbs on your shirt.`, options: [
      { label: "Confess everything", fx: { stats: { happiness: -1 }, emergent: { kindness: 4 }, rel: { mom: 3 }, feed: "\u{1F36A} You cracked in four seconds flat. She tried very hard not to laugh while assigning dish duty." } },
      { label: "Blame the dog / a mysterious stranger", fx: { emergent: { kindness: -3 }, stats: { happiness: 1 }, feed: "\u{1F36A} You constructed an alibi. It did not survive the crumb evidence. Sentence: dish duty, doubled, plus The Look." } }
    ] } }) },
    { id: "scienceFair", i: 1, w: 2, minAge: 8, maxAge: 12, once: true, run: () => ({ event: { emoji: "\u{1F30B}", title: "Science fair", text: "Project due in two weeks. The eternal question:", options: [
      { label: "Volcano. It's a classic for a reason.", fx: { stats: { happiness: 4 }, subj: { science: 2 }, feed: "\u{1F30B} Your volcano over-erupted onto the judges' table. Third place, first in hearts." } },
      { label: "Something actually rigorous", fx: { subj: { science: 5 }, stats: { smarts: 2 }, feed: "\u{1F52C} You measured plant growth for two weeks with lab-notebook discipline. Second place and a judge said 'promising'. You'll remember that word." } },
      { label: "Finish it on the bus, morning of", fx: { subj: { science: -1 }, stats: { happiness: 2 }, feed: "\u{1F4C9} A poster drawn on a moving bus has a certain energy. Participation ribbon energy." } }
    ] } }) },
    { id: "fieldTrip", i: 1, w: 2, minAge: 7, maxAge: 12, cd: 700, run: () => ({ event: { emoji: "\u{1F68C}", title: "Field trip", text: "Museum day. The guide's voice could preserve fossils. A side corridor beckons.", options: [
      { label: "Slip away and explore", fx: { stats: { smarts: 2, happiness: 3 }, emergent: { courage: 3 }, feed: "\u{1F68C} You found the dinosaur hall alone \u2014 five unsupervised minutes of pure wonder, one teacher heart attack." } },
      { label: "Stay with the group", fx: { stats: { smarts: 2, happiness: 1 }, emergent: { prudence: 3 }, feed: "\u{1F68C} You stayed put and got picked to hold the real meteorite. Patience pays in space rocks." } }
    ] } }) },
    { id: "scaryMovie", i: 1, w: 2, minAge: 7, maxAge: 11, once: true, run: () => ({ event: { emoji: "\u{1F47B}", title: "The forbidden movie", text: "At a sleepover, someone produces the scary movie everyone's parents banned.", options: [
      { label: "Watch it. You're basically grown.", fx: { emergent: { courage: 5 }, stats: { happiness: 2, health: -1 }, feed: "\u{1F47B} You watched the whole thing with a pillow shield. Slept with the light on for a week. Told everyone it was nothing." } },
      { label: "'I'll just... get snacks' (hide in kitchen)", fx: { stats: { happiness: 1, health: 1 }, emergent: { prudence: 3 }, feed: "\u{1F47B} You executed a tactical snack retreat during every scary part. Nobody noticed. Everybody noticed. Nobody cared." } }
    ] } }) },
    { id: "birthdayParty", i: 1, w: 2, minAge: 5, maxAge: 10, cd: 900, run: (s) => ({ event: { emoji: "\u{1F3AA}", title: "Your birthday party", text: `Party planning time. ${s.profile.cls === "Poor" || s.profile.cls === "Working" ? "Budget's tight, but your parents are determined." : "Your parents ask what you want."}`, options: [
      { label: "Big party, invite the whole class", fx: { stats: { happiness: 5 }, money: 10, feed: "\u{1F3AA} Controlled chaos, cake casualties, a pile of presents. One kid cried (unrelated). Triumph." } },
      { label: "Just your favorite people", fx: { stats: { happiness: 4 }, relF: { bff: 5 }, feed: "\u{1F3AA} A small party with the ones who matter. The inside jokes got new chapters." } }
    ] } }) },
    /* — teen dilemmas — */
    { id: "license", i: 1, w: 3, minAge: 16, maxAge: 19, once: true, run: (s) => ({ event: { emoji: "\u{1F697}", title: "Driving test", text: "The examiner has a clipboard and no visible soul. Parallel parking awaits.", options: [
      { label: "Take the test", fx: s.stats.smarts > 45 || Math.random() < 0.6 ? { flags: { license: true }, stats: { happiness: 6 }, feed: "\u{1F697} PASSED. You drove home at exactly the speed limit, window down, king/queen of the road." } : { stats: { happiness: -3 }, feed: "\u{1F697} The cone didn't survive. Neither did your pride. Retake scheduled; the cone's family has been notified." } },
      { label: "Postpone \u2014 buses are fine", fx: { stats: { happiness: -2 }, emergent: { prudence: 2 }, feed: "\u{1F697} You postponed. The bus driver nods at you now. That's basically a friendship." } }
    ] } }) },
    { id: "firstConcert", i: 1, w: 2, minAge: 14, maxAge: 18, once: true, run: () => ({ event: { emoji: "\u{1F3B8}", title: "First real concert", text: "Your ears will ring for two days. Worth it. The crowd surges toward the stage.", options: [
      { label: "Push to the front row", fx: { stats: { happiness: 7, health: -1 }, emergent: { courage: 3 }, feed: "\u{1F3B8} Front row. You made eye contact with the bassist. You'll be retelling this for decades, adding detail each time." } },
      { label: "Hang back where you can breathe", fx: { stats: { happiness: 5 }, feed: "\u{1F3B8} From the back, the whole thing \u2014 lights, crowd, sound \u2014 looked like a single living creature. You were in it." } }
    ] } }) },
    { id: "curfew", i: 1, w: 2, minAge: 14, maxAge: 17, cd: 600, run: (s) => ({ event: { emoji: "\u{1F550}", title: "Way past curfew", text: `It's very late. The kitchen light is on. ${s.family.dad.name} is awake. There's a drainpipe by your window.`, options: [
      { label: "Front door. Take the hit honestly.", fx: { stats: { happiness: -2 }, rel: { dad: 4 }, emergent: { kindness: 2 }, feed: "\u{1F550} You walked in and owned it. Grounded \u2014 but he said 'thanks for not lying', which confusingly felt like winning." } },
      { label: "The drainpipe route", fx: Math.random() < 0.6 ? { stats: { happiness: 3 }, emergent: { courage: 2 }, feed: "\u{1F550} Ninja-level infiltration. Your shoes in hand, your heart in your throat, your record clean." } : { rel: { dad: -6 }, stats: { happiness: -2 }, feed: "\u{1F550} The drainpipe groaned. The light snapped on. Grounded, plus a lecture with historical references." } }
    ] } }) },
    { id: "cheatSheet", i: 1, w: 2, minAge: 13, maxAge: 17, once: true, cond: inSchool, run: () => ({ event: { emoji: "\u{1F4C4}", title: "The folded paper", text: "Someone's passing around answers before the big test. A copy lands on your desk.", options: [
      { label: "Pass it on without looking", fx: { stats: { smarts: 2, happiness: 1 }, emergent: { discipline: 5 }, subj: { math: 1 }, feed: "\u{1F4C4} You passed it along unread and earned your grade the slow way. It felt cleaner than an A." } },
      { label: "Use it", fx: Math.random() < 0.65 ? { subj: { math: 4 }, stats: { happiness: 1 }, emergent: { kindness: -2 }, feed: "\u{1F4C4} You used it. The grade came in shiny and hollow, like a chocolate trophy." } : { subj: { math: -3 }, stats: { happiness: -4 }, feed: "\u{1F4C4} The teacher's shadow fell over your desk mid-glance. Zero on the test, a call home, and a very long week." } }
    ] } }) },
    { id: "mixtape", i: 1, w: 2, minAge: 13, maxAge: 17, once: true, run: (s) => {
      const y = yearOf(s);
      const thing = y < 2005 ? "a mixtape, hand-labeled" : y < 2015 ? "a burned CD with marker art" : "a playlist with an unreasonably considered cover image";
      return { event: { emoji: "\u{1F4BF}", title: "Songs that say it for you", text: `There's someone you can't say things to directly. But you could make them ${thing}.`, options: [
        { label: "Make it. Give it. Combust internally.", fx: { emergent: { courage: 5 }, stats: { happiness: 4 }, feed: `\u{1F4BF} You handed over ${thing} and speed-walked away. They listened to all of it. Track 7 did the talking.` } },
        { label: "Make it and keep it forever", fx: { stats: { happiness: -2 }, emergent: { selfAwareness: 4 }, feed: `\u{1F4BF} You made ${thing} and never gave it to them. Some albums are just for the archive of almosts.` } }
      ] } };
    } },
    { id: "partyInvite", i: 1, w: 2, minAge: 15, maxAge: 18, cd: 500, run: (s) => ({ event: { emoji: "\u{1F389}", title: "The party everyone's talking about", text: "An upper-year party. Loud, parent-free, reputation-defining, possibly a terrible idea.", options: [
      { label: "Go", fx: Math.random() < 0.7 ? { stats: { happiness: 5 }, feed: "\u{1F389} The party delivered: questionable dancing, a legendary group photo, home by a technically-acceptable hour." } : { stats: { happiness: -2, health: -2 }, emergent: { prudence: 4 }, feed: "\u{1F389} The party got shut down loudly and you learned exactly which friends run and which ones wait for you. Valuable data." } },
      { label: "Skip it \u2014 movie night instead", cond: (st) => !!st.friends.bff, fx: { relF: { bff: 6 }, stats: { happiness: 4 }, feed: "\u{1F37F} You and your oldest friend heard the party got wild. You were on couch three of a movie marathon, deeply unbothered." } },
      { label: "Stay home", fx: { stats: { happiness: 1 }, feed: "\u{1F3E0} You stayed in. Monday's stories were fun secondhand. Cheaper, too." } }
    ] } }) },
    { id: "socialMedia", i: 1, w: 2, minAge: 12, maxAge: 17, once: true, cond: (s) => yearOf(s) >= 2008, run: () => ({ event: { emoji: "\u{1F4F1}", title: "Your first profile", text: "Everyone at school is suddenly online. Time to exist on the internet. Who do you present?", options: [
      { label: "Careful curation \u2014 best angles only", fx: { stats: { looks: 2 }, emergent: { prudence: 2 }, feed: "\u{1F4F1} Your profile is a small museum of your best moments. Curation is a skill; so is remembering it's a museum." } },
      { label: "Post whatever, unfiltered chaos", fx: { stats: { happiness: 3 }, emergent: { selfAwareness: 2 }, feed: "\u{1F4F1} Your feed is honest and weird and gets exactly the right seven people. Quality over reach." } },
      { label: "Lurk only. Never post.", fx: { stats: { smarts: 2 }, feed: "\u{1F4F1} You made an account and posted nothing, ever. The internet's most sustainable lifestyle." } }
    ] } }) },
    { id: "argueParents", i: 1, w: 2, minAge: 13, maxAge: 18, cd: 400, run: (s) => {
      const topic = pick(["your music ('that noise')", "your clothes ('you're not leaving like that')", "your future ('have you thought seriously about it')", "your room ('a health hazard')"]);
      return { event: { emoji: "\u{1F329}", title: "Kitchen-table standoff", text: `Tonight's flashpoint with your parents: ${topic}. Voices are rising.`, options: [
        { label: "Stand your ground", fx: { emergent: { courage: 4 }, rel: { mom: -3, dad: -3 }, stats: { happiness: 2 }, feed: "\u{1F329} You didn't back down. Doors were involved. But something in you got more solid \u2014 and weirdly, they noticed." } },
        { label: "Find the compromise", fx: { stats: { happiness: 2 }, emergent: { prudence: 4 }, rel: { mom: 3 }, feed: "\u{1F329} You negotiated terms like a small diplomat. Everyone gave ground; nobody slammed anything. Growth, technically." } },
        { label: "Cave to keep the peace", fx: { stats: { happiness: -3 }, feed: "\u{1F329} You folded. Dinner was peaceful. The unsaid things filed themselves away for later." } }
      ] } };
    } },
    { id: "gameAllNighter", i: 1, w: 2, minAge: 13, maxAge: 17, cd: 700, cond: (s) => s.flags.hobby === "games", run: () => ({ event: { emoji: "\u{1F312}", title: "One more level", text: "It's 1 a.m. There's a test tomorrow. The game has just gotten SO good.", options: [
      { label: "Push through the night", fx: { emergent: { gaming: 5 }, subj: { math: -2 }, stats: { health: -2, happiness: 4 }, feed: "\u{1F312} You beat the section at 4:40 a.m. The test... happened. Priorities were set and you can live with them." } },
      { label: "Save and sleep like a responsible legend", fx: { stats: { health: 2, smarts: 1 }, emergent: { discipline: 5 }, subj: { math: 2 }, feed: "\u{1F312} You saved and slept. The test went fine. The game was still there, patient as ever. Discipline unlocked." } }
    ] } }) },
    /* — young adult — */
    { id: "firstApartment", i: 1, w: 3, minAge: 18, maxAge: 25, once: true, cond: (s) => !inSchool(s), run: (s) => ({ event: { emoji: "\u{1F511}", title: "Moving out", text: "Time to leave the nest. The listings are... humbling.", options: [
      { label: "Tiny place, all yours", fx: { money: -Math.min(s.money, 300), stats: { happiness: 6 }, feed: "\u{1F511} A shoebox with your name on the buzzer. You can touch the kitchen from the bed. It is a PALACE." } },
      { label: "Bigger place, roommates included", fx: { money: -Math.min(s.money, 150), stats: { happiness: 3 }, flags: { roommates: true }, feed: "\u{1F511} You moved in with roommates. The fridge has territorial zones and one shelf of mystery. It's a society now." } },
      { label: "Stay home a while longer, save up", fx: { money: 100, stats: { happiness: -2 }, rel: { mom: 3 }, feed: "\u{1F3E0} You stayed home and stacked savings. Free laundry has no price. Well \u2014 it has a price: commentary." } }
    ] } }) },
    { id: "roommateWar", i: 1, w: 2, minAge: 18, maxAge: 30, cd: 500, cond: (s) => !!s.flags.roommates, run: () => ({ event: { emoji: "\u{1F37D}", title: "The dish standoff", text: "The sink has developed archaeology. Nobody will yield. The passive-aggressive note era has begun.", options: [
      { label: "House meeting. Adult mode.", fx: { emergent: { prudence: 4 }, stats: { happiness: 2 }, feed: "\u{1F37D} You called a meeting, made a chore wheel, endured the eye-rolls. It... works? The sink has seen the light." } },
      { label: "Escalate the note war", fx: { stats: { happiness: 2 }, emergent: { kindness: -2 }, feed: "\u{1F37D} Your notes achieved literary acclaim and solved nothing. The sink remains a monument to stubbornness." } },
      { label: "Just do the dishes yourself, seething", fx: { stats: { happiness: -2 }, emergent: { discipline: 2 }, feed: "\u{1F37D} You cleaned it all, loudly. Martyrdom smells like lemon soap." } }
    ] } }) },
    { id: "carTrouble", i: 1, w: 2, minAge: 18, maxAge: 70, cd: 700, cond: (s) => !!s.flags.license, run: (s) => ({ event: { emoji: "\u{1F527}", title: "The noise the car makes now", text: "Your ride has developed a sound. The sound is not free.", options: [
      { label: `Mechanic (${s.profile.curSym}180)`, cond: (st) => st.money >= 180, fx: { money: -180, stats: { happiness: -1 }, feed: "\u{1F527} The mechanic said a word you pretended to know, charged accordingly, and the noise is gone. Money well surrendered." } },
      { label: "Fix it yourself off tutorials", fx: Math.random() < 0.5 ? { emergent: { discipline: 4 }, stats: { happiness: 4 }, feed: "\u{1F527} Three videos, skinned knuckles, VICTORY. You are now insufferable about it." } : { money: -60, stats: { happiness: -2 }, feed: "\u{1F527} You made the noise worse and invented a new one. The mechanic was kind enough not to laugh until you left." } },
      { label: "Turn the radio up", fx: { emergent: { prudence: -3 }, stats: { happiness: 1 }, feed: "\u{1F527} Problem solved via volume knob. The car and you have an understanding built on denial." } }
    ] } }) },
    { id: "cookDisaster", i: 1, w: 2, minAge: 18, maxAge: 80, cd: 1400, run: (s) => ({ event: { emoji: "\u{1F525}", title: pick(["Dinner has gone rogue", "Kitchen emergency", "It's on fire (a bit)"]), text: pick([
      "The recipe said 'easy'. The smoke alarm disagrees. Guests arrive in 20 minutes.",
      "You've invented a new dish. Nobody asked for it. It is grey, and it is bubbling in a way food should not.",
      "Halfway through, you realise you skipped a step that appears to have been load-bearing.",
      "The oven has two settings, apparently: off, and the surface of a small star."
    ]), options: [
      { label: `Order in, plate it, say nothing (${s.profile.curSym}40)`, cond: (st) => st.money >= 40, fx: { money: -40, stats: { happiness: 3 }, feed: "\u{1F525} The takeout arrived, got re-plated onto your dishes, and received compliments 'to the chef'. You accepted them. No regrets." } },
      { label: "Salvage the survivors", fx: { emergent: { discipline: 3 }, stats: { happiness: 2 }, feed: "\u{1F525} You performed culinary triage. The result was renamed 'rustic' and, honestly, kind of worked." } }
    ] } }) },
    { id: "tattoo", i: 1, w: 1, minAge: 18, maxAge: 35, once: true, run: (s) => ({ event: { emoji: "\u{1FAB6}", title: "The tattoo idea", text: "You've been sketching the same small design in margins for a year. The shop takes walk-ins today.", options: [
      { label: `Get it (${s.profile.curSym}120)`, cond: (st) => st.money >= 120, fx: { money: -120, emergent: { courage: 4 }, stats: { happiness: 4, looks: 1 }, feed: "\u{1FAB6} It's on you now, small and exactly right. Some decisions you wear." } },
      { label: "Keep it in the margins", fx: { emergent: { prudence: 3 }, feed: "\u{1FAB6} You left it on paper. The design keeps you company there, still yours, still optional." } }
    ] } }) },
    { id: "backpackTrip", i: 1, w: 2, minAge: 19, maxAge: 29, once: true, cond: (s) => s.money >= 400 && !s.education.college, run: (s) => ({ event: { emoji: "\u{1F392}", title: "The big trip window", text: "No lease that can't wait, no job that owns you yet. This window doesn't stay open forever.", options: [
      { label: `Go \u2014 a month with a backpack (${s.profile.curSym}400)`, fx: { money: -400, stats: { happiness: 10, health: 2 }, emergent: { courage: 5, selfAwareness: 5 }, feed: "\u{1F392} A month of night buses, wrong turns, strangers' kindness and one perfect sunrise you'll measure others against forever." } },
      { label: "Save the money, stay the course", fx: { emergent: { prudence: 4 }, money: 50, feed: "\u{1F392} You banked the money and the fantasy both. The account grew. The window stayed on the vision board." } }
    ] } }) },
    { id: "festival", i: 1, w: 2, minAge: 18, maxAge: 34, cd: 900, run: (s) => ({ event: { emoji: "\u26FA", title: "Festival weekend", text: "Three days, five stages, questionable toilets, your people.", options: [
      { label: `All in (${s.profile.curSym}150)`, cond: (st) => st.money >= 150, fx: { money: -150, stats: { happiness: 8, health: -3 }, feed: "\u26FA Three days of music, mud and strangers becoming a choir. You returned hoarse, broke, and completely recharged." } },
      { label: "Pass this year", fx: { money: 20, feed: "\u26FA You skipped it and watched the aftermath photos with a clean conscience and clean shoes." } }
    ] } }) },
    /* — adult texture — */
    { id: "juryDuty", i: 1, w: 1, minAge: 25, maxAge: 70, cd: 1800, run: () => ({ event: { emoji: "\u2696\uFE0F", title: "Jury summons", text: "The envelope everyone dreads. Civic duty calls, in triplicate.", options: [
      { label: "Serve, and take it seriously", fx: { stats: { smarts: 3 }, emergent: { prudence: 3 }, feed: "\u2696\uFE0F Two weeks of testimony and deliberation. Slower and heavier and more human than TV. You were glad you paid attention." } },
      { label: "Serve, resentfully, doodling", fx: { stats: { happiness: -1 }, feed: "\u2696\uFE0F You served. Your notebook now contains one verdict and forty excellent sketches of the bailiff." } }
    ] } }) },
    { id: "neighbor", i: 1, w: 2, minAge: 20, maxAge: 90, cd: 800, run: () => ({ event: { emoji: "\u{1F3D8}", title: "The neighbor situation", text: "The neighbor's noise/hedge/parking has crossed a line. Something must be done. Or not.", options: [
      { label: "Show up with baked goods and talk", fx: { emergent: { kindness: 5 }, stats: { happiness: 3 }, feed: "\u{1F3D8} Cookies opened the door; honesty handled the rest. You now have a functioning treaty and a standing wave hello." } },
      { label: "Cold war: pointed silence and notes", fx: { stats: { happiness: -2 }, feed: "\u{1F3D8} The conflict entered its passive phase. Both sides claim victory. Both sides adjust their schedules to avoid each other." } }
    ] } }) },
    { id: "walletFound", i: 1, w: 2, minAge: 12, maxAge: 90, cd: 1e3, run: (s) => ({ event: { emoji: "\u{1F45B}", title: "A wallet on the sidewalk", text: `A lost wallet, fat with cash. ID inside. Nobody around.`, options: [
      { label: "Track down the owner", fx: { emergent: { kindness: 6 }, stats: { happiness: 4 }, feed: "\u{1F45B} You returned it intact. The owner's relief was worth more than the cash \u2014 they insisted on buying you coffee and telling you their whole life story. Fair trade." } },
      { label: "Keep the cash, mail the rest", fx: { money: 80, emergent: { kindness: -6 }, feed: "\u{1F45B} You kept the bills and mailed the wallet. The math worked out. Something else didn't, quite." } }
    ] } }) },
    { id: "scamCall", i: 1, w: 2, minAge: 18, maxAge: 95, cd: 700, cond: (s) => yearOf(s) >= 1995, run: () => ({ event: { emoji: "\u260E\uFE0F", title: "'Urgent action required'", text: "A very confident voice says your account/computer/relative needs money immediately.", options: [
      { label: "Hang up, warn your parents", fx: { emergent: { prudence: 4 }, rel: { mom: 2, dad: 2 }, feed: "\u260E\uFE0F You hung up and called your parents before the scammers could. Family firewall: active." } },
      { label: "Waste their time for sport", fx: { stats: { happiness: 3 }, feed: "\u260E\uFE0F You kept them on the line for 25 minutes discussing your fictional yacht. A public service, performed with relish." } }
    ] } }) },
    { id: "reunionHS", i: 1, w: 2, minAge: 27, maxAge: 34, once: true, run: (s) => ({ event: { emoji: "\u{1F3EB}", title: "High school reunion", text: "The invitation glitters with implied comparison. Ten years. Who even are these people now?", options: [
      { label: "Go", fx: { stats: { happiness: 4 }, relF: s.friends.bff ? { dee: 6 } : void 0, feed: "\u{1F3EB} The popular kids peaked, the quiet kids bloomed, and the gym still smells the same. You left oddly at peace with your own chapter." } },
      { label: "Skip it", fx: { stats: { happiness: 2 }, feed: "\u{1F3EB} You skipped it and got the highlights secondhand, which is the correct dosage of high school." } }
    ] } }) },
    { id: "midlife", i: 1, w: 3, minAge: 40, maxAge: 46, once: true, run: () => ({ event: { emoji: "\u{1F9ED}", title: "The quiet audit", text: "Forty-something. One night the question just sits down across from you: is this the life you meant?", options: [
      { label: "Shake something loose \u2014 change is overdue", fx: { emergent: { courage: 6 }, stats: { happiness: 5 }, feed: "\u{1F9ED} You made the change you'd been circling for years. Terrifying for a month; obvious ever after." } },
      { label: "Take stock with gratitude", fx: { emergent: { selfAwareness: 6 }, stats: { happiness: 4 }, feed: "\u{1F9ED} You counted what you'd built and who you'd become. More than the younger you dared hope. The audit came back: solvent, in the ways that count." } }
    ] } }) },
    { id: "insomnia", i: 1, w: 2, minAge: 20, maxAge: 80, cd: 1500, run: (s) => ({ event: { emoji: "\u{1F303}", title: pick(["3 a.m.", "Wide awake", "The ceiling again"]), text: pick([
      "Sleep has left the building. Your brain is hosting a retrospective of every awkward moment since childhood.",
      "You are lying perfectly still, performing sleep for an audience of nobody, and fooling no one.",
      "It's the hour where every decision you've ever made queues up politely to be re-examined.",
      "Two hours ago this was tiredness. Now it's a project."
    ]), options: [
      { label: "Get up \u2014 night walk", fx: { stats: { health: 1, happiness: 2 }, emergent: { selfAwareness: 2 }, feed: "\u{1F303} You walked the sleeping streets and left the retrospective at home. The world at 3 a.m. is weirdly gentle." } },
      { label: yearOf(s) >= 2010 ? "Doomscroll until dawn" : "Late-night TV until dawn", fx: { stats: { health: -2 }, feed: "\u{1F303} You fed the insomnia glowing rectangles until birdsong. Tomorrow-you has filed a formal complaint." } },
      { label: "Warm milk, old trick", fx: { stats: { health: 1 }, feed: "\u{1F303} Grandma's remedy. Placebo or not, you were out in twenty minutes." } }
    ] } }) },
    { id: "bloodDrive", i: 1, w: 1, minAge: 18, maxAge: 60, cd: 800, run: () => ({ event: { emoji: "\u{1FA78}", title: "Blood drive", text: "A van, a clipboard, free cookies, and the chance to be someone's anonymous plot twist.", options: [
      { label: "Donate", fx: { emergent: { kindness: 5 }, stats: { health: -1, happiness: 3 }, feed: "\u{1FA78} One arm, one juice box, one life quietly nudged somewhere. The cookie tasted like virtue." } },
      { label: "Not today", fx: { feed: "\u{1FA78} You waved at the van and kept walking. The van understood." } }
    ] } }) },
    { id: "inheritSmall", w: 1, minAge: 30, maxAge: 65, once: true, run: (s) => {
      const amt = rnd(300, 900);
      return { auto: [`\u{1F4DC} A great-aunt you met twice left you ${s.profile.curSym}${amt} and a box of photographs of people mid-laugh. The money helped. The photos stayed on the shelf.`], fx: { money: amt } };
    } },
    { id: "lotteryNear", w: 1, minAge: 18, maxAge: 90, cd: 1200, run: () => ({ auto: ["\u{1F39F} Four of your numbers came up. FOUR. You have told everyone. You will never be this close again and you know it. Winnings: enough for a nice dinner."], fx: { money: 45, stats: { happiness: 3 } } }) },
    /* — family — */
    { id: "parentScare", i: 1, w: 3, minAge: 33, maxAge: 60, once: true, run: (s) => {
      const wh = Math.random() < 0.5 ? "mom" : "dad";
      const p = s.family[wh];
      return { event: { emoji: "\u{1F3E5}", title: "The phone call", text: `${p.name} had a health scare \u2014 the kind that turns out okay but rearranges your priorities on the way.`, options: [
        { label: "Drop everything and go", fx: { rel: { [wh]: 12 }, stats: { happiness: 2 }, money: -80, feed: `\u{1F3E5} You were there before visiting hours. ${p.name} pretended it was unnecessary and held your hand the entire time.` } },
        { label: "Call daily, visit when stable", fx: { rel: { [wh]: 4 }, feed: `\u{1F3E5} You managed it from a distance \u2014 calls, logistics, the quiet work. ${p.name} recovered. The 'someday' conversations moved up your list.` } }
      ] } };
    } },
    { id: "momCalls", i: 1, w: 2, minAge: 19, maxAge: 70, cd: 400, run: (s) => ({ event: { emoji: "\u{1F4DE}", title: `${s.family.mom.name} calls`, text: `"Just checking in," she says, which means she has forty minutes of questions about your life.`, options: [
      { label: "Actually tell her things", fx: { rel: { mom: 6 }, stats: { happiness: 2 }, feed: `\u{1F4DE} You gave her the real update, not the brochure. She went quiet in the good way. "Thank you for telling me," she said.` } },
      { label: "The highlights reel, then escape", fx: { rel: { mom: 1 }, feed: `\u{1F4DE} Twelve minutes of pleasant headlines. Efficient. She knows it was the brochure. Mothers always know.` } }
    ] } }) },
    { id: "dadBond", i: 1, w: 2, minAge: 22, maxAge: 60, once: true, run: (s) => {
      const act2 = s.family.dad.warmth > 50 ? "a fishing trip" : "help 'organizing the garage' (his language for time together)";
      return { event: { emoji: "\u{1F3A3}", title: "Dad reaches out", text: `${s.family.dad.name}, not a man of speeches, invites you to ${act2}. This is enormous, in his currency.`, options: [
        { label: "Go", fx: { rel: { dad: 10 }, stats: { happiness: 4 }, feed: `\u{1F3A3} Hours of near-silence that somehow said everything. On the way home he said "we should do this more." You both knew it counted as a paragraph.` } },
        { label: "Rain-check it", fx: { rel: { dad: -4 }, feed: `\u{1F3A3} You postponed. He said "sure, sure, whenever." The garage got organized alone. Some invitations don't come twice \u2014 you hoped this wasn't one.` } }
      ] } };
    } },
    { id: "recipeHand", w: 1, minAge: 22, maxAge: 60, once: true, run: (s) => ({ auto: [`\u{1F372} ${s.family.mom.name} finally wrote down the family recipe \u2014 the one she measures in "some" and "enough". The card is in her handwriting. You'd save it from a fire.`], fx: { stats: { happiness: 4 }, rel: { mom: 4 } } }) },
    /* — friendship — */
    { id: "deeMoves", i: 1, w: 2, minAge: 20, maxAge: 30, once: true, cond: (s) => !!s.friends.bff && s.friends.bff.rel > 40, run: () => ({ event: { emoji: "\u{1F4E6}", title: "your oldest friend is moving away", text: "A job in another city. Real, adult, far. You help tape boxes and pretend it's fine.", options: [
      { label: "Distance is just logistics \u2014 commit to the calls", fx: { relF: { bff: 8 }, emergent: { loyalty: 5 }, feed: "\u{1F4E6} You built the ritual: same call, same day, every week. The friendship changed shape and lost nothing. Some people are load-bearing at any distance." } },
      { label: "Let it drift naturally", fx: { relF: { bff: -15 }, stats: { happiness: -3 }, feed: "\u{1F4E6} The calls thinned to holidays, then to likes on photos. Nothing broke. It just... faded, the way unattended things do." } }
    ] } }) },
    { id: "friendLoan", i: 1, w: 2, minAge: 18, maxAge: 70, cd: 900, cond: (s) => Object.keys(s.friends).some((k) => !s.friends[k].pet) && s.money >= 100, run: (s) => {
      const k = pick(Object.keys(s.friends).filter((k2) => !s.friends[k2].pet));
      const p = s.friends[k];
      return { event: { emoji: "\u{1F932}", title: "A hard ask", text: `${p.name}, visibly swallowing pride: "I hate asking. Could you lend me ${s.profile.curSym}100? I'll pay it back."`, options: [
        { label: "Lend it, no strings", fx: { money: -100, relF: { [k]: 8 }, emergent: { kindness: 4 }, flags: { loanOut: true }, run: (st) => {
          st.flags.loanDay = st.ageDays;
          st.flags.loanWho = k;
        }, feed: `\u{1F932} You handed it over like it was nothing, because to the friendship it was. ${p.name} exhaled for the first time all week.` } },
        { label: "Decline, gently", fx: { relF: { [k]: -6 }, feed: `\u{1F932} You said no as kindly as no can be said. ${p.name} understood. Something small still shifted in the air between you.` } }
      ] } };
    } },
    { id: "loanBack", w: 4, minAge: 18, maxAge: 75, cd: 100, cond: (s) => s.flags.loanOut && s.ageDays - (s.flags.loanDay || 0) > 200, run: (s) => {
      const k = s.flags.loanWho;
      const p = s.friends[k];
      s.flags.loanOut = false;
      if (!p) return { auto: [] };
      return Math.random() < 0.75 ? { auto: [`\u{1F4B8} ${p.name} paid you back \u2014 in cash, in an envelope, with a thank-you note that overshot the debt. Some people keep score in gratitude.`], fx: { money: 110, relF: { [k]: 4 } } } : { auto: [`\u{1F4B8} The loan to ${p.name} quietly became a gift. Neither of you mentions it. You've decided the friendship is worth more than the ledger \u2014 mostly.`], fx: { relF: { [k]: -2 } } };
    } },
    { id: "movingDay", i: 1, w: 2, minAge: 18, maxAge: 60, cd: 800, cond: (s) => Object.keys(s.friends).some((k) => !s.friends[k].pet), run: (s) => {
      const k = pick(Object.keys(s.friends).filter((k2) => !s.friends[k2].pet));
      const p = s.friends[k];
      return { event: { emoji: "\u{1F6CB}", title: "The couch summons", text: `${p.name} is moving and has deployed the sacred text: "hey... what are you doing Saturday? \u{1F97A}"`, options: [
        { label: "Show up with gloves and snacks", fx: { relF: { [k]: 7 }, stats: { health: -2 }, emergent: { kindness: 3 }, feed: `\u{1F6CB} Six flights. THE couch. Pizza on unpacked boxes at sunset. Friendship's oldest ceremony, honored in full.` } },
        { label: "Suddenly very busy Saturday", fx: { relF: { [k]: -5 }, feed: `\u{1F6CB} You dodged. The move happened without you. So did the pizza, and the story everyone now tells about the couch and the stairwell.` } }
      ] } };
    } },
    /* — queer arcs — */
    { id: "prideFirst", i: 1, w: 3, minAge: 15, maxAge: 90, once: true, cond: (s) => isOutQueer(s), run: (s) => {
      const era = eraAcceptance(yearOf(s));
      const t = era < 30 ? { d: "It's small, watched by police, and electric with defiance. Being counted here costs something real.", a: "March anyway, at the front", ra: "\u{1F3F3}\uFE0F\u200D\u{1F308} You marched where cameras could see you. Fear and pride used the same heartbeat. You were counted \u2014 and being counted, you learned, is a kind of armor for whoever comes next.", b: "Walk at the edge, collar up", rb: "\u{1F3F3}\uFE0F\u200D\u{1F308} You walked the route's edge, half-in. Even the edge took courage this year. Next year, maybe a step further in." } : era < 65 ? { d: "A real parade now \u2014 floats, families, counter-protesters penned across the street, joy anyway.", a: "March with the crowd", ra: "\u{1F3F3}\uFE0F\u200D\u{1F308} You marched. Someone's grandmother handed you a flag. A stranger on a float blew you a kiss. The counter-protest signs blurred into irrelevance behind so much noise and color.", b: "Watch from the sidewalk", rb: "\u{1F3F3}\uFE0F\u200D\u{1F308} You watched from the curb, and the parade waved at YOU, insistently, until watching felt like belonging anyway." } : { d: "It's practically a city festival now \u2014 corporate floats, families, glitter infrastructure.", a: "Dive into the middle of it", ra: "\u{1F3F3}\uFE0F\u200D\u{1F308} Music, glitter, chosen family old and new. Somewhere between the dancing and the sunburn you thought about everyone who marched when it was dangerous \u2014 and danced a little harder on their behalf.", b: "Find the quiet corner with the elders", rb: "\u{1F3F3}\uFE0F\u200D\u{1F308} You skipped the main stage for the community tent, where the veterans of harder decades hold court. Their stories cost more than any float. You listened like it was inheritance. It was." };
      return { event: { emoji: "\u{1F3F3}\uFE0F\u200D\u{1F308}", title: "Your first Pride", text: t.d, options: [
        { label: t.a, fx: { stats: { happiness: 8 }, emergent: { courage: 6 }, feed: t.ra } },
        { label: t.b, fx: { stats: { happiness: 5 }, emergent: { selfAwareness: 4 }, feed: t.rb } }
      ] } };
    } },
    { id: "findCommunity", i: 1, w: 2, minAge: 15, maxAge: 60, once: true, cond: (s) => s.discovered.orientation && isQueerO(s) || s.discovered.gender && isQueerG(s), run: (s) => {
      const y = yearOf(s);
      const place = y < 1995 ? "a bookstore caf\xE9 that doesn't advertise what it is \u2014 you just know" : y < 2010 ? "an online forum where everyone types like they've been holding their breath for years" : "a group chat that came with its own dialect and instant belonging";
      return { event: { emoji: "\u{1FAC2}", title: "People like you", text: `Through a friend of a friend, you find ${place}. For the first time, you're not translating yourself.`, options: [
        { label: "Keep showing up", fx: { stats: { happiness: 7 }, emergent: { selfAwareness: 5 }, flags: { community: true }, feed: `\u{1FAC2} You became a regular. There's a difference between being tolerated and being recognized \u2014 you can finally feel it from the inside.` } },
        { label: "Visit once, keep your distance", fx: { stats: { happiness: 2 }, feed: `\u{1FAC2} You went once and orbited the edges. It's there. Knowing it's there changes the weather, even from a distance.` } }
      ] } };
    } },
    { id: "elderMentor", w: 2, minAge: 20, maxAge: 55, once: true, cond: (s) => isOutQueer(s) && s.flags.community, run: () => ({ auto: [`\u{1F56F} At a community night, an elder \u2014 silver-haired, sharp-eyed, twice a survivor of eras you only read about \u2014 tells stories until midnight. "We didn't fight so you'd be grateful," they say. "We fought so you'd be ORDINARY. Go be gloriously ordinary." You carry the sentence home like a lantern.`], fx: { stats: { happiness: 5 }, emergent: { selfAwareness: 6 } } }) },
    { id: "safePerson", i: 1, w: 2, minAge: 16, maxAge: 90, cd: 900, cond: (s) => isOutQueer(s) && s.outTo.public, run: () => ({ event: { emoji: "\u{1F6AA}", title: "Someone knocks", text: `A younger acquaintance asks to talk "about something", eyes on the floor, hands wringing. You recognize the posture from the inside.`, options: [
      { label: "Make tea. Listen. Take as long as it takes.", fx: { emergent: { kindness: 7 }, stats: { happiness: 5 }, feed: `\u{1F6AA} They came out to you \u2014 first person they ever told. You said the things you once needed said. Somewhere, the ladder you climbed grew a new rung below you.` } },
      { label: "Point them to resources, keep it brief", fx: { emergent: { kindness: 2 }, feed: `\u{1F6AA} You kept it short but real, and sent them somewhere good. Not everyone can be the harbor; being the lighthouse also counts.` } }
    ] } }) },
    { id: "quiltYears", w: 2, minAge: 18, maxAge: 60, once: true, cond: (s) => isOutQueer(s) && yearOf(s) >= 1985 && yearOf(s) <= 1996, run: () => ({ auto: [`\u{1F56F} These are the plague years, and the community has learned to take care of its own \u2014 meal trains, hospital visits, memorials that double as protests. You helped stitch a panel for a name that shouldn't be gone. Grief and love, it turns out, are the same skill.`], fx: { emergent: { kindness: 6 }, stats: { happiness: -2 } } }) },
    { id: "transSteps", i: 1, w: 3, minAge: 18, maxAge: 70, once: true, cond: (s) => s.discovered.gender && isQueerG(s) && !s.flags.buried && !s.flags.hrt, run: (s) => {
      const y = yearOf(s);
      const t = y < 1990 ? "Information is scarce \u2014 passed hand to hand, photocopied, whispered. But paths exist, for those who look hard enough." : y < 2010 ? "There are clinics now, waiting lists, gatekeeping \u2014 but real, walkable paths." : "There are informed doctors, established care paths, and people who've walked every step before you, posting maps.";
      return { event: { emoji: "\u{1F98B}", title: "The next step", text: `Living as yourself keeps getting more real. The question of transition steps \u2014 social, medical, whichever are yours \u2014 has moved from 'whether' to 'when'. ${t}`, options: [
        { label: "Begin \u2014 your pace, your path", fx: { stats: { happiness: 9 }, emergent: { courage: 8, selfAwareness: 5 }, flags: { transitioning: true }, run: (st) => {
          movePres(st, 12);
        }, feed: `\u{1F98B} You took the first concrete steps. Months later, catching your reflection stopped being a flinch and started being a greeting. Slow magic, the realest kind.` } },
        { label: "Not yet \u2014 the timing isn't yours", fx: { emergent: { prudence: 3 }, feed: `\u{1F98B} Not yet \u2014 and 'yet' is doing honest work in that sentence. The path isn't going anywhere. Neither is who you are.` } }
      ] } };
    } },
    { id: "repOnScreen", w: 2, minAge: 10, maxAge: 60, once: true, cond: (s) => isQueerO(s) || isQueerG(s), run: (s) => {
      const y = yearOf(s);
      const t = y < 1997 ? "a character who was never named as anything \u2014 but you saw it, the coding, the glances, and you gripped the armrest" : y < 2005 ? "Ellen, or one of the brave few after her \u2014 network television, prime time, undeniable" : y < 2015 ? "an actual storyline, an actual couple, treated like it was normal, because it is" : "a character whose identity wasn't the plot twist or the tragedy \u2014 just one true fact among many";
      return { auto: [`\u{1F4FA} Tonight you watched ${t}. Something in your chest unclenched a notch. Representation isn't everything \u2014 but the first time the screen looks back at you, it's not nothing either.`], fx: { stats: { happiness: 4 }, emergent: { selfAwareness: 3 } } };
    } },
    /* — elder — */
    { id: "retireDay", i: 1, w: 4, minAge: 60, maxAge: 72, once: true, cond: (s) => !!s.career.job, run: (s) => ({ event: { emoji: "\u26F5", title: "The retirement question", text: `The number works. The pension math works. ${s.career.job.boss} would throw you a cake. The only question is whether you're done.`, options: [
      { label: "Retire \u2014 the cake awaits", fx: { run: (st) => {
        push(st, `\u26F5 Cake, speeches, a card signed by people who fought over the good pens. You walked out light. Monday came and, for the first time in decades, wasn't yours to answer to.`);
        st.career.job = null;
        st.flags.retired = true;
      }, stats: { happiness: 8 }, feed: "" } },
      { label: "Keep working \u2014 you're not done", fx: { stats: { happiness: 2 }, emergent: { discipline: 3 }, feed: `\u26F5 You stayed on. Not for the money \u2014 for the craft, the people, the shape it gives the week. Retirement will keep.` } }
    ] } }) },
    { id: "memoir", i: 1, w: 2, minAge: 65, maxAge: 95, once: true, run: () => ({ event: { emoji: "\u{1F4D6}", title: "Your story, written down", text: "The grandnephews, the community archive, or just the drawer \u2014 someone should have this life on paper.", options: [
      { label: "Write it all, honestly", fx: { emergent: { selfAwareness: 8 }, stats: { happiness: 6 }, feed: "\u{1F4D6} You wrote it \u2014 the shining parts, the shameful parts, the parts that only make sense now. A life, it turns out, is a better story than you'd been giving it credit for." } },
      { label: "Tell it out loud instead, to whoever visits", fx: { stats: { happiness: 4 }, feed: "\u{1F4D6} You became the storyteller chair at every gathering. Oral tradition: the original memoir, with better timing." } }
    ] } }) },
    { id: "oldFriendCall", w: 2, minAge: 60, maxAge: 100, cd: 900, run: () => ({ auto: [`\u260E\uFE0F A voice from forty years ago called out of nowhere. Two hours vanished. You both promised not to let it go so long again, and this time you both wrote it down.`], fx: { stats: { happiness: 5 } } }) },
    { id: "gardenPride", w: 2, minAge: 58, maxAge: 100, cd: 600, run: () => ({ auto: [`\u{1F345} Your tomatoes have surpassed the neighbor's. You have said nothing. You have simply arranged them on the fence-adjacent windowsill. War has rules.`], fx: { stats: { happiness: 3 } } }) },
    /* — romance extras — */
    { id: "awkwardDate", i: 1, w: 2, minAge: 15, maxAge: 80, cd: 900, cond: (s) => activePartners(s).some(([, p]) => p.status === "dating"), run: (s) => {
      const [key, p] = partnerPick(s, (q) => q.status === "dating");
      const mishap = pick(["the restaurant lost the reservation", "you called them the wrong name ONCE", "a bird stole part of the picnic", "you both wore the exact same shirt", "the movie was accidentally three hours of experimental cinema", "the bill arrived and both cards declined in sequence", "you walked into a glass door in front of them", "their ex was at the next table, radiating", "it rained in the specific way that ruins plans", "you talked about your childhood for ninety unbroken minutes and only noticed at the end"]);
      return { event: { emoji: "\u{1F648}", title: "Date malfunction", text: `Date with ${p.name}: ${mishap}. The evening teeters between disaster and legend.`, options: [
        { label: "Lean into the chaos", fx: { relR: { [key]: 6 }, stats: { happiness: 4 }, feed: `\u{1F648} You both surrendered to the absurdity. It became That Story \u2014 the one you'll still be telling at anniversaries.` } },
        { label: "Apologize and salvage formally", fx: { relR: { [key]: 2 }, feed: `\u{1F648} You course-corrected politely. Fine evening. Though ${p.name} seemed almost disappointed the chaos ended.` } }
      ] } };
    } },
    { id: "meetTheirFolks", i: 1, w: 2, minAge: 17, maxAge: 70, cd: 600, cond: (s) => !!partnerPick(s, (p) => p.status === "serious"), run: (s) => {
      const [key, p] = partnerPick(s, (q) => q.status === "serious");
      const same = sameSexCouple(s, p);
      const era = eraAcceptance(yearOf(s));
      return { event: { emoji: "\u{1F37D}", title: `Dinner with ${p.name}'s family`, text: `The invitation is official. ${same && era < 55 ? "You're being introduced as a 'friend' \u2014 a fiction that sits in your stomach like a stone." : "Best behavior, best shirt, firm handshake protocols."}`, options: [
        same && era < 55 ? { label: "Play the 'friend' role, for now", fx: { relR: { [key]: 3 }, stats: { happiness: -2 }, emergent: { prudence: 3 }, feed: `\u{1F37D} You performed 'the friend' through four courses. ${p.name} squeezed your hand under the table at every lie. Survival is a duet, sometimes.` } } : { label: "Charm offensive", fx: { relR: { [key]: 6 }, stats: { happiness: 3 }, feed: `\u{1F37D} You complimented the cooking, asked about the photos, laughed at the dad-tier jokes. Verdict, whispered later: "they LOVE you."` } },
        { label: "Be exactly yourself, no performance", fx: Math.random() < 0.7 ? { relR: { [key]: 7 }, emergent: { courage: 3 }, feed: `\u{1F37D} You showed up unedited. It worked \u2014 the real you and their real family found actual common ground. ${p.name} watched it happen with visible relief.` } : { relR: { [key]: 1 }, feed: `\u{1F37D} The unedited you and their family circled each other politely. Rome wasn't built in a dinner. ${p.name} appreciated the honesty anyway.` } }
      ] } };
    } },
    { id: "moveInTogether", i: 1, w: 3, minAge: 19, maxAge: 70, cd: 400, cond: (s) => !s.flags.cohabiting && !!partnerPick(s, (p) => p.status === "serious" && p.rel > 70), run: (s) => {
      const [key, p] = partnerPick(s, (q) => q.status === "serious" && q.rel > 70);
      return { event: { emoji: "\u{1F5DD}", title: "Two toothbrushes", text: `Half of ${p.name}'s things live at yours already. The lease renewal is an opening. The question hovers over breakfast.`, options: [
        { label: "Ask them to move in", fx: { setR: { [key]: {} }, flags: { cohabiting: true }, relR: { [key]: 10 }, stats: { happiness: 6 }, feed: `\u{1F5DD} They said yes before the toast popped. A month later your books are interleaved on the shelves and you can't remember whose mugs were whose. Home has a new definition.` } },
        { label: "Not yet \u2014 you like the missing", fx: { emergent: { selfAwareness: 3 }, feed: `\u{1F5DD} You held off. There's something about the doorbell, the anticipation, the missing-them that you're not ready to trade for convenience. ${p.name} got it. Mostly.` } }
      ] } };
    } },
    { id: "loveLetter", w: 2, minAge: 16, maxAge: 90, cd: 500, cond: (s) => activePartners(s).length > 0, run: (s) => {
      const [key, p] = pick(activePartners(s));
      return { auto: [`\u{1F48C} You found a note from ${p.name} in your ${pick(["coat pocket", "lunch bag", "book, marking your page"])} \u2014 ${pick(["three lines that undid you at 11 a.m.", "a terrible pun and an 'I love you' doing heavy lifting together", "just a doodle of you two. Kept forever, obviously."])}`], fx: { relR: { [key]: 4 }, stats: { happiness: 4 } } };
    } },
    /* — college extras — */
    { id: "roommateLottery", i: 1, w: 3, minAge: 17, maxAge: 24, once: true, cond: (s) => !!s.education.college, run: () => ({ event: { emoji: "\u{1F3B2}", title: "The roommate lottery", text: "Move-in day. Your assigned roommate is either your future best friend or a cautionary tale. First impressions loading...", options: [
      { label: "Break the ice immediately \u2014 snacks diplomacy", fx: { run: (st) => {
        const key = "f" + (st.flags.fSeq = (st.flags.fSeq || 0) + 1);
        st.friends[key] = makePerson(pick(nameList(st.profile.country, "n")), "College friend", { rel: 60 });
      }, stats: { happiness: 4 }, feed: "\u{1F3B2} Snacks were deployed. By 2 a.m. you had a shared taste map, a poster treaty, and the beginnings of a real friendship." } },
      { label: "Coexist politely, headphones on", fx: { stats: { smarts: 2 }, feed: "\u{1F3B2} You and the roommate achieved diplomatic neutrality: nods, borrowed chargers, zero drama. Sometimes that's the win." } }
    ] } }) },
    { id: "professorMentor", i: 1, w: 2, minAge: 18, maxAge: 26, once: true, cond: (s) => !!s.education.college && s.education.college.gpa > 60, run: (s) => ({ event: { emoji: "\u{1F9D1}\u200D\u{1F3EB}", title: "Office hours", text: `A professor scrawled "come see me" on your paper. In office hours they slide it back: "This is genuinely good. What are you planning to DO with this brain?"`, options: [
      { label: "Take the mentorship seriously", fx: { run: (st) => {
        st.education.college.gpa = clamp(st.education.college.gpa + 8);
      }, emergent: { discipline: 4 }, flags: { mentor: true }, feed: "\u{1F9D1}\u200D\u{1F3EB} You started showing up \u2014 office hours, extra reading, real questions. Someone believing in you, it turns out, is a performance enhancer." } },
      { label: "Nod politely, change nothing", fx: { feed: "\u{1F9D1}\u200D\u{1F3EB} You said thanks and drifted on. The compliment still sits somewhere, occasionally glowing." } }
    ] } }) },
    { id: "internship", i: 1, w: 2, minAge: 19, maxAge: 26, once: true, cond: (s) => !!s.education.college, run: (s) => ({ event: { emoji: "\u{1F4CE}", title: "Summer internship offer", text: `A real company, in your field, wants a summer intern. Pay: "experience" plus ${s.profile.curSym}300 total. But the door it opens is real.`, options: [
      { label: "Take it", fx: { money: 300, flags: { internDone: true }, emergent: { discipline: 5 }, stats: { happiness: 2 }, feed: "\u{1F4CE} A summer of coffee runs, real work smuggled between them, and names that will remember yours. R\xE9sum\xE9: upgraded." } },
      { label: "Waiter job instead \u2014 actual money", fx: { money: 700, stats: { health: -1 }, feed: "\u{1F4B0} You chose cash over clout: a summer of doubles and sore feet and a genuinely healthy bank account. The r\xE9sum\xE9 can wait; rent can't." } }
    ] } }) },
    { id: "campusCause", i: 1, w: 2, minAge: 18, maxAge: 25, once: true, cond: (s) => !!s.education.college, run: (s) => {
      const era = eraAcceptance(yearOf(s));
      const cause = isOutQueer(s) ? era < 50 ? "a tiny, brave campus group pushing for basic recognition" : "the campus queer alliance" : "a campaign for something you actually care about";
      return { event: { emoji: "\u{1F4E3}", title: "The organizing table", text: `Between classes, a folding table, a clipboard, and ${cause}. They need people.`, options: [
        { label: "Sign up and show up", fx: { emergent: { courage: 5, kindness: 3 }, stats: { happiness: 3 }, flags: { activist: true }, feed: `\u{1F4E3} You joined. Meetings in borrowed rooms, flyers, small wins that felt enormous. You learned that 'someone should do something' has always meant you.` } },
        { label: "Take a flyer, keep walking", fx: { feed: `\u{1F4E3} You took the flyer. It lived on your desk for a semester, radiating mild guilt, then became a bookmark. The cause survived without you. Probably.` } }
      ] } };
    } },
    /* — work extras — */
    { id: "officeParty", i: 1, w: 2, minAge: 18, maxAge: 70, cd: 360, cond: (s) => !!s.career.job, run: (s) => ({ event: { emoji: "\u{1F942}", title: "The office party", text: `Annual party. ${s.career.job.boss} is wearing a festive accessory. The karaoke machine hums with menace.`, options: [
      { label: "Karaoke. Full commitment.", fx: { run: (st) => {
        st.career.job.perf = clamp(st.career.job.perf + 3);
      }, stats: { happiness: 5 }, feed: "\u{1F942} Your performance became office canon. Monday's meeting opened with applause. HR smiled, worryingly." } },
      { label: "Strategic mingling, early exit", fx: { emergent: { prudence: 3 }, feed: "\u{1F942} You worked the room, planted two good impressions, and vanished before the karaoke claimed casualties. Textbook." } }
    ] } }) },
    { id: "mentorJunior", i: 1, w: 2, minAge: 25, maxAge: 70, cd: 700, cond: (s) => !!s.career.job && s.career.job.tier >= 2, run: () => ({ event: { emoji: "\u{1F331}", title: "The new hire is drowning", text: "The junior on your team is making the exact mistakes you made \u2014 and hiding them, which you also did.", options: [
      { label: "Take them under your wing", fx: { run: (st) => {
        st.career.job.perf = clamp(st.career.job.perf + 4);
      }, emergent: { kindness: 5 }, stats: { happiness: 3 }, feed: "\u{1F331} You shared the unwritten manual \u2014 the real one. They stopped drowning and started swimming. Their first solo win felt weirdly like yours." } },
      { label: "Let them learn the hard way, like you did", fx: { feed: "\u{1F331} You stayed out of it. They figured it out eventually, scarred and slower. Tradition, of a kind." } }
    ] } }) },
    { id: "bigClient", i: 1, w: 2, minAge: 20, maxAge: 70, cd: 500, cond: (s) => !!s.career.job, run: (s) => ({ event: { emoji: "\u{1F624}", title: "The impossible client/customer", text: `A legendarily difficult ${s.career.job.tier > 2 ? "client" : "customer"} has chosen you as today's opponent. Everything is wrong, allegedly, including physics.`, options: [
      { label: "Kill them with competence", fx: { run: (st) => {
        st.career.job.perf = clamp(st.career.job.perf + 6);
      }, stats: { happiness: -1 }, feed: "\u{1F624} You stayed glacier-calm and fixed the unfixable. They left almost disappointed to have nothing left to complain about. The team witnessed. Legend status: pending." } },
      { label: "Politely hand them up the chain", fx: { emergent: { prudence: 3 }, feed: "\u{1F624} You escalated with a smile. Knowing which battles aren't yours is a skill they don't put on posters." } }
    ] } }) },
    { id: "imposter", i: 1, w: 2, minAge: 20, maxAge: 60, cd: 800, cond: (s) => !!s.career.job && s.career.job.tier >= 2, run: () => ({ event: { emoji: "\u{1F3AD}", title: "Imposter hour", text: "3 p.m., a meeting where everyone sounds certain, and a voice in your head says you've fooled them all and today's the day it shows.", options: [
      { label: "Speak up anyway \u2014 your idea is good", fx: { run: (st) => {
        st.career.job.perf = clamp(st.career.job.perf + 5);
      }, emergent: { courage: 5 }, feed: "\u{1F3AD} You said the idea. Silence \u2014 then nodding \u2014 then someone senior wrote it on the board. The voice in your head had no comment." } },
      { label: "Sit on it, let someone else shine", fx: { stats: { happiness: -3 }, feed: "\u{1F3AD} You kept quiet. Twenty minutes later someone said your exact idea and collected your exact nods. Noted. Painfully noted." } }
    ] } }) },
    { id: "printerRage", w: 2, minAge: 18, maxAge: 70, cd: 400, cond: (s) => !!s.career.job, run: (s) => ({ auto: [pick([
      `\u{1F5A8} The office printer jammed during YOUR deadline, as prophesied. You fixed it with the ancient technique (opening and closing every tray while muttering).`,
      `\u{1F4CE} Someone scheduled a meeting that was, verifiably, an email. You survived on willpower and doodles.`,
      `\u2615 The good coffee ran out and the office briefly considered anarchy. You had a secret stash. Power.`,
      `\u{1F4BB} You hit 'reply' instead of 'reply all' on a spicy comment. Wait \u2014 no \u2014 the GOOD direction. Crisis averted by pure luck.`
    ])], fx: { stats: { happiness: 1 } } }) }
  ];
  POOL.push(...EXTRA_POOL);
  function mortalityCheck(s, age) {
    const healthF = (1.6 - s.stats.health / 100) * (1 + conditionRisk(s) * 0.5);
    let p = 0;
    if (age < 40) p = 2e-4;
    else if (age < 60) p = 1e-3 * healthF;
    else if (age < 80) p = 6e-3 * Math.exp(0.07 * (age - 60)) * healthF;
    else p = 0.05 * Math.exp(0.08 * (age - 80));
    if (age >= 105) p = 1;
    if (Math.random() < p) {
      const cause = age < 40 ? pick(["a sudden accident", "a rare illness no one saw coming"]) : age < 65 ? pick(["a heart attack", "an illness fought hard and long"]) : pick(["old age, gently, in your sleep", "a long life simply reaching its final page", "heart failure, after everything that heart had held"]);
      s.alive = false;
      s.death = { cause, year: yearOf(s), ageY: age };
      push(s, `\u{1F54A} The end came at ${age}: ${cause}.`);
      return true;
    }
    return false;
  }
  function advance(state, totalDays) {
    const s = JSON.parse(JSON.stringify(state));
    if (!s.alive) return s;
    let remaining = totalDays;
    while (remaining > 0 && !s.pending && s.alive) {
      const step = Math.min(7, remaining);
      remaining -= step;
      const prevAgeY = ageYears(s), prevYear = yearOf(s);
      s.ageDays += step;
      const nowY = ageYears(s), nowYear = yearOf(s);
      if (Math.random() < 0.25) {
        const key = pick(["health", "happiness", "smarts", "looks"]);
        s.stats[key] = clamp(s.stats[key] + rnd(-1, 1));
      }
      if (nowY >= 52 && Math.random() < 0.1) s.stats.health = clamp(s.stats.health - 1);
      if (nowY > prevAgeY) {
        push(s, `\u{1F382} You turned ${nowY}.`);
        if (mortalityCheck(s, nowY)) break;
      }
      if (s.education.college) {
        const need = s.education.college.major === "Medicine" ? 2190 : 1460;
        if (s.ageDays - s.education.college.startDay >= need) gainDegree(s);
      }
      for (let y = prevYear; y <= nowYear; y++) {
        if (WORLD_EVENTS[y] && !s.flags["w_" + y]) {
          s.flags["w_" + y] = true;
          WORLD_EVENTS[y].forEach((t) => s.feed.push({ date: `${y}`, text: t, world: true }));
        }
      }
      let milestoneFired = false;
      for (const m of MILESTONES) {
        if (s.flags["m_" + m.id]) continue;
        const at = m.id === "discoverO" && s.flags.discOAt ? s.flags.discOAt * 365.25 : m.id === "discoverG" && s.flags.discGAt ? s.flags.discGAt * 365.25 : m.at;
        if (s.ageDays >= at && (!m.cond || m.cond(s))) {
          s.flags["m_" + m.id] = true;
          const out = m.run(s);
          if (out && out.auto) out.auto.forEach((t) => push(s, t));
          if (out && out.fx) applyFx(s, out.fx);
          if (out && out.event) s.pending = out.event;
          milestoneFired = true;
          break;
        }
      }
      if (milestoneFired) continue;
      if (Math.random() < Math.min(0.72, step * 0.09)) {
        const age = nowY;
        const eligible = POOL.filter((e) => {
          if (age < e.minAge || age > e.maxAge) return false;
          if (e.once && s.flags["cd_" + e.id] !== void 0) return false;
          if (!!e.prison !== inPrison(s)) return false;
          if (e.cond && !e.cond(s)) return false;
          const last = s.flags["cd_" + e.id];
          return last === void 0 || s.ageDays - last >= (e.cd || 0);
        });
        if (eligible.length) {
          const inter = eligible.filter((e) => e.i);
          const base = inter.length && Math.random() < 0.35 ? inter : eligible;
          const total = base.reduce((a, e) => a + e.w, 0);
          let r = Math.random() * total;
          let chosen = base[0];
          for (const e of base) {
            r -= e.w;
            if (r <= 0) {
              chosen = e;
              break;
            }
          }
          s.flags["cd_" + chosen.id] = s.ageDays;
          const out = chosen.run(s);
          if (out && out.auto) out.auto.forEach((t) => push(s, t));
          if (out && out.fx) applyFx(s, out.fx);
          if (out && out.event) s.pending = out.event;
        }
      }
    }
    return s;
  }
  function chooseOption(state, opt) {
    const s = JSON.parse(JSON.stringify(state));
    s.pending = null;
    applyFx(s, opt.fx);
    return s;
  }
  function studyMenu(s) {
    if (s.education.college) {
      return { emoji: "\u{1F393}", title: "Study session", text: `${s.education.college.major}. The pile of reading regenerates nightly.`, options: [
        { label: "Deep focus session", fx: { run: (st) => {
          st.education.college.gpa = clamp(st.education.college.gpa + 4);
        }, stats: { happiness: -1 }, feed: `\u{1F393} A brutal, productive study block. College GPA climbing.` } },
        { label: "Study group (half work, half snacks)", fx: { run: (st) => {
          st.education.college.gpa = clamp(st.education.college.gpa + 2);
        }, stats: { happiness: 2 }, feed: `\u{1F393} Study group: 60% studying, 40% excellent company. Net positive.` } }
      ] };
    }
    const last = s.school && s.school.lastStudy || {};
    return { emoji: "\u{1F393}", title: "Study session", text: "Which subject gets the attention? Cramming the same one over and over stops paying.", options: Object.entries(SUBJECTS).map(([k, n]) => {
      const since = s.ageDays - (last[k] ?? -9999);
      const fresh = since >= 60;
      const partial = since >= 25;
      return {
        label: `${n} (${s.education.subjects[k]})${fresh ? "" : partial ? " \xB7 diminishing" : " \xB7 needs a break"}`,
        fx: { run: (st) => {
          const gain = fresh ? rnd(4, 7) : partial ? rnd(1, 3) : 0;
          st.education.subjects[k] = clamp(st.education.subjects[k] + gain);
          if (st.school) {
            if (!st.school.lastStudy) st.school.lastStudy = {};
            st.school.lastStudy[k] = st.ageDays;
          }
          if (gain === 0) {
            st.stats.happiness = clamp(st.stats.happiness - 3);
            push(st, `\u{1F393} You sat with ${n} again and absorbed nothing. Your brain has had enough of this subject for now.`);
          } else if (!fresh) push(st, `\u{1F393} More ${n}. The returns are thinning \u2014 you know most of this already.`);
          else push(st, `\u{1F393} You put real hours into ${n}. It's sticking.`);
        } }
      };
    }) };
  }
  function prideMenu(s) {
    const era = eraAcceptance(yearOf(s));
    const t = era < 30 ? { d: "The gathering is small and watched. Showing up is itself the statement.", a: ["March, visible", { stats: { happiness: 5 }, emergent: { courage: 6 }, feed: "\u{1F3F3}\uFE0F\u200D\u{1F308} You marched where it cost something to march. Every step, a sentence in a story bigger than you." }], b: ["Support from the edges", { stats: { happiness: 3 }, feed: "\u{1F3F3}\uFE0F\u200D\u{1F308} You brought water and held coats at the edge of the march. Logistics is also love." }] } : era < 65 ? { d: "Parade season \u2014 floats, noise, some jeers across the barricades, joy louder.", a: ["March in the parade", { stats: { happiness: 6 }, emergent: { courage: 4 }, feed: "\u{1F3F3}\uFE0F\u200D\u{1F308} You marched. Somewhere between the drums and the flags, your shoulders dropped two inches you didn't know they'd been holding." }], b: ["Cheer from the sidewalk", { stats: { happiness: 4 }, feed: "\u{1F3F3}\uFE0F\u200D\u{1F308} You cheered yourself hoarse from the curb. The parade waved back like it knew you." }] } : { d: "Pride is a full festival now. Glitter has infrastructure.", a: ["Full festival mode", { stats: { happiness: 6 }, feed: "\u{1F3F3}\uFE0F\u200D\u{1F308} Music, chosen family, sunburn, joy. You danced for yourself and for everyone who couldn't, once." }], b: ["The community tent with the elders", { stats: { happiness: 4 }, emergent: { selfAwareness: 4 }, feed: "\u{1F3F3}\uFE0F\u200D\u{1F308} You spent Pride listening to the generation that fought for it. Better than any main stage." }] };
    return { emoji: "\u{1F3F3}\uFE0F\u200D\u{1F308}", title: "Pride", text: t.d, options: [
      { label: t.a[0], fx: t.a[1] },
      { label: t.b[0], fx: t.b[1] }
    ] };
  }
  var ACT_GROUPS = [
    { id: "body", emoji: "\u{1F9D8}", name: "Mind & body", items: [
      { id: "salon", minAge: 5, emoji: "\u{1F486}", label: "Salon & spa", cost: 1, special: "salon" },
      { id: "masckit", minAge: 10, emoji: "\u{1F9E2}", label: "Passing (binder, packer, voice)", cost: 1, special: "masckit", cond: (s) => s.discovered.gender && isQueerG(s) && presTarget(s) < 50 },
      { id: "workout", minAge: 12, emoji: "\u{1F4AA}", label: "Work out", cost: 2, sub: { emoji: "\u{1F4AA}", title: "Training day", text: "What's the session?", opts: [
        { label: "\u{1F3C3} Go for a run", fx: { stats: { health: 3 } }, feed: "\u{1F3C3} A long run. Lungs on fire, head finally quiet." },
        { label: "\u{1F3CB}\uFE0F Lift weights", fx: { stats: { health: 2, looks: 2 } }, feed: "\u{1F3CB}\uFE0F Weights day. Everything hurts in the correct way." },
        { label: "\u{1F9D8} Yoga & stretching", fx: { stats: { health: 2, happiness: 2 } }, feed: "\u{1F9D8} An hour of yoga. Your spine sent a formal thank-you." },
        { label: "\u{1F3CA} Swimming", fx: { stats: { health: 3, happiness: 1 } }, feed: "\u{1F3CA} Laps until your arms unionized. Slept like a stone." }
      ] } },
      { id: "checkup", minAge: 18, emoji: "\u{1FA7A}", label: "Doctor check-up", cost: 1, price: 60, fx: { stats: { health: 5 } }, lines: ["\u{1FA7A} Full check-up. Caught the small stuff early \u2014 worth every cent.", "\u{1FA7A} Bloodwork, questions, a lollipop you were too old for and took anyway. All clear."] },
      { id: "sleepin", minAge: 6, emoji: "\u{1F634}", label: "Sleep in", cost: 1, fx: { stats: { health: 2, happiness: 2 } }, lines: ["\u{1F634} You slept until the day gave up on rushing you.", "\u{1F634} Twelve hours. You woke up a new person with the same problems and more patience."] },
      { id: "spa", minAge: 16, emoji: "\u{1F9D6}", label: "Spa day", cost: 1, price: 40, fx: { stats: { looks: 2, happiness: 3 } }, lines: ["\u{1F9D6} Steam, scrubs, cucumber water. You emerged glowing and lighter in every sense."] }
    ] },
    { id: "mind", emoji: "\u{1F9E0}", name: "Mind", items: [
      { id: "study", minAge: 6, maxAge: 40, emoji: "\u{1F393}", label: "Study", cost: 2, special: "study", cond: (s) => inSchool(s) || !!s.education.college },
      { id: "library", minAge: 5, emoji: "\u{1F4DA}", label: "Hit the library", cost: 2, fx: { stats: { smarts: 2 } }, lines: ["\u{1F4DA} You disappeared into a book for an afternoon.", "\u{1F4DA} You read about something completely useless and completely fascinating.", "\u{1F4DA} The librarian greets you by name now. Elite status."] },
      { id: "journal", minAge: 10, emoji: "\u{1F4D3}", label: "Journal", cost: 1, fx: { emergent: { selfAwareness: 2 }, stats: { happiness: 1 } }, lines: ["\u{1F4D3} You wrote until the tangle in your head became sentences. Cheaper than therapy, adjacent results.", "\u{1F4D3} Three pages of honesty. Future you will cringe and be grateful."] },
      { id: "museum", minAge: 8, emoji: "\u{1F5BC}", label: "Museum day", cost: 1, price: 12, fx: { stats: { smarts: 2, happiness: 1 } }, lines: ["\u{1F5BC} You stood in front of one painting for fifteen minutes and couldn't say why.", "\u{1F5BC} Museum day. You now have Opinions about a century you'd never considered."] },
      { id: "language", minAge: 12, emoji: "\u{1F5E3}", label: "Practice a language", cost: 2, fx: { stats: { smarts: 2 }, emergent: { discipline: 1 } }, lines: ["\u{1F5E3} You practiced your extra language. Today you successfully ordered food and accidentally insulted a chair.", "\u{1F5E3} Language practice. The grammar fought back. You're winning, slowly."] }
    ] },
    { id: "fun", emoji: "\u{1F389}", name: "Fun", items: [
      { id: "movies", minAge: 6, emoji: "\u{1F3AC}", label: "Catch a movie", cost: 1, price: 10, linesDyn: (s) => {
        const y = yearOf(s);
        return y < 1990 ? ["\u{1F3AC} The big screen, the big sound, the guy in row three who explained the plot to his date. Magic anyway."] : y < 2010 ? ["\u{1F3AC} You caught the blockbuster everyone's quoting. Now you get the jokes at lunch.", "\u{1F3AC} Video-store-and-couch double feature. The rewind fee was worth it."] : ["\u{1F3AC} Big screen, giant popcorn, phone OFF like an animal. Restorative.", "\u{1F3AC} You saw the film everyone's arguing about online. Your take: unnecessarily correct."];
      }, fx: { stats: { happiness: 3 } } },
      { id: "nightout", minAge: 18, emoji: "\u{1F303}", label: "Night out", cost: 1, price: 30, sub: { emoji: "\u{1F303}", title: "Where to tonight?", text: "The evening is unwritten.", opts: [
        { label: "\u{1F57A} Dancing till late", fx: { stats: { happiness: 5, health: -1 } }, feed: "\u{1F57A} You danced like the rent was paid and the morning was theoretical." },
        { label: "\u{1F378} A good bar, good talk", fx: { stats: { happiness: 4 } }, feed: "\u{1F378} A corner table, unhurried conversation, one round too many of laughing." },
        { label: "\u{1F3A4} Karaoke, no mercy", fx: { stats: { happiness: 5 }, emergent: { courage: 2 } }, feed: "\u{1F3A4} You performed a ballad with your whole chest. The room had no choice but respect." }
      ] } },
      { id: "gaming", minAge: 8, emoji: "\u{1F3AE}", label: "Gaming session", cost: 2, cond: (s) => yearOf(s) >= 1980, fx: { stats: { happiness: 3 } }, lines: ["\u{1F3AE} A proper session. Time became a rumor.", "\u{1F3AE} You finally beat the part. THE part. Shouting occurred.", "\u{1F3AE} Online chaos with strangers who became a squad for exactly one evening."] },
      { id: "concert", minAge: 15, emoji: "\u{1F3AB}", label: "See live music", cost: 1, price: 35, fx: { stats: { happiness: 4 }, emergent: { music: 2 } }, lines: ["\u{1F3AB} A small venue, a band that gave everything to sixty people. You left buzzing.", "\u{1F3AB} Live music did its old trick: made everything feel briefly, completely fine."] },
      { id: "trip", minAge: 18, emoji: "\u{1F9F3}", label: "Weekend trip", cost: 3, price: 120, sub: { emoji: "\u{1F9F3}", title: "Weekend escape", text: "Bag's packed. Where to?", opts: [
        { label: "\u26F0 Mountains \u2014 air and silence", fx: { stats: { health: 3, happiness: 4 } }, feed: "\u26F0 Two days of trails and a view that reset something. Your legs complained; your head thanked you." },
        { label: "\u{1F3D6} Water \u2014 sun and nothing", fx: { stats: { happiness: 5 } }, feed: "\u{1F3D6} You did aggressively nothing near water for 48 hours. Doctor-recommended, probably." },
        { label: "\u{1F3D9} A city you don't know", fx: { stats: { smarts: 2, happiness: 4 } }, feed: "\u{1F3D9} You wandered a strange city with no plan and found the exact caf\xE9, alley and view a plan would've missed." }
      ] } }
    ] },
    { id: "social", emoji: "\u{1F465}", name: "Social", items: [
      { id: "callfolks", minAge: 18, emoji: "\u{1F4DE}", label: "Call your parents", cost: 1, fxDyn: () => ({ run: (st) => {
        st.family.mom.rel = clamp(st.family.mom.rel + 2);
        st.family.dad.rel = clamp(st.family.dad.rel + 2);
      } }), lines: ["\u{1F4DE} You called home. Twenty minutes of news, weather, and 'are you eating properly'. Grounding.", "\u{1F4DE} Called your parents. Dad said four sentences, all of them somehow warm."] },
      { id: "dinnerparty", minAge: 18, emoji: "\u{1F35D}", label: "Host a dinner", cost: 2, price: 35, cond: (s) => Object.keys(s.friends).some((k) => !s.friends[k].pet), fxDyn: () => ({ run: (st) => {
        Object.keys(st.friends).forEach((k) => {
          if (!st.friends[k].pet) st.friends[k].rel = clamp(st.friends[k].rel + 3);
        });
      }, stats: { happiness: 4 } }), lines: ["\u{1F35D} You cooked for your people. The food was fine; the table full of the right faces was the point.", "\u{1F35D} Dinner party: one dish slightly burnt, three hours of talk, everyone stayed too late. Perfect."] },
      { id: "volunteer", minAge: 13, emoji: "\u{1F91D}", label: "Volunteer", cost: 2, fx: { emergent: { kindness: 3 }, stats: { happiness: 2 } }, lines: ["\u{1F91D} An afternoon of useful. The kind of tired that sits well.", "\u{1F91D} You volunteered. Small dent, real dent."] },
      { id: "party", minAge: 16, emoji: "\u{1F389}", label: "Throw a party", cost: 2, special: "party", cond: (s) => Object.keys(s.friends).some((k) => !s.friends[k].pet) },
      { id: "pride", minAge: 15, emoji: "\u{1F3F3}\uFE0F\u200D\u{1F308}", label: "Go to Pride", cost: 1, special: "pride", cond: (s) => isOutQueer(s) }
    ] },
    { id: "love", emoji: "\u{1F498}", name: "Love", items: [
      { id: "dating", minAge: 18, emoji: "\u{1F498}", label: "Meet someone new", cost: 2, special: "dating", cond: (s) => s.discovered.orientation && activePartners(s).length < 3 }
    ] },
    { id: "money", emoji: "\u{1F4BC}", name: "Money & work", items: [
      { id: "jobhunt", minAge: 16, maxAge: 75, emoji: "\u{1F4BC}", label: "Look for work", cost: 4, special: "jobs", cond: (s) => !s.education.college && !inSchool(s) && !s.career.job },
      { id: "workhard", minAge: 16, maxAge: 80, emoji: "\u{1F525}", label: "Put in extra hours", cost: 3, cond: (s) => !!s.career.job, fxDyn: () => ({ run: (st) => {
        if (st.career.job) st.career.job.perf = clamp(st.career.job.perf + 4);
      } }), lines: ["\u{1F525} You stayed late and shipped something you're proud of.", "\u{1F525} Extra hours, visible results. The boss noticed.", "\u{1F525} You untangled the problem nobody wanted to touch."] },
      { id: "hustle", minAge: 18, maxAge: 80, emoji: "\u{1F680}", label: "Start a side hustle", cost: 4, price: 200, special: "hustle", cond: (s) => !s.career.sideHustle },
      { id: "lottery", minAge: 18, emoji: "\u{1F39F}", label: "Lottery ticket", cost: 1, price: 5, special: "lottery" },
      { id: "budget", minAge: 16, emoji: "\u{1F9FE}", label: "Budget night", cost: 1, fx: { emergent: { prudence: 3 } }, lines: ["\u{1F9FE} You faced the numbers. The numbers faced back. A truce was signed and a plan was born.", "\u{1F9FE} Spreadsheet night. Grim, then weirdly satisfying, then empowering."] }
    ] },
    { id: "self", emoji: "\u2728", name: "Self", items: [
      { id: "style", minAge: 8, emoji: "\u{1F487}", label: "Work on your look", cost: 1, fx: { stats: { looks: 2 } }, lines: ["\u{1F487} New haircut. Every reflective surface got checked on the way home.", "\u{1F487} Style experiment. Mostly a success. Mostly.", "\u{1F487} You rebuilt the look. Confidence +1, unofficially."] },
      { id: "shopping", minAge: 16, emoji: "\u{1F6CD}", label: "Shopping spree", cost: 1, price: 80, fx: { stats: { looks: 3, happiness: 3 } }, lines: ["\u{1F6CD} New clothes that feel like YOU. The bag swung all the way home.", "\u{1F6CD} You bought the thing you kept circling back to. Zero regrets, maximum outfit."] },
      { id: "therapy", minAge: 16, emoji: "\u{1F6CB}", label: "Therapy session", cost: 1, price: 90, cond: (s) => yearOf(s) >= 1995, fx: { stats: { happiness: 5 }, emergent: { selfAwareness: 3 } }, lines: ["\u{1F6CB} Fifty minutes of guided honesty. You left with one reframe that changed the whole week.", "\u{1F6CB} Therapy. You said the thing out loud. It shrank on contact with air."] },
      { id: "meditate", minAge: 12, emoji: "\u{1F9D8}", label: "Meditate", cost: 1, fx: { stats: { happiness: 2, health: 1 } }, lines: ["\u{1F9D8} Ten minutes of breathing. Your thoughts kept talking; you finally stopped answering.", "\u{1F9D8} Meditation: 20% enlightenment, 80% grocery list. The 20% carried the day."] }
    ] }
  ];
  function doActivity(state, act) {
    let s = JSON.parse(JSON.stringify(state));
    if (act.price) {
      if (s.money < act.price) return s;
      s.money -= act.price;
    }
    if (act.special === "study") {
      s.pending = studyMenu(s);
      return s;
    }
    if (act.special === "classmates") {
      return Object.assign(s, { pending: classmatesMenu(s).pending });
    }
    if (act.special === "room") {
      return Object.assign(s, { pending: roomMenu(s).pending });
    }
    if (act.special === "salon") {
      return Object.assign(s, { pending: salonMenu(s).pending });
    }
    if (act.special === "masckit") {
      return Object.assign(s, { pending: mascKitMenu(s).pending });
    }
    if (act.special === "parentsroom") {
      return Object.assign(s, { pending: parentsRoomMenu(s).pending });
    }
    if (act.special === "faculty") {
      return Object.assign(s, { pending: facultyMenu(s).pending });
    }
    if (act.special === "clubs") {
      return Object.assign(s, { pending: clubsMenu(s).pending });
    }
    if (act.special === "schoolpresent") {
      return Object.assign(s, { pending: schoolPresentMenu(s).pending });
    }
    if (act.special === "skipschool") {
      return skipSchool(s);
    }
    if (act.special === "dropschool") {
      return dropOutSchool(s);
    }
    if (act.special === "jobs") {
      s.pending = jobBoard(s);
      return s;
    }
    if (act.special === "pride") {
      s.pending = prideMenu(s);
      return s;
    }
    if (act.special === "dating") {
      return Object.assign(s, { pending: datingMenu(s).pending });
    }
    if (act.special === "party") {
      return Object.assign(s, { pending: partyMenu(s).pending });
    }
    if (act.special === "crime") {
      return Object.assign(s, { pending: crimeMenu(s).pending });
    }
    if (act.special === "askhome") {
      return Object.assign(s, { pending: askForHomeMenu(s).pending });
    }
    if (act.special === "shelter") {
      return shelterAction(s);
    }
    if (act.special === "prison") {
      return Object.assign(s, { pending: prisonMenu(s).pending });
    }
    if (act.special === "expunge") {
      return Object.assign(s, { pending: expungeMenu(s).pending });
    }
    if (act.special === "hrt") {
      return Object.assign(s, { pending: hrtMenu(s).pending });
    }
    if (act.special === "blockers") {
      return Object.assign(s, { pending: blockersMenu(s).pending });
    }
    if (act.special === "srgTop") {
      return Object.assign(s, { pending: surgeryMenu(s, "top").pending });
    }
    if (act.special === "srgGcs") {
      return Object.assign(s, { pending: surgeryMenu(s, "gcs").pending });
    }
    if (act.special === "srgFace") {
      return Object.assign(s, { pending: surgeryMenu(s, "face").pending });
    }
    if (act.special === "legalName") {
      return Object.assign(s, { pending: legalMenu(s, "name").pending });
    }
    if (act.special === "legalMarker") {
      return Object.assign(s, { pending: legalMenu(s, "marker").pending });
    }
    if (act.special === "lottery") {
      const r = Math.random();
      if (r < 0.03) {
        s.money += 500;
        push(s, `\u{1F39F} THE NUMBERS CAME UP. ${s.profile.curSym}500! You have already mentally spent it four different ways.`);
        s.stats.happiness = clamp(s.stats.happiness + 6);
      } else if (r < 0.15) {
        s.money += 20;
        push(s, `\u{1F39F} Small win \u2014 ${s.profile.curSym}20. The system works! (It does not work.)`);
      } else push(s, `\u{1F39F} Not this time. The dream cost ${s.profile.curSym}5 and was briefly worth it.`);
      s = advance(s, act.cost);
      return s;
    }
    if (act.special === "hustle") {
      const y = yearOf(s);
      const types = ["tutoring kids", "repair work", "a weekend food stall", ...y >= 2004 ? ["an online store"] : [], ...y >= 2015 ? ["content creation"] : []];
      s.pending = { emoji: "\u{1F680}", title: "The side hustle", text: `${s.profile.curSym}200 of seed money and your free hours. What's the play?`, options: types.map((t) => ({ label: t[0].toUpperCase() + t.slice(1), fx: { run: (st) => {
        st.career.sideHustle = { type: t, level: 1 };
      }, feed: `\u{1F680} You launched ${t} on the side. Small, scrappy, yours.` } })) };
      return s;
    }
    if (act.sub) {
      s.pending = { emoji: act.sub.emoji, title: act.sub.title, text: act.sub.text, options: act.sub.opts.map((o) => ({ label: o.label, fx: { ...o.fx, feed: o.feed } })) };
      return s;
    }
    const fx = act.fxDyn ? act.fxDyn(s) : act.fx;
    applyFx(s, fx);
    const lines = act.linesDyn ? act.linesDyn(s) : act.lines;
    if (lines && lines.length) push(s, pick(lines));
    s = advance(s, act.cost);
    return s;
  }
  function jobBoard(s) {
    const y = yearOf(s);
    const deg = s.education.degree;
    const rec = (s.flags.record || []).length;
    const avail = Object.entries(INDUSTRIES).filter(([, ind]) => y >= ind.minYear && (!ind.degRequired || ind.deg === deg));
    const picks = [];
    const shuffled = avail.sort(() => Math.random() - 0.5);
    for (const [k, ind] of shuffled) {
      if (picks.length >= 4) break;
      let tier = 1;
      if (deg && ind.deg === deg) tier = deg === "Medicine" ? 3 : rnd(2, 3);
      else if (deg) tier = 2;
      const rw = recWeight(s);
      if (rw >= 2) tier = Math.max(1, tier - (rw > 5 ? 2 : 1));
      if (["law", "medicine", "education", "finance"].includes(k)) {
        if (hasDeg(s, "violent")) continue;
        if (rw >= 2 && Math.random() < 0.8) continue;
        if (rw > 0 && Math.random() < 0.3) continue;
      }
      const salary = Math.round(rnd(...TIER_SALARY[tier]) * Math.max(0.55, 1 - rw * 0.07));
      picks.push({ k, ind, tier, salary });
    }
    if (!picks.length) return { emoji: "\u{1F4BC}", title: "Job hunt", text: rec ? "Every application asks the same question, and your answer ends the conversation. Nothing this month." : "Nothing on the board this week. The market shrugs.", options: [{ label: "Keep looking later", fx: { feed: rec ? "\u{1F4BC} Another round of doors closing politely. The box you have to tick follows you everywhere." : "\u{1F4BC} Nothing this round. The search continues." } }] };
    return { emoji: "\u{1F4BC}", title: "The job board", text: `Openings this month${deg ? ` (your ${deg} degree opens doors)` : ""}${rec ? ` \u2014 and ${rec} conviction${rec > 1 ? "s" : ""} closing others` : ""}:`, options: [
      ...picks.map((p) => ({ label: `${p.ind.name} \u2014 ${p.ind.titles[p.tier - 1]} \xB7 ${s.profile.curSym}${p.salary}/mo`, fx: { run: (st) => {
        st.career.job = { industry: p.k, title: p.ind.titles[p.tier - 1], tier: p.tier, salary: p.salary, boss: pick(BOSS_NAMES), perf: 55 };
        st.flags.job = null;
        push(st, `\u{1F4BC} Hired: ${p.ind.titles[p.tier - 1]} in ${p.ind.name}, ${st.profile.curSym}${p.salary}/mo. Day one: find the good coffee machine.`);
        st.stats.happiness = clamp(st.stats.happiness + 4);
      } } })),
      { label: "None of these \u2014 keep looking", fx: { feed: "\u{1F4BC} You passed on this batch. Standards are a strategy too." } }
    ] };
  }
  var TRAIT_ORDER = ["warmth", "kindness", "loyalty", "acceptance", "politics"];
  function traitText(key, v, name) {
    if (key === "warmth") return v > 65 ? `${name} is openly affectionate.` : v > 40 ? `${name} shows love in quiet, practical ways.` : `${name} keeps everyone at arm's length \u2014 even you.`;
    if (key === "kindness") return v > 65 ? `${name} is genuinely kind, even when nobody's watching.` : v > 40 ? `${name} is fair, if not exactly soft.` : `${name} can be harsh, and doesn't always notice.`;
    if (key === "loyalty") return v > 65 ? `${name} is fiercely loyal \u2014 ride or die.` : v > 40 ? `${name} is dependable, within reason.` : `${name} follows shiny things. Keep your eyes open.`;
    if (key === "acceptance") return v > 65 ? `${name} truly believes people should live as who they are.` : v > 40 ? `${name} says "live and let live" \u2014 but you sense limits.` : `${name} has firm, narrow ideas about how people should be.`;
    if (key === "politics") return v > 65 ? `${name} leans progressive \u2014 talks about how the world should change.` : v > 40 ? `${name} sits in the middle, suspicious of loud opinions.` : `${name} is traditional \u2014 "the old ways worked fine."`;
    return "";
  }
  function spendTime(state, group, key) {
    const s = JSON.parse(JSON.stringify(state));
    const p = s[group][key];
    if (s.ageDays - p.lastTime < 30) return s;
    p.lastTime = s.ageDays;
    p.rel = clamp(p.rel + rnd(2, 4));
    s.stats.happiness = clamp(s.stats.happiness + 1);
    push(s, group === "romance" ? `\u{1F498} Date night with ${p.name}. ${pick(["You closed the place down talking.", "You cooked together; the kitchen survived, barely.", "A walk that took three hours longer than planned."])}` : `\u{1F570} You spent real time with ${p.name}. (+bond)`);
    return s;
  }
  var GIFTS = [
    { id: "choc", label: "\u{1F36B} Chocolates", price: 12 },
    { id: "flowers", label: "\u{1F490} Flowers", price: 18 },
    { id: "book", label: "\u{1F4D6} A carefully-chosen book", price: 28 },
    { id: "hand", label: "\u{1F9F6} Something handmade", price: 0 },
    { id: "tickets", label: "\u{1F39F} Tickets to a show together", price: 85 },
    { id: "jewel", label: "\u{1F48E} Jewelry", price: 160 }
  ];
  function resolveGift(st, group, key, g) {
    const p = st[group][key];
    st.money = Math.max(0, st.money - g.price);
    p.lastGift = st.ageDays;
    let score = rnd(1, 100);
    if (g.id === "hand") score += p.warmth > 55 ? 35 : 5;
    if (g.id === "book") score += p.politics > 60 || p.kindness > 60 ? 25 : 0;
    if (g.id === "jewel") score += p.warmth > 60 ? 20 : -15;
    if (g.id === "tickets") score += p.loyalty > 55 ? 25 : 10;
    if (g.id === "choc") score += 10;
    if (g.id === "flowers") score += p.warmth > 45 ? 15 : 0;
    const ADORE = { choc: `the fancy chocolates vanished in one sitting, shared bite by bite with you`, flowers: `they kept the flowers alive two weeks past their natural lifespan out of sheer devotion`, book: `they read it in two days and now quote it AT you, which is the highest honor`, hand: `something you MADE? They got quiet, then held it like evidence that they matter`, tickets: `the show became an instant core memory \u2014 they still hum the encore`, jewel: `they wear it constantly and touch it absent-mindedly when you're mentioned` };
    const LIKE = { choc: `solid choice, happily received`, flowers: `they smiled and found a vase`, book: `it went on the to-read pile \u2014 the good pile`, hand: `they were charmed by the effort`, tickets: `a lovely night out together`, jewel: `they were flattered, if a bit stunned` };
    const MISS = { choc: `turns out they're 'not really a sweets person'. Noted forever.`, flowers: `allergies. ALLERGIES. The sneeze fit was heroic.`, book: `they thanked you twice, which somehow made it worse`, hand: `they said 'you MADE this?' in the wrong tone`, tickets: `the show was, by mutual silent agreement, terrible`, jewel: `too much, too fast \u2014 they went quiet and formal` };
    if (score >= 95) {
      p.rel = clamp(p.rel + rnd(7, 10));
      push(st, `\u{1F381} ${g.label.slice(2).trim().charAt(0).toUpperCase() + g.label.slice(3)} for ${p.name} \u2014 direct hit: ${ADORE[g.id]}.`);
      st.stats.happiness = clamp(st.stats.happiness + 3);
    } else if (score >= 45) {
      p.rel = clamp(p.rel + rnd(3, 5));
      push(st, `\u{1F381} You gave ${p.name} ${g.label.slice(3).toLowerCase()} \u2014 ${LIKE[g.id]}.`);
    } else {
      p.rel = clamp(p.rel + (g.id === "jewel" ? -2 : 1));
      push(st, `\u{1F381} You gave ${p.name} ${g.label.slice(3).toLowerCase()}... ${MISS[g.id]}`);
    }
  }
  var CANCEL = { label: "Never mind", fx: {} };
  var pClone = (state) => JSON.parse(JSON.stringify(state));
  function complimentMenu(state, group, key) {
    const s = pClone(state);
    const p = s[group][key];
    const mk = (label, hit, missText, hitText) => ({ label, fx: { run: (st) => {
      const q = st[group][key];
      q.lastComp = st.ageDays;
      const lands = hit(q) || Math.random() < 0.35;
      if (lands) {
        q.rel = clamp(q.rel + rnd(3, 5));
        st.stats.happiness = clamp(st.stats.happiness + 1);
        push(st, `\u{1F60A} You told ${q.name} ${hitText} ${pick(["They lit up.", "They pretended to wave it off and glowed anyway.", "They brought it up again an hour later, casually. It landed."])}`);
      } else {
        q.rel = clamp(q.rel + 1);
        push(st, `\u{1F60A} You told ${q.name} ${hitText} ${missText}`);
      }
    } } });
    s.pending = { emoji: "\u{1F60A}", title: `Compliment ${p.name}`, text: "What do you want them to hear?", options: [
      mk("Their looks", (q) => q.warmth > 50, `"Ha. Okay." Not everyone knows what to do with that one.`, `they look great lately.`),
      mk("Their mind", (q) => q.politics > 55 || q.prudence > 55, `They squinted, suspicious of flattery.`, `they're one of the sharpest people you know.`),
      mk("Their kindness", (q) => q.kindness > 50, `"...thanks?" It came out weirder than you meant.`, `the way they treat people doesn't go unnoticed.`),
      mk("Their style", (q) => q.warmth > 40, `They checked if you were being sarcastic. Hm.`, `their style is genuinely enviable.`),
      mk("Something they did", (q) => q.loyalty > 45, `They deflected instantly. Compliments are hard for some people.`, `that thing they did really mattered.`),
      CANCEL
    ] };
    return s;
  }
  function insultMenu(state, group, key) {
    const s = pClone(state);
    const p = s[group][key];
    const mk = (label, line) => ({ label, fx: { run: (st) => {
      const q = st[group][key];
      const cuts = Math.random() < 0.7;
      q.rel = clamp(q.rel - rnd(8, 14));
      st.emergent.kindness = clamp((st.emergent.kindness ?? 50) - 3);
      if (cuts) push(st, `\u{1F620} You told ${q.name} ${line} It landed hard. The silence afterward had furniture in it.`);
      else {
        q.rel = clamp(q.rel - 4);
        push(st, `\u{1F620} You told ${q.name} ${line} They laughed in your face \u2014 which somehow made it worse for everyone.`);
      }
      if (group === "romance" && q.rel < 20) push(st, `\u{1F494} ${q.name} is looking at you like they're doing math. The relationship math.`);
    } } });
    s.pending = { emoji: "\u{1F620}", title: `Insult ${p.name}`, text: "This will not be taken back. What's the line?", options: [
      mk("Their taste", `their taste is a cry for help.`),
      mk("Their opinions", `their opinions are secondhand and overpriced.`),
      mk("Their habits", `living with their habits should count as community service.`),
      mk("Brutal honesty, no jokes", `exactly what you think of them, plainly.`),
      CANCEL
    ] };
    return s;
  }
  function conversationMenu(state, group, key) {
    const s = pClone(state);
    const p = s[group][key];
    const reveal = (st, q) => {
      const hidden = TRAIT_ORDER.filter((t) => !q.known.includes(t));
      if (hidden.length && Math.random() < 0.6) {
        const t = hidden[0];
        q.known.push(t);
        return ` Somewhere in there, you learned something real: ${traitText(t, q[t], q.name).toLowerCase()}`;
      }
      return "";
    };
    s.pending = { emoji: "\u{1F4AC}", title: `Talk with ${p.name}`, text: "What's the conversation?", options: [
      { label: "Catch up on life", fx: { run: (st) => {
        const q = st[group][key];
        q.lastTalk = st.ageDays;
        q.rel = clamp(q.rel + rnd(2, 4));
        push(st, `\u{1F4AC} You and ${q.name} traded life updates until the drinks went cold.${reveal(st, q)}`);
      } } },
      { label: "Trade gossip", fx: { run: (st) => {
        const q = st[group][key];
        q.lastTalk = st.ageDays;
        q.rel = clamp(q.rel + 2);
        st.stats.happiness = clamp(st.stats.happiness + 2);
        push(st, `\u{1F4AC} Forty minutes of high-grade neighborhood intel with ${q.name}. Scandalous. Delicious. Mostly unverified.`);
      } } },
      { label: "Ask their advice", fx: { run: (st) => {
        const q = st[group][key];
        q.lastTalk = st.ageDays;
        q.rel = clamp(q.rel + rnd(3, 5));
        push(st, `\u{1F4AC} You asked ${q.name} for advice on something real. Being needed suits them.${reveal(st, q)}`);
      } } },
      { label: "Share what's weighing on you", fx: { run: (st) => {
        const q = st[group][key];
        q.lastTalk = st.ageDays;
        if (q.warmth > 45) {
          q.rel = clamp(q.rel + rnd(4, 7));
          st.stats.happiness = clamp(st.stats.happiness + 3);
          push(st, `\u{1F4AC} You let ${q.name} see the heavy thing. They carried a corner of it without being asked.${reveal(st, q)}`);
        } else {
          q.rel = clamp(q.rel + 1);
          push(st, `\u{1F4AC} You opened up to ${q.name}. They changed the subject gently \u2014 not everyone can hold weight. Noted.`);
        }
      } } },
      { label: "Debate politics", fx: { run: (st) => {
        const q = st[group][key];
        q.lastTalk = st.ageDays;
        if (!q.known.includes("politics")) q.known.push("politics");
        if (q.politics > 55) {
          q.rel = clamp(q.rel + rnd(3, 6));
          push(st, `\u{1F4AC} You and ${q.name} went three rounds on the state of the world and came out closer. ${traitText("politics", q.politics, q.name)}`);
        } else {
          q.rel = clamp(q.rel - rnd(2, 5));
          push(st, `\u{1F4AC} Politics with ${q.name} was a mistake you'll make again anyway. ${traitText("politics", q.politics, q.name)}`);
        }
      } } },
      CANCEL
    ] };
    return s;
  }
  function timeMenu(state, group, key) {
    const s = pClone(state);
    const p = s[group][key];
    if (p.pet) return spendTime(s, group, key);
    const isRom = group === "romance";
    const mk = (label, line, fx2) => ({ label, fx: { run: (st) => {
      const q = st[group][key];
      q.lastTime = st.ageDays;
      q.rel = clamp(q.rel + rnd(3, 6));
      push(st, line.replace("{n}", q.name));
    }, ...fx2 } });
    s.pending = { emoji: isRom ? "\u{1F498}" : "\u{1F570}", title: isRom ? `A date with ${p.name}` : `Time with ${p.name}`, text: "Where to?", options: [
      mk("\u2615 A caf\xE9", isRom ? `\u2615 Coffee with {n} that outlived three refills. The staff started giving you looks. Worth it.` : `\u2615 You and {n} closed down a caf\xE9 table with talk.`),
      mk("\u{1F333} A long walk", `\u{1F333} You and {n} walked until the conversation found its real subject. It always does around the third kilometer.`, { stats: { health: 1 } }),
      mk("\u{1F3E0} Their place", `\u{1F3E0} An evening at {n}'s place \u2014 no plan, no shoes, the good kind of nothing.`),
      mk("\u{1F37D} Somewhere nice", `\u{1F37D} You took {n} somewhere with cloth napkins. Everyone sat up straighter and laughed anyway.`, { money: -30 }),
      CANCEL
    ].filter((o) => !o.fx || o.fx.money === void 0 || s.money >= -o.fx.money) };
    return s;
  }
  function movieMenu(state, group, key) {
    const s = pClone(state);
    const p = s[group][key];
    const cost = 16;
    const mk = (label, hit, hitLine, missLine) => ({ label, cond: (st) => st.money >= cost, fx: { money: -cost, run: (st) => {
      const q = st[group][key];
      q.lastTime = st.ageDays;
      if (hit(q) || Math.random() < 0.3) {
        q.rel = clamp(q.rel + rnd(4, 6));
        st.stats.happiness = clamp(st.stats.happiness + 3);
        push(st, hitLine.replace("{n}", q.name));
      } else {
        q.rel = clamp(q.rel + 1);
        push(st, missLine.replace("{n}", q.name));
      }
    } } });
    s.pending = { emoji: "\u{1F3AC}", title: `Movies with ${p.name}`, text: `Two tickets, ${s.profile.curSym}${cost}. What's showing?`, options: [
      mk("\u{1F602} Comedy", (q) => q.warmth > 40, `\u{1F602} You and {n} laughed at the same dumb parts, which is the entire test of a person.`, `\u{1F602} The comedy was fine. {n} smiled politely. Tough crowd.`),
      mk("\u{1F47B} Horror", (q) => q.courage === void 0 || q.loyalty > 50, `\u{1F47B} {n} grabbed your arm at every jump scare. Excellent film. The film was irrelevant.`, `\u{1F47B} {n} watched the horror unmoved and explained the practical effects. Romance is dead but the trivia was good.`),
      mk("\u{1F498} Romance", (q) => q.warmth > 55, `\u{1F498} {n} pretended not to tear up at the ending and failed beautifully.`, `\u{1F498} {n} checked the time twice during the love story. Duly noted.`),
      mk("\u{1F4A5} Action", (q) => q.politics < 60, `\u{1F4A5} Explosions, one-liners, shared popcorn strategy. You and {n} left quoting it.`, `\u{1F4A5} {n} called the plot "a physics crime". Fun anyway.`),
      mk("\u{1F3A8} Arthouse", (q) => q.politics > 55 || q.prudence > 55, `\u{1F3A8} Three hours, two subtitles tracks, one long silence after \u2014 the good kind. {n} is still thinking about it.`, `\u{1F3A8} {n} fell asleep at minute forty of the arthouse film. You finished it out of spite and pretzels.`),
      CANCEL
    ] };
    return s;
  }
  function moneyMenu(state, group, key) {
    const s = pClone(state);
    const p = s[group][key];
    s.pending = { emoji: "\u{1F4B5}", title: `Money & ${p.name}`, text: "Money between people is never just money.", options: [
      { label: "Give them money", fx: { run: (st) => {
        st.pending = giveMoneyMenu(st, group, key);
      } } },
      { label: "Ask them for money", fx: { run: (st) => {
        st.pending = askMoneyMenu(st, group, key);
      } } },
      CANCEL
    ] };
    return s;
  }
  function giveMoneyMenu(st, group, key) {
    const p = st[group][key];
    const cur = st.profile.curSym;
    const mk = (amt) => ({ label: `${cur}${amt}`, cond: (x) => x.money >= amt, fx: { money: -amt, run: (x) => {
      const q = x[group][key];
      q.rel = clamp(q.rel + Math.min(12, 2 + Math.round(amt / 60)));
      push(x, amt >= 300 ? `\u{1F4B5} You gave ${q.name} ${cur}${amt}. They protested twice and teared up once. This one goes in the permanent record of who showed up.` : `\u{1F4B5} You slipped ${q.name} ${cur}${amt}. "You didn't have to." They kept it. Both things were right.`);
    } } });
    return { emoji: "\u{1F4B5}", title: `Give ${p.name} money`, text: `You have ${cur}${st.money}.`, options: [mk(20), mk(100), mk(300), mk(800), CANCEL] };
  }
  function askMoneyMenu(st, group, key) {
    const p = st[group][key];
    const cur = st.profile.curSym;
    const mk = (amt) => ({ label: `${cur}${amt}`, fx: { run: (x) => {
      const q = x[group][key];
      const odds = q.rel / 150 + (q.kindness > 55 ? 0.2 : 0) - (amt >= 300 ? 0.25 : 0);
      if (Math.random() < odds) {
        x.money += amt;
        q.rel = clamp(q.rel - 2);
        push(x, `\u{1F4B5} ${q.name} lent you ${cur}${amt} without making it weird. Almost without making it weird.`);
      } else {
        q.rel = clamp(q.rel - rnd(3, 6));
        push(x, `\u{1F4B5} ${q.name} said no to the ${cur}${amt} \u2014 kindly, but no. The next few conversations will be 4% more polite than usual.`);
      }
    } } });
    return { emoji: "\u{1F4B5}", title: `Ask ${p.name} for money`, text: "How much do you need?", options: [mk(20), mk(100), mk(300), CANCEL] };
  }
  function apologizeAction(state, group, key) {
    const s = pClone(state);
    const q = s[group][key];
    if (q.warmth > 35 || Math.random() < 0.4) {
      q.rel = clamp(q.rel + rnd(6, 10));
      delete s.flags["rift_" + key];
      push(s, `\u{1F54A} You apologized to ${q.name} \u2014 the real kind, no "but". They took a breath you could hear, and something reopened.`);
    } else {
      q.rel = clamp(q.rel + 2);
      push(s, `\u{1F54A} You apologized to ${q.name}. "Okay," they said. Not forgiveness yet \u2014 a receipt. It's a start.`);
    }
    return s;
  }
  function spyAction(state, group, key) {
    const s = pClone(state);
    const q = s[group][key];
    q.lastSpy = s.ageDays;
    const r = Math.random();
    if (r < 0.25) {
      q.rel = clamp(q.rel - rnd(10, 16));
      push(s, `\u{1F575} ${q.name} CAUGHT you going through their ${pick(["messages", "mail", "bag", "search history"])}. The conversation that followed used your full name. Trust took real damage.`);
    } else if (r < 0.6) {
      push(s, `\u{1F575} You snooped on ${q.name} and found... grocery lists, a half-finished playlist, and a photo of you two they'd saved. Now the guilt is yours to keep.`);
    } else {
      const hidden = TRAIT_ORDER.filter((t) => !q.known.includes(t));
      if (hidden.length) {
        const t = pick(hidden);
        q.known.push(t);
        push(s, `\u{1F575} Your little surveillance operation on ${q.name} turned something up: ${traitText(t, q[t], q.name).toLowerCase()} You can never say how you know.`);
      } else push(s, `\u{1F575} You spied on ${q.name} and learned nothing you didn't already know. The shame, however, is new.`);
    }
    s.emergent.kindness = clamp((s.emergent.kindness ?? 50) - 2);
    return s;
  }
  function unfriendAction(state, key) {
    const s = pClone(state);
    const q = s.friends[key];
    if (!q) return s;
    push(s, `\u{1F44B} You closed the book on ${q.name}. No fight, no speech \u2014 you just stopped watering it. Some endings are quiet.`);
    delete s.friends[key];
    delete s.outTo[key];
    return s;
  }
  function datingLabel(y) {
    return y >= 2012 ? { name: "the dating app", emoji: "\u{1F4F1}", open: "You open the app. The algorithm has opinions." } : y >= 1995 ? { name: "the dating site", emoji: "\u{1F4BB}", open: "Dial-up hums. The dating site loads, one profile photo at a time." } : { name: "the personals column", emoji: "\u{1F4F0}", open: "You spread the newspaper personals on the table, pen in hand. Everyone here is 'fun-loving'." };
  }
  function datingBio(p, y) {
    const bits = [];
    bits.push(p.warmth > 60 ? pick(["ends every message with a heart", "asks how your day ACTUALLY was", "radiates golden-retriever energy"]) : p.warmth < 35 ? pick(["dry wit, drier replies", "mysterious to a fault", "allergic to small talk"]) : pick(["easygoing", "solid brunch companion energy", "reads people well"]));
    bits.push(p.loyalty > 60 ? pick(["still friends with everyone from school", "shows up. Always.", "the designated emergency contact"]) : p.loyalty < 35 ? pick(["'not looking for anything serious'", "three exes, zero closure", "commitment-curious at best"]) : pick(["takes things at their own pace", "keeps their circle small"]));
    bits.push(p.politics > 60 ? pick(["reads the news AND the corrections", "will march for you", "quotes writers at brunch"]) : p.politics < 35 ? pick(["'let's not talk politics'", "traditional, and firm about it", "thinks things were better before"]) : pick(["picks battles carefully", "more listener than debater"]));
    return bits.join(" \xB7 ");
  }
  function datingMenu(state) {
    const s = pClone(state);
    const y = yearOf(s);
    const dl = datingLabel(y);
    const mk = () => {
      const g = candidateGender(s);
      const name = candidateName(s, g);
      const person = makePerson(name, g === "M" ? "Man" : g === "F" ? "Woman" : "Person", { rel: rnd(30, 45) });
      return { name, g, person };
    };
    const cands = [mk(), mk(), mk()];
    s.pending = { emoji: dl.emoji, title: dl.name[0].toUpperCase() + dl.name.slice(1), text: dl.open, layout: "grid", options: [
      ...cands.map((c) => ({
        card: { emoji: c.g === "M" ? "\u{1F64B}\u200D\u2642\uFE0F" : c.g === "F" ? "\u{1F64B}\u200D\u2640\uFE0F" : "\u{1F64B}", name: c.name, sub: datingBio(c.person, y) },
        fx: { run: (st) => {
          if (activePartners(st).length >= 3) {
            push(st, `${dl.emoji} You matched with ${c.name}, then counted your existing entanglements and quietly unmatched. Even you have limits. Apparently.`);
            return;
          }
          const spark = Math.random();
          if (spark < 0.62) {
            const key = "r" + (st.flags.rSeq = (st.flags.rSeq || 0) + 1);
            st.romance[key] = { ...c.person, g: c.g, status: "dating", openOk: activePartners(st).length > 0, met: dl.name };
            push(st, `${dl.emoji} You and ${c.name} matched on ${dl.name}. First ${y >= 1995 ? "date" : "letter exchange, then a date"}: nervous, funny, promising. You're seeing each other.`);
            st.stats.happiness = clamp(st.stats.happiness + 4);
          } else if (spark < 0.85) {
            push(st, `${dl.emoji} You met ${c.name} for coffee. Perfectly pleasant, zero electricity. You both performed "we should do this again" beautifully and never did.`);
          } else {
            push(st, `${dl.emoji} ${c.name} ${pick(["showed up 40 minutes late with no apology and one excuse involving a parrot", "spent the whole date talking about their ex's new partner", "was a solid decade older than their photo and lied about literally everything else too"])}. The bar remains underground.`);
            st.stats.happiness = clamp(st.stats.happiness - 2);
          }
        } }
      })),
      { label: y >= 1995 ? "Keep swiping (another day, another batch)" : "Circle nothing, try next week's paper", fx: { run: (st) => {
        st.pending = datingMenu(st).pending;
      } } },
      CANCEL
    ] };
    return s;
  }
  var RINGS = [
    { id: "none", emoji: "\u{1F932}", name: "No ring", sub: "just the question, bare and honest", price: 0, bonus: -0.05 },
    { id: "modest", emoji: "\u{1F48D}", name: "A modest ring", sub: "simple, saved-for, sincere", price: 150, bonus: 0.06 },
    { id: "dazzle", emoji: "\u{1F48E}", name: "A dazzling ring", sub: "the jeweler shook your hand", price: 900, bonus: 0.12 }
  ];
  var PROP_PLACES = [
    { id: "home", emoji: "\u{1F3E0}", name: "At home", sub: "where the life actually happens", fit: (p) => p.warmth > 45 },
    { id: "resto", emoji: "\u{1F37D}", name: "A nice restaurant", sub: "witnesses and dessert", fit: () => true },
    { id: "view", emoji: "\u{1F304}", name: "Somewhere with a view", sub: "the spot that means something", fit: (p) => p.loyalty > 45 },
    { id: "public", emoji: "\u{1F3AA}", name: "Big public gesture", sub: "crowd, spectacle, no exit", fit: (p) => p.warmth > 60 && p.loyalty > 55, risky: true }
  ];
  var PROP_TIMES = [
    { id: "sunrise", emoji: "\u{1F305}", name: "Sunrise", sub: "for the brave and the caffeinated" },
    { id: "golden", emoji: "\u{1F307}", name: "Golden hour", sub: "cinematographer-approved" },
    { id: "midnight", emoji: "\u{1F319}", name: "Midnight", sub: "just you two and the quiet" }
  ];
  function proposeMenu(state, pkey) {
    const s = pClone(state);
    const p = s.romance[pkey];
    s.pending = { emoji: "\u{1F48D}", title: `Proposing to ${p.name}`, text: "You've decided. Now the details \u2014 starting with the ring.", layout: "grid", options: [
      ...RINGS.map((r) => ({
        card: { emoji: r.emoji, name: r.name, sub: r.sub, tag: r.price ? s.profile.curSym + r.price : "free" },
        cond: (st) => st.money >= r.price,
        fx: { run: (st) => {
          st.money -= r.price;
          st.pending = proposePlace(st, pkey, r).pending;
        } }
      })),
      { label: "Not yet \u2014 the moment isn't ripe", fx: {} }
    ] };
    return s;
  }
  function proposePlace(state, pkey, ring) {
    const s = pClone(state);
    const p = s.romance[pkey];
    s.pending = { emoji: "\u{1F48D}", title: "Where do you ask?", text: `${p.name} will remember this place forever \u2014 choose like it.`, layout: "grid", options: PROP_PLACES.map((pl) => ({
      card: { emoji: pl.emoji, name: pl.name, sub: pl.sub, tag: pl.risky ? "bold" : void 0 },
      fx: { run: (st) => {
        st.pending = proposeTime(st, pkey, ring, pl).pending;
      } }
    })) };
    return s;
  }
  function proposeTime(state, pkey, ring, place) {
    const s = pClone(state);
    s.pending = { emoji: "\u{1F48D}", title: "When?", text: "Every proposal is a scene. Pick the light.", layout: "grid", options: PROP_TIMES.map((t) => ({
      card: { emoji: t.emoji, name: t.name, sub: t.sub },
      fx: { run: (st) => resolveProposal(st, pkey, ring, place, t) }
    })) };
    return s;
  }
  function resolveProposal(st, pkey, ring, place, time) {
    const p = st.romance[pkey];
    if (!p) return;
    const fitB = place.fit(p) ? 0.08 : place.risky ? -0.12 : 0;
    let odds = 0.35 + p.rel / 160 + (p.loyalty > 55 ? 0.1 : 0) + ring.bonus + fitB;
    if (p.status === "serious") odds += 0.1;
    if (p.status === "dating") odds -= 0.34;
    odds = Math.min(0.94, odds);
    const scene = `${place.name.toLowerCase()}, ${time.name.toLowerCase()}, ${ring.id === "none" ? "no ring \u2014 just your two hands and the question" : ring.name.toLowerCase()}`;
    const legal = marriageLegal(st, p);
    const same = sameSexCouple(st, p);
    if (Math.random() < odds) {
      p.status = "engaged";
      st.stats.happiness = clamp(st.stats.happiness + 10);
      push(st, `\u{1F48D} ${scene[0].toUpperCase() + scene.slice(1)}. You asked. ${p.name} said YES \u2014 ${pick(["before you finished the sentence", "through immediate tears", "so loudly a stranger applauded", "twice, to be sure it counted"])}.${same && !legal ? " Marriage isn't legal here yet \u2014 so you'll promise each other everything anyway, your own way, and dare the law to catch up." : ""}`);
      if (place.risky) push(st, `\u{1F3AA} The crowd's cheer is a memory now \u2014 the gamble paid off, and the story will only grow with retelling.`);
    } else {
      p.rel = clamp(p.rel - rnd(6, 12));
      st.stats.happiness = clamp(st.stats.happiness - 8);
      push(st, `\u{1F48D} ${scene[0].toUpperCase() + scene.slice(1)}. You asked. ${p.name} went quiet \u2014 the wrong quiet. "${pick(["I'm not there yet", "I love you, and I can't say yes today", "Can we... talk about this at home"])}." ${place.risky ? "The crowd dispersed with terrible gentleness. " : ""}The walk home was long. Not over \u2014 but bruised.`);
      if (ring.price) {
        st.money += Math.round(ring.price * 0.7);
        push(st, `\u{1F48D} The jeweler took the ring back at 70%. He'd seen that face before and asked no questions.`);
      }
    }
  }
  function giftShop(state, group, key) {
    const s = pClone(state);
    const p = s[group][key];
    const cur = s.profile.curSym;
    if (p.pet) {
      s.pending = { emoji: "\u{1F381}", title: `Spoil ${p.name}`, text: "The pet store beckons.", layout: "grid", options: [
        { card: { emoji: "\u{1F3BE}", name: "New toy", tag: cur + "8" }, cond: (st) => st.money >= 8, fx: { money: -8, relF: { [key]: 5 }, stats: { happiness: 2 }, feed: `\u{1F3BE} ${p.name} received the toy with joy humans reserve for lottery wins.` } },
        { card: { emoji: "\u{1F9B4}", name: "Fancy treats", tag: cur + "15" }, cond: (st) => st.money >= 15, fx: { money: -15, relF: { [key]: 5 }, feed: `\u{1F9B4} Gourmet treats for ${p.name}, gone in eleven seconds, remembered forever.` } },
        { card: { emoji: "\u{1F6CF}", name: "Luxury bed", tag: cur + "35" }, cond: (st) => st.money >= 35, fx: { money: -35, relF: { [key]: 7 }, feed: `\u{1F6CF} A premium bed for ${p.name}, who inspected it thoroughly and then slept in the box. Money well spent.` } },
        { card: { emoji: "\u{1F380}", name: "Little outfit", tag: cur + "20" }, cond: (st) => st.money >= 20, fx: { money: -20, relF: { [key]: 4 }, stats: { happiness: 3 }, feed: `\u{1F380} ${p.name} wore the outfit for four minutes of photos and one minute of betrayal-eyes. Archived forever.` } },
        { label: "Not today", fx: {} }
      ] };
      return s;
    }
    const HINT = { choc: "sweet & safe", flowers: "classic", book: "for the thoughtful", hand: "warmth wins hearts", tickets: "an experience together", jewel: "high stakes" };
    s.pending = { emoji: "\u{1F381}", title: `A gift for ${p.name}`, text: "What lands depends on who they are. Choose with what you know.", layout: "grid", options: [
      ...GIFTS.map((g) => ({
        card: { emoji: g.label.slice(0, 2).trim(), name: g.label.slice(2).trim(), sub: HINT[g.id], tag: g.price ? cur + g.price : "your time" },
        cond: (st) => st.money >= g.price,
        hi: g.id === "hand" && p.warmth > 55,
        fx: { run: (st) => resolveGift(st, group, key, g) }
      })),
      { label: "Actually \u2014 not today", fx: {} }
    ] };
    return s;
  }
  function eraActs(y) {
    const T = (name, genre, emoji, price, big) => ({ name, genre, emoji, price, big: !!big });
    if (y < 1980) return [T("The Velvet Corridor", "arena rock", "\u{1F3B8}", 30, 1), T("Miss Genevieve & The Heat", "disco", "\u{1FAA9}", 24), T("Cobalt Season", "prog rock", "\u{1F300}", 18), T("The Union Hall Ramblers", "folk", "\u{1FA95}", 10)];
    if (y < 1990) return [T("Neon Arcade", "synth-pop", "\u{1F3B9}", 32, 1), T("Iron Chalice", "metal", "\u{1F918}", 26), T("The Paper Kites Club", "new wave", "\u{1F576}", 18), T("Sister Morning", "soul", "\u{1F3B7}", 14)];
    if (y < 2e3) return [T("Dustbowl Cathedral", "grunge", "\u{1F3B8}", 28, 1), T("MC Vertigo", "hip-hop", "\u{1F3A4}", 26), T("Candy Static", "pop", "\u{1F36D}", 30, 1), T("The Quiet Failures", "indie", "\u{1F4FB}", 12)];
    if (y < 2010) return [T("Exit Wound Kids", "pop-punk", "\u{1F6F9}", 26), T("Aria Blaze", "R&B", "\u{1F4AB}", 34, 1), T("Los Imparables", "latin pop", "\u{1F525}", 28, 1), T("Whale Song Collective", "indie folk", "\u{1F40B}", 14)];
    if (y < 2020) return [T("DJ Meridian", "EDM", "\u{1F39B}", 38, 1), T("The Lumen Sisters", "indie pop", "\u2728", 24), T("Cassius Vale", "rap", "\u{1F3A4}", 36, 1), T("Old Growth", "folk revival", "\u{1F332}", 16)];
    return [T("glitchgarden", "hyperpop", "\u{1F310}", 30), T("Ayo Kingdom", "afrobeats", "\u{1F941}", 34, 1), T("Mothlight", "bedroom indie", "\u{1F98B}", 14), T("The Hologram Ex", "synthwave revival", "\u{1F4FC}", 22)];
  }
  function concertMenu(state, group, key) {
    const s = pClone(state);
    const p = s[group][key];
    const cur = s.profile.curSym;
    const acts = eraActs(yearOf(s));
    s.pending = { emoji: "\u{1F3A4}", title: `A show with ${p.name}`, text: "Who's playing? (Two tickets.)", layout: "grid", options: [
      ...acts.map((a) => ({
        card: { emoji: a.emoji, name: a.name, sub: a.genre + (a.big ? " \xB7 stadium" : " \xB7 small venue"), tag: cur + a.price * 2 },
        cond: (st) => st.money >= a.price * 2,
        fx: { run: (st) => {
          const q = st[group][key];
          st.money -= a.price * 2;
          q.lastTime = st.ageDays;
          const vibe = Math.random() + (q.warmth > 50 ? 0.15 : 0) + (a.big ? 0.05 : 0.1);
          if (vibe > 0.45) {
            q.rel = clamp(q.rel + rnd(5, 8));
            st.stats.happiness = clamp(st.stats.happiness + 4);
            st.emergent.music = clamp((st.emergent.music ?? 0) + 2);
            push(st, `\u{1F3A4} ${a.name} with ${q.name} \u2014 ${a.big ? pick([`a stadium singing one chorus with one voice, and you two inside it`, `lights like weather, bass in your ribs, ${q.name} screaming the words beside you`]) : pick([`a tiny venue, sweat on the walls, the band close enough to make eye contact`, `sixty people and a band playing like it was six thousand \u2014 ${q.name} bought the shirt`])}. Ears rang for two days. Cheap at twice the price.`);
          } else {
            q.rel = clamp(q.rel + 2);
            push(st, `\u{1F3A4} You took ${q.name} to see ${a.name}. ${pick([`The opener played for ninety minutes. NINETY.`, `${q.name} spent the encore checking the bus schedule.`, `Great show, wrong company for ${a.genre} \u2014 you enjoyed it separately, together.`])}`);
          }
        } }
      })),
      CANCEL
    ] };
    return s;
  }
  function partyMenu(state) {
    const s = pClone(state);
    const cur = s.profile.curSym;
    const friendKeys = (st) => Object.keys(st.friends).filter((k) => !st.friends[k].pet);
    const boostAll = (st, amt) => friendKeys(st).forEach((k) => {
      st.friends[k].rel = clamp(st.friends[k].rel + amt);
    });
    const maybeNewFriend = (st, chance) => {
      if (Math.random() < chance) {
        const kk = "f" + (st.flags.fSeq = (st.flags.fSeq || 0) + 1);
        const nm = candidateName(st, "NB");
        st.friends[kk] = makePerson(nm, "Friend from that party", { rel: rnd(35, 50) });
        push(st, `\u{1FAF6} Somewhere between the kitchen and 2 a.m., a friend-of-a-friend named ${nm} became YOUR friend. Parties are how the circle grows.`);
      }
    };
    s.pending = { emoji: "\u{1F389}", title: "Throw a party", text: "Your place, your people, your call.", layout: "grid", options: [
      { card: { emoji: "\u{1F3B2}", name: "Games night", sub: "close circle, snacks, competitive betrayal", tag: cur + 20 }, cond: (st) => st.money >= 20, fx: { run: (st) => {
        st.money -= 20;
        boostAll(st, 3);
        st.stats.happiness = clamp(st.stats.happiness + 3);
        push(st, `\u{1F3B2} Games night. One alliance was formed, two were broken, and someone flipped the board "accidentally". A perfect evening; the group chat is still litigating it.`);
      } } },
      { card: { emoji: "\u{1F3E0}", name: "House party", sub: "the whole circle plus strays", tag: cur + 60 }, cond: (st) => st.money >= 60, fx: { run: (st) => {
        st.money -= 60;
        boostAll(st, 4);
        st.stats.happiness = clamp(st.stats.happiness + 4);
        const r = Math.random();
        if (r < 0.2) push(st, `\u{1F3E0} House party \u2014 great until the neighbor's third knock. You turned it down, they stayed for a drink, and now THEY'RE invited next time. Diplomacy.`);
        else if (r < 0.35) {
          st.money -= 25;
          push(st, `\u{1F3E0} A legendary house party with one casualty: the lamp. Nobody knows how. Everybody knows how. ${cur}25 and a great story.`);
        } else push(st, `\u{1F3E0} The house party hit that rare perfect frequency \u2014 every room a good conversation, the kitchen a dance floor by eleven. Your place is now "the place".`);
        maybeNewFriend(st, 0.45);
      } } },
      { card: { emoji: "\u{1F386}", name: "The big blowout", sub: "all-out, all night, all in", tag: cur + 150 }, cond: (st) => st.money >= 150, fx: { run: (st) => {
        st.money -= 150;
        boostAll(st, 5);
        st.stats.happiness = clamp(st.stats.happiness + 6);
        st.stats.health = clamp(st.stats.health - 2);
        const r = Math.random();
        if (r < 0.15) push(st, `\u{1F386} The blowout achieved local-legend status AND a noise complaint delivered by an officer who stayed for cake. Your name means something on this street now.`);
        else push(st, `\u{1F386} The blowout: a dance floor in the living room, a singalong on the stairs, sunrise from the roof with the survivors. People will claim they were there who weren't.`);
        maybeNewFriend(st, 0.65);
      } } },
      CANCEL
    ] };
    return s;
  }
  function markerLegalYear(country) {
    return clamp2(COUNTRIES[country].ssm - 22, 1972, 2060);
  }
  function clamp2(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
  }
  function hrtMenu(state) {
    const s = pClone(state);
    const y = yearOf(s);
    const era = y < 1990 ? "Information travels hand to hand \u2014 a sympathetic doctor two towns over, a photocopied guide, a friend of a friend who walked this road first. The path exists. It just isn't lit." : y < 2012 ? "There's a clinic, a waiting list, and a gatekeeping process that asks you to prove what you already know. Tedious \u2014 but the door is real and it opens." : "Informed-consent clinics, doctors who've done this a thousand times, and people posting maps of every step. The road is paved now.";
    s.pending = { emoji: "\u{1F331}", title: "Starting HRT", text: `Hormone therapy \u2014 the slow, patient chemistry of coming home. ${era}`, options: [
      { label: `Begin (${s.profile.curSym}60 consult)`, cond: (st) => st.money >= 60, fx: { money: -60, run: (st) => {
        st.flags.hrt = st.ageDays;
        st.stats.happiness = clamp(st.stats.happiness + 8);
        st.emergent.courage = clamp((st.emergent.courage ?? 50) + 6);
        push(st, `\u{1F331} First dose. Nothing visible changes for weeks \u2014 and everything changes immediately. Your body is finally getting the memo you've been sending for years.`);
      } } },
      { label: "Not yet \u2014 your timeline is yours", fx: { feed: "\u{1F331} You left the pamphlet on the desk where you can see it. Not yet isn't never." } },
      CANCEL
    ] };
    return s;
  }
  function blockersMenu(state) {
    const s = pClone(state);
    const supportive = Math.max(s.family.mom.acceptance ?? 50, s.family.dad.acceptance ?? 50);
    const who = (s.family.mom.acceptance ?? 50) >= (s.family.dad.acceptance ?? 50) ? s.family.mom : s.family.dad;
    s.pending = { emoji: "\u23F8", title: "The puberty blockers conversation", text: `Fully reversible, buys time to be sure \u2014 but it needs a parent in the room. ${who.name} is the likeliest ally.`, options: [
      { label: `Ask ${who.name} to help`, fx: { run: (st) => {
        if (supportive > 55) {
          st.flags.blockers = true;
          st.stats.happiness = clamp(st.stats.happiness + 9);
          st.family[who === st.family.mom ? "mom" : "dad"].rel = clamp(st.family[who === st.family.mom ? "mom" : "dad"].rel + 8);
          push(st, `\u23F8 ${who.name} listened, asked real questions, and made the appointment. In the car home: "We figure this out together." The relief was physical \u2014 a held breath, finally released.`);
        } else {
          st.stats.happiness = clamp(st.stats.happiness - 4);
          push(st, `\u23F8 ${who.name} wasn't ready to hear it. "You're too young to know." You are exactly old enough to know \u2014 that's the whole point. The door stays shut for now; you stay you regardless. At 18, every door is yours.`);
        }
      } } },
      { label: "Wait \u2014 not the right moment", fx: {} }
    ] };
    return s;
  }
  function surgeryMenu(state, kind) {
    const s = pClone(state);
    const cur = s.profile.curSym;
    const CFG = {
      top: { emoji: "\u{1F308}", name: "Top surgery", price: 4500, text: "A date, a surgeon, a consultation folder thick with before-and-afters that look like relief.", after: "\u{1F308} Recovery hurt and itched and took its time \u2014 and then one ordinary morning you caught yourself in the mirror mid-yawn and just... kept walking. That's the whole miracle: it stopped being an event." },
      gcs: { emoji: "\u{1F98B}", name: "Gender-affirming surgery", price: 9e3, text: "The big one. Consultations, letters, logistics \u2014 and on the far side, congruence.", after: "\u{1F98B} The recovery was long, the pillow fort was legendary, and your chosen family ran a meal train with military precision. Months later the overwhelming feeling isn't drama at all. It's quiet. It's yours." },
      face: { emoji: "\u2728", name: "Facial surgery", price: 7e3, text: "Small structural changes with enormous downstream peace \u2014 the face in photos finally agreeing with the one inside.", after: "\u2728 The swelling faded over weeks, revealing \u2014 you. Just more so. Strangers gender you correctly without a flicker now, and every unremarkable interaction is a small parade." }
    }[kind];
    const wait = yearOf(s) < 2e3 ? " (After a waitlist measured in seasons \u2014 fewer surgeons walked this specialty then.)" : "";
    s.pending = { emoji: CFG.emoji, title: CFG.name, text: CFG.text + wait, options: [
      { label: `Book it \u2014 ${cur}${CFG.price}`, cond: (st) => st.money >= CFG.price, fx: { money: -CFG.price, run: (st) => {
        st.flags["srg_" + kind] = true;
        if (kind === "top" && st.body && st.body.binder) {
          st.body.binder.use = "none";
          st.body.binder.strain = 0;
        }
        st.stats.health = clamp(st.stats.health - 3);
        st.stats.happiness = clamp(st.stats.happiness + 10);
        st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) + 4);
        push(st, CFG.after);
      } } },
      { label: "Not now", fx: {} },
      CANCEL
    ] };
    return s;
  }
  function legalMenu(state, kind) {
    const s = pClone(state);
    const cur = s.profile.curSym;
    if (kind === "name") {
      s.pending = { emoji: "\u{1F4DC}", title: "Legal name change", text: `Forms, a fee, a stamp \u2014 and every document finally saying ${usedName(s)}.`, options: [
        { label: `File the paperwork \u2014 ${cur}120`, cond: (st) => st.money >= 120, fx: { money: -120, run: (st) => {
          st.flags.legalName = true;
          st.stats.happiness = clamp(st.stats.happiness + 6);
          push(st, `\u{1F4DC} The certificate arrived in a stiff envelope: ${usedName(st)} ${st.profile.last}, official. You showed the cashier your new card for no reason at all. She said "have a great day, ${usedName(st)}" and you did.`);
        } } },
        CANCEL
      ] };
    } else {
      s.pending = { emoji: "\u{1FAAA}", title: "Gender marker change", text: `${s.profile.country} recognizes marker changes as of ${markerLegalYear(s.profile.country)}. One more queue, one more form, one letter that matters.`, options: [
        { label: `Update your documents \u2014 ${cur}60`, cond: (st) => st.money >= 60, fx: { money: -60, run: (st) => {
          st.flags.marker = true;
          st.stats.happiness = clamp(st.stats.happiness + 7);
          push(st, `\u{1FAAA} New ID in hand. One letter changed; the whole document finally telling the truth. At the next border/bank/bar-with-a-bouncer, nothing happened. Gloriously, boringly nothing.`);
        } } },
        CANCEL
      ] };
    }
    return s;
  }
  var TRANSITION_GROUP = { id: "journey", emoji: "\u{1F98B}", name: "Transition", items: [
    { id: "present", minAge: 13, emoji: "\u{1FA9E}", label: "Style & presentation", cost: 1, price: 25, fx: { stats: { looks: 2, happiness: 3 } }, lines: [
      "\u{1FA9E} A wardrobe pass with intent. Every piece that leaves takes a costume with it; every piece that stays is testimony.",
      "\u{1FA9E} A new haircut that made the mirror agree with you. You walked home the long way, catching your reflection in shop windows on purpose.",
      "\u{1FA9E} Small changes \u2014 a jacket, a stance, a name on a coffee cup \u2014 each one a brick in a house you actually live in."
    ] },
    { id: "voice", minAge: 14, emoji: "\u{1F5E3}", label: "Voice training", cost: 2, fx: { emergent: { voiceTraining: 4 }, stats: { happiness: 2 } }, lines: [
      "\u{1F5E3} Resonance drills in the shower, pitch practice in the car. Your voice is an instrument and you're finally the one tuning it.",
      "\u{1F5E3} A phone call today where the stranger on the line got it right, unprompted. You did a small silent fist-pump against the wall."
    ] },
    { id: "hrt", minAge: 18, emoji: "\u{1F331}", label: "Start HRT", cost: 2, special: "hrt", cond: (s) => !s.flags.hrt },
    { id: "blockers", minAge: 12, maxAge: 16, emoji: "\u23F8", label: "Puberty blockers talk", cost: 1, special: "blockers", cond: (s) => yearOf(s) >= 2005 && !s.flags.blockers && !s.flags.hrt },
    { id: "top", minAge: 18, emoji: "\u{1F308}", label: "Top surgery", cost: 3, special: "srgTop", cond: (s) => yearOf(s) >= 1980 && !s.flags.srg_top },
    { id: "gcs", minAge: 18, emoji: "\u{1F98B}", label: "Gender-affirming surgery", cost: 3, special: "srgGcs", cond: (s) => yearOf(s) >= 1980 && !s.flags.srg_gcs && !!s.flags.hrt },
    { id: "face", minAge: 18, emoji: "\u2728", label: "Facial surgery", cost: 3, special: "srgFace", cond: (s) => yearOf(s) >= 1995 && !s.flags.srg_face },
    { id: "lname", minAge: 18, emoji: "\u{1F4DC}", label: "Legal name change", cost: 1, special: "legalName", cond: (s) => !s.flags.legalName && usedName(s) !== s.profile.first },
    { id: "marker", minAge: 18, emoji: "\u{1FAAA}", label: "Gender marker change", cost: 1, special: "legalMarker", cond: (s) => !s.flags.marker && yearOf(s) >= markerLegalYear(s.profile.country) }
  ] };
  ACT_GROUPS.splice(ACT_GROUPS.findIndex((g) => g.id === "self"), 0, TRANSITION_GROUP);
  var TRANS_POOL = [
    { id: "hrtGlow", w: 3, minAge: 18, maxAge: 90, cd: 320, cond: (s) => !!s.flags.hrt, run: (s) => ({ auto: [pick([
      "\u{1F331} Month by month, the mirror keeps quietly updating. Today a stranger's casual glance read you exactly right, and the whole afternoon glowed.",
      "\u{1F331} Old photos are becoming someone you're gentle with \u2014 a person who was doing their best without the map you have now.",
      "\u{1F331} The changes are slow the way seasons are slow: invisible daily, undeniable in retrospect. Spring is coming in on schedule.",
      "\u{1F331} Refill day at the pharmacy. Routine now \u2014 and there's a specific joy in the most important thing in your life being boring paperwork."
    ])], fx: { stats: { looks: 1, happiness: 2 }, emergent: { selfAwareness: 1 } } }) },
    { id: "markerLaw", w: 8, minAge: 16, maxAge: 90, cd: 100, once: true, cond: (s) => s.discovered.gender && isQueerG(s) && !s.flags.marker && yearOf(s) === markerLegalYear(s.profile.country), run: (s) => ({ auto: [
      `\u2696\uFE0F The law changed: ${s.profile.country} now allows legal gender marker changes. Somewhere, clerks are updating forms; somewhere, people are crying in registry-office parking lots. The queue starts forming \u2014 and you're eligible to join it (\u{1F98B} Transition menu).`
    ], fx: { stats: { happiness: 4 } } }) }
  ];
  POOL.push(...TRANS_POOL);
  function canConceive(s, p) {
    const meF = s.profile.sex === "Female", meM = s.profile.sex === "Male";
    const themF = p.g === "F", themM = p.g === "M";
    if (s.flags.srg_gcs || s.flags.hrt) return false;
    return meF && themM || meM && themF;
  }
  function makeLoveMenu(state, pkey) {
    const s = pClone(state);
    const p = s.romance[pkey];
    const fertile = canConceive(s, p) && ageYears(s) >= 16 && ageYears(s) <= 48;
    const kids = Object.keys(s.children || {}).length;
    const opts = [];
    opts.push({ label: "\u{1F49E} Spend the night together", fx: { run: (st) => {
      const q = st.romance[pkey];
      q.rel = clamp(q.rel + rnd(4, 8));
      q.lastLove = st.ageDays;
      st.stats.happiness = clamp(st.stats.happiness + rnd(3, 6));
      st.stats.health = clamp(st.stats.health + 1);
      push(st, pick([
        `\u{1F49E} A slow evening with ${q.name} that made the rest of the week feel survivable.`,
        `\u{1F49E} You and ${q.name} stayed in. The world could wait, and did.`,
        `\u{1F49E} Closeness with ${q.name} \u2014 the ordinary, enormous kind that doesn't make it into stories.`
      ]));
    } } });
    if (fertile) {
      opts.push({ label: "\u{1F6E1} Take precautions", fx: { run: (st) => {
        const q = st.romance[pkey];
        q.rel = clamp(q.rel + rnd(3, 6));
        q.lastLove = st.ageDays;
        st.stats.happiness = clamp(st.stats.happiness + 3);
        if (Math.random() < 0.03) {
          st.flags.pregnant = st.ageDays;
          st.flags.pregWith = pkey;
          push(st, `\u{1F49E} A close night with ${q.name} \u2014 careful, as always. Careful is 97%, and weeks later a test will explain what the other 3% means.`);
        } else push(st, `\u{1F49E} A night with ${q.name}, handled sensibly. Sensible is deeply underrated.`);
      } } });
      opts.push({ label: `\u{1F37C} Try for a baby${kids ? " (another one)" : ""}`, fx: { run: (st) => {
        const q = st.romance[pkey];
        q.rel = clamp(q.rel + rnd(5, 9));
        q.lastLove = st.ageDays;
        const age = ageYears(st);
        const odds = age < 30 ? 0.42 : age < 38 ? 0.28 : age < 44 ? 0.12 : 0.04;
        if (Math.random() < odds) {
          st.flags.pregnant = st.ageDays;
          st.flags.pregWith = pkey;
          push(st, `\u{1F37C} You and ${q.name} decided to try. Some weeks later: two lines, a long silence, then laughing and crying at the same time.`);
          st.stats.happiness = clamp(st.stats.happiness + 8);
        } else push(st, `\u{1F37C} You and ${q.name} are trying. Not yet \u2014 but the trying has its own warmth, and you're closer for having decided together.`);
      } } });
    } else if (ageYears(s) >= 20 && !s.flags.parenthoodTalk) {
      opts.push({ label: "\u{1F468}\u200D\u{1F469}\u200D\u{1F467} Talk about having kids", fx: { run: (st) => {
        const q = st.romance[pkey];
        st.flags.parenthoodTalk = true;
        q.rel = clamp(q.rel + 6);
        st.stats.happiness = clamp(st.stats.happiness + 3);
        push(st, `\u{1F468}\u200D\u{1F469}\u200D\u{1F467} You and ${q.name} talked about children \u2014 the long way round for people like you: adoption, fostering, IVF, a friend who's offered. ${yearOf(st) < 2e3 ? "Half those doors are legally shut to you in this decade, and you both said the quiet part: it will take fighting." : "It'll take paperwork, money and patience. You wrote a list. It's a real plan now."}`);
        if (recEntries(st).some((r) => r.deg !== "misdemeanor")) push(st, `\u{1F4CB} One hard truth surfaced with the paperwork: adoption and fostering boards run background checks, and your record closes most of those doors. What remains is narrower, slower, and needs a lawyer of its own.`);
      } } });
    }
    opts.push(CANCEL);
    s.pending = { emoji: "\u{1F49E}", title: `An evening with ${p.name}`, text: fertile ? "How do you spend it?" : "How do you spend it?", options: opts };
    return s;
  }
  function weddingMenu(state, pkey) {
    const s = pClone(state);
    const p = s.romance[pkey];
    const cur = s.profile.curSym;
    const same = sameSexCouple(s, p);
    const legal = marriageLegal(s, p);
    const momIn = s.family.mom.deceased ? null : s.family.mom.acceptance > 45 || !same || !isOutQueer(s);
    const dadIn = s.family.dad.deceased ? null : s.family.dad.acceptance > 45 || !same || !isOutQueer(s);
    const guests = momIn && dadIn ? "Both your parents were there \u2014 your dad even cried, badly disguised as allergies." : momIn ? `Your mom came. ${s.family.dad.deceased ? "Your dad's chair sat empty, and everyone understood why." : "Your dad's chair sat empty, and you decided the day was too full to stare at it."}` : dadIn ? `Your dad showed up stiff but present. ${s.family.mom.deceased ? "Your mom's chair sat empty, and everyone understood why." : "Your mom's absence was its own guest."}` : "Your parents didn't come. Your real family \u2014 the chosen kind \u2014 filled every seat that mattered.";
    const wed = (st, line, cost) => {
      st.money = Math.max(0, st.money - cost);
      marry(st, pkey);
      push(st, line);
      st.stats.happiness = clamp(st.stats.happiness + 12);
    };
    s.pending = {
      emoji: "\u{1F470}",
      title: legal ? `Marrying ${p.name}` : `Committing to ${p.name}`,
      layout: "grid",
      text: legal ? same ? "A marriage people fought decades for \u2014 and now it's simply yours. How do you do it?" : "Flowers, logistics, and one enormous yes. How do you do it?" : `Marriage isn't legal in ${s.profile.country} yet. You can still stand up in front of everyone and mean every word.`,
      options: [
        {
          card: { emoji: "\u{1F389}", name: "Big celebration", sub: "everyone you've ever met", tag: cur + "3000" },
          cond: (st) => st.money >= 3e3,
          fx: { run: (st) => wed(st, `\u{1F470} A loud, glowing ${legal ? "wedding" : "commitment ceremony"}. ${guests} You danced until your feet filed formal complaints.`, 3e3) }
        },
        {
          card: { emoji: "\u{1F3E1}", name: "Small & intimate", sub: "twelve people, fairy lights", tag: cur + "500" },
          cond: (st) => st.money >= 500,
          fx: { run: (st) => wed(st, `\u{1F470} Twelve people, one backyard, infinite fairy lights. ${guests}`, 500) }
        },
        {
          card: { emoji: "\u{1F4CB}", name: legal ? "Courthouse" : "Just the vows", sub: "paperwork, then pancakes", tag: cur + "40" },
          cond: (st) => st.money >= 40,
          fx: { run: (st) => wed(st, `\u{1F470} ${legal ? "Ten minutes of paperwork, then pancakes. Married is married." : "No paperwork available to you \u2014 so you said the vows anyway, in a friend's living room, and every person there treated it as exactly what it was."} ${guests}`, 40) }
        },
        {
          card: { emoji: "\u2708\uFE0F", name: "Elope", sub: "just the two of you, somewhere else", tag: cur + "900" },
          cond: (st) => st.money >= 900,
          fx: { run: (st) => wed(st, `\u2708\uFE0F You told nobody. A borrowed witness, a coastline, ${p.name} laughing at the wind ruining every photo. The family found out by postcard and forgave you eventually.`, 900) }
        },
        { label: "Not yet", fx: {} }
      ]
    };
    return s;
  }
  var BABY_POOL = [
    { id: "pregNews", i: 1, w: 9, minAge: 16, maxAge: 50, cd: 30, cond: (s) => s.flags.pregnant && s.ageDays - s.flags.pregnant >= 120 && !s.flags.pregTold, run: (s) => {
      const p = s.romance[s.flags.pregWith];
      s.flags.pregTold = true;
      return { event: { emoji: "\u{1F930}", title: "Halfway there", text: `The pregnancy is showing now. ${p ? p.name + " has read three books and bought a terrible amount of tiny socks." : "You're doing this on your own, and you're doing it."}`, options: [
        { label: "Find out what you're having", fx: { run: (st) => {
          st.flags.babySex = pick(["m", "f"]);
          push(st, `\u{1F930} It's a ${st.flags.babySex === "m" ? "boy" : "girl"}. You've started saying the name out loud to see how it sounds in a room.`);
        }, stats: { happiness: 4 } } },
        { label: "Keep it a surprise", fx: { stats: { happiness: 3 }, feed: "\u{1F930} You decided not to find out. The nursery is a committee of yellows and greens." } }
      ] } };
    } },
    { id: "birth", i: 1, w: 20, minAge: 16, maxAge: 52, cd: 20, cond: (s) => s.flags.pregnant && s.ageDays - s.flags.pregnant >= 270, run: (s) => {
      const pkey = s.flags.pregWith;
      const p = s.romance[pkey];
      const kind = s.flags.babySex || pick(["m", "f"]);
      const names = [pick(nameList(s.profile.country, kind)), pick(nameList(s.profile.country, kind)), pick(nameList(s.profile.country, "n"))];
      const uniq = [...new Set(names)];
      return { event: {
        emoji: "\u{1F476}",
        title: "A person arrives",
        text: `After a long night${p ? ` with ${p.name} holding your hand hard enough to bruise` : ""}, someone new is here \u2014 furious, tiny, entirely real. What do you name them?`,
        options: uniq.map((nm) => ({ label: nm, fx: { run: (st) => {
          if (!st.children) st.children = {};
          const ck = "c" + (st.flags.cSeq = (st.flags.cSeq || 0) + 1);
          st.children[ck] = {
            name: nm,
            role: "Your child",
            rel: 90,
            born: st.ageDays,
            kind,
            known: [],
            lastTime: 0,
            lastTalk: 0,
            lastGift: 0,
            status: "",
            warmth: rnd(40, 90),
            kindness: rnd(40, 90),
            loyalty: rnd(40, 90),
            acceptance: rnd(50, 95),
            politics: rnd(30, 80)
          };
          st.flags.pregnant = null;
          st.flags.pregTold = false;
          st.flags.babySex = null;
          if (p) p.rel = clamp(p.rel + 10);
          st.stats.happiness = clamp(st.stats.happiness + 14);
          st.stats.health = clamp(st.stats.health - 4);
          push(st, `\u{1F476} ${nm} was born${p ? ` \u2014 you and ${p.name} are somebody's parents now` : " \u2014 and you are somebody's parent now"}. You did not sleep. You did not care.`);
        } } }))
      } };
    } },
    { id: "kidMilestone", w: 3, minAge: 18, maxAge: 90, cd: 300, cond: (s) => s.children && Object.keys(s.children).length > 0, run: (s) => {
      const ck = pick(Object.keys(s.children));
      const c = s.children[ck];
      const age = Math.floor((s.ageDays - c.born) / 365);
      const line = age < 1 ? `\u{1F476} ${c.name} slept through the night. You woke at 3 a.m. anyway, to check.` : age < 4 ? pick([`\u{1F9F8} ${c.name} has learned the word "no" and deploys it like a lawyer.`, `\u{1F9F8} ${c.name} called you by name today instead of "mama/dada" and it was somehow devastating.`]) : age < 12 ? pick([`\u{1F392} ${c.name} came home with a drawing of your family. You're the tallest, apparently, and orange.`, `\u26BD ${c.name} has a whole social life now, with politics you're not cleared for.`]) : age < 18 ? pick([`\u{1F3A7} ${c.name} has opinions about your music and no filter about them.`, `\u{1F4DA} ${c.name} argued a point at dinner so well you conceded. Terrifying. Wonderful.`]) : pick([`\u{1F4DE} ${c.name} called just to talk. Just to talk!`, `\u{1F30D} ${c.name} is out building a life you only partly understand, and doing it well.`]);
      return { auto: [line], fx: { stats: { happiness: 3 }, run: (st) => {
        st.children[ck].rel = clamp(st.children[ck].rel + 2);
      } } };
    } }
  ];
  POOL.push(...BABY_POOL);
  function childAgeLabel(s, c) {
    const y = Math.floor((s.ageDays - c.born) / 365);
    return y < 1 ? "Baby" : y < 13 ? `Child, ${y}` : y < 20 ? `Teenager, ${y}` : `Grown, ${y}`;
  }
  var inPrison = (s) => !!s.flags.prisonUntil;
  var recordCount = (s) => (s.flags.record || []).length;
  function crimeOdds(s, c) {
    let skill = ((s.stats.smarts ?? 50) - 50) / 600 + ((s.emergent.courage ?? 40) - 40) / 700 + ((s.emergent.prudence ?? 40) - 40) / 900;
    skill = Math.max(-0.15, Math.min(0.22, skill)) * (1 - c.heat / 8);
    let o = c.base + skill;
    o -= recordCount(s) * 0.045;
    if ((s.stats.health ?? 50) < 35) o -= 0.06;
    if (c.needsCar && !s.flags.license) o -= 0.12;
    const ceiling = 0.92 - c.heat * 0.055;
    return Math.max(0.05, Math.min(ceiling, o));
  }
  var CRIMES = [
    {
      id: "pickpocket",
      deg: "misdemeanor",
      emoji: "\u{1F90F}",
      name: "Pickpocket",
      sub: "quick hands, small money",
      minAge: 10,
      base: 0.72,
      pay: [15, 90],
      jail: [30, 150],
      heat: 1,
      targets: [["A distracted tourist", 0.08, 1], ["Someone on a packed train", 0, 1.2], ["A drunk outside a bar", 0.05, 1.5]]
    },
    {
      id: "shoplift",
      deg: "misdemeanor",
      emoji: "\u{1F6CD}",
      name: "Shoplift",
      sub: "the five-finger discount",
      minAge: 10,
      base: 0.7,
      pay: [20, 140],
      jail: [30, 180],
      heat: 1,
      targets: [["Corner shop", 0.1, 0.7], ["Big chain store", 0, 1.3], ["Boutique \u2014 expensive taste", -0.12, 2.2]]
    },
    {
      id: "porch",
      deg: "misdemeanor",
      emoji: "\u{1F4E6}",
      name: "Porch piracy",
      sub: "someone else's delivery",
      minAge: 12,
      base: 0.68,
      pay: [25, 220],
      jail: [60, 240],
      heat: 1,
      minYear: 1998,
      targets: [["A quiet street at noon", 0.06, 1], ["A gated building", -0.14, 1.8], ["Follow the delivery van", -0.05, 1.5]]
    },
    {
      id: "mischief",
      deg: "misdemeanor",
      emoji: "\u{1F3A8}",
      name: "Mischief",
      sub: "vandalism, graffiti, chaos",
      minAge: 10,
      base: 0.75,
      pay: [0, 0],
      jail: [20, 120],
      heat: 1,
      targets: [["Tag a wall", 0.08, 0], ["Smash a window", -0.05, 0], ["Egg the worst neighbor's car", 0, 0]]
    },
    {
      id: "burglary",
      deg: "felony",
      emoji: "\u{1F526}",
      name: "Burglary",
      sub: "empty house, open window",
      minAge: 14,
      base: 0.5,
      pay: [200, 2200],
      jail: [365, 1460],
      heat: 2,
      targets: [["A modest house", 0.1, 0.6], ["A rich house across town", -0.12, 2.4], ["Your old school", 0.02, 0.5]]
    },
    {
      id: "gta",
      deg: "felony",
      emoji: "\u{1F697}",
      name: "Grand theft auto",
      sub: "borrow it permanently",
      minAge: 15,
      base: 0.44,
      pay: [600, 5e3],
      jail: [540, 2200],
      heat: 3,
      needsCar: true,
      targets: [["An old car, engine running", 0.14, 0.5], ["Something modern in a car park", -0.08, 1.6], ["A luxury car outside a hotel", -0.2, 3]]
    },
    {
      id: "hack",
      deg: "felony",
      emoji: "\u{1F4BB}",
      name: "Hacking",
      sub: "quiet money, loud sentences",
      minAge: 14,
      base: 0.42,
      pay: [300, 9e3],
      jail: [730, 2900],
      heat: 3,
      minYear: 1990,
      smart: 1,
      targets: [["Phish a few hundred inboxes", 0.1, 0.6], ["Drain one fat corporate account", -0.14, 2.6], ["Ransom a hospital's files", -0.24, 4]]
    },
    {
      id: "scam",
      deg: "felony",
      emoji: "\u260E\uFE0F",
      name: "Run a scam",
      sub: "confidence is the weapon",
      minAge: 16,
      base: 0.5,
      pay: [150, 3e3],
      jail: [365, 1800],
      heat: 2,
      targets: [["Fake charity drive", 0.05, 1], ["Romance scam online", -0.06, 2], ["Fleece your own acquaintances", -0.02, 1.6, "social"]]
    },
    {
      id: "embezzle",
      deg: "felony",
      emoji: "\u{1F9FE}",
      name: "Embezzle",
      sub: "the company's money, your account",
      minAge: 20,
      base: 0.46,
      pay: [800, 14e3],
      jail: [730, 2900],
      heat: 3,
      needsJob: true,
      targets: [["Skim slowly, small amounts", 0.16, 0.7], ["One large transfer, then quiet", -0.1, 2.2], ["Cook the books wholesale", -0.22, 4]]
    },
    {
      id: "arson",
      deg: "violent",
      emoji: "\u{1F525}",
      name: "Arson",
      sub: "insurance, revenge, or worse",
      minAge: 16,
      base: 0.4,
      pay: [0, 4e3],
      jail: [1095, 4380],
      heat: 4,
      targets: [["An empty warehouse", 0.06, 1], ["Your own business, for the payout", -0.08, 2.5, "needsBiz"], ["Someone's car", -0.02, 0]]
    },
    {
      id: "bank",
      deg: "violent",
      emoji: "\u{1F3E6}",
      name: "Bank robbery",
      sub: "the big one",
      minAge: 18,
      base: 0.24,
      pay: [4e3, 6e4],
      jail: [2190, 7300],
      heat: 5,
      targets: [["Pass a note to the teller", 0.14, 0.5], ["Armed, in and out in ninety seconds", -0.06, 1.6], ["The vault \u2014 you brought a crew", -0.16, 3.5]]
    },
    {
      id: "train",
      deg: "violent",
      emoji: "\u{1F682}",
      name: "Train robbery",
      sub: "gloriously anachronistic",
      minAge: 18,
      base: 0.26,
      pay: [3e3, 4e4],
      jail: [1825, 6570],
      heat: 5,
      targets: [["A freight car, no guards", 0.12, 0.8], ["The mail car", -0.04, 1.8], ["Stop the whole train", -0.2, 3.2]]
    },
    {
      id: "hitman",
      deg: "violent",
      emoji: "\u{1F52A}",
      name: "Hire a hitman",
      sub: "a line you don't uncross",
      minAge: 18,
      base: 0.34,
      pay: [0, 0],
      jail: [5475, 12775],
      heat: 6,
      grave: 1,
      targets: [["Through a shady contact", -0.06, 0], ["Someone who advertises online", -0.22, 0], ["A professional, properly vetted", 0.1, 0, "costly"]]
    },
    {
      id: "murder",
      deg: "violent",
      emoji: "\u{1FA78}",
      name: "Murder",
      sub: "there is no undo",
      minAge: 16,
      base: 0.3,
      pay: [0, 0],
      jail: [7300, 14600],
      heat: 6,
      grave: 1,
      targets: [["In the heat of the moment", -0.14, 0], ["Planned, carefully", 0.12, 0], ["Make it look like an accident", 0.04, 0]]
    }
  ];
  function crimeAvailable(s, c) {
    if (ageYears(s) < c.minAge) return false;
    if (c.minYear && yearOf(s) < c.minYear) return false;
    if (c.needsJob && !s.career.job) return false;
    return true;
  }
  function crimeMenu(state) {
    const s = pClone(state);
    const cur = s.profile.curSym;
    const list = CRIMES.filter((c) => crimeAvailable(s, c));
    s.pending = {
      emoji: "\u{1F576}",
      title: "Crime",
      text: recordCount(s) ? `You have ${recordCount(s)} conviction${recordCount(s) > 1 ? "s" : ""} on record \u2014 the police know your face, and every job gets harder.` : "Nobody's watching. That's usually how it starts.",
      layout: "grid",
      options: [
        ...list.map((c) => {
          const o = crimeOdds(s, c);
          const risk = o > 0.65 ? "low risk" : o > 0.45 ? "risky" : o > 0.3 ? "very risky" : "reckless";
          return {
            card: { emoji: c.emoji, name: c.name, sub: c.sub, tag: risk },
            hi: c.grave,
            fx: { run: (st) => {
              st.pending = crimeTargets(st, c).pending;
            } }
          };
        }),
        CANCEL
      ]
    };
    return s;
  }
  function crimeTargets(state, c) {
    const s = pClone(state);
    const opts = c.targets.map(([label, mod, mult]) => ({ label, fx: { run: (st) => {
      st.pending = resolveCrime(st, c, mod, mult).pending;
    } } }));
    if (c.heat >= 2 && !c.grave) {
      const ck = Object.keys(s.friends).find((k) => !s.friends[k].pet && s.friends[k].rel > 55);
      if (ck) opts.push({ label: `Bring ${s.friends[ck].name} in on it (better odds, split take)`, fx: { run: (st) => {
        st.pending = resolveCrime(st, c, c.targets[0][1] + 0.12, (c.targets[0][2] || 1) * 0.6, ck).pending;
      } } });
    }
    opts.push({ label: "Change your mind", fx: { feed: "\u{1F576} You thought better of it. The thought itself is worth noticing." } });
    s.pending = { emoji: c.emoji, title: c.name, text: "How do you go about it?", options: opts };
    return s;
  }
  function resolveCrime(state, c, mod, mult, accKey) {
    const s = pClone(state);
    const odds = Math.max(0.04, Math.min(0.94, crimeOdds(s, c) + mod));
    const win = Math.random() < odds;
    const payout = c.pay[1] ? Math.round(rnd(c.pay[0], c.pay[1]) * (mult || 1)) : 0;
    const cur = s.profile.curSym;
    if (win) {
      s.money += payout;
      if (accKey && s.friends[accKey]) {
        s.friends[accKey].rel = clamp(s.friends[accKey].rel + 6);
      }
      s.emergent.notoriety = clamp((s.emergent.notoriety ?? 0) + c.heat * 2);
      s.emergent.courage = clamp((s.emergent.courage ?? 40) + 2);
      s.emergent.kindness = clamp((s.emergent.kindness ?? 50) - c.heat);
      if (c.grave) s.stats.happiness = clamp(s.stats.happiness - 12);
      const line = c.grave ? pick([
        `You got away with it. Nobody is looking for you. You will be looking for yourself for a long time.`,
        `It's done and undiscovered. The world carried on exactly as before, which is somehow the worst part.`
      ]) : payout ? pick([
        `Clean. In and out, nobody the wiser, ${cur}${payout} richer.`,
        `Your hands didn't even shake. That should probably worry you more than it does. ${cur}${payout}.`,
        `A perfect job. You walked home the long way, buzzing, ${cur}${payout} heavier.`
      ]) : pick([`Nobody saw. Your work will be discovered in the morning by someone very annoyed.`, `Done, and gone before the first light came on.`]);
      s.pending = { emoji: c.emoji, title: "You got away with it", text: line, options: [
        { label: "Walk away casually", fx: {} },
        ...payout ? [{ label: "Celebrate \u2014 you earned it (allegedly)", fx: { stats: { happiness: 4 }, money: -Math.min(40, payout), feed: "\u{1F942} You bought a round for people who'll never know what they were toasting." } }] : []
      ] };
    } else {
      const caught = Math.random() < 0.72;
      if (!caught) {
        s.stats.health = clamp(s.stats.health - rnd(2, 6));
        s.stats.happiness = clamp(s.stats.happiness - 4);
        s.pending = { emoji: "\u{1F4A8}", title: "Too close", text: pick([
          `It went wrong fast. You ran \u2014 over a fence, through someone's garden, lungs burning \u2014 and lost them in the dark. No money, one badly turned ankle, and a heartbeat you can still feel in your teeth.`,
          `An alarm you didn't plan for. You were three streets away before you stopped sprinting. Nothing gained except a very clear memory of your own bad judgment.`
        ]), options: [{ label: "Never again (probably)", fx: { emergent: { prudence: 4 } } }, { label: "Next time you'll be smarter", fx: { emergent: { courage: 2 } } }] };
      } else {
        if (accKey && s.friends[accKey] && Math.random() < 0.5) {
          const fr = s.friends[accKey];
          fr.rel = clamp(fr.rel - 40);
          s.flags.flipMult = 1.15;
          push(s, `\u{1F40D} ${fr.name} flipped. Sat across a table from a detective and traded your name for a lighter sentence. You found out from the charge sheet.`);
        } else if (accKey && s.friends[accKey]) {
          s.friends[accKey].rel = clamp(s.friends[accKey].rel + 8);
          push(s, `\u{1F91D} ${s.friends[accKey].name} said nothing \u2014 not one word, through hours of questioning. Whatever else happens, you know what they're made of now.`);
        }
        s.pending = arrestEvent(s, c);
      }
    }
    return s;
  }
  function arrestEvent(s, c) {
    const cur = s.profile.curSym;
    const sentence = (st, mult, note) => {
      const flip = st.flags.flipMult || 1;
      st.flags.flipMult = null;
      const days = Math.round(rnd(c.jail[0], c.jail[1]) * mult * flip);
      st.flags.prisonUntil = st.ageDays + days;
      st.flags.prisonReason = c.name;
      st.flags.record = [...st.flags.record || [], { id: c.id, deg: c.deg || "felony", day: st.ageDays }];
      if (st.career.job) {
        push(st, `\u{1F4BC} You lost your job as ${st.career.job.title}. They didn't wait for the verdict.`);
        st.career.job = null;
      }
      st.stats.happiness = clamp(st.stats.happiness - 15);
      push(st, `\u26D3 Sentenced for ${c.name.toLowerCase()}: ${(days / 365).toFixed(1)} years. ${note}`);
    };
    const acquit = (st, note) => {
      st.stats.happiness = clamp(st.stats.happiness - 5);
      push(st, `\u2696\uFE0F ${note}`);
    };
    if (s.flags.parole) {
      return { emoji: "\u{1F694}", title: "Parole revoked", text: `Arrested for ${c.name.toLowerCase()} \u2014 while on parole. There is no hearing worth having: the violation alone sends you back, and the new charge rides along.`, options: [
        { label: "Hold out your wrists", fx: { run: (st) => {
          st.flags.parole = null;
          sentence(st, 1.2, "Parole revoked \u2014 the system doesn't forgive twice.");
        } } }
      ] };
    }
    const bail = 300 + c.heat * 350;
    return { emoji: "\u{1F694}", title: "Caught", text: `Hands against the wall, the click of cuffs, a ride you don't get to choose. You're being charged with ${c.name.toLowerCase()}. ${c.grave ? "This is the kind of charge that eats the rest of a life." : "What now?"}`, options: [
      { label: `Post bail (${cur}${bail}) and fight it from outside`, cond: (st) => st.money >= bail && !c.grave, fx: { money: -bail, run: (st) => {
        if (Math.random() < 0.25) {
          push(st, `\u2696\uFE0F Weeks later, the charges quietly collapsed \u2014 a witness moved away, the paperwork frayed. The bail money is gone; the record stayed clean. You got lucky and you spent it well: free.`);
          st.stats.happiness = clamp(st.stats.happiness - 2);
        } else sentence(st, 0.7, "Fighting from outside bought a better plea, at least.");
      } } },
      { label: "Plead guilty \u2014 take the deal", fx: { run: (st) => sentence(st, 0.6, "Cooperation shaved it down.") } },
      { label: `Hire a real lawyer (${cur}2500)`, cond: (st) => st.money >= 2500, fx: { money: -2500, run: (st) => {
        if (Math.random() < (c.grave ? 0.3 : 0.55)) acquit(st, `Your lawyer was worth every cent \u2014 the case fell apart on a technicality and you walked out into daylight, ${cur}2500 poorer and unconvicted.`);
        else sentence(st, 0.75, "Even a good lawyer can only bend it so far.");
      } } },
      { label: "Take it to trial yourself", fx: { run: (st) => {
        if (Math.random() < 0.25) acquit(st, "Against all sense, the jury believed you. You have never been so lucky and you know it.");
        else sentence(st, 1.15, "The jury took forty minutes. The judge took less.");
      } } }
    ] };
  }
  function prisonMenu(state) {
    const s = pClone(state);
    const left = Math.max(0, s.flags.prisonUntil - s.ageDays);
    s.pending = { emoji: "\u26D3", title: "Doing time", text: `${(left / 365).toFixed(1)} years left for ${s.flags.prisonReason ? s.flags.prisonReason.toLowerCase() : "your conviction"}. How do you serve it?`, options: [
      { label: "Keep your head down", fx: { run: (st) => {
        st.stats.happiness = clamp(st.stats.happiness - 1);
        push(st, "\u26D3 Another quiet week. Library, yard, count, lights out. Time is the only currency and you're rich in it.");
      } } },
      { label: "Take classes inside", fx: { run: (st) => {
        st.stats.smarts = clamp(st.stats.smarts + 3);
        st.emergent.discipline = clamp((st.emergent.discipline ?? 50) + 3);
        push(st, "\u{1F4DA} You enrolled in the prison education program. Turns out you're good at this. Nobody's more surprised than you.");
      } } },
      { label: "Work out relentlessly", fx: { run: (st) => {
        st.stats.health = clamp(st.stats.health + 3);
        st.stats.looks = clamp(st.stats.looks + 1);
        push(st, "\u{1F3CB}\uFE0F The yard weights, every day, without fail. Your body becomes the one thing in here you control.");
      } } },
      { label: "Get in with the right people", fx: { run: (st) => {
        if (Math.random() < 0.6) {
          st.emergent.notoriety = clamp((st.emergent.notoriety ?? 0) + 6);
          push(st, "\u{1F576} You found protection, and a debt you'll be paying long after release.");
        } else {
          st.stats.health = clamp(st.stats.health - 8);
          st.flags.prisonTrouble = (st.flags.prisonTrouble || 0) + 1;
          push(st, "\u{1FA78} You picked the wrong table. The infirmary has a view of the yard, at least.");
        }
      } } },
      { label: "Attempt escape", fx: { run: (st) => {
        const odds = 0.12 + (st.emergent.courage ?? 40) / 500 + (st.stats.smarts ?? 50) / 700;
        if (Math.random() < odds) {
          st.flags.prisonUntil = null;
          st.flags.fugitive = true;
          st.stats.happiness = clamp(st.stats.happiness + 10);
          push(st, "\u{1F3C3} You went over the fence at shift change and did not stop running for two days. You're out \u2014 and you'll never be entirely un-hunted again.");
        } else {
          st.flags.prisonUntil += 730;
          st.stats.health = clamp(st.stats.health - 10);
          st.flags.prisonTrouble = (st.flags.prisonTrouble || 0) + 1;
          push(st, "\u{1F6A8} You made it forty metres. They added two years and took the yard privileges. Everyone here has now heard about it.");
        }
      } } }
    ] };
    return s;
  }
  var PRISON_POOL = [
    { id: "prisonRelease", w: 30, prison: 1, minAge: 10, maxAge: 105, cd: 5, cond: (s) => s.flags.prisonUntil && s.ageDays >= s.flags.prisonUntil, run: (s) => {
      s.flags.prisonUntil = null;
      const worst = recEntries(s).some((r) => r.deg !== "misdemeanor");
      if (worst) s.flags.parole = s.ageDays + rnd(365, 730);
      const yrs = recEntries(s).length;
      return { auto: [`\u{1F54A} Released${worst ? " \u2014 on parole" : ""}. The air outside smells like everything at once. You have ${s.profile.curSym}${s.money} to your name, a record with ${yrs} conviction${yrs > 1 ? "s" : ""} on it${worst ? ", a parole officer with your schedule," : ""} and a world that moved on without asking.`], fx: { stats: { happiness: 8 } } };
    } },
    { id: "prisonDay", w: 8, prison: 1, i: 1, minAge: 10, maxAge: 105, cd: 90, cond: (s) => true, run: (s) => ({ event: { emoji: "\u26D3", title: "Inside", text: pick([
      "A new arrival is getting shaken down for their commissary. Everyone's watching what everyone does.",
      "Someone left a shiv under your mattress. Yours now, whether you want it or not.",
      "The guard who's decent to you is being transferred. The replacement has a reputation."
    ]), options: [
      { label: "Step in / do the right thing", fx: { emergent: { kindness: 4, courage: 3 }, stats: { health: -3 }, feed: "\u26D3 You stepped in. It cost you skin, and bought you something harder to name." } },
      { label: "Look away \u2014 survive", fx: { emergent: { prudence: 3 }, stats: { happiness: -3 }, feed: "\u26D3 You looked at your tray until it was over. That's how most people get through this place, and it still sits badly." } }
    ] } }) },
    { id: "prisonVisit", w: 6, prison: 1, minAge: 10, maxAge: 105, cd: 200, cond: (s) => true, run: (s) => {
      const who = Math.random() < 0.5 ? s.family.mom : s.family.dad;
      const warm = who.rel > 55;
      return {
        auto: [warm ? `\u{1F44B} ${who.name} visited. Forty minutes through glass, mostly small talk, and at the end they pressed their hand to the divider. You did too.` : `\u{1F44B} ${who.name} visited. It was stiff and short and neither of you knew what to say. They came anyway. That's the sentence you keep rereading.`],
        fx: { rel: { [who === s.family.mom ? "mom" : "dad"]: warm ? 3 : 1 }, stats: { happiness: warm ? 4 : 1 } }
      };
    } }
  ];
  POOL.push(...PRISON_POOL);
  var DANGER_POOL = [
    { id: "hostileStreet", i: 1, w: 4, minAge: 13, maxAge: 90, cd: 500, cond: (s) => isOutQueer(s) && criminalized(s) && (s.outTo.public || Object.keys(s.outTo).length > 2), run: (s) => ({ event: { emoji: "\u26A0\uFE0F", title: "Word travels", text: `People are talking. In ${s.profile.country}, ${yearOf(s)}, that talk has weight \u2014 the kind that costs jobs, homes, and sometimes more.`, options: [
      { label: "Go quiet for a while \u2014 survive it", fx: { stats: { happiness: -6 }, emergent: { prudence: 5 }, feed: "\u{1F910} You shrank yourself back down to a size the neighbourhood could tolerate. It worked. It cost something you can't name and can't get back yet." } },
      { label: "Refuse to shrink", fx: { run: (st) => {
        st.emergent.courage = clamp((st.emergent.courage ?? 40) + 8);
        if (Math.random() < 0.5) {
          st.stats.health = clamp(st.stats.health - 12);
          st.stats.happiness = clamp(st.stats.happiness - 8);
          push(st, "\u{1FA78} You refused to hide, and it found you \u2014 on a street corner, three of them, and nobody stopping it. You healed. Slowly. You did not apologise to anyone.");
        } else {
          st.stats.happiness = clamp(st.stats.happiness + 4);
          push(st, "\u{1F6E1} You refused to hide, and this time nothing happened except your own spine straightening. Some weeks that's the whole victory.");
        }
      } } },
      { label: "Leave for a bigger city", cond: (st) => st.money >= 200, fx: { money: -200, stats: { happiness: 6 }, feed: "\u{1F68C} You packed a bag for the biggest city you could afford. Anonymity is its own kind of safety, and there are people there \u2014 you've heard there are people there." } }
    ] } }) },
    { id: "moralityLaw", i: 1, w: 3, minAge: 16, maxAge: 90, cd: 900, cond: (s) => isOutQueer(s) && criminalized(s) && !inPrison(s) && Object.keys(s.outTo).length > 1, run: (s) => ({ event: { emoji: "\u{1F694}", title: "A knock at the door", text: `Someone reported you. In ${yearOf(s)}, ${s.profile.country} has laws for people like you, and an officer is holding a clipboard with your name on it.`, options: [
      { label: "Deny everything", fx: { run: (st) => {
        if (Math.random() < 0.6) {
          st.stats.happiness = clamp(st.stats.happiness - 6);
          push(st, "\u{1F636} You denied it, flatly, repeatedly, until they got bored. Denial worked. It always leaves a residue.");
        } else {
          st.flags.prisonUntil = st.ageDays + rnd(180, 900);
          st.flags.prisonReason = "'indecency'";
          st.flags.record = [...st.flags.record || [], { id: "morality", deg: "misdemeanor", day: st.ageDays }];
          push(st, "\u26D3 They didn't believe you. You were sentenced under a law written by people who never met you.");
        }
      } } },
      { label: `Pay what they're asking (${s.profile.curSym}400)`, cond: (st) => st.money >= 400, fx: { money: -400, feed: "\u{1F4B8} The bribe was called an 'administrative fee'. It bought silence for now \u2014 and told everyone you can be squeezed." } },
      { label: "Say nothing at all", fx: { run: (st) => {
        st.flags.prisonUntil = st.ageDays + rnd(120, 600);
        st.flags.prisonReason = "'indecency'";
        st.flags.record = [...st.flags.record || [], { id: "morality", deg: "misdemeanor", day: st.ageDays }];
        st.emergent.courage = clamp((st.emergent.courage ?? 40) + 10);
        push(st, "\u26D3 You gave them nothing \u2014 not a name, not a denial. They took what they came for anyway. You go in with your dignity and a sentence.");
      } } }
    ] } }) }
  ];
  POOL.push(...DANGER_POOL);
  var CRIME_GROUP = { id: "crime", emoji: "\u{1F576}", name: "Crime", cond: (s) => !inPrison(s), items: [
    { id: "commit", minAge: 10, emoji: "\u{1F576}", label: "Commit a crime", cost: 2, special: "crime", danger: { title: "Commit a crime?", body: "Crimes can pay \u2014 and can cost you years, your job, and people's trust. Getting caught is permanent on your record.", yes: "Choose a crime" } },
    { id: "expunge", minAge: 18, emoji: "\u{1F4C2}", label: "Petition to seal your record", cost: 2, special: "expunge", cond: (s) => recEntries(s).length > 0 && s.ageDays - lastConvDay(s) > 2900 }
  ] };
  var PRISON_GROUP = { id: "prison", emoji: "\u26D3", name: "Prison", cond: (s) => inPrison(s), items: [
    { id: "serve", minAge: 10, emoji: "\u26D3", label: "Serve your time", cost: 7, special: "prison" }
  ] };
  ACT_GROUPS.push(CRIME_GROUP, PRISON_GROUP);
  function askForHomeMenu(state) {
    const s = pClone(state);
    const cands = Object.entries(s.friends).filter(([, p]) => !p.pet && p.rel > 45);
    if (!cands.length) {
      s.pending = { emoji: "\u{1F6CF}", title: "Nowhere to go", text: "You go through everyone you could call. The list is short, and none of them can help right now.", options: [{ label: "Keep going anyway", fx: { stats: { happiness: -3 } } }] };
      return s;
    }
    s.pending = { emoji: "\u{1F6CF}", title: "Ask someone for a place", text: "It takes more courage than most things. Who do you call?", options: [
      ...cands.map(([k, p]) => ({ label: `${p.name} (${p.role})`, fx: { run: (st) => {
        const q = st.friends[k];
        const odds = q.rel / 130 + (q.kindness > 55 ? 0.25 : 0) + (q.loyalty > 60 ? 0.15 : 0);
        if (Math.random() < odds) {
          st.flags.homeless = null;
          st.flags.couchAt = k;
          st.stats.happiness = clamp(st.stats.happiness + 14);
          st.stats.health = clamp(st.stats.health + 5);
          q.rel = clamp(q.rel + 12);
          push(st, `\u{1F6CF} ${q.name} said "obviously" before you finished asking, and made up the couch that night. ${q.name === void 0 ? "" : ""}You slept eleven hours. Chosen family isn't a metaphor \u2014 sometimes it's a spare key and a spare blanket.`);
        } else {
          q.rel = clamp(q.rel - 4);
          st.stats.happiness = clamp(st.stats.happiness - 6);
          push(st, `\u{1F6CF} ${q.name} said they wished they could \u2014 the flat's too small, their parents, the money. Maybe all true. You said "no worries" in a bright voice and hung up before it cracked.`);
        }
      } } })),
      CANCEL
    ] };
    return s;
  }
  var STREET_GROUP = { id: "street", emoji: "\u{1F6CF}", name: "Getting by", cond: (s) => !!s.flags.homeless, items: [
    { id: "askhome", minAge: 10, emoji: "\u{1F6CF}", label: "Ask a friend for a place", cost: 1, special: "askhome" },
    { id: "shelter", minAge: 10, emoji: "\u{1F3DA}", label: "Find a shelter bed", cost: 1, special: "shelter" },
    { id: "rough", minAge: 10, emoji: "\u{1F327}", label: "Sleep rough tonight", cost: 3, fx: { stats: { health: -4, happiness: -3 } }, lines: [
      "\u{1F327} A doorway, a stairwell, the back of a bus station. You learn which places are warm and which are watched.",
      "\u{1F327} You slept in ninety-minute pieces, one eye open. Morning came grey and you were still here, which counts."
    ] },
    { id: "daywork", minAge: 14, emoji: "\u{1F9F0}", label: "Pick up day work", cost: 3, fxDyn: () => ({ money: rnd(20, 70), stats: { health: -2 } }), lines: [
      "\u{1F9F0} Cash at the end of the day, no questions, aching everything. It's money.",
      "\u{1F9F0} Unloading vans since six. Your back is furious and your pocket isn't empty."
    ] }
  ] };
  function shelterAction(state) {
    const s = pClone(state);
    const hostile = criminalized(s);
    if (hostile && isOutQueer(s) && Math.random() < 0.55) {
      s.stats.happiness = clamp(s.stats.happiness - 6);
      push(s, `\u{1F3DA} The shelter had a bed until the woman at the desk worked out why you'd been thrown out. Then it didn't. You walked back into the cold understanding something permanent about this country and this year.`);
    } else if (Math.random() < 0.6) {
      s.stats.health = clamp(s.stats.health + 4);
      s.stats.happiness = clamp(s.stats.happiness + 3);
      push(s, `\u{1F3DA} A bed, a shower, a locker, someone who called you by your name. Small mercies are enormous when you're this tired.`);
    } else {
      push(s, `\u{1F3DA} Full tonight. The volunteer was sorry, gave you a sandwich and a list of three other places, two of which have closed.`);
      s.stats.happiness = clamp(s.stats.happiness - 2);
    }
    return advance(s, 1);
  }
  var STREET_POOL = [
    { id: "streetGrind", w: 8, minAge: 12, maxAge: 90, cd: 45, cond: (s) => !!s.flags.homeless, run: (s) => ({ auto: [pick([
      "\u{1F327} Another day of carrying everything you own. The city is very good at looking through you.",
      "\u{1F96A} Someone bought you a hot meal without making a speech about it. You'll remember their face for years.",
      "\u{1F6BF} A leisure centre let you shower for the price of a swim. You have never been so grateful for chlorine."
    ])], fx: { stats: { health: -2, happiness: -2 } } }) },
    { id: "streetOut", i: 1, w: 5, minAge: 12, maxAge: 90, cd: 200, cond: (s) => !!s.flags.homeless && s.ageDays - s.flags.homeless > 200, run: (s) => ({ event: { emoji: "\u{1FAB6}", title: "A way back in", text: "Months of this. Something has to give, and today there's an opening \u2014 small, but real.", options: [
      { label: "A room in a shared flat, if you can cover a month", cond: (st) => st.money >= 300, fx: { money: -300, run: (st) => {
        st.flags.homeless = null;
        st.flags.movedOut = true;
        st.stats.happiness = clamp(st.stats.happiness + 16);
        st.stats.health = clamp(st.stats.health + 8);
        push(st, "\u{1F511} A key of your own, four walls, a door that locks from the inside. You sat on the bare floor and cried, then unpacked a bag that took two minutes.");
      } } },
      { label: "A hostel bed and a job lead", fx: { run: (st) => {
        st.flags.homeless = null;
        st.flags.movedOut = true;
        st.money += 40;
        st.stats.happiness = clamp(st.stats.happiness + 9);
        push(st, "\u{1F6CF} A hostel bed for a fortnight and a name to ask for at a warehouse. It isn't stability. It's the first step-shaped thing you've seen in months.");
      } } },
      { label: "Swallow it and go home", cond: (st) => st.family.mom.rel > 20 || st.family.dad.rel > 20, fx: { run: (st) => {
        st.flags.homeless = null;
        st.stats.happiness = clamp(st.stats.happiness - 4);
        st.stats.health = clamp(st.stats.health + 6);
        push(st, "\u{1F3E0} You went back. Nothing was said about why you left, which is its own kind of sentence. You have a bed and a curfew and a silence at dinner. It's warm, at least.");
      } } }
    ] } }) }
  ];
  POOL.push(...STREET_POOL);
  ACT_GROUPS.push(STREET_GROUP);
  function askOutMenu(state, key) {
    const s = pClone(state);
    const p = s.friends[key];
    s.pending = { emoji: "\u{1F497}", title: `Ask ${p.name} out`, text: "The question that can't be unasked. How do you do it?", options: [
      { label: "Straight out \u2014 say what you feel", fx: { run: (st) => resolveAskOut(st, key, 0.06, "direct") } },
      { label: "Suggest something that could be a date", fx: { run: (st) => resolveAskOut(st, key, -0.02, "soft") } },
      { label: "Write it down and hand it over", fx: { run: (st) => resolveAskOut(st, key, 0.02, "note") } },
      CANCEL
    ] };
    return s;
  }
  function resolveAskOut(st, key, mod, how) {
    const p = st.friends[key];
    const theirO = p.likesYou !== void 0 ? p.likesYou : p.likesYou = Math.random() < 0.45;
    const era = localAcceptance(st);
    const same = p.g === "F" && st.profile.sex === "Female" || p.g === "M" && st.profile.sex === "Male";
    let odds = (p.rel - 40) / 90 + (theirO ? 0.35 : -0.3) + mod;
    if (same) odds -= (100 - era) / 260;
    if (Math.random() < odds) {
      const rk = "r" + (st.flags.rSeq = (st.flags.rSeq || 0) + 1);
      st.romance[rk] = { ...p, status: "dating", role: p.g === "M" ? "Man" : p.g === "F" ? "Woman" : "Partner", rel: clamp(p.rel + 5), openOk: activePartners(st).length > 0, met: "years of friendship", lastLove: 0 };
      delete st.friends[key];
      st.stats.happiness = clamp(st.stats.happiness + 10);
      push(st, `\u{1F497} You asked ${p.name} out${how === "note" ? ", on paper, because your voice wouldn't have made it" : ""} \u2014 and they said yes, fast, like they'd been waiting for you to catch up. Everything is the same and completely different.`);
    } else {
      p.rel = clamp(p.rel - rnd(4, 12));
      st.stats.happiness = clamp(st.stats.happiness - 7);
      push(st, `\u{1F497} You asked ${p.name} out. ${same && era < 40 ? `They went very still, then very careful. "I'm not\u2014 we shouldn't talk about this." The friendship survived. Barely, and quieter.` : `"I love you, but not like that." They meant it kindly, which somehow made the walk home longer.`}`);
    }
  }
  function outLabel(s) {
    const bits = [];
    if (s.discovered.orientation && isQueerO(s)) bits.push(s.hidden.orientation.toLowerCase());
    if (s.discovered.gender && isQueerG(s)) bits.push(s.hidden.gender.toLowerCase());
    return bits.join(" and ") || "yourself";
  }
  function comeOutStart(state, group, key) {
    const s = pClone(state);
    const p = s[group][key];
    const isPartner = group === "romance";
    const begin = (st, bonus, style) => {
      st.outTo[key] = true;
      const q = st[group][key];
      if (!q.known.includes("acceptance")) q.known.push("acceptance");
      st.pending = comeOutReact(st, group, key, bonus, style).pending;
    };
    const opts = [
      { label: "Say it plainly, no preamble", fx: { run: (st) => begin(st, 0, "plain") } },
      { label: "Ease in \u2014 bring it up sideways first", fx: { run: (st) => begin(st, 6, "sideways") } },
      { label: "Write it down and let them read it", fx: { run: (st) => begin(st, 3, "letter") } }
    ];
    if (isPartner) opts.push({ label: "Tell them somewhere safe, just the two of you", fx: { run: (st) => begin(st, 8, "private") } });
    opts.push({ label: "Not today", fx: { feed: `\u{1F3F3}\uFE0F\u200D\u{1F308} You got as far as their name and then talked about the weather. Not today. Today you were allowed to not.` } });
    s.pending = {
      emoji: "\u{1F3F3}\uFE0F\u200D\u{1F308}",
      title: `Telling ${p.name}`,
      text: isPartner ? `${p.name} deserves to know who they're actually with. Your hands are doing that thing. How do you begin?` : `You've decided ${p.name} should know. There's no right way and you've rehearsed six of them. How do you begin?`,
      options: opts
    };
    return s;
  }
  function comeOutReact(state, group, key, bonus, style) {
    const s = pClone(state);
    const p = s[group][key];
    const era = localAcceptance(s);
    const eff = p.acceptance * (0.38 + era / 165);
    const score = eff * 0.5 + era * 0.35 + p.rel * 0.15 + bonus;
    const what = outLabel(s);
    const isPartner = group === "romance";
    s.outTo[key] = true;
    if (!p.known.includes("acceptance")) p.known.push("acceptance");
    const opener = style === "letter" ? `You wrote it out, sealed it, and watched ${p.name} read it with your heart going like a bird in a box.` : style === "sideways" ? `You circled it \u2014 a story about someone else, a careful question \u2014 until the circling became the thing itself.` : style === "private" ? `You waited until it was just the two of you and the door was shut and there was nowhere else the words could go.` : style === "confronted" ? `Cornered at the kitchen table, you stopped running from the question and answered it.` : style === "outed" ? `The choice of when was taken from you \u2014 so you took back the choice of how, chin up, voice steadier than you felt.` : style === "ripple" ? `They already knew, secondhand and garbled \u2014 so you sat them down and told it properly, in your own words, the way it deserved.` : `You said it straight out, before your nerve could file an objection.`;
    if (score > 65) {
      s.pending = {
        emoji: "\u{1F3F3}\uFE0F\u200D\u{1F308}",
        title: `You told ${p.name}`,
        text: `${opener} "${isPartner ? `You're still you. I'm still here.` : `Okay. Thank you for telling me.`}" ${p.warmth > 60 ? "They reached for you before you'd finished the sentence." : "No fuss, no speech. Just steady."} What do you do?`,
        options: [
          { label: "Let yourself cry", fx: { run: (st) => {
            const q = st[group][key];
            q.rel = clamp(q.rel + 14);
            st.stats.happiness = clamp(st.stats.happiness + 12);
            push(st, `\u{1F3F3}\uFE0F\u200D\u{1F308} You told ${q.name} you're ${what} \u2014 and then you cried, hard, for a while, and they just held on. Years of held breath, released in a kitchen.`);
          } } },
          { label: "Make a joke to let the pressure out", fx: { run: (st) => {
            const q = st[group][key];
            q.rel = clamp(q.rel + 10);
            st.stats.happiness = clamp(st.stats.happiness + 9);
            push(st, `\u{1F3F3}\uFE0F\u200D\u{1F308} You told ${q.name} you're ${what}, then cracked a terrible joke, and their laugh had relief in it too. You'll both remember it as the day it got easier.`);
          } } },
          { label: "Ask what they're actually thinking", fx: { run: (st) => {
            const q = st[group][key];
            q.rel = clamp(q.rel + 12);
            st.stats.happiness = clamp(st.stats.happiness + 8);
            st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) + 4);
            push(st, `\u{1F3F3}\uFE0F\u200D\u{1F308} You told ${q.name} you're ${what}, then asked them to say the real thing, not the polite thing. ${q.name} admitted they were worried \u2014 not about you, ${isPartner ? "about whether they'd be enough for you now" : "about the world getting to you"}. You talked until late. It held.`);
          } } }
        ]
      };
      return s;
    }
    if (score > 40) {
      s.pending = {
        emoji: "\u{1F3F3}\uFE0F\u200D\u{1F308}",
        title: `${p.name} goes quiet`,
        text: `${opener} A long silence. "${isPartner ? "I need to think. That's not a no. I just... need to think." : "I need some time with this."}" It isn't a door slamming. It isn't open arms either.`,
        options: [
          { label: "Give them room", fx: { run: (st) => {
            const q = st[group][key];
            q.rel = clamp(q.rel - 2);
            st.flags["thaw_" + key] = st.ageDays;
            st.stats.happiness = clamp(st.stats.happiness - 3);
            push(st, `\u{1F3F3}\uFE0F\u200D\u{1F308} You told ${q.name} you're ${what}. You gave them room instead of arguing. It's a slow thaw \u2014 but it is a thaw, and slow is not the same as never.`);
          } } },
          { label: "Press for an answer now", fx: { run: (st) => {
            const q = st[group][key];
            if (Math.random() < 0.4) {
              q.rel = clamp(q.rel + 8);
              st.stats.happiness = clamp(st.stats.happiness + 4);
              push(st, `\u{1F3F3}\uFE0F\u200D\u{1F308} You pushed, gently, and it broke something open. ${q.name} said the frightened thing out loud, heard how small it sounded, and chose you. It didn't have to go that way.`);
            } else {
              q.rel = clamp(q.rel - 12);
              st.flags["rift_" + key] = st.ageDays;
              st.stats.happiness = clamp(st.stats.happiness - 8);
              push(st, `\u{1F3F3}\uFE0F\u200D\u{1F308} You pushed for an answer ${q.name} didn't have yet, and they gave you the wrong one to end the conversation. You both meant to talk again. It took a long time.`);
            }
          } } },
          { label: "Reassure them nothing's changed", fx: { run: (st) => {
            const q = st[group][key];
            q.rel = clamp(q.rel + 4);
            st.flags["thaw_" + key] = st.ageDays;
            push(st, `\u{1F3F3}\uFE0F\u200D\u{1F308} You told ${q.name} you're ${what}, then spent an hour proving you're the same person who ${pick(["burns toast every single morning", "still can't parallel park", "calls them first with every bit of news"])}. Something in their shoulders dropped.`);
          } } }
        ]
      };
      return s;
    }
    const homeRisk = group === "family" && ageYears(s) >= 13 && !s.flags.homeless && !s.flags.movedOut;
    const throwOut = (st) => {
      if (!homeRisk) return;
      const q = st[group][key];
      const risk = 0.9 - q.kindness / 300 - era / 150;
      if (Math.random() < risk) {
        st.flags.homeless = st.ageDays;
        st.stats.happiness = clamp(st.stats.happiness - 18);
        st.stats.health = clamp(st.stats.health - 8);
        const other = key === "mom" ? st.family.dad : st.family.mom;
        push(st, `\u{1F6AA} ${q.name} told you to get out. ${other && other.acceptance > 55 ? `${other.name} argued, then cried, then packed you a bag with shaking hands.` : "Nobody argued for you."} You left with what you could carry. ${criminalized(st) ? `In ${st.profile.country} in ${yearOf(st)}, there is nowhere official to turn.` : "The shelter list is short and the waiting lists are long."}`);
      }
    };
    s.pending = {
      emoji: "\u{1F3F3}\uFE0F\u200D\u{1F308}",
      title: `It goes badly`,
      text: `${opener} ${p.kindness > 55 ? `${p.name} doesn't shout. Worse \u2014 they look away and change the subject, and a wall goes up while you're still standing there.` : isPartner ? `"I can't do this. I'm sorry \u2014 I can't." ${p.name} is already gathering their coat.` : `"Not in this house." The words land like furniture being rearranged forever.`} What do you do?`,
      options: [
        { label: "Hold your ground \u2014 you're not taking it back", fx: { run: (st) => {
          const q = st[group][key];
          q.rel = clamp(q.rel - 25);
          st.stats.happiness = clamp(st.stats.happiness - 8);
          st.emergent.courage = clamp((st.emergent.courage ?? 40) + 8);
          st.flags["rift_" + key] = st.ageDays;
          push(st, `\u{1F3F3}\uFE0F\u200D\u{1F308} You told ${q.name} you're ${what}, and when it went wrong you did not take one word of it back. That cost you something enormous today. It also means you never have to un-say it.`);
          throwOut(st);
          if (isPartner) {
            q.status = "ex";
            q.role = "Ex";
            push(st, `\u{1F494} ${q.name} ended it. You are not what they thought they signed up for, and they were honest about that, which is its own small mercy in a very bad week.`);
          }
        } } },
        { label: "Say you're confused \u2014 walk it back", fx: { run: (st) => {
          const q = st[group][key];
          q.rel = clamp(q.rel - 6);
          st.outTo[key] = false;
          st.stats.happiness = clamp(st.stats.happiness - 14);
          st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) - 3);
          push(st, `\u{1F3F3}\uFE0F\u200D\u{1F308} You said you were confused, that you'd got it wrong, that forget it. The temperature in the room dropped back to normal. You went upstairs and sat very still for a long time. The closet door closed from the inside, and you were the one who closed it.`);
        } } },
        { label: "Leave the room. Say nothing else.", fx: { run: (st) => {
          const q = st[group][key];
          q.rel = clamp(q.rel - 18);
          st.stats.happiness = clamp(st.stats.happiness - 10);
          st.flags["rift_" + key] = st.ageDays;
          push(st, `\u{1F3F3}\uFE0F\u200D\u{1F308} You walked out mid-sentence and shut the door quietly, which was louder than slamming it. Nothing was resolved. You survived the day, which was the only goal left.`);
          throwOut(st);
          if (isPartner) {
            q.status = "ex";
            q.role = "Ex";
            push(st, `\u{1F494} Neither of you called. That was the end of it.`);
          }
        } } }
      ]
    };
    return s;
  }
  var HC = {
    "United States": 1,
    "Switzerland": 0.55,
    "Ireland": 0.35,
    "Israel": 0.25,
    "Mexico": 0.3,
    "Brazil": 0.25,
    "China": 0.35,
    "India": 0.3,
    "Nigeria": 0.4,
    "Kenya": 0.4,
    "Egypt": 0.3,
    "Indonesia": 0.35,
    "Philippines": 0.4,
    "South Korea": 0.3,
    "Japan": 0.25,
    "Turkey": 0.2,
    "Russia": 0.2,
    "Poland": 0.12,
    "Greece": 0.15,
    "Italy": 0.1,
    "Spain": 0.08,
    "Portugal": 0.1,
    "France": 0.08,
    "Germany": 0.1,
    "Austria": 0.1,
    "Netherlands": 0.15,
    "Belgium": 0.12,
    "Denmark": 0.05,
    "Sweden": 0.05,
    "Norway": 0.05,
    "Finland": 0.05,
    "United Kingdom": 0.04,
    "Canada": 0.06,
    "Australia": 0.12,
    "New Zealand": 0.1,
    "Cuba": 0.02,
    "Argentina": 0.12,
    "Chile": 0.3,
    "Colombia": 0.2,
    "Thailand": 0.15,
    "Vietnam": 0.25,
    "Ukraine": 0.2,
    "South Africa": 0.35
  };
  var careCost = (s, base) => Math.max(4, Math.round(base * (HC[s.profile.country] ?? 0.3)));
  var CONDITIONS = {
    myopia: { name: "Short-sightedness", emoji: "\u{1F453}", minAge: 8, chronic: 1, drain: 0, mood: -1, treat: 90, treatLabel: "Get glasses", cured: "Glasses. The world has EDGES. Leaves are individual objects. You had no idea." },
    anxiety: { name: "Anxiety", emoji: "\u{1F300}", minAge: 12, chronic: 1, drain: 0, mood: -4, treat: 400, treatLabel: "Start therapy", cured: "Therapy and, if you needed them, meds. The volume came down. It's still there \u2014 but it's a passenger now, not the driver." },
    depression: { name: "Depression", emoji: "\u{1F327}", minAge: 13, chronic: 1, drain: -1, mood: -6, treat: 500, treatLabel: "Get treatment", cured: "Treatment took months to bite. Then one morning the colour came back into things, and you noticed you'd noticed." },
    asthma: { name: "Asthma", emoji: "\u{1FAC1}", minAge: 3, chronic: 1, drain: -1, mood: -1, treat: 150, treatLabel: "Get an inhaler", cured: "An inhaler in every coat pocket. Breathing became boring again, which is the goal." },
    backPain: { name: "Chronic back pain", emoji: "\u{1F9B4}", minAge: 28, chronic: 1, drain: -1, mood: -3, treat: 350, treatLabel: "Physiotherapy", cured: "Twelve weeks of physio and a stack of exercises you'll actually keep doing. Mostly." },
    migraine: { name: "Migraines", emoji: "\u26A1", minAge: 14, chronic: 1, drain: 0, mood: -3, treat: 300, treatLabel: "See a neurologist", cured: "The right prescription, finally. You still get warning auras \u2014 but now they're a signal, not a sentence." },
    bp: { name: "High blood pressure", emoji: "\u{1FA78}", minAge: 38, chronic: 1, drain: -2, mood: -1, treat: 300, treatLabel: "Start medication", risk: 0.4, cured: "One small pill a day, checked every six months. Unglamorous. Life-extending." },
    diabetes: { name: "Type 2 diabetes", emoji: "\u{1F36C}", minAge: 40, chronic: 1, drain: -2, mood: -2, treat: 600, treatLabel: "Begin management", risk: 0.5, cured: "A management plan, a monitor, and a new relationship with breakfast. Manageable \u2014 as long as you keep managing it." },
    arthritis: { name: "Arthritis", emoji: "\u{1F590}", minAge: 55, chronic: 1, drain: -1, mood: -3, treat: 400, treatLabel: "Treat the joints", cured: "Medication and warm-water exercise. Jars remain the enemy, but you're winning more of them." },
    hearing: { name: "Hearing loss", emoji: "\u{1F442}", minAge: 55, chronic: 1, drain: 0, mood: -3, treat: 900, treatLabel: "Get hearing aids", cured: "Hearing aids. The first time you heard a kettle again you laughed out loud in a shop." },
    heart: { name: "Heart disease", emoji: "\u2764\uFE0F\u200D\u{1FA79}", minAge: 50, chronic: 1, drain: -3, mood: -4, treat: 3500, treatLabel: "Cardiac treatment", risk: 1.6, cured: "Stents, statins, a cardiac rehab class full of people cracking jokes about their own chests. You got lucky and you know it." },
    cancer: { name: "Cancer", emoji: "\u{1F397}", minAge: 30, chronic: 0, drain: -6, mood: -8, treat: 6e3, treatLabel: "Begin treatment", risk: 3.2, curable: 0.68, cured: "Months of treatment that took your hair, your appetite and your calendar. Then the scan came back clear, and the nurse hugged you, and you sat in the car park for an hour." }
  };
  function hasCond(s, id) {
    return !!(s.conditions && s.conditions[id]);
  }
  function activeConds(s) {
    return Object.entries(s.conditions || {});
  }
  function untreated(s) {
    return activeConds(s).filter(([, c]) => !c.treated);
  }
  function conditionRisk(s) {
    return untreated(s).reduce((a, [id]) => a + (CONDITIONS[id].risk || 0), 0);
  }
  function giveCondition(st, id, silent) {
    if (!st.conditions) st.conditions = {};
    if (st.conditions[id]) return;
    const c = CONDITIONS[id];
    st.conditions[id] = { since: st.ageDays, treated: false, known: !!silent ? false : true };
    if (!silent) push(st, `${c.emoji} Diagnosed: ${c.name}.`);
  }
  function doctorMenu(state) {
    const s = pClone(state);
    const cur = s.profile.curSym;
    const cost = (b) => careCost(s, b);
    const opts = [];
    opts.push({
      card: { emoji: "\u{1FA7A}", name: "Full check-up", sub: "find what's hiding", tag: cur + cost(120) },
      cond: (st) => st.money >= cost(120),
      fx: { run: (st) => {
        st.money -= cost(120);
        st.pending = checkUpResult(st).pending;
      } }
    });
    opts.push({
      card: { emoji: "\u{1F441}", name: "Optometrist", sub: "eye test", tag: cur + cost(60) },
      cond: (st) => st.money >= cost(60),
      fx: { run: (st) => {
        st.money -= cost(60);
        if (hasCond(st, "myopia")) push(st, "\u{1F441} Your prescription has crept up again. New lenses ordered.");
        else if (ageYears(st) > 8 && Math.random() < 0.35) {
          giveCondition(st, "myopia");
          push(st, "\u{1F441} The letters on row six were, it turns out, not supposed to be blurry.");
        } else push(st, "\u{1F441} Twenty-twenty. The optometrist seemed almost disappointed.");
        st.stats.health = clamp(st.stats.health + 1);
      } }
    });
    opts.push({
      card: { emoji: "\u{1F9B7}", name: "Dentist", sub: "the chair", tag: cur + cost(110) },
      cond: (st) => st.money >= cost(110),
      fx: { run: (st) => {
        st.money -= cost(110);
        if (Math.random() < 0.4) {
          st.stats.health = clamp(st.stats.health - 1);
          st.stats.looks = clamp(st.stats.looks + 2);
          push(st, "\u{1F9B7} Two fillings and a lecture about flossing you have already forgotten. Smile improved regardless.");
        } else {
          st.stats.looks = clamp(st.stats.looks + 1);
          st.stats.health = clamp(st.stats.health + 1);
          push(st, "\u{1F9B7} A clean bill and a polish. You ran your tongue over your teeth all the way home.");
        }
      } }
    });
    opts.push({
      card: { emoji: "\u{1F9E0}", name: "Psychiatrist", sub: "mind, properly examined", tag: cur + cost(200) },
      cond: (st) => st.money >= cost(200),
      fx: { run: (st) => {
        st.money -= cost(200);
        const found = ["anxiety", "depression"].find((k) => hasCond(st, k) && !st.conditions[k].treated);
        if (found) {
          st.conditions[found].treated = true;
          st.stats.happiness = clamp(st.stats.happiness + 10);
          push(st, `${CONDITIONS[found].emoji} ${CONDITIONS[found].cured}`);
        } else if (st.stats.happiness < 40 && Math.random() < 0.6) {
          giveCondition(st, st.stats.happiness < 28 ? "depression" : "anxiety");
          push(st, "\u{1F9E0} Naming the thing was its own kind of relief. There's a plan now.");
        } else {
          st.stats.happiness = clamp(st.stats.happiness + 4);
          push(st, "\u{1F9E0} An hour of being properly listened to. Nothing clinical to report; you left lighter anyway.");
        }
      } }
    });
    opts.push({
      card: { emoji: "\u{1F489}", name: "Vaccinations", sub: "boring and heroic", tag: cur + cost(40) },
      cond: (st) => st.money >= cost(40),
      fx: { money: -cost(40), stats: { health: 4 }, feed: "\u{1F489} Jabs updated. A sore arm for a day and a decade of not dying of something medieval." }
    });
    opts.push({
      card: { emoji: "\u{1FA78}", name: "Donate blood", sub: "free \xB7 juice included", tag: "free" },
      fx: { stats: { health: -1, happiness: 3 }, emergent: { kindness: 4 }, feed: "\u{1FA78} One pint, one biscuit, one anonymous stranger's much better week." }
    });
    opts.push({
      card: { emoji: "\u{1F9EA}", name: "Donate plasma", sub: "paid, and it takes a while", tag: "+" + cur + "35" },
      fx: { money: 35, stats: { health: -2, happiness: 1 }, feed: "\u{1F9EA} Ninety minutes hooked to a machine, watching daytime television, walking out with cash. Not glamorous. Spends the same." }
    });
    const sick = untreated(s);
    if (sick.length) opts.push({
      card: { emoji: "\u{1F48A}", name: "Treat a condition", sub: `${sick.length} untreated`, tag: "varies" },
      hi: 1,
      fx: { run: (st) => {
        st.pending = treatMenu(st).pending;
      } }
    });
    if (ageYears(s) >= 18) opts.push({
      card: { emoji: "\u2728", name: "Cosmetic surgery", sub: "elective, permanent", tag: cur + cost(3e3) },
      cond: (st) => st.money >= cost(3e3),
      fx: { run: (st) => {
        st.money -= cost(3e3);
        if (Math.random() < 0.82) {
          st.stats.looks = clamp(st.stats.looks + rnd(8, 16));
          st.stats.happiness = clamp(st.stats.happiness + 4);
          push(st, "\u2728 It healed well and looks like you, only rested. You keep catching your own eye in windows.");
        } else {
          st.stats.looks = clamp(st.stats.looks - rnd(3, 8));
          st.stats.happiness = clamp(st.stats.happiness - 8);
          st.stats.health = clamp(st.stats.health - 4);
          push(st, "\u2728 It did not go to plan. There's a revision surgery on the calendar and a lawyer's number in your pocket.");
        }
      } }
    });
    s.pending = { emoji: "\u{1FA7A}", title: "The doctor", text: `Healthcare in ${s.profile.country}${(HC[s.profile.country] ?? 0.3) < 0.15 ? " is mostly covered \u2014 you pay a token and get seen." : (HC[s.profile.country] ?? 0.3) > 0.6 ? " is expensive, and the bill arrives later with friends." : " costs something, but not everything."}`, layout: "grid", options: [...opts, CANCEL] };
    return s;
  }
  function checkUpResult(state) {
    const s = pClone(state);
    const age = ageYears(s);
    const found = [];
    for (const [id, cfg] of Object.entries(CONDITIONS)) {
      if (found.length >= 2) break;
      if (hasCond(s, id)) continue;
      if (age < cfg.minAge) continue;
      let chance = 0.012 + Math.max(0, age - cfg.minAge) * 12e-4;
      if (s.stats.health < 45) chance *= 2;
      if (id === "depression" || id === "anxiety") chance = s.stats.happiness < 35 ? 0.22 : 0.02;
      if (Math.random() < chance) {
        giveCondition(s, id, true);
        found.push(id);
      }
    }
    s.stats.health = clamp(s.stats.health + 2);
    const text = found.length ? `The doctor takes longer than usual with the results. ${found.map((f) => `${CONDITIONS[f].emoji} ${CONDITIONS[f].name}`).join(", ")} \u2014 caught early, which matters more than it sounds.` : "Bloods, blood pressure, the lot. Everything where it should be. The doctor tells you to keep doing whatever you're doing.";
    s.pending = { emoji: "\u{1FA7A}", title: "Check-up results", text, options: [
      ...found.length ? [{ label: "Ask what happens next", fx: { run: (st) => {
        push(st, `\u{1FA7A} You asked every question you had and wrote the answers down. Knowing the shape of it makes it carryable.`);
        st.emergent.prudence = clamp((st.emergent.prudence ?? 50) + 3);
      } } }] : [],
      { label: found.length ? "Take the paperwork and go" : "Good news, then", fx: { stats: { happiness: found.length ? -3 : 4 } } }
    ] };
    return s;
  }
  function treatMenu(state) {
    const s = pClone(state);
    const cur = s.profile.curSym;
    const sick = untreated(s);
    s.pending = { emoji: "\u{1F48A}", title: "Treatment", text: "What are we dealing with today?", layout: "grid", options: [
      ...sick.map(([id]) => {
        const cfg = CONDITIONS[id];
        const price = careCost(s, cfg.treat);
        return {
          card: { emoji: cfg.emoji, name: cfg.name, sub: cfg.treatLabel, tag: cur + price },
          cond: (st) => st.money >= price,
          fx: { run: (st) => {
            st.money -= price;
            if (cfg.curable !== void 0) {
              if (Math.random() < cfg.curable) {
                delete st.conditions[id];
                st.stats.health = clamp(st.stats.health + 10);
                st.stats.happiness = clamp(st.stats.happiness + 12);
                push(st, `${cfg.emoji} ${cfg.cured}`);
              } else {
                st.conditions[id].treated = true;
                st.stats.health = clamp(st.stats.health - 6);
                push(st, `${cfg.emoji} Treatment is holding it steady, not beating it. You get scans, and the calendar between them is yours to actually live in.`);
              }
            } else {
              st.conditions[id].treated = true;
              st.stats.health = clamp(st.stats.health + 6);
              st.stats.happiness = clamp(st.stats.happiness + 6);
              push(st, `${cfg.emoji} ${cfg.cured}`);
            }
          } }
        };
      }),
      CANCEL
    ] };
    return s;
  }
  var HEALTH_POOL = [
    { id: "condOnset", i: 1, w: 3, minAge: 8, maxAge: 100, cd: 1100, cond: (s) => true, run: (s) => {
      const age = ageYears(s);
      const pool = Object.entries(CONDITIONS).filter(([id2, c]) => !hasCond(s, id2) && age >= c.minAge);
      if (!pool.length) return { auto: [] };
      const weights = pool.map(([id2, c]) => (id2 === "cancer" || id2 === "heart" ? 0.4 : 1) * (s.stats.health < 45 ? 2 : 1) * (1 + Math.max(0, age - c.minAge) / 60));
      let r = Math.random() * weights.reduce((a, b) => a + b, 0);
      let chosen = pool[0];
      for (let i = 0; i < pool.length; i++) {
        r -= weights[i];
        if (r <= 0) {
          chosen = pool[i];
          break;
        }
      }
      const [id, cfg] = chosen;
      const base = 0.05 + (s.stats.health < 40 ? 0.1 : 0) + Math.max(0, age - 50) * 35e-4 - activeConds(s).length * 0.012;
      if (Math.random() > base) return { auto: [] };
      return { event: { emoji: cfg.emoji, title: "Something's wrong", text: `${pick(["It's been building for weeks and you've been ignoring it.", "It started small and stopped being small.", "You noticed it, then noticed you'd been noticing it for a while."])} ${cfg.name === "Cancer" ? "The GP stops being reassuring and starts being efficient, which tells you everything." : ""}`, options: [
        { label: "Get it looked at", fx: { run: (st) => {
          giveCondition(st, id);
          st.stats.happiness = clamp(st.stats.happiness - 4);
          push(st, `${cfg.emoji} Diagnosed with ${cfg.name.toLowerCase()}. There's a treatment path (\u{1FA7A} Health tab) \u2014 and knowing beats not knowing.`);
        } } },
        { label: "Ignore it \u2014 it'll pass", fx: { run: (st) => {
          giveCondition(st, id, true);
          st.stats.health = clamp(st.stats.health - 5);
          push(st, `\u{1F937} You decided it was nothing. It is not nothing, and it is now unmonitored.`);
        } } }
      ] } };
    } },
    { id: "condFlare", w: 5, minAge: 8, maxAge: 105, cd: 120, cond: (s) => untreated(s).length > 0, run: (s) => {
      const [id] = pick(untreated(s));
      const cfg = CONDITIONS[id];
      return {
        auto: [`${cfg.emoji} ${pick([`Your ${cfg.name.toLowerCase()} flared up and took the week hostage.`, `A bad stretch with your ${cfg.name.toLowerCase()}. Untreated things do not stay politely still.`, `The ${cfg.name.toLowerCase()} made itself known again, loudly, at the worst possible moment.`])}`],
        fx: { stats: { health: cfg.drain || -1, happiness: cfg.mood || -2 } }
      };
    } },
    { id: "condSteady", w: 3, minAge: 8, maxAge: 105, cd: 300, cond: (s) => activeConds(s).some(([, c]) => c.treated), run: (s) => {
      const [id] = pick(activeConds(s).filter(([, c]) => c.treated));
      return { auto: [`${CONDITIONS[id].emoji} Routine check on your ${CONDITIONS[id].name.toLowerCase()} \u2014 stable, managed, unremarkable. Unremarkable is the whole victory.`], fx: { stats: { happiness: 2 } } };
    } }
  ];
  POOL.push(...HEALTH_POOL);
  function closetedFrom(s, key) {
    return isOutQueer(s) && !s.outTo[key] && s.family[key] && !s.family[key].deceased;
  }
  function visiblyQueer(s) {
    const sameSexDating = activePartners(s).some(([, p]) => sameSexCouple(s, p));
    return sameSexDating || !!s.flags.transitioning || !!s.flags.hrt || usedName(s) !== s.profile.first;
  }
  function bumpSuspicion(st, key, amt) {
    if (!st.suspicion) st.suspicion = {};
    st.suspicion[key] = clamp((st.suspicion[key] || 0) + amt);
  }
  var CLOSET_POOL = [
    // quiet accumulation: people who see you often start to notice
    { id: "suspGrow", w: 6, minAge: 13, maxAge: 90, cd: 70, cond: (s) => visiblyQueer(s) && ["mom", "dad"].some((k) => closetedFrom(s, k)), run: (s) => {
      const ks = ["mom", "dad"].filter((k2) => closetedFrom(s, k2));
      const k = pick(ks);
      const p = s.family[k];
      const grow = rnd(4, 9) + (s.flags.cohabiting ? 4 : 0) + (s.flags.hrt ? 5 : 0);
      bumpSuspicion(s, k, grow);
      const lvl = s.suspicion[k];
      if (lvl > 35 && Math.random() < 0.5) {
        return { auto: [pick([
          `\u{1F440} ${p.name} paused at the photo on your desk a beat too long, then said nothing at all.`,
          `\u{1F440} "${pick(["You two spend a lot of time together", "You seem different lately", "Anything you want to tell me?"])}," ${p.name} said, too lightly, and let it drop.`,
          `\u{1F440} ${p.name} has started leaving certain sentences unfinished around you. The unfinished part has a shape.`
        ])] };
      }
      return { auto: [] };
    } },
    // the ongoing tax of hiding a real relationship
    { id: "closetTax", w: 4, minAge: 15, maxAge: 90, cd: 220, cond: (s) => activePartners(s).some(([, p]) => sameSexCouple(s, p)) && ["mom", "dad"].some((k) => closetedFrom(s, k)), run: (s) => {
      const [, p] = activePartners(s).find(([, q]) => sameSexCouple(s, q));
      return { auto: [pick([
        `\u{1F6AA} You introduced ${p.name} as "my roommate" again. ${p.name} smiled through it. The smile had a cost and you both paid it.`,
        `\u{1F6AA} Family dinner, and you edited ${p.name} out of every story in real time. You're getting frighteningly good at the grammar of hiding.`,
        `\u{1F6AA} ${p.name} moved their toothbrush before your mother visited. Neither of you said anything. The toothbrush said it all.`,
        `\u{1F6AA} Two lives, one calendar. The bookkeeping of the closet is its own unpaid job.`
      ])], fx: { stats: { happiness: -3 }, run: (st) => {
        const ap = activePartners(st).find(([, q]) => sameSexCouple(st, q));
        if (ap && Math.random() < 0.3) ap[1].rel = clamp(ap[1].rel - 2);
      } } };
    } },
    // suspicion boils over into a direct question
    { id: "confront", i: 1, w: 8, minAge: 13, maxAge: 90, cd: 300, cond: (s) => ["mom", "dad"].some((k) => closetedFrom(s, k) && (s.suspicion?.[k] || 0) > 65), run: (s) => {
      const k = ["mom", "dad"].find((k2) => closetedFrom(s, k2) && (s.suspicion?.[k2] || 0) > 65);
      const p = s.family[k];
      return { event: { emoji: "\u{1FAE2}", title: `${p.name} asks you directly`, text: `The table is set, the door is shut, and ${p.name} says your name in the voice that means sit down. "${pick(["I'm not stupid. Tell me the truth.", "Just tell me. Whatever it is, just tell me.", "Is there something going on that I should know about?"])}"`, options: [
        { label: "Tell the truth \u2014 all of it", fx: { run: (st) => {
          st.outTo[k] = true;
          st.suspicion[k] = 0;
          const q = st.family[k];
          if (!q.known.includes("acceptance")) q.known.push("acceptance");
          st.pending = comeOutReact(st, "family", k, -4, "confronted").pending;
        } } },
        { label: "Deny it, flat", fx: { run: (st) => {
          bumpSuspicion(st, k, -30);
          st.stats.happiness = clamp(st.stats.happiness - 8);
          st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) - 2);
          push(st, `\u{1FAE2} You looked ${st.family[k].name} in the eye and lied. It worked, mostly. The room went back to normal and you did not, quite.`);
        } } },
        { label: "Laugh it off, change the subject", fx: { run: (st) => {
          bumpSuspicion(st, k, -15);
          st.stats.happiness = clamp(st.stats.happiness - 4);
          push(st, `\u{1FAE2} You made a joke and steered hard for the weather. ${st.family[k].name} allowed it. Allowed is not the same as believed.`);
        } } }
      ] } };
    } },
    // being SEEN: the conversation stops being yours to schedule
    { id: "outedSeen", i: 1, w: 5, minAge: 14, maxAge: 90, cd: 500, cond: (s) => activePartners(s).some(([, p]) => sameSexCouple(s, p)) && ["mom", "dad"].some((k) => closetedFrom(s, k) && (s.suspicion?.[k] || 0) > 25), run: (s) => {
      const k = ["mom", "dad"].find((k2) => closetedFrom(s, k2) && (s.suspicion?.[k2] || 0) > 25);
      const par = s.family[k];
      const [, p] = activePartners(s).find(([, q]) => sameSexCouple(s, q));
      const how = pick([
        `${par.name} saw you and ${p.name} through a caf\xE9 window \u2014 holding hands, unmistakable`,
        yearOf(s) >= 2005 ? `a message from ${p.name} lit up your phone on the kitchen table, and ${par.name} read it before thinking` : `${par.name} found a letter from ${p.name} while putting laundry away \u2014 the kind of letter that can't be explained`,
        `a neighbour mentioned, so casually, seeing you and ${p.name} at the ${pick(["market", "cinema", "park"])} \u2014 "such a sweet couple" \u2014 and watched ${par.name}'s face while saying it`
      ]);
      return { event: { emoji: "\u{1FAE8}", title: "You've been seen", text: `${how}. By the time you get home, ${par.name} is sitting at the table waiting, and the conversation is no longer yours to schedule.`, options: [
        { label: "Own it \u2014 this is who I am", fx: { run: (st) => {
          st.outTo[k] = true;
          if (st.suspicion) st.suspicion[k] = 0;
          const q = st.family[k];
          if (!q.known.includes("acceptance")) q.known.push("acceptance");
          st.emergent.courage = clamp((st.emergent.courage ?? 40) + 5);
          st.pending = comeOutReact(st, "family", k, -8, "outed").pending;
        } } },
        { label: `"It's not what it looked like"`, fx: { run: (st) => {
          bumpSuspicion(st, k, -10);
          st.stats.happiness = clamp(st.stats.happiness - 10);
          const ap = activePartners(st).find(([, q]) => sameSexCouple(st, q));
          if (ap) {
            ap[1].rel = clamp(ap[1].rel - 10);
            push(st, `\u{1FAE8} You explained ${ap[1].name} away \u2014 a friend, a misunderstanding \u2014 with ${ap[1].name}'s name in your mouth like a stone. It bought time. ${ap[1].name} heard about it, eventually, and understood, technically.`);
          } else push(st, `\u{1FAE8} You explained it away. It bought time and cost truth.`);
        } } }
      ] } };
    } },
    // news travels inside a family
    { id: "ripple", i: 1, w: 6, minAge: 13, maxAge: 90, cd: 200, cond: (s) => s.outTo.mom && closetedFrom(s, "dad") && (s.family.mom.loyalty < 50 || s.family.mom.acceptance < 45) || s.outTo.dad && closetedFrom(s, "mom") && (s.family.dad.loyalty < 50 || s.family.dad.acceptance < 45), run: (s) => {
      const teller = s.outTo.mom && closetedFrom(s, "dad") ? "mom" : "dad";
      const hearer = teller === "mom" ? "dad" : "mom";
      const t = s.family[teller], h = s.family[hearer];
      return { event: { emoji: "\u{1F4DE}", title: `${t.name} told ${h.name}`, text: `You hear it in ${h.name}'s voice before any words: ${t.name} couldn't carry it alone, and now ${h.name} knows \u2014 secondhand, unprepared, on someone else's terms. Including yours.`, options: [
        { label: `Talk to ${h.name} yourself, now`, fx: { run: (st) => {
          st.outTo[hearer] = true;
          if (st.suspicion) st.suspicion[hearer] = 0;
          const q = st.family[hearer];
          if (!q.known.includes("acceptance")) q.known.push("acceptance");
          st.family[teller].rel = clamp(st.family[teller].rel - 6);
          st.pending = comeOutReact(st, "family", hearer, -3, "ripple").pending;
        } } },
        { label: "Let it sit \u2014 deal with it later", fx: { run: (st) => {
          st.outTo[hearer] = true;
          const q = st.family[hearer];
          q.rel = clamp(q.rel - 10);
          st.family[teller].rel = clamp(st.family[teller].rel - 8);
          st.flags["rift_" + hearer] = st.ageDays;
          st.stats.happiness = clamp(st.stats.happiness - 6);
          push(st, `\u{1F4DE} You let the silence do the talking. ${q.name} knows, you know ${q.name} knows, and the not-discussing-it settled over the family like weather.`);
        } } }
      ] } };
    } }
  ];
  POOL.push(...CLOSET_POOL);
  var DEG_W = { misdemeanor: 1, felony: 2.5, violent: 5 };
  function recEntries(s) {
    return s.flags.record || [];
  }
  function recWeight(s) {
    const now = s.ageDays;
    return recEntries(s).reduce((a, r) => {
      let w = DEG_W[r.deg] || 1;
      if (r.deg === "misdemeanor" && now - (r.day || 0) > 3650) w = 0.2;
      return a + w;
    }, 0);
  }
  function hasDeg(s, deg) {
    return recEntries(s).some((r) => r.deg === deg);
  }
  function lastConvDay(s) {
    return recEntries(s).reduce((a, r) => Math.max(a, r.day || 0), 0);
  }
  function expungeMenu(state) {
    const s = pClone(state);
    const cur = s.profile.curSym;
    const fee = 1500;
    const odds = { misdemeanor: 0.85, felony: 0.4, violent: 0.05 };
    s.pending = { emoji: "\u{1F4C2}", title: "Petition for expungement", text: `A lawyer, a filing fee (${cur}${fee}), and a judge who has seen a thousand of these. Which conviction do you petition to seal?`, layout: "grid", options: [
      ...recEntries(s).map((r, idx) => {
        const c = CRIMES.find((x) => x.id === r.id) || { name: r.id, emoji: "\u{1F4C4}" };
        const yrs = Math.floor((s.ageDays - (r.day || 0)) / 365);
        return {
          card: { emoji: c.emoji, name: c.name || r.id, sub: `${r.deg} \xB7 ${yrs}y ago`, tag: Math.round(odds[r.deg] * 100) + "%" },
          cond: (st) => st.money >= fee,
          fx: { run: (st) => {
            st.money -= fee;
            if (Math.random() < odds[r.deg]) {
              st.flags.record = recEntries(st).filter((_, i) => i !== idx);
              st.stats.happiness = clamp(st.stats.happiness + 8);
              push(st, `\u{1F4C2} GRANTED. The ${c.name ? c.name.toLowerCase() : r.id} conviction is sealed. On paper \u2014 the paper that matters \u2014 it never happened. You read the order three times in the car.`);
            } else {
              push(st, `\u{1F4C2} Denied. The judge was ${r.deg === "violent" ? "never going to sign this and the lawyer knew it" : "unmoved"}. The fee is gone; the record stays.`);
            }
          } }
        };
      }),
      CANCEL
    ] };
    return s;
  }
  var JAIL_POOL = [
    { id: "paroleCheck", i: 1, w: 6, prison: 0, minAge: 14, maxAge: 90, cd: 250, cond: (s) => !!s.flags.parole && !s.flags.prisonUntil, run: (s) => ({ event: { emoji: "\u{1F694}", title: "Parole check-in", text: `Your parole officer expects you at 9 a.m. sharp. ${((s.flags.parole - s.ageDays) / 365).toFixed(1)} years of this left \u2014 curfews, forms, and a leash you can feel.`, options: [
      { label: "Show up, comply, sign", fx: { emergent: { discipline: 3 }, feed: "\u{1F694} Forms, questions, a look over your shoulder at the clock. Clean check-in. The leash loosens a notch." } },
      { label: "Skip it", fx: { run: (st) => {
        if (Math.random() < 0.35) {
          st.flags.prisonUntil = st.ageDays + rnd(150, 400);
          st.flags.prisonReason = "a parole violation";
          st.flags.parole = null;
          push(st, "\u{1F6A8} They noticed the empty chair. Parole revoked \u2014 straight back inside, no trial, no speech.");
        } else {
          st.stats.happiness = clamp(st.stats.happiness + 2);
          push(st, "\u{1F694} You skipped the check-in and nothing happened. This time. The gamble sits in your stomach anyway.");
        }
      } } }
    ] } }) },
    { id: "paroleEnd", w: 20, prison: 0, minAge: 14, maxAge: 95, cd: 5, cond: (s) => !!s.flags.parole && s.ageDays >= s.flags.parole && !s.flags.prisonUntil, run: (s) => {
      s.flags.parole = null;
      return { auto: ["\u{1F54A} Parole completed. No more check-ins, no more curfew, no more officer with your file. The door of your own life, fully unlocked, at last."], fx: { stats: { happiness: 7 } } };
    } },
    { id: "solitary", w: 12, prison: 1, minAge: 12, maxAge: 95, cd: 60, cond: (s) => (s.flags.prisonTrouble || 0) >= 2, run: (s) => {
      s.flags.prisonTrouble = 0;
      return { auto: ["\u{1F573} Your name came up one too many times. Two weeks in solitary: a cot, a slot in the door, and your own head for company. You came out quieter, in every sense."], fx: { stats: { happiness: -9, health: -3 }, emergent: { discipline: 5, prudence: 5 } } };
    } },
    { id: "fugitiveKnock", i: 1, w: 5, prison: 0, minAge: 14, maxAge: 95, cd: 400, cond: (s) => !!s.flags.fugitive, run: (s) => ({ event: { emoji: "\u{1F6A8}", title: "They're close", text: "A car that sits too long across the street. A question asked at your work. The net is tightening \u2014 fugitives get found.", options: [
      { label: `Move cities again (${s.profile.curSym}150)`, cond: (st) => st.money >= 150, fx: { money: -150, stats: { happiness: -4 }, feed: "\u{1F6A8} New city, new name on the buzzer, same weight in the chest. Running works until it doesn't." } },
      { label: "Sit tight and hope", fx: { run: (st) => {
        if (Math.random() < 0.4) {
          st.flags.fugitive = false;
          st.flags.prisonUntil = st.ageDays + rnd(700, 1400);
          st.flags.prisonReason = "your escape";
          push(st, "\u{1F6A8} They came at dawn, the way they always do. Recaptured \u2014 with escape time added on top.");
        } else push(st, "\u{1F6A8} The car left. The questions stopped. You breathe for another season.");
      } } },
      { label: "Turn yourself in", fx: { run: (st) => {
        st.flags.fugitive = false;
        st.flags.prisonUntil = st.ageDays + rnd(365, 800);
        st.flags.prisonReason = "your surrender";
        st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) + 6);
        push(st, "\u2696\uFE0F You walked in and gave your name. The desk sergeant almost respected it. Reduced time, and the running is over \u2014 inside a cell, but over.");
      } } }
    ] } }) }
  ];
  POOL.push(...JAIL_POOL);
  function writeLetter(state, group, key) {
    const s = pClone(state);
    const p = s[group][key];
    p.lastTalk = s.ageDays;
    p.rel = clamp(p.rel + rnd(2, 4));
    s.stats.happiness = clamp(s.stats.happiness + 2);
    push(s, pick([
      `\u2709\uFE0F You wrote to ${p.name} \u2014 three drafts to get the tone right, prison stationery, your best handwriting. Their reply comes creased from rereading.`,
      `\u2709\uFE0F A letter to ${p.name}. On paper you can say the things the visiting-room glass swallows.`
    ]));
    return s;
  }
  function statusChips(s) {
    const chips = [];
    if (s.flags.prisonUntil) chips.push(`\u26D3 ${Math.max(0.1, (s.flags.prisonUntil - s.ageDays) / 365).toFixed(1)}y`);
    if (s.flags.parole && !s.flags.prisonUntil) chips.push("\u{1F694} parole");
    if (s.flags.fugitive) chips.push("\u{1F3C3} fugitive");
    if (s.flags.pregnant) chips.push("\u{1F930}");
    if (s.flags.transitioning || s.flags.hrt) chips.push("\u{1F98B}");
    if ((s.emergent.notoriety ?? 0) > 45) chips.push("\u{1F576} notorious");
    if (s.flags.homeless) chips.push("\u{1F6CF} no home");
    return chips;
  }
  var XPOOL_A = [
    { id: "x_hideout", i: 1, w: 3, minAge: 6, maxAge: 12, cd: 900, run: (s) => ({ event: { emoji: "\u{1F333}", title: "The hideout", text: pick(["There's a gap behind the hedge that adults can't fit through. It is now a headquarters.", "You and two others have claimed a stairwell nobody uses. There are rules. You wrote them down."]), options: [
      { label: "Make it a proper club with rules", fx: { stats: { happiness: 5, smarts: 1 }, emergent: { courage: 2 }, feed: "\u{1F333} Membership: three. Bylaws: eleven. Snacks: mandatory." } },
      { label: "Keep it a secret just for you", fx: { stats: { happiness: 4 }, emergent: { selfAwareness: 4 }, feed: "\u{1F333} One place in the world where nobody wants anything from you. You went most days." } },
      { label: "Tell an adult about it", fx: { stats: { happiness: -2 }, feed: "\u{1F333} It got filled in for safety reasons within the week. You have never fully forgiven this." } }
    ] } }) },
    { id: "x_lostToy", i: 1, w: 3, minAge: 4, maxAge: 10, cd: 900, run: (s) => ({ event: { emoji: "\u{1F9F8}", title: "Gone", text: "The one that matters \u2014 the specific one \u2014 is not where it should be. The house is being searched by a very small, very serious person.", options: [
      { label: "Search everywhere, refuse to give up", fx: { stats: { happiness: 3 }, emergent: { discipline: 4 }, feed: "\u{1F9F8} Found it. Behind the radiator. You slept holding it like evidence." } },
      { label: "Cry until someone helps", fx: { stats: { happiness: -1 }, rel: { mom: 4 }, feed: "\u{1F9F8} Your mother turned the house upside down without complaining once. That's the part you'll remember." } },
      { label: "Decide to be brave about it", fx: { stats: { happiness: -3 }, emergent: { courage: 5 }, feed: "\u{1F9F8} You said it didn't matter. It mattered enormously. You learned something about yourself that day, and it wasn't good." } }
    ] } }) },
    { id: "x_schoolPlay", i: 1, w: 3, minAge: 6, maxAge: 14, cd: 1200, run: (s) => ({ event: { emoji: "\u{1F3AD}", title: "The school play", text: pick(["Auditions are Thursday. There's a part you actually want.", "They need someone for the lead and the teacher keeps looking at you."]), options: [
      { label: "Audition for the lead", fx: { run: (st) => {
        if (Math.random() < 0.5) {
          st.stats.happiness = clamp(st.stats.happiness + 9);
          st.stats.looks = clamp(st.stats.looks + 2);
          st.emergent.courage = clamp((st.emergent.courage ?? 40) + 7);
          push(st, "\u{1F3AD} You got it. Opening night, you found the one moment where you forgot to be nervous, and it was electric.");
        } else {
          st.stats.happiness = clamp(st.stats.happiness - 4);
          st.emergent.courage = clamp((st.emergent.courage ?? 40) + 4);
          push(st, "\u{1F3AD} You didn't get it. You clapped for the person who did, which cost you more than the audition.");
        }
      } } },
      { label: "Work backstage instead", fx: { stats: { smarts: 3, happiness: 4 }, subj: { arts: 5 }, feed: "\u{1F3AD} Lighting board, stage left. You made the whole thing look magic and nobody clapped for you, which you found you didn't mind." } },
      { label: "Skip it", fx: { stats: { happiness: -1 }, feed: "\u{1F3AD} You watched from the audience. It looked fun from there. It looked fun from there for years." } }
    ] } }) },
    { id: "x_bikeFall", i: 1, w: 3, minAge: 5, maxAge: 13, cd: 900, run: (s) => ({ event: { emoji: "\u{1F6B2}", title: "Gravel", text: "The hill was steeper than it looked and the brakes were more theoretical than advertised.", options: [
      { label: "Get back on immediately", fx: { stats: { health: -3, happiness: 3 }, emergent: { courage: 6 }, feed: "\u{1F6B2} Blood, gravel, and back on within the minute. You still have the scar and you're still proud of it." } },
      { label: "Walk the bike home crying", fx: { stats: { health: -3, happiness: -3 }, rel: { mom: 3 }, feed: "\u{1F6B2} Antiseptic that stung worse than the fall, and someone blowing on it. The universal childhood ritual." } },
      { label: "Blame the bike", fx: { stats: { health: -3 }, emergent: { selfAwareness: -2 }, feed: "\u{1F6B2} It was definitely the bike's fault. The bike has been informed." } }
    ] } }) },
    { id: "x_firstCrushKid", i: 1, w: 4, minAge: 8, maxAge: 13, cd: 700, cond: (s) => !s.discovered.orientation, run: (s) => {
      const q = isQueerO(s);
      return { event: { emoji: "\u{1F4AD}", title: "A feeling with no name", text: pick([
        `There's someone at school you think about more than makes sense. You don't have a word for it yet \u2014 you're not sure there's supposed to be one.`,
        `Your stomach does something specific when a certain person walks in. It's not nerves. You've catalogued nerves.`
      ]), options: [
        { label: "Tell your closest friend", fx: { run: (st) => {
          const f = Object.values(st.friends)[0];
          st.stats.happiness = clamp(st.stats.happiness + (q ? 2 : 5));
          if (q) {
            st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) + 6);
            push(st, `\u{1F4AD} You told ${f ? f.name : "your friend"} \u2014 carefully, leaving the pronoun out. They didn't notice the gap. You noticed it enormously.`);
          } else push(st, `\u{1F4AD} You told ${f ? f.name : "your friend"} and immediately regretted it and then immediately didn't. It was nice to say out loud.`);
        } } },
        { label: "Write it down and hide it", fx: { stats: { happiness: 2 }, emergent: { selfAwareness: 5 }, feed: "\u{1F4AD} A notebook under the mattress, in handwriting even you struggle with. The first draft of knowing yourself." } },
        { label: "Push it down and think about something else", fx: { stats: { happiness: -2 }, emergent: { prudence: 3 }, feed: "\u{1F4AD} You changed the subject inside your own head. You'd get very good at this. Too good." } }
      ] } };
    } },
    { id: "x_groupProject", i: 1, w: 2, minAge: 10, maxAge: 18, cd: 1100, run: (s) => ({ event: { emoji: "\u{1F4CA}", title: "Group project", text: "Four names on the title page. One person doing the work. Guess which seat you're in.", options: [
      { label: "Do it all yourself, silently furious", fx: { subj: { math: 4, science: 3 }, stats: { happiness: -4, smarts: 2 }, emergent: { discipline: 5 }, feed: "\u{1F4CA} You carried it. Top marks for everyone. You have kept a private ledger of this ever since." } },
      { label: "Confront them", fx: { run: (st) => {
        if (Math.random() < 0.55) {
          st.emergent.courage = clamp((st.emergent.courage ?? 40) + 6);
          st.stats.happiness = clamp(st.stats.happiness + 4);
          push(st, "\u{1F4CA} You said it plainly and, astonishingly, they picked up their share. Nobody had ever asked them before.");
        } else {
          st.stats.happiness = clamp(st.stats.happiness - 5);
          push(st, "\u{1F4CA} It became A Whole Thing. The project suffered. You were right, which helped less than expected.");
        }
      } } },
      { label: "Match their effort exactly", fx: { subj: { math: -3 }, stats: { happiness: 2 }, emergent: { prudence: 3 }, feed: "\u{1F4CA} You did precisely one quarter and let it be mediocre. Liberating. The grade was awful and you slept fine." } }
    ] } }) },
    { id: "x_detention", i: 1, w: 3, minAge: 11, maxAge: 18, cd: 600, run: (s) => ({ event: { emoji: "\u23F0", title: "Detention", text: pick(["Wrong place, wrong time, wrong tone of voice.", "You did do it. It was worth it. It's still detention."]), options: [
      { label: "Serve it quietly", fx: { stats: { happiness: -2 }, emergent: { prudence: 3 }, feed: "\u23F0 An hour of silence and a clock that moved backwards. You wrote in the margins of your book." } },
      { label: "Make a friend in there", fx: { run: (st) => {
        const nm = candidateName(st, "NB");
        const k = "f" + (st.flags.fSeq = (st.flags.fSeq || 0) + 1);
        st.friends[k] = makePerson(nm, "Friend", { rel: 58 });
        st.stats.happiness = clamp(st.stats.happiness + 6);
        push(st, `\u23F0 You and ${nm} spent the hour passing notes about the teacher's tie. Friendships have started on less.`);
      } } },
      { label: "Argue the injustice of it", fx: { run: (st) => {
        if (Math.random() < 0.35) {
          st.stats.happiness = clamp(st.stats.happiness + 5);
          push(st, "\u23F0 You made your case and it landed. Rescinded. You walked out at a pace you'd call dignified.");
        } else {
          st.stats.happiness = clamp(st.stats.happiness - 4);
          push(st, "\u23F0 You made your case and earned a second detention for the making of it.");
        }
        st.emergent.courage = clamp((st.emergent.courage ?? 40) + 4);
      } } }
    ] } }) },
    { id: "x_sportsTeam", i: 1, w: 3, minAge: 9, maxAge: 18, cd: 900, run: (s) => ({ event: { emoji: "\u{1F3C3}", title: "Trials", text: "The team is holding trials. You're not sure you're good enough, which is the standard condition of trials.", options: [
      { label: "Try out", fx: { run: (st) => {
        const ok = Math.random() < 0.5 + (st.stats.health - 50) / 200;
        if (ok) {
          st.stats.health = clamp(st.stats.health + 6);
          st.stats.happiness = clamp(st.stats.happiness + 6);
          st.education.subjects.pe = clamp(st.education.subjects.pe + 8);
          push(st, "\u{1F3C3} You made the team. Training three nights a week, aching everywhere, belonging to something.");
        } else {
          st.stats.happiness = clamp(st.stats.happiness - 5);
          st.emergent.courage = clamp((st.emergent.courage ?? 40) + 4);
          push(st, "\u{1F3C3} You didn't make it. You went home the long way and told nobody for two days.");
        }
      } } },
      { label: "Try out for a different sport instead", fx: { stats: { health: 4, happiness: 3 }, subj: { pe: 5 }, feed: "\u{1F3C3} The less popular one, with a coach who actually taught. You were better at it than anyone expected, including you." } },
      { label: "Not for you", fx: { stats: { smarts: 2 }, subj: { lit: 3 }, feed: "\u{1F3C3} You spent those afternoons reading instead. Different muscles." } }
    ] } }) },
    { id: "x_teenJob", i: 1, w: 3, minAge: 14, maxAge: 19, cd: 800, cond: (s) => !s.career.job, run: (s) => ({ event: { emoji: "\u{1F9F9}", title: "First wage", text: "A job that will pay you actual money for hours of your actual life. The exchange rate feels criminal and thrilling at once.", options: [
      { label: "Take it and save every penny", fx: { money: 260, stats: { health: -2 }, emergent: { discipline: 6 }, feed: "\u{1F9F9} Long shifts, bad shoes, a savings figure you check nightly like a devotional." } },
      { label: "Take it and spend it immediately", fx: { money: 90, stats: { happiness: 7 }, feed: "\u{1F9F9} Your first wage lasted a weekend and bought a memory you still have. Arguably a better rate of return." } },
      { label: "Turn it down \u2014 school first", fx: { subj: { math: 4, science: 4 }, stats: { smarts: 3 }, feed: "\u{1F9F9} You kept your afternoons. The grades showed it, and so did the empty pockets." } }
    ] } }) },
    { id: "x_secretDiary", i: 1, w: 3, minAge: 11, maxAge: 19, cd: 700, run: (s) => ({ event: { emoji: "\u{1F4D4}", title: "Read", text: pick(["Someone has been in your room, and in the notebook you keep in the specific place.", "The diary is on the desk. You left it under the mattress. Those are different places."]), options: [
      { label: "Confront whoever did it", fx: { run: (st) => {
        const who = Math.random() < 0.5 ? "mom" : "dad";
        st.family[who].rel = clamp(st.family[who].rel - 10);
        st.emergent.courage = clamp((st.emergent.courage ?? 40) + 5);
        st.stats.happiness = clamp(st.stats.happiness - 4);
        push(st, `\u{1F4D4} You said the word "private" about nine times. ${st.family[who].name} said the word "worried" about nine times. Nobody won.`);
      } } },
      { label: "Say nothing, hide it better", fx: { stats: { happiness: -5 }, emergent: { prudence: 6 }, feed: "\u{1F4D4} A new hiding place and a new habit of writing in a code of your own devising. You got very good at not being knowable." } },
      { label: "Burn it", fx: { stats: { happiness: -7 }, emergent: { selfAwareness: -3 }, feed: "\u{1F4D4} You destroyed a year of your own thoughts in a bin behind the garage. Safer. Emptier." } }
    ] } }) },
    { id: "x_examPanic", i: 1, w: 2, minAge: 15, maxAge: 19, cd: 900, run: (s) => ({ event: { emoji: "\u{1F4DD}", title: "The night before", text: "The exam is at nine. It is now eleven. The material is theoretically inside your head somewhere.", options: [
      { label: "Pull an all-nighter", fx: { run: (st) => {
        st.stats.health = clamp(st.stats.health - 5);
        if (Math.random() < 0.5) {
          st.stats.smarts = clamp(st.stats.smarts + 3);
          Object.keys(SUBJECTS).forEach((k) => {
            if (Math.random() < 0.4) st.education.subjects[k] = clamp(st.education.subjects[k] + 4);
          });
          push(st, "\u{1F4DD} Six hours, four coffees, one genuinely miraculous act of cramming. You passed on fumes.");
        } else {
          push(st, "\u{1F4DD} You read every page and retained approximately none of it. Sat the exam like a ghost attending its own funeral.");
          st.stats.happiness = clamp(st.stats.happiness - 5);
        }
      } } },
      { label: "Sleep instead and trust yourself", fx: { stats: { health: 3, smarts: 1 }, emergent: { prudence: 5 }, feed: "\u{1F4DD} Eight hours and a calm morning. You knew more than you feared. You usually do." } },
      { label: "Bargain with the universe", fx: { stats: { happiness: 2 }, feed: "\u{1F4DD} Promises were made to several deities. Results were mixed. The promises were quietly retired." } }
    ] } }) },
    { id: "x_firstConcertTeen", i: 1, w: 3, minAge: 13, maxAge: 20, cd: 1e3, run: (s) => ({ event: { emoji: "\u{1F3A4}", title: "Tickets", text: `A band you love is playing near ${s.profile.city}. The tickets cost more than you have and less than it's worth.`, options: [
      { label: "Go, whatever it takes", fx: { money: -60, stats: { happiness: 12 }, emergent: { courage: 3 }, feed: "\u{1F3A4} You screamed until you had no voice for two days. Best money you never really had." } },
      { label: "Wait outside and listen through the wall", fx: { stats: { happiness: 6 }, feed: "\u{1F3A4} You and forty others in an alley, hearing it muffled and perfect. Free, and somehow more of a story." } },
      { label: "Stay home", fx: { stats: { happiness: -3 }, money: 0, feed: "\u{1F3A4} You listened to the album alone in your room. It was fine. It was not the same and you knew it." } }
    ] } }) }
  ];
  POOL.push(...XPOOL_A);
  var XPOOL_B = [
    { id: "x_flatmate", i: 1, w: 3, minAge: 18, maxAge: 45, cd: 900, run: (s) => ({ event: { emoji: "\u{1F3E0}", title: "The flatmate situation", text: pick(["Your flatmate has opinions about the washing-up rota, and has written them on the fridge.", "Someone has been eating your specifically labelled food. There are only three suspects and two of them are you at 2 a.m."]), options: [
      { label: "Call a house meeting", fx: { stats: { happiness: 2 }, emergent: { discipline: 4 }, feed: "\u{1F3E0} A rota was drawn. It survived eleven days, which is a house-meeting record." } },
      { label: "Passive-aggressive notes", fx: { stats: { happiness: -3 }, emergent: { kindness: -3 }, feed: "\u{1F3E0} The fridge became a wall of increasingly baroque notes. Nobody spoke aloud for a week." } },
      { label: "Move out", fx: { money: -400, stats: { happiness: 6 }, feed: "\u{1F3E0} New place, higher rent, total silence when you want it. Worth every extra coin." } }
    ] } }) },
    { id: "x_promotionOffer", i: 1, w: 4, minAge: 22, maxAge: 62, cd: 900, cond: (s) => !!s.career.job, run: (s) => ({ event: { emoji: "\u{1F4C8}", title: "A step up", text: `They're offering you more responsibility at ${s.career.job.title === "Founder" ? "your own company" : "work"} \u2014 more money, more hours, more of your evenings.`, options: [
      { label: "Take it", fx: { run: (st) => {
        st.career.job.salary = Math.round(st.career.job.salary * 1.3);
        st.career.job.title = "Senior " + st.career.job.title;
        st.stats.happiness = clamp(st.stats.happiness + 4);
        st.stats.health = clamp(st.stats.health - 4);
        push(st, `\u{1F4C8} Promoted to ${st.career.job.title}. The money is real. So are the emails at eleven at night.`);
      } } },
      { label: "Turn it down and keep your life", fx: { stats: { happiness: 7, health: 3 }, emergent: { selfAwareness: 6 }, feed: "\u{1F4C8} You said no, and meant it, and watched someone else take it. Your evenings remained your own. Nobody understood." } },
      { label: "Negotiate for less hours instead", fx: { run: (st) => {
        if (Math.random() < 0.45) {
          st.career.job.salary = Math.round(st.career.job.salary * 1.15);
          st.stats.happiness = clamp(st.stats.happiness + 8);
          push(st, "\u{1F4C8} You asked for a smaller title and a four-day week. They blinked, then agreed. You'd found the actual lever.");
        } else {
          st.stats.happiness = clamp(st.stats.happiness - 3);
          push(st, "\u{1F4C8} 'That's not how the ladder works,' they explained, about the ladder they built.");
        }
      } } }
    ] } }) },
    { id: "x_badBoss", i: 1, w: 3, minAge: 20, maxAge: 65, cd: 700, cond: (s) => !!s.career.job, run: (s) => ({ event: { emoji: "\u{1F624}", title: "Your boss again", text: pick([`${s.career.job.boss} took credit for your work in front of everyone.`, `${s.career.job.boss} sent a "quick question" at 10:40 p.m. It was neither.`, `${s.career.job.boss} has restructured your role without mentioning it to you.`]), options: [
      { label: "Push back, publicly", fx: { run: (st) => {
        if (Math.random() < 0.4) {
          st.career.job.perf = clamp((st.career.job.perf ?? 60) + 10);
          st.emergent.courage = clamp((st.emergent.courage ?? 40) + 8);
          st.stats.happiness = clamp(st.stats.happiness + 6);
          push(st, "\u{1F624} You said it in the room, calmly, with the receipts. The temperature changed permanently, in your favour.");
        } else {
          st.career.job.perf = clamp((st.career.job.perf ?? 60) - 12);
          st.stats.happiness = clamp(st.stats.happiness - 4);
          push(st, "\u{1F624} You said it in the room. It was noted. Not the way you'd hoped.");
        }
      } } },
      { label: "Document everything quietly", fx: { emergent: { prudence: 7 }, stats: { happiness: -2 }, feed: "\u{1F624} A folder, dated entries, saved messages. It changed nothing today and everything later." } },
      { label: "Let it go", fx: { stats: { happiness: -4 }, emergent: { discipline: 3 }, feed: "\u{1F624} You let it go the way you let a stone go into a pocket. It's still there. It has weight." } }
    ] } }) },
    { id: "x_windfall", i: 1, w: 2, minAge: 18, maxAge: 85, cd: 1600, run: (s) => {
      const amt = rnd(300, 2500);
      return { event: { emoji: "\u{1F4B0}", title: "Unexpected money", text: pick([`A tax rebate you'd written off. ${s.profile.curSym}${amt}, unearned and unbudgeted.`, `An old account nobody told you about, holding ${s.profile.curSym}${amt}.`, `A relative's small legacy: ${s.profile.curSym}${amt} and a note in handwriting you'd forgotten.`]), options: [
        { label: "Save it", fx: { money: +amt, emergent: { prudence: 6 }, feed: `\u{1F4B0} Straight into savings, untouched. Boring. Correct.` } },
        { label: "Spend it on something you'll remember", fx: { money: +Math.round(amt * 0.2), stats: { happiness: 12 }, feed: `\u{1F4B0} It's gone and you'd do it again. Some money is better converted into a story.` } },
        { label: "Give most of it away", fx: { money: +Math.round(amt * 0.25), emergent: { kindness: 10 }, stats: { happiness: 7 }, feed: `\u{1F4B0} You gave the bulk of it to someone who needed it more, and told nobody.` } }
      ] } };
    } },
    { id: "x_scamCall", i: 1, w: 3, minAge: 20, maxAge: 95, cd: 800, cond: (s) => yearOf(s) >= 1985, run: (s) => ({ event: { emoji: "\u260E\uFE0F", title: "Suspicious call", text: yearOf(s) >= 2010 ? "A voice claiming to be your bank, very calm, very urgent, needing just one code to secure your account." : "A caller offering an investment opportunity that closes today and cannot be discussed with anyone else.", options: [
      { label: "Hang up immediately", fx: { emergent: { prudence: 6 }, stats: { happiness: 2 }, feed: "\u260E\uFE0F You hung up mid-sentence. Nothing happened, which was the entire point." } },
      { label: "Play along to waste their time", fx: { stats: { happiness: 6 }, emergent: { courage: 2 }, feed: "\u260E\uFE0F Forty minutes of increasingly baroque nonsense. They hung up on you, furious. A public service." } },
      { label: "Give them the code", fx: { run: (st) => {
        const loss = Math.min(st.money, rnd(200, 1400));
        st.money -= loss;
        st.stats.happiness = clamp(st.stats.happiness - 10);
        push(st, `\u260E\uFE0F It was a scam. ${st.profile.curSym}${loss} gone before you'd put the phone down. The bank was sympathetic and unhelpful in equal measure.`);
      } } }
    ] } }) },
    { id: "x_neighborDispute", i: 1, w: 3, minAge: 20, maxAge: 90, cd: 900, run: (s) => ({ event: { emoji: "\u{1F6A7}", title: "Next door", text: pick(["The neighbour's building work starts at six and involves a machine that sounds like grief.", "Your neighbour's tree has decided your garden is now its garden.", "There is a dispute about a fence. There is always a dispute about a fence."]), options: [
      { label: "Talk to them face to face", fx: { run: (st) => {
        if (Math.random() < 0.6) {
          st.stats.happiness = clamp(st.stats.happiness + 5);
          st.emergent.kindness = clamp((st.emergent.kindness ?? 50) + 4);
          push(st, "\u{1F6A7} A cup of tea and ten minutes. It turns out they had no idea. Solved, and now you wave.");
        } else {
          st.stats.happiness = clamp(st.stats.happiness - 5);
          push(st, "\u{1F6A7} They were rude in a way that was almost impressive. This will now last years.");
        }
      } } },
      { label: "Report it officially", fx: { stats: { happiness: -2 }, emergent: { prudence: 4 }, feed: "\u{1F6A7} Forms, a case number, and a neighbour who now knows exactly who filed them." } },
      { label: "Endure it", fx: { stats: { happiness: -5, health: -2 }, feed: "\u{1F6A7} You put up with it and complained only to people who couldn't help. The standard approach." } }
    ] } }) },
    { id: "x_carTrouble", i: 1, w: 3, minAge: 18, maxAge: 85, cd: 800, cond: (s) => !!s.flags.license, run: (s) => ({ event: { emoji: "\u{1F699}", title: "The car has opinions", text: pick(["A new noise. Rhythmic. Expensive-sounding.", "It started fine yesterday. Today it makes a sound like a cough and refuses to commit."]), options: [
      { label: `Full repair (${s.profile.curSym}500)`, cond: (st) => st.money >= 500, fx: { money: -500, stats: { happiness: 3 }, feed: "\u{1F699} Fixed properly. It drives like a car again, which you had begun to consider a luxury." } },
      { label: "Cheap fix and hope", fx: { money: -90, run: (st) => {
        if (Math.random() < 0.5) push(st, "\u{1F699} The cheap fix held. It has held for years. Nobody knows why.");
        else {
          st.money -= 300;
          st.stats.happiness = clamp(st.stats.happiness - 6);
          push(st, "\u{1F699} The cheap fix lasted a fortnight and then cost triple to undo.");
        }
      } } },
      { label: "Learn to fix it yourself", fx: { stats: { smarts: 4, happiness: 4 }, subj: { tech: 6 }, emergent: { discipline: 5 }, feed: "\u{1F699} Two weekends, one borrowed manual, permanently blackened fingernails. It runs. You did that." } }
    ] } }) },
    { id: "x_movingCity", i: 1, w: 2, minAge: 20, maxAge: 60, cd: 2e3, run: (s) => {
      const cities = COUNTRIES[s.profile.country].cities.filter((c) => c !== s.profile.city);
      const to = pick(cities.length ? cities : [s.profile.city]);
      return { event: { emoji: "\u{1F4E6}", title: "A reason to leave", text: `Something's come up in ${to} \u2014 work, a person, or just the feeling that ${s.profile.city} has run out of new corners.`, options: [
        { label: `Move to ${to}`, fx: { run: (st) => {
          st.profile.city = to;
          st.money = Math.max(0, st.money - 300);
          st.stats.happiness = clamp(st.stats.happiness + 8);
          Object.values(st.friends).forEach((f) => {
            if (!f.pet) f.rel = clamp(f.rel - 8);
          });
          push(st, `\u{1F4E6} You moved to ${to}. Boxes, a new bus route, the specific loneliness of the first three weeks \u2014 then it becomes home without announcing it.`);
        } } },
        { label: "Visit first, decide later", fx: { money: -80, stats: { happiness: 3 }, emergent: { prudence: 4 }, feed: "\u{1F4E6} A weekend of walking unfamiliar streets pretending to live there. You went home undecided, which was itself an answer." } },
        { label: "Stay put", fx: { stats: { happiness: 2 }, feed: "\u{1F4E6} You stayed. Your street, your people, the shop that knows your order. There are worse reasons." } }
      ] } };
    } },
    { id: "x_lostFriend", i: 1, w: 3, minAge: 22, maxAge: 90, cd: 1100, cond: (s) => Object.values(s.friends).some((f) => !f.pet && f.rel < 55), run: (s) => {
      const e = Object.entries(s.friends).filter(([, f2]) => !f2.pet && f2.rel < 55);
      const [k, f] = pick(e);
      return { event: { emoji: "\u{1FAE5}", title: "Drifting", text: `You and ${f.name} haven't spoken properly in a long time. Not a falling out \u2014 just the slow physics of separate lives.`, options: [
        { label: "Call them out of the blue", fx: { run: (st) => {
          const q = st.friends[k];
          if (!q) return;
          if (Math.random() < 0.7) {
            q.rel = clamp(q.rel + 18);
            st.stats.happiness = clamp(st.stats.happiness + 8);
            push(st, `\u{1FAE5} You called ${q.name} with no occasion. Three hours later you were still talking. Nothing had been lost \u2014 it had just been waiting.`);
          } else {
            q.rel = clamp(q.rel + 3);
            st.stats.happiness = clamp(st.stats.happiness - 3);
            push(st, `\u{1FAE5} You called ${q.name}. It was warm and polite and slightly effortful, and you both said "we should do this more" knowing.`);
          }
        } } },
        { label: "Let it be what it is", fx: { stats: { happiness: -3 }, emergent: { selfAwareness: 5 }, feed: "\u{1FAE5} Some friendships are seasons, not fixtures. You let it be a season without resenting the weather." } },
        { label: "Send one photo, no message", fx: { run: (st) => {
          const q = st.friends[k];
          if (q) {
            q.rel = clamp(q.rel + 9);
            push(st, `\u{1FAE5} An old photo, no caption. ${q.name} replied within a minute with a single word in caps. That was the whole conversation and it was enough.`);
          }
          st.stats.happiness = clamp(st.stats.happiness + 5);
        } } }
      ] } };
    } },
    { id: "x_volunteer", i: 1, w: 3, minAge: 16, maxAge: 90, cd: 900, run: (s) => ({ event: { emoji: "\u{1F932}", title: "They need hands", text: pick(["A local place needs volunteers this season \u2014 nothing glamorous, mostly carrying things and being reliable.", "A crisis line is training new people. It's four evenings and a lot of listening."]), options: [
      { label: "Sign up properly", fx: { emergent: { kindness: 10, discipline: 4 }, stats: { happiness: 7 }, run: (st) => {
        st.flags.community = true;
        push(st, "\u{1F932} You went every week. Unshowy, unpaid, and one of the few things you'd say you were proud of without hedging.");
      } } },
      { label: "Help once and see", fx: { emergent: { kindness: 4 }, stats: { happiness: 3 }, feed: "\u{1F932} You did one shift. It was harder and better than expected. You meant to go back." } },
      { label: "Donate instead", fx: { money: -70, emergent: { kindness: 5 }, feed: "\u{1F932} Money instead of hours. It counts. It counts differently, and you knew the difference." } }
    ] } }) },
    { id: "x_therapyStart", i: 1, w: 3, minAge: 18, maxAge: 80, cd: 1300, cond: (s) => s.stats.happiness < 55 && yearOf(s) >= 1975, run: (s) => ({ event: { emoji: "\u{1F6CB}", title: "Maybe talk to someone", text: pick(["Someone suggests therapy, carefully, the way people do when they've been rehearsing it.", "You catch yourself explaining, again, that you're fine. The word has started sounding foreign."]), options: [
      { label: "Book the appointment", fx: { money: -careCost(s, 250), stats: { happiness: 9 }, emergent: { selfAwareness: 10 }, feed: "\u{1F6CB} Fifty minutes a week of saying true things out loud. Slow, unspectacular, and it changed the shape of everything." } },
      { label: "Try, then quit after two sessions", fx: { money: -careCost(s, 90), stats: { happiness: 2 }, emergent: { selfAwareness: 3 }, feed: "\u{1F6CB} Two sessions and then a diary that filled up conveniently. You'd come back to it years later and wish you hadn't stopped." } },
      { label: "Not for you", fx: { stats: { happiness: -2 }, feed: "\u{1F6CB} You said you'd handle it yourself. Sometimes people do. It's a longer road with fewer signposts." } }
    ] } }) },
    { id: "x_bigPurchase", i: 1, w: 3, minAge: 20, maxAge: 75, cd: 1200, cond: (s) => s.money > 900, run: (s) => ({ event: { emoji: "\u{1F6D2}", title: "The thing you've wanted", text: pick(["You've been looking at it for months. You can, technically, afford it.", "It's expensive and unnecessary and you have opened the page eleven times this week."]), options: [
      { label: "Buy it", fx: { money: -700, stats: { happiness: 11 }, feed: "\u{1F6D2} Bought. The guilt lasted an afternoon; the pleasure lasted years. Occasionally the maths works out." } },
      { label: "Sleep on it", fx: { run: (st) => {
        if (Math.random() < 0.5) {
          st.money -= 700;
          st.stats.happiness = clamp(st.stats.happiness + 9);
          push(st, "\u{1F6D2} You slept on it and bought it anyway, with less guilt. The best of both.");
        } else {
          st.emergent.prudence = clamp((st.emergent.prudence ?? 50) + 6);
          st.stats.happiness = clamp(st.stats.happiness + 2);
          push(st, "\u{1F6D2} You slept on it and the wanting quietly evaporated. That's most wanting, it turns out.");
        }
      } } },
      { label: "Buy a cheaper version", fx: { money: -180, stats: { happiness: 4 }, emergent: { prudence: 4 }, feed: "\u{1F6D2} The budget version. Perfectly fine. You thought about the real one for a while, then stopped." } }
    ] } }) }
  ];
  POOL.push(...XPOOL_B);
  var XPOOL_C = [
    { id: "x_firstPride", i: 1, w: 3, minAge: 15, maxAge: 80, cd: 1400, cond: (s) => isOutQueer(s) && yearOf(s) >= 1970 && !s.flags.wentPride, run: (s) => {
      const era = localAcceptance(s);
      return { event: { emoji: "\u{1F3F3}\uFE0F\u200D\u{1F308}", title: "Pride", text: era < 25 ? `There's something happening in ${s.profile.city} \u2014 small, watched, half-protest. Going would mean being counted.` : `Pride is this weekend. Whole streets of it.`, options: [
        { label: "Go, and be counted", fx: { run: (st) => {
          st.flags.wentPride = true;
          st.emergent.courage = clamp((st.emergent.courage ?? 40) + 10);
          st.stats.happiness = clamp(st.stats.happiness + (era < 25 ? 14 : 11));
          if (era < 25 && Math.random() < 0.3) {
            st.stats.health = clamp(st.stats.health - 6);
            push(st, "\u{1F3F3}\uFE0F\u200D\u{1F308} You went. There were more police than marchers and someone threw something. You linked arms with a stranger and did not run. You have never felt more frightened or more real.");
          } else push(st, "\u{1F3F3}\uFE0F\u200D\u{1F308} You went. Thousands of people who did not have to explain themselves to each other. You cried behind your sunglasses at the sheer arithmetic of it.");
        } } },
        { label: "Go, but stay at the edges", fx: { run: (st) => {
          st.flags.wentPride = true;
          st.stats.happiness = clamp(st.stats.happiness + 6);
          st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) + 5);
          push(st, "\u{1F3F3}\uFE0F\u200D\u{1F308} You watched from a side street with your hood up, and still went home changed. Some doors you open a crack first.");
        } } },
        { label: "Not this year", fx: { stats: { happiness: -2 }, feed: "\u{1F3F3}\uFE0F\u200D\u{1F308} You stayed home and followed it from a distance, telling yourself next year. Next year is a real place; some people get there." } }
      ] } };
    } },
    { id: "x_queerElder", i: 1, w: 3, minAge: 16, maxAge: 60, cd: 1600, cond: (s) => isOutQueer(s), run: (s) => ({ event: { emoji: "\u{1F570}", title: "Someone who went first", text: pick(["An older queer person at the bar starts talking, and you realise they lived through the years you've only read about.", "A woman in her seventies tells you, offhand, about the friend she lost in the eighties and the funeral she wasn't allowed to attend."]), options: [
      { label: "Listen for hours", fx: { stats: { happiness: 6, smarts: 3 }, emergent: { selfAwareness: 10 }, feed: "\u{1F570} You listened until closing. Everything you have was fought for by people whose names you'll never learn. It rearranged something in you." } },
      { label: "Ask how they survived it", fx: { emergent: { courage: 8, selfAwareness: 6 }, stats: { happiness: 4 }, feed: "\u{1F570} 'Stubbornly,' they said, 'and with other people.' You've thought about that answer ever since." } },
      { label: "Buy them a drink and change the subject", fx: { emergent: { kindness: 5 }, stats: { happiness: 3 }, feed: "\u{1F570} Some stories cost the teller. You bought the drink and talked about football instead, and they seemed grateful." } }
    ] } }) },
    { id: "x_chosenFamily", i: 1, w: 3, minAge: 18, maxAge: 90, cd: 1200, cond: (s) => isOutQueer(s) && Object.keys(s.friends).length >= 2, run: (s) => ({ event: { emoji: "\u{1F372}", title: "Chosen family dinner", text: pick(["Someone's flat, too many chairs, a table extended with an ironing board. Everyone here found each other on purpose.", "The annual orphans' dinner \u2014 for everyone whose actual family made the holidays impossible."]), options: [
      { label: "Host it yourself next time", fx: { run: (st) => {
        Object.values(st.friends).forEach((f) => {
          if (!f.pet) f.rel = clamp(f.rel + 6);
        });
        st.stats.happiness = clamp(st.stats.happiness + 10);
        st.money -= 60;
        push(st, "\u{1F372} You hosted. Too much food, mismatched plates, someone's ex behaving beautifully. This is the family that answers the phone.");
      } } },
      { label: "Bring the worst dish and the best stories", fx: { stats: { happiness: 8 }, emergent: { kindness: 4 }, feed: "\u{1F372} Your contribution was structurally unsound and universally mocked. You laughed until your face hurt." } },
      { label: "Skip it \u2014 hard year", fx: { stats: { happiness: -4 }, run: (st) => {
        const f = Object.values(st.friends).find((x) => !x.pet);
        if (f) push(st, `\u{1F372} You couldn't face it. ${f.name} dropped leftovers at your door with a note that said 'no pressure, just food.' You ate it standing up and cried.`);
      } } }
    ] } }) },
    { id: "x_mirrorMoment", i: 1, w: 3, minAge: 14, maxAge: 80, cd: 1e3, cond: (s) => s.discovered.gender && isQueerG(s), run: (s) => ({ event: { emoji: "\u{1FA9E}", title: "The mirror", text: pick(["You catch your reflection unexpectedly \u2014 a shop window, a dark train carriage \u2014 and for a second you see yourself as a stranger would.", "Getting ready, you stop and just look for longer than usual."]), options: [
      { label: "Let yourself like what you see", fx: { stats: { happiness: 9, looks: 2 }, emergent: { selfAwareness: 6 }, feed: "\u{1FA9E} For once you didn't audit it. You just looked, and it was you, and that was fine. Rarer and bigger than it sounds." } },
      { label: "Catalogue everything wrong", fx: { stats: { happiness: -7 }, feed: "\u{1FA9E} You went feature by feature like a hostile inspector. Nothing was gained. You know that, and did it anyway." } },
      { label: "Take a photo of yourself", fx: { stats: { happiness: 5 }, emergent: { selfAwareness: 4 }, feed: "\u{1FA9E} A photo, kept privately, from a day you felt like yourself. Evidence for the days you won't." } }
    ] } }) },
    { id: "x_partnerMilestone", i: 1, w: 3, minAge: 18, maxAge: 90, cd: 900, cond: (s) => activePartners(s).some(([, p]) => p.rel > 60), run: (s) => {
      const [k, p] = partnerPick(s, (q) => q.rel > 60);
      return { event: { emoji: "\u{1F511}", title: "A bigger step", text: pick([`${p.name} leaves a toothbrush. Then a drawer's worth. Then the question arrives without being asked.`, `You and ${p.name} have been spending every night at one flat or the other. One of you is paying rent on storage.`]), options: [
        { label: "Move in together", fx: { run: (st) => {
          st.flags.cohabiting = true;
          const q = st.romance[k];
          q.rel = clamp(q.rel + 12);
          q.status = q.status === "dating" ? "serious" : q.status;
          st.stats.happiness = clamp(st.stats.happiness + 10);
          st.money -= 200;
          push(st, `\u{1F511} You and ${q.name} moved in together. Two sets of everything, one very difficult conversation about a sofa, and the daily astonishment of them just being there.`);
        } } },
        { label: "Not yet \u2014 keep your own place", fx: { run: (st) => {
          const q = st.romance[k];
          q.rel = clamp(q.rel - 5);
          st.stats.happiness = clamp(st.stats.happiness + 2);
          st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) + 4);
          push(st, `\u{1F511} You said not yet, and meant it kindly. ${q.name} took it well on the surface. You both heard the surface.`);
        } } },
        { label: "Suggest a place that's new to you both", fx: { run: (st) => {
          st.flags.cohabiting = true;
          const q = st.romance[k];
          q.rel = clamp(q.rel + 16);
          st.money -= 500;
          st.stats.happiness = clamp(st.stats.happiness + 12);
          push(st, `\u{1F511} Neither of your flats \u2014 a third place, chosen together, with nobody's ghosts in it. Best decision either of you made that year.`);
        } } }
      ] } };
    } },
    { id: "x_argument", i: 1, w: 3, minAge: 16, maxAge: 90, cd: 1100, cond: (s) => activePartners(s).length > 0, run: (s) => {
      const pk = partnerPick(s, () => true);
      if (!pk) return { auto: [] };
      const [k, p] = pk;
      return { event: { emoji: "\u26A1", title: "The argument", text: pick([`It started about the dishes and is now about something from four years ago.`, `Neither of you can remember how it started. Both of you can remember exactly what was said.`, `${p.name} said the thing they know not to say. You said the thing you know not to say, faster.`]), options: [
        { label: "Apologise first", fx: { run: (st) => {
          const q = st.romance[k];
          q.rel = clamp(q.rel + 10);
          st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) + 6);
          st.stats.happiness = clamp(st.stats.happiness + 4);
          push(st, `\u26A1 You went first. It cost nothing and fixed most of it. ${q.name} apologised thirty seconds later, badly, which counted.`);
        } } },
        { label: "Win the argument", fx: { run: (st) => {
          const q = st.romance[k];
          q.rel = clamp(q.rel - 12);
          st.stats.happiness = clamp(st.stats.happiness - 5);
          push(st, `\u26A1 You won. Comprehensively. ${q.name} went quiet in the way that isn't agreement, and the win sat in the flat for days like furniture.`);
        } } },
        { label: "Take a walk and come back", fx: { run: (st) => {
          const q = st.romance[k];
          q.rel = clamp(q.rel + 6);
          st.emergent.prudence = clamp((st.emergent.prudence ?? 50) + 6);
          push(st, `\u26A1 You walked around the block twice. By the time you got back, both of you had lost interest in being right, which is where the actual conversation started.`);
        } } }
      ] } };
    } },
    { id: "x_parentAges", i: 1, w: 3, minAge: 30, maxAge: 75, cd: 1100, cond: (s) => s.family.mom.rel > 15 || s.family.dad.rel > 15, run: (s) => {
      const key = s.family.mom.rel >= s.family.dad.rel ? "mom" : "dad";
      const p = s.family[key];
      return { event: { emoji: "\u{1F9D3}", title: "They're getting older", text: pick([`${p.name} needed help with something they'd have done alone last year, and didn't mention it until you noticed.`, `You caught yourself repeating things to ${p.name} at a louder volume. Neither of you commented.`]), options: [
        { label: "Start helping regularly", fx: { run: (st) => {
          st.family[key].rel = clamp(st.family[key].rel + 14);
          st.stats.happiness = clamp(st.stats.happiness + 3);
          st.stats.health = clamp(st.stats.health - 2);
          push(st, `\u{1F9D3} Weekly visits, shopping, the small administration of another person's life. Tiring, and time you'll be very glad you spent.`);
        } } },
        { label: "Arrange proper help", fx: { money: -Math.max(80, careCost(s, 400)), run: (st) => {
          st.family[key].rel = clamp(st.family[key].rel + 7);
          push(st, `\u{1F9D3} You arranged help and paid for it. Sensible, and it left a small guilt you couldn't argue away with logic.`);
        } } },
        { label: "Not yet \u2014 they'd hate the fuss", fx: { stats: { happiness: -3 }, run: (st) => {
          push(st, `\u{1F9D3} ${st.family[key].name} insisted they were fine, and you let them, because insisting back would have cost them something. You watched more closely after that.`);
        } } }
      ] } };
    } },
    { id: "x_regret", i: 1, w: 3, minAge: 40, maxAge: 95, cd: 1400, run: (s) => ({ event: { emoji: "\u{1F342}", title: "The road not taken", text: pick(["A song, a smell, a name in the news \u2014 and suddenly you're standing in a life you didn't choose.", "You hear that someone you knew did the thing you almost did."]), options: [
      { label: "Let yourself feel it properly", fx: { stats: { happiness: -4 }, emergent: { selfAwareness: 10 }, feed: "\u{1F342} You sat with it for an evening instead of changing the subject. It hurt precisely, and then it was smaller." } },
      { label: "Do something about it now", fx: { stats: { happiness: 8 }, emergent: { courage: 8 }, feed: "\u{1F342} You made one phone call, or one booking, or one apology. Late is a real category. Too late is a smaller one than people think." } },
      { label: "Count what you did get", fx: { stats: { happiness: 6 }, emergent: { selfAwareness: 6 }, feed: "\u{1F342} You listed what this life gave you that the other one couldn't have. It was a long list. You'd never written it down before." } }
    ] } }) },
    { id: "x_lateBloom", i: 1, w: 3, minAge: 45, maxAge: 90, cd: 1500, run: (s) => ({ event: { emoji: "\u{1F331}", title: "Starting something new", text: pick(["A class, an instrument, a language \u2014 the kind of thing people say you're too old to begin.", "You've been watching other people do it and calling it 'not for me' for about a decade."]), options: [
      { label: "Begin, badly, anyway", fx: { stats: { happiness: 10, smarts: 4 }, emergent: { courage: 8, discipline: 5 }, run: (st) => {
        const k = pick(["music", "lang", "arts", "tech"]);
        if (st.education.subjects[k] !== void 0) st.education.subjects[k] = clamp(st.education.subjects[k] + 10);
        push(st, "\u{1F331} You were the worst person in the room and you kept going back. Six months later you weren't. That's the whole trick, and almost nobody does it.");
      } } },
      { label: "Buy all the equipment first", fx: { money: -250, stats: { happiness: 4 }, feed: "\u{1F331} Beautiful gear, largely untouched. It sat in the corner as a monument to intention. You did use it, occasionally, and enjoyed it every time." } },
      { label: "Decide it's too late", fx: { stats: { happiness: -5 }, feed: "\u{1F331} You did the arithmetic of years and talked yourself out of it. The arithmetic was wrong; it usually is." } }
    ] } }) },
    { id: "x_legacy", i: 1, w: 3, minAge: 55, maxAge: 100, cd: 1600, run: (s) => ({ event: { emoji: "\u{1F4DC}", title: "What gets left", text: pick(["Sorting a cupboard, you find things that will mean nothing to anyone but you.", "Someone asks you to write down the family stories before they're gone. You are, you realise, the one who remembers."]), options: [
      { label: "Write it all down", fx: { stats: { happiness: 9, smarts: 2 }, emergent: { selfAwareness: 8 }, run: (st) => {
        push(st, `\u{1F4DC} You wrote it out \u2014 the names, the arguments, the recipes, the two things nobody ever admitted. ${Object.keys(st.children || {}).length ? "Your children will read it and hear your voice." : "Somebody will read it and know you were here."}`);
      } } },
      { label: "Record yourself telling it", fx: { stats: { happiness: 8 }, emergent: { kindness: 5 }, feed: "\u{1F4DC} Hours of tape, your actual voice, laughing halfway through the good bits. The most valuable object in the house." } },
      { label: "Throw most of it away", fx: { stats: { happiness: 3 }, emergent: { prudence: 5 }, feed: "\u{1F4DC} You binned the bulk of it and kept six things. Anyone left behind will thank you, and the six things say plenty." } }
    ] } }) },
    { id: "x_grandchild", i: 1, w: 3, minAge: 50, maxAge: 100, cd: 1400, cond: (s) => Object.values(s.children || {}).some((c) => (s.ageDays - c.born) / 365 > 24), run: (s) => {
      const c = pick(Object.values(s.children).filter((x) => (s.ageDays - x.born) / 365 > 24));
      return { event: { emoji: "\u{1F476}", title: "One generation further", text: `${c.name} has news. You're going to be a grandparent \u2014 a word that lands strangely, then perfectly.`, options: [
        { label: "Be the grandparent you wanted", fx: { stats: { happiness: 14 }, emergent: { kindness: 8 }, feed: "\u{1F476} You spoil them relentlessly and hand them back. You're better at this than you were at parenting, and you know exactly why, and it aches a little." } },
        { label: "Offer real practical help", fx: { money: -300, stats: { happiness: 10, health: -3 }, feed: "\u{1F476} Nights, nappies, and a bank transfer nobody asked for. Being needed at this age is its own medicine." } },
        { label: "Keep a respectful distance", fx: { stats: { happiness: 5 }, emergent: { selfAwareness: 5 }, feed: "\u{1F476} You waited to be invited rather than assuming. It was noticed, and it made you welcome everywhere." } }
      ] } };
    } },
    { id: "x_reunion", i: 1, w: 3, minAge: 28, maxAge: 80, cd: 1500, run: (s) => ({ event: { emoji: "\u{1F39F}", title: "The reunion", text: pick(["A school reunion invitation arrives. Everyone will have become someone.", "Someone's organised a get-together of people you haven't seen since you were entirely different."]), options: [
      { label: "Go and be exactly who you are now", fx: { run: (st) => {
        st.stats.happiness = clamp(st.stats.happiness + (isOutQueer(st) && localAcceptance(st) > 45 ? 11 : 6));
        st.emergent.courage = clamp((st.emergent.courage ?? 40) + 6);
        push(st, isOutQueer(st) ? "\u{1F39F} You walked in as yourself \u2014 no editing, no pronoun gymnastics. Two people were awkward. Everyone else was delighted. The relief was physical." : "\u{1F39F} You went, and it was funny and strange and warmer than expected. Everyone had aged except, obviously, you.");
      } } },
      { label: "Go and perform a better version", fx: { stats: { happiness: -3, looks: 2 }, feed: "\u{1F39F} You gave them the highlight reel. They believed it. You drove home feeling oddly lonelier than when you set out." } },
      { label: "Don't go", fx: { stats: { happiness: 2 }, emergent: { selfAwareness: 4 }, feed: "\u{1F39F} You skipped it without guilt. The people you actually miss, you already talk to." } }
    ] } }) }
  ];
  POOL.push(...XPOOL_C);
  function makeSiblings(birthYear, country, sex) {
    const out = {};
    const n = pick([0, 1, 1, 1, 2, 2, 3]);
    const era = eraAcceptance(birthYear + 14);
    for (let i = 0; i < n; i++) {
      const g = pick(["m", "f", "f", "m"]);
      const older = Math.random() < 0.5;
      const gap = rnd(1, 7) * (older ? 1 : -1);
      const nm = pick(nameList(country, g));
      if (Object.values(out).some((x) => x.name === nm)) continue;
      out["sib" + (i + 1)] = {
        ...makePerson(
          nm,
          older ? g === "m" ? "Older brother" : "Older sister" : g === "m" ? "Younger brother" : "Younger sister",
          { rel: rnd(45, 88), acceptance: clamp(era + rnd(-15, 40)), politics: clamp(era + rnd(-25, 30)) }
        ),
        g: g === "m" ? "M" : "F",
        ageGap: gap,
        kids: 0
      };
    }
    return out;
  }
  function makeRelatives(birthYear, country) {
    const out = {};
    const era = eraAcceptance(birthYear + 14);
    if (Math.random() < 0.85) out.gran = { ...makePerson(pick(nameList(country, "f")), "Grandmother", { rel: rnd(60, 92), acceptance: clamp(era - rnd(5, 30)), politics: clamp(era - rnd(10, 35)) }), g: "F", elder: 1 };
    if (Math.random() < 0.6) out.gramp = { ...makePerson(pick(nameList(country, "m")), "Grandfather", { rel: rnd(52, 88), acceptance: clamp(era - rnd(10, 40)), politics: clamp(era - rnd(15, 40)) }), g: "M", elder: 1 };
    if (Math.random() < 0.75) {
      const g = pick(["f", "m"]);
      const cool = Math.random() < 0.45;
      out.aunt = { ...makePerson(pick(nameList(country, g)), g === "f" ? "Aunt" : "Uncle", { rel: rnd(45, 80), acceptance: cool ? clamp(era + rnd(20, 55)) : clamp(era + rnd(-25, 15)), politics: clamp(era + rnd(-20, 35)) }), g: g === "f" ? "F" : "M", cool };
    }
    if (Math.random() < 0.55) {
      const g = pick(["f", "m"]);
      out.cousin = { ...makePerson(pick(nameList(country, g)), "Cousin", { rel: rnd(40, 78), acceptance: clamp(era + rnd(-10, 45)), politics: clamp(era + rnd(-15, 40)) }), g: g === "f" ? "F" : "M" };
    }
    return out;
  }
  function sibAgeLabel(s, p) {
    const y = ageYears(s) + (p.ageGap || 0);
    return `${p.role}, ${Math.max(0, y)}`;
  }
  var FAMILY_POOL = [
    { id: "sibRivalry", i: 1, w: 3, minAge: 6, maxAge: 25, cd: 700, cond: (s) => Object.keys(s.family).some((k) => k.startsWith("sib")), run: (s) => {
      const k = pick(Object.keys(s.family).filter((x) => x.startsWith("sib")));
      const p = s.family[k];
      return { event: { emoji: "\u{1F94A}", title: `You and ${p.name}`, text: pick([
        `${p.name} has been held up as the example again. You were in the room when it happened.`,
        `A fight with ${p.name} that started over nothing and is now, somehow, about who was loved more.`,
        `${p.name} borrowed the thing without asking. Again. The thing is not the point and both of you know it.`
      ]), options: [
        { label: "Have it out properly", fx: { run: (st) => {
          const q = st.family[k];
          if (Math.random() < 0.55) {
            q.rel = clamp(q.rel + 12);
            st.stats.happiness = clamp(st.stats.happiness + 5);
            push(st, `\u{1F94A} You said the real thing. ${q.name} said theirs. You ended up laughing on the floor at 1 a.m. \u2014 closer than before.`);
          } else {
            q.rel = clamp(q.rel - 12);
            st.stats.happiness = clamp(st.stats.happiness - 5);
            push(st, `\u{1F94A} It escalated. Doors, volume, a sentence you'd take back. Weeks of careful politeness followed.`);
          }
        } } },
        { label: "Let them win this one", fx: { run: (st) => {
          const q = st.family[k];
          q.rel = clamp(q.rel + 5);
          st.emergent.prudence = clamp((st.emergent.prudence ?? 50) + 4);
          push(st, `\u{1F94A} You dropped it. ${q.name} noticed, and didn't say so, and was different with you for a week in a good way.`);
        } } },
        { label: "Keep score silently", fx: { emergent: { prudence: 2, kindness: -3 }, stats: { happiness: -3 }, run: (st) => {
          st.family[k].rel = clamp(st.family[k].rel - 4);
          push(st, `\u{1F94A} You added it to the ledger. The ledger is long and nobody else can read it.`);
        } } }
      ] } };
    } },
    { id: "sibAlly", i: 1, w: 3, minAge: 12, maxAge: 80, cd: 900, cond: (s) => Object.keys(s.family).some((k) => k.startsWith("sib") && s.family[k].rel > 55), run: (s) => {
      const k = pick(Object.keys(s.family).filter((x) => x.startsWith("sib") && s.family[x].rel > 55));
      const p = s.family[k];
      const queer = isOutQueer(s) && !s.outTo[k];
      return { event: {
        emoji: "\u{1F91D}",
        title: `${p.name} covers for you`,
        text: queer ? `${p.name} has worked something out about you. They haven't said what. What they said was: "If you ever need to not be home, you can be at mine."` : pick([`${p.name} took the blame for something that was entirely yours.`, `${p.name} rang to warn you about the mood at home before you walked into it.`]),
        options: [
          ...queer ? [{ label: "Tell them the truth now", fx: { run: (st) => {
            st.outTo[k] = true;
            const q = st.family[k];
            if (!q.known.includes("acceptance")) q.known.push("acceptance");
            st.pending = comeOutReact(st, "family", k, 10, "sideways").pending;
          } } }] : [],
          { label: "Thank them properly", fx: { run: (st) => {
            st.family[k].rel = clamp(st.family[k].rel + 10);
            st.stats.happiness = clamp(st.stats.happiness + 6);
            push(st, `\u{1F91D} You said it out loud instead of assuming they knew. ${st.family[k].name} shrugged it off and went pink.`);
          } } },
          { label: "Owe them one", fx: { run: (st) => {
            st.family[k].rel = clamp(st.family[k].rel + 5);
            push(st, `\u{1F91D} An unspoken debt, filed on both sides. This is how siblings work.`);
          } } }
        ]
      } };
    } },
    { id: "nieceBorn", i: 1, w: 3, minAge: 20, maxAge: 70, cd: 1100, cond: (s) => Object.keys(s.family).some((k) => k.startsWith("sib") && ageYears(s) + (s.family[k].ageGap || 0) > 22 && (s.family[k].kids || 0) < 3), run: (s) => {
      const k = pick(Object.keys(s.family).filter((x) => x.startsWith("sib") && ageYears(s) + (s.family[x].ageGap || 0) > 22 && (s.family[x].kids || 0) < 3));
      const p = s.family[k];
      const g = pick(["m", "f"]);
      const nm = candidateName(s, g === "m" ? "M" : "F");
      return { event: { emoji: "\u{1F37C}", title: "You're an aunt/uncle", text: `${p.name} has had a baby \u2014 ${nm}. There is a photo, and it looks, frankly, like a very small furious potato, and you love it instantly.`, options: [
        { label: "Be the fun one", fx: { run: (st) => {
          st.family[k].kids = (st.family[k].kids || 0) + 1;
          if (!st.relatives) st.relatives = {};
          st.relatives["nib" + Object.keys(st.relatives).length] = { ...makePerson(nm, g === "m" ? "Nephew" : "Niece", { rel: rnd(70, 90) }), g: g === "m" ? "M" : "F", born: st.ageDays };
          st.family[k].rel = clamp(st.family[k].rel + 8);
          st.stats.happiness = clamp(st.stats.happiness + 9);
          push(st, `\u{1F37C} ${nm} is here. You have appointed yourself the one who brings loud presents and gives them back.`);
        } } },
        { label: "Show up with practical help", fx: { run: (st) => {
          st.family[k].kids = (st.family[k].kids || 0) + 1;
          if (!st.relatives) st.relatives = {};
          st.relatives["nib" + Object.keys(st.relatives).length] = { ...makePerson(nm, g === "m" ? "Nephew" : "Niece", { rel: rnd(60, 85) }), g: g === "m" ? "M" : "F", born: st.ageDays };
          st.family[k].rel = clamp(st.family[k].rel + 14);
          st.money -= 100;
          st.emergent.kindness = clamp((st.emergent.kindness ?? 50) + 6);
          push(st, `\u{1F37C} You did three loads of laundry and held ${nm} while ${st.family[k].name} slept for four uninterrupted hours. They have never forgotten it.`);
        } } },
        { label: "Keep your distance for now", fx: { run: (st) => {
          st.family[k].kids = (st.family[k].kids || 0) + 1;
          if (!st.relatives) st.relatives = {};
          st.relatives["nib" + Object.keys(st.relatives).length] = { ...makePerson(nm, g === "m" ? "Nephew" : "Niece", { rel: rnd(35, 55) }), g: g === "m" ? "M" : "F", born: st.ageDays };
          push(st, `\u{1F37C} You sent a card and a gift and stayed out of the chaos. Perfectly reasonable. Slightly noted.`);
        } } }
      ] } };
    } },
    { id: "coolAunt", i: 1, w: 3, minAge: 13, maxAge: 60, cd: 1200, cond: (s) => s.relatives && s.relatives.aunt && s.relatives.aunt.cool && isOutQueer(s) && !s.outTo.aunt, run: (s) => {
      const a = s.relatives.aunt;
      return { event: { emoji: "\u{1F33B}", title: `${a.name} says something`, text: `Out of nowhere, ${a.name} mentions a friend of theirs \u2014 "her and her partner, they've been together thirty years" \u2014 and then looks at you a half-second longer than the sentence needed.`, options: [
        { label: "Take the opening", fx: { run: (st) => {
          st.outTo.aunt = true;
          const q = st.relatives.aunt;
          if (!q.known.includes("acceptance")) q.known.push("acceptance");
          st.pending = comeOutReact(st, "relatives", "aunt", 14, "sideways").pending;
        } } },
        { label: "Note it and say nothing", fx: { emergent: { selfAwareness: 5 }, stats: { happiness: 3 }, run: (st) => {
          st.relatives.aunt.rel = clamp(st.relatives.aunt.rel + 4);
          push(st, `\u{1F33B} You said nothing, and filed away the fact that there is one door in this family that is already open.`);
        } } }
      ] } };
    } },
    { id: "grandparentTime", i: 1, w: 3, minAge: 5, maxAge: 45, cd: 900, cond: (s) => s.relatives && (s.relatives.gran || s.relatives.gramp), run: (s) => {
      const k = s.relatives.gran ? "gran" : "gramp";
      const p = s.relatives[k];
      return { event: { emoji: "\u{1FAD6}", title: `An afternoon at ${p.name}'s`, text: pick([
        `${p.name}'s house smells the way it has always smelled. There is cake nobody asked for and a story you've heard eleven times.`,
        `${p.name} wants to teach you something they think you should know \u2014 a recipe, a knot, a card game with impenetrable rules.`
      ]), options: [
        { label: "Listen to the story again", fx: { run: (st) => {
          st.relatives[k].rel = clamp(st.relatives[k].rel + 10);
          st.stats.happiness = clamp(st.stats.happiness + 6);
          st.emergent.kindness = clamp((st.emergent.kindness ?? 50) + 4);
          push(st, `\u{1FAD6} You let ${st.relatives[k].name} tell it start to finish. There was a new detail this time. You'll be very glad you heard it.`);
        } } },
        { label: "Learn the thing properly", fx: { run: (st) => {
          st.relatives[k].rel = clamp(st.relatives[k].rel + 12);
          st.stats.smarts = clamp(st.stats.smarts + 3);
          const sk = pick(["cooking", "music", "prudence"]);
          st.emergent[sk] = clamp((st.emergent[sk] ?? 30) + 8);
          push(st, `\u{1FAD6} You paid attention and got it right on the third try. ${st.relatives[k].name} was so pleased they had to look out of the window.`);
        } } },
        { label: "Cut it short \u2014 you have plans", fx: { stats: { happiness: 1 }, run: (st) => {
          st.relatives[k].rel = clamp(st.relatives[k].rel - 5);
          push(st, `\u{1FAD6} You left after forty minutes. ${st.relatives[k].name} said "of course, of course" and stood at the window as you went.`);
        } } }
      ] } };
    } },
    { id: "relativeLoss", i: 1, w: 2, minAge: 12, maxAge: 70, cd: 2200, cond: (s) => s.relatives && (s.relatives.gran || s.relatives.gramp) && ageYears(s) > 14, run: (s) => {
      const k = s.relatives.gran ? "gran" : "gramp";
      const p = s.relatives[k];
      return { event: { emoji: "\u{1F56F}", title: `${p.name} is gone`, text: `It happened overnight, without drama, the way they'd have wanted. The house will be sold. There is a box with your name on it.`, options: [
        { label: "Speak at the funeral", fx: { run: (st) => {
          delete st.relatives[k];
          st.stats.happiness = clamp(st.stats.happiness - 12);
          st.emergent.courage = clamp((st.emergent.courage ?? 40) + 8);
          push(st, `\u{1F56F} You stood up and got two sentences in before your voice went. You finished anyway. Afterwards three people told you it was the best thing said all day.`);
        } } },
        { label: "Take the box home unopened", fx: { run: (st) => {
          delete st.relatives[k];
          st.stats.happiness = clamp(st.stats.happiness - 10);
          st.money += rnd(100, 900);
          push(st, `\u{1F56F} The box sat unopened for a year. When you finally opened it: photographs, a watch, and a letter with your name on it in handwriting that stopped you cold.`);
        } } },
        { label: "Keep busy, don't feel it yet", fx: { run: (st) => {
          delete st.relatives[k];
          st.stats.happiness = clamp(st.stats.happiness - 6);
          st.flags.grief = st.ageDays;
          push(st, `\u{1F56F} You organised everything, fed everyone, drove everyone home. You cried six weeks later, in a supermarket, at nothing.`);
        } } }
      ] } };
    } }
  ];
  POOL.push(...FAMILY_POOL);
  function exMenu(state, pkey) {
    const s = pClone(state);
    const p = s.romance[pkey];
    const years = Math.floor((s.ageDays - (p.exSince || s.ageDays)) / 365);
    s.pending = { emoji: "\u{1F578}", title: p.name, text: `${years < 1 ? "It's still raw." : `${years} year${years > 1 ? "s" : ""} since it ended.`} What do you want with ${p.name}?`, options: [
      { label: "Reach out \u2014 just to talk", fx: { run: (st) => {
        const q = st.romance[pkey];
        if (Math.random() < 0.55 + q.rel / 200) {
          q.rel = clamp(q.rel + 12);
          st.stats.happiness = clamp(st.stats.happiness + 5);
          push(st, `\u{1F578} You messaged ${q.name}. It was easy, which was its own strange grief. You caught up like people who used to know everything about each other, because you are.`);
        } else {
          q.rel = clamp(q.rel - 5);
          st.stats.happiness = clamp(st.stats.happiness - 6);
          push(st, `\u{1F578} You reached out to ${q.name}. The reply was polite and about six words long. You put the phone face down.`);
        }
      } } },
      { label: "Ask for closure \u2014 the conversation you didn't get", fx: { run: (st) => {
        const q = st.romance[pkey];
        st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) + 8);
        if (Math.random() < 0.6) {
          st.stats.happiness = clamp(st.stats.happiness + 9);
          q.rel = clamp(q.rel + 6);
          push(st, `\u{1F578} You asked ${q.name} the actual question. They answered honestly, and the answer was smaller and sadder and more human than the version you'd built. It stopped hurting in the specific way it had been hurting.`);
        } else {
          st.stats.happiness = clamp(st.stats.happiness - 4);
          push(st, `\u{1F578} ${q.name} gave you the diplomatic version. You left with the same hole and one more conversation in it.`);
        }
      } } },
      { label: "Try to get back together", cond: (st) => activePartners(st).length === 0, fx: { run: (st) => {
        const q = st.romance[pkey];
        const odds = q.rel / 190 + (q.loyalty > 60 ? 0.12 : 0) - (st.ageDays - (q.exSince || 0) > 2e3 ? 0.15 : 0);
        if (Math.random() < odds) {
          q.status = "dating";
          q.role = q.g === "M" ? "Man" : q.g === "F" ? "Woman" : "Partner";
          q.rel = clamp(q.rel + 10);
          st.stats.happiness = clamp(st.stats.happiness + 12);
          push(st, `\u{1F49E} You and ${q.name} are trying again. Everyone has an opinion. You've both agreed to do the parts you were bad at differently, and you might even manage it.`);
        } else {
          q.rel = clamp(q.rel - 10);
          st.stats.happiness = clamp(st.stats.happiness - 11);
          push(st, `\u{1F578} ${q.name} said no \u2014 kindly, and completely. "I love who you were to me. I can't do it again." You are going to have to hear that a few more times before it lands.`);
        }
      } } },
      { label: "Be genuine friends", cond: (st) => st.romance[pkey].rel > 40, fx: { run: (st) => {
        const q = st.romance[pkey];
        const nk = "f" + (st.flags.fSeq = (st.flags.fSeq || 0) + 1);
        st.friends[nk] = { ...q, role: "Friend", status: "", rel: clamp(q.rel + 4) };
        delete st.romance[pkey];
        st.stats.happiness = clamp(st.stats.happiness + 7);
        push(st, `\u{1F54A} You and ${q.name} did the rare thing: became actual friends, not the polite fiction. It took a year of awkwardness and was worth it.`);
      } } },
      { label: "Delete their number for good", fx: { run: (st) => {
        const q = st.romance[pkey];
        delete st.romance[pkey];
        st.stats.happiness = clamp(st.stats.happiness - 3);
        st.emergent.discipline = clamp((st.emergent.discipline ?? 50) + 6);
        push(st, `\u{1F6AA} You deleted ${q.name}'s number, unfollowed, and put the photos in a folder you won't open. Cleaner. Quieter. The right call, most days.`);
      } } },
      CANCEL
    ] };
    return s;
  }
  var SCHOOL_TYPES = {
    public: { name: "Public school", emoji: "\u{1F3EB}", tuition: 0, prestige: 0, strict: 0, faith: 0 },
    charter: { name: "Charter school", emoji: "\u{1F3EB}", tuition: 0, prestige: 1, strict: 1, faith: 0, minYear: 1992 },
    magnet: { name: "Magnet school", emoji: "\u{1F52C}", tuition: 0, prestige: 2, strict: 1, faith: 0, minYear: 1975 },
    vocational: { name: "Vocational school", emoji: "\u{1F527}", tuition: 0, prestige: 0, strict: 0, faith: 0 },
    catholic: { name: "Catholic school", emoji: "\u271D\uFE0F", tuition: 60, prestige: 1, strict: 2, faith: 2 },
    faith: { name: "Religious school", emoji: "\u{1F54C}", tuition: 55, prestige: 1, strict: 2, faith: 2 },
    privateDay: { name: "Private day school", emoji: "\u{1F393}", tuition: 260, prestige: 2, strict: 1, faith: 0 },
    prep: { name: "Preparatory academy", emoji: "\u{1F3DB}", tuition: 520, prestige: 3, strict: 2, faith: 0 },
    boarding: { name: "Boarding school", emoji: "\u{1F3F0}", tuition: 700, prestige: 3, strict: 3, faith: 0 },
    allGirls: { name: "All-girls school", emoji: "\u{1F467}", tuition: 300, prestige: 2, strict: 3, faith: 1, single: "F" },
    allBoys: { name: "All-boys school", emoji: "\u{1F466}", tuition: 300, prestige: 2, strict: 3, faith: 1, single: "M" },
    homeschool: { name: "Homeschooled", emoji: "\u{1F3E0}", tuition: 0, prestige: 1, strict: 1, faith: 1, noPeers: 1 }
  };
  var FAITHY = ["Ireland", "Poland", "Italy", "Spain", "Portugal", "Mexico", "Colombia", "Philippines", "Brazil", "Nigeria", "Kenya", "Egypt", "Indonesia", "Turkey", "Argentina", "Chile"];
  function pickSchoolType(s) {
    const cls = s.profile.cls, y = yearOf(s), c = s.profile.country;
    const faithy = FAITHY.includes(c);
    const bag = [];
    const add = (k, n) => {
      for (let i = 0; i < n; i++) bag.push(k);
    };
    add("public", cls === "Wealthy" ? 2 : cls === "Middle" ? 6 : 10);
    if (y >= 1992) add("charter", cls === "Poor" ? 2 : 3);
    if (y >= 1975) add("magnet", s.stats.smarts > 70 ? 4 : 1);
    if (cls === "Poor" || cls === "Working") add("vocational", 2);
    add(faithy ? "catholic" : "faith", faithy ? cls === "Wealthy" ? 5 : 4 : 1);
    if (cls === "Middle" || cls === "Wealthy") add("privateDay", cls === "Wealthy" ? 5 : 2);
    if (cls === "Wealthy") {
      add("prep", 5);
      add("boarding", 3);
    }
    if (faithy || cls === "Wealthy") {
      add(s.profile.sex === "Female" ? "allGirls" : "allBoys", 2);
    }
    if (y >= 1985 && Math.random() < 0.04) add("homeschool", 1);
    let t = pick(bag);
    const cfg = SCHOOL_TYPES[t];
    if (cfg.single && cfg.single !== (s.profile.sex === "Female" ? "F" : "M")) t = "privateDay";
    return t;
  }
  var SAINTS = ["Agnes", "Michael", "Brigid", "Anthony", "Clara", "Xavier", "Teresa", "Vincent", "Cecilia", "Augustine"];
  var PREP_WORDS = ["Ashford", "Winslow", "Bellhaven", "Crowmere", "Thornbury", "Kestrel", "Marchmont", "Halloway"];
  var PLAIN_WORDS = ["Ridgeview", "Northgate", "Lakeside", "Eastfield", "Hillcrest", "Fairmount", "Brookside", "Westbrook"];
  function schoolName(s, type, stage) {
    const lvl = stage === "primary" ? pick(["Primary School", "Elementary School"]) : stage === "middle" ? "Middle School" : "High School";
    const city = s.profile.city;
    switch (type) {
      case "catholic":
        return `St. ${pick(SAINTS)}'s ${stage === "high" ? "Catholic High" : "Catholic School"}`;
      case "faith":
        return `${pick(["Al-Noor", "Beit Shalom", "Grace", "New Hope", "Divine Light"])} ${stage === "high" ? "Academy" : "School"}`;
      case "prep":
        return `${pick(PREP_WORDS)} Preparatory Academy`;
      case "boarding":
        return `${pick(PREP_WORDS)} Hall`;
      case "privateDay":
        return `${pick(PREP_WORDS)} ${pick(["Academy", "School"])}`;
      case "allGirls":
        return `${pick(SAINTS)} ${pick(["Girls' School", "Academy for Girls"])}`;
      case "allBoys":
        return `${pick(PREP_WORDS)} ${pick(["Boys' School", "College"])}`;
      case "magnet":
        return `${city} ${pick(["Science & Technology", "Academy of Arts", "Academy for Gifted Students"])}`;
      case "vocational":
        return `${city} ${pick(["Technical College", "Vocational Institute"])}`;
      case "charter":
        return `${pick(PLAIN_WORDS)} Charter ${lvl}`;
      case "homeschool":
        return "The kitchen table";
      default:
        return `${pick([city + " " + pick(["North", "South", "East", "Central"]), pick(PLAIN_WORDS)])} ${lvl}`;
    }
  }
  var TEACHER_STYLE = ["strict", "beloved", "burnt out", "inspiring", "sarcastic", "impossible to please", "genuinely kind", "checked out"];
  function makeFaculty(s) {
    const out = {};
    const subs = Object.keys(SUBJECTS).sort(() => Math.random() - 0.5).slice(0, 4);
    subs.forEach((sub, i) => {
      const g = pick(["m", "f"]);
      out["t" + (i + 1)] = {
        name: `${pick(["Mr.", "Ms.", "Mrs.", "Dr."])} ${pick(nameList(s.profile.country, "last"))}`,
        subject: sub,
        style: pick(TEACHER_STYLE),
        rel: rnd(35, 65),
        strict: rnd(20, 95),
        g: g.toUpperCase()
      };
    });
    out.head = { name: `${pick(["Principal", "Headmaster", "Headmistress", "Dean"])} ${pick(nameList(s.profile.country, "last"))}`, subject: null, style: pick(["by the book", "old school", "surprisingly decent"]), rel: rnd(30, 60), strict: rnd(50, 99), boss: 1 };
    return out;
  }
  function enrollSchool(s, stage) {
    const type = s.school && s.school.type && stage !== "primary" && Math.random() < 0.7 ? s.school.type : pickSchoolType(s);
    s.school = {
      type,
      name: schoolName(s, type, stage),
      stage,
      classmates: {},
      faculty: {},
      skips: 0,
      trouble: 0,
      lastStudy: {}
    };
    if (!SCHOOL_TYPES[type].noPeers) s.school.classmates = makeStudentBody(s, stage === "primary" ? rnd(20, 28) : rnd(26, 45));
    s.school.present = { name: "birth", uniform: "assigned", pe: "assigned", pronouns: false, outTo: [] };
    s.school.faculty = makeFaculty(s);
    const cfg = SCHOOL_TYPES[type];
    if (cfg.tuition) s.education.debt = s.education.debt || 0;
    return s;
  }
  function schoolFee(s) {
    const cfg = SCHOOL_TYPES[s.school.type];
    return Math.round(cfg.tuition * (COUNTRIES[s.profile.country].tui ?? 1));
  }
  var CLUBS = {
    team: { emoji: "\u{1F3C5}", name: "School team", sub: "sport, sweat, belonging", health: 4, skill: "athletics", subj: "pe" },
    band: { emoji: "\u{1F3BA}", name: "Band", sub: "the uniform is a crime", skill: "music", subj: "music" },
    drama: { emoji: "\u{1F3AD}", name: "Drama club", sub: "loud people, good people", skill: "courage", subj: "arts" },
    debate: { emoji: "\u{1F5E3}", name: "Debate society", sub: "argue, but with rules", skill: "courage", subj: "lit" },
    chess: { emoji: "\u265F", name: "Chess club", sub: "quiet warfare", skill: "prudence", subj: "math" },
    science: { emoji: "\u{1F52C}", name: "Science club", sub: "things that fizz", skill: "discipline", subj: "science" },
    art: { emoji: "\u{1F3A8}", name: "Art club", sub: "paint under the fingernails", skill: "music", subj: "arts" },
    paper: { emoji: "\u{1F4F0}", name: "School paper", sub: "someone has to say it", skill: "selfAwareness", subj: "lit" },
    volunteer: { emoji: "\u{1F91D}", name: "Volunteering", sub: "tiring, grounding", skill: "kindness", subj: null },
    computing: { emoji: "\u{1F4BB}", name: "Computer club", sub: "green text, big ideas", minYear: 1982, skill: "discipline", subj: "tech" },
    gsa: { emoji: "\u{1F3F3}\uFE0F\u200D\u{1F308}", name: "Gay-straight alliance", sub: "a room where it's fine", minYear: 1990, queer: 1, skill: "courage", subj: null }
  };
  function clubsMenu(state) {
    const s = pClone(state);
    const y = yearOf(s);
    const cur = s.education.extra;
    const avail = Object.entries(CLUBS).filter(([k, c]) => {
      if (c.minYear && y < c.minYear) return false;
      if (c.queer && localAcceptance(s) < 35) return false;
      return k !== cur;
    });
    s.pending = {
      emoji: "\u{1F3AA}",
      title: "Clubs & activities",
      layout: "grid",
      text: cur && CLUBS[cur] ? `You're in ${CLUBS[cur].name.toLowerCase()}. Switching means starting over socially.` : "What do you do with your afternoons?",
      options: [
        ...avail.map(([k, c]) => ({
          card: { emoji: c.emoji, name: c.name, sub: c.sub, tag: "" },
          hi: c.queer ? 1 : 0,
          fx: { run: (st) => {
            st.education.extra = k;
            st.flags.extraChosen = true;
            if (c.health) st.stats.health = clamp(st.stats.health + c.health);
            if (c.skill) st.emergent[c.skill] = clamp((st.emergent[c.skill] ?? 30) + 5);
            if (c.subj && st.education.subjects[c.subj] !== void 0) st.education.subjects[c.subj] = clamp(st.education.subjects[c.subj] + 4);
            st.stats.happiness = clamp(st.stats.happiness + (c.queer ? 9 : 5));
            push(st, c.queer ? `\u{1F3F3}\uFE0F\u200D\u{1F308} You joined the GSA. Fifteen people in a classroom at lunchtime, half of them not out to anyone, all of them breathing easier for an hour a week. You went every single week.` : `${c.emoji} You joined ${c.name.toLowerCase()}. ${pick(["Early starts, aching everything, real belonging.", "Your people, as it turned out.", "You weren't the best there. You were the most consistent."])}`);
          } }
        })),
        ...cur ? [{ label: "Quit \u2014 keep your afternoons free", fx: { run: (st) => {
          st.education.extra = null;
          st.stats.happiness = clamp(st.stats.happiness + 2);
          push(st, "\u{1F6AA} You quit. Freedom has its own curriculum.");
        } } }] : [{ label: "Nothing \u2014 school ends at the bell", fx: { run: (st) => {
          st.flags.extraChosen = true;
          st.stats.happiness = clamp(st.stats.happiness + 2);
          push(st, "\u{1F6AA} You kept your afternoons free. Freedom has its own curriculum.");
        } } }],
        CANCEL
      ]
    };
    return s;
  }
  function classmatesMenu(state) {
    const s = pClone(state);
    const cms = Object.entries(s.school.classmates || {});
    if (!cms.length) {
      s.pending = { emoji: "\u{1F3E0}", title: "No classmates", text: "You're taught at home. The other students are the cat and a very patient houseplant.", options: [{ label: "Back", fx: {} }] };
      return s;
    }
    s.pending = {
      emoji: "\u{1F465}",
      title: `Your year \u2014 ${cms.length} students`,
      text: "Sorted by how well you know them. Talk to people to learn what they're actually like.",
      layout: "grid",
      options: [...cms.sort((a, b) => b[1].rel - a[1].rel).map(([k, c]) => ({
        card: {
          emoji: c.known.includes("safe") ? "\u{1F3F3}\uFE0F\u200D\u{1F308}" : c.g === "F" ? "\u{1F467}" : c.g === "M" ? "\u{1F466}" : "\u{1F9D2}",
          name: c.name,
          sub: `${c.clique}${c.known.includes("interests") ? ` \xB7 ${c.interests[0]}` : ""}`,
          tag: studentTag(s, c)
        },
        fx: { run: (st) => {
          st.pending = classmateActions(st, k).pending;
        } }
      })), CANCEL]
    };
    return s;
  }
  function classmateActions(state, k) {
    const s = pClone(state);
    const c = s.school.classmates[k];
    const age = ageYears(s);
    const opts = [
      { label: "Talk to them", fx: { run: (st) => {
        const q = st.school.classmates[k];
        q.rel = clamp(q.rel + rnd(3, 8));
        if (!q.known.includes("interests")) q.known.push("interests");
        if (q.mean > 65 && !q.known.includes("mean") && Math.random() < 0.5) q.known.push("mean");
        if (q.ally > 60 && !q.known.includes("ally") && Math.random() < 0.5) q.known.push("ally");
        push(st, pick([
          `\u{1F5E3} You and ${q.name} talked between lessons. ${q.clique === "gossip" ? "You now know three things you shouldn't." : "Easier than you expected."}`,
          `\u{1F5E3} A whole conversation with ${q.name} about nothing. The good kind of nothing.`
        ]));
      } } },
      { label: "Sit together at lunch", fx: { run: (st) => {
        const q = st.school.classmates[k];
        q.rel = clamp(q.rel + rnd(5, 11));
        st.stats.happiness = clamp(st.stats.happiness + 3);
        push(st, `\u{1F34E} You sat with ${q.name} at lunch. A small territorial claim on belonging.`);
      } } },
      { label: "Study together", fx: { run: (st) => {
        const q = st.school.classmates[k];
        q.rel = clamp(q.rel + 6);
        const sub = pick(Object.keys(SUBJECTS));
        const gain = q.smarts > 70 ? rnd(5, 9) : rnd(1, 4);
        st.education.subjects[sub] = clamp(st.education.subjects[sub] + gain);
        push(st, `\u{1F4DA} You studied ${SUBJECTS[sub].toLowerCase()} with ${q.name}. ${q.smarts > 70 ? "They explained it better than the teacher does." : "Neither of you understood it, but you were confused together."}`);
      } } },
      { label: "Become proper friends", cond: (st) => st.school.classmates[k].rel > 50, fx: { run: (st) => {
        const q = st.school.classmates[k];
        const fk = "f" + (st.flags.fSeq = (st.flags.fSeq || 0) + 1);
        st.friends[fk] = makePerson(q.name, "Friend", { rel: q.rel, g: q.g === "N" ? void 0 : q.g });
        delete st.school.classmates[k];
        st.stats.happiness = clamp(st.stats.happiness + 7);
        push(st, `\u{1F91D} ${q.name} isn't just someone in your class now \u2014 they're a friend. They're in your People list.`);
      } } },
      { label: "Copy their homework", cond: (st) => st.school.classmates[k].smarts > 55, fx: { run: (st) => {
        const q = st.school.classmates[k];
        if (Math.random() < 0.75) {
          const sub = pick(Object.keys(SUBJECTS));
          st.education.subjects[sub] = clamp(st.education.subjects[sub] + 3);
          q.rel = clamp(q.rel - 3);
          push(st, `\u{1F4DD} You copied ${q.name}'s homework, changed two words, and got away with it.`);
        } else {
          st.school.trouble = (st.school.trouble || 0) + 1;
          st.stats.happiness = clamp(st.stats.happiness - 5);
          q.rel = clamp(q.rel - 8);
          push(st, `\u{1F4DD} The teacher noticed the identical answers immediately. Both of you got zero, and ${q.name} is not speaking to you.`);
        }
      } } },
      { label: "Stand up to them", cond: (st) => st.school.classmates[k].mean > 60, fx: { run: (st) => {
        const q = st.school.classmates[k];
        st.emergent.courage = clamp((st.emergent.courage ?? 40) + 8);
        if (Math.random() < 0.55) {
          q.rel = clamp(q.rel + 12);
          q.mean = clamp(q.mean - 25);
          st.stats.happiness = clamp(st.stats.happiness + 8);
          push(st, `\u{1F6E1} You stood up to ${q.name} in front of everyone. They backed down \u2014 and, bizarrely, respected you for it afterwards.`);
        } else {
          st.stats.health = clamp(st.stats.health - 5);
          st.stats.happiness = clamp(st.stats.happiness - 5);
          st.school.trouble = (st.school.trouble || 0) + 1;
          push(st, `\u{1F6E1} You stood up to ${q.name}. It got physical, both of you got detention, and nothing was resolved. You'd still do it again.`);
        }
      } } },
      { label: "Spread a rumour about them", fx: { run: (st) => {
        const q = st.school.classmates[k];
        st.emergent.kindness = clamp((st.emergent.kindness ?? 50) - 8);
        if (Math.random() < 0.6) {
          q.rel = clamp(q.rel - 20);
          push(st, `\u{1F40D} The rumour went round by Thursday. ${q.name} knows it was you. Everyone knows it was you.`);
        } else {
          st.stats.happiness = clamp(st.stats.happiness - 3);
          push(st, `\u{1F40D} Nobody bit. The rumour died and you felt small for a week.`);
        }
      } } }
    ];
    if (age >= 13 && !s.school.classmates[k].pet) {
      opts.push({ label: "Pass them a note \u2014 you like them", cond: (st) => st.school.classmates[k].rel > 45, fx: { run: (st) => {
        const q = st.school.classmates[k];
        const likes = Math.random() < 0.4 + q.rel / 300;
        if (likes) {
          const rk = "r" + (st.flags.rSeq = (st.flags.rSeq || 0) + 1);
          st.romance[rk] = { ...makePerson(q.name, "Sweetheart", { rel: clamp(q.rel + 8), g: q.g === "N" ? void 0 : q.g }), status: "dating", openOk: false, met: "school" };
          delete st.school.classmates[k];
          st.stats.happiness = clamp(st.stats.happiness + 11);
          push(st, `\u{1F48C} You passed ${q.name} a note with a question and two boxes. They ticked yes and drew a small, unnecessary heart. You are, officially, going out.`);
        } else {
          q.rel = clamp(q.rel - 6);
          st.stats.happiness = clamp(st.stats.happiness - 7);
          push(st, `\u{1F48C} ${q.name} read the note, went pink, and said they only liked you as a friend. The walk to your next lesson took a geological age.`);
        }
      } } });
    }
    opts.push(CANCEL);
    const bits = [`The ${c.clique}.`];
    bits.push(c.smarts > 70 ? "Top of most classes." : c.smarts < 35 ? "Not academic, and doesn't pretend to be." : "Middling grades, like most people.");
    if (c.popularity > 75) bits.push("Everyone knows who they are.");
    else if (c.popularity < 25) bits.push("Mostly invisible in this school.");
    if (c.known.includes("interests")) bits.push(`Into ${c.interests.join(" and ")}.`);
    if (c.known.includes("mean")) bits.push("Has a cruel streak.");
    else if (c.known.includes("ally")) bits.push("Safe \u2014 you've tested it.");
    else if (c.mean > 65) bits.push("Something about them puts you on guard.");
    else if (c.mean < 25) bits.push("Genuinely kind.");
    if (c.known.includes("safe")) bits.push("Knows about you, and it was fine.");
    s.pending = { emoji: c.known.includes("safe") ? "\u{1F3F3}\uFE0F\u200D\u{1F308}" : "\u{1F9D2}", title: c.name, text: bits.join(" "), options: opts };
    return s;
  }
  function facultyMenu(state) {
    const s = pClone(state);
    const fac = Object.entries(s.school.faculty || {});
    s.pending = {
      emoji: "\u{1F9D1}\u200D\u{1F3EB}",
      title: "Faculty",
      text: "Who are you dealing with?",
      layout: "grid",
      options: [...fac.map(([k, t]) => ({
        card: { emoji: t.boss ? "\u{1F3A9}" : "\u{1F9D1}\u200D\u{1F3EB}", name: t.name, sub: t.boss ? t.style : `${SUBJECTS[t.subject]} \xB7 ${t.style}`, tag: t.rel > 60 ? "likes you" : t.rel < 35 ? "wary" : "neutral" },
        fx: { run: (st) => {
          st.pending = facultyActions(st, k).pending;
        } }
      })), CANCEL]
    };
    return s;
  }
  function facultyActions(state, k) {
    const s = pClone(state);
    const t = s.school.faculty[k];
    const opts = [
      { label: "Ask for extra help", fx: { run: (st) => {
        const q = st.school.faculty[k];
        q.rel = clamp(q.rel + 8);
        if (q.subject) {
          st.education.subjects[q.subject] = clamp(st.education.subjects[q.subject] + rnd(4, 9));
          push(st, `\u{1F4D6} ${q.name} stayed after class and explained it three different ways until one landed. ${q.style === "genuinely kind" || q.style === "inspiring" ? "They seemed pleased you asked." : "They were brisk about it, but they did it."}`);
        } else push(st, `\u{1F4D6} ${q.name} listened to your problem and pointed you at someone who could actually help.`);
      } } },
      { label: "Be the model student", fx: { run: (st) => {
        const q = st.school.faculty[k];
        q.rel = clamp(q.rel + 12);
        st.emergent.discipline = clamp((st.emergent.discipline ?? 50) + 4);
        if (q.subject) st.education.subjects[q.subject] = clamp(st.education.subjects[q.subject] + 3);
        push(st, `\u{1F34E} Front row, questions answered, homework early. ${q.name} has started saying your name like it's a good thing.`);
      } } },
      { label: "Argue with them in class", fx: { run: (st) => {
        const q = st.school.faculty[k];
        st.emergent.courage = clamp((st.emergent.courage ?? 40) + 6);
        if (Math.random() < (q.strict > 70 ? 0.25 : 0.55)) {
          q.rel = clamp(q.rel + 6);
          st.stats.smarts = clamp(st.stats.smarts + 2);
          push(st, `\u{1F5EF} You challenged ${q.name} on a point and were, annoyingly for them, right. They conceded it publicly. Your stock rose.`);
        } else {
          q.rel = clamp(q.rel - 14);
          st.school.trouble = (st.school.trouble || 0) + 1;
          push(st, `\u{1F5EF} You argued with ${q.name} and lost, loudly. It has been added to your file.`);
        }
      } } },
      { label: "Ask about life after school", fx: { run: (st) => {
        const q = st.school.faculty[k];
        q.rel = clamp(q.rel + 7);
        st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) + 6);
        st.stats.smarts = clamp(st.stats.smarts + 2);
        push(st, `\u{1F9ED} ${q.name} talked to you like an adult for twenty minutes about what you might actually do. ${q.style === "burnt out" || q.style === "checked out" ? "Even they seemed surprised to still care." : "You left with two ideas you hadn't had."}`);
      } } },
      { label: "Prank them", fx: { run: (st) => {
        const q = st.school.faculty[k];
        if (Math.random() < 0.5) {
          st.stats.happiness = clamp(st.stats.happiness + 7);
          push(st, `\u{1F608} The prank landed perfectly and nobody could prove it was you. ${q.name} suspects. ${q.name} is correct.`);
        } else {
          q.rel = clamp(q.rel - 18);
          st.school.trouble = (st.school.trouble || 0) + 2;
          st.stats.happiness = clamp(st.stats.happiness - 3);
          push(st, `\u{1F608} You were caught within the hour. ${q.name} was not amused, and neither was the office.`);
        }
      } } }
    ];
    if (t.rel < 35 && !t.boss) opts.push({ label: "Report them to the head", fx: { run: (st) => {
      const q = st.school.faculty[k];
      if (Math.random() < 0.4) {
        q.rel = clamp(q.rel - 10);
        st.stats.happiness = clamp(st.stats.happiness + 5);
        push(st, `\u{1F4E3} You reported ${q.name}. Something actually happened \u2014 a conversation behind a closed door, and a noticeably different tone afterwards.`);
      } else {
        q.rel = clamp(q.rel - 20);
        st.school.trouble = (st.school.trouble || 0) + 1;
        push(st, `\u{1F4E3} You reported ${q.name} and the school closed ranks. Now two adults have opinions about you.`);
      }
    } } });
    opts.push(CANCEL);
    s.pending = { emoji: t.boss ? "\u{1F3A9}" : "\u{1F9D1}\u200D\u{1F3EB}", title: t.name, text: `${t.boss ? "Runs the school." : `Teaches ${SUBJECTS[t.subject].toLowerCase()}.`} ${t.style[0].toUpperCase() + t.style.slice(1)}. ${t.strict > 75 ? "Zero tolerance for nonsense." : t.strict < 35 ? "Lets a lot slide." : ""}`, options: opts };
    return s;
  }
  function skipSchool(state) {
    const s = pClone(state);
    s.school.skips = (s.school.skips || 0) + 1;
    const strict = SCHOOL_TYPES[s.school.type].strict;
    const caught = Math.random() < 0.3 + strict * 0.12 + s.school.skips * 0.04;
    Object.keys(SUBJECTS).forEach((k) => {
      if (Math.random() < 0.5) s.education.subjects[k] = clamp(s.education.subjects[k] - rnd(1, 4));
    });
    s.stats.happiness = clamp(s.stats.happiness + 6);
    if (caught) {
      s.school.trouble = (s.school.trouble || 0) + 1;
      const par = Math.random() < 0.5 ? "mom" : "dad";
      s.family[par].rel = clamp(s.family[par].rel - rnd(6, 14));
      bumpSuspicion(s, par, 4);
      s.stats.happiness = clamp(s.stats.happiness - 10);
      push(s, `\u{1F6AD} You skipped the day \u2014 and the school rang home before you got back. ${s.family[par].name} was waiting in the kitchen with the specific silence that precedes a very long conversation.`);
    } else {
      push(s, pick([
        `\u{1F6AD} You skipped the whole day and nobody noticed. Four unaccounted hours in a park, and the sky looked different.`,
        `\u{1F6AD} A day off nobody authorised. You went to the shopping centre and felt like an outlaw with \xA33.`
      ]));
    }
    return advance(s, 1);
  }
  function dropOutSchool(state) {
    const s = pClone(state);
    s.education.stage = "done";
    s.school = null;
    s.stats.happiness = clamp(s.stats.happiness + 4);
    s.family.mom.rel = clamp(s.family.mom.rel - 14);
    s.family.dad.rel = clamp(s.family.dad.rel - 14);
    push(s, `\u{1F6AA} You left school for good at ${ageYears(s)}. Your parents took it badly. Doors closed quietly behind you \u2014 some of them permanently, some only until you decide otherwise.`);
    return s;
  }
  var SCHOOL_GROUP = { id: "school", emoji: "\u{1F392}", name: "School", cond: (s) => inSchool(s) && !inPrison(s), items: [
    { id: "classmates", minAge: 5, emoji: "\u{1F465}", label: "Your classmates", cost: 1, special: "classmates" },
    { id: "faculty", minAge: 5, emoji: "\u{1F9D1}\u200D\u{1F3EB}", label: "Teachers", cost: 1, special: "faculty" },
    { id: "clubs", minAge: 10, emoji: "\u{1F3AA}", label: "Clubs & activities", cost: 1, special: "clubs" },
    { id: "present", minAge: 10, emoji: "\u{1F392}", label: "How you show up here", cost: 1, special: "schoolpresent" },
    { id: "skipday", minAge: 8, emoji: "\u{1F6AD}", label: "Skip school", cost: 1, special: "skipschool", danger: { title: "Skip school?", body: "A day of freedom. Your grades take a hit, and if the school rings home there'll be trouble.", yes: "Skip it" } },
    { id: "dropout", minAge: 16, emoji: "\u{1F6AA}", label: "Drop out of school", cost: 2, special: "dropschool", cond: (s) => s.education.stage === "high", danger: { title: "Drop out of school?", body: "No diploma, no college, and far fewer jobs will ever open to you. This cannot be undone.", yes: "Leave school" } }
  ] };
  ACT_GROUPS.push(SCHOOL_GROUP);
  var SCHOOL_POOL = [
    { id: "schoolTrouble", i: 1, w: 6, minAge: 8, maxAge: 19, cd: 200, cond: (s) => inSchool(s) && (s.school?.trouble || 0) >= 2, run: (s) => {
      const head = Object.values(s.school.faculty).find((t) => t.boss);
      return { event: { emoji: "\u{1F3A9}", title: "Sent to the office", text: `${head ? head.name : "The head"} has your file open on the desk. "This is becoming a pattern."`, options: [
        { label: "Apologise and mean it", fx: { run: (st) => {
          st.school.trouble = 0;
          st.stats.happiness = clamp(st.stats.happiness - 2);
          st.emergent.prudence = clamp((st.emergent.prudence ?? 50) + 5);
          push(st, "\u{1F3A9} You took it on the chin and meant the apology. Slate wiped, with a warning attached.");
        } } },
        { label: "Say nothing at all", fx: { run: (st) => {
          st.school.trouble = 1;
          st.emergent.courage = clamp((st.emergent.courage ?? 40) + 5);
          st.family.mom.rel = clamp(st.family.mom.rel - 6);
          push(st, "\u{1F3A9} You sat in silence through the whole thing. Suspended for three days. Your mother had to leave work to collect you.");
        } } },
        { label: "Blame someone else", fx: { run: (st) => {
          if (Math.random() < 0.4) {
            st.school.trouble = 0;
            push(st, "\u{1F3A9} It worked. Someone else got the detention. You have not thought about this as much as you should.");
          } else {
            st.school.trouble += 1;
            st.stats.happiness = clamp(st.stats.happiness - 6);
            push(st, "\u{1F3A9} It did not work, and now you're a liar as well as a problem.");
          }
        } } }
      ] } };
    } },
    { id: "schoolUniform", i: 1, w: 3, minAge: 8, maxAge: 18, cd: 1200, cond: (s) => inSchool(s) && SCHOOL_TYPES[s.school?.type || "public"].strict >= 2, run: (s) => ({ event: { emoji: "\u{1F454}", title: "Uniform inspection", text: `${s.school.name} has rules about hems, ties, hair and shoes, and someone is checking them at the gate.`, options: [
      { label: "Comply exactly", fx: { emergent: { discipline: 4 }, stats: { happiness: -2 }, feed: "\u{1F454} Immaculate. Invisible. Through the gate in four seconds." } },
      { label: "Push it as far as you can", fx: { run: (st) => {
        if (Math.random() < 0.5) {
          st.stats.happiness = clamp(st.stats.happiness + 6);
          st.emergent.courage = clamp((st.emergent.courage ?? 40) + 4);
          push(st, "\u{1F454} You got away with the shoes and the tie. A tiny, delicious victory over an institution.");
        } else {
          st.school.trouble = (st.school.trouble || 0) + 1;
          push(st, "\u{1F454} Sent home to change. The whole morning lost to a hem.");
        }
      } } },
      ...isQueerG(s) && s.discovered.gender ? [{ label: "Ask to wear the other uniform", fx: { run: (st) => {
        const era = localAcceptance(st);
        if (era > 55 && Math.random() < 0.5) {
          st.stats.happiness = clamp(st.stats.happiness + 14);
          st.emergent.courage = clamp((st.emergent.courage ?? 40) + 10);
          push(st, "\u{1F454} They said yes. Quietly, without ceremony, as if it were administrative. You wore it the next day and could not stop catching your reflection.");
        } else {
          st.stats.happiness = clamp(st.stats.happiness - 10);
          st.emergent.courage = clamp((st.emergent.courage ?? 40) + 8);
          push(st, "\u{1F454} The answer was no, delivered as policy rather than opinion, which somehow made it worse. You asked. That mattered, even so.");
        }
      } } }] : []
    ] } }) },
    { id: "schoolFaith", i: 1, w: 3, minAge: 10, maxAge: 18, cd: 900, cond: (s) => inSchool(s) && SCHOOL_TYPES[s.school?.type || "public"].faith >= 2 && isOutQueer(s), run: (s) => ({ event: { emoji: "\u271D\uFE0F", title: "Assembly", text: `${s.school.name} holds an assembly on morality, and the section about people like you is delivered in a gentle voice that makes it worse.`, options: [
      { label: "Sit through it, jaw set", fx: { stats: { happiness: -9 }, emergent: { discipline: 6, selfAwareness: 5 }, feed: "\u271D\uFE0F You sat still for forty minutes and thought your own thoughts, loudly, in the privacy of your skull." } },
      { label: "Walk out", fx: { run: (st) => {
        st.school.trouble = (st.school.trouble || 0) + 2;
        st.emergent.courage = clamp((st.emergent.courage ?? 40) + 12);
        st.stats.happiness = clamp(st.stats.happiness - 3);
        push(st, "\u271D\uFE0F You stood up in the middle and walked out of the hall. Three hundred people watched. Two of them found you afterwards to say thank you.");
      } } },
      { label: "Talk to a teacher about it after", fx: { run: (st) => {
        const t = pick(Object.values(st.school.faculty).filter((x) => !x.boss));
        if (t && t.rel > 55) {
          st.stats.happiness = clamp(st.stats.happiness + 6);
          push(st, `\u271D\uFE0F ${t.name} listened, and then said quietly that they didn't agree with all of it either. You have an ally in the building. That changes everything about the building.`);
        } else {
          st.stats.happiness = clamp(st.stats.happiness - 5);
          push(st, "\u271D\uFE0F The teacher recited the policy back to you with a sympathetic face. You learned exactly how much sympathy is worth without action.");
        }
      } } }
    ] } }) },
    { id: "schoolCrushEra", i: 1, w: 3, minAge: 13, maxAge: 18, cd: 800, cond: (s) => inSchool(s) && Object.keys(s.school?.classmates || {}).length > 0 && isQueerO(s) && s.discovered.orientation, run: (s) => {
      const cms = Object.entries(s.school.classmates);
      const same = cms.filter(([, c2]) => c2.g === "F" && s.profile.sex === "Female" || c2.g === "M" && s.profile.sex === "Male");
      if (!same.length) return { auto: [] };
      const [k, c] = pick(same);
      return { event: { emoji: "\u{1F4AD}", title: `About ${c.name}`, text: `You've been careful not to look for too long. ${c.name} is the ${c.clique}, and thinking about them is the best and worst part of most days.`, options: [
        { label: "Try to find out how they feel", fx: { run: (st) => {
          const q = st.school.classmates[k];
          if (!q) return;
          if (Math.random() < 0.3) {
            q.rel = clamp(q.rel + 15);
            push(st, `\u{1F4AD} A conversation that circled and circled and then, briefly, landed. ${q.name} is like you. Neither of you said the word. Both of you knew.`);
            st.stats.happiness = clamp(st.stats.happiness + 12);
          } else {
            push(st, `\u{1F4AD} You worked out, from one offhand comment, that nothing was ever going to happen. It stung for a term and then became a fond, embarrassing memory.`);
            st.stats.happiness = clamp(st.stats.happiness - 5);
          }
        } } },
        { label: "Keep it entirely to yourself", fx: { stats: { happiness: -3 }, emergent: { selfAwareness: 6 }, feed: "\u{1F4AD} You said nothing to anyone, ever. It lived in a notebook and in the specific route you took between lessons." } },
        { label: "Become their friend and be glad of it", fx: { run: (st) => {
          const q = st.school.classmates[k];
          if (q) q.rel = clamp(q.rel + 12);
          st.stats.happiness = clamp(st.stats.happiness + 6);
          push(st, `\u{1F4AD} You chose the friendship over the fantasy. ${q ? q.name : "They"} became one of the good ones, and you kept them for years.`);
        } } }
      ] } };
    } }
  ];
  POOL.push(...SCHOOL_POOL);
  function sibCount(s) {
    return Object.keys(s.family).filter((k) => k.startsWith("sib") || k.startsWith("stepsib")).length;
  }
  var LATER_FAMILY_POOL = [
    // a new full sibling, while the parents are still together and you're young enough for it to be plausible
    {
      id: "newSibNews",
      i: 1,
      w: 2,
      minAge: 2,
      maxAge: 11,
      cd: 3e3,
      once: true,
      cond: (s) => s.flags.fam_newSibRoll && !s.flags.parentsDivorced && !s.family.mom.deceased && !s.family.dad.deceased && sibCount(s) < 4 && !s.flags.sibDue,
      run: (s) => ({ event: { emoji: "\u{1F930}", title: "News at dinner", text: `${s.family.mom.name} and ${s.family.dad.name} sit you down with the particular seriousness of parents about to say something big: you're going to be a big ${s.profile.sex === "Female" ? "sister" : "brother"}.`, options: [
        { label: "Be thrilled", fx: { run: (st) => {
          st.flags.sibDue = st.ageDays + 240;
          st.stats.happiness = clamp(st.stats.happiness + 8);
          push(st, "\u{1F930} You asked forty questions in a row, mostly about whether the baby could talk yet. It cannot. This did not dampen your enthusiasm.");
        } } },
        { label: "Worry about being replaced", fx: { run: (st) => {
          st.flags.sibDue = st.ageDays + 240;
          st.stats.happiness = clamp(st.stats.happiness - 4);
          st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) + 3);
          push(st, "\u{1F930} Nobody said you'd be replaced. You worried about it anyway, quietly, for weeks.");
        } } },
        { label: "Shrug and go back to what you were doing", fx: { run: (st) => {
          st.flags.sibDue = st.ageDays + 240;
          push(st, "\u{1F930} You said 'okay' and returned to what you were doing. It hadn't landed yet. It would.");
        } } }
      ] } })
    },
    { id: "newSibBirth", w: 25, minAge: 2, maxAge: 12, cd: 5, cond: (s) => !!s.flags.sibDue && s.ageDays >= s.flags.sibDue, run: (s) => {
      const g = pick(["m", "f"]);
      const nm = candidateName(s, g === "m" ? "M" : "F");
      const key = "sib" + (Object.keys(s.family).filter((k) => k.startsWith("sib")).length + 1);
      s.family[key] = { ...makePerson(nm, g === "m" ? "Younger brother" : "Younger sister", { rel: rnd(55, 85) }), g: g === "m" ? "M" : "F", ageGap: -ageYears(s), kids: 0 };
      s.flags.sibDue = null;
      return { auto: [`\u{1F476} ${nm} arrived \u2014 loud, tiny, and instantly the center of the household. ${s.family.mom.name} looks exhausted and lit up at once.`], fx: { stats: { happiness: 4 } } };
    } },
    // parents' marriage ends
    {
      id: "parentsDivorce",
      i: 1,
      w: 2,
      minAge: 4,
      maxAge: 17,
      cd: 4e3,
      once: true,
      cond: (s) => s.flags.fam_divorceRoll && !s.flags.parentsDivorced && !s.family.mom.deceased && !s.family.dad.deceased,
      run: (s) => ({ event: { emoji: "\u{1F4E6}", title: "Mom and Dad sit you down", text: `The kind of quiet that means something's coming. "We still both love you. That's not changing." What is changing becomes clear over the next few sentences: they're separating.`, options: [
        { label: "Ask to live mostly with Mom", fx: { run: (st) => {
          st.flags.parentsDivorced = true;
          st.flags.livesWith = "mom";
          st.family.dad.rel = clamp(st.family.dad.rel - 8);
          st.stats.happiness = clamp(st.stats.happiness - 10);
          push(st, `\u{1F4E6} You chose. ${st.family.mom.name} held you a beat too long. ${st.family.dad.name} said it was fine and did not look fine. Weekends and holidays, from here.`);
        } } },
        { label: "Ask to live mostly with Dad", fx: { run: (st) => {
          st.flags.parentsDivorced = true;
          st.flags.livesWith = "dad";
          st.family.mom.rel = clamp(st.family.mom.rel - 8);
          st.stats.happiness = clamp(st.stats.happiness - 10);
          push(st, `\u{1F4E6} You chose. ${st.family.dad.name} held you a beat too long. ${st.family.mom.name} said it was fine and did not look fine. Weekends and holidays, from here.`);
        } } },
        { label: "Refuse to pick a side", fx: { run: (st) => {
          st.flags.parentsDivorced = true;
          st.flags.livesWith = "split";
          st.stats.happiness = clamp(st.stats.happiness - 6);
          st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) + 6);
          push(st, "\u{1F4E6} You wouldn't choose, and eventually they stopped asking you to. A bag that lives permanently half-packed, two toothbrushes, two bedrooms that are both a little bit not quite yours.");
        } } }
      ] } })
    },
    // a parent's death (rare)
    {
      id: "parentPasses",
      i: 1,
      w: 1,
      minAge: 3,
      maxAge: 55,
      cd: 5e3,
      cond: (s) => s.flags.fam_deathRoll && (!s.family.mom.deceased || !s.family.dad.deceased),
      run: (s) => {
        const living = ["mom", "dad"].filter((k) => !s.family[k].deceased);
        const key = pick(living);
        const p = s.family[key];
        return { event: { emoji: "\u{1F56F}", title: `${p.name} is gone`, text: `It happened ${ageYears(s) < 12 ? "suddenly, and nobody explained it well enough for it to make sense" : "faster than anyone had prepared for"}. The house has a shape now with a piece missing from it.`, options: [
          { label: "Be strong for the family", fx: { run: (st) => {
            st.family[key].deceased = true;
            st.stats.happiness = clamp(st.stats.happiness - 16);
            st.emergent.discipline = clamp((st.emergent.discipline ?? 50) + 8);
            push(st, `\u{1F56F} You held things together because someone had to and it landed on you. You were good at it. You shouldn't have had to be.`);
          } } },
          { label: "Fall apart, and let people see it", fx: { run: (st) => {
            st.family[key].deceased = true;
            st.stats.happiness = clamp(st.stats.happiness - 20);
            st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) + 8);
            push(st, `\u{1F56F} You didn't perform composure for anyone. It was ugly and loud and honest, and the people who stayed through it are the ones who mattered.`);
          } } },
          { label: "Keep a piece of them close", fx: { run: (st) => {
            st.family[key].deceased = true;
            st.stats.happiness = clamp(st.stats.happiness - 14);
            push(st, `\u{1F56F} You kept something small \u2014 a watch, a scarf, a handwriting sample on a shopping list \u2014 somewhere you'd see it often. Grief needs an object sometimes.`);
          } } }
        ] } };
      }
    },
    // remarriage brings a step-parent
    {
      id: "stepmomArrives",
      i: 1,
      w: 3,
      minAge: 5,
      maxAge: 60,
      cd: 3500,
      once: true,
      cond: (s) => s.flags.fam_dadRemarry && !s.family.stepmom && !s.family.dad.deceased && (s.family.mom.deceased || s.flags.parentsDivorced),
      run: (s) => {
        const nm = pick(nameList(s.profile.country, "f"));
        return { event: { emoji: "\u{1F48D}", title: `${s.family.dad.name} is getting remarried`, text: `You've met ${nm} a handful of times now \u2014 careful dinners, a little too eager to be liked. Today ${s.family.dad.name} tells you it's serious: a wedding, and a new person permanently in the house.`, options: [
          { label: "Welcome them in", fx: { run: (st) => {
            st.family.stepmom = { ...makePerson(nm, "Stepmom", { rel: rnd(50, 75) }), g: "F" };
            st.stats.happiness = clamp(st.stats.happiness + 5);
            addStepsibs(st);
            push(st, `\u{1F48D} You gave it a real chance, and ${nm} noticed, and tried harder because of it. Not a replacement. Something else, that turned out to be worth having.`);
          } } },
          { label: "Keep your distance", fx: { run: (st) => {
            st.family.stepmom = { ...makePerson(nm, "Stepmom", { rel: rnd(25, 45) }), g: "F" };
            addStepsibs(st);
            push(st, `\u{1F48D} Polite. Correct. Nothing more offered, nothing more taken. ${nm} stopped trying quite so hard after a while, which felt like both a relief and a small loss.`);
          } } },
          { label: "Make it difficult", fx: { run: (st) => {
            st.family.stepmom = { ...makePerson(nm, "Stepmom", { rel: rnd(10, 28) }), g: "F" };
            st.family.dad.rel = clamp(st.family.dad.rel - 8);
            st.stats.happiness = clamp(st.stats.happiness - 4);
            addStepsibs(st);
            push(st, `\u{1F48D} You were not, by any measure, welcoming. ${st.family.dad.name} noticed, and it cost you both something. ${nm} kept showing up anyway.`);
          } } }
        ] } };
      }
    },
    {
      id: "stepdadArrives",
      i: 1,
      w: 3,
      minAge: 5,
      maxAge: 60,
      cd: 3500,
      once: true,
      cond: (s) => s.flags.fam_momRemarry && !s.family.stepdad && !s.family.mom.deceased && (s.family.dad.deceased || s.flags.parentsDivorced),
      run: (s) => {
        const nm = pick(nameList(s.profile.country, "m"));
        return { event: { emoji: "\u{1F48D}", title: `${s.family.mom.name} is getting remarried`, text: `You've met ${nm} a handful of times now \u2014 careful dinners, a little too eager to be liked. Today ${s.family.mom.name} tells you it's serious: a wedding, and a new person permanently in the house.`, options: [
          { label: "Welcome them in", fx: { run: (st) => {
            st.family.stepdad = { ...makePerson(nm, "Stepdad", { rel: rnd(50, 75) }), g: "M" };
            st.stats.happiness = clamp(st.stats.happiness + 5);
            addStepsibs(st);
            push(st, `\u{1F48D} You gave it a real chance, and ${nm} noticed, and tried harder because of it. Not a replacement. Something else, that turned out to be worth having.`);
          } } },
          { label: "Keep your distance", fx: { run: (st) => {
            st.family.stepdad = { ...makePerson(nm, "Stepdad", { rel: rnd(25, 45) }), g: "M" };
            addStepsibs(st);
            push(st, `\u{1F48D} Polite. Correct. Nothing more offered, nothing more taken. ${nm} stopped trying quite so hard after a while, which felt like both a relief and a small loss.`);
          } } },
          { label: "Make it difficult", fx: { run: (st) => {
            st.family.stepdad = { ...makePerson(nm, "Stepdad", { rel: rnd(10, 28) }), g: "M" };
            st.family.mom.rel = clamp(st.family.mom.rel - 8);
            st.stats.happiness = clamp(st.stats.happiness - 4);
            addStepsibs(st);
            push(st, `\u{1F48D} You were not, by any measure, welcoming. ${st.family.mom.name} noticed, and it cost you both something. ${nm} kept showing up anyway.`);
          } } }
        ] } };
      }
    }
  ];
  POOL.push(...LATER_FAMILY_POOL);
  function addStepsibs(st) {
    if (Math.random() >= 0.4) return;
    const n = pick([1, 1, 2]);
    const existing = Object.keys(st.family).filter((k) => k.startsWith("stepsib")).length;
    for (let i = 0; i < n; i++) {
      const g = pick(["m", "f"]);
      const nm = candidateName(st, g === "m" ? "M" : "F");
      const gap = rnd(-5, 5);
      st.family["stepsib" + (existing + i + 1)] = {
        ...makePerson(nm, gap < 0 ? g === "m" ? "Younger stepbrother" : "Younger stepsister" : g === "m" ? "Older stepbrother" : "Older stepsister", { rel: rnd(25, 55) }),
        g: g === "m" ? "M" : "F",
        ageGap: gap,
        kids: 0
      };
    }
  }
  function presTarget(s) {
    const g = s.hidden.gender;
    if (g === "Trans woman") return 88;
    if (g === "Trans man") return 12;
    if (g === "Non-binary" || g === "Genderfluid") return 50;
    return s.profile.sex === "Female" ? 82 : 18;
  }
  function presStart(s) {
    return s.profile.sex === "Female" ? 78 : 22;
  }
  function presently(s) {
    return s.emergent.pres ?? presStart(s);
  }
  function presGap(s) {
    return Math.abs(presently(s) - presTarget(s));
  }
  function movePres(st, amt) {
    const t = presTarget(st);
    const cur = presently(st);
    const dir = t > cur ? 1 : -1;
    const next = clamp(cur + dir * Math.min(Math.abs(amt), Math.abs(t - cur)));
    st.emergent.pres = Math.round(next);
    return st.emergent.pres;
  }
  function presLabel(s) {
    const v = presently(s);
    return v > 78 ? "clearly feminine" : v > 60 ? "leaning feminine" : v > 40 ? "androgynous" : v > 22 ? "leaning masculine" : "clearly masculine";
  }
  function dysphoriaLevel(s) {
    if (!s.discovered.gender || !isQueerG(s)) return 0;
    if (s.flags.noDysphoria) return 0;
    let d = 55;
    d += presGap(s) * 0.35;
    if (s.flags.hrt) d -= 22;
    if (s.flags.srg_top) d -= 10;
    if (s.flags.srg_gcs) d -= 12;
    if (s.flags.srg_face) d -= 8;
    if (s.flags.legalName) d -= 5;
    if (usedName(s) !== s.profile.first) d -= 6;
    const outCount = Object.keys(s.outTo).filter((k) => s.outTo[k]).length;
    d -= Math.min(14, outCount * 3);
    if (s.flags.buried) d += 12;
    d -= (s.emergent.selfAwareness ?? 50) * 0.08;
    return Math.max(0, Math.min(100, Math.round(d)));
  }
  var DYSPHORIA_POOL = [
    { id: "dysphoriaDrag", w: 9, minAge: 10, maxAge: 90, cd: 60, cond: (s) => dysphoriaLevel(s) > 30, run: (s) => {
      const d = dysphoriaLevel(s);
      const hard = d > 65;
      return { auto: [pick(hard ? [
        "\u{1F311} A bad stretch. Mirrors became things to route around, photos became unbearable, and getting dressed took forty minutes of negotiation with yourself.",
        "\u{1F311} Your own voice on a recording undid your whole afternoon.",
        "\u{1F311} Someone said your old name in a crowded room and the rest of the day happened underwater.",
        "\u{1F311} You lay awake doing the arithmetic of years \u2014 how long until, how much it costs, whether you'll ever get there."
      ] : [
        "\u{1F32B} A low hum of wrongness all week. Not a crisis. Just weather you can't step out of.",
        "\u{1F32B} You caught your reflection at an angle you weren't ready for and lost twenty minutes to it.",
        "\u{1F32B} Getting dressed took three attempts and a compromise you resented."
      ])], fx: { stats: { happiness: hard ? -rnd(4, 8) : -rnd(1, 4), health: hard ? -1 : 0 } } };
    } },
    { id: "dysphoriaEase", w: 5, minAge: 10, maxAge: 90, cd: 200, cond: (s) => s.discovered.gender && isQueerG(s) && dysphoriaLevel(s) < 30, run: (s) => ({ auto: [pick([
      "\u2600\uFE0F A whole week where you didn't think about it once. You only noticed afterwards, and the noticing was its own quiet joy.",
      "\u2600\uFE0F You caught your reflection and just carried on walking. That used to be impossible.",
      "\u2600\uFE0F Someone used your name and pronouns without thinking, and your body registered it as safety before your brain caught up."
    ])], fx: { stats: { happiness: +rnd(3, 7) } } }) },
    // living visibly differently gets you clocked, medical transition or not
    {
      id: "presQuestioned",
      i: 1,
      w: 5,
      minAge: 12,
      maxAge: 90,
      cd: 400,
      cond: (s) => s.discovered.gender && isQueerG(s) && presGap(s) < 55 && Math.abs(presently(s) - presStart(s)) > 18 && Object.keys(s.outTo).filter((k) => s.outTo[k]).length < 3,
      run: (s) => {
        const medical = !!s.flags.hrt;
        return { event: { emoji: "\u2753", title: "Someone's working it out", text: pick([
          `A colleague looks at you a beat too long and asks, carefully, "Are you... going through something? You seem different lately."`,
          `Someone you barely know asks what pronouns you use. Not unkindly. Just directly, in a way nobody has before.`,
          `"You've changed," an acquaintance says, and leaves an obvious gap where the question would go.`
        ]) + (medical ? " Your face has been changing for months. People aren't blind." : " You haven't changed anything medical \u2014 just how you dress, how you speak, how you hold yourself. It's apparently enough."), options: [
          { label: "Tell them the truth", fx: { run: (st) => {
            st.emergent.courage = clamp((st.emergent.courage ?? 40) + 8);
            st.stats.happiness = clamp(st.stats.happiness + 7);
            st.flags.outCasual = (st.flags.outCasual || 0) + 1;
            push(st, "\u2753 You told them, plainly, in a corridor, in about nine words. They said 'okay, cool' and asked a sensible follow-up question. Not every disclosure is an event.");
          } } },
          { label: "Deflect \u2014 'new haircut'", fx: { stats: { happiness: -5 }, emergent: { prudence: 4 }, feed: "\u2753 You blamed a haircut. They accepted it in the way people accept things they've decided not to push on. The deflection cost you a little more than it saved." } },
          { label: "Ask what they mean by different", fx: { run: (st) => {
            if (Math.random() < 0.5) {
              st.stats.happiness = clamp(st.stats.happiness + 4);
              push(st, "\u2753 You turned it back on them. They got flustered, apologised, and were noticeably more careful with you afterwards.");
            } else {
              st.stats.happiness = clamp(st.stats.happiness - 4);
              push(st, "\u2753 You asked what they meant. They said 'nothing, forget it' and the air stayed strange between you for months.");
            }
          } } }
        ] } };
      }
    },
    // being on hormones while closeted is a hard thing to hide
    {
      id: "hrtClocked",
      i: 1,
      w: 6,
      minAge: 14,
      maxAge: 90,
      cd: 300,
      cond: (s) => !!s.flags.hrt && ["mom", "dad"].some((k) => closetedFrom(s, k)),
      run: (s) => {
        const k = ["mom", "dad"].find((k2) => closetedFrom(s, k2));
        const p = s.family[k];
        const months = Math.floor((s.ageDays - s.flags.hrt) / 30);
        const how = months < 8 ? pick([
          `${p.name} found the packet in your bag. They're holding it, not reading it, waiting for you to speak.`,
          `"You've been to the doctor a lot lately," ${p.name} says, in the voice that isn't really a question.`
        ]) : pick([
          `${p.name} has been looking at your face across the dinner table for weeks. Tonight they say it: "Something's different. Don't tell me it's nothing."`,
          `Your voice, your skin, the shape of you \u2014 ${p.name} isn't stupid, and today they stop pretending to be.`,
          `${p.name} found the prescription. Not hidden well enough, or maybe you wanted it found.`
        ]);
        return { event: { emoji: "\u{1F48A}", title: "They've noticed", text: how, options: [
          { label: "Tell them everything", fx: { run: (st) => {
            st.outTo[k] = true;
            const q = st.family[k];
            if (!q.known.includes("acceptance")) q.known.push("acceptance");
            st.pending = comeOutReact(st, "family", k, -2, "confronted").pending;
          } } },
          { label: "Lie \u2014 say it's for something else", fx: { run: (st) => {
            bumpSuspicion(st, k, 22);
            st.stats.happiness = clamp(st.stats.happiness - 9);
            push(st, `\u{1F48A} You invented a condition and a doctor's name. ${st.family[k].name} accepted it out loud and did not accept it at all. The lie now lives in the house with you both.`);
          } } },
          { label: "Say nothing and leave the room", fx: { run: (st) => {
            bumpSuspicion(st, k, 30);
            st.stats.happiness = clamp(st.stats.happiness - 6);
            push(st, `\u{1F48A} You walked out mid-question. Nothing was said and everything was said. ${st.family[k].name} knows, now, without being told.`);
          } } }
        ] } };
      }
    }
  ];
  POOL.push(...DYSPHORIA_POOL);
  var BOOK_GENRES = {
    novel: { name: "Literary novel", emoji: "\u{1F4D5}", fx: { smarts: 3, happiness: 4 }, skill: "lit" },
    scifi: { name: "Science fiction", emoji: "\u{1F680}", fx: { smarts: 4, happiness: 4 }, skill: "science" },
    mystery: { name: "Mystery", emoji: "\u{1F50E}", fx: { smarts: 3, happiness: 5 }, skill: "lit" },
    history: { name: "History", emoji: "\u{1F3DB}", fx: { smarts: 5, happiness: 2 }, skill: "history" },
    poetry: { name: "Poetry", emoji: "\u{1F54A}", fx: { smarts: 2, happiness: 6 }, skill: "arts" },
    science: { name: "Popular science", emoji: "\u{1F52C}", fx: { smarts: 6, happiness: 2 }, skill: "science" },
    memoir: { name: "Memoir", emoji: "\u{1F4AC}", fx: { smarts: 3, happiness: 5 }, skill: "lit" },
    queer: { name: "Queer memoir", emoji: "\u{1F3F3}\uFE0F\u200D\u{1F308}", fx: { smarts: 3, happiness: 8 }, skill: "lit", queer: 1 },
    romance: { name: "Romance", emoji: "\u{1F497}", fx: { smarts: 1, happiness: 7 }, skill: "lit" },
    horror: { name: "Horror", emoji: "\u{1F56F}", fx: { smarts: 2, happiness: 4 }, skill: "lit" }
  };
  var BOOK_TITLES = {
    novel: ["The Weight of Ordinary Days", "Salt and Cinders", "A House Without Corners", "The Long Tuesday"],
    scifi: ["The Cassini Directive", "Nine Deaths of the Ark", "Signal from Thessaly", "Vacuum Bloom"],
    mystery: ["The Quiet Client", "Ash on the Doorstep", "What the Gardener Saw", "Cold Harbour"],
    history: ["Empire of Paper", "The Century That Broke", "Bread, Salt, Revolution", "Lines Drawn in Sand"],
    poetry: ["Small Instruments", "Field Notes for the Sleepless", "Bright Interruptions", "The Hour Before"],
    science: ["The Restless Cell", "Everything Is Made of Something", "A Short Book About Time", "The Accidental Universe"],
    memoir: ["I Was There Too", "Kitchen Table Years", "Notes From the Cheap Seats", "How I Learned to Leave"],
    queer: ["Names We Gave Ourselves", "The Boy in the Blue Dress", "Paper Thin, Steel Spine", "We Were Always Here"],
    romance: ["Second Best Kiss", "The Understudy's Heart", "Nine Weeks in Lisbon", "Almost, Always"],
    horror: ["The Tenant Below", "Something Is Counting", "Hollowmere", "The Long Hallway"]
  };
  function makeBook(s) {
    const canQueer = s.discovered.orientation && isQueerO(s) || s.discovered.gender && isQueerG(s);
    const keys = Object.keys(BOOK_GENRES).filter((k) => !BOOK_GENRES[k].queer || canQueer && yearOf(s) >= 1970);
    const g = pick(keys);
    return { genre: g, title: pick(BOOK_TITLES[g]), pages: rnd(6, 42) * 10, read: 0 };
  }
  function bookshelfMenu(state) {
    const s = pClone(state);
    if (!s.flags.book) s.flags.book = makeBook(s);
    const b = s.flags.book;
    const cfg = BOOK_GENRES[b.genre];
    const pct = Math.round(b.read / b.pages * 100);
    const left = b.pages - b.read;
    s.pending = { emoji: "\u{1F4DA}", title: b.title, text: `${cfg.emoji} ${cfg.name} \xB7 ${b.pages} pages \xB7 ${b.read === 0 ? "unopened" : `page ${b.read} of ${b.pages} (${pct}%)`}`, options: [
      { label: `Read a chapter (~${Math.min(left, 40)} pages)`, fx: { run: (st) => readPages(st, rnd(25, 45)) } },
      { label: `Read for the whole evening (~${Math.min(left, 110)} pages)`, fx: { run: (st) => {
        readPages(st, rnd(80, 130));
        st.stats.health = clamp(st.stats.health - 1);
      } } },
      { label: "Stay up far too late finishing it", cond: (st) => st.flags.book && st.flags.book.pages - st.flags.book.read <= 220, fx: { run: (st) => {
        readPages(st, 999);
        st.stats.health = clamp(st.stats.health - 3);
        push(st, "\u{1F319} You finished it at 3 a.m. and lay there staring at the ceiling. Worth every lost hour.");
      } } },
      { label: "Abandon it \u2014 life's too short", cond: (st) => st.flags.book && st.flags.book.read > 0, fx: { run: (st) => {
        push(st, `\u{1F4D5} You gave up on ${st.flags.book.title} at page ${st.flags.book.read}. No regrets, some guilt.`);
        st.flags.book = makeBook(st);
        st.stats.happiness = clamp(st.stats.happiness - 1);
      } } },
      { label: "Find something else to read", cond: (st) => st.flags.book && st.flags.book.read === 0, fx: { run: (st) => {
        st.flags.book = makeBook(st);
        push(st, `\u{1F4DA} You swapped it for ${st.flags.book.title}.`);
      } } },
      CANCEL
    ] };
    return s;
  }
  function readPages(st, n) {
    const b = st.flags.book;
    const cfg = BOOK_GENRES[b.genre];
    const before = b.read;
    b.read = Math.min(b.pages, b.read + n);
    const done = b.read >= b.pages;
    const frac = (b.read - before) / 100;
    st.stats.smarts = clamp(st.stats.smarts + Math.max(1, Math.round(cfg.fx.smarts * frac)));
    st.stats.happiness = clamp(st.stats.happiness + Math.max(1, Math.round(cfg.fx.happiness * frac)));
    if (cfg.skill && st.education.subjects[cfg.skill] !== void 0) st.education.subjects[cfg.skill] = clamp(st.education.subjects[cfg.skill] + Math.max(1, Math.round(2 * frac)));
    if (done) {
      st.flags.booksRead = (st.flags.booksRead || 0) + 1;
      st.stats.happiness = clamp(st.stats.happiness + 4);
      push(st, cfg.queer ? `\u{1F4D6} Finished ${b.title} (${b.pages} pages). Someone wrote your life down before you'd lived it. You read the last page twice and sat very still. Books read: ${st.flags.booksRead}.` : `\u{1F4D6} Finished ${b.title} \u2014 all ${b.pages} pages. ${pick(["The ending earned itself.", "You'll be thinking about it for weeks.", "Good, not great, but yours."])} Books read: ${st.flags.booksRead}.`);
      st.flags.book = makeBook(st);
    } else {
      push(st, `\u{1F4D6} Read to page ${b.read} of ${b.title}. ${pick(["It's got its hooks in.", "Slow going, but it's building.", "You keep meaning to stop and don't."])}`);
    }
  }
  var GAME_ERAS = [
    { y: 1975, items: ["Pong", "a wood-panelled console with two dials"] },
    { y: 1983, items: ["an arcade cabinet down the road", "a home computer that loads from tape"] },
    { y: 1992, items: ["a 16-bit console", "a shareware disk from a magazine"] },
    { y: 2001, items: ["a boxy console and a memory card", "a PC game with three CDs"] },
    { y: 2010, items: ["an online shooter with voice chat", "a fantasy RPG with 90 hours in it"] },
    { y: 2020, items: ["a co-op game with friends across three time zones", "an indie game that made you cry"] }
  ];
  function gameFlavor(s) {
    const y = yearOf(s);
    const era = [...GAME_ERAS].reverse().find((e) => y >= e.y);
    return era ? pick(era.items) : "a board game, because it's " + y;
  }
  function roomMenu(state) {
    const s = pClone(state);
    const age = ageYears(s);
    const opts = [
      {
        card: { emoji: "\u{1F4DA}", name: "Bookshelf", sub: s.flags.book ? s.flags.book.title : "pick something to read", tag: s.flags.booksRead ? `${s.flags.booksRead} read` : "" },
        fx: { run: (st) => {
          if (!st.flags.book) st.flags.book = makeBook(st);
          st.pending = bookshelfMenu(st).pending;
        } }
      },
      {
        card: { emoji: "\u{1F3AE}", name: "Play games", sub: gameFlavor(s), tag: "" },
        fx: { run: (st) => {
          st.stats.happiness = clamp(st.stats.happiness + rnd(4, 8));
          st.emergent.gaming = clamp((st.emergent.gaming ?? 20) + 4);
          if (Math.random() < 0.3) st.stats.smarts = clamp(st.stats.smarts + 1);
          push(st, `\u{1F3AE} Hours vanished into ${gameFlavor(st)}. ${pick(["You got good at it. Nobody will ever pay you for this.", "One more level became four more hours.", "You and your own reflexes against the world, and you won."])}`);
        } }
      },
      {
        card: { emoji: "\u{1F3A7}", name: "Music, loud", sub: "door shut, world out", tag: "" },
        fx: { run: (st) => {
          st.stats.happiness = clamp(st.stats.happiness + rnd(3, 7));
          st.emergent.music = clamp((st.emergent.music ?? 20) + 3);
          push(st, pick([`\u{1F3A7} One album, start to finish, lying on the floor. The correct way to listen to anything.`, `\u{1F3A7} You played the same song eleven times. It was doing something necessary.`]));
        } }
      },
      {
        card: { emoji: "\u{1F4D3}", name: "Write in your journal", sub: "the private version", tag: "" },
        fx: { run: (st) => {
          st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) + 5);
          st.stats.happiness = clamp(st.stats.happiness + 3);
          push(st, pick([`\u{1F4D3} You wrote it all down \u2014 the true version, not the one you say out loud. Cheaper than therapy, less effective, still worth it.`, `\u{1F4D3} Three pages of handwriting that would embarrass you in ten years and save you tonight.`]));
        } }
      },
      {
        card: { emoji: "\u{1F634}", name: "Nap / do nothing", sub: "restorative uselessness", tag: "" },
        fx: { run: (st) => {
          st.stats.health = clamp(st.stats.health + rnd(2, 5));
          st.stats.happiness = clamp(st.stats.happiness + 2);
          push(st, "\u{1F634} You did absolutely nothing for a whole afternoon, on purpose. The most underrated activity available to a human being.");
        } }
      }
    ];
    const canExpress = age >= 8;
    if (canExpress) opts.push({
      card: { emoji: "\u{1FA9E}", name: "Try things on", sub: "clothes, makeup, the mirror", tag: s.discovered.gender && isQueerG(s) ? "euphoria" : "" },
      hi: s.discovered.gender && isQueerG(s) ? 1 : 0,
      fx: { run: (st) => {
        st.pending = expressMenu(st).pending;
      } }
    });
    opts.push(CANCEL);
    s.pending = { emoji: "\u{1F6AA}", title: "Your room", text: age < 18 ? "Door shut. The one space that's yours." : "Your own space, at last \u2014 or at least a door that closes.", layout: "grid", options: opts };
    return s;
  }
  function expressMenu(state) {
    const s = pClone(state);
    const trans = s.discovered.gender && isQueerG(s);
    const t = presTarget(s);
    const fem = t > 50;
    const opts = [];
    const doExpress = (st, amt, joyBase, line, alone, kind) => {
      const skillKey = kind === "makeup" ? "makeupSkill" : kind === "clothes" ? "stylingSkill" : null;
      const lvl = skillKey ? st.emergent[skillKey] ?? 0 : 0;
      const tier = lvl < 20 ? 0 : lvl < 50 ? 1 : lvl < 80 ? 2 : 3;
      const v = movePres(st, amt * (1 + tier * 0.15));
      const trans2 = st.discovered.gender && isQueerG(st);
      const joy = (trans2 ? joyBase + rnd(3, 7) : joyBase) + tier * 2;
      st.stats.happiness = clamp(st.stats.happiness + joy);
      if (skillKey) st.emergent[skillKey] = clamp(lvl + rnd(4, 9));
      gainStyle(st, kind === "clothes" ? 4 : 2, kind === "makeup" ? 4 : 1);
      if (tier >= 2) st.stats.looks = clamp(st.stats.looks + 1);
      if (trans2) st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) + 2);
      const progress = skillKey ? [
        pick([" The first attempt was a war crime. You are not discouraged; you are furious and committed.", " Uneven, smudged, and objectively bad \u2014 and you did it again straight after."]),
        pick([" Better than last time. Still forty minutes for something that should take ten.", " You're starting to know which bits matter and which bits you were overthinking."]),
        pick([" Fifteen minutes, no reference photo, and it looked deliberate.", " Muscle memory now. You talked to someone while doing it and it still came out right."]),
        pick([" Effortless. People have started asking you to do theirs.", " You could do this in a moving car with a hand mirror, and have."])
      ][tier] : "";
      push(st, line + progress + (trans2 ? ` ${pick(["For a few minutes you looked like the person in your head, and the relief was physical.", "You stood there longer than you meant to. That was you. That's what you look like.", "Euphoria is a real thing and it lives in small mirrors on ordinary afternoons."])}` : ""));
      if (alone && st.flags.hrt) bumpSuspicion(st, pick(["mom", "dad"]), 3);
    };
    opts.push({
      card: { emoji: fem ? "\u{1F484}" : "\u{1FA92}", name: fem ? "Makeup" : "Shave and groom", sub: fem ? "badly at first, then less badly" : "the ritual of it", tag: "" },
      fx: { run: (st) => doExpress(st, 4, 3, fem ? `\u{1F484} Makeup at the mirror, ${(st.emergent.makeupSkill ?? 0) < 20 ? "with a video paused every eight seconds" : "no tutorial needed now"}.` : `\u{1FA92} The whole ritual, slowly, properly \u2014 and the face looking back was closer to right.`, true, "makeup") }
    });
    opts.push({
      card: { emoji: "\u{1F457}", name: "Try on clothes", sub: fem ? "dresses, skirts, softer lines" : "binder, shirts, harder lines", tag: "" },
      fx: { run: (st) => doExpress(st, 5, 3, fem ? `\u{1F457} Door locked, clothes that aren't officially yours, and a full-length mirror.` : `\u{1F455} A binder ordered discreetly, a shirt that sits flat, a silhouette that finally reads right.`, true, "clothes") }
    });
    opts.push({
      card: { emoji: "\u{1F487}", name: "Change your hair", sub: "the cheapest transformation", tag: "" },
      fx: { run: (st) => {
        doExpress(st, 7, 4, `\u{1F487} You changed your hair \u2014 ${fem ? "grown out, or a wig kept somewhere private" : "cut short, finally, properly short"}.`, false, "clothes");
        st.stats.looks = clamp(st.stats.looks + rnd(1, 4));
      } }
    });
    if (trans) {
      opts.push({
        card: { emoji: "\u{1F5E3}", name: "Practise your voice", sub: "pitch, resonance, patience", tag: `${s.emergent.voiceTraining ?? 0}/100` },
        fx: { run: (st) => {
          st.emergent.voiceTraining = clamp((st.emergent.voiceTraining ?? 0) + rnd(4, 9));
          movePres(st, 3);
          st.stats.happiness = clamp(st.stats.happiness + rnd(2, 6));
          push(st, `\u{1F5E3} Recordings, exercises, wincing at playback. ${(st.emergent.voiceTraining ?? 0) > 60 ? "It's landing now \u2014 the voice in the recording is starting to sound like you." : "Slow, unglamorous work. It moves."}`);
        } }
      });
      opts.push({
        card: { emoji: "\u{1F4F8}", name: "Take photos of yourself", sub: "evidence for the bad days", tag: "" },
        fx: { run: (st) => {
          const d = dysphoriaLevel(st);
          if (d > 60) {
            st.stats.happiness = clamp(st.stats.happiness - 5);
            push(st, "\u{1F4F8} You took photos and could not look at them. Deleted, all of them, and sat on the edge of the bed for a while.");
          } else {
            st.stats.happiness = clamp(st.stats.happiness + 7);
            push(st, "\u{1F4F8} A dozen photos, three of them good, one of them kept forever. Proof, for the days you won't believe it.");
          }
        } }
      });
    }
    if (presTarget(s) < 50 && s.discovered.gender && isQueerG(s)) opts.push({
      card: { emoji: "\u{1F9E2}", name: "Passing", sub: "binder, packer, voice, stance", tag: "" },
      hi: 1,
      fx: { run: (st) => {
        st.pending = mascKitMenu(st).pending;
      } }
    });
    opts.push({
      card: { emoji: "\u{1FAE5}", name: "Who sees you", sub: Object.keys(hiddenFrom(s)).length ? `hiding from ${Object.keys(hiddenFrom(s)).length}` : "manage who gets the real version", tag: "" },
      fx: { run: (st) => {
        st.pending = concealMenu(st).pending;
      } }
    });
    opts.push({
      card: { emoji: "\u{1F9F9}", name: "Just tidy up", sub: "control, in small doses", tag: "" },
      fx: { run: (st) => {
        st.stats.happiness = clamp(st.stats.happiness + 3);
        st.emergent.discipline = clamp((st.emergent.discipline ?? 50) + 3);
        push(st, "\u{1F9F9} You cleaned the whole room. Nothing else in your life is fixable today, but the floor is visible.");
      } }
    });
    opts.push(CANCEL);
    s.pending = { emoji: "\u{1FA9E}", title: "The mirror", text: trans ? `Presentation: ${presLabel(s)}. ${presGap(s) > 40 ? "A long way from where you need to be." : presGap(s) > 15 ? "Getting closer." : "Close to right, now."}` : "A door that locks and a mirror that doesn't judge.", layout: "grid", options: opts };
    return s;
  }
  function parentsRoomMenu(state) {
    const s = pClone(state);
    const age = ageYears(s);
    const opts = [
      { label: "Snoop through their things", fx: { run: (st) => {
        if (Math.random() < 0.3) {
          const finds = ["a folder of letters from someone who isn't your other parent", "photographs of a version of them you've never met \u2014 young, laughing, somewhere far away", "paperwork about money that explains a lot of quiet arguments", "a small box you weren't supposed to find, and put back exactly as it was"];
          st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) + 6);
          st.stats.happiness = clamp(st.stats.happiness - 3);
          push(st, `\u{1F50D} You found ${pick(finds)}. You have been carrying it ever since.`);
        } else if (Math.random() < 0.25) {
          const par = pick(["mom", "dad"]);
          st.family[par].rel = clamp(st.family[par].rel - 12);
          push(st, `\u{1F50D} ${st.family[par].name} walked in. There was no good explanation and you didn't have a bad one ready either.`);
        } else push(st, "\u{1F50D} Nothing but tax documents and a very old chocolate bar. Some rooms keep their secrets.");
      } } },
      { label: "Borrow something of theirs", cond: (st) => age < 25, fx: { run: (st) => {
        const trans = st.discovered.gender && isQueerG(st);
        if (trans) {
          movePres(st, 4);
          st.stats.happiness = clamp(st.stats.happiness + 8);
          push(st, `\u{1F6AA} You borrowed something from their wardrobe and wore it in front of the mirror with the door locked. Put back before anyone noticed, folded exactly as found. One of the first times you saw yourself.`);
        } else {
          st.stats.happiness = clamp(st.stats.happiness + 3);
          push(st, "\u{1F6AA} You borrowed something of theirs without asking. It suited you better and everyone knew it.");
        }
      } } },
      { label: "Sit and talk with them", fx: { run: (st) => {
        const par = pick(["mom", "dad"]);
        st.family[par].rel = clamp(st.family[par].rel + rnd(5, 11));
        st.stats.happiness = clamp(st.stats.happiness + 4);
        push(st, `\u2615 You sat on the end of their bed and talked for an hour about nothing much. ${st.family[par].name} seemed glad you'd come in. These are the ones you remember.`);
      } } },
      CANCEL
    ];
    s.pending = { emoji: "\u{1F6AA}", title: "Your parents' room", text: "The door's ajar. It always feels slightly forbidden in here, even when it isn't.", options: opts };
    return s;
  }
  var HOME_GROUP = { id: "home", emoji: "\u{1F3E0}", name: "At home", cond: (s) => !inPrison(s) && !s.flags.homeless, items: [
    { id: "room", minAge: 3, emoji: "\u{1F6AA}", label: "Your room", cost: 1, special: "room" },
    { id: "parentsroom", minAge: 4, emoji: "\u{1F6CF}", label: "Your parents' room", cost: 1, special: "parentsroom", cond: (s) => ageYears(s) < 26 && !s.flags.movedOut && !s.flags.homeless && !s.flags.cohabiting && !s.spouse && !s.flags.couchAt && (!s.family.mom.deceased || !s.family.dad.deceased) }
  ] };
  ACT_GROUPS.push(HOME_GROUP);
  function visibleLean(s) {
    const b = s.body || {};
    let v = presently(s) - presStart(s);
    const fem = s.profile.sex !== "Male";
    const nailsPainted = b.nails && !["clear", "neat"].includes(b.nails);
    if (nailsPainted) v += fem ? 0 : 16;
    if (b.hairLean) v += b.hairLean * 0.7;
    if (b.color && ["pink", "blue", "green"].some((c) => String(b.color).includes(c))) v += fem ? 2 : 5;
    return v;
  }
  function nonconformity(s) {
    const v = visibleLean(s);
    const wrongWay = s.profile.sex === "Male" ? v > 0 : v < 0;
    return wrongWay ? Math.min(100, Math.round(Math.abs(v) * 1.6)) : 0;
  }
  function styleSense(s) {
    return s.emergent.styleSense ?? 30;
  }
  function grooming(s) {
    return s.emergent.grooming ?? 35;
  }
  function styleRating(s) {
    const b = s.body || {};
    let r = styleSense(s) * 0.4 + grooming(s) * 0.3 + (s.stats.looks ?? 50) * 0.3;
    if (b.hair) r += 4;
    if (b.color) r += 2;
    if (b.nails) r += 2;
    if (s.ageDays - (b.wax || -9999) < 400) r += 2;
    return clamp(Math.round(r));
  }
  function styleLabel(s) {
    const r = styleRating(s);
    return r > 82 ? "striking" : r > 66 ? "put together" : r > 48 ? "presentable" : r > 30 ? "unfussed" : "given up, frankly";
  }
  function gainStyle(st, sense, groom) {
    if (sense) st.emergent.styleSense = clamp(styleSense(st) + sense);
    if (groom) st.emergent.grooming = clamp(grooming(st) + groom);
  }
  function hiddenFrom(s) {
    return s.flags.hideStyle || {};
  }
  function isHidingFrom(s, k) {
    return !!hiddenFrom(s)[k];
  }
  function concealTargets(s) {
    const out = [];
    ["mom", "dad"].forEach((k) => {
      if (s.family[k] && !s.family[k].deceased) out.push([k, s.family[k], "family"]);
    });
    Object.keys(s.family).filter((k) => k.startsWith("sib")).forEach((k) => out.push([k, s.family[k], "family"]));
    Object.entries(s.friends).filter(([, p]) => !p.pet).slice(0, 4).forEach(([k, p]) => out.push([k, p, "friends"]));
    return out;
  }
  function concealMenu(state) {
    const s = pClone(state);
    const nc = nonconformity(s);
    const targets = concealTargets(s);
    s.pending = {
      emoji: "\u{1FAE5}",
      title: "Who doesn't get to see this",
      layout: "grid",
      text: nc < 8 ? "Nothing about how you look would raise an eyebrow right now \u2014 but you can still decide who gets the unedited version later." : `You're presenting noticeably differently. Hiding it from someone means changing before you see them, washing it off, keeping two wardrobes. It works \u2014 until it doesn't.`,
      options: [
        ...targets.map(([k, p]) => ({
          card: { emoji: isHidingFrom(s, k) ? "\u{1FAE5}" : "\u{1F441}", name: p.name, sub: p.role, tag: isHidingFrom(s, k) ? "\u2713 hiding" : "sees you" },
          hi: isHidingFrom(s, k) ? 1 : 0,
          fx: { run: (st) => {
            if (!st.flags.hideStyle) st.flags.hideStyle = {};
            if (st.flags.hideStyle[k]) delete st.flags.hideStyle[k];
            else st.flags.hideStyle[k] = true;
            st.pending = concealMenu(st).pending;
          } }
        })),
        { label: "Done", fx: { run: (st) => {
          const n = Object.keys(hiddenFrom(st)).length;
          if (n === 0) push(st, `\u{1F441} Nobody's on the list. Everyone gets the same version of you.`);
          else {
            const names = Object.keys(hiddenFrom(st)).map((k) => {
              const t = concealTargets(st).find(([kk]) => kk === k);
              return t ? t[1].name : k;
            });
            push(st, `\u{1FAE5} You'll change before you see ${names.slice(0, 3).join(", ")}${names.length > 3 ? ` and ${names.length - 3} more` : ""}. Several versions of yourself, on a schedule.`);
            st.stats.happiness = clamp(st.stats.happiness - Math.min(6, n * 2));
          }
        } } }
      ]
    };
    return s;
  }
  function styleReaction(s, key, group) {
    const p = s[group] && s[group][key] || s.family[key] || s.friends[key];
    if (!p) return null;
    const era = localAcceptance(s);
    const nc = nonconformity(s);
    const score = p.acceptance * (0.4 + era / 170) + era * 0.3 + p.rel * 0.15 - nc * 0.25;
    return { p, score, era, nc };
  }
  var STYLE_POOL = [
    // someone clocks the nails / the haircut / the whole silhouette
    {
      id: "styleNoticed",
      i: 1,
      w: 6,
      minAge: 8,
      maxAge: 90,
      cd: 260,
      cond: (s) => nonconformity(s) > 22 && concealTargets(s).some(([k]) => !isHidingFrom(s, k)),
      run: (s) => {
        const opts = concealTargets(s).filter(([k]) => !isHidingFrom(s, k));
        const [key, p, group] = pick(opts);
        const r = styleReaction(s, key, group);
        const b = s.body || {};
        const what = b.nails && !["clear", "neat"].includes(b.nails) ? `your nails (${b.nails})` : b.hair ? `your hair` : `the way you've been dressing`;
        const warm = r.score > 55;
        const cold = r.score < 28;
        return { event: {
          emoji: "\u{1F441}",
          title: `${p.name} notices`,
          text: warm ? `${p.name} spots ${what} and says, with real warmth, "that really suits you." No caveat, no joke afterwards.` : cold ? `${p.name} looks at ${what} for a long second. "${pick([`What is that supposed to be?`, `You're not going out like that.`, `Is this a phase, or...?`])}" The temperature in the room drops.` : `${p.name} clocks ${what} and does the thing where they decide not to say anything, visibly.`,
          options: [
            { label: warm ? "Take the compliment" : `"I like it. That's the whole reason."`, fx: { run: (st) => {
              const q = st[group] && st[group][key] || st.family[key] || st.friends[key];
              if (warm) {
                q.rel = clamp(q.rel + 8);
                st.stats.happiness = clamp(st.stats.happiness + 9);
                push(st, `\u{1F441} You took it, properly, instead of deflecting. ${p.name} meant it and you let yourself believe it.`);
              } else {
                q.rel = clamp(q.rel - (cold ? 8 : 3));
                st.emergent.courage = clamp((st.emergent.courage ?? 40) + 7);
                st.stats.happiness = clamp(st.stats.happiness + (cold ? 2 : 5));
                push(st, `\u{1F441} You didn't explain or apologise. ${p.name} ${cold ? "didn't like that at all, and you held their eye anyway." : "shrugged, and that was that."}`);
              }
            } } },
            { label: `Laugh it off \u2014 "it's nothing"`, fx: { run: (st) => {
              st.stats.happiness = clamp(st.stats.happiness - 6);
              if (isQueerG(st) && st.discovered.gender) st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) - 2);
              push(st, `\u{1F441} You made it small so nobody had to deal with it. It worked. You went quiet on the way home.`);
            } } },
            ...cold ? [{ label: "Change it back", fx: { run: (st) => {
              const bb = bodyState(st);
              bb.nails = null;
              movePres(st, -6);
              st.stats.happiness = clamp(st.stats.happiness - 11);
              push(st, `\u{1F441} You took it off that night, standing at the sink, and told yourself it didn't matter much anyway.`);
            } } }] : [{ label: "Hide it from them from now on", fx: { run: (st) => {
              if (!st.flags.hideStyle) st.flags.hideStyle = {};
              st.flags.hideStyle[key] = true;
              st.stats.happiness = clamp(st.stats.happiness - 4);
              push(st, `\u{1FAE5} From now on you change before you see ${p.name}. It's exhausting and it buys peace.`);
            } } }]
          ]
        } };
      }
    },
    // the slip: hiding works until you forget
    {
      id: "styleSlip",
      i: 1,
      w: 5,
      minAge: 8,
      maxAge: 90,
      cd: 300,
      cond: (s) => nonconformity(s) > 18 && Object.keys(hiddenFrom(s)).length > 0,
      run: (s) => {
        const keys = Object.keys(hiddenFrom(s));
        const key = pick(keys);
        const p = s.family[key] || s.friends[key];
        if (!p) return { auto: [] };
        const group = s.family[key] ? "family" : "friends";
        const r = styleReaction(s, key, group);
        const how = pick([
          `${p.name} turns up unannounced and you have thirty seconds and no time to change`,
          `you forget entirely \u2014 you're halfway through the door before you remember, and ${p.name} is already looking`,
          `${p.name} sees a photo someone else posted, from a night you were fully yourself`,
          `you fall asleep before taking it off, and ${p.name} is up first`
        ]);
        return { event: { emoji: "\u{1F62C}", title: "Caught out", text: `You've been careful for months. Then ${how}.`, options: [
          { label: "Own it \u2014 you're tired of hiding", fx: { run: (st) => {
            if (st.flags.hideStyle) delete st.flags.hideStyle[key];
            st.emergent.courage = clamp((st.emergent.courage ?? 40) + 9);
            const q = st.family[key] || st.friends[key];
            if (r.score > 45) {
              q.rel = clamp(q.rel + 6);
              st.stats.happiness = clamp(st.stats.happiness + 11);
              push(st, `\u{1F62C} You stopped mid-excuse and just said "this is how I like to look." ${q.name} took it better than the version you'd rehearsed a hundred times.`);
            } else {
              q.rel = clamp(q.rel - 10);
              st.stats.happiness = clamp(st.stats.happiness + 3);
              push(st, `\u{1F62C} You owned it. ${q.name} did not take it well \u2014 but you are done changing at the door for them.`);
            }
            if (isQueerG(st) && st.discovered.gender && !st.outTo[key]) bumpSuspicion(st, key, 25);
          } } },
          { label: "Scramble for an excuse", fx: { run: (st) => {
            const q = st.family[key] || st.friends[key];
            if (Math.random() < 0.55) {
              st.stats.happiness = clamp(st.stats.happiness - 5);
              push(st, `\u{1F62C} A lost bet, a dare, a costume \u2014 you got there in the end and ${q.name} let it go. Your heart didn't slow down for an hour.`);
            } else {
              bumpSuspicion(st, key, 18);
              q.rel = clamp(q.rel - 4);
              st.stats.happiness = clamp(st.stats.happiness - 8);
              push(st, `\u{1F62C} The excuse didn't survive contact. ${q.name} didn't push \u2014 but they've filed it away, and you know it.`);
            }
          } } },
          { label: "Say nothing and hope", fx: { run: (st) => {
            bumpSuspicion(st, key, 12);
            st.stats.happiness = clamp(st.stats.happiness - 4);
            push(st, `\u{1F62C} Neither of you mentioned it. The not-mentioning was louder than anything either of you could have said.`);
          } } }
        ] } };
      }
    }
  ];
  POOL.push(...STYLE_POOL);
  function salonPrice(s, base) {
    const t = COUNTRIES[s.profile.country].tui ?? 0.5;
    return Math.max(2, Math.round(base * (0.35 + t * 0.75)));
  }
  function bodyState(s) {
    if (!s.body) s.body = { hair: null, color: null, nails: null, pedi: false, tan: 0, wax: 0, laserFace: 0, laserBody: 0 };
    return s.body;
  }
  var HAIRSTYLES = [
    { id: "shaved", name: "Shaved to the skin", sub: "nothing to hide behind", lean: -18, price: 10, looks: 0 },
    { id: "buzz", name: "Buzz cut", sub: "clippers, two minutes", lean: -14, price: 12, looks: 0 },
    { id: "crew", name: "Crew cut", sub: "neat, unarguable", lean: -13, price: 16, looks: 2 },
    { id: "fade", name: "Taper fade", sub: "sharp sides", lean: -11, price: 28, looks: 3 },
    { id: "flattop", name: "Flat top", sub: "architectural", lean: -12, price: 26, looks: 2 },
    { id: "crop", name: "Short crop", sub: "tidy, classic", lean: -9, price: 20, looks: 2 },
    { id: "quiff", name: "Quiff", sub: "product-dependent", lean: -7, price: 30, looks: 3 },
    { id: "slick", name: "Slicked back", sub: "means business", lean: -8, price: 24, looks: 3 },
    { id: "sidepart", name: "Side part", sub: "safe in every decade", lean: -5, price: 22, looks: 2 },
    { id: "undercut", name: "Undercut", sub: "long on top", lean: -4, price: 32, looks: 3 },
    { id: "curls", name: "Cropped curls", sub: "let it do its thing", lean: -3, price: 26, looks: 3 },
    { id: "afro", name: "Afro", sub: "shaped and picked out", lean: -2, price: 30, looks: 4 },
    { id: "locs", name: "Locs", sub: "a long-term commitment", lean: 0, price: 90, looks: 4 },
    { id: "braids", name: "Braids", sub: "hours in the chair", lean: 3, price: 85, looks: 4 },
    { id: "shag", name: "Shaggy / mullet", sub: "gloriously undecided", lean: 0, price: 26, looks: 2 },
    { id: "bowl", name: "Bowl cut", sub: "a decision was made", lean: 1, price: 14, looks: -1 },
    { id: "mid", name: "Mid-length, tucked", sub: "quietly androgynous", lean: 4, price: 28, looks: 3 },
    { id: "pixie", name: "Pixie cut", sub: "short but soft", lean: 5, price: 34, looks: 3 },
    { id: "grow", name: "Just a trim \u2014 growing it out", sub: "patience, mostly", lean: 6, price: 15, looks: 1 },
    { id: "shoulder", name: "Shoulder length", sub: "the in-between stage, survived", lean: 7, price: 30, looks: 3 },
    { id: "curtain", name: "Curtain bangs", sub: "frames the face", lean: 8, price: 40, looks: 4 },
    { id: "bob", name: "Blunt bob", sub: "jaw-length, deliberate", lean: 9, price: 38, looks: 4 },
    { id: "lob", name: "Long bob", sub: "softer at the ends", lean: 10, price: 42, looks: 4 },
    { id: "layers", name: "Long layers", sub: "movement, softness", lean: 12, price: 45, looks: 4 },
    { id: "blowout", name: "Blow-out & waves", sub: "an hour of heat", lean: 13, price: 55, looks: 5 },
    { id: "updo", name: "Updo", sub: "for something specific", lean: 14, price: 60, looks: 5 },
    { id: "extend", name: "Extensions", sub: "length, immediately", lean: 16, price: 140, looks: 5 },
    { id: "wig", name: "Fitted wig", sub: "instant, private, yours", lean: 18, price: 120, looks: 5, wig: 1 }
  ];
  var HAIRCOLORS = [
    { id: "natural", name: "Back to natural", price: 30, looks: 1, wild: 0 },
    { id: "darker", name: "A few shades darker", price: 35, looks: 2, wild: 0 },
    { id: "blonde", name: "Blonde", price: 70, looks: 3, wild: 0 },
    { id: "red", name: "Copper red", price: 60, looks: 3, wild: 0 },
    { id: "black", name: "Jet black", price: 45, looks: 2, wild: 0 },
    { id: "pink", name: "Pink", price: 65, looks: 2, wild: 1 },
    { id: "blue", name: "Blue", price: 65, looks: 2, wild: 1 },
    { id: "green", name: "Green", price: 65, looks: 2, wild: 1 },
    { id: "bleach", name: "Bleached platinum", price: 85, looks: 3, wild: 1 }
  ];
  var NAILCOLORS = ["clear", "nude", "french", "soft pink", "coral", "cherry red", "deep plum", "navy", "emerald", "black", "glitter", "chrome"];
  function salonMenu(state) {
    const s = pClone(state);
    const b = bodyState(s);
    const cur = s.profile.curSym;
    const p = (n) => cur + salonPrice(s, n);
    const laserTotal = 8;
    s.pending = {
      emoji: "\u{1F486}",
      title: "Salon & Spa",
      text: `${b.hair ? `Hair: ${b.hair}${b.color ? `, ${b.color}` : ""}.` : "Whatever your hair is doing, it's doing it unsupervised."} ${b.nails ? `Nails: ${b.nails}.` : ""}`.trim(),
      layout: "grid",
      options: [
        {
          card: { emoji: "\u{1F487}", name: "Hair stylist", sub: "cuts, from clippers to layers", tag: p(12) + "+" },
          fx: { run: (st) => {
            st.pending = hairMenu(st).pending;
          } }
        },
        {
          card: { emoji: "\u{1F3A8}", name: "Dye job", sub: "colour, natural or not", tag: p(30) + "+" },
          fx: { run: (st) => {
            st.pending = dyeMenu(st).pending;
          } }
        },
        {
          card: { emoji: "\u{1F485}", name: "Nail salon", sub: "mani, pedi, or both", tag: p(18) + "+" },
          fx: { run: (st) => {
            st.pending = nailMenu(st).pending;
          } }
        },
        {
          card: { emoji: "\u{1F486}", name: "Massage", sub: "an hour of being unclenched", tag: p(50) },
          cond: (st) => st.money >= salonPrice(st, 50),
          fx: { run: (st) => {
            const c = salonPrice(st, 50);
            st.money -= c;
            st.stats.health = clamp(st.stats.health + rnd(2, 5));
            st.stats.happiness = clamp(st.stats.happiness + rnd(4, 8));
            push(st, pick([`\u{1F486} An hour face-down while someone found knots you'd been carrying since a job you left years ago.`, `\u{1F486} You made an undignified noise when they got to your shoulders and you do not apologise for it.`]));
          } }
        },
        {
          card: { emoji: "\u2728", name: "Tanning salon", sub: "colour, at a cost", tag: p(25) },
          cond: (st) => st.money >= salonPrice(st, 25),
          fx: { run: (st) => {
            const c = salonPrice(st, 25);
            st.money -= c;
            const bb = bodyState(st);
            bb.tan = (bb.tan || 0) + 1;
            st.stats.looks = clamp(st.stats.looks + (bb.tan > 6 ? 0 : 2));
            st.stats.happiness = clamp(st.stats.happiness + 2);
            if (bb.tan > 5) {
              st.stats.health = clamp(st.stats.health - 2);
              push(st, `\u2728 Another session. Your skin has started to look like a well-loved handbag, and the salon keeps taking your money.`);
            } else push(st, `\u2728 Twenty minutes under the lamps. You came out a colour not found in your family tree, and felt great about it.`);
          } }
        },
        {
          card: { emoji: "\u{1F56F}", name: "Waxing", sub: "brutal, effective, temporary", tag: p(35) },
          cond: (st) => st.money >= salonPrice(st, 35),
          fx: { run: (st) => {
            st.pending = waxMenu(st).pending;
          } }
        },
        {
          card: { emoji: "\u{1F526}", name: "Laser hair removal", sub: b.laserFace + b.laserBody > 0 ? `course in progress` : "permanent, over many sessions", tag: p(90) + "/session" },
          cond: (st) => yearOf(st) >= 1998,
          hi: s.discovered.gender && isQueerG(s) ? 1 : 0,
          fx: { run: (st) => {
            st.pending = laserMenu(st).pending;
          } }
        },
        CANCEL
      ]
    };
    return s;
  }
  function hairMenu(state) {
    const s = pClone(state);
    const cur = s.profile.curSym;
    const b = bodyState(s);
    const trans = s.discovered.gender && isQueerG(s);
    const fem = presTarget(s) > 50;
    const list = [...HAIRSTYLES].sort((a, c) => fem ? c.lean - a.lean : a.lean - c.lean);
    s.pending = {
      emoji: "\u{1F487}",
      title: "Hair stylist",
      text: b.hair ? `Currently: ${b.hair}. What are we doing?` : "The chair, the cape, the question you never have a good answer to.",
      layout: "grid",
      options: [
        ...list.map((h) => ({
          card: { emoji: h.wig ? "\u{1F471}" : h.lean < -5 ? "\u{1F488}" : h.lean > 5 ? "\u{1F487}" : "\u2702\uFE0F", name: h.name, sub: h.sub, tag: cur + salonPrice(s, h.price) },
          cond: (st) => st.money >= salonPrice(st, h.price),
          hi: trans && (fem && h.lean > 6 || !fem && h.lean < -6) ? 1 : 0,
          fx: { run: (st) => {
            const c = salonPrice(st, h.price);
            st.money -= c;
            const bb = bodyState(st);
            bb.hair = h.name.toLowerCase();
            bb.hairLean = h.lean;
            bb.hairDay = st.ageDays;
            gainStyle(st, 3, 4);
            st.stats.looks = clamp(st.stats.looks + h.looks);
            const towardTarget = presTarget(st) > presently(st) && h.lean > 0 || presTarget(st) < presently(st) && h.lean < 0;
            if (h.lean !== 0) movePres(st, Math.abs(h.lean) * (towardTarget ? 1 : 0.4));
            const t2 = st.discovered.gender && isQueerG(st);
            st.stats.happiness = clamp(st.stats.happiness + (t2 && towardTarget ? rnd(6, 11) : rnd(2, 5)));
            push(st, t2 && towardTarget ? `\u{1F487} ${h.name}. You watched it happen in the mirror and had to keep your face still in front of the stylist. Walking out, the wind hit the back of your neck differently, and you were somebody you recognised.` : `\u{1F487} ${h.name}. ${pick(["You tipped well and left feeling like a slightly better-funded version of yourself.", "It'll look even better in three days when it settles.", "Objectively an improvement. Subjectively, a whole mood."])}`);
            if (h.wig) push(st, `\u{1F471} Kept somewhere it won't be found, for now.`);
          } }
        })),
        CANCEL
      ]
    };
    return s;
  }
  function dyeMenu(state) {
    const s = pClone(state);
    const cur = s.profile.curSym;
    s.pending = {
      emoji: "\u{1F3A8}",
      title: "Dye job",
      text: "Foils, fumes, and two hours of magazines from 2011.",
      layout: "grid",
      options: [
        ...HAIRCOLORS.map((c) => ({
          card: { emoji: c.wild ? "\u{1F308}" : "\u{1F3A8}", name: c.name, sub: c.wild ? "a statement" : "", tag: cur + salonPrice(s, c.price) },
          cond: (st) => st.money >= salonPrice(st, c.price),
          fx: { run: (st) => {
            const cost = salonPrice(st, c.price);
            st.money -= cost;
            const bb = bodyState(st);
            bb.color = c.name.toLowerCase();
            gainStyle(st, 4, 2);
            st.stats.looks = clamp(st.stats.looks + c.looks);
            st.stats.happiness = clamp(st.stats.happiness + (c.wild ? rnd(5, 9) : rnd(2, 5)));
            push(st, c.wild ? `\u{1F308} ${c.name}. ${pick(["Your mother asked if it was permanent in the voice that means she hopes it isn't.", "Three strangers complimented it and one man on a bus had a visible opinion.", "It faded to something even better within a month."])}` : `\u{1F3A8} ${c.name}. Subtle enough that people say 'you look well' without working out why.`);
            if (c.wild && inSchool(st) && SCHOOL_TYPES[st.school?.type || "public"].strict >= 2) {
              st.school.trouble = (st.school.trouble || 0) + 1;
              push(st, `\u{1F3A8} ${st.school.name} has a policy about "natural colours only". You are now in breach of it.`);
            }
          } }
        })),
        CANCEL
      ]
    };
    return s;
  }
  function nailMenu(state) {
    const s = pClone(state);
    const cur = s.profile.curSym;
    const doNails = (st, kind, color, price) => {
      st.money -= price;
      const bb = bodyState(st);
      if (kind !== "pedi") bb.nails = color;
      if (kind !== "mani") bb.pedi = true;
      st.stats.looks = clamp(st.stats.looks + (kind === "both" ? 4 : 2));
      const trans = st.discovered.gender && isQueerG(st);
      const fem = presTarget(st) > 50;
      if (fem && color !== "clear") movePres(st, kind === "both" ? 4 : 3);
      st.stats.happiness = clamp(st.stats.happiness + (trans && fem ? rnd(6, 10) : rnd(3, 6)));
      push(st, kind === "pedi" ? `\u{1F485} Pedicure done. Nobody will see them. You will know.` : trans && fem ? `\u{1F485} ${kind === "both" ? "Mani-pedi" : "Manicure"}, ${color}. You spent the whole bus ride looking at your own hands like they belonged to someone luckier.` : `\u{1F485} ${kind === "both" ? "Mani-pedi" : "Manicure"} in ${color}. ${pick(["You keep catching them in your peripheral vision and it keeps being nice.", "Chipped one within 48 hours, obviously."])}`);
      if (kind !== "pedi" && color !== "clear" && ["mom", "dad"].some((k) => closetedFrom(st, k))) {
        const k = ["mom", "dad"].find((k2) => closetedFrom(st, k2));
        bumpSuspicion(st, k, 6);
      }
    };
    const colorStep = (kind, price) => ({ run: (st) => {
      st.pending = {
        emoji: "\u{1F485}",
        title: "Pick a colour",
        text: kind === "both" ? "Same on hands and feet, or ask and they'll do something different." : "",
        layout: "grid",
        options: [
          ...NAILCOLORS.map((col) => ({
            card: { emoji: "\u{1F485}", name: col[0].toUpperCase() + col.slice(1), sub: "", tag: "" },
            fx: { run: (st2) => doNails(st2, kind, col, salonPrice(st2, price)) }
          })),
          CANCEL
        ]
      };
    } });
    s.pending = {
      emoji: "\u{1F485}",
      title: "Nail salon",
      text: "Acetone, small talk, and forty minutes of not being able to touch your phone.",
      layout: "grid",
      options: [
        { card: { emoji: "\u{1F485}", name: "Manicure", sub: "hands, colour of your choosing", tag: cur + salonPrice(s, 18) }, cond: (st) => st.money >= salonPrice(st, 18), fx: colorStep("mani", 18) },
        {
          card: { emoji: "\u{1F9B6}", name: "Pedicure", sub: "feet, quietly transformative", tag: cur + salonPrice(s, 22) },
          cond: (st) => st.money >= salonPrice(st, 22),
          fx: { run: (st) => doNails(st, "pedi", "neat", salonPrice(st, 22)) }
        },
        { card: { emoji: "\u2728", name: "Mani-pedi", sub: "the full set", tag: cur + salonPrice(s, 34) }, cond: (st) => st.money >= salonPrice(st, 34), fx: colorStep("both", 34) },
        ...bodyState(s).nails ? [{ label: "Take it all off", fx: { run: (st) => {
          const bb = bodyState(st);
          bb.nails = null;
          push(st, "\u{1F485} Acetone and cotton pads at the kitchen table. Back to plain.");
        } } }] : [],
        CANCEL
      ]
    };
    return s;
  }
  function waxMenu(state) {
    const s = pClone(state);
    const cur = s.profile.curSym;
    const areas = [
      { id: "brows", name: "Eyebrows", sub: "shaped, not surprised", price: 15, lean: 4, looks: 3 },
      { id: "face", name: "Face", sub: "upper lip, chin", price: 25, lean: 6, looks: 2 },
      { id: "legs", name: "Legs", sub: "the long haul", price: 40, lean: 5, looks: 2 },
      { id: "body", name: "Chest & back", sub: "smooth, briefly", price: 55, lean: 4, looks: 2 },
      { id: "brazilian", name: "Brazilian", sub: "brave", price: 60, lean: 3, looks: 1 }
    ];
    s.pending = {
      emoji: "\u{1F56F}",
      title: "Waxing salon",
      text: "Warm wax, cloth strips, and a technician who says 'small scratch' immediately before it is not that.",
      layout: "grid",
      options: [
        ...areas.map((a) => ({
          card: { emoji: "\u{1F56F}", name: a.name, sub: a.sub, tag: cur + salonPrice(s, a.price) },
          cond: (st) => st.money >= salonPrice(st, a.price),
          fx: { run: (st) => {
            st.money -= salonPrice(st, a.price);
            const bb = bodyState(st);
            bb.wax = st.ageDays;
            st.stats.looks = clamp(st.stats.looks + a.looks);
            st.stats.health = clamp(st.stats.health - 1);
            if (presTarget(st) > 50) movePres(st, a.lean * 0.5);
            const trans = st.discovered.gender && isQueerG(st);
            st.stats.happiness = clamp(st.stats.happiness + (trans ? rnd(3, 7) : rnd(1, 4)));
            push(st, `\u{1F56F} ${a.name} waxed. ${pick(["You made a sound. The technician has heard worse.", "Smooth for three weeks, regret for about eleven minutes.", "You watched the ceiling and thought about your life choices."])}`);
          } }
        })),
        CANCEL
      ]
    };
    return s;
  }
  var LASER_TOTAL = 8;
  function laserMenu(state) {
    const s = pClone(state);
    const b = bodyState(s);
    const cur = s.profile.curSym;
    const price = salonPrice(s, 90);
    const trans = s.discovered.gender && isQueerG(s);
    const session = (st, area) => {
      const bb = bodyState(st);
      const key = area === "face" ? "laserFace" : "laserBody";
      bb[key] = (bb[key] || 0) + 1;
      st.money -= price;
      const n = bb[key];
      const done = n >= LASER_TOTAL;
      st.stats.health = clamp(st.stats.health - 1);
      const t2 = st.discovered.gender && isQueerG(st);
      if (area === "face" && presTarget(st) > 50) movePres(st, done ? 8 : 2.5);
      else if (presTarget(st) > 50) movePres(st, done ? 4 : 1);
      st.stats.happiness = clamp(st.stats.happiness + (t2 ? done ? 16 : rnd(3, 7) : done ? 8 : 2));
      if (done) {
        st.stats.looks = clamp(st.stats.looks + 5);
        push(st, area === "face" ? t2 ? `\u{1F526} Session ${n} of ${LASER_TOTAL} \u2014 the last one. Years of a shadow you scraped at every single morning, gone permanently. You touched your own jaw in the car and cried in a way that surprised you.` : `\u{1F526} Course complete. Permanently smooth, and no more daily scraping.` : `\u{1F526} Body course complete after ${n} sessions. Permanent, and worth every appointment you dreaded.`);
      } else {
        push(st, `\u{1F526} Session ${n} of ${LASER_TOTAL}. ${pick(["Elastic-band snaps and the smell of singed hair \u2014 unpleasant, and you'd book the next one immediately.", "Six weeks until the next. It comes back patchier every time, which is the point.", "Numbing cream, safety goggles, and forty minutes of flinching."])}`);
      }
    };
    const bar = (n) => `${n}/${LASER_TOTAL}`;
    s.pending = {
      emoji: "\u{1F526}",
      title: "Laser hair removal",
      text: `A course of ${LASER_TOTAL} sessions, six weeks apart, and it doesn't grow back. ${trans ? "For a lot of people this matters more than almost anything else on the list." : ""}`,
      layout: "grid",
      options: [
        {
          card: { emoji: "\u{1F636}", name: "Face & neck", sub: b.laserFace >= LASER_TOTAL ? "course complete" : `session ${(b.laserFace || 0) + 1} of ${LASER_TOTAL}`, tag: b.laserFace >= LASER_TOTAL ? "done" : cur + price },
          cond: (st) => st.money >= price && bodyState(st).laserFace < LASER_TOTAL,
          hi: trans ? 1 : 0,
          fx: { run: (st) => session(st, "face") }
        },
        {
          card: { emoji: "\u{1FAE7}", name: "Body", sub: b.laserBody >= LASER_TOTAL ? "course complete" : `session ${(b.laserBody || 0) + 1} of ${LASER_TOTAL}`, tag: b.laserBody >= LASER_TOTAL ? "done" : cur + price },
          cond: (st) => st.money >= price && bodyState(st).laserBody < LASER_TOTAL,
          fx: { run: (st) => session(st, "body") }
        },
        ...b.laserFace > 0 || b.laserBody > 0 ? [{ label: `Progress: face ${bar(b.laserFace || 0)}, body ${bar(b.laserBody || 0)}`, fx: {} }] : [],
        CANCEL
      ]
    };
    return s;
  }
  var SALON_POOL = [
    { id: "tanRisk", w: 2, minAge: 25, maxAge: 80, cd: 2e3, cond: (s) => (s.body?.tan || 0) >= 8 && !hasCond(s, "cancer"), run: (s) => ({ auto: [`\u2728 A dermatologist took a long look at a mole and used the word "monitor". Years of lamps have a bill attached.`], fx: { stats: { health: -4 }, run: (st) => {
      if (Math.random() < 0.35) giveCondition(st, "cancer");
    } } }) }
  ];
  POOL.push(...SALON_POOL);
  var INTERESTS = ["football", "horses", "comics", "skating", "video games", "poetry", "chemistry", "bands", "cars", "baking", "photography", "theatre", "birdwatching", "fashion", "athletics", "history documentaries", "guitar", "chess", "anime", "religion"];
  var CLIQUE_LIST = ["quiet one", "class clown", "overachiever", "athlete", "artist", "troublemaker", "rich kid", "loner", "gossip", "kind one", "teacher's pet", "drifter", "band kid", "science kid", "popular one"];
  function makeStudentBody(s, n) {
    const out = {};
    const single = SCHOOL_TYPES[s.school.type].single;
    const era = localAcceptance(s);
    const faith = SCHOOL_TYPES[s.school.type].faith || 0;
    for (let i = 0; i < n; i++) {
      const g = single === "F" ? "f" : single === "M" ? "m" : pick(["m", "f", "f", "m", "n"]);
      const nm = candidateName(s, g === "m" ? "M" : g === "f" ? "F" : "NB");
      const mean = rnd(0, 100);
      out["cm" + (i + 1)] = {
        name: nm,
        g: g === "n" ? "N" : g.toUpperCase(),
        clique: pick(CLIQUE_LIST),
        rel: rnd(5, 45),
        smarts: rnd(15, 98),
        mean,
        popularity: rnd(5, 99),
        // how safe they are for a queer classmate: era + school culture + personality
        ally: clamp(Math.round(era * 0.5 + rnd(-25, 45) - faith * 9 - (mean > 70 ? 20 : 0))),
        queer: Math.random() < 0.09,
        interests: [pick(INTERESTS), pick(INTERESTS)].filter((v, idx, a) => a.indexOf(v) === idx),
        known: []
      };
    }
    return out;
  }
  function studentTag(s, c) {
    if (c.rel > 70) return "close";
    if (c.rel > 50) return "friendly";
    if (c.rel > 30) return "known";
    if (c.mean > 70 && c.known.includes("mean")) return "hostile";
    return "barely";
  }
  function schoolPresentMenu(state) {
    const s = pClone(state);
    const sc = s.school;
    if (!sc.present) sc.present = { name: "birth", uniform: "assigned", pe: "assigned", pronouns: false, outTo: [] };
    const p = sc.present;
    const trans = s.discovered.gender && isQueerG(s);
    const chosen = usedName(s);
    const era = localAcceptance(s);
    const strict = SCHOOL_TYPES[sc.type].strict;
    const risky = (base) => Math.max(0, Math.round(base + strict * 8 - era * 0.5));
    const opt = (card, hi, run) => ({ card, hi, fx: { run } });
    const opts = [];
    const permit = (base) => clamp(base + era * 0.75 - strict * 12 - (SCHOOL_TYPES[sc.type].faith || 0) * 14);
    opts.push(opt({ emoji: "\u{1F4DB}", name: "Name at school", sub: p.name === "chosen" ? `they call you ${chosen}` : p.name === "refused" ? "refused by the school" : "register name only", tag: p.name === "chosen" ? "out" : p.name === "refused" ? "blocked" : "safe" }, 0, (st) => {
      const q = st.school.present;
      if (q.name === "chosen") {
        q.name = "birth";
        push(st, `\u{1F4DB} You went back to the register name at school. Safer. Every roll call is a small paper cut.`);
        st.stats.happiness = clamp(st.stats.happiness - 5);
      } else if (chosen === st.profile.first) {
        push(st, `\u{1F4DB} You'd need a name you actually want first (\u{1FA9E} the mirror, at home).`);
      } else if (Math.random() * 100 > permit(20)) {
        q.name = "refused";
        st.stats.happiness = clamp(st.stats.happiness - 11);
        st.school.trouble = (st.school.trouble || 0) + 1;
        push(st, `\u{1F4DB} You asked to be called ${chosen}. ${(SCHOOL_TYPES[sc.type].faith || 0) >= 2 ? `The head of year said the school uses "the name on the baptismal certificate" and that was the end of the meeting.` : `You were told the register is the register, and that this was "not something we do." A note went home about it.`}`);
      } else {
        q.name = "chosen";
        st.stats.happiness = clamp(st.stats.happiness + 12);
        push(st, `\u{1F4DB} You asked to be called ${chosen}. ${era > 55 ? "Two teachers got it right immediately. One kept 'forgetting' in a way that felt like a position." : "One teacher agreed quietly and never made a thing of it. The rest carried on as before, and you took the one."}`);
      }
    }));
    opts.push(opt({ emoji: "\u{1F454}", name: "Uniform", sub: p.uniform === "other" ? "the one that fits you" : "as assigned", tag: p.uniform === "other" ? "visible" : "safe" }, 0, (st) => {
      const q = st.school.present;
      if (q.uniform === "other") {
        q.uniform = "assigned";
        movePres(st, -5);
        push(st, `\u{1F454} Back to the assigned uniform. You get through the gate unremarked and feel like a costume all day.`);
        st.stats.happiness = clamp(st.stats.happiness - 6);
      } else {
        if (Math.random() * 100 > permit(30)) {
          q.uniform = "refused";
          st.school.trouble = (st.school.trouble || 0) + 2;
          st.stats.happiness = clamp(st.stats.happiness - 9);
          push(st, `\u{1F454} You wore the other uniform exactly once. You were stopped at the gate before you reached the doors, sent home to change, and the word "disruption" was used four times in the phone call to your parents.`);
          return;
        }
        q.uniform = "other";
        movePres(st, 7);
        if (Math.random() * 100 < risky(35)) {
          st.school.trouble = (st.school.trouble || 0) + 2;
          st.stats.happiness = clamp(st.stats.happiness - 4);
          push(st, `\u{1F454} You wore the other uniform. You were pulled up on it, sent to the office, and a letter went home \u2014 but you got the day.`);
        } else {
          st.stats.happiness = clamp(st.stats.happiness + 13);
          push(st, `\u{1F454} You wore the other uniform and nobody stopped you. You spent the whole day braced for it, and it never came, and that was its own strange grief and joy.`);
        }
      }
    }));
    opts.push(opt({ emoji: "\u{1F3C3}", name: "PE & changing rooms", sub: p.pe === "alone" ? "changing alone" : p.pe === "skip" ? "skipping PE" : "with the assigned group", tag: p.pe === "assigned" ? "hard" : "" }, 0, (st) => {
      const q = st.school.present;
      q.pe = q.pe === "assigned" ? "alone" : q.pe === "alone" ? "skip" : "assigned";
      if (q.pe === "alone") {
        if (Math.random() * 100 > permit(45)) {
          q.pe = "assigned";
          st.stats.happiness = clamp(st.stats.happiness - 8);
          push(st, `\u{1F3C3} You asked to change separately and were told not to be difficult. Nothing changed except that the PE department now watches you.`);
        } else {
          st.stats.happiness = clamp(st.stats.happiness + 6);
          push(st, `\u{1F3C3} You asked to change separately. ${era > 50 ? "The teacher sorted it without making it a thing, and you could have wept." : "You got the storage cupboard by the gym, which is not dignity, but it is privacy."}`);
        }
      } else if (q.pe === "skip") {
        st.education.subjects.pe = clamp(st.education.subjects.pe - 8);
        st.school.trouble = (st.school.trouble || 0) + 1;
        push(st, `\u{1F3C3} You started skipping PE altogether. Your grade is dropping and the department has noticed.`);
      } else {
        st.stats.happiness = clamp(st.stats.happiness - 9);
        push(st, `\u{1F3C3} Back to changing with everyone else. Forty minutes twice a week of being very careful where you look and being looked at.`);
      }
    }));
    if (trans) opts.push(opt({ emoji: "\u{1F5E3}", name: "Pronouns with teachers", sub: p.pronouns ? "asked, and mostly respected" : "not raised", tag: p.pronouns ? "out" : "" }, 0, (st) => {
      const q = st.school.present;
      if (q.pronouns) {
        q.pronouns = false;
        push(st, `\u{1F5E3} You stopped correcting anyone. It's quieter. It costs.`);
        st.stats.happiness = clamp(st.stats.happiness - 4);
      } else {
        const good = Math.random() * 100 < permit(10);
        q.pronouns = good;
        st.stats.happiness = clamp(st.stats.happiness + (good ? 14 : -8));
        if (!good) st.school.trouble = (st.school.trouble || 0) + 1;
        push(st, good ? `\u{1F5E3} You asked your teachers to use the right pronouns. Most did. One put a note in her planner so she'd remember, and you thought about that for weeks.` : `\u{1F5E3} You asked. ${era < 35 ? `The staff room heard about it within the hour. One teacher started using your surname only, which was somehow the kindest response available to him.` : `The head of year said the school "doesn't do that here" and the request went into a file rather than into practice.`}`);
      }
    }));
    opts.push(opt({ emoji: "\u{1F3F3}\uFE0F\u200D\u{1F308}", name: "Who knows at school", sub: `${(p.outTo || []).length} classmates`, tag: "" }, 0, (st) => {
      st.pending = schoolOutMenu(st).pending;
    }));
    opts.push(CANCEL);
    s.pending = {
      emoji: "\u{1F392}",
      title: `You at ${sc.name}`,
      layout: "grid",
      text: trans ? `Six hours a day, five days a week, in a building with rules about who you are. ${strict >= 2 ? "This one is strict." : ""} ${era < 30 ? "And this is not a decade that will help you." : ""}` : `How you show up here.`,
      options: opts
    };
    return s;
  }
  function schoolOutMenu(state) {
    const s = pClone(state);
    const sc = s.school;
    if (!sc.present) sc.present = { name: "birth", uniform: "assigned", pe: "assigned", pronouns: false, outTo: [] };
    const cms = Object.entries(sc.classmates || {}).filter(([, c]) => c.rel > 35);
    s.pending = {
      emoji: "\u{1F3F3}\uFE0F\u200D\u{1F308}",
      title: "Telling people at school",
      layout: "grid",
      text: cms.length ? "Who do you trust with this? Their reaction depends on who they are \u2014 and some of them will tell other people." : "You'd need to know someone here first.",
      options: [
        ...cms.map(([k, c]) => ({
          card: { emoji: (sc.present.outTo || []).includes(k) ? "\u2705" : c.queer ? "\u{1F3F3}\uFE0F\u200D\u{1F308}" : "\u{1F9D2}", name: c.name, sub: `${c.clique}${c.known.includes("ally") ? " \xB7 safe" : c.known.includes("mean") ? " \xB7 risky" : ""}`, tag: (sc.present.outTo || []).includes(k) ? "knows" : "" },
          cond: (st) => !(st.school.present.outTo || []).includes(k),
          fx: { run: (st) => {
            if (!st.school.present.outTo) st.school.present.outTo = [];
            if (!st.school.present.outTo.includes(k)) st.school.present.outTo.push(k);
            const c2 = st.school.classmates[k];
            if (c2 && !c2.known.includes("ally") && !c2.known.includes("mean")) c2.known.push(c2.ally > 55 ? "ally" : "mean");
            st.pending = schoolComeOut(st, k).pending;
          } }
        })),
        CANCEL
      ]
    };
    return s;
  }
  function schoolComeOut(state, k) {
    const s = pClone(state);
    const c = s.school.classmates[k];
    const era = localAcceptance(s);
    const score = c.ally * 0.55 + era * 0.25 + c.rel * 0.2;
    if (score > 58) {
      s.pending = {
        emoji: "\u{1F3F3}\uFE0F\u200D\u{1F308}",
        title: `You tell ${c.name}`,
        text: c.queer ? `${c.name} listens, goes quiet, and then says: "Okay. Me too, actually. I've never said that to anyone here."` : `${c.name} takes it completely in stride. "Cool. Are you okay? Do people know?" \u2014 the right questions, in the right order.`,
        options: [
          { label: c.queer ? "Sit with that together" : "Say you're okay", fx: { run: (st) => {
            const q = st.school.classmates[k];
            q.rel = clamp(q.rel + 20);
            q.known.push("safe");
            st.stats.happiness = clamp(st.stats.happiness + (c.queer ? 16 : 11));
            push(st, c.queer ? `\u{1F3F3}\uFE0F\u200D\u{1F308} Two of you in a corridor, both suddenly less alone than you were ten minutes ago. You'd have got through school without this. It's better with it.` : `\u{1F3F3}\uFE0F\u200D\u{1F308} ${q.name} knows, and nothing bad happened. One safe person in a building of six hundred changes the whole building.`);
          } } },
          { label: "Ask them to keep it to themselves", fx: { run: (st) => {
            const q = st.school.classmates[k];
            q.rel = clamp(q.rel + 12);
            st.flags.schoolSecret = true;
            push(st, `\u{1F3F3}\uFE0F\u200D\u{1F308} "Obviously," ${q.name} said, slightly offended you'd even asked. They meant it, too.`);
            st.stats.happiness = clamp(st.stats.happiness + 8);
          } } }
        ]
      };
      return s;
    }
    if (score > 32) {
      s.pending = {
        emoji: "\u{1F610}",
        title: `${c.name} doesn't know what to say`,
        text: `A pause that goes on too long. "Right. Um. Okay." ${c.name} is not hostile \u2014 they're just out of their depth, and you can watch them deciding what this means for them.`,
        options: [
          { label: "Give them a minute", fx: { run: (st) => {
            const q = st.school.classmates[k];
            if (Math.random() < 0.6) {
              q.rel = clamp(q.rel + 8);
              q.known.push("safe");
              push(st, `\u{1F610} By the next day ${q.name} had caught up with themselves and was normal about it. Sometimes that's all it takes.`);
              st.stats.happiness = clamp(st.stats.happiness + 6);
            } else {
              q.rel = clamp(q.rel - 10);
              push(st, `\u{1F610} ${q.name} started sitting somewhere else. Nothing was said. That was the whole answer.`);
              st.stats.happiness = clamp(st.stats.happiness - 8);
            }
          } } },
          { label: "Make a joke to defuse it", fx: { run: (st) => {
            const q = st.school.classmates[k];
            q.rel = clamp(q.rel + 4);
            st.stats.happiness = clamp(st.stats.happiness - 2);
            push(st, `\u{1F610} You made it funny so nobody had to sit in it. It worked. You did that a lot, that year.`);
          } } }
        ]
      };
      return s;
    }
    s.pending = {
      emoji: "\u{1F628}",
      title: `${c.name} reacts badly`,
      text: `${c.name}'s face closes. "${pick([`That's disgusting.`, `You're joking. Tell me you're joking.`, `I'm going to have to tell someone about this.`])}" ${c.clique === "gossip" ? "And of all the people in this school, this is the one who cannot hold anything." : ""}`,
      options: [
        { label: '"Why does it bother you so much?"', fx: { run: (st) => {
          st.pending = threatTalk(st, k, "why").pending;
        } } },
        { label: "Ask them, plainly, not to tell", fx: { run: (st) => {
          st.pending = threatTalk(st, k, "ask").pending;
        } } },
        { label: "Stand your ground \u2014 say nothing else", fx: { run: (st) => {
          const q = st.school.classmates[k];
          q.rel = clamp(q.rel - 20);
          st.emergent.courage = clamp((st.emergent.courage ?? 40) + 8);
          push(st, `\u{1F628} You didn't flinch and you didn't take it back. ${q.name} looked away first.`);
          st.flags.schoolThreat = { by: k, day: st.ageDays };
        } } },
        { label: "Deny it \u2014 say it was a joke", fx: { run: (st) => {
          const q = st.school.classmates[k];
          st.school.present.outTo = (st.school.present.outTo || []).filter((x) => x !== k);
          st.stats.happiness = clamp(st.stats.happiness - 13);
          push(st, `\u{1F628} You laughed and said you were winding them up. They half-believed it. You went to the toilets and sat in a cubicle until your hands stopped shaking.`);
        } } }
      ]
    };
    return s;
  }
  function threatTalk(state, k, route) {
    const s = pClone(state);
    const c = s.school.classmates[k];
    const era = localAcceptance(s);
    const reason = c.reason || (c.reason = pick(["church", "disgust", "fear", "parents"]));
    const reasonText = {
      church: `"It's a sin. That's not me being horrible, it's just \u2014 that's what I've been taught, every Sunday, my whole life."`,
      disgust: `"I don't know. It just \u2014 it makes me feel weird and I don't want to think about it."`,
      fear: `"If people think I knew and said nothing, they'll think I'm one too. Do you know what they'd do to me?"`,
      parents: `"My mum would kill me if she knew I was even friends with\u2014 " They stop. They know how that sounded.`
    }[reason];
    if (route === "why") {
      s.pending = {
        emoji: "\u{1F5E8}",
        title: `${c.name} tries to explain`,
        text: `${reasonText} ${c.name} isn't enjoying this either \u2014 you can see them working something out in real time.`,
        options: [
          { label: reason === "fear" ? `"Then say nothing. That's all I'm asking."` : `"I'm the same person I was ten minutes ago."`, fx: { run: (st) => {
            const q = st.school.classmates[k];
            const odds = 0.12 + q.rel / 320 + era / 400 + (reason === "fear" ? 0.18 : 0) - (reason === "church" ? 0.12 : 0) - (q.clique === "gossip" ? 0.15 : 0);
            if (Math.random() < odds) {
              q.rel = clamp(q.rel + 6);
              q.known.push("quiet");
              st.stats.happiness = clamp(st.stats.happiness + 7);
              push(st, `\u{1F5E8} It landed. ${q.name} sat with it, then said "I won't say anything" \u2014 and meant it. You weren't friends after that, exactly. But they never told a soul.`);
            } else {
              st.flags.schoolThreat = { by: k, day: st.ageDays };
              st.stats.happiness = clamp(st.stats.happiness - 6);
              push(st, `\u{1F5E8} They shook their head the whole time you were talking. Whatever they'd decided, they'd decided before you opened your mouth.`);
            }
          } } },
          { label: `"You've known me for years. Which part was the lie?"`, fx: { run: (st) => {
            const q = st.school.classmates[k];
            const odds = 0.1 + q.rel / 200 + era / 420 - (q.clique === "gossip" ? 0.12 : 0);
            if (Math.random() < odds) {
              q.rel = clamp(q.rel + 14);
              q.known.push("quiet");
              st.stats.happiness = clamp(st.stats.happiness + 11);
              push(st, `\u{1F5E8} That one got through. ${q.name} looked at the floor for a long time and said, "No. You're right. Sorry." It took months to be normal again, and it did become normal again.`);
            } else {
              st.flags.schoolThreat = { by: k, day: st.ageDays };
              q.rel = clamp(q.rel - 10);
              st.stats.happiness = clamp(st.stats.happiness - 8);
              push(st, `\u{1F5E8} "The whole thing was a lie," they said. "That's the point." And that was the friendship.`);
            }
          } } },
          ...c.queer ? [{ label: `"...You're not exactly straight either, are you."`, fx: { run: (st) => {
            const q = st.school.classmates[k];
            if (Math.random() < 0.65) {
              q.rel = clamp(q.rel + 10);
              q.known.push("quiet");
              st.stats.happiness = clamp(st.stats.happiness + 5);
              st.emergent.kindness = clamp((st.emergent.kindness ?? 50) - 6);
              push(st, `\u{1F5E8} The colour went out of their face. Neither of you told anyone anything, ever \u2014 a truce built on mutual hostage-taking. It worked. It also cost you something you can't name.`);
            } else {
              st.flags.schoolThreat = { by: k, day: st.ageDays };
              q.rel = clamp(q.rel - 25);
              st.stats.happiness = clamp(st.stats.happiness - 10);
              push(st, `\u{1F5E8} You said it and watched it turn into fury. Cornering a frightened person is how you make an enemy for life.`);
            }
          } } }] : []
        ]
      };
      return s;
    }
    s.pending = {
      emoji: "\u{1F91E}",
      title: `You ask ${c.name} to keep it`,
      text: `"I'm not asking you to be okay with it. I'm asking you not to tell anyone." ${c.name} chews the inside of their cheek.`,
      options: [
        { label: "Offer them something in return", fx: { run: (st) => {
          const q = st.school.classmates[k];
          if (Math.random() < 0.25 + q.rel / 340) {
            q.rel = clamp(q.rel + 3);
            q.known.push("quiet");
            st.stats.happiness = clamp(st.stats.happiness + 3);
            push(st, `\u{1F91E} Homework, mostly, for the rest of the year. It held \u2014 a grubby, functional arrangement that got you through.`);
          } else {
            st.flags.schoolThreat = { by: k, day: st.ageDays };
            push(st, `\u{1F91E} "I don't want anything from you." Said like the word 'you' was the problem.`);
          }
        } } },
        { label: "Just wait \u2014 let the silence do the work", fx: { run: (st) => {
          const q = st.school.classmates[k];
          const odds = 0.1 + q.rel / 300 + era / 420 + (q.mean < 40 ? 0.15 : 0) - (q.clique === "gossip" ? 0.12 : 0);
          if (Math.random() < odds) {
            q.known.push("quiet");
            st.stats.happiness = clamp(st.stats.happiness + 6);
            push(st, `\u{1F91E} You didn't fill the silence. Eventually ${q.name} said "...fine. Whatever," and walked off, and that was the end of it \u2014 genuinely, as it turned out.`);
          } else {
            st.flags.schoolThreat = { by: k, day: st.ageDays };
            st.stats.happiness = clamp(st.stats.happiness - 7);
            push(st, `\u{1F91E} The silence stretched until they shrugged and left. You knew, walking to your next lesson, that they were already telling someone.`);
          }
        } } },
        { label: "Tell them to do whatever they want", fx: { run: (st) => {
          const q = st.school.classmates[k];
          st.emergent.courage = clamp((st.emergent.courage ?? 40) + 10);
          st.flags.schoolThreat = { by: k, day: st.ageDays };
          push(st, `\u{1F91E} "Then tell them. I'm not doing this." You walked off first, which was worth something, and it cost you everything it was always going to cost.`);
        } } }
      ]
    };
    return s;
  }
  var SCHOOL_QUEER_POOL = [
    {
      id: "threatPlays",
      i: 1,
      w: 9,
      minAge: 10,
      maxAge: 20,
      cd: 60,
      cond: (s) => s.flags.schoolThreat && s.ageDays - s.flags.schoolThreat.day > 14 && inSchool(s),
      run: (s) => {
        const k = s.flags.schoolThreat.by;
        const c = s.school.classmates[k];
        s.flags.schoolThreat = null;
        if (!c) return { auto: [] };
        const head = Object.values(s.school.faculty).find((t) => t.boss);
        const toParents = Math.random() < 0.45;
        return { event: {
          emoji: "\u{1F4E2}",
          title: "It travelled",
          text: toParents ? `${c.name} told their mother, who telephoned yours. You find out because the house is silent when you get in, and both your parents are sitting in the front room.` : `${c.name} went to ${head ? head.name : "the head"}. You're called out of a lesson, and the corridor walk takes a year.`,
          options: toParents ? [
            { label: "Tell them the truth, since it's out anyway", fx: { run: (st) => {
              ["mom", "dad"].forEach((kk) => {
                if (!st.outTo[kk]) {
                  st.outTo[kk] = true;
                  const q = st.family[kk];
                  if (!q.known.includes("acceptance")) q.known.push("acceptance");
                }
              });
              st.pending = comeOutReact(st, "family", "mom", -10, "outed").pending;
            } } },
            { label: "Deny all of it", fx: { run: (st) => {
              bumpSuspicion(st, "mom", 35);
              bumpSuspicion(st, "dad", 35);
              st.stats.happiness = clamp(st.stats.happiness - 12);
              push(st, `\u{1F4E2} You denied it flatly, and they wanted to believe you, so they did \u2014 officially. Nothing in that house was ever quite the same shape again.`);
            } } }
          ] : [
            { label: "Say nothing and let them talk", fx: { run: (st) => {
              st.school.trouble = (st.school.trouble || 0) + 2;
              st.stats.happiness = clamp(st.stats.happiness - 8);
              const faith = SCHOOL_TYPES[st.school.type].faith || 0;
              push(st, faith >= 2 ? `\u{1F4E2} You were told this school "has a position on this", handed a pamphlet, and asked whether you'd spoken to the chaplain. You said nothing for eleven minutes.` : `\u{1F4E2} A long lecture about "distraction" and "appropriate conduct". Nothing you did was against any actual rule, and everyone in the room knew it.`);
            } } },
            { label: "Ask exactly which rule you've broken", fx: { run: (st) => {
              st.emergent.courage = clamp((st.emergent.courage ?? 40) + 10);
              if (localAcceptance(st) > 40) {
                st.stats.happiness = clamp(st.stats.happiness + 6);
                push(st, `\u{1F4E2} You asked, calmly, which rule. There wasn't one. The head shuffled paper and let you go, and word got round that you'd done that.`);
              } else {
                st.school.trouble = (st.school.trouble || 0) + 3;
                st.stats.happiness = clamp(st.stats.happiness - 6);
                push(st, `\u{1F4E2} You asked which rule. You were told not to be clever. Three days' suspension for "attitude".`);
              }
            } } },
            { label: "Apologise for existing loudly", fx: { run: (st) => {
              st.school.trouble = 0;
              st.stats.happiness = clamp(st.stats.happiness - 14);
              st.emergent.selfAwareness = clamp((st.emergent.selfAwareness ?? 50) - 4);
              push(st, `\u{1F4E2} You said what they wanted to hear and got out of the room. It worked, and you hated yourself on the bus.`);
            } } }
          ]
        } };
      }
    },
    // the school itself as a hostile environment, worse in strict/faith schools and early eras
    {
      id: "schoolQueerTrouble",
      i: 1,
      w: 6,
      minAge: 11,
      maxAge: 19,
      cd: 320,
      cond: (s) => inSchool(s) && (isOutQueer(s) || nonconformity(s) > 25) && (localAcceptance(s) < 55 || (SCHOOL_TYPES[s.school?.type || "public"].faith || 0) >= 2),
      run: (s) => {
        const faith = SCHOOL_TYPES[s.school.type].faith || 0;
        const era = localAcceptance(s);
        const scene = faith >= 2 ? pick([`The chaplain asks you to stay behind after assembly "for a chat".`, `A teacher leaves a pamphlet on your desk, face down, without a word.`]) : pick([`Someone has written something about you on the toilet wall, and it's still there three days later.`, `A group in the year above has started making a noise when you walk past. Every day. The same noise.`, `Your locker's been done \u2014 the lock's fine, the contents aren't.`]);
        return { event: { emoji: "\u{1F392}", title: "School", text: `${scene} ${era < 25 ? "In this decade there is no policy that covers this, and no adult who thinks there should be." : ""}`, options: [
          { label: "Report it properly", fx: { run: (st) => {
            const helpful = era > 45 && faith < 2 && Math.random() < 0.55;
            if (helpful) {
              st.stats.happiness = clamp(st.stats.happiness + 7);
              push(st, `\u{1F392} A teacher took it seriously, wrote it down, and it actually stopped. You hadn't expected that and it rearranged something about how you saw adults.`);
            } else {
              st.stats.happiness = clamp(st.stats.happiness - 9);
              push(st, `\u{1F392} You reported it. You were asked what you'd done to attract it, and whether you'd considered "keeping things private". Nothing changed except what you'll bother reporting next time.`);
            }
          } } },
          { label: "Handle it yourself", fx: { run: (st) => {
            st.emergent.courage = clamp((st.emergent.courage ?? 40) + 9);
            if (Math.random() < 0.5) {
              st.stats.happiness = clamp(st.stats.happiness + 5);
              push(st, `\u{1F392} You handled it \u2014 a look, a sentence, once and properly. It stopped. Nobody ever knew you'd been frightened.`);
            } else {
              st.stats.health = clamp(st.stats.health - 7);
              st.school.trouble = (st.school.trouble || 0) + 2;
              push(st, `\u{1F392} It became physical, and you were the one sent to the office afterwards. Of course you were.`);
            }
          } } },
          { label: "Find the others like you", cond: (st) => localAcceptance(st) > 20, fx: { run: (st) => {
            const q = Object.entries(st.school.classmates).find(([, c]) => c.queer);
            if (q) {
              st.school.classmates[q[0]].rel = clamp(st.school.classmates[q[0]].rel + 22);
              st.school.classmates[q[0]].known.push("safe");
              st.stats.happiness = clamp(st.stats.happiness + 13);
              push(st, `\u{1F392} There was someone. There's always someone. You found ${q[1].name} and the two of you built a small, unofficial, load-bearing alliance.`);
            } else {
              st.stats.happiness = clamp(st.stats.happiness - 4);
              push(st, `\u{1F392} You looked. If they were there, they were hiding better than you.`);
            }
          } } },
          { label: "Keep your head down until it passes", fx: { stats: { happiness: -6 }, emergent: { prudence: 5 }, feed: "\u{1F392} You got smaller and quieter and waited it out. It did pass, eventually. So did that year of your life." } }
        ] } };
      }
    }
  ];
  POOL.push(...SCHOOL_QUEER_POOL);
  var SCHOOL_ENFORCE = [
    {
      id: "schoolCrackdown",
      i: 1,
      w: 5,
      minAge: 10,
      maxAge: 20,
      cd: 420,
      cond: (s) => inSchool(s) && s.school.present && (s.school.present.name === "chosen" || s.school.present.uniform === "other" || s.school.present.pronouns) && (localAcceptance(s) < 45 || (SCHOOL_TYPES[s.school.type].faith || 0) >= 2 || SCHOOL_TYPES[s.school.type].strict >= 3),
      run: (s) => {
        const p = s.school.present;
        const thing = p.uniform === "other" ? "uniform" : p.name === "chosen" ? "name" : "pronouns";
        const head = Object.values(s.school.faculty).find((t) => t.boss);
        const label = { uniform: "the uniform you've been wearing", name: `the name the register doesn't have`, pronouns: "what you've asked staff to call you" }[thing];
        return { event: { emoji: "\u{1F4D5}", title: "A new policy, apparently", text: `${head ? head.name : "The head"} has "clarified expectations" in a letter to all parents. It doesn't name you. Everyone knows it's about ${label}.`, options: [
          { label: "Comply, for now", fx: { run: (st) => {
            const q = st.school.present;
            if (thing === "uniform") {
              q.uniform = "assigned";
              movePres(st, -6);
            }
            if (thing === "name") q.name = "birth";
            if (thing === "pronouns") q.pronouns = false;
            st.stats.happiness = clamp(st.stats.happiness - 12);
            push(st, `\u{1F4D5} You went back to the approved version of yourself. It's two more years. You started counting them.`);
          } } },
          { label: "Ignore it entirely", fx: { run: (st) => {
            st.school.trouble = (st.school.trouble || 0) + 3;
            st.emergent.courage = clamp((st.emergent.courage ?? 40) + 12);
            st.stats.happiness = clamp(st.stats.happiness + 4);
            push(st, `\u{1F4D5} You carried on exactly as you were. The detentions started that week and did not stop.`);
          } } },
          { label: "Get your parents to fight it", cond: (st) => st.outTo.mom && st.family.mom.acceptance > 60 || st.outTo.dad && st.family.dad.acceptance > 60, fx: { run: (st) => {
            const ally = st.outTo.mom && st.family.mom.acceptance > 60 ? st.family.mom : st.family.dad;
            if (localAcceptance(st) > 35 && Math.random() < 0.5) {
              st.stats.happiness = clamp(st.stats.happiness + 14);
              push(st, `\u{1F4D5} ${ally.name} wrote a letter, then came in, then would not leave the office. The policy was quietly not enforced against you. You have never loved anyone more.`);
            } else {
              st.school.trouble = (st.school.trouble || 0) + 1;
              st.stats.happiness = clamp(st.stats.happiness - 5);
              push(st, `\u{1F4D5} ${ally.name} fought it and lost. The school outlasted them, the way institutions do. It mattered enormously that they tried.`);
            }
          } } }
        ] } };
      }
    }
  ];
  POOL.push(...SCHOOL_ENFORCE);
  function binderState(s) {
    const b = bodyState(s);
    if (!b.binder) b.binder = { owned: false, kind: null, use: "none", days: 0, strain: 0 };
    return b.binder;
  }
  var BINDERS = [
    { id: "sportsbra", name: "Doubled sports bra", sub: "what you use before you know better", price: 20, flat: 3, risk: 2, safe: 1 },
    { id: "cheap", name: "Cheap online binder", sub: "unbranded, no sizing guide", price: 35, flat: 7, risk: 5 },
    { id: "proper", name: "Properly sized binder", sub: "measured, from a real brand", price: 70, flat: 9, risk: 2 },
    { id: "tape", name: "Trans tape", sub: "skin-safe, needs technique", price: 40, flat: 8, risk: 3, minYear: 2015 }
  ];
  function mascKitMenu(state) {
    const s = pClone(state);
    const cur = s.profile.curSym;
    const bd = binderState(s);
    const b = bodyState(s);
    const onT = !!s.flags.hrt && presTarget(s) < 50;
    const topDone = !!s.flags.srg_top;
    const opts = [];
    if (!topDone) {
      opts.push({
        card: { emoji: "\u{1F3BD}", name: bd.owned ? "Your binder" : "Get a binder", sub: bd.owned ? `${BINDERS.find((x) => x.id === bd.kind)?.name || "binder"} \xB7 ${bd.use === "all" ? "worn all day" : bd.use === "safe" ? "8 hours, rest days" : "not wearing it"}` : "the single biggest change", tag: bd.owned ? "" : cur + salonPrice(s, 35) + "+" },
        hi: 1,
        fx: { run: (st) => {
          st.pending = (binderState(st).owned ? binderUseMenu(st) : binderBuyMenu(st)).pending;
        } }
      });
    } else {
      opts.push({
        card: { emoji: "\u{1F3BD}", name: "No binder needed", sub: "surgery did what binding couldn't", tag: "done" },
        fx: { run: (st) => {
          st.stats.happiness = clamp(st.stats.happiness + 5);
          push(st, `\u{1F3BD} You found your old binder in a drawer. You held it for a second, then binned it, and breathed in as deep as your lungs would go.`);
        } }
      });
    }
    opts.push({
      card: { emoji: "\u{1FA72}", name: b.packer ? "Packing" : "Try packing", sub: b.packer ? "part of getting dressed now" : "silhouette, and something else", tag: b.packer ? "on" : cur + salonPrice(s, 45) },
      cond: (st) => st.money >= salonPrice(st, 45) || bodyState(st).packer,
      fx: { run: (st) => {
        const bb = bodyState(st);
        if (bb.packer) {
          bb.packer = false;
          movePres(st, -2);
          push(st, `\u{1FA72} You left it off today. Nothing dramatic. Just a day where you didn't feel like doing the whole routine.`);
        } else {
          st.money -= salonPrice(st, 45);
          bb.packer = true;
          movePres(st, 4);
          st.stats.happiness = clamp(st.stats.happiness + rnd(6, 11));
          push(st, `\u{1FA72} It arrived in unmarked packaging. The first time you got dressed with it, your jeans sat differently and something in your chest unclenched that you hadn't known was clenched.`);
        }
      } }
    });
    opts.push({
      card: { emoji: "\u{1F6AB}", name: "Stop wearing makeup", sub: b.noMakeup ? "already done" : "the quiet refusal", tag: b.noMakeup ? "on" : "" },
      cond: (st) => !bodyState(st).noMakeup,
      fx: { run: (st) => {
        const bb = bodyState(st);
        bb.noMakeup = true;
        bb.nails = null;
        movePres(st, 5);
        gainStyle(st, 1, 2);
        st.stats.happiness = clamp(st.stats.happiness + 7);
        const era = localAcceptance(st);
        push(st, `\u{1F6AB} You stopped. No foundation, no mascara, nothing \u2014 and bare nails. ${era < 40 ? `Two separate people asked if you were ill, which tells you everything about what a face is expected to be.` : `Nobody said much. You got fifteen minutes of your morning back and looked more like yourself in every one of them.`}`);
        if (era < 45) {
          const k = pick(["mom", "dad"]);
          if (closetedFrom(st, k)) bumpSuspicion(st, k, 8);
        }
      } }
    });
    opts.push({
      card: { emoji: "\u{1F9F4}", name: "Masculine grooming", sub: onT ? "beard care, properly" : "brows, posture, the details", tag: "" },
      fx: { run: (st) => {
        gainStyle(st, 2, 5);
        movePres(st, onT ? 3 : 2);
        st.stats.happiness = clamp(st.stats.happiness + rnd(3, 7));
        push(st, onT ? `\u{1F9F4} Trimmer, oil, a razor that isn't pink. You've got a jawline's worth of stubble to look after now, and looking after it is its own small daily joy.` : `\u{1F9F4} Brows left alone to grow in, hair cut at a barber instead of a salon, shoulders back. A hundred tiny defaults, changed one at a time.`);
      } }
    });
    opts.push({
      card: { emoji: "\u{1F5E3}", name: onT ? "Your voice is changing" : "Voice work", sub: onT ? "testosterone is doing this one for you" : "lower, from the chest", tag: `${s.emergent.voiceTraining ?? 0}/100` },
      fx: { run: (st) => {
        if (onT) {
          st.emergent.voiceTraining = clamp((st.emergent.voiceTraining ?? 0) + rnd(7, 13));
          movePres(st, 3);
          st.stats.happiness = clamp(st.stats.happiness + rnd(5, 10));
          const months = Math.floor((st.ageDays - st.flags.hrt) / 30);
          push(st, months < 4 ? `\u{1F5E3} It cracked mid-sentence in front of people, like being fourteen. You were mortified and completely delighted.` : months < 12 ? `\u{1F5E3} It's dropping. You answered the phone and were called "sir" by a stranger, and you sat down afterwards.` : `\u{1F5E3} Settled, low, and unmistakably yours. Recordings of your old voice sound like a different person, because they are.`);
        } else {
          st.emergent.voiceTraining = clamp((st.emergent.voiceTraining ?? 0) + rnd(2, 5));
          movePres(st, 1);
          st.stats.happiness = clamp(st.stats.happiness + rnd(1, 4));
          push(st, `\u{1F5E3} Speaking from lower down, slower, less up at the end. It helps a little, on the phone especially. Without hormones there's a ceiling to this and you've read enough to know where it is.`);
        }
      } }
    });
    opts.push({
      card: { emoji: "\u{1F6B6}", name: "Stance and mannerisms", sub: "how you take up space", tag: "" },
      fx: { run: (st) => {
        movePres(st, 3);
        st.emergent.confidence = clamp((st.emergent.confidence ?? 40) + 5);
        st.stats.happiness = clamp(st.stats.happiness + rnd(2, 6));
        push(st, pick([
          `\u{1F6B6} Wider stance, hands in pockets, taking up the space you're allowed instead of the space you'd been taught. It's absurd how much of gender is posture.`,
          `\u{1F6B6} You watched how men sit on buses and copied it, feeling ridiculous, and then stopped feeling ridiculous.`
        ]));
      } }
    });
    opts.push(CANCEL);
    s.pending = {
      emoji: "\u{1F9E2}",
      title: "Passing",
      layout: "grid",
      text: topDone ? "Post-surgery. The daily work looks different now." : `Presentation: ${presLabel(s)}. ${bd.owned && bd.use === "all" ? "You've been binding every waking hour." : ""}`,
      options: opts
    };
    return s;
  }
  function binderBuyMenu(state) {
    const s = pClone(state);
    const cur = s.profile.curSym;
    const y = yearOf(s);
    s.pending = {
      emoji: "\u{1F3BD}",
      title: "Getting a binder",
      text: "It has to be the right size. Too small doesn't make you flatter \u2014 it makes you injured.",
      layout: "grid",
      options: [
        ...BINDERS.filter((b) => !b.minYear || y >= b.minYear).map((b) => ({
          card: { emoji: b.safe ? "\u{1F45A}" : "\u{1F3BD}", name: b.name, sub: b.sub, tag: cur + salonPrice(s, b.price) },
          cond: (st) => st.money >= salonPrice(st, b.price),
          hi: b.id === "proper" ? 1 : 0,
          fx: { run: (st) => {
            st.money -= salonPrice(st, b.price);
            const bd = binderState(st);
            bd.owned = true;
            bd.kind = b.id;
            bd.use = "safe";
            movePres(st, b.flat);
            st.stats.happiness = clamp(st.stats.happiness + rnd(9, 15));
            push(st, b.id === "proper" ? `\u{1F3BD} Measured properly, ordered, and then a week of checking the post. Putting it on the first time: a completely flat line under a t-shirt, and a sound you made that you'd rather not describe.` : b.id === "sportsbra" ? `\u{1F45A} Two sports bras, one on top of the other. It half-works, it's uncomfortable, and it is not what they're designed for \u2014 but it's what you've got today.` : b.id === "tape" ? `\u{1FA79} Trans tape. Fiddly, takes practice, and there's no compression on your ribs at all \u2014 which your lungs appreciate.` : `\u{1F3BD} Cheap, unbranded, no size chart worth the name. It's flatter than anything you've managed before, and it is noticeably too tight.`);
          } }
        })),
        CANCEL
      ]
    };
    return s;
  }
  function binderUseMenu(state) {
    const s = pClone(state);
    const bd = binderState(s);
    const cfg = BINDERS.find((x) => x.id === bd.kind) || BINDERS[1];
    s.pending = {
      emoji: "\u{1F3BD}",
      title: "Wearing it",
      text: `${cfg.name}. Strain on your ribs: ${bd.strain > 60 ? "high \u2014 this is doing damage" : bd.strain > 30 ? "building up" : "low"}.`,
      layout: "grid",
      options: [
        {
          card: { emoji: "\u2705", name: "Eight hours, rest days", sub: "the way it's meant to be worn", tag: "safe" },
          hi: 1,
          fx: { run: (st) => {
            const q = binderState(st);
            q.use = "safe";
            q.strain = Math.max(0, q.strain - 12);
            st.stats.happiness = clamp(st.stats.happiness + 4);
            push(st, `\u{1F3BD} Eight hours, off at home, days off at the weekend. Less time flat than you want, and your ribs will still be working in ten years.`);
          } }
        },
        {
          card: { emoji: "\u26A0\uFE0F", name: "All day, every day", sub: "more hours, real cost", tag: "risky" },
          fx: { run: (st) => {
            const q = binderState(st);
            q.use = "all";
            q.strain = Math.min(100, q.strain + 18);
            movePres(st, 2);
            st.stats.happiness = clamp(st.stats.happiness + 6);
            st.stats.health = clamp(st.stats.health - 2);
            push(st, `\u{1F3BD} Fourteen hours a day, most days. You can breathe, mostly. Bending down is a negotiation and there's an ache under your ribs that doesn't fully go away.`);
          } }
        },
        {
          card: { emoji: "\u{1F6D1}", name: "Sleep in it too", sub: "don't", tag: "dangerous" },
          fx: { run: (st) => {
            const q = binderState(st);
            q.use = "sleep";
            q.strain = Math.min(100, q.strain + 30);
            st.stats.health = clamp(st.stats.health - 6);
            st.stats.happiness = clamp(st.stats.happiness + 4);
            push(st, `\u{1F6D1} You slept in it, and then kept sleeping in it. You know exactly how bad this is for you. You did it anyway, because waking up flat felt worth more than the ribs did.`);
          } }
        },
        {
          card: { emoji: "\u{1F32C}", name: "Take a break from it", sub: "a day off", tag: "" },
          fx: { run: (st) => {
            const q = binderState(st);
            q.use = "none";
            q.strain = Math.max(0, q.strain - 25);
            st.stats.health = clamp(st.stats.health + 3);
            st.stats.happiness = clamp(st.stats.happiness - 5);
            push(st, `\u{1F32C} A day without it. Your ribs are grateful and you spent the whole day in a hoodie with your arms crossed.`);
          } }
        },
        CANCEL
      ]
    };
    return s;
  }
  var FTM_POOL = [
    // binding safely vs not has consequences
    {
      id: "binderStrain",
      w: 6,
      minAge: 11,
      maxAge: 60,
      cd: 200,
      cond: (s) => s.body?.binder?.owned && ["all", "sleep"].includes(s.body.binder.use) && !s.flags.srg_top,
      run: (s) => {
        const bd = s.body.binder;
        bd.strain = Math.min(100, bd.strain + rnd(4, 10));
        if (bd.strain > 70 && Math.random() < 0.4) {
          return { event: { emoji: "\u{1FAC1}", title: "Your ribs", text: pick([
            "You couldn't get a full breath at the top of the stairs, and it took longer than it should have to come back.",
            "A specific, sharp pain under your ribs that made you stop walking. It passed. It's been happening more."
          ]), options: [
            { label: "Switch to wearing it safely", fx: { run: (st) => {
              const q = binderState(st);
              q.use = "safe";
              q.strain = Math.max(0, q.strain - 25);
              st.stats.health = clamp(st.stats.health + 4);
              st.stats.happiness = clamp(st.stats.happiness - 3);
              push(st, `\u{1FAC1} Eight hours, rest days, properly. It's a downgrade you hate and the pain stopped within a fortnight.`);
            } } },
            { label: "See a doctor about it", fx: { run: (st) => {
              st.money -= careCost(st, 90);
              const q = binderState(st);
              q.use = "safe";
              q.strain = Math.max(0, q.strain - 40);
              st.stats.health = clamp(st.stats.health + 6);
              push(st, `\u{1FAC1} The doctor didn't lecture you, which you'd braced for. Bruised cartilage, a sizing conversation, and a sentence you'll keep: "I'd rather you bind safely than not tell me about it."`);
            } } },
            { label: "Carry on regardless", fx: { run: (st) => {
              const q = binderState(st);
              q.strain = Math.min(100, q.strain + 12);
              st.stats.health = clamp(st.stats.health - 6);
              if (Math.random() < 0.4) giveCondition(st, "backPain");
              push(st, `\u{1FAC1} You carried on. There's a version of this story where you regret that, and you've read it, and you carried on anyway.`);
            } } }
          ] } };
        }
        return { auto: [pick([
          `\u{1F3BD} The ache under your ribs is background noise now. You've stopped noticing, which is its own kind of warning.`,
          `\u{1F3BD} Taking it off at the end of the day is fifteen seconds of pure relief and a mark across your ribs that stays till morning.`
        ])], fx: { stats: { health: -1 } } };
      }
    },
    // PE and binding is a genuine conflict
    {
      id: "binderPE",
      i: 1,
      w: 5,
      minAge: 11,
      maxAge: 19,
      cd: 500,
      cond: (s) => inSchool(s) && s.body?.binder?.owned && s.body.binder.use !== "none" && !s.flags.srg_top,
      run: (s) => ({ event: { emoji: "\u{1F3C3}", title: "Cross-country", text: "You cannot run in it. You cannot take it off. The lesson is in forty minutes and both of those things are still true.", options: [
        { label: "Run in it anyway", fx: { run: (st) => {
          const q = binderState(st);
          q.strain = Math.min(100, q.strain + 20);
          st.stats.health = clamp(st.stats.health - 5);
          push(st, `\u{1F3C3} You ran in it and finished dizzy, grey and last, and told the teacher you were just unfit.`);
        } } },
        { label: "Take it off and get through the hour", fx: { run: (st) => {
          st.stats.happiness = clamp(st.stats.happiness - 11);
          st.stats.health = clamp(st.stats.health + 1);
          push(st, `\u{1F3C3} You took it off. Forty minutes of a body you didn't want to be in, in front of everyone. You showered at home that day, and every day.`);
        } } },
        { label: "Skip PE entirely", fx: { run: (st) => {
          st.education.subjects.pe = clamp(st.education.subjects.pe - 10);
          st.school.trouble = (st.school.trouble || 0) + 1;
          push(st, `\u{1F3C3} You skipped it, and kept skipping it. Your PE grade is a casualty of a problem nobody in that building would have understood.`);
        } } }
      ] } })
    },
    // being read correctly
    {
      id: "sirMoment",
      w: 5,
      minAge: 12,
      maxAge: 70,
      cd: 260,
      cond: (s) => s.discovered.gender && isQueerG(s) && presTarget(s) < 50 && presGap(s) < 35,
      run: (s) => ({ auto: [pick([
        `\u{1F3AF} A shop assistant called you "mate" without thinking about it, and you floated for the rest of the afternoon.`,
        `\u{1F3AF} Someone held a door and said "after you, sir." You said thank you in the lowest voice you own and grinned the whole way down the street.`,
        `\u{1F3AF} A stranger asked your name and, hearing it, didn't do the small double-take. Nothing happened. That was the whole point.`
      ])], fx: { stats: { happiness: +rnd(5, 10) } } })
    }
  ];
  POOL.push(...FTM_POOL);
  var SAVE_KEY = "lifesim:save";
  async function saveGame(s) {
    try {
      await window.storage.set(SAVE_KEY, JSON.stringify(s));
    } catch (e) {
      console.error("save failed", e);
    }
  }
  async function loadGame() {
    try {
      const r = await window.storage.get(SAVE_KEY);
      return r ? migrate(JSON.parse(r.value)) : null;
    } catch {
      return null;
    }
  }
  async function wipeGame() {
    try {
      await window.storage.delete(SAVE_KEY);
    } catch {
    }
  }
  function StatBar({ label, emoji, value, accent }) {
    return /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 2 } }, /* @__PURE__ */ React.createElement("span", null, emoji, " ", label), /* @__PURE__ */ React.createElement("span", { style: { fontVariantNumeric: "tabular-nums" } }, value)), /* @__PURE__ */ React.createElement("div", { style: { height: 6, background: "#E4E4DF", borderRadius: 3 } }, /* @__PURE__ */ React.createElement("div", { style: { width: `${value}%`, height: "100%", background: accent, borderRadius: 3, transition: "width .5s ease" } })));
  }
  function Modal({ children, accent }) {
    return /* @__PURE__ */ React.createElement("div", { className: "fadeBg", style: { position: "fixed", inset: 0, background: "rgba(22,23,26,.5)", backdropFilter: "blur(3px)", zIndex: 50, display: "flex", justifyContent: "center", alignItems: "flex-start", padding: "9dvh 16px 16px" } }, /* @__PURE__ */ React.createElement("div", { className: "rise", style: { background: CARD, borderRadius: 18, padding: 18, borderTop: `4px solid ${accent}`, width: "100%", maxWidth: 420, maxHeight: "80dvh", overflowY: "auto", boxShadow: "0 18px 50px rgba(0,0,0,.22)" } }, children));
  }
  function ConfirmBox({ ask, accent, onYes, onNo }) {
    if (!ask) return null;
    return /* @__PURE__ */ React.createElement("div", { className: "fadeBg", style: { position: "fixed", inset: 0, background: "rgba(22,23,26,.55)", backdropFilter: "blur(3px)", zIndex: 90, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 } }, /* @__PURE__ */ React.createElement("div", { className: "rise", style: { background: CARD, borderRadius: 18, padding: 20, width: "100%", maxWidth: 360, borderTop: `4px solid ${ask.danger ? "#B4443C" : accent}`, boxShadow: "0 18px 50px rgba(0,0,0,.25)" } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "Georgia, serif", fontSize: 17, marginBottom: 8 } }, ask.title), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, lineHeight: 1.55, opacity: 0.8, marginBottom: 18 } }, ask.body), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 9 } }, /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: onNo, style: { flex: 1, padding: 12, borderRadius: 11, border: "1px solid #DCDCD6", background: PAPER, color: INK, fontSize: 14, cursor: "pointer" } }, "Cancel"), /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: onYes, style: { flex: 1, padding: 12, borderRadius: 11, border: "none", background: ask.danger ? "#B4443C" : accent, color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer" } }, ask.yes || "Yes, do it"))));
  }
  function Sheet({ children, accent, onClose }) {
    return /* @__PURE__ */ React.createElement("div", { className: "fadeBg", onClick: onClose, style: { position: "fixed", inset: 0, background: "rgba(22,23,26,.45)", backdropFilter: "blur(2px)", zIndex: 60, display: "flex", alignItems: "flex-end", justifyContent: "center" } }, /* @__PURE__ */ React.createElement("div", { className: "slideUp", onClick: (e) => e.stopPropagation(), style: { background: CARD, width: "100%", maxWidth: 480, maxHeight: "82dvh", overflowY: "auto", borderRadius: "20px 20px 0 0", borderTop: `4px solid ${accent}`, padding: "10px 16px 28px", boxShadow: "0 -8px 40px rgba(0,0,0,.2)" } }, /* @__PURE__ */ React.createElement("div", { style: { width: 38, height: 4, borderRadius: 3, background: "#D6D6D0", margin: "0 auto 14px" } }), children));
  }
  var smallBtn = (ready) => ({ flex: 1, padding: "9px 6px", borderRadius: 10, border: "1px solid #D8D8D2", background: ready ? PAPER : "#EBEBE6", fontSize: 12.5, cursor: ready ? "pointer" : "default", opacity: ready ? 1 : 0.5, color: INK });
  function RelCard({ p, group, pkey, accent, state, apply, openKey, onToggle, confirm }) {
    const age = ageYears(state);
    if (p.deceased) {
      return /* @__PURE__ */ React.createElement("div", { className: "rise", style: { background: CARD, borderRadius: 14, marginBottom: 10, border: "1px solid #E7E7E2", padding: "14px 16px", opacity: 0.75 } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "Georgia, serif", fontSize: 17 } }, "\u{1F56F} ", p.name), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, opacity: 0.55, marginTop: 3 } }, p.role, " \xB7 in loving memory"));
    }
    const timeReady = state.ageDays - p.lastTime >= 30;
    const talkReady = state.ageDays - p.lastTalk >= 60;
    const giftReady = state.ageDays - p.lastGift >= 45;
    const heart = p.rel > 75 ? "\u{1F496}" : p.rel > 50 ? "\u{1F499}" : p.rel > 25 ? "\u{1F90D}" : "\u{1F494}";
    const canOut = isOutQueer(state) && !state.outTo[pkey] && !p.pet && !p.deceased && p.status !== "ex" && !(group === "romance" && p.status === "ex");
    const isRom = group === "romance";
    const isActive = isRom && ["dating", "serious", "engaged", "married"].includes(p.status);
    const open = openKey === pkey;
    const anyReady = p.status !== "ex" && (timeReady || talkReady || giftReady || canOut);
    return /* @__PURE__ */ React.createElement("div", { className: "rise", style: { background: CARD, borderRadius: 14, marginBottom: 10, border: `1px solid ${open ? accent + "55" : "#E7E7E2"}`, boxShadow: open ? `0 4px 18px ${accent}1F` : "0 1px 5px rgba(35,35,30,.06)", opacity: p.status === "ex" ? 0.62 : 1, overflow: "hidden", transition: "border-color .18s, box-shadow .18s" } }, /* @__PURE__ */ React.createElement("div", { onClick: () => onToggle(pkey), style: { padding: "13px 14px", cursor: "pointer", display: "flex", alignItems: "center", gap: 10 } }, /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "baseline", gap: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "Georgia, serif", fontSize: 17, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" } }, p.name), anyReady && !open && /* @__PURE__ */ React.createElement("span", { style: { width: 7, height: 7, borderRadius: 4, background: accent, flexShrink: 0 } })), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, opacity: 0.55, marginTop: 2 } }, p.role, isRom && p.openOk ? " \xB7 open" : "", p.status === "ex" ? " \xB7 ex" : "")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8 } }, /* @__PURE__ */ React.createElement("div", { style: { width: 52 } }, /* @__PURE__ */ React.createElement("div", { style: { height: 5, background: "#EDEDE8", borderRadius: 3, overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { style: { width: `${p.rel}%`, height: "100%", background: accent, borderRadius: 3, transition: "width .4s" } }))), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 13 } }, heart), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 11, opacity: 0.45, transform: open ? "rotate(90deg)" : "none", transition: "transform .2s", display: "inline-block" } }, "\u25B6"))), open && /* @__PURE__ */ React.createElement("div", { style: { padding: "0 14px 14px" } }, !p.pet && p.status !== "ex" && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, lineHeight: 1.5, opacity: 0.85, marginBottom: 11, paddingTop: 2 } }, p.known.length === 0 && /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.55 } }, "You don't know them deeply yet. Talk to find out who they really are."), p.known.map((t) => /* @__PURE__ */ React.createElement("div", { key: t }, "\xB7 ", traitText(t, p[t], p.name)))), p.status === "ex" && !inPrison(state) && /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => apply((st) => exMenu(st, pkey)), style: { ...smallBtn(true), width: "100%", borderColor: accent, color: accent } }, "\u{1F578} Where things stand"), p.status !== "ex" && inPrison(state) && /* @__PURE__ */ React.createElement("button", { className: "btn", disabled: state.ageDays - p.lastTalk < 45, onClick: () => apply((st) => writeLetter(st, group, pkey)), style: { ...smallBtn(state.ageDays - p.lastTalk >= 45), width: "100%" } }, "\u2709\uFE0F Write a letter"), p.status !== "ex" && !inPrison(state) && (() => {
      const chip = (ready) => ({ ...smallBtn(ready), flex: "1 1 30%", minWidth: 0, padding: "9px 4px", fontSize: 12 });
      const compReady = state.ageDays - (p.lastComp || 0) >= 25;
      const spyReady = state.ageDays - (p.lastSpy || 0) >= 120;
      const rift = !!state.flags["rift_" + pkey] || p.rel < 30;
      return /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, flexWrap: "wrap" } }, /* @__PURE__ */ React.createElement("button", { className: "btn", disabled: !timeReady, onClick: () => apply((st) => timeMenu(st, group, pkey)), style: chip(timeReady) }, p.pet ? "\u{1F3BE} Play" : isRom ? "\u{1F498} Date" : "\u{1F570} Time"), !p.pet && /* @__PURE__ */ React.createElement("button", { className: "btn", disabled: !talkReady, onClick: () => apply((st) => conversationMenu(st, group, pkey)), style: chip(talkReady) }, "\u{1F4AC} Talk"), /* @__PURE__ */ React.createElement("button", { className: "btn", disabled: !giftReady, onClick: () => apply((st) => giftShop(st, group, pkey)), style: chip(giftReady) }, "\u{1F381} Gift"), !p.pet && /* @__PURE__ */ React.createElement("button", { className: "btn", disabled: !compReady, onClick: () => apply((st) => complimentMenu(st, group, pkey)), style: chip(compReady) }, "\u{1F60A} Compliment"), !p.pet && /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => apply((st) => movieMenu(st, group, pkey)), style: chip(true) }, "\u{1F3AC} Movies"), !p.pet && /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => apply((st) => concertMenu(st, group, pkey)), style: chip(true) }, "\u{1F3A4} Concert"), !p.pet && /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => apply((st) => moneyMenu(st, group, pkey)), style: chip(true) }, "\u{1F4B5} Money"), !p.pet && rift && /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => apply((st) => apologizeAction(st, group, pkey)), style: { ...chip(true), borderColor: accent, color: accent } }, "\u{1F54A} Apologize"), !p.pet && /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => confirm({ title: `Insult ${p.name}?`, body: "Words like these don't come back. The bond takes real damage.", yes: "Say it", danger: true }, () => apply((st) => insultMenu(st, group, pkey))), style: { ...chip(true), color: "#B4443C" } }, "\u{1F620} Insult"), !p.pet && /* @__PURE__ */ React.createElement("button", { className: "btn", disabled: !spyReady, onClick: () => confirm({ title: `Spy on ${p.name}?`, body: "Going through their private things. If they catch you, trust breaks \u2014 and you'll carry it either way.", yes: "Snoop", danger: true }, () => apply((st) => spyAction(st, group, pkey))), style: { ...chip(spyReady), color: spyReady ? "#8A6D3B" : void 0 } }, "\u{1F575} Spy"), canOut && /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => apply((st) => comeOutStart(st, group, pkey)), style: { ...smallBtn(true), borderColor: accent, color: accent, flexBasis: "100%" } }, "\u{1F3F3}\uFE0F\u200D\u{1F308} Tell them who you are"), isRom && isActive && age >= ageOfConsent(state) && state.ageDays - (p.lastLove || 0) >= 20 && /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => apply((st) => makeLoveMenu(st, pkey)), style: chip(true) }, "\u{1F49E} Make love"), isRom && (p.status === "serious" || p.status === "dating") && /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => apply((st) => proposeMenu(st, pkey)), style: { ...smallBtn(true), borderColor: accent, color: accent, flexBasis: "100%" } }, "\u{1F48D} Propose", p.status === "dating" ? " \u2014 early days" : ""), isRom && p.status === "engaged" && !state.spouse && /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => apply((st) => weddingMenu(st, pkey)), style: { ...smallBtn(true), borderColor: accent, color: accent, flexBasis: "100%" } }, "\u{1F470} Plan the wedding"), isActive && /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => confirm({ title: `Break up with ${p.name}?`, body: "This ends the relationship. It will hurt, and it can't be undone.", yes: "End it", danger: true }, () => apply((st) => {
        const n = pClone(st);
        const nm = n.romance[pkey]?.name;
        doBreakup(n, pkey, false);
        if (nm) push(n, `\u{1F494} You ended things with ${nm}. ${pick(["Said out loud, it sounded smaller and worse than it had in your head.", "There were tears, and a box of things to return, and a walk home that took a very long time.", "It was the right call and it still felt like standing in a doorway you couldn't go back through."])}`);
        return n;
      })), style: { ...smallBtn(true), color: "#B4443C", flexBasis: "100%" } }, "\u{1F494} Break up"), group === "friends" && !p.pet && age >= 13 && p.rel > 45 && /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => apply((st) => askOutMenu(st, pkey)), style: { ...smallBtn(true), borderColor: accent, color: accent, flexBasis: "100%" } }, "\u{1F497} Ask them out"), group === "friends" && !p.pet && pkey !== "pet" && /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => confirm({ title: `Cut off ${p.name}?`, body: "They'll be gone from your life for good.", yes: "Let them go", danger: true }, () => apply((st) => unfriendAction(st, pkey))), style: { ...smallBtn(true), color: "#B4443C", flexBasis: "100%" } }, "\u{1F44B} Unfriend"));
    })()));
  }
  function Obituary({ state, onReset, accent }) {
    const topTrait = Object.entries(state.emergent).sort((a, b) => b[1] - a[1])[0];
    const spouse = state.spouse ? state.romance[state.spouse] : Object.values(state.romance).find((p) => p.status === "married");
    return /* @__PURE__ */ React.createElement("div", { className: "rise", style: { maxWidth: 480, margin: "0 auto", padding: "10dvh 20px 40px", textAlign: "center" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 40, marginBottom: 10 } }, "\u{1F54A}"), /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "Georgia, serif", fontSize: 26 } }, usedName(state), " ", state.profile.last), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, opacity: 0.65, margin: "6px 0 20px" } }, state.birth.y, " \u2014 ", state.death.year, " \xB7 ", state.death.ageY, " years"), /* @__PURE__ */ React.createElement("div", { style: { background: CARD, border: "1px solid #E7E7E2", borderRadius: 16, padding: 18, boxShadow: "0 2px 10px rgba(35,35,30,.05)", textAlign: "left", fontSize: 14, lineHeight: 1.8 } }, /* @__PURE__ */ React.createElement("div", null, "Died of ", state.death.cause, ", in ", state.profile.city, "."), spouse && /* @__PURE__ */ React.createElement("div", null, spouse.role === "Spouse" ? `Beloved spouse of ${spouse.name}.` : `Life partner of ${spouse.name}.`), state.education.degree && /* @__PURE__ */ React.createElement("div", null, "Graduate \u2014 ", state.education.degree, "."), state.career.job && /* @__PURE__ */ React.createElement("div", null, "Worked as ", state.career.job.title, " (", INDUSTRIES[state.career.job.industry].name, ")."), state.career.sideHustle && /* @__PURE__ */ React.createElement("div", null, "Built something of their own: ", state.career.sideHustle.type, "."), state.discovered.orientation && isQueerO(state) && /* @__PURE__ */ React.createElement("div", null, "Lived \u2014 ", state.outTo.public ? "openly and" : "in their own way,", " truthfully \u2014 as ", state.hidden.orientation.toLowerCase(), "."), state.discovered.gender && isQueerG(state) && /* @__PURE__ */ React.createElement("div", null, state.hidden.gender, ", and unmistakably themselves."), topTrait && /* @__PURE__ */ React.createElement("div", null, "Remembered above all for their ", topTrait[0], "."), /* @__PURE__ */ React.createElement("div", { style: { opacity: 0.6, marginTop: 8 } }, state.feed.length, " moments lived.")), /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: onReset, style: { marginTop: 24, width: "100%", padding: 14, borderRadius: 12, border: "none", background: accent, color: "#fff", fontSize: 16, fontWeight: 600, cursor: "pointer" } }, "\u2726 Begin a new life"));
  }
  function Creation({ onStart }) {
    const [adv, setAdv] = (0, import_react.useState)(false);
    const [form, setForm] = (0, import_react.useState)(() => {
      const sex = pick(["Male", "Female"]);
      const country = pick(Object.keys(COUNTRIES));
      return { first: pick(nameList(country, sexKind(sex))), last: pick(nameList(country, "last")), birthYear: rnd(1970, 2040), country, city: pick(COUNTRIES[country].cities), sex, cls: pick(["Poor", "Working", "Middle", "Wealthy"]) };
    });
    const set = (k, v) => setForm((f) => {
      const n = { ...f, [k]: v };
      if (k === "country") {
        n.city = COUNTRIES[v].cities[0];
        n.first = pick(nameList(v, sexKind(n.sex)));
        n.last = pick(nameList(v, "last"));
      }
      if (k === "sex") {
        n.first = pick(nameList(n.country, sexKind(v)));
        if (n.gid && !genderOptionsFor(v).includes(n.gid)) n.gid = "random";
        if (n.orient && n.orient !== "random" && !orientOptionsFor(v).includes(n.orient)) n.orient = "random";
      }
      return n;
    });
    const accent = DECADE_ACCENT[Math.floor(form.birthYear / 10) * 10] || "#888";
    const inputStyle = { width: "100%", padding: "10px 12px", borderRadius: 10, border: "1px solid #D8D8D2", background: CARD, fontSize: 15, color: INK, boxSizing: "border-box" };
    const labelStyle = { fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", opacity: 0.6, margin: "14px 0 6px", display: "block" };
    const chip = (active) => ({ padding: "8px 14px", borderRadius: 999, border: `1.5px solid ${active ? accent : "#D8D8D2"}`, background: active ? accent : CARD, color: active ? "#fff" : INK, fontSize: 14, cursor: "pointer", transition: "background .25s, border-color .25s, color .25s" });
    return /* @__PURE__ */ React.createElement("div", { className: "rise", style: { maxWidth: 480, margin: "0 auto", padding: "24px 16px 48px" } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "Georgia, serif", fontSize: 28, marginBottom: 2 } }, "A Life"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, opacity: 0.6, marginBottom: 20 } }, "Every era writes on you differently. Choose where yours begins."), /* @__PURE__ */ React.createElement("label", { style: labelStyle }, "Name"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement("input", { style: inputStyle, value: form.first, onChange: (e) => set("first", e.target.value) }), /* @__PURE__ */ React.createElement("input", { style: inputStyle, value: form.last, onChange: (e) => set("last", e.target.value) }), /* @__PURE__ */ React.createElement("button", { className: "btn", style: { ...chip(false), flexShrink: 0 }, onClick: () => set("first", pick(nameList(form.country, sexKind(form.sex)))) }, "\u{1F3B2}")), /* @__PURE__ */ React.createElement("label", { style: labelStyle }, "Birth year \u2014 ", /* @__PURE__ */ React.createElement("span", { style: { color: accent, fontWeight: 600 } }, form.birthYear)), /* @__PURE__ */ React.createElement("input", { type: "range", min: 1970, max: 2040, value: form.birthYear, onChange: (e) => set("birthYear", +e.target.value), style: { width: "100%", accentColor: accent } }), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 11, opacity: 0.5 } }, /* @__PURE__ */ React.createElement("span", null, "1970"), /* @__PURE__ */ React.createElement("span", null, "2040")), /* @__PURE__ */ React.createElement("label", { style: labelStyle }, "Birthplace"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement("select", { style: inputStyle, value: form.country, onChange: (e) => set("country", e.target.value) }, Object.keys(COUNTRIES).map((c) => /* @__PURE__ */ React.createElement("option", { key: c }, c))), /* @__PURE__ */ React.createElement("select", { style: inputStyle, value: form.city, onChange: (e) => set("city", e.target.value) }, COUNTRIES[form.country].cities.map((c) => /* @__PURE__ */ React.createElement("option", { key: c }, c)))), /* @__PURE__ */ React.createElement("label", { style: labelStyle }, "Biological sex"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" } }, ["Male", "Female", "Intersex"].map((x) => /* @__PURE__ */ React.createElement("button", { key: x, className: "btn", style: chip(form.sex === x), onClick: () => set("sex", x) }, x))), /* @__PURE__ */ React.createElement("label", { style: labelStyle }, "Family class"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, flexWrap: "wrap" } }, ["Poor", "Working", "Middle", "Wealthy"].map((x) => /* @__PURE__ */ React.createElement("button", { key: x, className: "btn", style: chip(form.cls === x), onClick: () => set("cls", x) }, x))), /* @__PURE__ */ React.createElement("label", { style: labelStyle }, "Sexual orientation"), /* @__PURE__ */ React.createElement("select", { style: inputStyle, value: form.orient || "random", onChange: (e) => set("orient", e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "random" }, "\u{1F3B2} Let life decide"), orientOptionsFor(form.sex).map((x) => /* @__PURE__ */ React.createElement("option", { key: x, value: x }, x))), /* @__PURE__ */ React.createElement("label", { style: labelStyle }, "Gender identity"), /* @__PURE__ */ React.createElement("select", { style: inputStyle, value: form.gid || "random", onChange: (e) => set("gid", e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "random" }, "\u{1F3B2} Let life decide"), genderOptionsFor(form.sex).map((x) => /* @__PURE__ */ React.createElement("option", { key: x, value: x }, x))), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 14, padding: 12, borderRadius: 12, background: CARD, border: "1px solid #E7E7E2", fontSize: 12.5, lineHeight: 1.5, opacity: 0.75 } }, '\u{1F512} Whatever you choose stays hidden \u2014 your character still discovers who they are through living, the way everyone does. "Let life decide" rolls it secretly.'), /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => setAdv(!adv), style: { marginTop: 20, width: "100%", padding: 11, borderRadius: 11, border: `1px dashed ${accent}77`, background: "transparent", color: accent, fontSize: 13.5, cursor: "pointer" } }, adv ? "\u25BE Hide advanced setup" : "\u25B8 Advanced: starting stats & self-discovery"), adv && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 14, padding: 14, borderRadius: 12, background: CARD, border: "1px solid #E7E7E2" } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", opacity: 0.6, marginBottom: 4 } }, "Starting stats"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, opacity: 0.55, lineHeight: 1.5, marginBottom: 12 } }, "Leave on Random to let birth, class and luck decide."), [["stHealth", "Health", "\u2764\uFE0F"], ["stHappiness", "Happiness", "\u{1F642}"], ["stSmarts", "Smarts", "\u{1F9E0}"], ["stLooks", "Looks", "\u2728"]].map(([k, label, em]) => /* @__PURE__ */ React.createElement("div", { key: k, style: { marginBottom: 12 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 5 } }, /* @__PURE__ */ React.createElement("span", { style: { fontSize: 13.5 } }, em, " ", label), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 12.5, color: form[k] == null ? INK : accent, opacity: form[k] == null ? 0.5 : 1, fontWeight: form[k] == null ? 400 : 600 } }, form[k] == null ? "\u{1F3B2} Random" : form[k])), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, alignItems: "center" } }, /* @__PURE__ */ React.createElement("input", { type: "range", min: "5", max: "95", value: form[k] == null ? 50 : form[k], onChange: (e) => set(k, +e.target.value), style: { flex: 1, accentColor: accent } }), /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => set(k, form[k] == null ? 50 : null), style: { padding: "5px 9px", borderRadius: 8, border: "1px solid #DCDCD6", background: form[k] == null ? accent : PAPER, color: form[k] == null ? "#fff" : INK, fontSize: 11, cursor: "pointer", whiteSpace: "nowrap" } }, "\u{1F3B2}")))), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", opacity: 0.6, margin: "18px 0 4px" } }, "Self-discovery"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, opacity: 0.55, lineHeight: 1.5, marginBottom: 10 } }, "When it clicks for you. Some people always knew; some work it out at fifty."), /* @__PURE__ */ React.createElement("label", { style: { ...labelStyle, margin: "0 0 6px" } }, "Realise your orientation at"), /* @__PURE__ */ React.createElement("select", { style: inputStyle, value: form.discOAt ?? "random", onChange: (e) => set("discOAt", e.target.value === "random" ? "random" : +e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "random" }, "\u{1F3B2} Around 15 (default)"), [6, 8, 10, 12, 13, 14, 16, 18, 20, 25, 30, 35, 40, 50, 60].map((a) => /* @__PURE__ */ React.createElement("option", { key: a, value: a }, "Age ", a))), /* @__PURE__ */ React.createElement("label", { style: { ...labelStyle, margin: "12px 0 6px" } }, "Realise your gender at"), /* @__PURE__ */ React.createElement("select", { style: inputStyle, value: form.discGAt ?? "random", onChange: (e) => set("discGAt", e.target.value === "random" ? "random" : +e.target.value) }, /* @__PURE__ */ React.createElement("option", { value: "random" }, "\u{1F3B2} Around 16 (default)"), [4, 6, 8, 10, 12, 13, 14, 15, 17, 19, 22, 26, 30, 35, 40, 50, 60].map((a) => /* @__PURE__ */ React.createElement("option", { key: a, value: a }, "Age ", a))), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, opacity: 0.5, lineHeight: 1.5, marginTop: 10 } }, "Gender only applies if you're trans or non-binary \u2014 cis characters skip it.")), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "btn",
        onClick: () => onStart(newCharacter({ ...form, curSym: COUNTRIES[form.country].cur })),
        style: { marginTop: 24, width: "100%", padding: 14, borderRadius: 12, border: "none", background: accent, color: "#fff", fontSize: 17, fontWeight: 600, cursor: "pointer" }
      },
      "Begin life \u2726"
    ));
  }
  function workHarder(state) {
    const s = JSON.parse(JSON.stringify(state));
    if (!s.career.job) return s;
    s.career.job.perf = clamp(s.career.job.perf + 4);
    push(s, pick(["\u{1F525} You stayed late and shipped something solid.", "\u{1F525} Extra hours. The kind of work that gets noticed.", "\u{1F525} You took the task nobody wanted and nailed it."]));
    return advance(s, 3);
  }
  function askRaise(state) {
    const s = JSON.parse(JSON.stringify(state));
    const j = s.career.job;
    if (!j) return s;
    s.flags.raiseDay = s.ageDays;
    if (j.perf > 72 || Math.random() < 0.4) {
      const old = j.salary;
      j.salary = Math.round(j.salary * 1.12);
      push(s, `\u{1F4B0} You made the case to ${j.boss} \u2014 and won. ${s.profile.curSym}${old} \u2192 ${s.profile.curSym}${j.salary}/mo. You walked back to your desk very casually.`);
      s.stats.happiness = clamp(s.stats.happiness + 5);
    } else {
      j.perf = clamp(j.perf + 3);
      push(s, `\u{1F4B0} ${j.boss} said "not this quarter" with a sympathetic face and a vague promise. You noted the date. And the face.`);
      s.stats.happiness = clamp(s.stats.happiness - 2);
    }
    return advance(s, 2);
  }
  function quitJob(state) {
    const s = JSON.parse(JSON.stringify(state));
    if (!s.career.job) return s;
    push(s, `\u{1F6AA} You quit ${s.career.job.title}. Terrifying, weightless, correct.`);
    s.career.job = null;
    s.stats.happiness = clamp(s.stats.happiness + 3);
    return advance(s, 2);
  }
  function dropOutNow(state) {
    const s = JSON.parse(JSON.stringify(state));
    if (!s.education.college) return s;
    push(s, `\u{1F393} You walked away from ${s.education.college.major}. The debt stays; the pressure lifts. Some educations happen elsewhere.`);
    s.education.college = null;
    s.education.stage = "done";
    return advance(s, 3);
  }
  function MiniBar({ label, value, accent, note }) {
    return /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 9 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 3 } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.75 } }, label), /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.55 } }, note !== void 0 ? note : Math.round(value))), /* @__PURE__ */ React.createElement("div", { style: { height: 6, background: "#EDEDE8", borderRadius: 3, overflow: "hidden" } }, /* @__PURE__ */ React.createElement("div", { style: { width: `${clamp(value)}%`, height: "100%", background: accent, borderRadius: 3, transition: "width .5s" } })));
  }
  function panelCard(accent) {
    return { background: CARD, borderRadius: 14, padding: 15, marginBottom: 12, border: "1px solid #E7E7E2", boxShadow: "0 1px 5px rgba(35,35,30,.06)" };
  }
  function CareerPanel({ state, apply, accent, confirm }) {
    const s = state;
    const cur = s.profile.curSym;
    const ed = s.education;
    const col = ed.college;
    const job = s.career.job;
    const hustle = s.career.sideHustle;
    const age = ageYears(s);
    const hdr = { fontFamily: "Georgia, serif", fontSize: 16, marginBottom: 12, display: "flex", alignItems: "center", gap: 7 };
    const row = { display: "flex", justifyContent: "space-between", fontSize: 13, padding: "5px 0", borderBottom: "1px dashed #EAEAE4" };
    const act = { flex: 1, padding: "10px 8px", borderRadius: 10, border: `1px solid ${accent}55`, background: PAPER, color: INK, fontSize: 12.5, cursor: "pointer" };
    const raiseReady = job && (!s.flags.raiseDay || s.ageDays - s.flags.raiseDay > 300);
    return /* @__PURE__ */ React.createElement("div", { style: { flex: 1, overflowY: "auto", padding: "16px" } }, /* @__PURE__ */ React.createElement("div", { style: panelCard(accent) }, /* @__PURE__ */ React.createElement("div", { style: hdr }, "\u{1F393} Education"), col ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: row }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Studying"), /* @__PURE__ */ React.createElement("b", null, col.major)), /* @__PURE__ */ React.createElement("div", { style: row }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Institution"), /* @__PURE__ */ React.createElement("span", null, COLLEGE_TIERS[col.tier].name)), /* @__PURE__ */ React.createElement("div", { style: row }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Year"), /* @__PURE__ */ React.createElement("span", null, Math.min(Math.floor((s.ageDays - col.startDay) / 365) + 1, col.major === "Medicine" ? 6 : 4), " of ", col.major === "Medicine" ? 6 : 4)), /* @__PURE__ */ React.createElement("div", { style: { ...row, borderBottom: "none", marginBottom: 8 } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Tuition help"), /* @__PURE__ */ React.createElement("span", null, col.help > 0 ? `family covers ${Math.round(col.help * 100)}%` : "you're on your own")), (() => {
      const need = col.major === "Medicine" ? 2190 : 1460;
      const done = Math.min(need, s.ageDays - col.startDay);
      const pct = done / need * 100;
      const left = Math.max(0, need - done);
      return /* @__PURE__ */ React.createElement(MiniBar, { label: "Degree progress", value: pct, accent, note: left > 0 ? `${Math.round(pct)}% \xB7 ${(left / 365).toFixed(1)} yrs left` : "finals!" });
    })(), /* @__PURE__ */ React.createElement(MiniBar, { label: "GPA", value: col.gpa, accent, note: (Math.round(col.gpa / 2.5) / 10).toFixed(1) + " / 4.0" }), s.education.debt > 0 && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, opacity: 0.65, marginBottom: 10 } }, "Student debt: ", cur, Math.round(s.education.debt).toLocaleString(), " \u2014 repaid automatically at 15% of salary once you're working."), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 7 } }, /* @__PURE__ */ React.createElement("button", { className: "btn", style: act, onClick: () => apply((st) => doActivity(st, { cost: 2, special: "study" })) }, "\u{1F4DA} Study"), /* @__PURE__ */ React.createElement("button", { className: "btn", style: { ...act, borderColor: "#D9BFBF", color: "#B4443C" }, onClick: () => confirm({ title: "Drop out of college?", body: "Your debt stays; the degree doesn't. This can't be undone.", yes: "Drop out", danger: true }, () => apply(dropOutNow)) }, "Drop out"))) : ed.stage === "done" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: row }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Highest qualification"), /* @__PURE__ */ React.createElement("b", null, ed.degree || "High school")), /* @__PURE__ */ React.createElement("div", { style: { ...row, borderBottom: "none" } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Student debt"), /* @__PURE__ */ React.createElement("span", null, ed.debt > 0 ? `${cur}${Math.round(ed.debt).toLocaleString()}` : "none \u{1F389}"))) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: row }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Currently"), /* @__PURE__ */ React.createElement("b", null, ed.stage === "primary" ? "Primary school" : ed.stage === "middle" ? "Middle school" : ed.stage === "high" ? "High school" : "Not in school yet")), ed.extra && /* @__PURE__ */ React.createElement("div", { style: row }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Extracurricular"), /* @__PURE__ */ React.createElement("span", null, ed.extra)), /* @__PURE__ */ React.createElement("div", { style: { margin: "12px 0 4px", fontSize: 12, opacity: 0.6 } }, "Subjects"), Object.entries(SUBJECTS).map(([k, n]) => /* @__PURE__ */ React.createElement(MiniBar, { key: k, label: n, value: ed.subjects[k], accent })), age >= 6 && /* @__PURE__ */ React.createElement("button", { className: "btn", style: { ...act, width: "100%" }, onClick: () => apply((st) => doActivity(st, { cost: 2, special: "study" })) }, "\u{1F4DA} Study a subject"))), /* @__PURE__ */ React.createElement("div", { style: panelCard(accent) }, /* @__PURE__ */ React.createElement("div", { style: hdr }, "\u{1F4BC} Work"), job ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: row }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Position"), /* @__PURE__ */ React.createElement("b", null, job.title)), /* @__PURE__ */ React.createElement("div", { style: row }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Industry"), /* @__PURE__ */ React.createElement("span", null, job.industry)), /* @__PURE__ */ React.createElement("div", { style: row }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Salary"), /* @__PURE__ */ React.createElement("b", null, cur, job.salary.toLocaleString(), "/mo")), /* @__PURE__ */ React.createElement("div", { style: { ...row, borderBottom: "none" } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Manager"), /* @__PURE__ */ React.createElement("span", null, job.boss)), /* @__PURE__ */ React.createElement("div", { style: { margin: "12px 0 6px", fontSize: 12, opacity: 0.6 } }, "Career ladder"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 5, marginBottom: 6 } }, [1, 2, 3, 4].map((t) => /* @__PURE__ */ React.createElement("div", { key: t, style: { flex: 1, height: 7, borderRadius: 4, background: t <= job.tier ? accent : "#EDEDE8" } }))), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, opacity: 0.6, marginBottom: 12 } }, job.tier >= 4 ? "You're at the top of this ladder." : `Rung ${job.tier} of 4 \u2014 strong performance opens the next one.`), /* @__PURE__ */ React.createElement(MiniBar, { label: "Performance", value: job.perf, accent }), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 7, flexWrap: "wrap", marginTop: 10 } }, /* @__PURE__ */ React.createElement("button", { className: "btn", style: act, onClick: () => apply(workHarder) }, "\u{1F525} Extra hours"), /* @__PURE__ */ React.createElement("button", { className: "btn", disabled: !raiseReady, style: { ...act, opacity: raiseReady ? 1 : 0.45, cursor: raiseReady ? "pointer" : "default" }, onClick: () => raiseReady && apply(askRaise) }, "\u{1F4B0} Ask for a raise"), /* @__PURE__ */ React.createElement("button", { className: "btn", style: { ...act, flexBasis: "100%", borderColor: "#D9BFBF", color: "#B4443C" }, onClick: () => confirm({ title: `Quit your job?`, body: `Walking away from ${job.title}. No income until you find something new.`, yes: "Quit", danger: true }, () => apply(quitJob)) }, "\u{1F6AA} Quit"))) : /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, opacity: 0.7, lineHeight: 1.5, marginBottom: 12 } }, s.flags.retired ? "Retired. The week is yours to shape." : col ? "Studying full-time. Work can wait." : inSchool(s) ? "Still in school \u2014 a first job may come knocking." : "Not currently employed."), !col && !inSchool(s) && !s.flags.retired && age >= 16 && /* @__PURE__ */ React.createElement("button", { className: "btn", style: { ...act, width: "100%" }, onClick: () => apply((st) => doActivity(st, { cost: 4, special: "jobs" })) }, "\u{1F4BC} Look for work"))), (() => {
      const SK = { voiceTraining: "Voice", music: "Music", martial: "Martial arts", gaming: "Gaming", cooking: "Cooking", courage: "Courage", discipline: "Discipline", kindness: "Kindness", prudence: "Prudence", selfAwareness: "Self-awareness" };
      const have = Object.keys(SK).filter((k) => (s.emergent[k] ?? 0) > 0);
      if (!have.length) return null;
      return /* @__PURE__ */ React.createElement("div", { style: panelCard(accent) }, /* @__PURE__ */ React.createElement("div", { style: hdr }, "\u{1F4C8} Skills & character"), have.map((k) => /* @__PURE__ */ React.createElement(MiniBar, { key: k, label: SK[k], value: s.emergent[k], accent })));
    })(), hustle && /* @__PURE__ */ React.createElement("div", { style: panelCard(accent) }, /* @__PURE__ */ React.createElement("div", { style: hdr }, "\u{1F680} Side hustle"), /* @__PURE__ */ React.createElement("div", { style: row }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Venture"), /* @__PURE__ */ React.createElement("b", null, hustle.type[0].toUpperCase() + hustle.type.slice(1))), /* @__PURE__ */ React.createElement("div", { style: { ...row, borderBottom: "none" } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Roughly earning"), /* @__PURE__ */ React.createElement("span", null, cur, (hustle.level * 220).toLocaleString(), "/mo")), /* @__PURE__ */ React.createElement("div", { style: { margin: "12px 0 6px", fontSize: 12, opacity: 0.6 } }, "Scale"), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 5 } }, [1, 2, 3, 4].map((t) => /* @__PURE__ */ React.createElement("div", { key: t, style: { flex: 1, height: 7, borderRadius: 4, background: t <= hustle.level ? accent : "#EDEDE8" } })))), inSchool(s) && s.school && (() => {
      const cfg = SCHOOL_TYPES[s.school.type];
      const fee = schoolFee(s);
      const cms = Object.keys(s.school.classmates || {}).length;
      return /* @__PURE__ */ React.createElement("div", { style: panelCard(accent) }, /* @__PURE__ */ React.createElement("div", { style: hdr }, cfg.emoji, " ", s.school.name), /* @__PURE__ */ React.createElement("div", { style: { ...row } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Type"), /* @__PURE__ */ React.createElement("b", null, cfg.name)), /* @__PURE__ */ React.createElement("div", { style: { ...row } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Year"), /* @__PURE__ */ React.createElement("span", null, s.school.stage === "primary" ? "Primary" : s.school.stage === "middle" ? "Middle school" : "High school")), fee > 0 && /* @__PURE__ */ React.createElement("div", { style: { ...row } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Fees"), /* @__PURE__ */ React.createElement("span", null, cur, fee, "/term")), /* @__PURE__ */ React.createElement("div", { style: { ...row } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Classmates you know"), /* @__PURE__ */ React.createElement("span", null, cms)), /* @__PURE__ */ React.createElement("div", { style: { ...row, borderBottom: "none" } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Standing"), /* @__PURE__ */ React.createElement("span", { style: { color: (s.school.trouble || 0) >= 2 ? "#B4443C" : INK } }, (s.school.trouble || 0) >= 2 ? "in trouble" : (s.school.skips || 0) > 2 ? "spotty attendance" : "no concerns")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, marginTop: 12 } }, /* @__PURE__ */ React.createElement("button", { className: "btn", style: act, onClick: () => apply((st) => doActivity(st, { cost: 1, special: "classmates" })) }, "\u{1F465} Class"), /* @__PURE__ */ React.createElement("button", { className: "btn", style: act, onClick: () => apply((st) => doActivity(st, { cost: 1, special: "faculty" })) }, "\u{1F9D1}\u200D\u{1F3EB} Teachers")));
    })(), s.discovered.gender && isQueerG(s) && (() => {
      const steps = [
        { k: "social", label: "Living as yourself", done: usedName(s) !== s.profile.first },
        { k: "voice", label: "Voice work", done: (s.emergent.voiceTraining ?? 0) > 15 },
        { k: "hrt", label: "Hormone therapy", done: !!s.flags.hrt },
        { k: "top", label: "Top surgery", done: !!s.flags.srg_top },
        { k: "gcs", label: "Gender-affirming surgery", done: !!s.flags.srg_gcs },
        { k: "face", label: "Facial surgery", done: !!s.flags.srg_face },
        { k: "name", label: "Legal name", done: !!s.flags.legalName },
        { k: "marker", label: "Gender marker", done: !!s.flags.marker }
      ];
      const doneN = steps.filter((x) => x.done).length;
      const months = s.flags.hrt ? Math.floor((s.ageDays - s.flags.hrt) / 30) : 0;
      return /* @__PURE__ */ React.createElement("div", { style: panelCard(accent) }, /* @__PURE__ */ React.createElement("div", { style: hdr }, "\u{1F98B} Your transition"), /* @__PURE__ */ React.createElement(MiniBar, { label: "Journey so far", value: doneN / steps.length * 100, accent, note: `${doneN} of ${steps.length} steps` }), s.flags.hrt && /* @__PURE__ */ React.createElement(MiniBar, { label: "Time on HRT", value: Math.min(100, months / 36 * 100), accent, note: months < 24 ? `${months} months` : `${(months / 12).toFixed(1)} years` }), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 10, display: "flex", flexWrap: "wrap", gap: 6 } }, steps.map((x) => /* @__PURE__ */ React.createElement("span", { key: x.k, style: { fontSize: 11.5, padding: "3px 9px", borderRadius: 20, border: `1px solid ${x.done ? accent + "66" : "#E7E7E2"}`, background: x.done ? accent + "14" : "transparent", color: x.done ? accent : INK, opacity: x.done ? 1 : 0.45 } }, x.done ? "\u2713 " : "", x.label))), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, opacity: 0.55, marginTop: 10, lineHeight: 1.5 } }, "There's no finish line here and no required order \u2014 this is a map of what you've chosen, not a checklist you owe anyone."));
    })(), /* @__PURE__ */ React.createElement("div", { style: panelCard(accent) }, /* @__PURE__ */ React.createElement("div", { style: hdr }, "\u{1F4B5} Money"), /* @__PURE__ */ React.createElement("div", { style: row }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "In the bank"), /* @__PURE__ */ React.createElement("b", null, cur, Math.round(s.money).toLocaleString())), /* @__PURE__ */ React.createElement("div", { style: { ...row, borderBottom: "none" } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Monthly income"), /* @__PURE__ */ React.createElement("span", null, cur, ((job ? job.salary : 0) + (hustle ? hustle.level * 220 : 0)).toLocaleString()))));
  }
  function HomePanel({ state, apply, accent }) {
    const rowS = { display: "flex", justifyContent: "space-between", fontSize: 13, padding: "5px 0", borderBottom: "1px dashed #EAEAE4" };
    const s = state;
    const age = ageYears(s);
    const trans = s.discovered.gender && isQueerG(s);
    const dys = dysphoriaLevel(s);
    const pres = presently(s);
    const hdr = { fontFamily: "Georgia, serif", fontSize: 16, marginBottom: 12, display: "flex", alignItems: "center", gap: 7 };
    const act = { flex: 1, padding: "11px 8px", borderRadius: 10, border: `1px solid ${accent}55`, background: PAPER, color: INK, fontSize: 13, cursor: "pointer" };
    const b = s.flags.book;
    return /* @__PURE__ */ React.createElement("div", { style: { flex: 1, overflowY: "auto", padding: "16px" } }, /* @__PURE__ */ React.createElement("div", { style: panelCard(accent) }, /* @__PURE__ */ React.createElement("div", { style: hdr }, "\u{1F3E0} ", s.flags.homeless ? "No fixed address" : s.flags.movedOut || age >= 26 ? "Your place" : s.flags.cohabiting ? "Your place, together" : "Home"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, opacity: 0.7, lineHeight: 1.55, marginBottom: 12 } }, s.flags.homeless ? "Nowhere of your own right now. The Getting-by menu is in \u{1F3AF} Act." : s.flags.movedOut || age >= 26 ? "Your own door, your own rules, your own washing-up." : "Your room is down the hall. It has a door, and the door shuts."), !s.flags.homeless && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement("button", { className: "btn", style: act, onClick: () => apply((st) => doActivity(st, { cost: 1, special: "room" })) }, "\u{1F6AA} Your room"), age < 26 && !s.flags.movedOut && !s.flags.cohabiting && !s.spouse && !s.flags.couchAt && (!s.family.mom.deceased || !s.family.dad.deceased) && /* @__PURE__ */ React.createElement("button", { className: "btn", style: act, onClick: () => apply((st) => doActivity(st, { cost: 1, special: "parentsroom" })) }, "\u{1F6CF} Their room"))), b && /* @__PURE__ */ React.createElement("div", { style: panelCard(accent) }, /* @__PURE__ */ React.createElement("div", { style: hdr }, "\u{1F4DA} Currently reading"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, marginBottom: 3 } }, b.title), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, opacity: 0.55, marginBottom: 10 } }, BOOK_GENRES[b.genre].emoji, " ", BOOK_GENRES[b.genre].name, " \xB7 ", b.pages, " pages"), /* @__PURE__ */ React.createElement(MiniBar, { label: "Progress", value: b.read / b.pages * 100, accent, note: `page ${b.read} of ${b.pages}` }), s.flags.booksRead > 0 && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, opacity: 0.55, marginTop: 8 } }, "Finished so far: ", s.flags.booksRead), /* @__PURE__ */ React.createElement("button", { className: "btn", style: { ...act, width: "100%", marginTop: 12 }, onClick: () => apply((st) => bookshelfMenu(st)) }, "\u{1F4D6} Read")), (() => {
      const b2 = s.body || {};
      const has = b2.hair || b2.color || b2.nails || (b2.laserFace || 0) > 0 || (b2.laserBody || 0) > 0;
      if (!has) return null;
      return /* @__PURE__ */ React.createElement("div", { style: panelCard(accent) }, /* @__PURE__ */ React.createElement("div", { style: hdr }, "\u{1F486} Your look"), b2.hair && /* @__PURE__ */ React.createElement("div", { style: { ...rowS } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Current cut"), /* @__PURE__ */ React.createElement("span", { style: { textAlign: "right", maxWidth: "62%" } }, b2.hair, b2.color ? `, ${b2.color}` : "")), !b2.hair && b2.color && /* @__PURE__ */ React.createElement("div", { style: { ...rowS } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Colour"), /* @__PURE__ */ React.createElement("span", null, b2.color)), b2.nails && /* @__PURE__ */ React.createElement("div", { style: { ...rowS } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Nails"), /* @__PURE__ */ React.createElement("span", null, b2.nails)), (b2.laserFace || 0) > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 8 } }, /* @__PURE__ */ React.createElement(MiniBar, { label: "Laser \u2014 face", value: b2.laserFace / 8 * 100, accent, note: b2.laserFace >= 8 ? "complete" : `${b2.laserFace} of 8 sessions` })), (b2.laserBody || 0) > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 4 } }, /* @__PURE__ */ React.createElement(MiniBar, { label: "Laser \u2014 body", value: b2.laserBody / 8 * 100, accent, note: b2.laserBody >= 8 ? "complete" : `${b2.laserBody} of 8 sessions` })), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 10 } }, /* @__PURE__ */ React.createElement(MiniBar, { label: "Style sense", value: styleSense(s), accent }), /* @__PURE__ */ React.createElement(MiniBar, { label: "Grooming", value: grooming(s), accent }), (s.emergent.makeupSkill ?? 0) > 0 && /* @__PURE__ */ React.createElement(MiniBar, { label: "Makeup skill", value: s.emergent.makeupSkill, accent }), (s.emergent.stylingSkill ?? 0) > 0 && /* @__PURE__ */ React.createElement(MiniBar, { label: "Styling", value: s.emergent.stylingSkill, accent })), /* @__PURE__ */ React.createElement("div", { style: { ...rowS, borderBottom: "none", marginTop: 8 } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "People read you as"), /* @__PURE__ */ React.createElement("b", null, styleLabel(s))), nonconformity(s) > 15 && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, opacity: 0.7, marginTop: 8, lineHeight: 1.5, color: nonconformity(s) > 45 ? "#B4443C" : INK } }, nonconformity(s) > 45 ? "You read as visibly gender-nonconforming. In this time and place, people will have opinions." : "You're presenting a little against expectation. Some people will notice.", Object.keys(hiddenFrom(s)).length > 0 && ` Hiding it from ${Object.keys(hiddenFrom(s)).length} ${Object.keys(hiddenFrom(s)).length === 1 ? "person" : "people"}.`), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8, marginTop: 12 } }, /* @__PURE__ */ React.createElement("button", { className: "btn", style: act, onClick: () => apply((st) => doActivity(st, { cost: 1, special: "salon" })) }, "\u{1F486} Salon"), /* @__PURE__ */ React.createElement("button", { className: "btn", style: act, onClick: () => apply((st) => concealMenu(st)) }, "\u{1FAE5} Who sees you")));
    })(), trans && /* @__PURE__ */ React.createElement("div", { style: panelCard(accent) }, /* @__PURE__ */ React.createElement("div", { style: hdr }, "\u{1F98B} Living as yourself"), /* @__PURE__ */ React.createElement("div", { style: { marginBottom: 4 } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 12.5, marginBottom: 5 } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Presentation"), /* @__PURE__ */ React.createElement("span", null, presLabel(s))), /* @__PURE__ */ React.createElement("div", { style: { height: 9, borderRadius: 6, background: "linear-gradient(90deg,#6C8EBF 0%,#EAEAE4 50%,#C77DA6 100%)", position: "relative" } }, /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", left: `calc(${pres}% - 6px)`, top: -3, width: 12, height: 15, borderRadius: 4, background: accent, border: "2px solid #fff", boxShadow: "0 1px 4px rgba(0,0,0,.25)" } }), /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", left: `calc(${presTarget(s)}% - 1px)`, top: -5, width: 2, height: 19, background: INK, opacity: 0.35 } })), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 10.5, opacity: 0.45, marginTop: 4 } }, /* @__PURE__ */ React.createElement("span", null, "masculine"), /* @__PURE__ */ React.createElement("span", null, "androgynous"), /* @__PURE__ */ React.createElement("span", null, "feminine")), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, opacity: 0.55, marginTop: 8, lineHeight: 1.5 } }, "The marker is you; the line is where you're headed. ", presGap(s) < 12 ? "You're about where you want to be." : `${presGap(s)} points to go.`)), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 16 } }, /* @__PURE__ */ React.createElement(
      MiniBar,
      {
        label: "Dysphoria",
        value: dys,
        accent: dys > 60 ? "#B4443C" : dys > 30 ? "#C08A3E" : accent,
        note: dys > 65 ? "heavy" : dys > 40 ? "present most days" : dys > 15 ? "manageable" : "quiet lately"
      }
    ), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, opacity: 0.55, marginTop: 6, lineHeight: 1.5 } }, "Eases with presentation, hormones, surgery, your name in people's mouths \u2014 and being known by the people who matter.")), (s.emergent.voiceTraining ?? 0) > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 12 } }, /* @__PURE__ */ React.createElement(MiniBar, { label: "Voice training", value: s.emergent.voiceTraining, accent }))), !trans && age >= 8 && /* @__PURE__ */ React.createElement("div", { style: panelCard(accent) }, /* @__PURE__ */ React.createElement("div", { style: hdr }, "\u{1FA9E} The mirror"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, opacity: 0.7, lineHeight: 1.55, marginBottom: 12 } }, "Clothes, hair, the way you carry yourself \u2014 small levers, real effects."), /* @__PURE__ */ React.createElement("button", { className: "btn", style: { ...act, width: "100%" }, onClick: () => apply((st) => expressMenu(st)) }, "\u{1FA9E} Try things on")));
  }
  function HealthPanel({ state, apply, accent }) {
    const s = state;
    const cur = s.profile.curSym;
    const age = ageYears(s);
    const conds = activeConds(s);
    const sick = untreated(s);
    const hdr = { fontFamily: "Georgia, serif", fontSize: 16, marginBottom: 12, display: "flex", alignItems: "center", gap: 7 };
    const row = { display: "flex", justifyContent: "space-between", fontSize: 13, padding: "5px 0", borderBottom: "1px dashed #EAEAE4" };
    const act = { flex: 1, padding: "11px 8px", borderRadius: 10, border: `1px solid ${accent}55`, background: PAPER, color: INK, fontSize: 13, cursor: "pointer" };
    const hcLevel = HC[s.profile.country] ?? 0.3;
    const outlook = s.stats.health > 75 ? "Strong" : s.stats.health > 55 ? "Decent" : s.stats.health > 35 ? "Fragile" : "Serious";
    return /* @__PURE__ */ React.createElement("div", { style: { flex: 1, overflowY: "auto", padding: "16px" } }, /* @__PURE__ */ React.createElement("div", { style: panelCard(accent) }, /* @__PURE__ */ React.createElement("div", { style: hdr }, "\u{1FA7A} Body"), /* @__PURE__ */ React.createElement(MiniBar, { label: "Health", value: s.stats.health, accent, note: outlook }), /* @__PURE__ */ React.createElement(MiniBar, { label: "Happiness", value: s.stats.happiness, accent }), /* @__PURE__ */ React.createElement("div", { style: { ...row, borderBottom: "none", marginTop: 6 } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Age"), /* @__PURE__ */ React.createElement("span", null, age)), /* @__PURE__ */ React.createElement("div", { style: { ...row, borderBottom: "none" } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.6 } }, "Healthcare here"), /* @__PURE__ */ React.createElement("span", null, hcLevel < 0.15 ? "mostly covered" : hcLevel > 0.6 ? "you pay, dearly" : "part-subsidised")), sick.length > 0 && /* @__PURE__ */ React.createElement("div", { style: { marginTop: 10, fontSize: 12, color: "#B4443C", lineHeight: 1.5 } }, sick.length, " untreated condition", sick.length > 1 ? "s" : "", " \u2014 untreated illness wears you down and shortens the odds.")), /* @__PURE__ */ React.createElement("div", { style: panelCard(accent) }, /* @__PURE__ */ React.createElement("div", { style: hdr }, "\u{1F4CB} Conditions"), conds.length === 0 ? /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, opacity: 0.65, lineHeight: 1.5 } }, "Nothing on record. A check-up finds things earlier than symptoms do.") : conds.map(([id, c]) => {
      const cfg = CONDITIONS[id];
      const yrs = Math.max(0, Math.floor((s.ageDays - c.since) / 365));
      return /* @__PURE__ */ React.createElement("div", { key: id, style: { display: "flex", alignItems: "center", gap: 10, padding: "9px 0", borderBottom: "1px dashed #EAEAE4" } }, /* @__PURE__ */ React.createElement("span", { style: { fontSize: 20 } }, cfg.emoji), /* @__PURE__ */ React.createElement("div", { style: { flex: 1, minWidth: 0 } }, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14 } }, cfg.name), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11.5, opacity: 0.55 } }, yrs < 1 ? "diagnosed this year" : `${yrs} year${yrs > 1 ? "s" : ""}`, c.known === false ? " \xB7 unmonitored" : "")), /* @__PURE__ */ React.createElement("span", { style: { fontSize: 11, padding: "3px 9px", borderRadius: 20, whiteSpace: "nowrap", border: `1px solid ${c.treated ? accent + "66" : "#E0C3C0"}`, background: c.treated ? accent + "14" : "#FBF0EF", color: c.treated ? accent : "#B4443C" } }, c.treated ? "managed" : "untreated"));
    }), sick.length > 0 && /* @__PURE__ */ React.createElement("button", { className: "btn", style: { ...act, width: "100%", marginTop: 12 }, onClick: () => apply((st) => treatMenu(st)) }, "\u{1F48A} Treat something")), /* @__PURE__ */ React.createElement("div", { style: panelCard(accent) }, /* @__PURE__ */ React.createElement("div", { style: hdr }, "\u{1F3E5} Care"), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 13, opacity: 0.7, lineHeight: 1.5, marginBottom: 12 } }, "Check-ups, specialists, donations and elective surgery \u2014 priced for ", s.profile.country, "."), /* @__PURE__ */ React.createElement("button", { className: "btn", style: { ...act, width: "100%" }, onClick: () => apply((st) => doctorMenu(st)) }, "\u{1FA7A} See a doctor")), (s.emergent.selfAwareness ?? 0) > 0 && /* @__PURE__ */ React.createElement("div", { style: panelCard(accent) }, /* @__PURE__ */ React.createElement("div", { style: hdr }, "\u{1F9D8} Mind"), /* @__PURE__ */ React.createElement(MiniBar, { label: "Self-awareness", value: s.emergent.selfAwareness, accent }), s.emergent.discipline !== void 0 && /* @__PURE__ */ React.createElement(MiniBar, { label: "Discipline", value: s.emergent.discipline, accent }), s.emergent.prudence !== void 0 && /* @__PURE__ */ React.createElement(MiniBar, { label: "Prudence", value: s.emergent.prudence, accent })));
  }
  function Game({ state, setState, onReset }) {
    const [showStats, setShowStats] = (0, import_react.useState)(false);
    const [showProfile, setShowProfile] = (0, import_react.useState)(false);
    const [showActs, setShowActs] = (0, import_react.useState)(false);
    const [openRel, setOpenRel] = (0, import_react.useState)(null);
    const [openCat, setOpenCat] = (0, import_react.useState)(null);
    const [ask, setAsk] = (0, import_react.useState)(null);
    const confirm = (cfg, onYes) => setAsk({ ...cfg, onYes });
    const toggleRel = (k) => setOpenRel((cur) => cur === k ? null : k);
    const [tab, setTab] = (0, import_react.useState)("life");
    const feedRef = (0, import_react.useRef)(null);
    const rootRef = (0, import_react.useRef)(null);
    const year = yearOf(state);
    const accent = DECADE_ACCENT[Math.floor(year / 10) * 10] || "#888";
    const age = ageYears(state);
    (0, import_react.useEffect)(() => {
      if (tab === "life" && feedRef.current) feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }, [state.feed.length, state.pending, tab]);
    const apply = (fn) => {
      const n = fn(state);
      setState(n);
      saveGame(n);
    };
    const doAdvance = () => apply((st) => advance(st, st.timeStep));
    const doChoose = (opt) => apply((st) => chooseOption(st, opt));
    const setStep = (d) => apply((st) => ({ ...JSON.parse(JSON.stringify(st)), timeStep: d }));
    if (!state.alive) return /* @__PURE__ */ React.createElement(Obituary, { state, onReset, accent });
    const visibleOptions = state.pending ? state.pending.options.filter((o) => !o.cond || o.cond(state)) : [];
    const rom = Object.entries(state.romance);
    const activeRom = rom.filter(([, p]) => p.status !== "ex");
    const exes = rom.filter(([, p]) => p.status === "ex");
    const peopleCount = 2 + Object.keys(state.friends).length + activeRom.length;
    const outEligible = isOutQueer(state);
    const gpa = Math.round(Object.values(state.education.subjects).reduce((a, b) => a + b, 0) / Object.keys(SUBJECTS).length);
    const feedView = state.feed.slice(-150);
    const tabBtn = (id, label) => /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "btn",
        onClick: () => setTab(id),
        style: { flex: 1, padding: "10px 0", background: "none", border: "none", borderBottom: `2.5px solid ${tab === id ? accent : "transparent"}`, color: tab === id ? accent : INK, fontWeight: tab === id ? 700 : 400, fontSize: 14, cursor: "pointer", transition: "color .25s, border-color .25s" }
      },
      label
    );
    return /* @__PURE__ */ React.createElement("div", { ref: rootRef, style: { maxWidth: 480, margin: "0 auto", height: "100dvh", display: "flex", flexDirection: "column", background: PAPER, position: "relative" } }, /* @__PURE__ */ React.createElement(ConfirmBox, { ask, accent, onYes: () => {
      const f = ask.onYes;
      setAsk(null);
      f && f();
    }, onNo: () => setAsk(null) }), state.pending && /* @__PURE__ */ React.createElement(Modal, { accent }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "Georgia, serif", fontSize: 18, marginBottom: 4 } }, state.pending.emoji, " ", state.pending.title), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 14, lineHeight: 1.55, marginBottom: 14, opacity: 0.85 } }, state.pending.text), state.pending.layout === "grid" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 9 } }, visibleOptions.filter((o) => o.card).map((o, i) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: i,
        className: "btn",
        onClick: () => doChoose(o),
        style: { padding: "13px 8px 11px", borderRadius: 13, border: `1px solid ${o.hi ? accent + "66" : "#E2E2DC"}`, background: o.hi ? accent + "0D" : PAPER, cursor: "pointer", color: INK, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, boxShadow: "0 1px 4px rgba(35,35,30,.05)" }
      },
      /* @__PURE__ */ React.createElement("span", { style: { fontSize: 26, lineHeight: 1.1 } }, o.card.emoji),
      /* @__PURE__ */ React.createElement("span", { style: { fontSize: 13, fontWeight: 600, textAlign: "center", lineHeight: 1.25 } }, o.card.name),
      o.card.sub && /* @__PURE__ */ React.createElement("span", { style: { fontSize: 11, opacity: 0.55, textAlign: "center", lineHeight: 1.3 } }, o.card.sub),
      o.card.tag && /* @__PURE__ */ React.createElement("span", { style: { fontSize: 10.5, color: accent, background: accent + "1A", borderRadius: 10, padding: "1px 8px", marginTop: 2 } }, o.card.tag)
    ))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8, marginTop: 9 } }, visibleOptions.filter((o) => !o.card).map((o, i) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: i,
        className: "btn",
        onClick: () => doChoose(o),
        style: { padding: "11px", borderRadius: 10, border: "1px solid #E2E2DC", background: CARD, fontSize: 13.5, textAlign: "center", cursor: "pointer", color: INK, opacity: 0.85 }
      },
      o.label
    )))) : /* @__PURE__ */ React.createElement("div", { style: { display: "flex", flexDirection: "column", gap: 8 } }, visibleOptions.map((o, i) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: i,
        className: "btn",
        onClick: () => doChoose(o),
        style: { padding: "12px", borderRadius: 10, border: "1px solid #D8D8D2", background: PAPER, fontSize: 14, textAlign: "left", cursor: "pointer", color: INK }
      },
      o.label
    )))), showActs && !state.pending && /* @__PURE__ */ React.createElement(Sheet, { accent, onClose: () => {
      setShowActs(false);
      setOpenCat(null);
    } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 12 } }, /* @__PURE__ */ React.createElement("div", { style: { fontFamily: "Georgia, serif", fontSize: 19 } }, "What do you feel like doing?"), /* @__PURE__ */ React.createElement("button", { onClick: () => {
      setShowActs(false);
      setOpenCat(null);
    }, style: { background: "none", border: "none", fontSize: 15, opacity: 0.5, cursor: "pointer" } }, "\u2715")), ACT_GROUPS.map((g) => {
      if (inPrison(state) && g.id !== "prison") return null;
      if (g.id === "journey" && !(state.discovered.gender && isQueerG(state))) return null;
      if (g.cond && !g.cond(state)) return null;
      const items = g.items.filter((a) => age >= (a.minAge || 0) && age <= (a.maxAge || 200) && (!a.cond || a.cond(state)));
      if (!items.length) return null;
      const open = openCat === g.id;
      return /* @__PURE__ */ React.createElement("div", { key: g.id, style: { marginBottom: 8, border: `1px solid ${open ? accent + "55" : "#E7E7E2"}`, borderRadius: 12, overflow: "hidden", background: open ? "#FCFCFA" : CARD } }, /* @__PURE__ */ React.createElement(
        "button",
        {
          className: "btn",
          onClick: () => setOpenCat(open ? null : g.id),
          style: { width: "100%", padding: "13px 14px", background: "none", border: "none", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", color: INK, fontSize: 15 }
        },
        /* @__PURE__ */ React.createElement("span", null, g.emoji, "\xA0\xA0", g.name),
        /* @__PURE__ */ React.createElement("span", { style: { fontSize: 11, opacity: 0.4, transform: open ? "rotate(90deg)" : "none", transition: "transform .2s", display: "inline-block" } }, "\u25B6")
      ), open && /* @__PURE__ */ React.createElement("div", { style: { padding: "0 10px 10px", display: "flex", flexDirection: "column", gap: 6 } }, items.map((a) => {
        const broke = a.price && state.money < a.price;
        return /* @__PURE__ */ React.createElement(
          "button",
          {
            key: a.id,
            className: "btn",
            disabled: broke,
            onClick: () => {
              if (broke) return;
              setShowActs(false);
              setOpenCat(null);
              if (a.danger) confirm(a.danger, () => apply((st) => doActivity(st, a)));
              else apply((st) => doActivity(st, a));
            },
            style: { padding: "11px 12px", borderRadius: 10, border: "1px solid #E2E2DC", background: broke ? "#F0F0EB" : PAPER, fontSize: 14, textAlign: "left", cursor: broke ? "default" : "pointer", color: INK, opacity: broke ? 0.45 : 1, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }
          },
          /* @__PURE__ */ React.createElement("span", null, a.emoji, " ", a.label),
          /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.5, fontSize: 11.5, whiteSpace: "nowrap" } }, a.price ? `${state.profile.curSym}${a.price} \xB7 ` : "", a.cost, "d")
        );
      })));
    })), /* @__PURE__ */ React.createElement("div", { style: { padding: "12px 16px 0", borderBottom: `2px solid ${accent}`, background: `linear-gradient(180deg, ${accent}14, transparent)`, transition: "border-color .5s, background .5s" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "baseline" } }, /* @__PURE__ */ React.createElement("button", { onClick: () => setShowProfile(!showProfile), style: { background: "none", border: "none", fontFamily: "Georgia, serif", fontSize: 19, color: INK, cursor: "pointer", padding: 0 } }, usedName(state), " ", state.profile.last, " ", /* @__PURE__ */ React.createElement("span", { style: { fontSize: 12, opacity: 0.5 } }, "\u25BE")), /* @__PURE__ */ React.createElement("div", { style: { fontWeight: 700, fontSize: 15, color: accent, fontVariantNumeric: "tabular-nums" } }, state.profile.curSym, state.money, state.education.debt > 0 && /* @__PURE__ */ React.createElement("span", { style: { fontSize: 11, opacity: 0.7 } }, " \xB7 \u2212", state.profile.curSym, state.education.debt))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", justifyContent: "space-between", fontSize: 12, opacity: 0.65, marginTop: 2 } }, /* @__PURE__ */ React.createElement("span", { style: { display: "flex", alignItems: "center", gap: 5, flexWrap: "wrap" } }, ageLabel(state), " \xB7 ", state.profile.city, statusChips(state).map((c, i) => /* @__PURE__ */ React.createElement("span", { key: i, style: { fontSize: 10.5, padding: "1px 7px", borderRadius: 20, background: c.startsWith("\u26D3") || c.startsWith("\u{1F3C3}") ? "#3B3B3B" : accent, color: "#fff", whiteSpace: "nowrap" } }, c))), /* @__PURE__ */ React.createElement("span", { style: { display: "flex", alignItems: "center", gap: 6 } }, fmtDate(currentDate(state)), /* @__PURE__ */ React.createElement("b", { style: { color: "#fff", background: accent, borderRadius: 20, padding: "1px 8px", fontSize: 11, letterSpacing: 0.3 } }, Math.floor(year / 10) * 10, "s"))), /* @__PURE__ */ React.createElement("button", { onClick: () => setShowStats(!showStats), style: { margin: "6px 0", background: "none", border: "none", fontSize: 12, color: accent, cursor: "pointer", padding: 0 } }, showStats ? "hide stats \u25B4" : "stats \u25BE"), showStats && /* @__PURE__ */ React.createElement("div", { className: "rise", style: { paddingBottom: 8 } }, /* @__PURE__ */ React.createElement(StatBar, { label: "Health", emoji: "\u{1FA7A}", value: state.stats.health, accent }), /* @__PURE__ */ React.createElement(StatBar, { label: "Happiness", emoji: "\u{1F60A}", value: state.stats.happiness, accent }), /* @__PURE__ */ React.createElement(StatBar, { label: "Smarts", emoji: "\u{1F9E0}", value: state.stats.smarts, accent }), /* @__PURE__ */ React.createElement(StatBar, { label: "Looks", emoji: "\u2728", value: state.stats.looks, accent }), Object.entries(state.emergent).map(([k, v]) => /* @__PURE__ */ React.createElement(StatBar, { key: k, label: k[0].toUpperCase() + k.slice(1), emoji: "\u{1F331}", value: v, accent: "#8A8A82" }))), showProfile && /* @__PURE__ */ React.createElement("div", { className: "rise", style: { padding: "4px 0 8px", fontSize: 13, lineHeight: 1.7 } }, /* @__PURE__ */ React.createElement("div", null, "Gender identity: ", state.discovered.gender ? state.hidden.gender : "\u2753 not yet discovered"), /* @__PURE__ */ React.createElement("div", null, "Orientation: ", state.discovered.orientation ? state.hidden.orientation : "\u2753 not yet discovered"), inSchool(state) && /* @__PURE__ */ React.createElement("div", null, "School: ", state.education.stage, " \xB7 GPA ", gpa, state.education.extra ? ` \xB7 ${state.education.extra}` : ""), state.education.college && /* @__PURE__ */ React.createElement("div", null, "College: ", state.education.college.major, " (", COLLEGE_TIERS[state.education.college.tier].name, ") \xB7 GPA ", state.education.college.gpa), state.education.degree && /* @__PURE__ */ React.createElement("div", null, "Degree: ", state.education.degree), state.career.job && /* @__PURE__ */ React.createElement("div", null, "Job: ", state.career.job.title, ", ", INDUSTRIES[state.career.job.industry].name, " \xB7 perf ", state.career.job.perf), state.career.sideHustle && /* @__PURE__ */ React.createElement("div", null, "Hustle: ", state.career.sideHustle.type, " (lvl ", state.career.sideHustle.level, ")"), state.flags.hobby && /* @__PURE__ */ React.createElement("div", null, "Hobby: ", { music: "\u{1F3B5} Music", sport: "\u26BD Sports", art: "\u{1F3A8} Art", games: "\u{1F3AE} Gaming" }[state.flags.hobby]), outEligible && /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, flexWrap: "wrap", marginTop: 6 } }, state.career.job && !state.outTo.work && /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => apply(comeOutWork), style: { ...smallBtn(true), flex: "none", borderColor: accent, color: accent } }, "\u{1F3F3}\uFE0F\u200D\u{1F308} Come out at work"), !state.outTo.public && Object.keys(state.outTo).filter((k) => state.outTo[k]).length >= 2 && /* @__PURE__ */ React.createElement("button", { className: "btn", onClick: () => apply(comeOutPublic), style: { ...smallBtn(true), flex: "none", borderColor: accent, color: accent } }, "\u{1F3F3}\uFE0F\u200D\u{1F308} Live fully openly")), /* @__PURE__ */ React.createElement("button", { onClick: () => confirm({ title: "Start a new life?", body: "This life will be erased permanently.", yes: "Begin again", danger: true }, onReset), style: { marginTop: 6, fontSize: 12, color: "#B4443C", background: "none", border: "none", cursor: "pointer", padding: 0 } }, "\u27F2 Start a new life")), /* @__PURE__ */ React.createElement("div", { style: { display: "flex" } }, tabBtn("life", "\u{1F4D6} Life"), tabBtn("people", `\u{1F465} People (${peopleCount})`), tabBtn("career", "\u{1F393} Career"), tabBtn("home", "\u{1F3E0} Home"), tabBtn("health", "\u{1FA7A} Health"))), tab === "life" ? /* @__PURE__ */ React.createElement("div", { ref: feedRef, style: { flex: 1, overflowY: "auto", padding: "16px 16px 8px" } }, /* @__PURE__ */ React.createElement("div", { style: { position: "relative", paddingLeft: 18 } }, /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", left: 5, top: 0, bottom: 0, width: 2, background: "#E0E0DA" } }), state.feed.length > 150 && /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, opacity: 0.45, marginBottom: 12 } }, "\xB7 earlier years archived \xB7"), feedView.map((e, i) => e.world ? /* @__PURE__ */ React.createElement("div", { key: i, className: "rise", style: { position: "relative", margin: "16px 0 16px -18px", padding: "10px 12px", borderRadius: 10, background: "#ECEDE9", border: "1px dashed #C9CAC4", fontSize: 13, lineHeight: 1.5 } }, /* @__PURE__ */ React.createElement("span", { style: { opacity: 0.55, fontSize: 11, display: "block", marginBottom: 2 } }, "\u{1F30D} Meanwhile, in the world \xB7 ", e.date), e.text) : /* @__PURE__ */ React.createElement("div", { key: i, className: "rise", style: { position: "relative", marginBottom: 14 } }, /* @__PURE__ */ React.createElement("div", { style: { position: "absolute", left: -18, top: 5, width: 8, height: 8, borderRadius: 4, background: accent } }), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 11, opacity: 0.5, marginBottom: 2 } }, e.date), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 15, lineHeight: 1.5 } }, e.text))), state.feed.length === 0 && /* @__PURE__ */ React.createElement("div", { style: { opacity: 0.5, fontSize: 14 } }, "Your story begins when you take your first step through time."))) : tab === "people" ? /* @__PURE__ */ React.createElement("div", { style: { flex: 1, overflowY: "auto", padding: "16px" } }, activeRom.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", opacity: 0.55, marginBottom: 10 } }, "\u{1F498} Romance"), activeRom.map(([k, p]) => /* @__PURE__ */ React.createElement(RelCard, { key: k, p, group: "romance", pkey: k, accent, state, apply, openKey: openRel, onToggle: toggleRel, confirm }))), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", opacity: 0.55, margin: "6px 0 10px" } }, "Family"), /* @__PURE__ */ React.createElement(RelCard, { p: state.family.mom, group: "family", pkey: "mom", accent, state, apply, openKey: openRel, onToggle: toggleRel, confirm }), /* @__PURE__ */ React.createElement(RelCard, { p: state.family.dad, group: "family", pkey: "dad", accent, state, apply, openKey: openRel, onToggle: toggleRel, confirm }), state.family.stepmom && /* @__PURE__ */ React.createElement(RelCard, { p: state.family.stepmom, group: "family", pkey: "stepmom", accent, state, apply, openKey: openRel, onToggle: toggleRel, confirm }), state.family.stepdad && /* @__PURE__ */ React.createElement(RelCard, { p: state.family.stepdad, group: "family", pkey: "stepdad", accent, state, apply, openKey: openRel, onToggle: toggleRel, confirm }), Object.entries(state.family).filter(([k]) => k.startsWith("sib") || k.startsWith("stepsib")).map(([k, p]) => /* @__PURE__ */ React.createElement(RelCard, { key: k, p: { ...p, role: sibAgeLabel(state, p) }, group: "family", pkey: k, accent, state, apply, openKey: openRel, onToggle: toggleRel, confirm })), Object.keys(state.relatives || {}).length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", margin: "16px 0 10px", opacity: 0.55 } }, "\u{1F333} Relatives"), Object.entries(state.relatives).map(([k, p]) => /* @__PURE__ */ React.createElement(RelCard, { key: k, p, group: "relatives", pkey: k, accent, state, apply, openKey: openRel, onToggle: toggleRel, confirm }))), Object.keys(state.children || {}).length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", margin: "16px 0 10px", opacity: 0.55 } }, "\u{1F476} Children"), Object.entries(state.children).map(([k, c]) => /* @__PURE__ */ React.createElement(RelCard, { key: k, p: { ...c, role: childAgeLabel(state, c) }, group: "children", pkey: k, accent, state, apply, openKey: openRel, onToggle: toggleRel, confirm }))), Object.keys(state.friends).length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", margin: "16px 0 10px", opacity: 0.55 } }, "Friends & companions"), Object.entries(state.friends).map(([k, p]) => /* @__PURE__ */ React.createElement(RelCard, { key: k, p, group: "friends", pkey: k, accent, state, apply, openKey: openRel, onToggle: toggleRel, confirm }))), exes.length > 0 && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", margin: "16px 0 10px", opacity: 0.55 } }, "Past chapters"), exes.map(([k, p]) => /* @__PURE__ */ React.createElement(RelCard, { key: k, p, group: "romance", pkey: k, accent, state, apply, openKey: openRel, onToggle: toggleRel, confirm }))), /* @__PURE__ */ React.createElement("div", { style: { fontSize: 12, opacity: 0.5, textAlign: "center", marginTop: 8, lineHeight: 1.5 } }, "Time deepens bonds \xB7 talks reveal who people are \xB7 coming out is always your choice and your pace.")) : tab === "career" ? /* @__PURE__ */ React.createElement(CareerPanel, { state, apply, accent, confirm }) : tab === "home" ? /* @__PURE__ */ React.createElement(HomePanel, { state, apply, accent }) : /* @__PURE__ */ React.createElement(HealthPanel, { state, apply, accent }), /* @__PURE__ */ React.createElement("div", { style: { padding: "8px 16px calc(14px + env(safe-area-inset-bottom))", borderTop: "1px solid #E7E7E2", background: PAPER } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 6, marginBottom: 8 } }, TIME_STEPS.map((t) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key: t.d,
        className: "btn",
        onClick: () => setStep(t.d),
        style: {
          flex: 1,
          padding: "7px 0",
          borderRadius: 8,
          fontSize: 13,
          cursor: "pointer",
          fontVariantNumeric: "tabular-nums",
          border: `1.5px solid ${state.timeStep === t.d ? accent : "#D8D8D2"}`,
          background: state.timeStep === t.d ? accent : CARD,
          color: state.timeStep === t.d ? "#fff" : INK
        }
      },
      t.label
    ))), /* @__PURE__ */ React.createElement("div", { style: { display: "flex", gap: 8 } }, /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "btn",
        onClick: () => setShowActs(true),
        style: { flex: 1, padding: 13, borderRadius: 12, border: `1.5px solid ${accent}`, background: CARD, color: accent, fontSize: 15, fontWeight: 600, cursor: "pointer" }
      },
      "\u{1F3AF} Act"
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        className: "btn",
        onClick: doAdvance,
        style: { flex: 2, padding: 13, borderRadius: 12, border: "none", background: `linear-gradient(135deg, ${accent}, ${accent}D0)`, color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer", boxShadow: `0 4px 14px ${accent}44` }
      },
      "Live on \u23F3 ",
      TIME_STEPS.find((t) => t.d === state.timeStep)?.label
    ))));
  }
  function App() {
    const [state, setState] = (0, import_react.useState)(null);
    const [loading, setLoading] = (0, import_react.useState)(true);
    (0, import_react.useEffect)(() => {
      loadGame().then((s) => {
        if (s) setState(s);
        setLoading(false);
      });
    }, []);
    const onStart = (s) => {
      setState(s);
      saveGame(s);
    };
    const onReset = async () => {
      await wipeGame();
      setState(null);
    };
    return /* @__PURE__ */ React.createElement("div", { style: { minHeight: "100dvh", background: PAPER, color: INK, fontFamily: "-apple-system, 'Segoe UI', Roboto, sans-serif" } }, /* @__PURE__ */ React.createElement("style", null, `
        @keyframes riseIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUp { from { transform: translateY(100%); } to { transform: none; } }
        .slideUp { animation: slideUp .28s cubic-bezier(.22,.9,.3,1) both; }
        button { font-family: inherit; }
        ::selection { background: rgba(0,0,0,.12); }
        .rise { animation: riseIn .35s ease both; }
        .fadeBg { animation: fadeIn .25s ease both; }
        .btn { transition: transform .12s ease, filter .2s ease, background .25s, border-color .25s, color .25s; }
        .btn:active { transform: scale(.965); }
        .btn:hover { filter: brightness(.97); }
        @media (prefers-reduced-motion: reduce) { .rise, .fadeBg, .slideUp { animation: none; } .btn { transition: none; } }
      `), loading ? /* @__PURE__ */ React.createElement("div", { style: { padding: 40, textAlign: "center", opacity: 0.5 } }, "Loading your life\u2026") : state ? /* @__PURE__ */ React.createElement(Game, { state, setState, onReset }) : /* @__PURE__ */ React.createElement(Creation, { onStart }));
  }
  return __toCommonJS(life_sim_exports);
})();
