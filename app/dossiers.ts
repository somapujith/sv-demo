import { Film } from "./data";

export type MarketSignal = {
  territory: string;
  demand: number;
  momentum: string;
  buyers: number;
  fit: number;
  topRight: string;
  guide: string;
};

export type Opportunity = {
  right: string;
  territory: string;
  window: string;
  guide: string;
  status: "Priority" | "Open" | "Watch" | "Licensed";
  readiness: number;
  rationale: string;
  partners: string[];
};

export type Dossier = {
  originalTitle: string;
  releaseDate: string;
  certification: string;
  country: string;
  status: string;
  studio: string;
  producers: string;
  writers: string;
  music: string;
  cinematography: string;
  editing: string;
  budget: string;
  performance: string;
  awards: string[];
  formats: string[];
  synopsis: string[];
  cast: { name: string; role: string }[];
  audience: { label: string; value: number }[];
  markets: MarketSignal[];
  opportunities: Opportunity[];
  comparables: { title: string; year: string; similarity: number; reason: string }[];
  ownership: { party: string; role: string; share: string; status: string }[];
  documents: { name: string; date: string; status: string; detail: string }[];
};

type Profile = Omit<Dossier, "markets" | "opportunities" | "audience" | "comparables" | "ownership" | "documents"> & {
  marketShape?: "epic" | "genre" | "drama" | "romance";
};

const profiles: Record<string, Profile> = {
  rrr: {
    originalTitle: "Roudram Ranam Rudhiram", releaseDate: "25 March 2022", certification: "UA", country: "India", status: "Released · Library active",
    studio: "DVV Entertainment", producers: "D. V. V. Danayya", writers: "V. Vijayendra Prasad · S. S. Rajamouli · Sai Madhav Burra", music: "M. M. Keeravani", cinematography: "K. K. Senthil Kumar", editing: "A. Sreekar Prasad", budget: "₹550 Cr (reported)", performance: "₹1,200+ Cr worldwide (reported)",
    awards: ["Academy Award · Original Song", "Golden Globe · Original Song", "Critics’ Choice · Foreign Language Film"], formats: ["2.39:1", "Dolby Atmos", "4K master", "Telugu + dubbed masters"], marketShape: "epic",
    synopsis: ["In 1920s colonial India, Komaram Bheem travels to Delhi to recover a Gond child taken by the British governor. His path crosses with Alluri Sitarama Raju, an imperial police officer whose public loyalty conceals a revolutionary mission.", "Their friendship becomes the emotional engine of an operatic conflict—one that moves between rescue, betrayal and rebellion before both men understand the cause the other has been carrying."],
    cast: [{name:"N. T. Rama Rao Jr.",role:"Komaram Bheem"},{name:"Ram Charan",role:"Alluri Sitarama Raju"},{name:"Ajay Devgn",role:"Venkata Rama Raju"},{name:"Alia Bhatt",role:"Sita"},{name:"Shriya Saran",role:"Sarojini"},{name:"Ray Stevenson",role:"Governor Scott"}],
  },
  "baahubali-the-beginning": {
    originalTitle:"Bāhubali: The Beginning",releaseDate:"10 July 2015",certification:"UA",country:"India",status:"Released · Franchise library",studio:"Arka Media Works",producers:"Shobu Yarlagadda · Prasad Devineni",writers:"V. Vijayendra Prasad · S. S. Rajamouli",music:"M. M. Keeravani",cinematography:"K. K. Senthil Kumar",editing:"Kotagiri Venkateswara Rao",budget:"₹180 Cr (reported)",performance:"₹600–650 Cr worldwide (reported)",awards:["National Film Award · Best Feature Film","National Film Award · Visual Effects","Nandi Awards · Multiple wins"],formats:["2.35:1","Dolby Atmos","4K master","Telugu + Tamil originals"],marketShape:"epic",
    synopsis:["Raised far from the kingdom of Mahishmati, Shivudu is drawn toward a waterfall and a world beyond it. His journey reveals a captive queen, a resistance movement and the royal identity that was hidden from him.","The film builds an exportable mythic world around dynasty, spectacle and a cliffhanger engineered for franchise continuation."],
    cast:[{name:"Prabhas",role:"Shivudu / Mahendra Baahubali"},{name:"Rana Daggubati",role:"Bhallaladeva"},{name:"Anushka Shetty",role:"Devasena"},{name:"Tamannaah Bhatia",role:"Avanthika"},{name:"Ramya Krishnan",role:"Sivagami"},{name:"Sathyaraj",role:"Kattappa"}],
  },
  "pushpa-the-rise": {
    originalTitle:"Pushpa: The Rise – Part 01",releaseDate:"17 December 2021",certification:"UA",country:"India",status:"Released · Franchise active",studio:"Mythri Movie Makers · Muttamsetty Media",producers:"Naveen Yerneni · Y. Ravi Shankar",writers:"Sukumar · Srikanth Vissa",music:"Devi Sri Prasad",cinematography:"Mirosław Kuba Brożek",editing:"Karthika Srinivas · Ruben",budget:"₹170–200 Cr (reported)",performance:"₹360–390 Cr worldwide (reported)",awards:["National Film Award · Best Actor","National Film Award · Music Direction","Filmfare Awards South · Multiple wins"],formats:["2.39:1","Dolby Atmos","4K master","Pan-India dub package"],marketShape:"genre",
    synopsis:["Pushpa Raj, a daily-wage labourer in the Seshachalam forests, enters the red-sanders trade and turns instinct, defiance and audacity into leverage.","His climb through the syndicate creates a recognisable antihero, a repeatable criminal world and a franchise identity with strong music, dialogue and character licensing potential."],
    cast:[{name:"Allu Arjun",role:"Pushpa Raj"},{name:"Rashmika Mandanna",role:"Srivalli"},{name:"Fahadh Faasil",role:"Bhanwar Singh Shekhawat"},{name:"Jagadeesh Prathap",role:"Kesava"},{name:"Sunil",role:"Mangalam Srinu"},{name:"Anasuya Bharadwaj",role:"Dakshayani"}],
  },
  kantara: {
    originalTitle:"Kantara",releaseDate:"30 September 2022",certification:"UA",country:"India",status:"Released · Franchise active",studio:"Hombale Films",producers:"Vijay Kiragandur",writers:"Rishab Shetty",music:"B. Ajaneesh Loknath",cinematography:"Arvind S. Kashyap",editing:"K. M. Prakash · Pratheek Shetty",budget:"₹16 Cr (reported)",performance:"₹400+ Cr worldwide (reported)",awards:["National Film Award · Best Actor","National Film Award · Popular Film","Filmfare Awards South · Multiple wins"],formats:["2.39:1","Dolby Atmos","4K master","Kannada + dubbed masters"],marketShape:"genre",
    synopsis:["In a coastal Karnataka village, a hot-headed local champion is caught between a forest officer enforcing the law and a community whose covenant with the land is guarded by ritual.","Its local specificity, possession imagery and land-conflict spine travel as folklore horror while retaining distinctive cultural authorship."],
    cast:[{name:"Rishab Shetty",role:"Shiva / Kaadubettu Shiva"},{name:"Kishore",role:"Muralidhar"},{name:"Sapthami Gowda",role:"Leela"},{name:"Achyuth Kumar",role:"Devendra Suttooru"},{name:"Manasi Sudhir",role:"Kamala"}],
  },
  "kalki-2898-ad": {
    originalTitle:"Kalki 2898 AD",releaseDate:"27 June 2024",certification:"UA",country:"India",status:"Released · Franchise active",studio:"Vyjayanthi Movies",producers:"C. Aswani Dutt · Swapna Dutt · Priyanka Dutt",writers:"Nag Ashwin",music:"Santhosh Narayanan",cinematography:"Djordje Stojiljkovic",editing:"Kotagiri Venkateswara Rao",budget:"₹600 Cr (reported)",performance:"₹1,000+ Cr worldwide (reported)",awards:["SIIMA · Technical recognition","Global theatrical event release","Franchise sequel announced"],formats:["2.39:1","Dolby Vision + Atmos","4K master","Pan-India dub package"],marketShape:"epic",
    synopsis:["In the last city of a devastated future, bounty hunter Bhairava pursues a reward that draws him toward SUM-80, a pregnant test subject carrying a child of mythic consequence.","The property combines Indian epic mythology, dystopian science fiction and a multi-film character universe suited to games, animation, publishing and consumer products."],
    cast:[{name:"Prabhas",role:"Bhairava"},{name:"Amitabh Bachchan",role:"Ashwatthama"},{name:"Deepika Padukone",role:"SUM-80"},{name:"Kamal Haasan",role:"Supreme Yaskin"},{name:"Disha Patani",role:"Roxie"},{name:"Saswata Chatterjee",role:"Commander Manas"}],
  },
  "manjummel-boys": {
    originalTitle:"Manjummel Boys",releaseDate:"22 February 2024",certification:"UA",country:"India",status:"Released · Remake interest",studio:"Parava Films",producers:"Soubin Shahir · Babu Shahir · Shawn Antony",writers:"Chidambaram",music:"Sushin Shyam",cinematography:"Shyju Khalid",editing:"Vivek Harshan",budget:"₹20 Cr (reported)",performance:"₹200+ Cr worldwide (reported)",awards:["Kerala State Film Awards · Recognition","Malayalam global breakout","True-event provenance"],formats:["2.39:1","Dolby Atmos","4K master","Malayalam + dubbed masters"],marketShape:"drama",
    synopsis:["A group of friends from Manjummel visit the Guna Caves in Kodaikanal. When one of them falls into a notoriously dangerous pit, celebration turns into an improvised rescue.","The true-event foundation, contained survival engine and ensemble friendship dynamic create unusually high remake transferability across languages."],
    cast:[{name:"Soubin Shahir",role:"Siju David"},{name:"Sreenath Bhasi",role:"Subhash"},{name:"Balu Varghese",role:"Sixon"},{name:"Deepak Parambol",role:"Sudhi"},{name:"Ganapathi",role:"Krishnakumar"}],
  },
  maharaja: {
    originalTitle:"Maharaja",releaseDate:"14 June 2024",certification:"UA",country:"India",status:"Released · International breakout",studio:"The Route · Think Studios · Passion Studios",producers:"Jagadish Palanisamy · Sudhan Sundaram",writers:"Nithilan Saminathan",music:"B. Ajaneesh Loknath",cinematography:"Dinesh Purushothaman",editing:"Philomin Raj",budget:"₹20 Cr (reported)",performance:"₹190 Cr worldwide (reported)",awards:["Vijay Sethupathi’s 50th film","Major China theatrical run","Festival and critics’ recognition"],formats:["2.39:1","5.1 mix","4K master","Tamil + dubbed masters"],marketShape:"genre",
    synopsis:["A quiet barber tells the police that his metal dustbin, Lakshmi, has been stolen. The apparently absurd complaint conceals a carefully controlled search for the people who destroyed his family.","A nonlinear reveal structure, revenge engine and contained production footprint make the title valuable both as finished content and as a remake template."],
    cast:[{name:"Vijay Sethupathi",role:"Maharaja"},{name:"Anurag Kashyap",role:"Selvam"},{name:"Sachana Namidass",role:"Jothi"},{name:"Natarajan Subramaniam",role:"Inspector Varadan"},{name:"Mamta Mohandas",role:"Aasifa"}],
  },
  "12th-fail": {
    originalTitle:"12th Fail",releaseDate:"27 October 2023",certification:"UA",country:"India",status:"Released · Library active",studio:"Vinod Chopra Films",producers:"Vidhu Vinod Chopra · Yogesh Ishwar",writers:"Vidhu Vinod Chopra · Jaskunwar Kohli",music:"Shantanu Moitra",cinematography:"Rangarajan Rambadran",editing:"Jaskunwar Kohli · Vidhu Vinod Chopra",budget:"₹20 Cr (reported)",performance:"₹69 Cr worldwide (reported)",awards:["Filmfare · Best Film","Filmfare · Best Director","Filmfare · Critics’ Best Actor"],formats:["2.39:1","5.1 mix","4K master","Hindi original"],marketShape:"drama",
    synopsis:["After failing his Class 12 examination in a system normalised around cheating, Manoj Kumar Sharma restarts his education and travels to Delhi to attempt India’s civil-service exam.","The grounded aspiration narrative has broad co-viewing appeal and supports educational, institutional and free-TV windows beyond its core streaming life."],
    cast:[{name:"Vikrant Massey",role:"Manoj Kumar Sharma"},{name:"Medha Shankr",role:"Shraddha Joshi"},{name:"Anant V Joshi",role:"Pritam Pandey"},{name:"Anshumaan Pushkar",role:"Gauri Bhaiya"},{name:"Priyanshu Chatterjee",role:"DSP Dushyant Singh"}],
  },
  "sita-ramam": {
    originalTitle:"Sita Ramam",releaseDate:"5 August 2022",certification:"U",country:"India",status:"Released · Library active",studio:"Vyjayanthi Movies · Swapna Cinema",producers:"C. Aswani Dutt · Priyanka Dutt",writers:"Hanu Raghavapudi · Raj Kumar Kandamudi",music:"Vishal Chandrasekhar",cinematography:"P. S. Vinod · Shreyaas Krishna",editing:"Kotagiri Venkateswara Rao",budget:"₹30 Cr (reported)",performance:"₹100+ Cr worldwide (reported)",awards:["Filmfare Awards South · Multiple wins","SIIMA · Multiple nominations","Pan-India theatrical success"],formats:["2.39:1","5.1 mix","4K master","Telugu + dubbed masters"],marketShape:"romance",
    synopsis:["An orphaned army officer receives anonymous letters from a woman calling herself Sita. Their romance unfolds through a letter that, decades later, is entrusted to a reluctant courier.","The period canvas, music and emotionally closed narrative provide strong diaspora, FAST-channel and adaptation potential across romance-led markets."],
    cast:[{name:"Dulquer Salmaan",role:"Lieutenant Ram"},{name:"Mrunal Thakur",role:"Sita Mahalakshmi"},{name:"Rashmika Mandanna",role:"Afreen"},{name:"Sumanth",role:"Brigadier Vishnu Sharma"},{name:"Tharun Bhascker",role:"Balaji"}],
  },
  tumbbad: {
    originalTitle:"Tumbbad",releaseDate:"12 October 2018",certification:"A",country:"India · Sweden",status:"Released · Re-release active",studio:"Eros International · Colour Yellow · Film i Väst · Sohum Shah Films",producers:"Sohum Shah · Aanand L. Rai · Mukesh Shah · Amita Shah",writers:"Mitesh Shah · Adesh Prasad · Rahi Anil Barve · Anand Gandhi",music:"Jesper Kyd",cinematography:"Pankaj Kumar",editing:"Sanyukta Kaza",budget:"₹15 Cr (reported)",performance:"₹38+ Cr re-release gross (reported)",awards:["Venice Critics’ Week · Opening film","Filmfare · Multiple technical wins","Cult re-release performance"],formats:["2.39:1","5.1 mix","4K remaster","Hindi original"],marketShape:"genre",
    synopsis:["Across three generations, Vinayak Rao pursues a hidden treasure guarded by Hastar, a forgotten god whose endless hunger mirrors his own.","The creature mythology, tactile production design and prestige-horror reputation create a compact but powerful universe for games, limited series and international remake rights."],
    cast:[{name:"Sohum Shah",role:"Vinayak Rao"},{name:"Mohammad Samad",role:"Pandurang"},{name:"Jyoti Malshe",role:"Vinayak’s Mother"},{name:"Anita Date-Kelkar",role:"Vaidehi"},{name:"Ronjini Chakraborty",role:"Vinayak’s Mistress"}],
  },
  jersey: {
    originalTitle:"Jersey",releaseDate:"19 April 2019",certification:"U",country:"India",status:"Released · Remade in Hindi",studio:"Sithara Entertainments",producers:"Suryadevara Naga Vamsi",writers:"Gowtam Tinnanuri",music:"Anirudh Ravichander",cinematography:"Sanu John Varghese",editing:"Naveen Nooli",budget:"₹25 Cr (reported)",performance:"₹48 Cr worldwide (reported)",awards:["National Film Award · Best Telugu Film","National Film Award · Editing","Zee Cine Awards Telugu · Multiple wins"],formats:["2.39:1","5.1 mix","4K master","Telugu original"],marketShape:"drama",
    synopsis:["Arjun, a gifted former cricketer living with regret, decides to return to professional sport in his mid-thirties after his son asks for an Indian team jersey.","The parent-child emotional spine travels beyond cricket, while the comeback structure supports remake, airline and family-window exploitation."],
    cast:[{name:"Nani",role:"Arjun"},{name:"Shraddha Srinath",role:"Sarah"},{name:"Ronit Kamra",role:"Nani"},{name:"Sathyaraj",role:"Coach Murthy"},{name:"Harish Kalyan",role:"Adult Nani"}],
  },
  "ala-vaikunthapurramuloo": {
    originalTitle:"Ala Vaikunthapurramuloo",releaseDate:"12 January 2020",certification:"UA",country:"India",status:"Released · Remade in Hindi",studio:"Geetha Arts · Haarika & Hassine Creations",producers:"Allu Aravind · S. Radha Krishna",writers:"Trivikram Srinivas",music:"S. Thaman",cinematography:"P. S. Vinod",editing:"Naveen Nooli",budget:"₹100 Cr (reported)",performance:"₹262–280 Cr worldwide (reported)",awards:["National Film Award · Music Direction","SIIMA · Multiple wins","Blockbuster soundtrack"],formats:["2.39:1","Dolby Atmos","4K master","Telugu + dubbed masters"],marketShape:"drama",
    synopsis:["Bantu grows up under a cold and resentful father before discovering that he was switched at birth and belongs to a wealthy family whose business and relationships are under threat.","Its star-led family-comedy mechanics, music catalogue and completed Hindi remake leave selective international format and free-TV opportunities."],
    cast:[{name:"Allu Arjun",role:"Bantu"},{name:"Pooja Hegde",role:"Amulya"},{name:"Tabu",role:"Yasoda"},{name:"Jayaram",role:"Ramachandra"},{name:"Murali Sharma",role:"Valmiki"},{name:"Samuthirakani",role:"Appala Naidu"}],
  },
};

const marketTemplates: Record<NonNullable<Profile["marketShape"]>, MarketSignal[]> = {
  epic: [
    {territory:"India",demand:96,momentum:"+18%",buyers:84,fit:97,topRight:"Free TV",guide:"₹16–22 Cr"},
    {territory:"North America",demand:86,momentum:"+28%",buyers:42,fit:91,topRight:"SVOD",guide:"₹8–12 Cr"},
    {territory:"MENA",demand:79,momentum:"+21%",buyers:31,fit:88,topRight:"Pay TV",guide:"₹4–7 Cr"},
    {territory:"Japan + Korea",demand:76,momentum:"+36%",buyers:27,fit:84,topRight:"Remake",guide:"₹6–9 Cr"},
    {territory:"Europe",demand:68,momentum:"+14%",buyers:38,fit:73,topRight:"SVOD",guide:"₹3–6 Cr"},
  ],
  genre: [
    {territory:"India",demand:93,momentum:"+24%",buyers:73,fit:95,topRight:"Satellite",guide:"₹8–14 Cr"},
    {territory:"Southeast Asia",demand:84,momentum:"+41%",buyers:37,fit:89,topRight:"Remake",guide:"₹4–8 Cr"},
    {territory:"North America",demand:78,momentum:"+29%",buyers:41,fit:82,topRight:"SVOD",guide:"₹3–6 Cr"},
    {territory:"Latin America",demand:71,momentum:"+33%",buyers:29,fit:79,topRight:"Format",guide:"₹2–5 Cr"},
    {territory:"Europe",demand:66,momentum:"+16%",buyers:32,fit:72,topRight:"AVOD",guide:"₹1.8–4 Cr"},
  ],
  drama: [
    {territory:"India",demand:90,momentum:"+17%",buyers:64,fit:94,topRight:"Free TV",guide:"₹5–9 Cr"},
    {territory:"MENA",demand:78,momentum:"+27%",buyers:30,fit:85,topRight:"SVOD",guide:"₹2.5–5 Cr"},
    {territory:"North America",demand:75,momentum:"+22%",buyers:38,fit:81,topRight:"SVOD",guide:"₹2–4 Cr"},
    {territory:"Southeast Asia",demand:72,momentum:"+31%",buyers:34,fit:80,topRight:"Remake",guide:"₹2–5 Cr"},
    {territory:"Europe",demand:61,momentum:"+12%",buyers:25,fit:68,topRight:"FAST",guide:"₹1–3 Cr"},
  ],
  romance: [
    {territory:"India",demand:91,momentum:"+19%",buyers:68,fit:95,topRight:"Satellite",guide:"₹6–10 Cr"},
    {territory:"MENA",demand:84,momentum:"+34%",buyers:33,fit:91,topRight:"SVOD",guide:"₹3–6 Cr"},
    {territory:"Southeast Asia",demand:79,momentum:"+29%",buyers:30,fit:86,topRight:"Remake",guide:"₹3–5 Cr"},
    {territory:"North America",demand:74,momentum:"+18%",buyers:36,fit:80,topRight:"SVOD",guide:"₹2–4 Cr"},
    {territory:"Europe",demand:65,momentum:"+14%",buyers:27,fit:72,topRight:"FAST",guide:"₹1.5–3 Cr"},
  ],
};

const castScore = (film: Film) => Math.min(98, film.score + 2);

export function getDossier(film: Film): Dossier {
  const profile = profiles[film.slug] ?? profiles.rrr;
  const markets = marketTemplates[profile.marketShape ?? "drama"].map((market, index) => ({...market, demand: Math.min(98, Math.max(54, market.demand + film.score - 88 - index))}));
  const opportunities: Opportunity[] = [
    {right:markets[0].topRight,territory:markets[0].territory,window:"36 months",guide:markets[0].guide,status:"Priority",readiness:92,rationale:`High ${film.language} affinity and the portfolio’s strongest verified demand-to-price spread.`,partners:["JioStar","Sony LIV","ZEE5"]},
    {right:markets[1].topRight,territory:markets[1].territory,window:"30 months",guide:markets[1].guide,status:"Open",readiness:86,rationale:"Diaspora completion and repeat-viewing signals are outperforming the category benchmark.",partners:["Netflix","Prime Video","MUBI"]},
    {right:markets[2].topRight,territory:markets[2].territory,window:"24 months",guide:markets[2].guide,status:"Open",readiness:79,rationale:"Subtitling cost is low relative to projected reach; buyer density has improved this quarter.",partners:["Shahid","OSN+","StarzPlay"]},
    {right:"Remake / format",territory:markets[3].territory,window:"Perpetuity",guide:markets[3].guide,status:"Watch",readiness:74,rationale:"Story engine transfers well; local cultural consultation and a first-look structure are recommended.",partners:["CJ ENM","Toho","TBS"]},
    {right:"Interactive + publishing",territory:"Worldwide",window:"5 years",guide:"₹3–7 Cr",status:"Open",readiness:68,rationale:"Character, world and soundtrack signals support a staged option before full production commitment.",partners:["Dream11 Studios","Nazara","Krafton"]},
  ];
  return {
    ...profile,
    markets,
    opportunities,
    audience:[{label:"Star power",value:castScore(film)},{label:"Story portability",value:film.score-4},{label:"Genre velocity",value:Math.min(97,film.score+1)},{label:"Diaspora pull",value:Math.max(70,film.score-7)},{label:"Franchise headroom",value:profile.marketShape==="epic"?96:film.score-2}],
    comparables:[
      {title:profile.marketShape==="epic"?"Baahubali 2":"Drishyam",year:profile.marketShape==="epic"?"2017":"2013",similarity:Math.min(96,film.score+1),reason:"Audience scale + story engine"},
      {title:profile.marketShape==="genre"?"Train to Busan":"The Lunchbox",year:profile.marketShape==="genre"?"2016":"2013",similarity:Math.max(76,film.score-5),reason:"Cross-border genre transfer"},
      {title:profile.marketShape==="romance"?"Veer-Zaara":"Dangal",year:profile.marketShape==="romance"?"2004":"2016",similarity:Math.max(71,film.score-9),reason:"Diaspora longevity"},
    ],
    ownership:[
      {party:profile.studio.split(" · ")[0],role:"Underlying film + producer rights",share:"100% SPV",status:"Verified"},
      {party:"Music label partner",role:"Sound recording / publishing",share:"Licensed",status:"Schedule attached"},
      {party:"Existing distribution partners",role:"Current territorial grants",share:"Per schedule",status:"No overlap flagged"},
    ],
    documents:[
      {name:"Producer declaration + copyright assignment",date:"08 Aug 2026",status:"Verified",detail:"Executed originals and board authority"},
      {name:"Writer, director + talent assignments",date:"06 Aug 2026",status:"Verified",detail:"Commercial exploitation and likeness"},
      {name:"Music cue sheet + label schedule",date:"04 Aug 2026",status:"Reviewed",detail:"Territory and platform carve-outs"},
      {name:"Distribution history + holdbacks",date:"02 Aug 2026",status:"Verified",detail:"Windows reconciled to rights grid"},
      {name:"E&O certificate",date:"31 Jul 2026",status:"Active",detail:"Coverage through March 2029"},
    ],
  };
}
