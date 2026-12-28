/* ZIP codes and cities by county, for the rep finder. Loaded when someone starts a search.
   One county per line: county FIPS | ZIP codes | cities.
   ZIP codes are grouped: 77001020305 means 77001, 77002, 77003, 77005.
   A number after a city is how many ZIP codes it has, used to list big cities first.
   Place data: GeoNames (geonames.org), CC BY 4.0, by way of the zipcodes package 3.0.1. */
window.XtraLightPlaces = `
01001|36003060851666768 36749|Prattville*3,Autaugaville,Billingsley,Booth,Jones,Marbury
01003|3650711262730323335364247495051555961626467747677787980|Daphne*2,Fairhope*2,Foley*2,Gulf Shores*2,Bay Minette,Bon Secour,Elberta,Lillian,Little River,Loxley,Magnolia Springs,Montrose,Orange Beach,Perdido,Point Clear,Robertsdale,Seminole,Silverhill,Spanish Fort,Stapleton,Stockton,Summerdale
01005|3601617274872|Eufaula*2,Clayton,Clio,Louisville
01007|35034354274 3518488 3679293|Brent,Brierfield,Centreville,Green Pond,Lawley,Randolph,West Blocton,Woodstock
01009|3501331497997 351213372|Allgood,Blountsville,Cleveland,Hayden,Locust Fork,Oneonta,Remlap,Trafford
01011|36029536189|Fitzpatrick,Midway,Perote,Union Springs
01013|36015303337 36456|Chapman,Forest Home,Georgiana,Greenville,Mc Kenzie
01015|362010203040506071050535457606571727779|Anniston*7,Alexandria,Bynum,Choccolocco,De Armanville,Eastaboga,Jacksonville,Ohatchee,Oxford,Piedmont,Weaver,Wellington
01017|3685455626372|Valley*2,Five Points,Lafayette,Lanett
01019|35959607383 36275|Cedar Bluff,Centre,Gaylesville,Leesburg,Spring Garden
01021|350454685 35171 36091 3675090|Clanton*2,Jemison,Maplesville,Stanton,Thorsby,Verbena
01023|36904081012131516192122|Butler,Gilbertown,Jachin,Lisman,Melvin,Needham,Pennington,Silas,Toxey,Ward
01025|36436465182 3650115244045 367276284|Jackson*2,Campbell,Carlton,Coffeeville,Dickinson,Fulton,Gainestown,Grove Hill,Morvin,Thomasville,Whatley
01027|35082 3625155586667|Ashland,Cragford,Delta,Hollins,Lineville,Millerville
01029|3626162646973|Edwardsville,Fruithurst,Heflin,Muscadine,Ranburne
01031|3632330314651 36453|Enterprise*2,Elba,Jack,Kinston,New Brockton
01033|356164660616274|Muscle Shoals*2,Cherokee,Leighton,Sheffield,Tuscumbia
01035|364012932547375|Brooklyn,Castleberry,Evergreen,Lenox,Range,Repton
01037|3507289 3513683 36026|Equality,Goodwater,Kellyton,Rockford,Weogufka
01039|3602838 3642021425567747683|Andalusia*2,Dozier,Florala,Gantt,Lockhart,Opp,Red Level,River Falls,Wing
01041|36009414246496271|Brantley,Highland Home,Honoraville,Lapine,Luverne,Petrey,Rutledge
01043|350193353555657587077838798 35179|Cullman*4,Baileyton,Bremen,Crane Hill,Garden City,Hanceville,Holly Pond,Joppa,Logan,Vinemont
01045|3631122506061627174|Ozark*2,Ariton,Daleville,Fort Rucker,Midland City,Pinckard,Skipperville
01047|367010203585961677375|Selma*3,Marion Junction,Minter,Orrville,Plantersville,Safford,Sardis
01049|359616263676871747578798184868889|Fort Payne*2,Collinsville,Crossville,Dawson,Fyffe,Geraldine,Groveoak,Henagar,Higdon,Ider,Mentone,Rainsville,Sylvania,Valley Head
01051|36020222425455478809293|Wetumpka*2,Coosada,Deatsville,Eclectic,Elmore,Kent,Millbrook,Tallassee,Titus
01053|364262741 36502030443|Atmore*3,Brewton*2,Flomaton,Huxford
01055|359010203040506075254567290|Gadsden*6,Boaz*2,Altoona,Attalla,Gallant,Rainbow City,Walnut Grove
01057|355424546545559|Bankston,Belk,Berry,Eldridge,Fayette,Glen Allen
01059|3557181828593 3565354|Russellville*2,Hodges,Phil Campbell,Red Bay,Spruce Pine,Vina
01061|3631314161840444975 36477|Bellwood,Black,Chancellor,Coffee Springs,Geneva,Hartford,Malvern,Samson,Slocomb
01063|3544348626991 36740|Boligee,Clinton,Eutaw,Forkland,Knoxville,West Greene
01065|3544174 367446576|Akron,Greensboro,Moundville,Newbern,Sawyerville
01067|3631017455373|Abbeville,Clopton,Headland,Newville,Shorterville
01069|36301020304051219202143527076|Dothan*5,Ashford,Columbia,Cottonwood,Cowarts,Gordon,Newton,Pansey,Webb
01071|357404445465152646566686971727476 3595866|Scottsboro*2,Bridgeport,Bryant,Dutton,Estillfork,Fackler,Flat Rock,Hollytree,Hollywood,Paint Rock,Pisgah,Princeton,Section,Stevenson,Trenton,Woodville
01073|35005061520212223364148606162646871739194 351161718192326273942738081 35201020304050607080910111213141516171819202122232425262829303132333435363738404344454649535455596061636677787980818283858687888990919293949596979899|Birmingham*74,Bessemer*4,Adamsville,Adger,Alton,Brookside,Cardiff,Clay,Docena,Dolomite,Dora,Fairfield,Fultondale,Gardendale,Graysville,Kimberly,Leeds,Morris,Mount Olive,Mulga,New Castle,Palmerdale,Pinson,Pleasant Grove,Sayre,Shannon,Trussville,Warrior,Watson
01075|355445274768692|Beaverton,Detroit,Kennedy,Millport,Sulligent,Vernon
01077|3561017303132333445485277|Florence*5,Anderson,Cloverdale,Killen,Lexington,Rogersville,Waterloo
01079|356184350517273|Courtland,Hillsboro,Moulton,Mount Hope,Town Creek,Trinity
01081|3680102030430313249526570747779|Opelika*4,Auburn*3,Auburn University,Cusseta,Loachapoka,Salem,Smiths Station,Waverly
01083|356111213141520474971 357394256|Athens*4,Ardmore,Belle Mina,Capshaw,Elkmont,Lester,Mooresville,Tanner
01085|360324047 3675285|Fort Deposit,Hayneville,Letohatchee,Lowndesboro,Tyler
01087|360313975838788 36866|Tuskegee Institute*2,Fort Davis,Hardaway,Notasulga,Shorter,Tuskegee
01089|35741484950575859606162636773 358010203040506070809101112131415162493949596979899|Huntsville*24,Madison*3,Brownsboro,Gurley,Harvest,Hazel Green,Meridianville,New Hope,New Market,Normal,Owens Cross Roads,Ryland,Toney
01091|3673236384245485463648283|Demopolis,Dixons Mills,Faunsdale,Gallion,Jefferson,Linden,Magnolia,Myrtlewood,Nanafalia,Sweet Water,Thomaston
01093|355434863647094|Bear Creek,Brilliant,Guin,Hackleburg,Hamilton,Winfield
01095|35016 35175 3574755 359505157647680|Albertville*2,Arab,Douglas,Grant,Guntersville,Horton,Langston,Union Grove
01097|365050912212223252841446068717275828790 36601020304050607080910111213151617181921222528303340414452606370717585888990919395|Mobile*39,Theodore*2,Axis,Bayou La Batre,Bucks,Chunchula,Citronelle,Coden,Creola,Dauphin Island,Eight Mile,Grand Bay,Irvington,Mount Vernon,Saint Elmo,Saraland,Satsuma,Semmes,Wilmer
01099|3642539444549575860616270718081|Monroeville*3,Uriah*2,Beatrice,Excel,Franklin,Frisco City,Megargel,Mexia,Perdue Hill,Peterman,Vredenburgh
01101|3601336435257646569 3610102030405060708091011121314151617181920212324253031323334354041427791|Montgomery*35,Cecil,Grady,Hope Hull,Mathews,Mount Meigs,Pike Road,Pine Level,Ramer
01103|35601020309192122407099 3575475|Decatur*5,Danville,Eva,Falkville,Hartselle,Laceys Spring,Somerville,Valhermoso Springs
01105|3675686|Marion,Uniontown
01107|354424761667181|Aliceville,Carrollton,Ethelsville,Gordo,Mc Shan,Reform
01109|36005103435798182|Troy*3,Banks,Brundidge,Glenwood,Goshen
01111|3626374767880|Graham,Roanoke,Wadley,Wedowee,Woodland
01113|36851565859606768697175|Phenix City*4,Cottonton,Fort Mitchell,Hatchechubbee,Holy Trinity,Hurtsboro,Pittsview,Seale
01115|350045254 3511220252831354682 3595387|Pell City*2,Ashville,Cook Springs,Cropwell,Margaret,Moody,Odenville,Ragland,Riverside,Springville,Steele,Wattsville
01117|350074043517880 351141524374344477678858687 35242|Alabaster*2,Calera,Chelsea,Columbiana,Harpersville,Helena,Montevallo,Pelham,Saginaw,Shelby,Siluria,Sterrett,Vandiver,Vincent,Westover,Wilsonville,Wilton
01119|3545960647077 369010725|Bellamy,Cuba,Emelle,Epes,Gainesville,Livingston,Panola,York
01121|35014324496 3514950516061 36268|Sylacauga*2,Talladega*2,Alpine,Bon Air,Childersburg,Lincoln,Munford,Sycamore
01123|3501011 36023 36256 368505361|Alexander City*2,Camp Hill,Dadeville,Daviston,East Tallassee,Jacksons Gap
01125|35111 35401020304050607404446495253565758636873757678808285868790|Tuscaloosa*10,Northport*3,Abernant,Brookwood,Buhl,Coaling,Coker,Cottondale,Duncanville,Echola,Elrod,Fosters,Kellerman,Mc Calla,Peterson,Ralph,Samantha,Vance
01127|3503863 3513048 35501020304495060737879808487|Jasper*4,Burnwell,Carbon Hill,Cordova,Empire,Goodsprings,Kansas,Nauvoo,Oakman,Parrish,Quinton,Sipsey,Sumiton,Townley
01129|3651318293839485356586981838485|Calvert,Chatom,Deer Park,Frankville,Fruitdale,Leroy,Malcolm,Mc Intosh,Millry,Saint Stephens,Sunflower,Tibbie,Vinegar Bend,Wagarville
01131|36435 367202122232628415153666869|Alberta,Annemanie,Arlington,Boykin,Camden,Catherine,Coy,Furman,Lower Peach Tree,Mc Williams,Oak Hill,Pine Apple,Pine Hill
01133|3554041515365727577|Addison,Arley,Delmar,Double Springs,Haleyville,Houston,Lynn,Natural Bridge
02013|995537183 9961261|Akutan,Cold Bay,False Pass,King Cove,Sand Point
02016|995464791 99638608592|Adak,Atka,Dutch Harbor,Nikolski,Saint George Island,Saint Paul Island,Unalaska
02020|995010203040506070809111314151617182021222324304067778799|Anchorage*24,Jber*2,Chugiak,Eagle River,Girdwood,Indian
02050|995455152575961757889 996070914212226303437415155566879808190|Akiachak,Akiak,Aniak,Bethel,Chefornak,Crooked Creek,Eek,Goodnews Bay,Kalskag,Kasigluk,Kipnuk,Kongiganak,Kwethluk,Kwigillingok,Lower Kalskag,Mekoryuk,Napakiak,Nightmute,Nunapitchuk,Platinum,Quinhagak,Red Devil,Sleetmute,Toksook Bay,Tuluksak,Tuntutuliak,Tununak
02060|996133370|King Salmon,Naknek,South Naknek
02068|9970429434455|Anderson,Cantwell,Clear,Denali National Park,Healy
02070|99555697680 996283678|Aleknagik,Clarks Point,Dillingham,Ekwok,Manokotak,New Stuyahok,Togiak
02090|9970102030507080910111214162575|Fairbanks*10,Eielson AFB,Ester,Fort Wainwright,North Pole,Salcha,Two Rivers
02100|9982750|Haines
02105|998202526293241|Angoon,Elfin Cove,Gustavus,Hoonah,Pelican,Tenakee Springs
02110|998010203112124|Juneau*5,Auke Bay,Douglas
02122|995566872 996030510113135396364697282|Anchor Point,Clam Gulch,Cooper Landing,Homer,Hope,Kasilof,Kenai,Moose Pass,Nikiski,Ninilchik,Seldovia,Seward,Soldotna,Sterling,Tyonek
02130|9990128|Ketchikan,Ward Cove
02150|99550 99608151924434497|Kodiak*3,Karluk,Larsen Bay,Old Harbor,Ouzinkie,Port Lions
02158|99554638185 9960420325057586266|Alakanuk,Chevak,Emmonak,Hooper Bay,Kotlik,Marshall,Mountain Village,Nunam Iqua,Pilot Station,Russian Mission,Saint Marys,Scammon Bay
02164|9954849646579 9960625404748495395|Chignik,Chignik Lagoon,Chignik Lake,Egegik,Iliamna,Levelock,Nondalton,Pedro Bay,Perryville,Pilot Point,Port Alsworth,Port Heiden
02170|996232945525467747683878894|Wasilla*4,Big Lake,Houston,Palmer,Skwentna,Sutton,Talkeetna,Trapper Creek,Willow
02180|996597184 9973942536269717278838485|Brevig Mission,Elim,Gambell,Koyuk,Nome,Saint Michael,Savoonga,Shaktoolik,Shishmaref,Stebbins,Teller,Unalakleet,Wales,White Mountain
02185|9951019 997212334475966828991|Anaktuvuk Pass,Atqasuk,Barrow,Kaktovik,Nuiqsut,Point Hope,Point Lay,Prudhoe Bay,Wainwright
02188|9972736495051526163707386|Ambler,Buckland,Deering,Kiana,Kivalina,Kobuk,Kotzebue,Noatak,Noorvik,Selawik,Shungnak
02195|99833|Petersburg
02198|9983036 9991819212223252627|Coffman Cove,Craig,Hydaburg,Hyder,Kake,Klawock,Metlakatla,Point Baker,Port Alexander,Thorne Bay
02220|99835|Sitka
02230|99840|Skagway
02240|997063132373864767980|Tok*2,Chicken,Delta Junction,Eagle,Fort Greely,Northway,Tanacross
02261|9956673748688 9968693|Chitina,Copper Center,Cordova,Gakona,Glennallen,Valdez,Whittier
02275|9990329|Meyers Chuck,Wrangell
02282|99689|Yakutat
02290|9955890 9960227657591 997202224263033404145464854565758606567687477818890|Allakaket,Anvik,Arctic Village,Beaver,Bettles Field,Central,Chalkyitsik,Circle,Fort Yukon,Galena,Grayling,Holy Cross,Hughes,Huslia,Kaltag,Koyukuk,Lake Minchumina,Manley Hot Springs,Mc Grath,Minto,Nenana,Nikolai,Nulato,Rampart,Ruby,Shageluk,Stevens Village,Takotna,Tanana,Venetie
04001|8592024252732363840 86028 865020304050607081112141535384044454756|Alpine,Chambers,Chinle,Concho,Dennehotso,Eagar,Fort Defiance,Ganado,Greer,Houck,Lukachukai,Lupton,Many Farms,Nazlini,Nutrioso,Petrified Forest Natl Pk,Red Valley,Rock Point,Round Rock,Saint Johns,Saint Michaels,Sanders,Springerville,Teec Nos Pos,Tsaile,Vernon,Window Rock
04003|856020305060708091013151617202526273032353638434450557071 86555|Douglas*4,Sierra Vista*4,Fort Huachuca*2,Willcox*2,Benson,Bisbee,Bowie,Cochise,Dragoon,Elfrida,Hereford,Huachuca City,Mc Neal,Naco,Pearce,Pirtleville,Pomerene,Saint David,San Simon,Tombstone
04005|85931 8600102030405111516171820222324353638404445465253 86320 86435|Flagstaff*6,Ash Fork,Bellemont,Cameron,Forest Lakes,Fredonia,Grand Canyon,Gray Mountain,Happy Jack,Kaibeto,Leupp,Marble Canyon,Mormon Lake,Munds Park,North Rim,Page,Parks,Supai,Tonalea,Tuba City,Williams
04007|85135 85235 8550102323941444547505354|Globe*2,Hayden*2,Payson*2,Claypool,Miami,Pine,Roosevelt,San Carlos,Tonto Basin,Young
04009|85530313536424346485152|Safford*2,Bylas,Central,Eden,Fort Thomas,Peridot,Pima,Solomon,Thatcher
04011|855333440 85922|Blue,Clifton,Duncan,Morenci
04012|853252834444648575971|Quartzsite*2,Bouse,Cibola,Ehrenberg,Parker,Poston,Salome,Wenden
04013|85001020304050607080910111213141516171819202122232425262728293031323334353637383940414243444546485051535455606162636465666768697071727374757677787980828385868796979899 851274290 852010203040506070809101112131415162425262733343640424344464849505152535455565758596061626364666768697174757780818283848586878889909596979899 85301020304050607080910111213182022232627293135373839404243455153545558616372737475767778798081828385878890929596|Phoenix*81,Mesa*19,Scottsdale*15,Glendale*13,Tempe*9,Chandler*8,Gilbert*7,Peoria*6,Queen Creek*5,Surprise*5,Sun City*3,Avondale*2,Buckeye*2,Cave Creek*2,Chandler Heights*2,Fountain Hills*2,Goodyear*2,Sun City West*2,Wickenburg*2,Aguila,Arlington,Carefree,Cashion,El Mirage,Fort Mcdowell,Gila Bend,Higley,Laveen,Litchfield Park,Luke Air Force Base,Morristown,New River,Palo Verde,Paradise Valley,Rio Verde,Tolleson,Tonopah,Tortilla Flat,Waddell,Wittmann,Youngtown
04015|85360 86021 8640102030405060911121326272930313233343637383940414243444546|Bullhead City*4,Lake Havasu City*4,Kingman*3,Fort Mohave*2,Mohave Valley*2,Chloride,Colorado City,Dolan Springs,Golden Valley,Hackberry,Hualapai,Littlefield,Meadview,Oatman,Peach Springs,Temple Bar Marina,Topock,Valentine,Wikieup,Willow Beach,Yucca
04017|85901021112232628293033343537394142 860252930313233343942434754 8651020|Show Low*2,Blue Gap,Cibecue,Clay Springs,Fort Apache,Heber,Holbrook,Hotevilla,Indian Wells,Joseph City,Kayenta,Keams Canyon,Kykotsmovi Village,Lakeside,Mcnary,Overgaard,Pinedale,Pinetop,Pinon,Polacca,Second Mesa,Shonto,Snowflake,Sun Valley,Taylor,White Mountain Lake,Whiteriver,Winslow,Woodruff
04019|8532141 8560114192229333439414552535458 85701020304050607080910111213141516171819202122232425262830313233343536373840414243444546474849505152545556577577|Tucson*55,Green Valley*2,Marana*2,Ajo,Amado,Arivaca,Catalina,Cortaro,Lukeville,Mount Lemmon,Rillito,Sahuarita,Sasabe,Sells,Topawa,Vail
04021|851171819202122232830313237383940414344454772737891929394 85217181920212223283031323738394145477273787991929394 856182331 85739|Apache Junction*10,Casa Grande*8,Maricopa*4,Florence*3,Arizona City*2,Bapchule*2,Coolidge*2,Eloy*2,Kearny*2,Picacho*2,Red Rock*2,Sacaton*2,San Tan Valley*2,Stanfield*2,Superior*2,Valley Farms*2,Winkelman*2,Gold Canyon,Mammoth,Oracle,San Manuel
04023|856112124283740464862|Nogales*3,Elgin,Patagonia,Rio Rico,Sonoita,Tubac,Tumacacori
04025|853243262 8630102030405121314152122232425262729303132333435363738394041424351|Prescott*7,Sedona*5,Prescott Valley*3,Bagdad,Black Canyon City,Camp Verde,Chino Valley,Clarkdale,Congress,Cornville,Cottonwood,Crown King,Dewey,Humboldt,Jerome,Kirkland,Lake Montezuma,Mayer,Paulden,Rimrock,Seligman,Skull Valley,Yarnell
04027|853333647495052566465666769|Yuma*5,San Luis*2,Dateland,Roll,Somerton,Tacna,Wellton
05001|72003263842485573 721406066|Almyra,Casscoe,Crocketts Bluff,De Witt,Ethel,Gillett,Humphrey,Saint Charles,Stuttgart,Tichnor
05003|71635424658616376|Crossett,Fountain Hill,Hamburg,Montrose,Parkdale,Portland,Wilmot
05005|725313744 72617232635425153545859|Mountain Home*2,Norfork*2,Big Flat,Clarkridge,Cotter,Elizabeth,Gamaliel,Gassville,Henderson,Lakeview,Midway
05007|7271112131415161819222832333436394547515657586168|Bentonville*3,Rogers*3,Bella Vista*2,Avoca,Cave Springs,Centerton,Decatur,Elm Springs,Garfield,Gateway,Gentry,Gravette,Hiwasse,Lowell,Maysville,Pea Ridge,Siloam Springs,Sulphur Springs
05009|72601021530334462|Harrison*2,Bergman,Diamond City,Everton,Lead Hill,Omaha
05011|71631475171|Banks,Hermitage,Jersey,Warren
05013|71711444566|Hampton,Harrell,Thornton
05015|72611131631323860|Eureka Springs*2,Alpena,Beaver,Berryville,Green Forest,Oak Grove
05017|716384053|Dermott,Eudora,Lake Village
05019|71721284372 719202123629899|Arkadelphia*3,Alpine,Amity,Beirne,Curtis,Gurdon,Okolona,Whelen Springs
05021|7242224303541535456616470|Corning,Datto,Greenway,Knobel,Mc Dougal,Peach Orchard,Piggott,Pollard,Rector,Saint Francis,Success
05023|7204467 721303179 725233043454681|Heber Springs*2,Concord,Drasco,Edgemont,Higden,Ida,Prim,Quitman,Tumbling Shoals,Wilburn
05025|716526065|Kingsland,New Edinburg,Rison
05027|7174052535470 71861|Magnolia*2,Emerson,Mc Neil,Taylor,Waldo
05029|72027306380 7210710275657|Center Ridge,Cleveland,Hattieville,Jerusalem,Menifee,Morrilton,Plumerville,Solgohachia,Springfield
05031|724010203040511141617192127374767|Jonesboro*5,Bay,Black Oak,Bono,Brookland,Caraway,Cash,Egypt,Lake City,Monette,State University
05033|7292132343546474852555657|Van Buren*2,Alma,Cedarville,Chester,Dyer,Mountainburg,Mulberry,Natural Dam,Rudy,Uniontown
05035|72301032527313239647684|West Memphis*2,Clarkedale,Crawfordsville,Earle,Edmondson,Gilmore,Marion,Proctor,Turrell
05037|7232447738796|Cherry Valley,Hickory Ridge,Parkin,Vanndale,Wynne
05039|71725424863|Carthage,Fordyce,Ivan,Sparkman
05041|71630395462667074 72379|Arkansas City,Dumas,Mc Gehee,Pickens,Rohwer,Snow Lake,Tillar,Watson
05043|7165556577577|Monticello*3,Wilmar,Winchester
05045|7203233343539475861 72106117381|Conway*4,Damascus,Enola,Greenbrier,Guy,Mayflower,Mount Vernon,Vilonia,Wooster
05047|7282021 72928303349|Alix,Altus,Branch,Cecil,Charleston,Ozark
05049|725152025383954767883|Cherokee Village*2,Bexar,Camp,Gepp,Glencoe,Mammoth Spring,Salem,Sturkie,Viola
05051|719010203091314334951566468|Hot Springs National Park*6,Hot Springs Village*2,Bonnerdale,Jessieville,Mountain Pine,Pearcy,Royal
05053|7205784 721282950|Grapevine,Leola,Poyen,Prattsville,Sheridan
05055|7241225363943505174|Paragould*2,Beech Grove,Delaplaine,Lafe,Light,Marmaduke,Walcott
05057|7180102253847555962|Hope*2,Blevins,Fulton,Mc Caskill,Ozan,Saratoga,Washington
05059|719294142 7210405|Bismarck,Donaldson,Friendship,Jones Mill,Malvern
05061|71831335152 71971|Columbus,Dierks,Mineral Springs,Nashville,Umpire
05063|72165 725010322242627345053626468717579|Batesville*2,Charlotte,Cord,Cushman,Desha,Floral,Locust Grove,Magness,Newark,Oil Trough,Pleasant Plains,Rosie,Salado,Sulphur Rock,Thida
05065|725121719283640566165667377848587|Brockwell,Calico Rock,Dolph,Franklin,Guion,Horseshoe Bend,Melbourne,Mount Pleasant,Oxford,Pineville,Sage,Sidney,Violet Hill,Wideman,Wiseman
05067|72005144375 7211269 724317173|Amagon,Beedeville,Diaz,Grubbs,Jacksonport,Newport,Swifton,Tuckerman,Tupelo
05069|71601020311121359 7200479 721323352687582|Pine Bluff*4,White Hall*2,Altheimer,Jefferson,Moscow,Redfield,Reydell,Sherrill,Tucker,Wabbaseka,Wright
05071|7283032394045465254|Clarksville,Coal Hill,Hagarville,Hartman,Knoxville,Lamar,Oark,Ozone
05073|71826274560|Bradley,Buckner,Lewisville,Stamps
05075|72410153334404557585965666976 72572|Alicia,Black Rock,Hoxie,Imboden,Lynn,Minturn,Portia,Powhatan,Ravenden,Saffell,Sedgwick,Smithville,Strawberry,Walnut Ridge
05077|723112041526068|Aubrey,Brickeys,Haynes,La Grange,Marianna,Moro
05079|71643446778|Gould,Grady,Star City,Yorktown
05081|718202236536566|Alleene,Ashdown,Foreman,Ogden,Wilton,Winthrop
05083|728263551556365 729274351|Blue Mountain,Booneville,Delaware,Magazine,New Blaine,Paris,Ratcliff,Scranton,Subiaco
05085|7200723243746728386 72176|Austin,Cabot,Carlisle,Coy,England,Humnoke,Keo,Lonoke,Ward
05087|7272138404252607376|Combs,Hindsville,Huntsville,Kingston,Pettigrew,Saint Paul,Wesley,Witter
05089|7261934616872778287|Bull Shoals,Flippin,Oakland,Peel,Pyatt,Summit,Valley Springs,Yellville
05091|7183437394054|Doddridge,Fouke,Garland City,Genoa,Texarkana
05093|723101315161921293038505158709195 72426283842|Blytheville*2,Armorel,Bassett,Burdette,Dell,Driver,Dyess,Etowah,Frenchmans Bayou,Gosnell,Joiner,Keiser,Leachville,Luxora,Manila,Osceola,West Ridge,Wilson
05095|720212969 7210834|Brinkley,Clarendon,Holly Grove,Monroe,Roe
05097|7193557606165666970|Oden*2,Caddo Gap,Mount Ida,Norman,Pencil Bluff,Sims,Story
05099|71722 718283544575864|Bluff City,Cale,Emmet,Laneburg,Prescott,Rosston,Willisville
05101|72624284041485566708385 72856|Compton,Deer,Hasty,Jasper,Marble Falls,Mount Judea,Parthenon,Pelsor,Ponca,Vendor,Western Grove
05103|7170120265164|Camden*2,Bearden,Chidester,Louann,Stephens
05105|72001162570 7212526|Adona,Bigelow,Casa,Houston,Perry,Perryville
05107|72312283342535566676974838990|Barton,Crumrod,Elaine,Helena,Lambrook,Lexa,Marvell,Mellwood,Oneida,Poplar Grove,Turner,Wabash,West Helena
05109|71922404350525859|Antoine,Delight,Glenwood,Kirby,Langley,Murfreesboro,Newhope
05111|72354657786 7242932727579|Fisher,Harrisburg,Lepanto,Marked Tree,Rivervale,Trumann,Tyronza,Waldenburg,Weiner
05113|71932374445537273|Board Camp,Cove,Grannis,Hatfield,Mena,Vandervoort,Wickes
05115|728010211122337434758|Russellville*4,Atkins,Dover,Hector,London,Pottsville
05117|7201740416466 72170|Biscoe,De Valls Bluff,Des Arc,Hazen,Hickory Plains,Ulm
05119|72053767899 7211314151617181920243542648083909899 722010203040506070910111214151617192122232527316095|Little Rock*24,North Little Rock*10,Jacksonville*2,College Station,Little Rock Air Force Base,Maumelle,Roland,Scott,Sherwood,Sweet Home,Woodson,Wrightsville
05121|72413444955606278|Biggers,Maynard,O Kean,Pocahontas,Ravenden Springs,Reyno,Warm Springs
05123|7232226353640464859729294|Forrest City*2,Caldwell,Colt,Goodwin,Heth,Hughes,Madison,Palestine,Wheatley,Widener
05125|71910 720021115181922658789 72103225867|Benton*4,Bryant*2,Alexander,Bauxite,Hensley,Lonsdale,Mabelvale,Paron,Traskwood
05127|72841 729265058|Boles,Harvey,Parks,Waldron
05129|7263639455069757986|Gilbert,Harriet,Leslie,Marshall,Pindall,Saint Joe,Tilly,Witts Springs
05131|729010203040506081314161718192336373840414445|Fort Smith*13,Barling,Greenwood,Hackett,Hartford,Huntington,Lavaca,Mansfield,Midland
05133|7182332414246|Ben Lomond,De Queen,Gillham,Horatio,Lockesburg
05135|72482 725132129324269|Ash Flat,Cave City,Evening Shade,Hardy,Poughkeepsie,Williford
05137|72051 72533556067 726576380|Timbo*2,Fifty Six,Fox,Marcella,Mountain View,Onia,Pleasant Grove
05139|7172430314749505859626568|El Dorado*3,Calion,Huttig,Junction City,Lawson,Mount Holly,Norphlet,Smackover,Strong
05141|72013283188 7214153 72629|Bee Branch,Choctaw,Clinton,Dennard,Fairfield Bay,Scotland,Shirley
05143|727010203041727293035374144495362646566697074 72959|Fayetteville*4,Springdale*4,Canehill,Elkins,Evansville,Farmington,Goshen,Greenland,Johnson,Lincoln,Morrow,Prairie Grove,Summers,Tontitown,West Fork,Winslow
05145|72010122045526068818285 721022136373943454978|Searcy*3,Bald Knob,Beebe,Bradford,El Paso,Garner,Griffithville,Higginson,Judsonia,Kensett,Letona,Mc Rae,Pangburn,Romance,Rose Bud,Russell,West Point
05147|72006365974 721012389|Mc Crory*2,Augusta,Cotton Plant,Gregory,Hunter,Patterson
05149|7282427282933343842535760|Belleville,Bluffton,Briggsville,Centerville,Danville,Dardanelle,Gravelly,Havana,Ola,Plainview,Rover
06001|94501023637383940414243444546505152555760666877787980868788 946010203040506070809101112131415171819202122232425495960616266 947010203040506070809101220|Oakland*27,Berkeley*11,Hayward*7,Fremont*5,San Leandro*3,Alameda*2,Castro Valley*2,Emeryville*2,Livermore*2,Pleasanton*2,Albany,Dublin,Newark,Piedmont,San Lorenzo,Sunol,Union City
06003|95646 9612056|Kirkwood,Markleeville
06005|956012940425465666975858999|Amador City,Drytown,Fiddletown,Ione,Jackson,Martell,Pine Grove,Pioneer,Plymouth,River Pines,Sutter Creek,Volcano
06007|959141617262728293038404142485458656667686973747678|Chico*6,Oroville*2,Paradise*2,Bangor,Berry Creek,Biggs,Clipper Mills,Durham,Feather Falls,Forbestown,Forest Ranch,Gridley,Magalia,Nelson,Palermo,Richvale,Stirling City
06009|952212223242526282932334546474849505152545557|San Andreas*2,Altaville,Angels Camp,Arnold,Avery,Burson,Campo Seco,Copperopolis,Douglas Flat,Glencoe,Hathaway Pines,Mokelumne Hill,Mountain Ranch,Murphys,Rail Road Flat,Vallecito,Valley Springs,Wallace,West Point,Wilseyville
06011|95912325055707987|Arbuckle,Colusa,Grimes,Maxwell,Princeton,Stonyford,Williams
06013|945050607091113141617181920212223242526272829303147484953566163646569707275828395969798 94801020304050607082050|Concord*8,Richmond*7,Walnut Creek*4,Moraga*3,Antioch*2,Danville*2,El Sobrante*2,San Ramon*2,Alamo,Bethel Island,Brentwood,Byron,Canyon,Clayton,Crockett,Diablo,Discovery Bay,El Cerrito,Hercules,Knightsen,Lafayette,Martinez,Oakley,Orinda,Pinole,Pittsburg,Pleasant Hill,Port Costa,Rodeo,San Pablo
06015|955313238434867|Crescent City*2,Fort Dick,Gasquet,Klamath,Smith River
06017|95613141923333435364451566467728284 957092021263562 9614250515254555758|South Lake Tahoe*8,Camino,Coloma,Cool,Diamond Springs,Echo Lake,El Dorado,El Dorado Hills,Garden Valley,Georgetown,Greenwood,Grizzly Flats,Kit Carson,Kyburz,Lotus,Mount Aukum,Pilot Hill,Placerville,Pollock Pines,Rescue,Shingle Springs,Somerset,Tahoma,Twin Bridges
06019|932103442 936020506070809111213161921222425262728303134404142464849505152545657606264676875 937010203040506070809101112141516171820212223242526272829303740414445475055606164657172737475767778798084869091929394 9384488|Fresno*60,Clovis*4,Auberry,Big Creek,Biola,Burrel,Cantua Creek,Caruthers,Coalinga,Del Rey,Dunlap,Firebaugh,Five Points,Fowler,Friant,Helm,Hume,Huron,Kerman,Kingsburg,Lakeshore,Laton,Mendota,Miramonte,Mono Hot Springs,Orange Cove,Parlier,Piedra,Prather,Raisin City,Reedley,Riverdale,San Joaquin,Sanger,Selma,Shaver Lake,Squaw Valley,Tollhouse,Tranquillity
06021|95913203943516388|Artois,Butte City,Elk Creek,Glenn,Hamilton City,Orland,Willows
06023|9550102031114181921242526283436374042454647495051535455565859606264656970717389|Eureka*3,Arcata*2,Alderpoint,Bayside,Blocksburg,Blue Lake,Bridgeville,Carlotta,Cutten,Ferndale,Fields Landing,Fortuna,Garberville,Honeydew,Hoopa,Hydesville,Kneeland,Korbel,Loleta,Mckinleyville,Miranda,Myers Flat,Orick,Orleans,Petrolia,Phillipsville,Redcrest,Redway,Rio Dell,Samoa,Scotia,Trinidad,Weott,Whitethorn,Willow Creek
06025|9222227313233434449505157596673758183|Calexico*2,El Centro*2,Bard,Brawley,Calipatria,Heber,Holtville,Imperial,Niland,Ocotillo,Palo Verde,Salton City,Seeley,Westmorland,Winterhaven
06027|923288489 93513141522263042454992|Bishop*2,Big Pine,Darwin,Death Valley,Independence,Keeler,Little Lake,Lone Pine,Olancha,Shoshone,Tecopa
06029|9320305061516202224252638404143495051525563687680838587 933010203040506070809111213148081828384858687888990 93501020405161819232427283154555660618196|Bakersfield*24,Boron*2,California City*2,Delano*2,Edwards*2,Mojave*2,Ridgecrest*2,Tehachapi*2,Arvin,Bodfish,Buttonwillow,Caliente,Cantil,Edison,Fellows,Frazier Park,Glennville,Inyokern,Johannesburg,Keene,Kernville,Lake Isabella,Lamont,Lebec,Lost Hills,Maricopa,Mc Farland,Mc Kittrick,Onyx,Pine Mountain Club,Randsburg,Rosamond,Shafter,Taft,Tupman,Wasco,Weldon,Wofford Heights,Woody
06031|932020412303239454666|Hanford*2,Lemoore*2,Armona,Avenal,Corcoran,Kettleman City,Stratford
06033|954222324263543515357586164678593|Clearlake,Clearlake Oaks,Clearlake Park,Cobb,Finley,Glenhaven,Hidden Valley Lake,Kelseyville,Lakeport,Lower Lake,Lucerne,Middletown,Nice,Upper Lake,Witter Springs
06035|9600968 96109131417192123272830323637|Susanville*2,Bieber,Doyle,Herlong,Janesville,Litchfield,Madeline,Milford,Nubieber,Ravendale,Standish,Termo,Wendel,Westwood
06037|9000102030405060708091011121314151617181920212223242526272829303132333435363738394041424344454647484950515253545556575859606162636465666768697071727374757677787980818283848687888990919394959699 9010102033489 9020102091011121320212223243031323339404142454748495051545560616263646566677072747577788090919293949596 903010203040506070809101112139798 9040102030405060708091011 90501020304050607080910 906010203040506070809101237383940505152596061627071 9070102030406071011121314151617233132333444454647484955 908010203040506070809101314152231323334354042444546474853889599 91001030607080910111216172021232425303140414243466677 9110102030405060708091014151617182123242526293182848588899199 91201020304050607080910142122242526 913010203040506070809101113162122242526272829303133343537404142434445465051525354555657596364656771727680818283848586878890929394959699 9140102030405060708091011121316232636708295969799 91501020304050607081021222326 9160102030405060708091011121415161718 917020611141516222324313233343540414445464748495054555665666768697071727375767880888990919293959799 91801020304419699 935103234353639434450515253638486909199|Los Angeles*97,Long Beach*29,Pasadena*27,Inglewood*15,Van Nuys*15,Glendale*14,Burbank*13,North Hollywood*11,Santa Monica*11,Whittier*11,Torrance*10,Alhambra*7,Lancaster*6,Northridge*6,Palmdale*6,Pomona*6,Beverly Hills*5,Carson*5,Compton*5,Lakewood*5,Santa Clarita*5,Woodland Hills*5,Arcadia*4,Canoga Park*4,Culver City*4,Downey*4,El Monte*4,Encino*4,La Puente*4,Norwalk*4,San Pedro*4,Sherman Oaks*4,West Covina*4,Canyon Country*3,City Of Industry*3,Covina*3,Duarte*3,Gardena*3,La Mirada*3,Malibu*3,Mission Hills*3,Monterey Park*3,Pacoima*3,Pico Rivera*3,Rosemead*3,San Gabriel*3,Valencia*3,Walnut*3,Agoura Hills*2,Altadena*2,Artesia*2,Bellflower*2,Calabasas*2,Castaic*2,Chatsworth*2,Glendora*2,Granada Hills*2,Hawthorne*2,La Canada Flintridge*2,La Crescenta*2,Lawndale*2,Manhattan Beach*2,Marina Del Rey*2,Monrovia*2,Montrose*2,Newhall*2,North Hills*2,Panorama City*2,Playa Del Rey*2,Redondo Beach*2,Reseda*2,San Fernando*2,San Marino*2,Santa Fe Springs*2,Sierra Madre*2,South Pasadena*2,Studio City*2,Sun Valley*2,Sunland*2,Sylmar*2,Tarzana*2,Tujunga*2,Valley Village*2,Venice*2,West Hills*2,Westlake Village*2,Wilmington*2,Winnetka*2,Acton,Avalon,Azusa,Baldwin Park,Bell,Bell Gardens,Cerritos,Claremont,Diamond Bar,Dodgertown,El Segundo,Hacienda Heights,Harbor City,Hawaiian Gardens,Hermosa Beach,Huntington Park,La Verne,Lake Hughes,Littlerock,Llano,Lomita,Lynwood,Maywood,Montebello,Mount Wilson,Pacific Palisades,Palos Verdes Peninsula,Paramount,Pearblossom,Playa Vista,Porter Ranch,Rancho Palos Verdes,Rowland Heights,San Dimas,Signal Hill,South El Monte,South Gate,Stevenson Ranch,Temple City,Toluca Lake,Topanga,Universal City,Valyermo,Verdugo City,West Hollywood
06039|93601041014363738394344455369|Madera*4,Ahwahnee,Bass Lake,Chowchilla,Coarsegold,North Fork,O Neals,Oakhurst,Raymond,Wishon
06041|9490103041213141520242529303337383940414245464748495056576063646566707173747677787998|Novato*5,San Rafael*5,Corte Madera*2,Fairfax*2,Larkspur*2,Mill Valley*2,San Anselmo*2,San Quentin*2,Sausalito*2,Belvedere Tiburon,Bolinas,Dillon Beach,Forest Knolls,Greenbrae,Inverness,Kentfield,Lagunitas,Marshall,Nicasio,Olema,Point Reyes Station,Ross,San Geronimo,Stinson Beach,Tomales,Woodacre
06043|93623 95306111825384589|Catheys Valley,Coulterville,El Portal,Fish Camp,Hornitos,Mariposa,Midpines,Yosemite National Park
06045|9541015171820272829323745495456596063666869708182889094 9558587|Albion,Boonville,Branscomb,Calpella,Caspar,Comptche,Covelo,Dos Rios,Elk,Fort Bragg,Gualala,Hopland,Laytonville,Leggett,Little River,Manchester,Mendocino,Navarro,Philo,Piercy,Point Arena,Potter Valley,Redwood Valley,Talmage,Ukiah,Westport,Willits,Yorkville
06047|93620356165 953010312151722243334404143444865697488|Merced*5,Atwater,Ballico,Cressey,Delhi,Dos Palos,El Nido,Gustine,Hilmar,Le Grand,Livingston,Los Banos,Planada,Santa Rita Park,Snelling,South Dos Palos,Stevinson,Winton
06049|960061554 96101040810121516|Adin,Alturas,Canby,Cedarville,Davis Creek,Eagleville,Fort Bidwell,Lake City,Likely,Lookout
06051|9351217294146 9610733|Benton,Bridgeport,Coleville,June Lake,Lee Vining,Mammoth Lakes,Topaz
06053|9342650 939010205060708121520212223242526272830323340424344505354556062 950041239|Salinas*8,Monterey*4,Carmel*2,Aromas,Big Sur,Bradley,Carmel By The Sea,Carmel Valley,Castroville,Chualar,Gonzales,Greenfield,Jolon,King City,Lockwood,Marina,Moss Landing,Pacific Grove,Pebble Beach,San Ardo,San Lucas,Seaside,Soledad,Spreckels
06055|945030815585962677374768199|Napa*3,American Canyon,Angwin,Calistoga,Deer Park,Oakville,Pope Valley,Rutherford,Saint Helena,Yountville
06057|95712 959244546495960757786 961116061|Truckee*3,Grass Valley*2,Cedar Ridge,Chicago Park,Floriston,Nevada City,North San Juan,Penn Valley,Rough And Ready,Smartsville,Washington
06059|90620212223243031323380 9072021404243 9260203040506070910121415161718192023242526272829303746474849505152535455565758596061626372737475767778798384858890919293949798 92701020304050607080910111225283580818299 9280102030405060708091112141516172122232531323334353637384041424344454650565759616263646566676869707185868799|Anaheim*17,Irvine*15,Santa Ana*12,Orange*11,Fullerton*8,Garden Grove*7,Huntington Beach*6,Newport Beach*6,Buena Park*4,Brea*3,Costa Mesa*3,La Habra*3,Mission Viejo*3,San Clemente*3,Tustin*3,Westminster*3,Yorba Linda*3,Aliso Viejo*2,Fountain Valley*2,Laguna Beach*2,Laguna Hills*2,Laguna Niguel*2,Los Alamitos*2,Placentia*2,San Juan Capistrano*2,Trabuco Canyon*2,Atwood,Capistrano Beach,Corona Del Mar,Cypress,Dana Point,East Irvine,El Toro,Foothill Ranch,La Palma,Ladera Ranch,Laguna Woods,Lake Forest,Midway City,Newport Coast,Rancho Santa Margarita,Seal Beach,Silverado,Stanton,Sunset Beach,Surfside,Villa Park
06061|956020304314850586163777881 95701031314151722242836464765 96140414345464862|Auburn*3,Roseville*3,Rocklin*2,Alta,Applegate,Carnelian Bay,Colfax,Dutch Flat,Emigrant Gap,Foresthill,Gold Run,Granite Bay,Homewood,Kings Beach,Lincoln,Loomis,Meadow Vista,Newcastle,Norden,Olympic Valley,Penryn,Sheridan,Soda Springs,Tahoe City,Tahoe Vista,Weimar
06063|95915233447567180818384 96020 961030506222935|Beckwourth,Belden,Blairsden Graeagle,Canyon Dam,Chester,Chilcoot,Clio,Crescent Mills,Greenville,Meadow Valley,Portola,Quincy,Storrie,Strawberry Valley,Taylorsville,Twain,Vinton
06065|91752 9220102031011202325263034353639404147485354555860616263647074768292 92320 9250102030405060708091314151617181921223031323639434445464849515253545556576162636467707172818283848586878990919293959699 9286077787980818283|Riverside*16,Corona*7,Moreno Valley*7,Temecula*5,Hemet*4,Menifee*4,Palm Desert*4,Palm Springs*4,Perris*4,Indio*3,La Quinta*3,Lake Elsinore*3,Murrieta*3,San Jacinto*3,Blythe*2,Cathedral City*2,Desert Hot Springs*2,Aguanga,Anza,Banning,Beaumont,Cabazon,Calimesa,Coachella,Desert Center,Homeland,Idyllwild,Indian Wells,Jurupa Valley,March Air Reserve Base,Mecca,Mira Loma,Mountain Center,Norco,North Palm Springs,Nuevo,Rancho Mirage,Thermal,Thousand Palms,Whitewater,Wildomar,Winchester
06067|942030405060708091129303234353637394044454647484950525456575859616263676869717374777879808283848586878889909193949596979899 95608091011152124262830323839415255606270717380839093 957414257585963 95811121314151617181920212223242526272829303132333435363738404142435152536064656667879499|Sacramento*102,Elk Grove*4,Citrus Heights*3,Rancho Cordova*3,Carmichael*2,Folsom*2,Antelope,Courtland,Elverta,Fair Oaks,Galt,Herald,Hood,Isleton,Mather,Mcclellan,North Highlands,Orangevale,Represa,Rio Linda,Ryde,Sloughhouse,Walnut Grove,Wilton
06069|9502324434575|Hollister*2,Paicines,San Juan Bautista,Tres Pinos
06071|91701080910293037394358596162636484858698 9224252566768777880848586 9230104050708091011121314151617182122232425262729313233343536373839404142444546475052545657585963646566686971727374757677788285869192939495979899 924010203040506070810111213141518232427 9355862|San Bernardino*18,Fontana*5,Ontario*5,Rancho Cucamonga*5,Victorville*4,Hesperia*3,Loma Linda*3,Redlands*3,Upland*3,Apple Valley*2,Barstow*2,Chino*2,Phelan*2,Rialto*2,Trona*2,Twentynine Palms*2,Yucca Valley*2,Adelanto,Amboy,Angelus Oaks,Baker,Big Bear City,Big Bear Lake,Bloomington,Blue Jay,Bryn Mawr,Cedar Glen,Cedarpines Park,Chino Hills,Cima,Colton,Crest Park,Crestline,Daggett,Earp,Essex,Fawnskin,Forest Falls,Fort Irwin,Grand Terrace,Green Valley Lake,Guasti,Helendale,Highland,Hinkley,Joshua Tree,Lake Arrowhead,Landers,Lucerne Valley,Ludlow,Lytle Creek,Mentone,Montclair,Morongo Valley,Mountain Pass,Mt Baldy,Needles,Newberry Springs,Nipton,Oro Grande,Parker Dam,Patton,Pinon Hills,Pioneertown,Red Mountain,Rimforest,Running Springs,Skyforest,Sugarloaf,Twin Peaks,Vidal,Wrightwood,Yermo,Yucaipa
06073|91901020305060809101112131415161721313233343541424344454647485051626376777879808790 9200304070809101113141819202122232425262728293033363738394046495152545556575859606164656667686970717274757879818283848586889091929396 92101020304050607080910111213141516171819202122232426272829303132333435363738394042434547495052535455585960616263646566676869707172737475767778798284868790919293949596979899|San Diego*81,Chula Vista*8,Escondido*7,Oceanside*7,Carlsbad*6,El Cajon*5,La Jolla*5,La Mesa*4,San Marcos*4,Spring Valley*4,Vista*4,Alpine*2,Bonita*2,Coronado*2,Encinitas*2,Fallbrook*2,Imperial Beach*2,Lemon Grove*2,National City*2,Potrero*2,Poway*2,Rancho Santa Fe*2,San Ysidro*2,Santee*2,Tecate*2,Bonsall,Borrego Springs,Boulevard,Camp Pendleton,Campo,Cardiff By The Sea,Del Mar,Descanso,Dulzura,Guatay,Jacumba,Jamul,Julian,Lakeside,Lincoln Acres,Mount Laguna,Pala,Palomar Mountain,Pauma Valley,Pine Valley,Ramona,Ranchita,San Luis Rey,Santa Ysabel,Solana Beach,Valley Center,Warner Springs
06075|9410102030405060708091011121415161718192021222324252627293031323334353637383940414243444546475051525354555658596061626364717275778899|San Francisco*66
06077|95201020304050607080910111213151920273031343637404142535867699697 95304203036376676777891 95686|Stockton*19,Tracy*5,Lodi*3,Manteca*2,Acampo,Clements,Escalon,Farmington,French Camp,Holt,Lathrop,Linden,Lockeford,Ripon,Thornton,Victor,Woodbridge
06079|9340102030506070809101220212223242830323335424344454647484951525361657583|San Luis Obispo*8,Arroyo Grande*2,Atascadero*2,Grover Beach*2,Los Osos*2,Morro Bay*2,Oceano*2,Paso Robles*2,Pismo Beach*2,Avila Beach,Cambria,Cayucos,Creston,Harmony,Nipomo,San Miguel,San Simeon,Santa Margarita,Shandon,Templeton
06081|9400205101113141516171819202125262728303738446061626364656670748083 94128 94303 9440102030497|Daly City*5,Redwood City*5,San Mateo*5,Burlingame*2,Menlo Park*2,South San Francisco*2,Atherton,Belmont,Brisbane,El Granada,Half Moon Bay,La Honda,Loma Mar,Millbrae,Montara,Moss Beach,Pacifica,Pescadero,Portola Valley,San Bruno,San Carlos,San Gregorio
06083|930131467 931010203050607080910111617182021304050609099 93254 93427293436373840415455565758606364|Santa Barbara*17,Santa Maria*5,Goleta*4,Lompoc*3,Carpinteria*2,Solvang*2,Buellton,Casmalia,Guadalupe,Los Alamos,Los Olivos,New Cuyama,Santa Ynez,Summerland
06085|9402223243539404142438586878889 943010204050609 950020809111314152021252630313235363738424446505152535455567071 95101030608091011121315161718192021222324252627282930313233343536383940414850515253545556575859606164707273909192939496|San Jose*58,Santa Clara*7,Mountain View*6,Palo Alto*6,Sunnyvale*5,Los Gatos*4,Campbell*3,Los Altos*3,Cupertino*2,Gilroy*2,Milpitas*2,Morgan Hill*2,Saratoga*2,Alviso,Coyote,Holy City,Mount Hamilton,New Almaden,Redwood Estates,San Martin,Stanford
06087|95001030506071017181933416061626364656667737677|Santa Cruz*6,Aptos*2,Scotts Valley*2,Watsonville*2,Ben Lomond,Boulder Creek,Brookdale,Capitola,Davenport,Felton,Freedom,Mount Hermon,Soquel
06089|960010203070811131617192833404751566265697071737984878889959699|Redding*5,Shasta Lake*3,Anderson,Bella Vista,Big Bend,Burney,Cassel,Castella,Fall River Mills,French Gulch,Hat Creek,Igo,Lakehead,Mcarthur,Millville,Montgomery Creek,Oak Run,Obrien,Old Station,Palo Cedro,Round Mountain,Shasta,Shingletown,Whiskeytown,Whitmore
06091|959103644 96118242526|Alleghany,Calpine,Downieville,Goodyears Bar,Loyalton,Sierra City,Sierraville
06093|95568 960142325273132343738394449505758646785869497 96134|Callahan,Dorris,Dunsmuir,Etna,Forks Of Salmon,Fort Jones,Gazelle,Greenview,Grenada,Happy Camp,Hornbrook,Klamath River,Macdoel,Mccloud,Montague,Mount Shasta,Scott Bar,Seiad Valley,Somes Bar,Tulelake,Weed,Yreka
06095|9451012333435718589909192 9562025878896|Vallejo*4,Vacaville*3,Fairfield*2,Benicia,Birds Landing,Dixon,Elmira,Rio Vista,Suisun City,Travis AFB
06097|9492223262728315152535455727599 954010203040506070912161921253031333639414244464850526265717273768086879297|Santa Rosa*8,Petaluma*6,Rohnert Park*3,Sebastopol*2,Annapolis,Bodega,Bodega Bay,Boyes Hot Springs,Camp Meeker,Cazadero,Cloverdale,Cotati,Duncans Mills,El Verano,Eldridge,Forestville,Fulton,Geyserville,Glen Ellen,Graton,Guerneville,Healdsburg,Jenner,Kenwood,Monte Rio,Occidental,Penngrove,Rio Nido,Sonoma,Stewarts Point,The Sea Ranch,Valley Ford,Villa Grande,Vineburg,Windsor
06099|95307131619232628505152535455565758606163676880818285868797|Modesto*10,Turlock*3,Ceres,Crows Landing,Denair,Empire,Hickman,Hughson,Keyes,Newman,Oakdale,Patterson,Riverbank,Salida,Vernalis,Waterford,Westley
06101|95659687476 959535782919293|Yuba City*3,Live Oak,Meridian,Nicolaus,Pleasant Grove,Rio Oso,Robbins,Sutter
06103|9602122293555596163747578809092|Corning,Cottonwood,Flournoy,Gerber,Los Molinos,Manton,Mill Creek,Mineral,Paskenta,Paynes Creek,Proberta,Red Bluff,Tehama,Vina
06105|95527526395 960102441464852769193|Big Bar,Burnt Ranch,Douglas City,Hayfork,Hyampom,Junction City,Lewiston,Mad River,Platina,Salyer,Trinity Center,Weaverville,Zenia
06107|932010708181921232735374447565758606162656770717274757778798286909192 9360315183347667073|Visalia*6,Porterville*2,Tulare*2,Alpaugh,Badger,California Hot Springs,Camp Nelson,Cutler,Dinuba,Ducor,Earlimart,Exeter,Farmersville,Goshen,Ivanhoe,Kaweah,Kings Canyon National Pk,Lemon Cove,Lindsay,Orosi,Pixley,Posey,Richgrove,Sequoia National Park,Springville,Strathmore,Sultana,Terra Bella,Three Rivers,Tipton,Traver,Waukena,Woodlake,Yettem
06109|9530509101421272935464764707273757983|Pinecrest*2,Big Oak Flat,Chinese Camp,Columbia,Groveland,Jamestown,La Grange,Long Barn,Mi Wuk Village,Moccasin,Sonora,Soulsbyville,Standard,Strawberry,Tuolumne,Twain Harte
06111|91319205860616277 93001020304050607091011121516202122232430313233343536404142434460616263646566939499|Ventura*8,Oxnard*7,Simi Valley*6,Thousand Oaks*4,Camarillo*3,Fillmore*2,Moorpark*2,Newbury Park*2,Ojai*2,Port Hueneme*2,Santa Paula*2,Brandeis,Oak Park,Oak View,Piru,Point Mugu Nawc,Port Hueneme Cbc Base,Somis
06113|9560506071216171827374553799194959798 957769899 95937|West Sacramento*4,Davis*3,Woodland*2,Brooks,Capay,Clarksburg,Dunnigan,Esparto,Guinda,Knights Landing,Madison,Rumsey,Winters,Yolo,Zamora
06115|95692 95901031819222535616272|Beale AFB,Browns Valley,Brownsville,Camptonville,Challenge,Dobbins,Marysville,Olivehurst,Oregon House,Rackerby,Wheatland
08001|80019222430313745 8010236 802212933344160 80601021440|Westminster*4,Brighton*3,Commerce City*2,Bennett,Dupont,Eastlake,Henderson,Strasburg,Thornton
08003|81101023646|Alamosa*2,Hooper,Mosca
08005|800101112131415161718404142444647 80103051011121320212237505155606162636566 80247|Aurora*17,Littleton*16,Englewood*7,Byers,Deer Trail,Watkins
08007|8112127284757|Pagosa Springs*2,Arboles,Chimney Rock,Chromo
08009|81029647375848790|Campo,Pritchett,Springfield,Stonington,Two Buttes,Vilas,Walsh
08011|81038445457|Fort Lyon,Hasty,Las Animas,Mc Clave
08013|80025262728 80301020304050607080910142122232829 80455667181 8050102030410334044|Boulder*16,Longmont*4,Louisville*2,Allenspark,Eldorado Springs,Hygiene,Jamestown,Lafayette,Lyons,Nederland,Niwot,Pinecliffe,Ward
08014|800202338|Broomfield*4
08015|812011127283642|Buena Vista,Granite,Monarch,Nathrop,Poncha Springs,Salida
08017|80802102562|Arapahoe,Cheyenne Wells,Kit Carson,Wild Horse
08019|8043638445276|Dumont,Empire,Georgetown,Idaho Springs,Silver Plume
08021|81120242940414851|Antonito,Capulin,Conejos,La Jara,Manassa,Romeo,Sanford
08023|81123263334385253|San Luis*2,Blanca,Chama,Fort Garland,Jaroso,San Pablo
08025|8103334626376|Ordway*2,Crowley,Olney Springs,Sugar City
08027|8125253|Westcliffe,Wetmore
08029|814101314151618192028|Austin,Cedaredge,Cory,Crawford,Delta,Eckert,Hotchkiss,Lazear,Paonia
08031|8020102030405060708091011121617181920222324253031363738394344464849505152565759616263646566717374798081909193949599|Denver*69
08033|813202432|Cahone,Dove Creek,Rico
08035|8010408091618242526293031343538|Castle Rock*3,Parker*2,Franktown,Larkspur,Lone Tree,Louviers,Sedalia
08037|8042326 81620213132374549555758|Vail*2,Avon,Basalt,Bond,Burns,Eagle,Edwards,Gypsum,Minturn,Red Cliff,Wolcott
08039|801010717 8083035|Agate,Elizabeth,Kiowa,Matheson,Simla
08041|801063233 8080809171929313233404164 8090102030405060708091011121314151617181920212223242526272829303132333435363738394041424344454647495051606270779597|Colorado Springs*56,Usaf Academy*2,Calhan,Cascade,Elbert,Fountain,Green Mountain Falls,Manitou Springs,Monument,Palmer Lake,Peyton,Ramah,Rush,Yoder
08043|8121215212223263233404490|Canon City*2,Florence*2,Coal Creek,Coaldale,Cotopaxi,Hillside,Howard,Penrose,Rockvale
08045|8160102233536475052|Glenwood Springs*2,Battlement Mesa,Carbondale,New Castle,Parachute,Rifle,Silt
08047|804222774|Black Hawk,Central City,Rollinsville
08049|8044246475159687882|Fraser,Granby,Grand Lake,Hot Sulphur Springs,Kremmling,Parshall,Tabernash,Winter Park
08051|8121020242530313739414347 81434|Gunnison*3,Crested Butte*2,Almont,Cimarron,Ohio City,Parlin,Pitkin,Powderhorn,Somerset
08053|81235|Lake City
08055|810405589|Gardner,La Veta,Walsenburg
08057|80430347380|Coalmont,Cowdrey,Rand,Walden
08059|800010203040506072133343536 801232728 80214152627283235 80401020319253337395354576570|Arvada*7,Golden*4,Evergreen*2,Wheat Ridge*2,Buffalo Creek,Conifer,Idledale,Indian Hills,Kittredge,Morrison,Pine
08061|81021364571|Arlington,Eads,Haswell,Sheridan Lake
08063|808050715343661|Bethune,Burlington,Flagler,Seibert,Stratton,Vona
08065|8042961 81251|Climax,Leadville,Twin Lakes
08067|8112237 8130102032629|Durango*3,Bayfield,Hesperus,Ignacio,Marvel
08069|805111213151721222324252627283235363738394145474953|Fort Collins*9,Loveland*3,Estes Park*2,Bellvue,Berthoud,Drake,Glen Haven,Laporte,Livermore,Masonville,Red Feather Lakes,Timnath,Wellington
08071|810202427464959818291|Aguilar,Boncarbo,Branson,Hoehne,Kim,Model,Trinchera,Trinidad,Weston
08073|808041821232628|Limon*2,Arriba,Genoa,Hugo,Karval
08075|8072226283641454751|Atwood,Crook,Fleming,Iliff,Merino,Padroni,Peetz,Sterling
08077|815010203040506072021222324252627 81624304346|Grand Junction*7,Clifton,Collbran,De Beque,Fruita,Gateway,Glade Park,Loma,Mack,Mesa,Molina,Palisade,Whitewater
08079|81130|Creede
08081|816102526333840|Craig*2,Dinosaur*2,Hamilton,Maybell
08083|8132123272830313435|Cortez,Dolores,Lewis,Mancos,Mesa Verde National Park,Pleasant View,Towaoc,Yellow Jacket
08085|814010203112224252931|Montrose*3,Bedrock,Naturita,Nucla,Olathe,Paradox,Redvale
08087|806495354 8070105233350|Brush,Fort Morgan,Hillrose,Log Lane Village,Orchard,Snyder,Weldona,Wiggins
08089|810303950586777|Cheraw,Fowler,La Junta,Manzanola,Rocky Ford,Swink
08091|8142732|Ouray,Ridgway
08093|8042021324048495675 8082027|Alma,Bailey,Como,Fairplay,Grant,Guffey,Hartsel,Jefferson,Lake George,Shawnee
08095|80721313446|Amherst,Haxtun,Holyoke,Paoli
08097|816111215425456|Aspen*2,Meredith,Snowmass,Snowmass Village,Woody Creek
08099|8104143475292|Granada,Hartman,Holly,Lamar,Wiley
08101|8100102030405060708091011121922232569|Pueblo*12,Avondale,Beulah,Boone,Colorado City,Rye
08103|8164148|Meeker,Rangely
08105|81132354454|Del Norte,Homelake,Monte Vista,South Fork
08107|804286367697779838788 8163953|Steamboat Springs*3,Clark,Hayden,Mc Coy,Oak Creek,Phippsburg,Slater,Toponas,Yampa
08109|8112531434955 81248|Center,Crestone,Moffat,Saguache,Sargents,Villa Grove
08111|81433|Silverton
08113|81325 81423263035|Egnar,Norwood,Ophir,Placerville,Telluride
08115|807374449|Julesburg,Ovid,Sedgwick
08117|8042435439798|Silverthorne*2,Breckenridge,Dillon,Frisco
08119|808131416606366|Woodland Park*2,Cripple Creek,Divide,Florissant,Victor
08121|80720404357 8080112|Akron,Anton,Cope,Lindon,Otis,Woodrow
08123|80514162030344243465051 80603101112152021222324313233343839424344454648505152 80729324254|Greeley*6,Windsor*2,Ault,Briggsdale,Carr,Dacono,Eaton,Erie,Evans,Firestone,Fort Lupton,Frederick,Galeton,Gilcrest,Gill,Grover,Hereford,Hudson,Johnstown,Keenesburg,Kersey,La Salle,Lucerne,Mead,Milliken,New Raymer,Nunn,Pierce,Platteville,Roggen,Severance,Stoneham
08125|8072735555859 8082224|Eckley,Idalia,Joes,Kirk,Vernon,Wray,Yuma
09001|0640440687082849197 066010204050607081011121415507399 06784 0680104071011121314161720242528293031323638404250515253545556575859607075767778798081838889909697 06901020304050607101112131420212225262728|Stamford*19,Bridgeport*11,Norwalk*11,Danbury*6,Greenwich*4,Westport*4,Fairfield*3,Stratford*3,New Canaan*2,Ridgefield*2,Bethel,Botsford,Brookfield,Cos Cob,Darien,Easton,Georgetown,Greens Farms,Hawleyville,Monroe,New Fairfield,Newtown,Old Greenwich,Redding,Redding Center,Redding Ridge,Riverside,Sandy Hook,Shelton,Sherman,Southport,Stevenson,Trumbull,Weston,Wilton
09003|0600102061011131619202223252627283032333435374041424550515253596062646567707374788081828385878889909192939596 061010203040506070809101112141517181920232627282931323334373840414243444546475051525354555660616776808399 0644447677989|Hartford*36,West Hartford*7,East Hartford*4,Manchester*4,New Britain*4,Farmington*3,Bristol*2,Enfield*2,Newington*2,Suffield*2,Unionville*2,Wethersfield*2,Windsor*2,Avon,Berlin,Bloomfield,Broad Brook,Burlington,Canton,Canton Center,Collinsville,East Berlin,East Glastonbury,East Granby,East Hartland,East Windsor,East Windsor Hill,Glastonbury,Granby,Marion,Marlborough,Milldale,North Canton,North Granby,Plainville,Plantsville,Poquonock,Riverton,Rocky Hill,Simsbury,South Glastonbury,South Windsor,Southington,Tariffville,Weatogue,West Granby,West Hartland,West Simsbury,West Suffield,Windsor Locks
09005|0601821243139575861636869799498 0675051525354555657585963767778798182838586879091929394959698|Torrington*2,Bantam,Barkhamsted,Bethlehem,Bridgewater,Canaan,Colebrook,Cornwall,Cornwall Bridge,East Canaan,Falls Village,Gaylordsville,Goshen,Harwinton,Kent,Lakeside,Lakeville,Litchfield,Morris,New Hartford,New Milford,New Preston Marble Dale,Norfolk,Northfield,Oakville,Pequabuck,Pine Meadow,Plymouth,Roxbury,Salisbury,Sharon,South Kent,Taconic,Terryville,Thomaston,Washington,Washington Depot,Watertown,West Cornwall,Winchester Center,Winsted,Woodbury
09007|0640912131416171922232426384142555657596975808198|Middletown*2,Centerbrook,Chester,Clinton,Cobalt,Cromwell,Deep River,Durham,East Haddam,East Hampton,Essex,Haddam,Higganum,Ivoryton,Killingworth,Middle Haddam,Middlefield,Moodus,Old Saybrook,Portland,Rockfall,Westbrook
09009|0640103050810111837435051546061717273777883878892939495 065010203040506070809101112131415161718192021242530313233343536373840 0670102030405060810121620212223242526496270|New Haven*26,Waterbury*16,Wallingford*4,Cheshire*3,Hamden*3,Meriden*3,Milford*2,Ansonia,Beacon Falls,Bethany,Branford,Derby,East Haven,Guilford,Madison,Middlebury,Naugatuck,North Branford,North Haven,Northford,Orange,Oxford,Prospect,Seymour,South Britain,Southbury,West Haven,Wolcott,Woodbridge
09011|0624954 063203033343536383940495051535557596065707172757678798082838485868889 06415203974|Groton*2,Waterford*2,Baltic,Bozrah,Colchester,East Lyme,Gales Ferry,Gilman,Hadlyme,Hanover,Jewett City,Lebanon,Ledyard,Mashantucket,Montville,Mystic,New London,Niantic,North Franklin,North Stonington,North Westchester,Norwich,Oakdale,Old Lyme,Old Mystic,Pawcatuck,Preston,Quaker Hill,Salem,South Lyme,Stonington,Taftville,Uncasville,Versailles,Voluntown,West Mystic,Yantic
09013|060294366717275767784 0623132373848505165686979|Storrs Mansfield*2,Amston,Andover,Bolton,Columbia,Coventry,Ellington,Hebron,Mansfield Center,Mansfield Depot,Somers,Somersville,South Willington,Stafford,Stafford Springs,Staffordville,Tolland,Vernon Rockville,Willington
09015|06226303334353941424344454647555658596062636466677778808182 06331325473747787|Abington,Ashford,Ballouville,Brooklyn,Canterbury,Central Village,Chaplin,Danielson,Dayville,East Killingly,East Woodstock,Eastford,Fabyan,Grosvenor Dale,Hampton,Moosup,North Grosvenordale,North Windham,Oneco,Plainfield,Pomfret,Pomfret Center,Putnam,Quinebaug,Rogers,Scotland,South Windham,South Woodstock,Sterling,Thompson,Wauregan,Willimantic,Windham,Woodstock,Woodstock Valley
10001|199010203040506343638434652535455616264777980|Dover*5,Camden Wyoming,Cheswold,Clayton,Dover AFB,Felton,Frederica,Harrington,Hartly,Houston,Kenton,Little Creek,Magnolia,Marydel,Smyrna,Viola,Woodside
10003|197010203060708091011121314151617182021252630313233343536 198010203040506070809105080848586878990919293949596979899|Wilmington*27,Newark*10,New Castle*3,Bear,Claymont,Delaware City,Hockessin,Kirkwood,Middletown,Montchanin,Odessa,Port Penn,Rockland,Saint Georges,Townsend,Winterthur,Yorklyn
10005|1993031333940414445475051565860636667686970717375|Bethany Beach,Bethel,Bridgeville,Dagsboro,Delmar,Ellendale,Fenwick Island,Frankford,Georgetown,Greenwood,Harbeson,Laurel,Lewes,Lincoln,Milford,Millsboro,Millville,Milton,Nassau,Ocean View,Rehoboth Beach,Seaford,Selbyville
11001|2000102030405060708091011121315161718192022232426272930323335363738394041424344454647495051525355565758596061626364656667686970717374757677788081828890919798 20201020304060708101112131415161718192021222324262728293032333537383940414244455051525460616265666870778999 2030103060710141718193040505570727374757680888990919293949598 2040102030405060708091011121314151617181920212223242526272829313334353637394041424447515356606368697072 205000102030405060708091011152021222324252627282930313233343536373839404142434446474849515253545557585960656670717273757677787980818586909193949799 5690102040815203335444550646566676869707172738081828384859899 88888|Washington*274,Parcel Return Service*29,Washington Navy Yard*5,Naval Anacost Annex,North Pole
12001|326010203040506070809101112131415161827313541435354555862676994|Gainesville*18,Alachua*2,High Springs*2,Archer,Earleton,Island Grove,La Crosse,Lochloosa,Micanopy,Newberry,Waldo
12003|32040637287|Glen Saint Mary,Macclenny,Olustee,Sanderson
12005|3240102030405060708091011121317384466|Panama City*11,Panama City Beach*2,Fountain,Lynn Haven,Mexico Beach,Youngstown
12007|32042445891 32622|Brooker,Graham,Hampton,Lawtey,Starke
12009|32754758081828396 3281599 3290102030405060708091011121920222324252627313234353637404149505152535455565976|Melbourne*10,Palm Bay*7,Cocoa*5,Titusville*5,Merritt Island*3,Cocoa Beach*2,Rockledge*2,Cape Canaveral,Grant,Indialantic,Malabar,Melbourne Beach,Mims,Patrick AFB,Satellite Beach,Scottsmoor,Sharpes
12011|33004080919202122232425262728296061626364656667686971727374757677818283849397 333010203040506070809101112131415161718192021222324252627282930313234353637383940454648495155598894 334414243|Fort Lauderdale*47,Pompano Beach*14,Hollywood*13,Coral Springs*3,Deerfield Beach*3,Hallandale*2,Pembroke Pines*2,Coconut Creek,Dania,Margate,Plantation
12013|32421243049|Wewahitchka*2,Altha,Blountstown,Clarksville
12015|33927384647484950515253545580818283 34224|Port Charlotte*6,Punta Gorda*6,El Jobean,Murdock,Placida,Rotonda West
12017|3442328293334364245464748505152536061646587|Inverness*4,Crystal River*3,Homosassa*3,Beverly Hills*2,Lecanto*2,Floral City,Hernando,Holder,Homosassa Springs
12019|32003063043506567687379 32160 32656|Orange Park*3,Fleming Island*2,Middleburg*2,Doctors Inlet,Green Cove Springs,Keystone Heights,Lake Geneva,Penney Farms
12021|3410102030405060708091012131416171920373839404142434546|Naples*17,Immokalee*2,Marco Island*2,Chokoloskee,Copeland,Everglades City,Goodland,Ochopee
12023|320242538555661|Lake City*4,Fort White,Lulu
12027|3426566676869|Arcadia*3,Fort Ogden,Nocatee
12029|32628488092|Cross City,Horseshoe Beach,Old Town,Suwannee
12031|32099 32201020304050607080910111214151617181920212223242526272829303132333435363738394041444546475054555657586066677790|Jacksonville*52,Jacksonville Beach*2,Atlantic Beach,Neptune Beach
12033|325010203040506070809111213141620212223242633343559606877909192|Pensacola*25,Cantonment,Century,Gonzalez,Mc David,Molino
12035|32110353637424364|Palm Coast*5,Bunnell,Flagler Beach
12037|3232022232829|Apalachicola*2,Carrabelle,Eastpoint,Lanark Village
12039|3232430323343515253|Quincy*3,Chattahoochee,Greensboro,Gretna,Havana,Midway
12041|3261993|Bell,Trenton
12043|33471 33944|Moore Haven,Palmdale
12045|324565765|Port Saint Joe*2
12047|320525396|Jasper,Jennings,White Springs
12049|33834657390|Bowling Green,Ona,Wauchula,Zolfo Springs
12051|33440 339303575|Labelle*2,Clewiston,Felda
12053|3460102030405060708091113143661|Brooksville*7,Spring Hill*6,Istachatta,Nobleton
12055|33825265257627071727576 33960|Sebring*5,Avon Park*2,Lake Placid*2,Lorida,Venus
12057|3350308091011273034474849505658596364656667686970717273757879838486879294959698 336010203040506070809101112131415161718192021222324252629303133343537464750515560616263647273747577798081828485868788899094|Tampa*60,Plant City*5,Brandon*4,Lutz*4,Riverview*4,Valrico*3,Ruskin*2,Seffner*2,Sun City Center*2,Apollo Beach,Balm,Dover,Durant,Gibsonton,Lithia,Mango,Odessa,Sun City,Sydney,Thonotosassa,Wimauma
12059|324255264|Bonifay,Noma,Westville
12061|32948575860616263646566676869707178|Vero Beach*10,Sebastian*3,Fellsmere,Roseland,Wabasso,Winter Beach
12063|32420232631324042434546474860|Marianna*3,Alford,Bascom,Campbellton,Cottondale,Cypress,Graceville,Grand Ridge,Greenwood,Malone,Sneads
12065|3233637444561|Monticello*2,Lamont,Lloyd,Wacissa
12067|3201366|Day,Mayo
12069|321025859 3270226273536565767767884 34705111213141529313637484953555662888997|Clermont*5,Leesburg*4,Eustis*3,Lady Lake*2,Mount Dora*2,Altoona,Astatula,Astor,Ferndale,Fruitland Park,Grand Island,Groveland,Howey In The Hills,Mascotte,Minneola,Montverde,Okahumpka,Paisley,Sorrento,Tavares,Umatilla,Yalaha
12071|339000102030405060708091011121314151617181920212224282931323645565765666770717273747690919394 34133343536|Fort Myers*16,Cape Coral*8,Lehigh Acres*7,Bonita Springs*4,North Fort Myers*3,Estero*2,Fort Myers Beach*2,Alva,Boca Grande,Bokeelia,Captiva,Pineland,Saint James City,Sanibel
12073|323010203040506070809101112131415161718629599|Tallahassee*20,Woodville
12075|3262125263944688396 3444998|Chiefland*2,Bronson,Cedar Key,Gulf Hammock,Inglis,Morriston,Otter Creek,Williston,Yankeetown
12077|32321343560|Bristol,Hosford,Sumatra,Telogia
12079|32059 32331404150|Madison*2,Greenville,Lee,Pinetta
12081|34201020304050607080910111215161718192021224350516470808182|Bradenton*15,Palmetto*2,Anna Maria,Bradenton Beach,Cortez,Ellenton,Holmes Beach,Myakka City,Oneco,Parrish,Tallevast,Terra Ceia
12083|321111333347982839295 32617333463648186 3442021303132707172737475767778798081828388899192|Ocala*14,Dunnellon*5,Belleview*2,Ocklawaha*2,Silver Springs*2,Summerfield*2,Anthony,Candler,Citra,Eastlake Weir,Evinston,Fairfield,Fort Mc Coy,Lowell,Mc Intosh,Orange Lake,Orange Springs,Reddick,Sparr,Weirsdale
12085|3345575 34956575890919294959697|Stuart*4,Hobe Sound*2,Jensen Beach*2,Palm City*2,Indiantown,Port Salerno
12086|33002101112131415161718303132333435395455569092 331010207091011121416192122242526272829303132333435363738394041424344454647484950515253545556575859606162636465666768697072737475767778798081828384858687888990939495969799 332223133343839424345475556576165666980839699|Miami*95,Hialeah*10,Homestead*9,Miami Beach*7,Opa Locka*2,Coral Gables,Key Biscayne,Miami Gardens,North Miami Beach
12087|330013637404142434550515270|Key West*3,Big Pine Key,Islamorada,Key Colony Beach,Key Largo,Long Key,Marathon,Marathon Shores,Summerland Key,Tavernier
12089|32009113435414697|Fernandina Beach*2,Yulee*2,Bryceville,Callahan,Hilliard
12091|325313637394041424447484964676978798088|Fort Walton Beach*3,Crestview*2,Destin*2,Niceville*2,Baker,Eglin AFB,Holt,Hurlburt Field,Laurel Hill,Mary Esther,Milligan,Shalimar,Valparaiso
12093|349727374|Okeechobee*3
12095|327030409101233516877899092939498 328010203040506070809101112141617181920212224252627282930313233343536373953545556575859606162676869727778858687909193969798 3473440606177788687|Orlando*62,Winter Park*4,Apopka*3,Winter Garden*3,Maitland*2,Christmas,Clarcona,Goldenrod,Gotha,Killarney,Oakland,Ocoee,Plymouth,Tangerine,Windermere,Zellwood
12097|33848 3473941424344454647586970717273|Kissimmee*9,Saint Cloud*5,Intercession City,Kenansville
12099|3340102030405060708091011121314151617181920212224252627282930313233343536373839444546474849545859606162636465666768697072737476777880818283848687889396979899|West Palm Beach*17,Boca Raton*16,Boynton Beach*9,Delray Beach*8,Lake Worth*7,Jupiter*5,Canal Point*2,Palm Beach Gardens*2,Belle Glade,Greenacres,Lake Harbor,Lake Worth Beach,Loxahatchee,North Palm Beach,Pahokee,Palm Beach,Royal Palm Beach,South Bay,Wellington
12101|335232425263739404142434445747693 34610373839525354555667686973747980909192|New Port Richey*5,Zephyrhills*4,Dade City*3,Holiday*3,Hudson*3,Land O Lakes*3,Wesley Chapel*3,Port Richey*2,Aripeka,Crystal Springs,Elfers,Lacoochee,Saint Leo,San Antonio,Trilby
12103|33701020304050607080910111213141516293031323334363738404142434447555657585960616263646566676970717273747576777879808182848586 346607781828384858889959798|Saint Petersburg*31,Clearwater*13,Largo*6,Palm Harbor*4,Seminole*4,Pinellas Park*3,Dunedin*2,Tarpon Springs*2,Bay Pines,Belleair Beach,Clearwater Beach,Crystal Beach,Indian Rocks Beach,Oldsmar,Ozona,Safety Harbor
12105|338010203040506070910111213152023273031353637383940414344454647495051535455565859606367687780818283848588969798 34759|Lakeland*13,Winter Haven*7,Davenport*4,Lake Wales*3,Bartow*2,Haines City*2,Alturas,Auburndale,Babson Park,Bradley,Dundee,Eagle Lake,Eaton Park,Fort Meade,Frostproof,Highland City,Homeland,Indian Lake Estates,Kathleen,Lake Alfred,Lake Hamilton,Lakeshore,Loughman,Mulberry,Nalcrest,Nichols,Polk City,River Ranch,Waverly
12107|32007 32112313839404748495777788185878993 3264066|Interlachen*2,Palatka*2,Bostwick,Crescent City,East Palatka,Florahome,Georgetown,Grandin,Hawthorne,Hollister,Lake Como,Melrose,Pomona Park,Putnam Hall,San Mateo,Satsuma,Welaka
12109|32004338081828485869295 32145 32259|Saint Augustine*6,Ponte Vedra Beach*2,Elkton,Hastings,Ponte Vedra,Saint Johns
12111|34945464748495051525354798182838485868788|Fort Pierce*11,Port Saint Lucie*8
12113|32530616263656670717283|Milton*4,Gulf Breeze*3,Bagdad,Jay,Navarre
12115|3422328293031323334353637383940414249607274757677788485868788899091929395|Sarasota*19,North Port*6,Venice*4,Englewood*3,Nokomis*2,Laurel,Longboat Key,Osprey
12117|32701070814151618193032454647505262656671727379919599|Altamonte Springs*4,Longwood*4,Casselberry*3,Oviedo*3,Sanford*3,Lake Mary*2,Mid Florida*2,Winter Springs*2,Geneva,Lake Monroe
12119|3216263 335131421388597 34484 34785|The Villages*2,Bushnell,Center Hill,Coleman,Lake Panasoffkee,Oxford,Sumterville,Webster,Wildwood
12121|320086062647194|Live Oak*2,Branford,Mc Alpin,O Brien,Wellborn
12123|3234748565759|Perry*2,Salem,Shady Grove,Steinhatchee
12125|320265483 32697|Raiford*2,Lake Butler,Worthington Springs
12127|321051415161718192021222324252627282930324168697073747576809098 3270613202122232425283839445359636474|Daytona Beach*13,Deland*4,Deltona*4,Ormond Beach*4,Port Orange*4,New Smyrna Beach*3,Debary*2,Edgewater*2,Orange City*2,Barberville,Cassadaga,De Leon Springs,Glenwood,Lake Helen,Oak Hill,Osteen,Pierson,Seville
12129|3232627465558|Crawfordville*2,Panacea,Saint Marks,Sopchoppy
12131|324223334353954555961 3253850|Defuniak Springs*2,Argyle,Freeport,Inlet Beach,Miramar Beach,Mossy Head,Paxton,Point Washington,Ponce De Leon,Santa Rosa Beach
12133|3242728376263|Caryville,Chipley,Ebro,Vernon,Wausau
13001|31513151863|Baxley*2,Bristol,Surrency
13003|316244250|Axson,Pearson,Willacoochee
13005|31510|Alma
13007|39870|Newton
13009|31034596162|Milledgeville*3,Hardwick
13011|305113047|Baldwin,Homer
13013|30011 306206680|Auburn,Bethlehem,Statham,Winder
13015|301032021233745717884|Cartersville*2,Adairsville,Cassville,Emerson,Kingston,Rydal,Taylorsville,White
13017|31750|Fitzgerald
13019|316223945 31749|Alapaha,Enigma,Nashville,Ray City
13021|31052 312010203040506070809101112131617202194959697|Macon*21,Lizella
13023|31014|Cochran
13025|31542435366|Hoboken,Hortense,Nahunta,Waynesville
13027|31625293843|Barney,Dixie,Morven,Quitman
13029|313082124|Ellabell,Pembroke,Richmond Hill
13031|30415505258596061|Statesboro*4,Brooklet,Portal,Register
13033|3042656 308111630|Girard,Gough,Keysville,Sardis,Waynesboro
13035|302163334|Flovilla,Jackson,Jenkinsburg
13037|39813466266|Arlington,Edison,Leary,Morgan
13039|315474858656869|Kings Bay,Kingsland,Saint Marys,Waverly,White Oak,Woodbine
13043|3043951|Metter,Pulaski
13045|30108091216171819507079808285|Carrollton*5,Bowdon,Bowdon Junction,Mount Zion,Roopville,Temple,Villa Rica,Waco,Whitesburg
13047|307263642|Fort Oglethorpe,Graysville,Ringgold
13049|3153762|Folkston,Saint George
13051|3132228 31401020304050607080910111214151618192021|Savannah*18,Pooler,Port Wentworth,Tybee Island
13053|31805 31995|Cusseta
13055|30730314753|Lyerly,Menlo,Summerville,Trion
13057|30102071415424669838889|Canton*3,Woodstock*2,Ball Ground,Holly Springs,Lebanon,Waleska
13059|3060102030405060708091283|Athens*10,Winterville
13061|398245167|Bluffton,Fort Gaines,Morris
13063|302363738506073748788969798 30320|Jonesboro*3,Forest Park*2,Morrow*2,Riverdale*2,Conley,Lovejoy,Rex
13065|31623303134|Argyle,Du Pont,Fargo,Homerville
13067|3000607086061626364656667686980818290 30101061126274452566068 30339|Marietta*14,Kennesaw*4,Smyrna*3,Acworth*2,Austell*2,Clarkdale,Mableton,Powder Springs
13069|31512193334355467|Douglas*3,Ambrose,Broxton,Nicholls,West Green
13071|317224447535668717688|Moultrie*3,Berlin,Doerun,Ellenton,Funston,Hartsfield,Norman Park
13073|30802091314 3090307|Appling,Evans,Grovetown,Harlem
13075|31620273747|Adel,Cecil,Lenox,Sparks
13077|3022029596364657175767789|Newnan*4,Grantville,Haralson,Moreland,Sargent,Senoia,Sharpsburg,Turin
13079|310506678|Knoxville,Musella,Roberta
13081|3101015 31712|Cordele*2,Arabi
13083|307385257|Rising Fawn,Trenton,Wildwood
13085|30534|Dawsonville
13087|39815171819253452|Bainbridge*3,Attapulgus,Brinson,Climax,Fowlstown
13089|30002213031323334353637385872737479838485868788 30294 303071617192229384041454660|Decatur*9,Stone Mountain*4,Lithonia*2,Tucker*2,Avondale Estates,Clarkston,Ellenwood,Pine Lake,Redan,Scottdale
13091|31011122377|Chauncey,Chester,Eastman,Rhine
13093|3100751709192|Byromville,Lilly,Pinehurst,Unadilla,Vienna
13095|31701020304050607082182|Albany*9,Putney
13097|301223334355487|Douglasville*4,Lithia Springs,Winston
13099|39823324161|Blakely,Cedar Springs,Damascus,Jakin
13101|31648|Statenville
13103|31302030712182629|Bloomingdale,Clyo,Eden,Guyton,Meldrim,Rincon,Springfield
13105|306243435|Bowman,Dewy Rose,Elberton
13107|30401254147486471 31002|Adrian,Garfield,Midville,Norristown,Nunez,Stillmore,Swainsboro,Twin City
13109|30414172329|Bellville,Claxton,Daisy,Hagan
13111|3051341555960|Blue Ridge,Epworth,Mc Caysville,Mineral Bluff,Morganton
13113|302051415697090 31169|Peachtree City*3,Fayetteville*2,Brooks,Tyrone
13115|3010524294749616263657273|Rome*5,Armuchee,Cave Spring,Coosa,Lindale,Mount Berry,Shannon,Silver Creek
13117|300284041|Cumming*3
13119|30520215357 3063962|Canon,Carnesville,Franklin Springs,Lavonia,Martin,Royston
13121|300040509222375767797 30213687291 30301020304050608091011121314151821242526272830313233343637424344474849505354555657585961626364666869707174757677787980848586878889909294969899 311060719202631363941454650569192939596979899 39901|Atlanta*106,Alpharetta*5,Roswell*3,Fairburn,Palmetto,Red Oak,Union City
13123|30522363940|Ellijay*2,Cherry Log,East Ellijay
13125|3081020|Gibson,Mitchell
13127|3152021222324252761|Brunswick*5,Jekyll Island,Saint Simons Island,Sea Island
13129|30139 30701033233343546|Calhoun*2,Fairmount,Oakman,Plainville,Ranger,Resaca,Sugar Valley
13131|39827282997|Cairo*2,Calvary,Whigham
13133|30642656978|Greensboro,Siloam,Union Point,White Plains
13135|3000310171924262939424344454647484952717891929395969899 305151819|Lawrenceville*6,Duluth*5,Norcross*5,Buford*3,Lilburn*2,North Metro*2,Snellville*2,Dacula,Grayson,Loganville,Peachtree Corners,Suwanee
13137|3051023313544638096|Alto*2,Clarkesville,Cornelia,Demorest,Habersham,Mount Airy,Turnerville
13139|305010203040607274243546466|Gainesville*5,Chestnut Mountain,Clermont,Flowery Branch,Gillsville,Lula,Murrayville,Oakwood
13141|31087|Sparta
13143|30110134076|Bremen,Buchanan,Felton,Tallapoosa
13145|3180407081122232631|Cataula,Ellerslie,Fortson,Hamilton,Pine Mountain,Pine Mountain Valley,Shiloh,Waverly Hall
13147|30516 30643|Bowersville,Hartwell
13149|3021719|Franklin,Glenn
13151|3022848525381|Mcdonough*2,Hampton,Locust Grove,Stockbridge
13153|3100513252847698893959899|Warner Robins*5,Bonaire,Centerville,Clinchfield,Elko,Kathleen,Perry
13155|31760697498|Irwinville,Mystic,Ocilla,Wray
13157|305172948495865677599|Commerce*3,Braselton,Hoschton,Jefferson,Maysville,Nicholson,Pendergrass,Talmo
13159|3005556 310386485|Hillsboro,Mansfield,Monticello,Newborn,Shady Dale
13161|3153239|Denton,Hazlehurst
13163|304133477 30803182333|Avera,Bartow,Louisville,Matthews,Stapleton,Wadley,Wrens
13165|30442 30822|Millen,Perkins
13167|3104996|Kite,Wrightsville
13169|3103233|Gray,Haddock
13171|3020457|Barnesville,Milner
13173|3163549|Lakeland,Stockton
13175|30454 3100919212227406575|Dublin*2,Cadwell,Dexter,Dudley,East Dublin,Montrose,Rentz,Rockledge
13177|3176387|Leesburg,Smithville
13179|313010910131415202333|Fort Stewart*2,Hinesville*2,Allenhurst,Fleming,Midway,Riceboro,Walthourville
13181|30817|Lincolnton
13183|31316|Ludowici
13185|3160102030405063236419899|Valdosta*7,Hahira,Lake Park,Moody AFB,Naylor
13187|3053397|Dahlonega*2
13189|308060824|Boneville,Dearing,Thomson
13191|3130405192731|Crescent,Darien,Meridian,Sapelo Island,Townsend
13193|31041576368|Ideal,Marshallville,Montezuma,Oglethorpe
13195|3062829334647|Colbert,Comer,Danielsville,Hull,Ila
13197|31058 3180103|Box Springs,Buena Vista,Mauk
13199|30218225193 3181630|Gay,Greenville,Luthersville,Manchester,Warm Springs,Woodbury
13201|39837|Colquitt
13205|3171630397984|Baconton,Camilla,Cotton,Pelham,Sale City
13207|3100416294686|Bolingbroke,Culloden,Forsyth,Juliette,Smarr
13209|3041012457073|Ailey,Alston,Mount Vernon,Tarrytown,Uvalda
13211|30623255063|Bostwick,Buckhead,Madison,Rutledge
13213|3070508112451|Chatsworth,Cisco,Crandall,Eton,Tennga
13215|3182029 319010203040506070809141793979899|Columbus*14,Fort Benning*2,Midland,Upatoi
13217|3001415165470 30164|Covington*3,Oxford,Porterdale
13219|3062122384577|Bishop,Bogart,Farmington,High Shoals,Watkinsville
13221|306192730486771|Arnoldsville,Carlton,Crawford,Lexington,Maxeys,Stephens
13223|301324157|Dallas*2,Hiram
13225|3100830|Byron,Fort Valley
13227|3014348517577|Jasper,Marble Hill,Nelson,Talking Rock,Tate
13229|31516515657|Blackshear,Mershon,Offerman,Patterson
13231|3020656589295|Concord,Meansville,Molena,Williamson,Zebulon
13233|30104253853|Aragon,Cedartown,Esom Hill,Rockmart
13235|31036|Hawkinsville
13237|3102426|Eatonton*2
13239|39854|Georgetown
13241|3052537526268737681|Clayton,Dillard,Lakemont,Mountain City,Rabun Gap,Tallulah Falls,Tiger,Wiley
13243|398364086|Coleman,Cuthbert,Shellman
13245|308051215 30901040506091112131416171999|Augusta*15,Blythe,Gracewood,Hephzibah
13247|300121394|Conyers*3
13249|31806|Ellaville
13251|3042446495567|Dover,Newington,Oliver,Rocky Ford,Sylvania
13253|3984559|Donalsonville,Iron City
13255|3021223246684|Griffin*2,Experiment,Orchard Hill,Sunny Side
13257|305387798|Eastanollee,Toccoa,Toccoa Falls
13259|31814152125|Louvale,Lumpkin,Omaha,Richland
13261|31709111935436480|Americus*2,Andersonville,Cobb,De Soto,Leslie,Plains
13263|31810122736|Geneva,Junction City,Talbotton,Woodland
13265|3063164|Crawfordville,Sharon
13267|304202127385399|Reidsville*2,Cobbtown,Collins,Glennville,Manassas
13269|31006397681|Butler,Howard,Reynolds,Rupert
13271|31037556083 3154449|Mc Rae Helena*2,Jacksonville,Lumber City,Milan,Scotland
13273|39826427785|Bronwood,Dawson,Parrott,Sasser
13275|31626 317203857586573789299|Thomasville*4,Barwick,Boston,Coolidge,Meigs,Ochlocknee,Pavo
13277|317273375939495|Tifton*2,Brookfield,Chula,Omega,TY TY
13279|304367475|Vidalia*2,Lyons
13281|3054682|Hiawassee,Young Harris
13283|30457|Soperton
13285|30230404161 31833|Lagrange*3,Hogansville,West Point
13287|317148390|Ashburn,Rebecca,Sycamore
13289|310172044|Danville,Dry Branch,Jeffersonville
13291|305121472|Blairsville*2,Suches
13293|3028586 31097|The Rock,Thomaston,Yatesville
13295|307072528394150|Chickamauga,Flintstone,La Fayette,Lookout Mountain,Rock Spring,Rossville
13297|3001825 306415556|Monroe*2,Good Hope,Jersey,Social Circle
13299|315010203505264|Waycross*3,Manor,Millwood,Waresboro
13301|30807192128 31045|Camak,Jewell,Mesena,Norwood,Warrenton
13303|310183567828994|Davisboro,Harrison,Oconee,Sandersville,Tennille,Warthen
13305|315454655609899|Jesup*4,Odum,Screven
13307|3182432|Preston,Weston
13309|3041128|Alamo,Glenwood
13311|305284571|Cleveland,Helen,Sautee Nacoochee
13313|3071019202122405556|Dalton*4,Cohutta,Rocky Face,Tunnel Hill,Varnell
13315|3100171727984|Abbeville,Pineview,Pitts,Rochelle,Seville
13317|306606873|Rayle,Tignall,Washington
13319|3100331425490|Allentown,Gordon,Irwinton,Mc Intyre,Toomsboro
13321|3177281899196|Oakfield,Poulan,Sumner,Sylvester,Warwick
15001|9670410181920212526272837383940434549505560647172737476777880818385|Hilo*2,Kailua Kona*2,Captain Cook,Hakalau,Hawaii National Park,Hawi,Holualoa,Honaunau,Honokaa,Honomu,Kamuela,Kapaau,Keaau,Kealakekua,Keauhou,Kurtistown,Laupahoehoe,Mountain View,Naalehu,Ninole,Ocean View,Ookala,Paauilo,Pahala,Pahoa,Papaaloa,Papaikou,Pepeekeo,Volcano,Waikoloa
15003|96701060709121730313444596282868991929597 96801020304050607080910111213141516171819202122232425262728303536373839404143444647484950535457585960616398|Honolulu*43,Jbphh*2,Kapolei*2,Aiea,Camp H M Smith,Ewa Beach,Fort Shafter,Haleiwa,Hauula,Kaaawa,Kahuku,Kailua,Kaneohe,Kunia,Laie,Mcbh Kaneohe Bay,Mililani,Pearl City,Schofield Barracks,Tripler Army Medical Center,Wahiawa,Waialua,Waianae,Waimanalo,Waipahu,Wake Island,Wheeler Army Airfield
15005|96742|Kalaupapa
15007|9670305141516224146475152545665666996|Anahola,Eleele,Hanalei,Hanamaulu,Hanapepe,Kalaheo,Kapaa,Kaumakani,Kealia,Kekaha,Kilauea,Koloa,Lawai,Lihue,Makaweli,Princeville,Waimea
15009|967081329323348535761636768707984889093|Kahului*2,Lahaina*2,Haiku,Hana,Hoolehua,Kaunakakai,Kihei,Kualapuu,Kula,Lanai City,Makawao,Maunaloa,Paia,Pukalani,Puunene,Wailuku
16001|836163442466980 83701020304050607080911121314151617192021222425262728293031323335565799|Boise*33,Meridian*3,Eagle,Garden City,Kuna,Star
16003|83612324354|Council,Indian Valley,Mesa,New Meadows
16005|832010204050609143445465081|Pocatello*6,Arimo,Downey,Inkom,Lava Hot Springs,Mccammon,Swanlake
16007|832202333383954617287|Bern,Bloomington,Dingle,Fish Haven,Geneva,Georgetown,Montpelier,Paris,Saint Charles
16009|838243051616670|Desmet,Fernwood,Plummer,Saint Maries,Santa,Tensed
16011|83203101518213656627477|Aberdeen,Atomic City,Basalt,Blackfoot,Firth,Fort Hall,Moreland,Pingree,Shelley,Springfield
16013|83313203340485354|Sun Valley*2,Bellevue,Carey,Hailey,Ketchum,Picabo
16015|836022229313766|Banks,Garden Valley,Horseshoe Bend,Idaho City,Lowman,Placerville
16017|83804091113212225364041485256606465|Blanchard,Careywood,Clark Fork,Cocolalla,Colburn,Coolin,Dover,Hope,Kootenai,Laclede,Nordman,Oldtown,Ponderay,Priest River,Sagle,Sandpoint
16019|8340102030405061527284954|Idaho Falls*7,Iona,Irwin,Swan Valley,Ucon
16021|8380526454753|Bonners Ferry,Eastport,Moyie Springs,Naples,Porthill
16023|832134455|Arco,Howe,Moore
16025|833222737|Corral,Fairfield,Hill City
16027|836050607263041445152535660768687|Nampa*5,Caldwell*3,Greenleaf,Huston,Melba,Middleton,Notus,Parma,Wilder
16029|8321730417685|Bancroft,Conda,Grace,Soda Springs,Wayan
16031|833111218234246|Albion,Almo,Burley,Declo,Malta,Oakley
16033|8342346|Dubois,Spencer
16035|8352041444653 83827|Ahsahka,Elk River,Lenore,Orofino,Pierce,Weippe
16037|832262735515378|Challis,Clayton,Ellis,Mackay,May,Stanley
16039|836012327334748|Atlanta,Glenns Ferry,Hammett,King Hill,Mountain Home,Mountain Home AFB
16041|832283237638386|Clifton,Dayton,Franklin,Preston,Thatcher,Weston
16043|8342021293336384551|Ashton,Chester,Island Park,Macks Inn,Newdale,Parker,Saint Anthony,Teton
16045|83617365770|Emmett,Letha,Ola,Sweet
16047|83314303255|Bliss,Gooding,Hagerman,Wendell
16049|83522252630313336394247495254 83671|Cottonwood,Elk City,Fenn,Ferdinand,Grangeville,Greencreek,Kamiah,Kooskia,Lucile,Pollock,Riggins,Stites,Warren,White Bird
16051|8342531343542434450|Hamer,Lewisville,Menan,Monteview,Rigby,Ririe,Roberts,Terreton
16053|833253538|Eden,Hazelton,Jerome
16055|8380103101415163335425458697677|Coeur D Alene*3,Post Falls*2,Athol,Bayview,Cataldo,Harrison,Hayden,Medimont,Rathdrum,Spirit Lake,Worley
16057|8353537 83806233234434455577172|Moscow*2,Bovill,Deary,Genesee,Harvard,Juliaetta,Kendrick,Potlatch,Princeton,Troy,Viola
16059|83229 8346263646566676869|Carmen,Cobalt,Gibbonsville,Leadore,Lemhi,North Fork,Salmon,Shoup,Tendoy
16061|835234355|Craigmont,Nezperce,Winchester
16063|833244952|Dietrich,Richfield,Shoshone
16065|83440414860|Rexburg*3,Sugar City
16067|83336434750|Heyburn,Minidoka,Paul,Rupert
16069|8350124404548|Culdesac,Lapwai,Lewiston,Peck,Reubens
16071|8324352|Holbrook,Malad City
16073|8360424283950|Bruneau,Grand View,Homedale,Marsing,Murphy
16075|836195561|Fruitland,New Plymouth,Payette
16077|832111271|American Falls,Arbon,Rockland
16079|838020812373946495067687374|Avery,Calder,Clarkia,Kellogg,Kingston,Mullan,Murray,Osburn,Pinehurst,Silverton,Smelterville,Wallace
16081|83422245255|Driggs,Felt,Tetonia,Victor
16083|833010203162128344144|Twin Falls*2,Buhl,Castleford,Filer,Hansen,Kimberly,Murtaugh,Rogerson
16085|8361115353877|Cascade,Donnelly,Lake Fork,Mccall,Yellow Pine
16087|836104572|Cambridge,Midvale,Weiser
17001|6230105062024253839464748495159606576|Quincy*3,Camp Point,Clayton,Coatsburg,Fowler,Golden,La Prairie,Liberty,Lima,Loraine,Mendon,Paloma,Payson,Plainville,Ursa
17003|62914576269889093|Cairo,Mc Clure,Miller City,Olive Branch,Tamms,Thebes,Unity
17005|62086 622465362737584|Greenville,Keyesport,Mulberry Grove,Pierron,Pocahontas,Smithboro,Sorento
17007|6100811123865|Belvidere,Caledonia,Capron,Garden Prairie,Poplar Grove
17009|623537578|Mount Sterling,Timewell,Versailles
17011|613121415172022232829303738444546495659616268747679|Arlington,Buda,Bureau,Cherry,Dalzell,Depue,Dover,Kasbeer,La Moille,Ladd,Malden,Manlius,Mineral,Neponset,New Bedford,Ohio,Princeton,Seatonville,Sheffield,Spring Valley,Tiskilwa,Van Orin,Walnut,Wyanet
17013|6200613364547536570|Batchtown,Brussels,Golden Eagle,Hamburg,Hardin,Kampsville,Michael,Mozier
17015|610144651537478 61285|Chadwick,Lanark,Milledgeville,Mount Carroll,Savanna,Shannon,Thomson
17017|626111218222791|Arenzville,Ashland,Beardstown,Bluff Springs,Chandlerville,Virginia
17019|60949 6180102031516202122242526404345474951525359626364667172737475777880|Champaign*6,Urbana*3,Bondville,Broadlands,Dewey,Fisher,Foosland,Gifford,Homer,Ivesdale,Longview,Ludlow,Mahomet,Ogden,Penfield,Pesotum,Philo,Rantoul,Royal,Sadorus,Saint Joseph,Savoy,Seymour,Sidney,Thomasboro,Tolono
17021|62083 625101731404647555657676870|Assumption,Bulpitt,Edinburg,Kincaid,Morrisonville,Mount Auburn,Owaneco,Palmer,Pana,Rosamond,Stonington,Taylorville,Tovey
17023|624202341427477|Casey,Dennison,Marshall,Martinsville,West Union,Westfield
17025|62434 6282439587999|Clay City,Flora,Ingraham,Louisville,Sailor Springs,Xenia
17027|622151618193031455052656693|Albers,Aviston,Bartelso,Beckemeyer,Breese,Carlyle,Germantown,Hoffman,Huey,New Baden,New Memphis,Trenton
17029|6191220313843 6243540|Ashmore,Charleston,Humboldt,Janesville,Lerna,Mattoon,Oakland
17031|6000405060708091116171819222526293843535556626567687074767778829091939495 60104072030313341535455596061626364656869717376799293949596 60201020304080990 6030102030405 6040206091112151819222526282930383943455253545556575859616263646566676971727376777880828799 60501132526344658 60601020304050607080910111213141516171819202122232425262829303132333436373839404142434445464749515253545556575960616364666869707374757778798081828485868788899091939495969799 6070106071214 60803040527|Chicago*87,Palatine*7,Schaumburg*7,Evanston*6,Des Plaines*4,Oak Park*4,Arlington Heights*3,Hoffman Estates*3,Melrose Park*3,Chicago Heights*2,Elk Grove Village*2,Glenview*2,Northbrook*2,Oak Lawn*2,Orland Park*2,Skokie*2,Tinley Park*2,Alsip,Bedford Park,Bellwood,Berkeley,Berwyn,Blue Island,Bridgeview,Broadview,Brookfield,Burbank,Calumet City,Chicago Ridge,Cicero,Country Club Hills,Crestwood,Dolton,Elmwood Park,Evergreen Park,Flossmoor,Forest Park,Franklin Park,Glencoe,Glenwood,Golf,Hanover Park,Harvey,Harwood Heights,Hazel Crest,Hickory Hills,Hillside,Hines,Hometown,Homewood,Justice,Kenilworth,La Grange,La Grange Park,Lansing,Lemont,Lincolnwood,Lyons,Markham,Matteson,Maywood,Midlothian,Morton Grove,Mount Prospect,Niles,Oak Forest,Olympia Fields,Palos Heights,Palos Hills,Palos Park,Park Forest,Park Ridge,Posen,Prospect Heights,Richton Park,River Forest,River Grove,Riverdale,Riverside,Robbins,Rolling Meadows,Schiller Park,South Holland,Stone Park,Streamwood,Summit Argo,Techny,Thornton,Westchester,Western Springs,Wheeling,Willow Springs,Wilmette,Winnetka,Worth
17033|6241327334951546478|Annapolis,Flat Rock,Hutsonville,Oblong,Palestine,Robinson,Stoy,West York
17035|624283645476869|Greenup,Jewett,Montrose,Neoga,Toledo,Trilla
17037|601111215293545465078 60520485056|Clare,Cortland,Dekalb,Esmond,Genoa,Hinckley,Kingston,Kirkland,Malta,Sandwich,Shabbona,Sycamore,Waterman
17039|617273549507778 6184282|Clinton,Dewitt,Farmer City,Kenney,Lane,Wapella,Waynesville,Weldon
17041|619101113193041425356|Arcola,Arthur,Atwood,Camargo,Hindsboro,Murdock,Newman,Tuscola,Villa Grove
17043|601010305060816172225262832373839434857728184858687888990919799 60399 6050204141516171921222327324055596163656667709799|Carol Stream*8,Naperville*6,Hinsdale*3,Bensenville*2,Bloomingdale*2,Downers Grove*2,Fox Valley*2,Glen Ellyn*2,West Chicago*2,Wheaton*2,Wood Dale*2,Addison,Bartlett,Clarendon Hills,Darien,Elmhurst,Eola,Glendale Heights,Itasca,Lisle,Lombard,Medinah,Oak Brook,Roselle,Villa Park,Warrenville,Wayne,Westmont,Willowbrook,Winfield,Woodridge
17045|6191724323340444955|Brocton,Chrisman,Hume,Kansas,Metcalf,Paris,Redmon,Vermilion
17047|62476 628061518|Albion,Bone Gap,Browns,West Salem
17049|624011114242643616773|Altamont,Beecher City,Dieterich,Edgewood,Effingham,Mason,Shumway,Teutopolis,Watson
17051|6201180 62247 624185871 62838578085|Bingham,Brownstown,Farina,Hagarstown,Loogootee,Ramsey,Saint Elmo,Saint Peter,Shobonier,Vandalia
17053|6091933364652575962 61773|Cabery,Elliott,Gibson City,Kempton,Melvin,Paxton,Piper City,Roberts,Sibley
17055|62805121922253640566065748490919697 6298399|Akin,Benton,Buckner,Christopher,Coello,Ewing,Frankfort Heights,Logan,Macedonia,Mulkeytown,Orient,Royalton,Sesser,Thompsonville,Valier,West Frankfort,Whittington,Zeigler
17057|61415273132334159778284 61501192024314243445363|Astoria,Avon,Bryant,Canton,Cuba,Dunfermline,Ellisville,Fairview,Farmington,Fiatt,Ipava,Lewistown,Liverpool,London Mills,Marietta,Norris,Saint David,Smithfield,Table Grove,Vermont
17059|6286771 62934547984|Equality,Junction,New Haven,Omaha,Ridgway,Shawneetown
17061|62016274450547881829298|Carrollton,Eldred,Greenfield,Hillview,Kane,Patterson,Rockbridge,Roodhouse,White Hall,Wrights
17063|604071624374447507479|Braceville,Coal City,Gardner,Kinsman,Mazon,Minooka,Morris,South Wilmington,Verona
17065|62817282959|Broughton,Dahlgren,Dale,Mc Leansboro
17067|61450 623111316212930343641545867737980|Augusta,Basco,Bowen,Carthage,Colusa,Dallas City,Elvaston,Ferris,Hamilton,La Harpe,Nauvoo,Niota,Plymouth,Sutter,Warsaw,West Point
17069|6291931475582|Cave In Rock,Elizabethtown,Herod,Karbers Ridge,Rosiclare
17071|6141825375460697180|Biggsville,Carman,Gladstone,Lomax,Media,Oquawka,Raritan,Stronghurst
17073|61233343538415458627374 614131934436890|Alpha,Andover,Annawan,Atkinson,Bishop Hill,Cambridge,Colona,Galva,Geneseo,Hooppole,Kewanee,Lynn Center,Ophiem,Orion,Osco,Woodhull
17075|6091112182426272830313839454851535556666768707374|Ashkum,Beaverville,Buckley,Cissna Park,Claytonville,Clifton,Crescent City,Danforth,Donovan,Gilman,Goodwine,Iroquois,Loda,Martinton,Milford,Onarga,Papineau,Sheldon,Stockland,Thawville,Watseka,Wellington,Woodland
17077|62901020307162427324042505866717594|Carbondale*3,Ava,Campbell Hill,De Soto,Dowell,Elkville,Gorham,Grand Tower,Jacob,Makanda,Murphysboro,Oraville,Pomona,Vergennes
17079|62432485975798081|Hidalgo,Newton,Sainte Marie,West Liberty,Wheeler,Willow Hill,Yale
17081|628101416304664667283899498|Belle Rive,Bluford,Bonnie,Dix,Ina,Mount Vernon,Nason,Opdyke,Scheller,Texico,Waltonville,Woodlawn
17083|620222830313752|Dow,Elsah,Fidelity,Fieldon,Grafton,Jerseyville
17085|610012528364159758587|Apple River,East Dubuque,Elizabeth,Galena,Hanover,Nora,Scales Mound,Stockton,Warren
17087|629091223394367728595|Boles,Buncombe,Cypress,Goreville,Grantsburg,New Burnside,Ozark,Simpson,Vienna
17089|601091018192123243436404447517074757783 6050506071011394254687298|Aurora*9,Elgin*4,Saint Charles*2,Batavia,Big Rock,Burlington,Carpentersville,Dundee,Elburn,Geneva,Gilberts,Hampshire,Kaneville,Lafox,Maple Park,Mooseheart,North Aurora,Plato Center,South Elgin,Sugar Grove,Wasco
17091|6090110131415172235404144505458616469|Aroma Park,Bonfield,Bourbonnais,Bradley,Buckingham,Chebanse,Essex,Grant Park,Herscher,Hopkins Park,Kankakee,Manteno,Momence,Pembroke Township,Reddick,Saint Anne,Union Hill
17093|60512363841434560|Bristol,Millbrook,Montgomery,Newark,Oswego,Plano,Yorkville
17095|61401021014283036394858677274858889 61572|Galesburg*2,Abingdon,Altona,Dahinda,East Galesburg,Gilson,Henderson,Knoxville,Maquon,Oneida,Rio,Saint Augustine,Victoria,Wataga,Williamsfield,Yates City
17097|600021015203031353740414445464748496061646973757983848586878889929699|Waukegan*3,Barrington*2,Lake Zurich*2,Libertyville*2,North Chicago*2,Antioch,Buffalo Grove,Deerfield,Fort Sheridan,Fox Lake,Grayslake,Great Lakes,Gurnee,Highland Park,Highwood,Ingleside,Lake Bluff,Lake Forest,Lake Villa,Lincolnshire,Mundelein,Round Lake,Russell,Vernon Hills,Wadsworth,Wauconda,Winthrop Harbor,Zion
17099|60470 60518313749515257 613011621253234414248505458606470717273|Cedar Point,Dana,Earlville,Grand Ridge,La Salle,Leland,Leonore,Lostant,Marseilles,Mendota,Millington,Oglesby,Ottawa,Peru,Ransom,Rutland,Seneca,Serena,Sheridan,Somonauk,Streator,Tonica,Triumph,Troy Grove,Utica,Wedron
17101|62417396066|Bridgeport,Lawrenceville,Saint Francisville,Sumner
17103|6053053 6100621314257 61310182431536778|Amboy,Ashton,Compton,Dixon,Eldena,Franklin Grove,Harmon,Lee,Lee Center,Nachusa,Paw Paw,Steward,Sublette,West Brooklyn
17105|6042060 60920212934 61311131933 61739404143646975|Ancona,Blackstone,Campus,Chatsworth,Cornell,Cullom,Dwight,Emington,Fairbury,Flanagan,Forrest,Graymont,Long Point,Odell,Pontiac,Saunemin,Strawn
17107|6172351 625121819414348 626343543566671|Atlanta,Beason,Chestnut,Cornland,Elkhart,Emden,Hartsburg,Lake Fork,Latham,Lawndale,Lincoln,Middletown,Mount Pulaski,New Holland
17109|614111620223840557075 6232674|Adair,Bardolph,Blandinsville,Bushnell,Colchester,Good Hope,Industry,Macomb,Prairie City,Sciota,Tennessee
17111|60001121314213334394250517172819798 6010242525680|Crystal Lake*3,Mchenry*2,Alden,Algonquin,Cary,Fox River Grove,Harvard,Hebron,Huntley,Island Lake,Lake In The Hills,Marengo,Richmond,Ringwood,Spring Grove,Union,Wonder Lake,Woodstock
17113|6170102040509102022242526283031323637444548525354586170727476909199|Bloomington*8,Normal*2,Anchor,Arrowsmith,Bellflower,Carlock,Chenoa,Colfax,Cooksville,Cropsey,Danvers,Downs,Ellsworth,Gridley,Heyworth,Hudson,Le Roy,Lexington,Mc Lean,Merna,Saybrook,Shirley,Stanford,Towanda
17115|61756 6250113142122232425263235374449515473|Decatur*6,Argenta,Blue Mound,Boody,Elwin,Forsyth,Harristown,Macon,Maroa,Mt Zion,Niantic,Oreana,Warrensburg
17117|6200912142333636979858893 62626304049677274838590|Benld,Brighton,Bunker Hill,Carlinville,Chesterfield,Eagarville,Gillespie,Girard,Hettick,Medora,Modesto,Mount Olive,Nilwood,Palmyra,Piasa,Sawyerville,Scottville,Shipman,Staunton,Virden,Wilsonville
17119|620010210182124252634354046485860616267748487909597 62234498194|Edwardsville*2,Alhambra,Alton,Bethalto,Collinsville,Cottage Hills,Dorsey,East Alton,Glen Carbon,Godfrey,Granite City,Hamel,Hartford,Highland,Livingston,Madison,Marine,Maryville,Moro,New Douglas,Roxana,Saint Jacob,South Roxana,Troy,Venice,Wood River,Worden
17121|6280107495354707581829293|Alma,Centralia,Iuka,Kell,Kinmundy,Odin,Patoka,Salem,Sandoval,Vernon,Walnut Hill
17123|613697577 61424 61537404165|Camp Grove,Henry,La Rose,Lacon,Sparland,Toluca,Varna,Wenona
17125|615324667 626173344556482|Bath,Easton,Forest City,Havana,Kilbourne,Manito,Mason City,San Jose,Topeka
17127|62908105360|Belknap,Brookport,Joppa,Metropolis
17129|626134259737588|Athens,Greenview,Lincolns New Salem,Oakford,Petersburg,Tallula
17131|612316063727681 6144265667686|Aledo,Joy,Keithsburg,Matherville,New Boston,New Windsor,North Henderson,Preemption,Seaton,Sherrard,Viola
17133|62236444856799598|Columbia,Fults,Hecker,Maeystown,Renault,Valmeyer,Waterloo
17135|62015171932495156757677899194 62533386072|Butler,Coffeen,Donnellson,Farmersville,Fillmore,Harvel,Hillsboro,Irving,Litchfield,Nokomis,Ohlman,Panama,Raymond,Taylor Springs,Waggoner,Walshville,Witt
17137|6260128313850516065689295|Jacksonville*2,Alexander,Chapin,Concord,Franklin,Literberry,Meredosia,Murrayville,Waverly,Woodson
17139|6191425283751|Bethany,Dalton City,Gays,Lovington,Sullivan
17141|60113 610071015203043474952546164688491|Baileyville,Byron,Chana,Creston,Davis Junction,Forreston,Holcomb,Leaf River,Lindenwood,Monroe Center,Mount Morris,Oregon,Polo,Rochelle,Stillman Valley,Woosung
17143|61451 6151723252628293336394752596269 61601020304050607121314151625293033343536373839414350515253545556|Peoria*29,Brimfield,Chillicothe,Dunlap,Edelstein,Edwards,Elmwood,Glasford,Hanna City,Kingston Mines,Laura,Mapleton,Mossville,Peoria Heights,Princeville,Rome,Trivoli
17145|6223874 6283288 62997|Cutler,Du Quoin,Pinckneyville,Tamaroa,Willisville
17147|6181318303954555684 6192936|Bement,Cerro Gordo,Cisco,De Land,Hammond,La Place,Mansfield,Milmine,Monticello,White Heath
17149|623121423404345525556576162636670|Barry,Baylis,Chambersburg,Griggsville,Hull,Kinderhook,Milton,Nebo,New Canton,New Salem,Pearl,Perry,Pittsfield,Pleasant Hill,Rockport
17151|6292838|Eddyville,Golconda
17153|629415663647073769296|Grand Chain,Karnak,Mound City,Mounds,Olmsted,Perks,Pulaski,Ullin,Villa Ridge
17155|613262735364063 61560|Granville,Hennepin,Magnolia,Mark,Mc Nabb,Putnam,Standard
17157|622173337414259617277788086889297|Baldwin,Chester,Coulterville,Ellis Grove,Evansville,Menard,Modoc,Percy,Prairie Du Rocher,Red Bud,Rockwood,Sparta,Steeleville,Tilden,Walsh
17159|6241921255052 62868|Calhoun,Claremont,Dundas,Noble,Olney,Parkersburg
17161|612010432363739404244565759646566757879828499|Rock Island*3,Moline*2,Andalusia,Barstow,Buffalo Prairie,Carbon Cliff,Coal Valley,Cordova,East Moline,Hampton,Hillsdale,Illinois City,Milan,Port Byron,Rapids City,Reynolds,Silvis,Taylor Ridge
17163|6205971 6220102030405060708202122232425263239404354555758606469828589|East Saint Louis*7,Belleville*5,Mascoutah*2,Caseyville,Dupo,East Carondelet,Fairview Heights,Freeburg,Lebanon,Lenzburg,Lovejoy,Marissa,Millstadt,National Stock Yards,New Athens,O Fallon,Saint Libory,Scott Air Force Base,Smithton,Summerfield
17165|62917303546657787|Carrier Mills,Eldorado,Galatia,Harrisburg,Muddy,Raleigh,Stonefort
17167|625152030363945586163 62615252961627077848993 6270102030405060708111213151619212223263639465657616263646566676976778186919496|Springfield*38,Auburn,Buffalo,Cantrall,Chatham,Dawson,Divernon,Glenarm,Illiopolis,Loami,Lowder,Mechanicsburg,New Berlin,Pawnee,Pleasant Plains,Riverton,Rochester,Sherman,Thayer,Williamsville
17169|61452 6231944 626243981|Browning,Camden,Frederick,Huntsville,Littleton,Rushville
17171|62610216394|Alsey,Bluffs,Manchester,Winchester
17173|61957 62422313844626365 6253450536571|Cowden,Findlay,Herrick,Lakewood,Mode,Moweaqua,Oconee,Shelbyville,Sigel,Stewardson,Strasburg,Tower Hill,Windsor
17175|614212649798391|Bradford,Castleton,La Fayette,Speer,Toulon,Wyoming
17177|6101318192732394448506062677089|Cedarville,Dakota,Davis,Eleroy,Freeport,German Valley,Kent,Lena,Mc Connell,Orangeville,Pearl City,Ridott,Rock City,Winslow
17179|615343550545558646871 6161011 617213334475559|Pekin*3,East Peoria*2,Armington,Creve Coeur,Deer Creek,Delavan,Green Valley,Groveland,Hopedale,Mackinaw,Minier,Morton,South Pekin,Tremont,Washington
17181|62905062026526198|Alto Pass,Anna,Cobden,Dongola,Jonesboro,Millcreek,Wolf Lake
17183|60932426063 6181011121417313233344144464850575865707683|Danville*2,Allerton,Alvin,Armstrong,Bismarck,Catlin,Collison,East Lynn,Fairmount,Fithian,Georgetown,Henning,Hoopeston,Indianola,Muncie,Oakwood,Potomac,Rankin,Ridge Farm,Rossville,Sidell,Tilton,Westville
17185|62410 62811525563|Allendale,Bellmont,Keensburg,Lancaster,Mount Carmel
17187|614121723354753627378|Alexis,Berwick,Cameron,Gerlaw,Kirkwood,Little York,Monmouth,Roseville,Smithshire
17189|62214636871 628030831487677|Addieville,Ashley,Du Bois,Hoyleton,Irvington,Nashville,Oakdale,Okawville,Radom,Richview
17191|62446 6280923333742435051788695|Barnhill,Cisne,Ellery,Fairfield,Geff,Golden Gate,Johnsonville,Keenes,Mount Erie,Rinard,Sims,Wayne City
17193|62820212734354461626987|Burnt Prairie,Carmi,Crossville,Emma,Enfield,Grayville,Maunie,Mill Shoals,Norris City,Springerton
17195|610377181 612304350515261707783|Albany,Deer Grove,Erie,Fenton,Fulton,Galt,Lyndon,Morrison,Prophetstown,Rock Falls,Sterling,Tampico
17197|604010304081017212331323334353640414246484951687581849091 6050344648586|Joliet*6,Plainfield*3,Bolingbrook*2,Beecher,Braidwood,Channahon,Crest Hill,Crete,Elwood,Frankfort,Homer Glen,Lockport,Manhattan,Mokena,Monee,New Lenox,Peotone,Romeoville,Shorewood,Steger,University Park,Wilmington
17199|62841 62915182122334849515974|Cambria,Carterville,Colp,Creal Springs,Energy,Freeman Spur,Herrin,Hurst,Johnston City,Marion,Pittsburg
17201|610162463727377798088 61101020304050607080910111214152526303132|Rockford*14,Loves Park*4,Cherry Valley,Durand,Machesney Park,Pecatonica,Rockton,Roscoe,Seward,Shirland,South Beloit,Winnebago
17203|615163045486170 6172938426071|Benson,Congerville,El Paso,Eureka,Goodfield,Lowpoint,Metamora,Minonk,Roanoke,Secor,Washburn
18001|46711334069728082|Berne,Decatur,Geneva,Linn Grove,Monroe,Pleasant Mills,Preble
18003|4670441434548657374889798 46801020304050607080914151618192535455051525354555657585960616263646566676869859596979899|Fort Wayne*43,Arcola,Grabill,Harlan,Hoagland,Huntertown,Leo,Monroeville,New Haven,Spencerville,Woodburn,Yoder
18005|47201020326323644464780|Columbus*3,Clifford,Elizabethtown,Grammer,Hartsville,Hope,Jonesville,Taylorsville
18007|4791721424470718486|Ambia,Boswell,Earl Park,Fowler,Otterbein,Oxford,Talbot,Templeton
18009|4734859|Hartford City,Montpelier
18011|46052717577 4610247|Advance,Jamestown,Lebanon,Thorntown,Whitestown,Zionsville
18013|4616064 4743548|Helmsburg,Morgantown,Nashville,Nineveh
18015|4691315161720232977 47997|Bringhurst,Burlington,Burrows,Camden,Cutler,Delphi,Flora,Rockfield,Yeoman
18017|46932424750616778889498|Galveston,Lake Cicott,Logansport,Lucerne,New Waverly,Onward,Royal Center,Twelve Mile,Walton,Young America
18019|47104061126293031323334414344476263729099|Jeffersonville*8,Bethlehem,Borden,Charlestown,Clarksville,Henryville,Marysville,Memphis,Nabb,New Washington,Otisco,Sellersburg
18021|47834374041454653575881|Brazil,Carbon,Centerpoint,Clay City,Coalmont,Cory,Harmony,Knightsville,Lewis,Staunton
18023|4603539415057586567|Colfax,Forest,Frankfort,Kirklin,Michigantown,Mulberry,Rossville,Sedalia
18025|4711618233740457475|Eckerty,English,Grantsburg,Leavenworth,Marengo,Milltown,Sulphur,Taswell
18027|475011929586268|Cannelburg,Elnora,Montgomery,Odon,Plainville,Washington
18029|470011822253260|Aurora,Dillsboro,Guilford,Lawrenceburg,Moores Hill,West Harrison
18031|4722540637283|Clarksburg,Greensburg,New Point,Saint Paul,Westport
18033|46705062130388593|Ashley,Auburn,Butler,Corunna,Garrett,Saint Joe,Waterloo
18035|4730203040506070820343842678396|Muncie*7,Albany,Daleville,Eaton,Gaston,Oakville,Selma,Yorktown
18037|475132127324142454647497580|Jasper*3,Birdseye,Celestine,Dubois,Ferdinand,Holland,Huntingburg,Ireland,Saint Anthony,Schnellville
18039|46507141516172627284043505373|Elkhart*4,Goshen*3,Bristol,Middlebury,Millersburg,Nappanee,New Paris,Wakarusa
18041|46133 4732231|Bentonville,Connersville,Glenwood
18043|47119222436465051|New Albany*2,Floyds Knobs,Georgetown,Greenville,Lanesville,Mount Saint Francis
18045|4791832495258698788|Attica,Covington,Hillsboro,Kingman,Mellott,Newtown,Veedersburg,Wallace
18047|47010121624303536|Bath,Brookville,Cedar Grove,Laurel,Metamora,New Trenton,Oldenburg
18049|4691012223135394575|Akron,Athens,Delong,Fulton,Grass Creek,Kewanna,Leiters Ford,Rochester
18051|4763940474849546065667083|Buckskin,Fort Branch,Francisco,Haubstadt,Hazleton,Mackey,Oakland City,Owensville,Patoka,Princeton,Somerville
18053|4692830333852535786878991|Marion*2,Fairmount,Fowlerton,Gas City,Jonesboro,Matthews,Swayzee,Sweetser,Upland,Van Buren
18055|474243839414345495357596571|Bloomfield,Jasonville,Koleen,Linton,Lyons,Midland,Newberry,Owensburg,Scotland,Solsberry,Switz City,Worthington
18057|460303132333437384060616269748285 4628090|Carmel*3,Fishers*3,Noblesville*3,Arcadia,Atlanta,Cicero,Fortville,Sheridan,Westfield
18059|46055 461172940546386|Charlottesville,Finly,Greenfield,Maxwell,Mccordsville,New Palestine,Wilkinson
18061|471071012141517354260616466|Bradford,Central,Corydon,Crandall,Depauw,Elizabeth,Laconia,Mauckport,New Middletown,New Salisbury,Palmyra,Ramsey
18063|46103121822234965676880|Amo,Avon,Brownsburg,Clayton,Danville,Lizton,North Salem,Pittsboro,Plainfield,Stilesville
18065|46148 4733744515256606162668485868788|Dunreith,Greensboro,Kennard,Knightstown,Lewisville,Middletown,Mooreland,Mount Summit,New Castle,New Lisbon,Shirley,Spiceland,Springport,Straughn,Sulphur Springs
18067|469010203043637657995|Kokomo*4,Greentown,Hemlock,Oakford,Russiaville,West Middleton
18069|4670213508392|Andrews,Bippus,Huntington,Roanoke,Warren
18071|472202829354960647481|Brownstown,Cortland,Crothersville,Freetown,Kurtz,Medora,Norman,Seymour,Vallonia
18073|463108092 479437778|Demotte,Fair Oaks,Remington,Rensselaer,Tefft,Wheatfield
18075|473263669717381|Bryant,Dunkirk,Pennville,Portland,Redkey,Salamonia
18077|47230314350|Deputy,Dupont,Hanover,Madison
18079|47223274565707382|Butlerville,Commiskey,Hayden,North Vernon,Paris Crossing,Scipio,Vernon
18081|4610624314243628184|Greenwood*2,Bargersville,Edinburgh,Franklin,Needham,Trafalgar,Whiteland
18083|475121624283557617378919697|Bicknell,Bruceville,Decker,Edwardsport,Freelandville,Monroe City,Oaktown,Ragsdale,Sandborn,Vincennes,Westphalia,Wheatland
18085|4650208102438394255626780818290 46982|Warsaw*3,Atwood,Burket,Claypool,Etna Green,Leesburg,Mentone,Milford,North Webster,Pierceton,Silver Lake,Syracuse,Winona Lake
18087|4656571 467466171868995|Howe,Lagrange,Mongo,Shipshewana,South Milford,Stroh,Topeka,Wolcottville
18089|463030708111219202122232425274255567375767794 4640102030405060708091011|Gary*8,Hammond*5,Crown Point*2,Merrillville*2,Cedar Lake,Dyer,East Chicago,Griffith,Highland,Hobart,Lake Station,Leroy,Lowell,Munster,Saint John,Schererville,Schneider,Shelby,Whiting
18091|46340454648505260616571829091|La Porte*2,Michigan City*2,Hanna,Kingsbury,Kingsford Heights,La Crosse,Mill Creek,Rolling Prairie,Union Mills,Wanatah,Westville
18093|47420213036374651626770|Avoca,Bedford,Fort Ritner,Heltonville,Huron,Mitchell,Oolitic,Springville,Tunnelton,Williams
18095|4600111121314151617183644485156636470|Anderson*8,Alexandria,Elwood,Frankton,Ingalls,Lapel,Markleville,Orestes,Pendleton,Summitville
18097|461071383 462010203040506070809111416171819202122232425262728293031343536373940414244474950515354555659606266687475777882838591959698|Indianapolis*62,Beech Grove,Camby,West Newton
18099|465010406111337637072|Argos,Bourbon,Bremen,Culver,Donaldson,Lapaz,Plymouth,Tippecanoe,Tyner
18101|475225381|Crane,Loogootee,Shoals
18103|46911141921265158597071|Amboy,Bunker Hill,Converse,Deedsville,Denver,Grissom Arb,Macy,Mexico,Miami,Peru
18105|47401020304050607082629345863646890|Bloomington*9,Clear Creek,Ellettsville,Harrodsburg,Smithville,Stanford,Stinesville,Unionville
18107|4791633343536373839405455656768899094|Crawfordsville*7,Alamo,Darlington,Ladoga,Linden,New Market,New Richmond,New Ross,Waveland,Waynetown,Wingate
18109|461112551575866|Brooklyn,Eminence,Martinsville,Monrovia,Mooresville,Paragon
18111|46349727981 4792248516364|Brook,Goodland,Kentland,Lake Village,Morocco,Mount Ayr,Roselawn,Sumava Resorts,Thayer
18113|46701103255606367849496|Albion,Avilla,Cromwell,Kendallville,Kimmell,Laotto,Ligonier,Rome City,Wawaka,Wolflake
18115|47040|Rising Sun
18117|47432525469|French Lick,Orleans,Paoli,West Baden Springs
18119|474273133555660 4783368|Bowling Green,Coal City,Freedom,Gosport,Patricksburg,Poland,Quincy,Spencer
18121|478303236565960627274|Bellmore,Bloomingdale,Bridgeton,Judson,Marshall,Mecca,Montezuma,Rockville,Rosedale
18123|475141520255174768688|Branchville,Bristow,Cannelton,Derby,Leopold,Rome,Saint Croix,Tell City,Troy
18125|475646784859098|Otwell,Petersburg,Spurgeon,Stendal,Velpen,Winslow
18127|46301020441476883848593|Valparaiso*3,Beverly Shores,Boone Grove,Chesterton,Hebron,Kouts,Portage,Wheeler
18129|476121620313338|Cynthiana,Griffin,Mount Vernon,New Harmony,Poseyville,Wadesville
18131|469608596 4794657|Francesville,Medaryville,Monterey,Star City,Winamac
18133|461052021283570717275|Bainbridge,Cloverdale,Coatesville,Fillmore,Greencastle,Putnamville,Reelsville,Roachdale,Russellville
18135|473405455586880829094|Farmland,Losantville,Lynn,Modoc,Parker City,Ridgeville,Saratoga,Union City,Winchester
18137|4700617212331333437394142 47261|Batesville,Cross Plains,Friendship,Holton,Milan,Millhousen,Morris,Napoleon,Osgood,Pierceville,Sunman,Versailles
18139|4610415274650555673|Arlington,Carthage,Falmouth,Homer,Manilla,Mays,Milroy,Rushville
18141|4653036444546525456617495 466010413141516171920242628343537608099|South Bend*18,Mishawaka*3,Granger,Lakeville,New Carlisle,North Liberty,Notre Dame,Osceola,Walkerton,Wyatt
18143|47102387077|Austin,Lexington,Scottsburg,Underwood
18145|46110263044617682 47234|Boggstown,Fairland,Flat Rock,Fountaintown,Gwynneville,Morristown,Shelbyville,Waldron
18147|475233136375052567779 4761115173435|Chrisney,Dale,Evanston,Fulda,Gentryville,Grandview,Hatfield,Lamar,Lincoln City,Mariah Hill,Richland,Rockport,Saint Meinrad,Santa Claus
18149|4636674 465313234 46968|Grovertown,Hamlet,Knox,North Judson,Ora,San Pierre
18151|467033742477679|Angola,Fremont,Hamilton,Hudson,Orland,Pleasant Lake
18153|4783848495052556164657982|Sullivan*2,Carlisle,Dugger,Fairbanks,Farmersburg,Graysville,Hymera,Merom,Paxton,Shelburn
18155|4701119203843 47224|Bennington,Canaan,East Enterprise,Florence,Patriot,Vevay
18157|4790102030405060709202430416281839296|Lafayette*6,West Lafayette*3,Battle Ground,Buck Creek,Clarks Hill,Dayton,Montmorenci,Romney,Stockwell,Westpoint
18159|460454749687276|Goldsmith,Hobbs,Kempton,Sharpsville,Tipton,Windfall
18161|47003 4732553|Brownsville,Liberty,West College Corner
18163|47618 477010203040506081011121314151619202122242527283031323334353637394041444750|Evansville*36,Inglefield
18165|478314247547584 479286674|Blanford,Cayuga,Clinton,Dana,Hillsdale,Newport,Perrysville,Saint Bernice,Universal
18167|4780102030405070809111251636669707176788085|Terre Haute*10,Fontanet,New Goshen,Pimento,Prairie Creek,Prairieton,Riley,Saint Mary Of The Woods,Seelyville,Shepardsville,West Terre Haute
18169|46940414346627480849092|La Fontaine,Lagro,Laketon,Liberty Mills,North Manchester,Roann,Servia,Somerset,Urbana,Wabash
18171|47975829193|Pine Village,State Line,West Lebanon,Williamsport
18173|4760110131419293037|Newburgh*2,Boonville,Chandler,Elberfeld,Folsomville,Lynnville,Tennyson
18175|471082025396567|Campbellsburg,Fredericksburg,Hardinsburg,Little York,Pekin,Salem
18177|4732427303539414546577074759293|Richmond*2,Boston,Cambridge City,Centerville,Dublin,Economy,Fountain City,Greens Fork,Hagerstown,Milton,Pershing,Webster,Williamsburg
18179|46714315966707778819199|Bluffton,Craigville,Keystone,Liberty Center,Markle,Ossian,Petroleum,Poneto,Uniondale,Zanesville
18181|479232526295059608095|Brookston,Buffalo,Burnettsville,Chalmers,Idaville,Monon,Monticello,Reynolds,Wolcott
18183|46723256487|Churubusco,Columbia City,Larwill,South Whitley
19001|50002 50837464958|Adair,Bridgewater,Fontanelle,Greenfield,Orient
19003|50839415759|Carbon,Corning,Nodaway,Prescott
19005|52140465160627072|Dorchester,Harpers Ferry,Lansing,New Albin,Postville,Waterville,Waukon
19007|525444955717274819394|Centerville,Cincinnati,Exline,Moravia,Moulton,Mystic,Plano,Udell,Unionville
19009|500254276 5011017 51543|Audubon,Brayton,Exira,Gray,Hamlin,Kimballton
19011|522060809294957 523131518324546495154|Atkins,Belle Plaine,Blairstown,Garrison,Keystone,Luzerne,Mount Auburn,Newhall,Norway,Shellsburg,Urbana,Van Horne,Vinton,Walford,Watkins
19013|5061314232634435167 507010203040607|Waterloo*5,Cedar Falls*2,Dewar,Dunkerton,Evansdale,Gilbertville,Hudson,La Porte City,Raymond
19015|5003136374099 5015256 5021223|Boone*4,Beaver,Boxholm,Luther,Madrid,Ogden,Pilot Mound
19017|5062231476668747677|Denver,Frederika,Janesville,Plainfield,Readlyn,Sumner,Tripoli,Waverly
19019|5060729414448507182 52210 5232629|Aurora,Brandon,Fairbank,Hazleton,Independence,Jesup,Lamont,Quasqueton,Rowley,Stanley,Winthrop
19021|50510656876858892 5100233|Albert City,Alta,Linn Grove,Marathon,Newell,Rembrandt,Sioux Rapids,Storm Lake,Truesdale
19023|506020405081119253649606570|Allison,Aplington,Aredale,Austinville,Bristow,Clarksville,Dumont,Greene,Kesley,New Hartford,Parkersburg,Shell Rock
19025|50538515263757986 5144953|Farnhamville,Jolley,Knierim,Lake City,Lohrville,Manson,Pomeroy,Rockwell City,Somers
19027|50058 5140130364043445152555963|Arcadia,Breda,Carroll,Coon Rapids,Dedham,Glidden,Halbur,Lanesboro,Lidderdale,Manning,Ralston,Templeton
19029|5002022 50274 5084353 515354452|Anita,Atlantic,Cumberland,Griswold,Lewis,Marne,Massena,Wiota
19031|5221655 523063758 527214772|Bennett,Clarence,Durant,Lowden,Mechanicsville,Stanwood,Tipton,West Branch
19033|5040102283357646769777982|Mason City*2,Clear Lake,Dougherty,Meservey,Plymouth,Rock Falls,Rockwell,Swaledale,Thornton,Ventura
19035|5100512142935374961|Aurelia,Cherokee,Cleghorn,Larrabee,Marcus,Meriden,Quimby,Washta
19037|506033045585961 52154|Alta Vista,Fredericksburg,Ionia,Lawler,Nashua,New Hampton,North Washington
19039|50174 5021375|Murray,Osceola,Woodburn
19041|51047 5130133384041435766|Dickens,Everly,Fostoria,Gillett Grove,Greenville,Peterson,Royal,Spencer,Webb
19043|5204243444748495266727677 52156575859|Edgewood,Elkader,Elkport,Farmersburg,Garber,Garnavillo,Guttenberg,Luana,Marquette,Mc Gregor,Monona,North Buena Vista,Saint Olaf,Strawberry Point,Volga
19045|52037 52254 52701272930313233343642505157717477|Clinton*4,Andover,Bryant,Calamus,Camanche,Charlotte,De Witt,Delmar,Goose Lake,Grand Mound,Lost Nation,Low Moor,Teeds Grove,Welton,Wheatland
19047|51432394142485460616567 5152028|Arion,Aspinwall,Charter Oak,Deloit,Denison,Dow City,Kiron,Manilla,Ricketts,Schleswig,Vail,Westside
19049|50003383963666970 5014667 502203361636676 50323|Adel,Booneville,Bouton,Dallas Center,Dawson,De Soto,Dexter,Linden,Minburn,Perry,Redfield,Van Meter,Waukee,Woodward
19051|5253738526084|Bloomfield,Drakesville,Floris,Pulaski,West Grove
19053|5006567 50103084044 5026264|Davis City,Decatur,Garden Grove,Grand River,Lamoni,Leon,Van Wert,Weldon
19055|50654 520353638415057 5222337 52330|Colesburg,Delaware,Delhi,Dundee,Earlville,Greeley,Hopkinton,Manchester,Masonville,Ryan
19057|52601233738505560|Burlington,Danville,Mediapolis,Middletown,Sperry,West Burlington,Yarmouth
19059|51331475155606364|Arnolds Park,Lake Park,Milford,Okoboji,Spirit Lake,Superior,Terril
19061|5200102030432333940454653566568737899|Dubuque*5,Bernard,Cascade,Durango,Dyersville,Epworth,Farley,Holy Cross,Luxemburg,New Vienna,Peosta,Sherrill,Worthington
19063|505143178 513344465|Armstrong,Dolliver,Estherville,Gruver,Ringsted,Wallingford
19065|5060655626481 521354142476466697175|Arlington,Clermont,Elgin,Fayette,Hawkeye,Maynard,Oelwein,Oran,Randalia,Saint Lucas,Wadena,Waucoma,West Union,Westgate
19067|50435586871 506162053|Charles City,Colwell,Floyd,Marble Rock,Nora Springs,Rockford,Rudd
19069|50041 50227 504202731415275 50633|Alexander,Bradford,Chapin,Coulter,Geneva,Hampton,Latimer,Popejoy,Sheffield
19071|516394045484950525354|Farragut,Hamburg,Imogene,Percival,Randolph,Riverton,Sidney,Tabor,Thurman
19073|500505964 5010729 5021735 51462|Churdan,Cooper,Dana,Grand Junction,Jefferson,Paton,Rippey,Scranton
19075|506092124384257697380|Beaman,Conrad,Dike,Grundy Center,Holland,Morrison,Reinbeck,Stout,Wellsburg
19077|500262948 501152864 502165077|Bagley,Bayard,Casey,Guthrie Center,Jamaica,Menlo,Panora,Stuart,Yale
19079|5003475 5013032 50231464971 50595|Blairsburg,Ellsworth,Jewell,Kamrar,Randall,Stanhope,Stratford,Webster City,Williams
19081|5042330323839474984|Britt,Corwith,Crystal Lake,Garner,Goodell,Kanawha,Klemme,Woden
19083|5000643 501022226 5020630585969 506012772|Ackley,Alden,Buckeye,Eldora,Garden City,Gifford,Hubbard,Iowa Falls,New Providence,Radcliffe,Steamboat Rock,Union,Whitten
19085|51529454650555657636479|Dunlap,Little Sioux,Logan,Magnolia,Missouri Valley,Modale,Mondamin,Persia,Pisgah,Woodbine
19087|52630414244454749525459|Hillsboro,Mount Pleasant,Mount Union,New London,Olds,Rome,Salem,Swedesburg,Wayland,Winfield
19089|50628 52134365563|Chester,Cresco,Elma,Lime Springs,Protivin
19091|5051920294145485870778291|Bode,Bradgate,Dakota City,Gilmore City,Hardy,Humboldt,Livermore,Ottosen,Renwick,Rutland,Thor
19093|510062025 5143145|Arthur,Battle Creek,Galva,Holstein,Ida Grove
19095|5220304203651 5230107081625344761|Amana*2,Conroy,Homestead,Ladora,Marengo,Middle Amana,Millersburg,North English,Parnell,South Amana,Victor,Williamsburg
19097|5203031546064697071747579 52207 52309|Andrew,Baldwin,Bellevue,La Motte,Maquoketa,Miles,Monmouth,Preston,Sabula,Saint Donatus,Spragueville,Springbrook,Zwingle
19099|5002854 501273537536870 50208283251|Baxter,Colfax,Ira,Kellogg,Killduff,Lynnville,Mingo,Monroe,Newton,Prairie City,Reasnor,Sully
19101|5253356576780 52635|Fairfield*2,Batavia,Libertyville,Lockridge,Packwood
19103|5223540414243444546 523171922333840 52755|Iowa City*6,Coralville,Hills,Lone Tree,North Liberty,Oakdale,Oxford,Solon,Swisher,Tiffin
19105|522051252 52305101220212362|Anamosa,Center Junction,Langworthy,Martelle,Monticello,Morley,Olin,Onslow,Oxford Junction,Wyoming
19107|5010436 5025568 5223148 5233555 52550626368768591|Delta,Gibson,Harper,Hayesville,Hedrick,Keota,Keswick,Martinsburg,Ollie,Richland,Sigourney,South English,Thornburg,Webster,What Cheer
19109|504518083 505111722395659609098|Algona,Bancroft,Burt,Fenton,Lakota,Ledyard,Lone Rock,Lu Verne,Swea City,Titonka,Wesley,Whittemore
19111|5261924252731323948565758|Argyle,Denmark,Donnellson,Fort Madison,Houghton,Keokuk,Montrose,Pilot Grove,Saint Paul,West Point,Wever
19113|522021314181927283353 523021424283641445052 5240102030405060708091011979899|Cedar Rapids*14,Alburnett,Center Point,Central City,Coggon,Ely,Fairfax,Hiawatha,Lisbon,Marion,Mount Vernon,Palo,Prairieburg,Robins,Springville,Toddville,Troy Mills,Viola,Walker
19115|526404653 52737385254|Columbus City,Columbus Junction,Grandview,Letts,Morning Sun,Oakville,Wapello
19117|5004968 50151 5023872|Chariton,Derby,Lucas,Russell,Williamson
19119|5123035374041424346|Alvord,Doon,George,Inwood,Larchwood,Lester,Little Rock,Rock Rapids
19121|5003372 50155 5021822405773|Bevington,Earlham,Macksburg,Patterson,Peru,Saint Charles,Truro,Winterset
19123|50027 50143 50207 525344361778695|Barnes City,Beacon,Cedar,Fremont,Leighton,New Sharon,Oskaloosa,Rose Hill,University Park
19125|500445762 50116193863 5021419255256|Melcher Dallas*2,Bussey,Columbia,Hamilton,Harvey,Knoxville,Otley,Pella,Pleasantville,Swan,Tracy
19127|500055178 50106204142485862 502343947|Albion,Clemons,Ferguson,Gilman,Haverhill,Laurel,Le Grand,Liscomb,Marshalltown,Melbourne,Rhodes,Saint Anthony,State Center
19129|5153334404151546171|Emerson,Glenwood,Hastings,Henderson,Malvern,Mineola,Pacific Junction,Silver City
19131|504265455606166727681|Carpenter,Little Cedar,Mc Intire,Orchard,Osage,Riceville,Saint Ansgar,Stacyville,Toeterville
19133|510103440516063 515235872|Blencoe,Castana,Mapleton,Moorhead,Onawa,Rodney,Soldier,Ute,Whiting
19135|50150 5253169|Albia,Lovilia,Melrose
19137|5084764 51532667391|Red Oak*2,Elliott,Grant,Stanton,Villisca
19139|52720394959606166697678|Atalissa,Conesville,Fruitland,Montpelier,Moscow,Muscatine,Nichols,Stockton,West Liberty,Wilton
19141|510094658 51201314548 51346|Archer,Calumet,Hartley,Paullina,Primghar,Sanborn,Sheldon,Sutherland
19143|5123249 513455054|Ashton,Harris,Melvin,Ocheyedan,Sibley
19145|516010203303132363738475156|Shenandoah*3,Blanchard,Braddyville,Clarinda,Coin,College Springs,Essex,Northboro,Shambaugh,Yorktown
19147|505152728366297 5134258|Ayrshire,Curlew,Cylinder,Emmetsburg,Graettinger,Mallard,Ruthven,West Bend
19149|510010824283138455062|Akron,Brunsville,Hinton,Kingsley,Le Mars,Merrill,Oyens,Remsen,Westfield
19151|5054046547173748193|Fonda,Havelock,Laurens,Palmer,Plover,Pocahontas,Rolfe,Varina
19153|50007092123323573 50109113169 50226374365 5030102030405060708091011121314151617181920212224252728293031323334353639404759606162636467686980819192939495969798 509364047508081|Des Moines*56,Urbandale*3,Ankeny*2,West Des Moines*2,Alleman,Altoona,Berwick,Bondurant,Clive,Elkhart,Granger,Grimes,Johnston,Mitchellville,Pleasant Hill,Polk City,Runnells,Sheldahl,Windsor Heights
19155|5150102031021252636424849535960757677|Council Bluffs*3,Avoca,Carson,Carter Lake,Crescent,Hancock,Honey Creek,Macedonia,Mc Clelland,Minden,Neola,Oakland,Treynor,Underwood,Walnut
19157|501125771 50242 52211212232|Brooklyn,Deep River,Grinnell,Guernsey,Hartwick,Malcom,Montezuma,Searsboro
19159|50074 50133 5083545546063|Benton,Diagonal,Ellston,Kellerton,Mount Ayr,Redding,Tingley
19161|50535616783 51053 51433505866|Auburn,Early,Lake View,Lytton,Nemaha,Odebolt,Sac City,Schaller,Wall Lake
19163|52722262845464853565865676873 528010203040506070809|Davenport*9,Bettendorf,Blue Grass,Buffalo,Dixon,Donahue,Eldridge,Le Claire,Long Grove,Mc Causland,New Liberty,Pleasant Valley,Princeton,Walcott
19165|5144647 515273031376265707893|Harlan*2,Defiance,Earling,Elk Horn,Irwin,Kirkman,Panama,Portsmouth,Shelby,Westphalia
19167|51003112223273641 512343839444750|Alton,Boyden,Chatsworth,Granville,Hawarden,Hospers,Hull,Ireton,Matlock,Maurice,Orange City,Rock Valley,Sioux Center
19169|5001011121314465556 5010524345461 5020136444878|Ames*5,Cambridge,Collins,Colo,Gilbert,Huxley,Kelley,Maxwell,Mc Callsburg,Nevada,Roland,Slater,Story City,Zearing
19171|50173 5061232355275 52215172425 523394248|Buckingham,Chelsea,Clutier,Dysart,Elberon,Garwin,Gladbrook,Lincoln,Montour,Tama,Toledo,Traer,Vining
19173|508333640485162 51646|Bedford,Blockton,Clearfield,Gravity,Lenox,New Market,Sharpsburg
19175|50149 50254 5080130314261|Afton,Arispe,Creston,Cromwell,Lorimor,Shannon City,Thayer
19177|52535425165707388 526202651|Birmingham,Bonaparte,Cantril,Douds,Farmington,Keosauqua,Milton,Mount Sterling,Selma,Stockport
19179|52501303648535466|Agency,Blakesburg,Chillicothe,Eddyville,Eldon,Kirkville,Ottumwa
19181|500014761 501182539456066 50210112941|Ackworth,Carlisle,Cumming,Hartford,Indianola,Lacona,Liberty Center,Martensdale,Milo,New Virginia,Norwalk,Prole,Saint Marys
19183|5220147 52327535659 52540 52621|Ainsworth,Brighton,Crawfordsville,Kalona,Riverside,Washington,Wellman,West Chester
19185|500085260 501234765 5258390|Allerton,Clio,Corydon,Humeston,Lineville,Millerton,Promise City,Seymour
19187|5050116182123243032434457666994|Badger,Barnum,Burnside,Callender,Clare,Dayton,Duncombe,Fort Dodge,Gowrie,Harcourt,Lehigh,Moorland,Otho,Vincent
19189|50424365053657378|Buffalo Center,Forest City,Lake Mills,Leland,Rake,Scarville,Thompson
19191|5210132334449616568|Calmar,Castalia,Decorah,Fort Atkinson,Highlandville,Ossian,Ridgeway,Spillville
19193|510040715161819263039444852545556 511010203040506080911|Sioux City*9,Anthon,Bronson,Climbing Hill,Correctionville,Cushing,Danbury,Hornick,Lawton,Moville,Oto,Pierson,Salix,Sergeant Bluff,Sloan,Smithland
19195|50434404446485659|Fertile,Grafton,Hanlontown,Joice,Kensett,Manly,Northwood
19197|50071 50101 5042170 5052526334299|Clarion*2,Belmond,Dows,Eagle Grove,Galt,Goldfield,Rowan,Woolstock
20001|66732424849515572|Elsmore,Gas,Humboldt,Iola,La Harpe,Moran,Savonburg
20003|660153233399193|Colony,Garnett,Greeley,Kincaid,Welda,Westphalia
20005|660021623415877|Atchison,Cummings,Effingham,Lancaster,Muscotah,Potter
20007|6705761657071 671043843|Hardtner,Hazelton,Isabel,Kiowa,Lake City,Medicine Lodge,Sharon,Sun City
20009|67511252630446467|Albert,Claflin,Ellinwood,Great Bend,Hoisington,Olmitz,Pawnee Rock
20011|66701163841546979|Bronson,Fort Scott,Fulton,Garland,Mapleton,Redfield,Uniontown
20013|66094 66424253439 665152732|Everest,Fairview,Hiawatha,Horton,Morrill,Powhattan,Robinson,White Cloud
20015|66842 670021012173941427274 6712332334454|Andover,Augusta,Beaumont,Benton,Cassoday,Douglass,El Dorado,Elbing,Latham,Leon,Potwin,Rosalia,Rose Hill,Towanda,Whitewater
20017|6684345506269|Cedar Point,Cottonwood Falls,Elmdale,Matfield Green,Strong City
20019|67024 67334556061|Cedar Vale,Chautauqua,Niotaze,Peru,Sedan
20021|667132528397073788182|Baxter Springs,Columbus,Crestline,Galena,Riverton,Scammon,Treece,Weir,West Mineral
20023|6773156|Bird City,Saint Francis
20025|678314065|Ashland,Englewood,Minneola
20027|6743247586887|Clay Center,Green,Longford,Morganville,Wakefield
20029|669013848 674174566|Aurora,Clyde,Concordia,Glasco,Jamestown,Miltonvale
20031|6683952565771|Burlington,Gridley,Le Roy,Lebo,Waverly
20033|67029 6712755|Coldwater,Protection,Wilmore
20035|6700508192338 67102314656|Arkansas City,Atlanta,Burden,Cambridge,Dexter,Maple City,Rock,Udall,Winfield
20037|66711122434354346535660626380|Arcadia,Arma,Cherokee,Farlington,Franklin,Frontenac,Girard,Hepler,Mc Cune,Mulberry,Opolis,Pittsburg,Walnut
20039|676354353 67749|Dresden,Jennings,Norcatur,Oberlin
20041|6741031414951808292|Abilene,Chapman,Enterprise,Herington,Hope,Solomon,Talmage,Woodbine
20043|660081724358790|Bendena,Denton,Elwood,Highland,Troy,Wathena
20045|6600625444546474950|Lawrence*5,Baldwin City,Eudora,Lecompton
20047|67519475263|Belpre,Kinsley,Lewis,Offerle
20049|66759 6734546495253|Elk Falls,Grenola,Howard,Longton,Moline,New Albany
20051|67601273760677174|Catharine,Ellis,Hays,Pfeifer,Schoenchen,Victoria,Walker
20053|6743950545990|Ellsworth,Holyrood,Kanopolis,Lorraine,Wilson
20055|678465168|Garden City,Holcomb,Pierceville
20057|678013442437682|Bucklin,Dodge City,Ford,Fort Dodge,Spearville,Wright
20059|6604267767879809295|Lane,Ottawa,Pomona,Princeton,Rantoul,Richmond,Wellsville,Williamsburg
20061|6644142 66514|Fort Riley,Junction City,Milford
20063|6773637385152|Gove,Grainfield,Grinnell,Park,Quinter
20065|67625425059|Bogue,Hill City,Morland,Penokee
20067|67880|Ulysses
20069|6783537415367|Cimarron,Copeland,Ensign,Ingalls,Montezuma
20071|67879|Tribune
20073|6685355606370 6704547 6712237|Eureka,Fall River,Hamilton,Lamont,Madison,Neal,Piedmont,Severy,Virgil
20075|678365778|Coolidge,Kendall,Syracuse
20077|670030918364958 67150|Anthony,Attica,Bluff City,Danville,Freeport,Harper,Waldron
20079|670205662 67114173551|Burrton,Halstead,Hesston,Newton,North Newton,Sedgwick,Walton
20081|6787077|Satanta,Sublette
20083|6784954|Hanston,Jetmore
20085|6641618193640 66509164052|Circleville,Delia,Denison,Holton,Hoyt,Mayetta,Netawaka,Soldier,Whiting
20087|66054606670738897 66429 66512|Grantville,Mc Louth,Meriden,Nortonville,Oskaloosa,Ozawkie,Perry,Valley Falls,Winchester
20089|66936414249566370|Burr Oak,Esbon,Formoso,Jewell,Mankato,Randall,Webber
20091|660131819213031516162638385 6620102030405060708091011121314151617181920212223242526275051767982838586|Overland Park*13,Lenexa*7,Shawnee*6,Mission*4,Olathe*4,Leawood*3,Bucyrus,Clearview City,De Soto,Edgerton,Gardner,New Century,Prairie Village,Shawnee Mission,Spring Hill,Stilwell
20093|6783860|Deerfield,Lakin
20095|6703568 6711112184259|Cunningham,Kingman,Murdock,Nashville,Norwich,Spivey,Zenda
20097|6705459 67109|Greensburg,Haviland,Mullinville
20099|6733032364142545657|Altamont,Bartlett,Chetopa,Dennis,Edna,Mound Valley,Oswego,Parsons
20101|6783950|Dighton,Healy
20103|66007202743485286|Basehor,Easton,Fort Leavenworth,Lansing,Leavenworth,Linwood,Tonganoxie
20105|67418235581|Barnard,Beverly,Lincoln,Sylvan Grove
20107|660101440567275 66767|Blue Mound,Centerville,La Cygne,Mound City,Parker,Pleasanton,Prescott
20109|677474864|Monument,Oakley,Winona
20111|6680130333554646568|Admire,Allen,Americus,Emporia,Hartford,Neosho Rapids,Olpe,Reading
20113|67107 67428435660647691 67546|Canton,Galva,Inman,Lindsborg,Marquette,Mcpherson,Moundridge,Roxbury,Windom
20115|668405158596166 670536373 674387583|Burns,Durham,Florence,Goessel,Hillsboro,Lehigh,Lincolnville,Lost Springs,Marion,Peabody,Ramona,Tampa
20117|664030611122738 6650818414448|Axtell,Beattie,Blue Rapids,Bremen,Frankfort,Home,Marysville,Oketo,Summerfield,Vermillion,Waterville
20119|678446469|Fowler,Meade,Plains
20121|6602636536471|Fontana,Hillsdale,Louisburg,Osawatomie,Paola
20123|674203046527885|Beloit,Cawker City,Glen Elder,Hunter,Simpson,Tipton
20125|67301333537404447516364|Caney,Cherryvale,Coffeyville,Dearing,Elk City,Havana,Independence,Liberty,Sycamore,Tyro
20127|6683846497273|Burdick,Council Grove,Dwight,White City,Wilsey
20129|679505354|Elkhart,Richfield,Rolla
20131|6640408151728 66522343850|Baileyville,Bern,Centralia,Corning,Goff,Oneida,Sabetha,Seneca,Wetmore
20133|667203340717576|Chanute,Erie,Galesburg,Saint Paul,Stark,Thayer
20135|67515161821607284|Arnold,Bazine,Beeler,Brownell,Ness City,Ransom,Utica
20137|67622294554|Almena,Clayton,Lenora,Norton
20139|664131451 665102324283743|Burlingame,Carbondale,Lyndon,Melvern,Osage City,Overbrook,Quenemo,Scranton,Vassar
20141|674377374 6762351|Alton,Downs,Natoma,Osborne,Portis
20143|67422366784|Bennington,Delphos,Minneapolis,Tescott
20145|67523295074|Burdett,Garfield,Larned,Rozel
20147|67621394446476164|Agra,Glade,Kirwin,Logan,Long Island,Phillipsburg,Prairie View
20149|66407222632 665202135364749|Belvue,Emmett,Fostoria,Havensville,Olsburg,Onaga,Saint George,Saint Marys,Wamego,Westmoreland
20151|670212866 6712434|Byers,Coats,Iuka,Pratt,Sawyer
20153|67730394445|Atwood,Herndon,Ludell,Mc Donald
20155|675010204051014224361666870818385|Hutchinson*3,Abbyville,Arlington,Buhler,Haven,Nickerson,Partridge,Plevna,Pretty Prairie,South Hutchinson,Sylvia,Turon,Yoder
20157|669303539405960616466|Agenda,Belleville,Courtland,Cuba,Munden,Narka,Norway,Republic,Scandia
20159|674274457 6751224547379|Alden,Bushton,Chase,Geneseo,Little River,Lyons,Raymond,Sterling
20161|66449 66502030506173154|Manhattan*4,Leonardville,Ogden,Randolph,Riley
20163|6763257636975|Damar,Palco,Plainville,Stockton,Woodston
20165|6751320485356596575|Alexander,Bison,La Crosse,Liebenthal,Mc Cracken,Nekoma,Otis,Rush Center
20167|6762634404849586573|Bunker Hill,Dorrance,Gorham,Lucas,Luray,Paradise,Russell,Waldo
20169|67401021625424870|Salina*2,Assaria,Brookville,Falun,Gypsum,New Cambria
20171|67871|Scott City
20173|6700116252630375052556067 6710108104749 672010203040506070809101112131415161718192021232627283032356075767778|Wichita*32,Andale,Bentley,Cheney,Clearwater,Colwich,Derby,Garden Plain,Goddard,Greenwich,Haysville,Kechi,Maize,Mcconnell AFB,Mount Hope,Mulvane,Valley Center,Viola
20175|67859 6790105|Liberal*2,Kismet
20177|664020920 66533394246 666010304050607080910111214151617181920212224252628293637424752536775839299|Topeka*36,Auburn,Berryton,Dover,Rossville,Silver Lake,Tecumseh,Wakarusa
20179|6774057|Hoxie,Selden
20181|677333541|Edson,Goodland,Kanorado
20183|66932515267 6762838|Athol,Cedar,Gaylord,Kensington,Lebanon,Smith Center
20185|67545577678|Hudson,Macksville,St John,Stafford
20187|6785562|Johnson,Manter
20189|6795152|Hugoton,Moscow
20191|6700413223151 67103050619204052|Argonia,Belle Plaine,Caldwell,Conway Springs,Geuda Springs,Mayfield,Milan,Milton,Oxford,Peck,South Haven,Wellington
20193|6770132344353|Brewster,Colby,Gem,Levant,Rexford
20195|676315672|Collyer,Ogallah,Wakeeney
20197|664012331 665010726 66834|Alma,Alta Vista,Eskridge,Harveyville,Maple Hill,Mc Farland,Paxico
20199|677586162|Sharon Springs,Wallace,Weskan
20201|6693337434445465355586268|Barnes,Clifton,Greenleaf,Haddam,Hanover,Hollenberg,Linn,Mahaska,Morrowville,Palmer,Washington
20203|6786163|Leoti,Marienthal
20205|6671014173657|Altoona,Benedict,Buffalo,Fredonia,Neodesha
20207|66758617783|Neosho Falls,Piqua,Toronto,Yates Center
20209|66012 66101020304050609101112131517181960|Kansas City*15,Bonner Springs,Edwardsville
21001|427152028414253|Breeding,Cane Valley,Columbia,Glens Fork,Gradyville,Knifley
21003|421205364|Adolphus,Holland,Scottsville
21005|40342|Lawrenceburg
21007|4202224566087|Bandana,Barlow,La Center,Lovelaceville,Wickliffe
21009|421232730314142525660|Glasgow*2,Austin,Cave City,Eighty Eight,Etoile,Hiseville,Lucas,Park City
21011|403345860667174|Hope,Olympia,Owingsville,Preston,Salt Lick,Sharpsburg
21013|408134556 40902395558657788|Arjay,Calvin,Fourmile,Hulen,Ingram,Kettle Island,Middlesboro,Miracle,Pineville,Stoney Fork
21015|4100522424880919294|Florence*2,Burlington,Hebron,Petersburg,Union,Verona,Walton
21017|40348576162|Paris*2,Millersburg,North Middletown
21019|411010205142968|Ashland*4,Catlettsburg,Rush
21021|404222340526468|Danville*2,Junction City,Mitchellsburg,Parksville,Perryville
21023|4100204434461|Augusta,Brooksville,Foster,Germantown,Milford
21025|41310173948668590|Bays,Clayhole,Jackson,Lost Creek,Rousseau,Vancleve,Whick
21027|40111154043444546525370717678|Cloverport,Custer,Garfield,Hardinsburg,Harned,Hudson,Irvington,Mc Daniels,Mc Quady,Stephensport,Union Star,Webster,Westview
21029|40047 4010910295065|Brooks,Clermont,Hillview,Lebanon Junction,Mount Washington,Shepherdsville
21031|4220119526173758788|Aberdeen,Dunbar,Jetson,Morgantown,Rochester,Roundhill,Welchs Creek,Woodbury
21033|4241145|Fredonia,Princeton
21035|420203649547176|Almo,Dexter,Hazel,Kirksey,Murray,New Concord
21037|4100107597172737475768599|Newport*4,Alexandria,Bellevue,California,Dayton,Fort Thomas,Melbourne,Silver Grove
21039|42021233570|Arlington,Bardwell,Cunningham,Milburn
21041|410084583|Carrollton,Ghent,Sanders
21043|4112832424346647381|Carter,Denton,Grahn,Grayson,Hitchins,Olive Hill,Soldier,Willard
21045|425162839416566|Bethelridge,Dunnville,Liberty,Middleburg,Windsor,Yosemite
21047|42215172332364041546266|Hopkinsville*2,Cerulean,Crofton,Fort Campbell,Gracey,Herndon,La Fayette,Oak Grove,Pembroke
21049|4039192|Winchester*2
21051|40913143132414451627283|Beverly,Big Creek,Eriline,Fall Rock,Garrard,Goose Rock,Hima,Manchester,Oneida,Sextons Creek
21053|42602|Albany
21055|42033376484|Crayne,Dycusburg,Marion,Tolu
21057|427173159|Burkesville,Dubre,Marrowbone
21059|4230102030455566675767778|Owensboro*4,Maceo,Maple Mount,Philpot,Stanley,Utica,West Louisville,Whitesville
21061|42163 42207105985|Bee Spring,Brownsville,Mammoth Cave,Rocky Hill,Sweeden
21063|4114971|Isonville,Sandy Hook
21065|40336 4047295|Irvine,Ravenna,Winston
21067|405020304050607080910111213141516172223242633364446505574757677787980818283889198|Lexington*39
21069|41037394149658193|Elizaville,Ewing,Flemingsburg,Hillsboro,Muses Mills,Plummers Landing,Wallingford
21071|41216 4160102030405060712151619212230313536404245474950515355596063666769|Allen,Auxier,Banner,Beaver,Betsy Layne,Bevinsville,Blue River,Bypro,Dana,David,Drift,Dwale,East Point,Eastern,Garrett,Grethel,Harold,Hi Hat,Hueysville,Ivel,Langley,Martin,Mc Dowell,Melvin,Minnie,Prestonsburg,Printer,Stanville,Teaberry,Tram,Wayland,Weeksbury,Wheelwright
21073|406010203041819202122|Frankfort*9
21075|4204150|Fulton,Hickman
21077|410468695|Glencoe,Sparta,Warsaw
21079|40410444661|Lancaster*2,Bryantsville,Paint Lick
21081|410103035525497|Corinth,Crittenden,Dry Ridge,Jonesville,Mason,Williamstown
21083|420273940516163666979828588|Boaz,Fancy Farm,Farmington,Hickory,Lowes,Lynnville,Mayfield,Melber,Sedalia,Symsonia,Water Valley,Wingo
21085|40119 427122126545562|Leitchfield*2,Big Clifty,Caneyville,Clarkson,Falls Of Rough,Millwood
21087|427436482|Greensburg,Mount Sherman,Summersville
21089|41121394469747583|Argillite,Flatwoods,Greenup,Russell,South Portsmouth,South Shore,Worthington
21091|42348516468|Hawesville*2,Lewisport,Reynolds Station
21093|40121225960627577 4270102243240768488|Elizabethtown*2,Fort Knox*2,Radcliff*2,Cecilia,Eastview,Glendale,Rineyville,Sonora,Upton,Vine Grove,West Point,White Mills
21095|4080106071015181920232428293031434749545563657073 4092764|Ages Brookside,Baxter,Benham,Bledsoe,Cawood,Closplint,Coalgood,Coldiron,Cranks,Cumberland,Dayhoit,Evarts,Grays Knob,Gulston,Harlan,Holmes Mill,Kenvir,Lejunior,Loyall,Lynch,Mary Alice,Pathfork,Putney,Totz,Wallins Creek
21097|4100331|Berry,Cynthiana
21099|42713222946495765|Bonnieville,Canmer,Cub Run,Hardyville,Horse Cave,Magnolia,Munfordville
21101|42334 4240206192051525758|Henderson*2,Baskett,Corydon,Curdsville,Reed,Robards,Smith Mills,Spottsville
21103|4000711193650555758687075|Bethlehem,Campbellsburg,Eminence,Lockport,New Castle,Pendleton,Pleasureville,Port Royal,Smithfield,Sulphur,Turners Station
21105|4203132|Clinton,Columbus
21107|42408101331364041425364|Dawson Springs,Earlington,Hanson,Madisonville,Manitou,Mortons Gap,Nebo,Nortonville,Saint Charles,White Plains
21109|40402053447818688|Annville,Bighill,Gray Hawk,Mc Kee,Sandgap,Tyner,Waneta
21111|400182325274159 40118 402010203040506070809101112131415161718192021222324252829313233414243455051525355565758596166686970728081828385878990919293949596979899|Louisville*66,Eastwood,Fairdale,Fisherville,Glenview,Harrods Creek,Masonic Home,Prospect
21113|40339405690|Nicholasville*2,Keene,Wilmore
21115|4120419222634384054555657606365687174|Boons Camp,Flatgap,Hagerhill,Keaton,Meally,Oil Springs,Paintsville,River,Sitka,Staffordsville,Stambaugh,Thelma,Tutor Key,Van Lear,West Van Lear,Williamsport,Wittensville
21117|4101112141516171819515363|Covington*5,Erlanger,Ft Mitchell,Independence,Kenton,Latonia,Morning View
21119|41643 4172540435972 41817222831343639434447596162|Carrie,Dema,Emmalena,Fisty,Garner,Hindman,Kite,Lackey,Leburn,Littcarr,Mallie,Mousie,Pine Top,Pippa Passes,Raven,Redfox,Sassafras,Topmost,Vest
21121|4073471 409030615212330354346495382959799|Artemus,Barbourville,Bimble,Bryants Store,Cannon,Dewitt,Flat Lick,Girdler,Gray,Green Road,Heidrick,Hinkle,Scalf,Trosper,Walker,Woodbine,Woollum
21123|4271648|Buffalo,Hodgenville
21125|40724293740414243444555|London*5,Bush,East Bernstadt,Keavy,Lily,Pittsburg
21127|41124596080 41201303264|Adams,Blaine,Louisa,Lowmansville,Martha,Mazie,Ulysses,Webbville
21129|41307113347626897|Athol,Beattyville,Heidelberg,Lone,Primrose,Saint Helens,Zoe
21131|408030816274044586874 40979 4171449626466757677|Asher,Bear Branch,Big Laurel,Chappell,Essie,Helton,Hoskinston,Hyden,Mozelle,Roark,Sizerock,Smilax,Stinnett,Thousandsticks,Warbranch,Wendover,Wooton,Yeaddiss
21133|4082662 4151737 4180410121519212425263233353738404548495558|Blackey,Burdine,Cromona,Deane,Eolia,Ermine,Gordon,Hallie,Isom,Jackhorn,Jenkins,Jeremiah,Letcher,Linefork,Mayking,Mc Roberts,Millstone,Neon,Partridge,Premium,Roxana,Seco,Thornton,Whitesburg
21135|4113541667989|Emerson,Garrison,Quincy,Tollesboro,Vanceburg
21137|404193742488489|Crab Orchard,Hustonville,Kings Mountain,Mc Kinney,Stanford,Waynesburg
21139|42028454758788183|Burna,Grand Rivers,Hampton,Ledbetter,Salem,Smithland,Tiline
21141|422020656657683|Adairville,Auburn,Lewisburg,Olmstead,Russellville,South Union
21143|4203855|Eddyville,Kuttawa
21145|4200102035386|Paducah*3,Kevil,West Paducah
21147|42631343538474953|Marshes Siding,Parkers Lake,Pine Knot,Revelo,Stearns,Strunk,Whitley City
21149|423222750527172|Beech Grove,Calhoun,Island,Livermore,Rumsey,Sacramento
21151|40385 40403047576|Berea*2,Richmond*2,Waco
21153|41426336465 41632|Falcon,Gapville,Gunlock,Royalton,Salyersville
21155|40009333749606263 40328|Bradfordsville,Gravel Switch,Lebanon,Loretto,Nerinx,Raywick,Saint Francis,Saint Mary
21157|42025294448|Benton,Calvert City,Gilbertsville,Hardin
21159|41203142431506267|Beauty,Debord,Inez,Lovely,Pilgrim,Tomahawk,Warfield
21161|4103455566296|Dover,Mayslick,Maysville,Minerva,Washington
21163|40104081742555761|Battletown,Brandenburg,Ekron,Guston,Muldraugh,Payneville,Rhodelia
21165|40316224687|Denniston,Frenchburg,Means,Wellington
21167|403103072|Burgin,Harrodsburg,Salvisa
21169|42124295466 42214|Beaumont,Center,Edmonton,Knob Lick,Summer Shade
21171|4213340515767|Fountain Run,Gamaliel,Hestand,Mount Hermon,Tompkinsville
21173|4033753|Jeffersonville,Mount Sterling
21175|41352 4140813212551597277|Cannel City,Crockett,Elkfork,Ezel,Malone,Mize,Ophir,West Liberty,Wrigley
21177|42321232425263032373944456774|Beech Creek,Beechmont,Belton,Bremen,Browder,Central City,Cleaton,Drakesboro,Dunmor,Graham,Greenville,Powderly,South Carrollton
21179|4000408121320485152 40107|Bardstown,Bloomfield,Boston,Chaplin,Coxs Creek,Fairfield,Nazareth,New Haven,New Hope
21181|4031150|Carlisle,Moorefield
21183|4232028333843474954616970|Beaver Dam,Centertown,Cromwell,Dundee,Fordsville,Hartford,Horse Branch,Mc Henry,Olaton,Rockport,Rosine
21185|40010142631325677|La Grange*2,Buckner,Crestwood,Goshen,Pewee Valley,Westport
21187|403555963 41098|New Liberty,Owenton,Perry Park,Worthville
21189|4131438516486|Booneville,Island City,Mistletoe,Ricetown,Vincent
21191|410063340|Butler,De Mossville,Falmouth
21193|40981 41367 417010212131921222327293135363945464751546063737478|Hazard*2,Ary,Avawam,Bonnyman,Buckhorn,Bulan,Busy,Chavies,Combs,Cornettsville,Delphia,Dice,Dwarf,Gays Creek,Happy,Hardburly,Jeff,Krypton,Rowdy,Saul,Scuddy,Slemp,Vicco,Viper,Yerkes
21195|4150102031213141920222426272831343538394042434447484953545557585960616263646667687172|Pikeville*2,Ashcamp,Belcher,Belfry,Canada,Dorton,Elkhorn City,Fedscreek,Fords Branch,Forest Hills,Freeburn,Hardy,Hellier,Huddy,Jonancy,Kimper,Lick Creek,Lookout,Majestic,Mc Andrews,Mc Carr,Mouthcard,Myra,Phelps,Phyllis,Pinsonfork,Raccoon,Ransom,Regina,Robinson Creek,Rockhouse,Shelbiana,Shelby Gap,Sidney,South Williamson,Steele,Stone,Stopover,Varney,Virgie
21197|403127680|Clay City,Slade,Stanton
21199|4250102031819334453586467|Somerset*3,Bronston,Burnside,Eubank,Ferguson,Nancy,Science Hill,Tateville,West Somerset
21201|41064|Mount Olivet
21203|404094556607392|Brodhead,Livingston,Mount Vernon,Orlando,Renfro Valley,Wildie
21205|40313171951|Clearfield,Elliottville,Farmers,Morehead
21207|4262942|Jamestown,Russell Springs
21209|403247079|Georgetown,Sadieville,Stamping Ground
21211|400032265666776|Shelbyville*2,Bagdad,Finchville,Simpsonville,Waddy
21213|4213435|Franklin*2
21215|4004671|Mount Eden,Taylorsville
21217|42718193358|Campbellsville*2,Elk Horn,Mannsville
21219|42204162021348086|Allensville,Clifty,Elkton,Fairview,Guthrie,Sharon Grove,Trenton
21221|42211|Cadiz
21223|4000645|Bedford,Milton
21225|4243759606162|Morganfield,Sturgis,Sullivan,Uniontown,Waverly
21227|421010203042228597071 42274|Bowling Green*5,Alvaton,Oakland,Rockfield,Smiths Grove,Woodburn
21229|40040616978|Mackville,Saint Catharine,Springfield,Willisburg
21231|4260333|Alpha,Monticello
21233|4240304094450555663|Blackford,Clay,Dixon,Poole,Providence,Sebree,Slaughters,Wheatcroft
21235|40701023054596369 40940|Corbin*2,Emlyn,Frakes,Nevisdale,Rockholds,Siler,Williamsburg
21237|4130113326065|Bethany,Campton,Hazel Green,Pine Ridge,Rogers
21239|40347838486|Versailles*3,Midway
22001|7051625262731343743565978|Crowley*2,Branch,Church Point,Egan,Estherwood,Evangeline,Iota,Mermentau,Morse,Rayne
22003|7063738444851545558 71463|Dry Creek,Elizabeth,Grant,Kinder,Leblanc,Mittie,Oakdale,Oberlin,Reeves
22005|70346 70707182528343738697478|Gonzales*2,Brittany,Burnside,Darrow,Donaldsonville,Duplessis,Geismar,Prairieville,Saint Amant,Sorrento
22007|703394172909193|Belle Rose,Labadieville,Napoleonville,Paincourtville,Pierre Part,Plattenville
22009|7132022232729313339415051556269|Bordelonville,Bunkie,Center Point,Cottonport,Dupont,Effie,Evergreen,Hamburg,Hessmer,Mansura,Marksville,Moreauville,Plaucheville,Simmesport
22011|706345253576062|Deridder,Longville,Merryville,Ragley,Singer,Sugartown
22013|7100108162845687080|Arcadia,Bienville,Castor,Gibsland,Jamestown,Ringgold,Saline,Taylor
22015|7100637516467 711101112137172|Bossier City*5,Barksdale AFB,Benton,Elm Grove,Haughton,Plain Dealing,Princeton
22017|710040709293343444760616982 7110102030405060708091518192029303334353637384849505152535456616263646566|Shreveport*35,Belcher,Bethany,Blanchard,Gilliam,Greenwood,Hosston,Ida,Keithville,Mooringsport,Oil City,Rodessa,Vivian
22019|706010205060709111215162930334647616364656869|Lake Charles*11,Sulphur*3,Bell City,Dequincy,Hayes,Iowa,Starks,Vinton,Westlake
22021|71415183541|Clarks,Columbia,Grayson,Kelly
22023|70631324345|Cameron,Creole,Grand Chenier,Hackberry
22025|71340436368 7140125|Aimwell,Enterprise,Harrisonburg,Jonesville,Rhinehart,Sicily Island
22027|7100338404879|Athens,Haynesville,Homer,Lisbon,Summerfield
22029|713162634547377|Acme,Clayton,Ferriday,Monterey,Vidalia,Wildsville
22031|710273032464950526378|Frierson,Gloster,Grand Cane,Keatchie,Logansport,Longstreet,Mansfield,Pelican,Stonewall
22033|7070414397091 70801020304050607080910111213141516171819202122232526273133353637737479838491929394959698|Baton Rouge*43,Baker*2,Greenwell Springs,Pride,Zachary
22035|712547686|Lake Providence,Sondheimer,Transylvania
22037|707223048617789|Clinton,Ethel,Jackson,Norwood,Slaughter,Wilson
22039|70515245476808586 71367|Basile,Chataignier,Mamou,Pine Prairie,Reddell,Saint Landry,Turkey Creek,Ville Platte
22041|7121930434995 713243678|Baskin,Chase,Crowville,Fort Necessity,Gilbert,Jigger,Winnsboro,Wisner
22043|714071723325467|Bentley,Colfax,Dry Prong,Georgetown,Montgomery,Pollock
22045|70513445260626369|New Iberia*3,Avery Island,Jeanerette,Loreauville,Lydia
22047|707214057646572768088|Plaquemine*2,Carville,Grosse Tete,Maringouin,Rosedale,Saint Gabriel,Sunshine,White Castle
22049|71226475168|Chatham,Hodge,Jonesboro,Quitman
22051|70001020304050609101133365354555658596062636465677273949697 7012123 70358|Metairie*12,Kenner*5,Gretna*3,Harvey*2,Marrero*2,Westwego*2,Barataria,Grand Isle,Lafitte
22053|7053246498191 7064050|Elton,Fenton,Jennings,Lacassine,Lake Arthur,Roanoke,Welsh
22055|7050001020304050607080918202958839293959698|Lafayette*14,Broussard,Carencro,Duson,Milton,Scott,Youngsville
22057|703010210455455577173747594|Thibodaux*3,Cut Off,Galliano,Gheens,Golden Meadow,Kraemer,Larose,Lockport,Mathews,Raceland
22059|7134271 714657980|Jena,Olla,Trout,Tullos,Urania
22061|71227354570727375|Ruston*3,Choudrant,Dubach,Grambling,Simsboro
22063|7044962 707061126273344548586|Denham Springs*3,Albany,French Settlement,Holden,Livingston,Maurepas,Springfield,Walker,Watson
22065|712338284|Tallulah*2,Delta
22067|712202123295061|Bastrop*2,Bonita,Collinston,Jones,Mer Rouge
22069|710023166 71411141628345052565758686997|Natchitoches*3,Ashland,Campti,Clarence,Cloutierville,Flora,Goldonna,Gorum,Marthaville,Melrose,Natchez,Powhatan,Provencal,Robeline
22071|70112131415161718192224252627282930313940414243454648495051525354565758596061626364656667707274757677787981828384858687899095|New Orleans*63
22073|71201020307080910111213172538408081919294|Monroe*11,West Monroe*3,Calhoun,Eros,Fairbanks,Sterlington,Swartz
22075|70037384041508182839193|Belle Chasse*2,Boothville,Braithwaite,Buras,Empire,Pilottown,Pointe A La Hache,Port Sulphur,Venice
22077|7071532364749525355565960627383|Batchelor,Fordoche,Glynn,Innis,Jarreau,Lakeland,Lettsworth,Livonia,Lottie,Morganza,New Roads,Oscar,Rougon,Ventress
22079|71301020306070915252830464859606165 714050924273031333847485566727785|Alexandria*7,Pineville*3,Ball,Boyce,Cheneyville,Deville,Echo,Elmer,Flatwoods,Forest Hill,Gardner,Glenmora,Hineston,Lecompte,Lena,Libuse,Longleaf,Mora,Otis,Ruby,Sieper,Tioga,Woodworth
22081|7101934|Coushatta,Hall Summit
22083|712183259646979|Archibald,Delhi,Mangham,Oak Ridge,Rayville,Start
22085|71065 7140619262949606286|Belmont,Converse,Fisher,Florien,Many,Negreet,Noble,Pleasant Hill,Zwolle
22087|700324344758592|Chalmette*2,Arabi,Meraux,Saint Bernard,Violet
22089|70030313947577078798087|Ama,Boutte,Des Allemands,Destrehan,Hahnville,Luling,New Sarpy,Norco,Paradis,Saint Rose
22091|7044153|Greensburg,Pine Grove
22093|70052718690 70723436392|Convent,Gramercy,Hester,Lutcher,Paulina,Saint James,Uncle Sam,Vacherie
22095|700495168697684|La Place*2,Edgard,Garyville,Mount Airy,Reserve
22097|70512354150517071778489 70750 71345535658|Opelousas*2,Arnaudville,Eunice,Grand Coteau,Krotz Springs,Lawtell,Lebeau,Leonville,Melville,Morrow,Palmetto,Port Barre,Sunset,Washington
22099|70517192182|Breaux Bridge,Cade,Cecilia,Saint Martinville
22101|7034042808192 7051422233840|Morgan City*2,Amelia,Baldwin,Berwick,Centerville,Charenton,Franklin,Garden City,Patterson
22103|7042031333435374547485257585960616364697071|Slidell*5,Covington*3,Mandeville*3,Abita Springs,Bush,Folsom,Lacombe,Madisonville,Pearl River,Saint Benedict,Sun,Talisheek
22105|7040102030421223642434446515455566566|Hammond*4,Akers,Amite,Fluker,Husser,Independence,Kentwood,Loranger,Natalbany,Ponchatoula,Robert,Roseland,Tangipahoa,Tickfaw
22107|713576675|Newellton,Saint Joseph,Waterproof
22109|70343445253565960616364779597|Houma*4,Bourg,Chauvin,Donner,Dulac,Gibson,Gray,Montegut,Schriever,Theriot
22111|712223441566077|Bernice,Downsville,Farmerville,Lillie,Marion,Spearsville
22113|7051011283342485575|Abbeville*2,Delcambre,Erath,Gueydan,Kaplan,Maurice,Perry
22115|706395659 714033943465961747596|Leesville*2,Anacoco,Evans,Fort Polk,Hornbeck,Kurthwood,New Llano,Pitkin,Rosepine,Simpson,Slagle
22117|704262729385067|Bogalusa*2,Angie,Franklinton,Mount Hermon,Varnado
22119|7101821232439555871727375|Minden*2,Cotton Valley,Cullen,Doyline,Dubberly,Heflin,Sarepta,Shongaloo,Sibley,Springhill
22121|70710192967|Addis,Brusly,Erwinville,Port Allen
22123|7123742536366|Epps,Forest,Kilbourne,Oak Grove,Pioneer
22125|7071275828487|Angola,Saint Francisville,Tunica,Wakefield,Weyanoke
22127|71404102240717383|Atlanta,Calvin,Dodson,Joyce,Saint Maurice,Sikes,Winnfield
23001|042101112222328303640414350525354565863667480828891|Auburn*3,Lewiston*3,Danville,Durham,East Livermore,East Poland,Greene,Leeds,Lisbon,Lisbon Falls,Livermore,Livermore Falls,Mechanic Falls,Minot,North Turner,Poland,Sabattus,Turner,West Minot,West Poland
23003|0447197 047303233343536373839404142434445464750515657586061626364666869727374757679808183858687|Limestone*2,Ashland,Benedicta,Blaine,Bridgewater,Caribou,Clayton Lake,Crouseville,Eagle Lake,Easton,Estcourt Station,Fort Fairfield,Fort Kent,Fort Kent Mills,Frenchville,Grand Isle,Houlton,Island Falls,Madawaska,Mapleton,Mars Hill,Monticello,New Limerick,New Sweden,Oakfield,Orient,Oxbow,Perham,Portage,Presque Isle,Saint Agatha,Saint David,Saint Francis,Sheridan,Sherman,Sinclair,Smyrna Mills,Stockholm,Van Buren,Wallagrass,Washburn,Westfield,Wytopitlock
23005|04003091113151719212429323334383940505557626669707174757778798284859192969798 041010203040506070809101216222324 04260|Portland*9,Freeport*3,Scarborough*2,South Portland*2,Westbrook*2,Bailey Island,Bridgton,Brunswick,Bustins Island,Cape Elizabeth,Casco,Chebeague Island,Cliff Island,Cumberland Center,Cumberland Foreside,East Baldwin,Falmouth,Gorham,Gray,Harpswell,Harrison,Long Island,Naples,New Gloucester,North Bridgton,North Yarmouth,Orrs Island,Peaks Island,Pownal,Raymond,Sebago,Sebago Lake,South Casco,South Freeport,South Windham,Standish,Steep Falls,West Baldwin,Windham,Yarmouth
23007|042253439628594 04936384047555664667082838492|Dryden,East Wilton,Eustis,Farmington,Farmington Falls,Jay,Kingfield,New Sharon,New Vineyard,North Jay,Oquossoc,Phillips,Rangeley,Stratton,Strong,Temple,Weld,West Farmington,Wilton
23009|04408162021317276 046050709121314161724252729343540424446505360626469727374757677798183848593|Castine*2,Aurora,Bar Harbor,Bass Harbor,Bernard,Birch Harbor,Blue Hill,Brooklin,Brooksville,Bucksport,Corea,Cranberry Isles,Deer Isle,East Blue Hill,East Orland,Ellsworth,Franklin,Frenchboro,Gouldsboro,Hancock,Harborside,Hulls Cove,Islesford,Little Deer Isle,Mount Desert,Northeast Harbor,Orland,Penobscot,Prospect Harbor,Salsbury Cove,Sargentville,Seal Cove,Seal Harbor,Sedgwick,Sorrento,Southwest Harbor,Stonington,Sullivan,Sunset,Surry,Swans Island,Winter Harbor
23011|042596584 0433032333638434445464749505152555859606364 0490103101718262735626389|Augusta*5,Waterville*2,Albion,Belgrade,Belgrade Lakes,China Village,Clinton,East Vassalboro,East Winthrop,Farmingdale,Gardiner,Hallowell,Kents Hill,Litchfield,Manchester,Monmouth,Mount Vernon,North Monmouth,North Vassalboro,Oakland,Randolph,Readfield,South China,South Gardiner,Vassalboro,Vienna,Wayne,Windsor,Winthrop
23013|045476374 04645 0484143464751535455565859606162636465|Camden,Cushing,Friendship,Glen Cove,Hope,Isle Au Haut,Matinicus,North Haven,Owls Head,Port Clyde,Rockland,Rockport,South Thomaston,Spruce Head,Tenants Harbor,Thomaston,Union,Vinalhaven,Warren,Washington,West Rockport
23015|04341424853 0453537383941434449515354555658646870717273757678 04852|Alna,Boothbay,Boothbay Harbor,Bremen,Bristol,Chamberlain,Coopers Mills,Damariscotta,Dresden,East Boothbay,Edgecomb,Isle Of Springs,Jefferson,Monhegan,New Harbor,Newcastle,Nobleboro,Pemaquid,Round Pond,South Bristol,Southport,Squirrel Island,Trevett,Waldoboro,Walpole,West Boothbay Harbor,Whitefield,Wiscasset
23017|0401016223741516888 04216171920212426273137385557616768707175768186899092|Andover,Bethel,Brownfield,Bryant Pond,Buckfield,Canton,Center Lovell,Denmark,Dixfield,East Andover,East Dixfield,Fryeburg,Greenwood,Hanover,Hebron,Hiram,Lovell,Mexico,Newry,North Waterford,Norway,Oxford,Paris,Peru,Porter,Roxbury,Rumford,South Paris,Stoneham,Sumner,Waterford,West Bethel,West Paris
23019|044010210111217181922272829303435444849505153555657596061626768697374758788899395 0476577 04928303233395369|Bangor*2,Orono*2,Bradford,Bradley,Brewer,Burlington,Carmel,Charleston,Corinna,Corinth,Dexter,Dixmont,East Millinocket,East Newport,Eddington,Etna,Exeter,Garland,Greenbush,Hampden,Holden,Howland,Hudson,Kenduskeag,Kingman,Lagrange,Lee,Levant,Lincoln,Mattawamkeag,Medway,Milford,Millinocket,Newport,Olamon,Old Town,Orrington,Passadumkeag,Patten,Plymouth,Springfield,Stacyville,Stetson,Stillwater,West Enfield,Winn
23021|044061415264142436364798185|Abbot,Brownville,Brownville Junction,Dover Foxcroft,Greenville,Greenville Junction,Guilford,Milo,Monson,Sangerville,Sebec,Shirley Mills
23023|0400886 04287 04357 0453048626579|Bath,Bowdoin,Bowdoinham,Georgetown,Phippsburg,Richmond,Sebasco Estates,Topsham,Woolwich
23025|04478 04911122023242529374243444550545758616567717576787985|New Portland*2,Anson,Athens,Bingham,Cambridge,Canaan,Caratunk,Detroit,Fairfield,Harmony,Hartland,Hinckley,Jackman,Madison,Norridgewock,North Anson,Palmyra,Pittsfield,Rockwood,Saint Albans,Shawmut,Skowhegan,Smithfield,Solon,West Forks
23027|04354 0443896 048484950 0491521224149515272737481868788|Belfast,Brooks,Burnham,Frankfort,Freedom,Islesboro,Liberty,Lincolnville,Lincolnville Center,Monroe,Morrill,Palermo,Sandy Point,Searsmont,Searsport,Stockton Springs,Thorndike,Troy,Unity,Winterport
23029|044132454909192 0460611192223262830313743484952545557586667687180869194|Addison,Baileyville,Beals,Brookton,Calais,Cherryfield,Columbia Falls,Cutler,Danforth,Dennysville,East Machias,Eastport,Grand Lake Stream,Harrington,Jonesboro,Jonesport,Lambert Lake,Lubec,Machias,Machiasport,Meddybemps,Milbridge,Pembroke,Perry,Princeton,Robbinston,Steuben,Topsfield,Vanceboro,Waite,Wesley,Whiting
23031|0390102030405060708091011 04001020405060714202728304243464748495456616364727376838790939495|Biddeford*2,Acton,Alfred,Bar Mills,Berwick,Biddeford Pool,Buxton,Cape Neddick,Cape Porpoise,Cornish,East Parsonsfield,East Waterboro,Eliot,Hollis Center,Kennebunk,Kennebunkport,Kittery,Kittery Point,Lebanon,Limerick,Limington,Moody,Newfield,North Berwick,North Waterboro,Ocean Park,Ogunquit,Old Orchard Beach,Parsonsfield,Saco,Sanford,Shapleigh,South Berwick,Springvale,Waterboro,Wells,West Kennebunk,West Newfield,York,York Beach,York Harbor
24001|215010203040521242829303239404243455556576062 21766|Cumberland*5,Barton,Corriganville,Eckhart Mines,Ellerslie,Flintstone,Frostburg,Little Orleans,Lonaconing,Luke,Midland,Midlothian,Mount Savage,Oldtown,Pinto,Rawlings,Spring Gap,Westernport
24003|207011124335155586465767879 21012323537545660616276779098 211060813142223404446 2122640 2140102030405091112|Annapolis*8,Glen Burnie*3,Hanover*2,Pasadena*2,Annapolis Junction,Arnold,Churchton,Crofton,Crownsville,Curtis Bay,Davidsonville,Deale,Edgewater,Fort George G Meade,Friendship,Galesville,Gambrills,Gibson Island,Harmans,Harwood,Linthicum Heights,Lothian,Mayo,Millersville,Odenton,Riva,Severn,Severna Park,Shady Side,Tracys Landing,West River
24005|21013202223273031515253577182879293 21105111720283133363952535662 212040809192021223435363741848586|Towson*4,Baldwin,Boring,Brooklandville,Butler,Chase,Cockeysville,Dundalk,Essex,Fork,Fort Howard,Freeland,Glen Arm,Glyndon,Hunt Valley,Hydes,Kingsville,Long Green,Lutherville Timonium,Maryland Line,Middle River,Monkton,Nottingham,Owings Mills,Parkton,Parkville,Perry Hall,Phoenix,Pikesville,Randallstown,Reisterstown,Riderwood,Rosedale,Sparks Glencoe,Sparrows Point,Stevenson,Upper Falls,White Marsh
24009|20610152939577678858889 20714323654|Barstow,Broomes Island,Chesapeake Beach,Dowell,Dunkirk,Huntingtown,Lusby,North Beach,Owings,Port Republic,Prince Frederick,Saint Leonard,Solomons,Sunderland
24011|21609293236394041495560708182838485868788|Ridgely*9,Bethlehem,Denton,Federalsburg,Goldsboro,Greensboro,Henderson,Hillsboro,Marydel,Preston,Templeville
24013|210487488 21102555758 21776848791|Westminster*2,Finksburg,Hampstead,Lineboro,Manchester,New Windsor,Sykesville,Taneytown,Union Bridge,Upperco
24015|2190102030411121314151617181920212230|Elkton*2,Cecilton,Charlestown,Chesapeake City,Childs,Colora,Conowingo,Earleville,Elk Mills,Georgetown,North East,Perry Point,Perryville,Port Deposit,Rising Sun,Warwick
24017|20601020304111216172225323740434546586162647577829395|Waldorf*4,Bel Alton,Benedict,Bryans Road,Bryantown,Charlotte Hall,Cobb Island,Faulkner,Hughesville,Indian Head,Ironsides,Issue,La Plata,Marbury,Mount Victoria,Nanjemoy,Newburg,Pomfret,Port Tobacco,Rock Point,Welcome,White Plains
24019|2161322262731344348596469727577 2183569|Cambridge,Church Creek,Crapo,Crocheron,East New Market,Fishing Creek,Hurlock,Linkwood,Madison,Rhodesdale,Secretary,Taylors Island,Toddville,Vienna,Wingate,Woolford
24021|2170102030405091014161718275455575859626970717374757778808890929398|Frederick*6,Adamstown,Braddock Heights,Brunswick,Buckeystown,Burkittsville,Emmitsburg,Ijamsville,Jefferson,Keymar,Knoxville,Ladiesburg,Libertytown,Middletown,Monrovia,Mount Airy,Myersville,New Market,New Midway,Point Of Rocks,Rocky Ridge,Sabillasville,Thurmont,Tuscarora,Unionville,Walkersville,Woodsboro
24023|215202223313638415061|Accident,Bittinger,Bloomington,Friendsville,Grantsville,Kitzmiller,Mc Henry,Oakland,Swanton
24025|21001050910141517182834404750788485 2113032546061|Bel Air*2,Aberdeen,Aberdeen Proving Ground,Abingdon,Belcamp,Benson,Churchville,Darlington,Edgewood,Fallston,Forest Hill,Gunpowder,Havre De Grace,Jarrettsville,Joppa,Perryman,Pylesville,Street,White Hall,Whiteford
24027|20588 2072359637794 210293641424344454675 211045063 217233738659497|Columbia*3,Ellicott City*3,Clarksville,Cooksville,Dayton,Dhs,Elkridge,Fulton,Glenelg,Glenwood,Highland,Jessup,Lisbon,Marriottsville,Savage,Simpsonville,West Friendship,Woodbine,Woodstock
24029|21610203545505161677890|Chestertown*2,Betterton,Galena,Kennedyville,Massey,Millington,Rock Hall,Still Pond,Worton
24031|2081011121314151617182425273032333738394142474849505152535455575960616266687172747576777879808283848586899192949596979899 209010203040506070810111213141516189397|Silver Spring*16,Bethesda*11,Gaithersburg*9,Rockville*8,Germantown*3,Chevy Chase*2,Kensington*2,Olney*2,Potomac*2,Takoma Park*2,Ashton,Barnesville,Beallsville,Boyds,Brinklow,Brookeville,Burtonsville,Cabin John,Clarksburg,Damascus,Derwood,Dickerson,Garrett Park,Glen Echo,Montgomery Village,Poolesville,Sandy Spring,Spencerville,Suburb Maryland Fac,Washington Grove
24033|2060708132397 20703040506070809101215161718192021222526313537384041424344454647484950525357626869707172737475818283848587889091929799|Bowie*7,Hyattsville*7,Laurel*7,Capitol Heights*5,Upper Marlboro*5,College Park*3,Greenbelt*3,Beltsville*2,District Heights*2,Fort Washington*2,Lanham*2,Oxon Hill*2,Riverdale*2,Southern Md Facility*2,Suitland*2,Temple Hills*2,Accokeek,Andrews Air Force Base,Aquasco,Bladensburg,Brandywine,Brentwood,Cheltenham,Clinton,Glenn Dale,Mount Rainier
24035|216071719232838445657586668|Barclay,Centreville,Chester,Church Hill,Crumpton,Grasonville,Ingleside,Price,Queen Anne,Queenstown,Stevensville,Sudlersville
24037|20606091819202124262728303435365053565960677074808486879092|Abell,Avenue,Bushwood,California,Callaway,Chaptico,Clements,Coltons Point,Compton,Dameron,Drayden,Great Mills,Helen,Hollywood,Leonardtown,Lexington Park,Loveville,Mechanicsville,Morganza,Park Hall,Patuxent River,Piney Point,Ridge,Saint Inigoes,Saint Marys City,Scotland,Tall Timbers,Valley Lee
24039|2181721243638535766677190|Westover*2,Crisfield,Deal Island,Ewell,Manokin,Marion Station,Princess Anne,Rehobeth,Tylerton,Upper Fairmount
24041|21601061224254752535462636571737679|Easton*2,Bozman,Claiborne,Cordova,Mcdaniel,Neavitt,Newcomb,Oxford,Royal Oak,Saint Michaels,Sherwood,Tilghman,Trappe,Wittman,Wye Mills
24043|217111315192021223334404142464748495056677981828395|Hagerstown*7,Big Pool,Boonsboro,Brownsville,Cascade,Cavetown,Chewsville,Clear Spring,Fairplay,Funkstown,Hancock,Keedysville,Maugansville,Rohrersville,Saint James,Sharpsburg,Smithsburg,Williamsport
24045|21801020304101422263037404950525661657475|Salisbury*4,Allen,Bivalve,Delmar,Eden,Fruitland,Hebron,Mardela Springs,Nanticoke,Parsonsburg,Pittsville,Powellville,Quantico,Sharptown,Tyaskin,Willards
24047|2181113294142435162636472|Ocean City*2,Berlin,Bishopville,Girdletree,Newark,Pocomoke City,Showell,Snow Hill,Stockton,Whaleyville
24510|21201020305060710111213141516171823242527282930313339636465687073747578798189909798|Baltimore*40,Brooklyn,Catonsville,Gwynn Oak,Halethorpe
25001|02532343637404142435356596162636574 0260130313233343536373839414243444546474849505152535557596061626364666768697071727375|Centerville*3,Buzzards Bay*2,Falmouth*2,Barnstable,Brewster,Cataumet,Chatham,Cotuit,Cummaquid,Dennis,Dennis Port,East Dennis,East Falmouth,East Orleans,East Sandwich,Eastham,Forestdale,Harwich,Harwich Port,Hyannis,Hyannis Port,Marstons Mills,Mashpee,Monument Beach,North Chatham,North Eastham,North Falmouth,North Truro,Orleans,Osterville,Pocasset,Provincetown,Sagamore,Sagamore Beach,Sandwich,Silver Beach,South Chatham,South Dennis,South Harwich,South Orleans,South Wellfleet,South Yarmouth,Truro,Wellfleet,West Barnstable,West Chatham,West Dennis,West Falmouth,West Harwich,West Hyannisport,West Yarmouth,Woods Hole,Yarmouth Port
25003|01029 012010203202223242526272930353637384042444547525354555657585960626364666770 01343|Pittsfield*3,Dalton*2,Stockbridge*2,Adams,Ashley Falls,Becket,Berkshire,Cheshire,Drury,East Otis,Glendale,Great Barrington,Hinsdale,Housatonic,Lanesborough,Lee,Lenox,Lenox Dale,Mill River,Monterey,North Adams,North Egremont,Otis,Richmond,Sandisfield,Savoy,Sheffield,South Egremont,South Lee,Southfield,Tyringham,West Stockbridge,Williamstown,Windsor
25005|0203148 02334565775 027020312141517181920212223242526404142434445464748606163646667686971777980839091|New Bedford*6,Fall River*5,North Attleboro*2,North Easton*2,Somerset*2,Taunton*2,Acushnet,Assonet,Attleboro,Attleboro Falls,Berkley,Chartley,Dartmouth,Dighton,East Freetown,East Mansfield,East Taunton,Easton,Fairhaven,Mansfield,North Dartmouth,North Dighton,Norton,Raynham,Raynham Center,Rehoboth,Seekonk,South Dartmouth,South Easton,Swansea,Westport,Westport Point
25007|02535395257687375 02713|Chilmark,Cuttyhunk,Edgartown,Menemsha,Oak Bluffs,Vineyard Haven,West Chop,West Tisbury
25009|0181012303132333435404142434445608599 0190102030405060708101315212223293031363738404445495051526061656669707182838485 0550144|Lynn*6,Andover*5,Haverhill*4,Lawrence*4,Gloucester*2,Peabody*2,Salem*2,Amesbury,Beverly,Boxford,Byfield,Danvers,Essex,Georgetown,Groveland,Hamilton,Hathorne,Ipswich,Lynnfield,Manchester,Marblehead,Merrimac,Methuen,Middleton,Nahant,Newbury,Newburyport,North Andover,Prides Crossing,Rockport,Rowley,Salisbury,Saugus,South Hamilton,Swampscott,Topsfield,Wenham,West Boxford,West Newbury
25011|010547293 013010230373839404142444647495051545560646770737576787980|Greenfield*2,Ashfield,Bernardston,Buckland,Charlemont,Colrain,Conway,Deerfield,Erving,Gill,Heath,Lake Pleasant,Leverett,Millers Falls,Monroe Bridge,Montague,New Salem,Northfield,Orange,Rowe,Shelburne Falls,Shutesbury,South Deerfield,Sunderland,Turners Falls,Warwick,Wendell,Wendell Depot,Whately
25013|010010809101113142021222830343640415657697177798081858689909597 011010203040506070809111516181928293338394451529599 01521|Springfield*21,Chicopee*5,Holyoke*2,Longmeadow*2,West Springfield*2,Westfield*2,Agawam,Blandford,Bondsville,Brimfield,Chester,East Longmeadow,Feeding Hills,Granville,Hampden,Holland,Indian Orchard,Ludlow,Monson,Palmer,Russell,Southwick,Thorndike,Three Rivers,Wales,Wilbraham,Woronoco
25015|01002030407122627323335383950535960616263667073758284889698 01243|Amherst*3,Northampton*3,Belchertown,Chesterfield,Cummington,Easthampton,Florence,Goshen,Granby,Hadley,Hatfield,Haydenville,Huntington,Leeds,Middlefield,North Amherst,North Hatfield,Plainfield,South Hadley,Southampton,Ware,West Chesterfield,West Hatfield,Williamsburg,Worthington
25017|0143132506063646970717274 01701020304051819202130314142464849525460707375767884 018010305060708131521222425262750515253546263646566677679808687888990 021383940414243444548495355567680 0223839 02420215152535455565859606162646566676871727475767778799395|Cambridge*7,Woburn*7,Framingham*5,Lowell*5,Waltham*4,Groton*3,North Reading*3,Somerville*3,Watertown*3,Acton*2,Arlington*2,Billerica*2,Burlington*2,Lexington*2,Medford*2,Arlington Heights,Ashby,Ashland,Auburndale,Ayer,Bedford,Belmont,Boxborough,Carlisle,Chelmsford,Chestnut Hill,Concord,Dracut,Dunstable,Everett,Hanscom AFB,Holliston,Hopkinton,Hudson,Lincoln,Littleton,Malden,Marlborough,Maynard,Melrose,Natick,New Town,Newton,Newton Center,Newton Highlands,Newton Lower Falls,Newton Upper Falls,Newtonville,Nonantum,North Billerica,North Chelmsford,North Waltham,Nutting Lake,Pepperell,Pinehurst,Reading,Sherborn,Shirley,Stoneham,Stow,Sudbury,Tewksbury,Townsend,Tyngsboro,Waban,Wakefield,Waverley,Wayland,West Groton,West Medford,West Newton,West Townsend,Westford,Weston,Wilmington,Winchester,Woodville
25019|025546484|Nantucket*2,Siasconset
25021|020192125262730323538525354566267707172819093 0216970718485868788899091 02269 023224368 0244546475781829294 02762|Quincy*4,Braintree*2,Brookline*2,Dedham*2,Avon,Babson Park,Bellingham,Brookline Village,Canton,Cohasset,Dover,East Walpole,East Weymouth,Foxboro,Franklin,Holbrook,Medfield,Medway,Millis,Milton,Milton Village,Needham,Needham Heights,Norfolk,North Weymouth,Norwood,Plainville,Randolph,Sharon,Sheldonville,South Walpole,South Weymouth,Stoughton,Walpole,Wellesley,Wellesley Hills,Westwood,Weymouth,Wrentham
25023|02018204041434445475051555960616566 0230102030405242527303132333738394041444546474849505155585960616264666770798182 02538587176 027383970|Brockton*5,Middleboro*3,Plymouth*3,Bridgewater*2,Duxbury*2,Hanover*2,Hingham*2,Lakeville*2,Abington,Accord,Brant Rock,Bryantville,Carver,East Bridgewater,East Wareham,Elmwood,Green Harbor,Greenbush,Halifax,Hanson,Hull,Humarock,Kingston,Manomet,Marion,Marshfield,Marshfield Hills,Mattapoisett,Minot,Monponsett,North Carver,North Marshfield,North Pembroke,North Scituate,Norwell,Ocean Bluff,Onset,Pembroke,Plympton,Rochester,Rockland,Scituate,South Carver,Wareham,West Bridgewater,West Wareham,White Horse Beach,Whitman
25025|021080910111213141516171819202122232425262728293031323334353637505152639699 02201030405060710111215161722284166838493959798|Boston*37,Dorchester*3,East Boston*2,Allston,Brighton,Charlestown,Chelsea,Dorchester Center,Hyde Park,Jamaica Plain,Mattapan,Readville,Revere,Roslindale,Roxbury,Roxbury Crossing,South Boston,West Roxbury,Winthrop
25027|0100531376874839294 013316668 01420303436384041515253626768737577 0150103040506070809101516171819202223242526272931323435363738404142434546506061626466686970718081828385868890 016010203040506070809101112131415535455 017404547565772|Worcester*16,Westborough*3,Shrewsbury*2,Westminster*2,Ashburnham,Athol,Auburn,Baldwinville,Barre,Berlin,Blackstone,Bolton,Boylston,Brookfield,Charlton,Charlton City,Charlton Depot,Cherry Valley,Clinton,Devens,Douglas,Dudley,East Brookfield,East Princeton,East Templeton,Fayville,Fiskdale,Fitchburg,Gardner,Gilbertville,Grafton,Hardwick,Harvard,Holden,Hopedale,Hubbardston,Jefferson,Lancaster,Leicester,Leominster,Linwood,Lunenburg,Manchaug,Mendon,Milford,Millbury,Millville,New Braintree,North Brookfield,North Grafton,North Oxford,North Uxbridge,Northborough,Northbridge,Oakham,Oxford,Paxton,Petersham,Princeton,Rochdale,Royalston,Rutland,South Barre,South Grafton,South Lancaster,Southborough,Southbridge,Spencer,Sterling,Still River,Sturbridge,Sutton,Templeton,Upton,Uxbridge,Warren,Webster,West Boylston,West Brookfield,West Millbury,West Warren,Wheelwright,Whitinsville,Winchendon,Winchendon Springs
26001|487052128373840424562|Barton City,Black River,Curran,Glennie,Greenbush,Harrisville,Lincoln,Mikado,Spruce
26003|49806162225263962849195|Au Train,Chatham,Deerton,Eben Junction,Grand Marais,Munising,Rumely,Shingleton,Trenary,Wetmore
26005|49010707880 49311142328354448 494060816195053|Allegan,Bradley,Burnips,Dorr,Douglas,Fennville,Glenn,Hamilton,Hopkins,Martin,Moline,Otsego,Plainwell,Pullman,Saugatuck,Shelbyville,Wayland
26007|4970744475366|Alpena,Herron,Hubbard Lake,Lachine,Ossineke
26009|4961112152227294859 4972930|Alba,Alden,Bellaire,Central Lake,Eastport,Elk Rapids,Ellsworth,Elmira,Kewadin,Mancelona
26011|4865859 48703496566|Au Gres,Omer,Standish,Sterling,Turner,Twining
26013|4990819466270|Baraga,Covington,Lanse,Skanee,Watton
26015|48897 490354650586073 4932533|Cloverdale,Delton,Dowling,Freeport,Hastings,Hickory Corners,Middleville,Nashville,Woodland
26017|4861113313450 487060708103247|Bay City*3,Auburn,Bentley,Essexville,Kawkawlin,Linwood,Munger,Pinconning,University Center
26019|49616172835405083|Benzonia,Beulah,Elberta,Frankfort,Honor,Lake Ann,Thompsonville
26021|49022233839848598 49101020304060711131516171920212526272829|Benton Harbor*2,Berrien Springs*2,Niles*2,Baroda,Berrien Center,Bridgman,Buchanan,Coloma,Eau Claire,Galien,Hagar Shores,Harbert,Lakeside,New Buffalo,New Troy,Riverside,Saint Joseph,Sawyer,Sodus,Stevensville,Three Oaks,Union Pier,Watervliet
26023|4902836828994 49255|Bronson,Coldwater,Montgomery,Quincy,Sherwood,Union City
26025|4901114151617182029333751686992 4922445|Battle Creek*6,Marshall*2,Albion,Athens,Bedford,Burlington,Ceresco,East Leroy,Homer,Tekonsha
26027|4903147616795 4911230|Cassopolis,Dowagiac,Edwardsburg,Jones,Marcellus,Union,Vandalia
26029|49711121320278296|Bay Shore,Beaver Island,Boyne City,Boyne Falls,Charlevoix,East Jordan,Walloon Lake
26031|4970517214961919299|Afton,Burt Lake,Cheboygan,Indian River,Mullett Lake,Topinabee,Tower,Wolverine
26033|49710152425262836485268748083848586889093|Kincheloe*4,Eckerman*2,Barbeau,Brimley,Dafter,De Tour Village,Drummond Island,Goetzville,Hulbert,Kinross,Paradise,Pickford,Rudyard,Sault Sainte Marie,Trout Lake
26035|4861722253233|Clare,Farwell,Harrison,Lake,Lake George
26037|48808202231333553667994|Bath,Dewitt,Eagle,Elsie,Eureka,Fowler,Maple Rapids,Ovid,Saint Johns,Westphalia
26039|497333839|Grayling*2,Frederic
26041|49807182935376472788094|Bark River,Cornell,Escanaba,Garden,Gladstone,Nahma,Perkins,Rapid River,Rock,Wells
26043|4980102153134527076778192|Channing,Felch,Foster City,Iron Mountain,Kingsford,Loretto,Norway,Quinnesec,Ralph,Sagola,Vulcan
26045|48813212737617690 48917 490217696|Bellevue,Charlotte,Dimondale,Eaton Rapids,Grand Ledge,Mulliken,Olivet,Potterville,Sunfield,Vermontville
26047|497010616182223374055646970|Alanson,Brutus,Carp Lake,Conway,Cross Village,Good Hart,Harbor Springs,Levering,Mackinaw City,Oden,Pellston,Petoskey
26049|484112023303336373839515758637380 485010203040506070919293132505152535455565759|Flint*18,Burton*3,Grand Blanc*2,Atlas,Clio,Davison,Fenton,Flushing,Gaines,Genesee,Goodrich,Linden,Montrose,Mount Morris,Otisville,Swartz Creek
26051|486122452|Beaverton,Gladwin,Rhodes
26053|499113847596869|Bessemer,Ironwood,Marenisco,Ramsay,Wakefield,Watersmeet
26055|4961037434966738485869096|Traverse City*4,Acme,Grawn,Interlochen,Kingsley,Mayfield,Old Mission,Williamsburg
26057|4861562 4880102060730324756627174778089|Alma*2,Ashley,Bannister,Breckenridge,Elm Hall,Elwell,Ithaca,Middleton,North Star,Perrinton,Pompeii,Riverdale,Saint Louis,Sumner,Wheeler
26059|4922732333942495052575862667174818288|Allen,Camden,Cement City,Frontier,Hillsdale,Jerome,Jonesville,Litchfield,Moscow,Mosherville,North Adams,Osseo,Pittsford,Reading,Somerset,Somerset Center,Waldron
26061|4990513161721223031344245525558616365|Atlantic Mine,Calumet,Chassell,Copper City,Dodgeville,Dollar Bay,Hancock,Houghton,Hubbell,Kearsarge,Lake Linden,Nisula,Painesdale,Pelkie,Sidnaw,South Range,Toivola
26063|4841332414567687075 487202531545559|Bad Axe,Bay Port,Caseville,Elkton,Filion,Harbor Beach,Kinde,Owendale,Pigeon,Port Austin,Port Hope,Ruth,Sebewaing,Ubly
26065|488051923242526404254649295 4890106080910111213151618192122242930333750515680 492516485|Lansing*24,East Lansing*4,Okemos*2,Dansville,Haslett,Holt,Leslie,Mason,Onondaga,Stockbridge,Webberville,Williamston
26067|48809154546495160657073758187|Belding,Clarksville,Hubbardston,Ionia,Lake Odessa,Lyons,Muir,Orleans,Palo,Pewamo,Portland,Saranac,Smyrna
26069|487303943485061636470|Tawas City*2,East Tawas,Hale,Long Lake,National City,Oscoda,South Branch,Whittemore
26071|49902031520273564|Alpha,Amasa,Caspian,Crystal Falls,Gaastra,Iron River,Stambaugh
26073|48804585978839396 49310|Mount Pleasant*3,Blanchard,Rosebush,Shepherd,Weidman,Winn
26075|49201020304303437404146545961636972778384|Jackson*4,Brooklyn,Clarklake,Concord,Grass Lake,Hanover,Horton,Michigan Center,Munith,Napoleon,Norvell,Parma,Pleasant Lake,Rives Junction,Spring Arbor,Springport
26077|490010203040506070809121924344148525374778183878897|Kalamazoo*10,Portage*3,Augusta,Climax,Comstock,Fulton,Galesburg,Nazareth,Oshtemo,Richland,Schoolcraft,Scotts,Vicksburg
26079|49633467680|Fife Lake,Kalkaska,Rapid City,South Boardman
26081|493010206151617192126303141434551555657 4941868 4950102030405060708091012141516181923252830344446485055608899|Grand Rapids*27,Ada*4,Grandville*2,Rockford*2,Wyoming*2,Alto,Belmont,Byron Center,Caledonia,Cannonsburg,Cedar Springs,Comstock Park,Gowen,Kent City,Lowell,Sand Lake,Sparta
26083|49805 499011850|Ahmeek,Allouez,Copper Harbor,Mohawk
26085|49304 49623424456|Baldwin,Chase,Idlewild,Irons,Luther
26087|48003 484122128404446556164 48727|Almont,Attica,Clifford,Columbiaville,Dryden,Hadley,Imlay City,Lapeer,Metamora,North Branch,Otter Lake
26089|496213036535464707482|Cedar,Empire,Glen Arbor,Lake Leelanau,Leland,Maple City,Northport,Omena,Suttons Bay
26091|492202128293536384748535665687679868789|Addison,Adrian,Blissfield,Britton,Clayton,Clinton,Deerfield,Hudson,Jasper,Manitou Beach,Morenci,Onsted,Palmyra,Riga,Sand Creek,Tecumseh,Tipton,Weston
26093|481141637394369 48353 488163643445563|Howell*4,Brighton*2,Cohoctah,Fowlerville,Gregory,Hamburg,Hartland,Lakeland,Pinckney
26095|4985368|Mc Millan,Newberry
26097|49719455760627581 498202738|Cedarville,Curtis,Engadine,Gould City,Hessel,Mackinac Island,Moran,Naubinway,Pointe Aux Pins,Saint Ignace
26099|48005152126353638424344454647485051626566808182888990919293949596 48310111213141516171897|Warren*7,Sterling Heights*5,Utica*4,Clinton Township*3,Saint Clair Shores*3,Macomb*2,Mount Clemens*2,New Baltimore*2,New Haven*2,Washington*2,Armada,Center Line,Eastpointe,Fraser,Harrison Township,Ray,Richmond,Romeo,Roseville
26101|49613141925263445607589|Arcadia,Bear Lake,Brethren,Copemish,Eastlake,Filer City,Kaleva,Manistee,Onekama,Wellston
26103|49808141933414955616566717985|Arnold,Big Bay,Champion,Gwinn,Ishpeming,Little Lake,Marquette,Michigamme,National Mine,Negaunee,Palmer,Republic,Skandia
26105|49402051011315458|Branch,Custer,Fountain,Free Soil,Ludington,Scottville,Walhalla
26107|493050720323638404246|Barryton,Big Rapids,Chippewa Lake,Mecosta,Morley,Paris,Remus,Rodney,Stanwood
26109|49812214547485863737486879396|Carney,Daggett,Harris,Hermansville,Ingalls,Menominee,Nadeau,Perronville,Powers,Spalding,Stephenson,Wallace,Wilson
26111|4861820284041425767707486|Midland*7,Coleman,Edenville,Hope,Sanford
26113|49632515767|Falmouth,Lake City,Mc Bain,Merritt
26115|481101731334044455759616266777982 4926770|Monroe*2,Azalia,Carleton,Dundee,Erie,Ida,La Salle,Lambertville,Luna Pier,Maybee,Newport,Ottawa Lake,Petersburg,Samaria,South Rockwood,Temperance
26117|48811121829343850528485868891 49322293947|Carson City,Cedar Lake,Coral,Crystal,Edmore,Fenwick,Greenville,Howard City,Lakeview,Mcbrides,Pierson,Sheridan,Sidney,Six Lakes,Stanton,Trufant,Vestaburg
26119|497094656|Atlanta,Hillman,Lewiston
26121|4930318 49415253740414243444551576163|Muskegon*6,Bailey,Casnovia,Fruitport,Holton,Montague,Ravenna,Sylvan Beach,Twin Lake,Whitehall
26123|4930912273749 4941213|Fremont*2,Bitely,Brohman,Grant,Newaygo,White Cloud
26125|48007091217253033343755676869707172737576838485869899 481656778 4822037 483010203040607080920212223242526272829303132333435364041424346474850565759606162636667707174757677808182838687909193 4844262|Farmington*6,Southfield*6,Troy*6,Pontiac*5,Bloomfield Hills*4,Lake Orion*4,Novi*4,Rochester*4,West Bloomfield*4,Clarkston*3,Royal Oak*3,Waterford*3,Auburn Hills*2,Birmingham*2,Highland*2,Milford*2,Northville*2,Oxford*2,Walled Lake*2,White Lake*2,Berkley,Clawson,Commerce Township,Davisburg,Drayton Plains,Ferndale,Franklin,Hazel Park,Holly,Huntington Woods,Keego Harbor,Lakeville,Leonard,Madison Heights,New Hudson,Oak Park,Oakland,Ortonville,Pleasant Ridge,South Lyon,Union Lake,Wixom
26127|4942021364649525559|Hart,Hesperia,Mears,New Era,Pentwater,Rothbury,Shelby,Walkerville
26129|48610355461 48756|Alger,Lupton,Prescott,Rose City,West Branch
26131|499101225294853606771|Bergland,Bruce Crossing,Ewen,Greenland,Mass City,Ontonagon,Rockland,Trout Creek,White Pine
26133|49631395565777988|Evart,Hersey,Leroy,Marion,Reed City,Sears,Tustin
26135|48619213647|Comins,Fairview,Luzerne,Mio
26137|4973435519597|Gaylord*2,Johannesburg,Vanderbilt,Waters
26139|49401030409172223242627282930343548566064|Holland*3,Jenison*2,Allendale,Conklin,Coopersville,Ferrysburg,Grand Haven,Hudsonville,Jamestown,Lamont,Macatawa,Marne,Nunica,Spring Lake,West Olive,Zeeland
26141|497435965767779|Hawks,Millersburg,Onaway,Posen,Presque Isle,Rogers City
26143|486272930515356|Higgins Lake,Houghton Lake,Houghton Lake Heights,Prudenville,Roscommon,Saint Helen
26145|4841517 486010203040506070809141623263738495563 48722243487|Saginaw*11,Frankenmuth*2,Birch Run,Brant,Bridgeport,Burt,Carrollton,Chesaning,Freeland,Hemlock,Merrill,Oakley,Saint Charles
26147|4800102040614222327283239404149545960616364747997|Port Huron*2,Algonac,Allenton,Anchorville,Avoca,Capac,Casco,Columbus,East China,Emmett,Fair Haven,Fort Gratiot,Goodells,Harsens Island,Jeddo,Marine City,Marysville,Memphis,North Street,Saint Clair,Smiths Creek,Yale
26149|49030324042667275919399|Burr Oak,Centreville,Colon,Constantine,Leonidas,Mendon,Nottawa,Sturgis,Three Rivers,White Pigeon
26151|4840110161922262734505354566566697172|Applegate,Argyle,Brown City,Carsonville,Croswell,Decker,Deckerville,Forestville,Lexington,Marlette,Melvin,Minden City,Palms,Peck,Port Sanilac,Sandusky,Snover
26153|4981736405483|Cooks,Germfask,Gulliver,Manistique,Seney
26155|484141829496076 48817414857677282|Bancroft,Byron,Corunna,Durand,Henderson,Laingsburg,Lennon,Morrice,New Lothrop,Owosso,Perry,Shaftsburg,Vernon
26157|48435 48701232629333536414446575860676869|Vassar*2,Akron,Caro,Cass City,Deford,Fairgrove,Fostoria,Gagetown,Gilford,Kingston,Mayville,Millington,Reese,Richville,Silverwood,Unionville
26159|490132627434555565762636465717990|Bangor,Bloomingdale,Breedsville,Covert,Decatur,Gobles,Grand Junction,Hartford,Kendall,Lacota,Lawrence,Lawton,Mattawan,Paw Paw,South Haven
26161|4810304050607080913151830586075768990919798|Ann Arbor*8,Ypsilanti*2,Bridgewater,Chelsea,Dexter,Manchester,Milan,Salem,Saline,Whitmore Lake,Whittaker,Willis
26163|4810111122021222324252627283435363841465051525354646870737480838485868788929395 48201020304050607080910111213141516171819212223242526272829303132333435363839404243445560646566676869727577787988|Detroit*46,Dearborn*6,Livonia*5,Belleville*2,Canton*2,Dearborn Heights*2,Garden City*2,Grosse Pointe*2,Redford*2,Westland*2,Allen Park,Ecorse,Flat Rock,Grosse Ile,Hamtramck,Harper Woods,Highland Park,Inkster,Lincoln Park,Melvindale,New Boston,Plymouth,River Rouge,Riverview,Rockwood,Romulus,Southgate,Taylor,Trenton,Wayne,Wyandotte
26165|496011820386368|Boon,Buckley,Cadillac,Harrietta,Manton,Mesick
27001|5574852608587 56350 5643169|Aitkin,Hill City,Jacobson,Mc Grath,Mcgregor,Palisade,Swatara,Tamarack
27003|55005111470 5530304 554213233344849|Andover,Anoka,Bethel,Cedar,Circle Pines,Saint Francis
27005|56501021121445469707577789193|Detroit Lakes*2,Audubon,Callaway,Frazee,Lake Park,Ogema,Osage,Ponsford,Richwood,Rochert,White Earth,Wolf Lake
27007|5660119304750636667707178838587|Bemidji*2,Blackduck,Hines,Kelliher,Pennington,Ponemah,Puposky,Redby,Redlake,Solway,Tenstrike,Waskish,Wilton
27009|5632933576779|Foley,Gilman,Oak Park,Rice,Sauk Rapids
27011|56210112527407678|Barry,Beardsley,Clinton,Correll,Graceville,Odessa,Ortonville
27013|56001020610243437556365788090|Mankato*4,Amboy,Eagle Lake,Garden City,Good Thunder,Lake Crystal,Madison Lake,Mapleton,Pemberton,Saint Clair,Vernon Center
27015|56019304173848587|Comfrey,Essig,Hanska,New Ulm,Searles,Sleepy Eye,Springfield
27017|5570718202633495767809798|Barnum,Carlton,Cloquet,Cromwell,Esko,Holyoke,Kettle River,Moose Lake,Sawyer,Wrenshall,Wright
27019|553151718223960676883868788949799 55550515253545556575859606264666768738394|Young America*20,Norwood*3,Carver,Chanhassen,Chaska,Cologne,Hamburg,Mayer,New Germany,Norwood Young America,Victoria,Waconia,Watertown
27021|564303552737484 566263341556272|Ah Gwah Ching,Backus,Bena,Cass Lake,Federal Dam,Hackensack,Longville,Outing,Pillager,Pine River,Remer,Walker
27023|5622260626595|Clara City,Maynard,Milan,Montevideo,Watson
27025|550021213324556697478798492|Stacy*2,Almelund,Center City,Chisago City,Harris,Lindstrom,North Branch,Rush City,Shafer,Taylors Falls,Wyoming
27027|5651425293646474952606162638085|Moorhead*4,Barnesville,Comstock,Dilworth,Felton,Georgetown,Glyndon,Hawley,Hitterdal,Sabin,Ulen
27029|5662134445276|Bagley,Clearbrook,Gonvick,Leonard,Shevlin
27031|556040506121315|Grand Marais,Grand Portage,Hovland,Lutsen,Schroeder,Tofte
27033|561011845597483|Bingham Lake,Jeffers,Mountain Lake,Storden,Westbrook,Windom
27035|564012541424447484950555659656872|Baxter,Brainerd,Crosby,Crosslake,Deerwood,Emily,Fifty Lakes,Fort Ripley,Garrison,Ironton,Jenkins,Lake Hubert,Merrifield,Nisswa,Pequot Lakes
27037|5501024313344656875767785 55118202122232450 5530637|Burnsville*2,Inver Grove Heights*2,Castle Rock,Farmington,Hampton,Hastings,Lakeville,Mendota,Randolph,Rosemount,South Saint Paul,Vermillion
27039|559242740445585|Claremont,Dodge Center,Hayfield,Kasson,Mantorville,West Concord
27041|5630815192627324143545560|Alexandria,Brandon,Carlos,Evansville,Farwell,Garfield,Holmes City,Kensington,Miltona,Nelson,Osakis
27043|5601314232527334751689798|Blue Earth,Bricelyn,Delavan,Easton,Elmore,Frost,Huntley,Kiester,Minnesota Lake,Wells,Winnebago
27045|559222335394954616265717590|Canton,Chatfield,Fountain,Harmony,Lanesboro,Mabel,Ostrander,Peterson,Preston,Rushford,Spring Valley,Wykoff
27047|560070916202932353642434589|Albert Lea,Alden,Clarks Grove,Conger,Emmons,Freeborn,Geneva,Glenville,Hartland,Hayward,Hollandale,Twin Lakes
27049|550091826276689 55946638392|Cannon Falls,Dennison,Frontenac,Goodhue,Kenyon,Pine Island,Red Wing,Wanamingo,Welch,Zumbrota
27051|5624874 563091139 5653190|Ashby,Barrett,Elbow Lake,Herman,Hoffman,Norcross,Wendell
27053|55111 55305111623273140434445464748565759616469747584919293 55401020304050607080910111213141516171819202223242526272829303135363738394041424344454647505455585960676870727374787980838485868788 5556970717476787992939596979899|Minneapolis*70,Maple Plain*11,Loretto*6,Eden Prairie*3,Hopkins*2,Osseo*2,Champlin,Crystal Bay,Dayton,Excelsior,Hamel,Long Lake,Maple Grove,Minnetonka,Minnetonka Beach,Mound,Navarre,Rogers,Saint Bonifacius,Spring Park,Wayzata
27055|55919213141434774|Brownsville,Caledonia,Eitzen,Hokah,Houston,La Crescent,Spring Grove
27057|564333658616770|Akeley,Benedict,Lake George,Laporte,Nevis,Park Rapids
27059|550060817294080|Braham,Cambridge,Dalbo,Grandy,Isanti,Stanchfield
27061|557091621223042444553646975848693 56628313637395759808188|Grand Rapids*3,Bigfork,Bovey,Bowstring,Calumet,Cohasset,Coleraine,Deer River,Effie,Goodland,Keewatin,Marble,Marcell,Max,Nashwauk,Pengilly,Spring Lake,Squaw Lake,Swan River,Taconite,Talmoon,Warba,Wirt
27063|5611137435061|Alpha,Heron Lake,Jackson,Lakefield,Okabena
27065|5500751 56358|Brook Park,Mora,Ogilvie
27067|5620109165153737981828889|Atwater,Blomkest,Kandiyohi,Lake Lillian,New London,Pennock,Prinsburg,Raymond,Spicer,Sunburg,Willmar
27069|56720282931323334354055|Donaldson,Hallock,Halma,Humboldt,Karlstad,Kennedy,Lake Bronson,Lancaster,Noyes,Saint Vincent
27071|55772 5662729495354586061686979|Big Falls,Birchdale,International Falls,Kabetogama,Littlefork,Loman,Margie,Mizpah,Nett Lake,Northome,Ranier,South International Falls
27073|5621218325657|Bellingham,Boyd,Dawson,Madison,Marietta
27075|556010307091416|Beaver Bay,Finland,Isabella,Knife River,Silver Bay,Two Harbors
27077|5662386 5671141|Angle Inlet,Baudette,Oak Island,Williams
27079|5601728505257586996|Cleveland,Elysian,Kasota,Kilkenny,Le Center,Le Sueur,Montgomery,Waterville
27081|5611336424978|Arco,Hendricks,Ivanhoe,Lake Benton,Tyler
27083|5611532576975 5622939586491|Balaton,Cottonwood,Garvin,Ghent,Lynd,Marshall,Minneota,Russell,Taunton,Tracy
27085|5531236505470818595|Brownton,Glencoe,Hutchinson,Lester Prairie,Plato,Silver Lake,Stewart,Winsted
27087|56516576689 56651|Bejou,Lengby,Mahnomen,Naytahwaush,Waubun
27089|5671013242737384457586062|Alvarado,Argyle,Gatzke,Grygla,Middle River,Newfolden,Oslo,Stephen,Strandquist,Viking,Warren
27091|56031397588 561212762717681|Ceylon,Dunnell,Fairmont,Granada,Northrop,Ormsby,Sherburn,Trimont,Truman,Welcome
27093|5532425295589 5622843|Cosmos,Darwin,Dassel,Eden Valley,Grove City,Litchfield,Watkins
27095|55371 56313304253596386|Bock,Foreston,Isle,Milaca,Onamia,Pease,Princeton,Wahkon
27097|56314172838444564738284 564436675|Bowlus,Buckman,Cushing,Flensburg,Hillman,Lastrup,Little Falls,Motley,Pierz,Randall,Royalton,Swanville,Upsala
27099|5590912182633365051536770737782|Adams,Austin,Brownsdale,Dexter,Elkton,Grand Meadow,Lansing,Le Roy,Lyle,Racine,Rose Creek,Sargeant,Taopi,Waltham
27101|5611422232531415172|Avoca,Chandler,Currie,Dovray,Fulda,Iona,Lake Wilson,Slayton
27103|5600321547482|Courtland,Lafayette,Nicollet,Saint Peter
27105|5611017192953556567688587|Adrian,Bigelow,Brewster,Ellsworth,Leota,Lismore,Reading,Round Lake,Rushmore,Wilmont,Worthington
27107|565101941454850748184|Ada,Borup,Flom,Gary,Halstad,Hendrum,Perley,Shelly,Twin Valley
27109|5590102030405062029346076|Rochester*6,Byron,Dover,Eyota,Oronoco,Stewartville
27111|5632461 565151824272833343738516771727376868788|Fergus Falls*2,Battle Lake,Bluffton,Clitherall,Dalton,Deer Creek,Dent,Elizabeth,Erhard,Henning,New York Mills,Ottertail,Parkers Prairie,Pelican Rapids,Perham,Richville,Underwood,Vergas,Vining
27113|567012554|Goodridge,Saint Hilaire,Thief River Falls
27115|550303637636772 557041235568395|Askov,Bruno,Finlayson,Grasston,Henriette,Hinckley,Kerrick,Pine City,Rock Creek,Sandstone,Sturgeon Lake,Willow River
27117|5612839404464707786|Edgerton,Holland,Ihlen,Jasper,Pipestone,Ruthton,Trosky,Woodstock
27119|5651723354042566892 5664684 5671621222336|Beltrami,Climax,Crookston,East Grand Forks,Erskine,Euclid,Fertile,Fisher,Fosston,Gully,Mcintosh,Mentor,Nielsville,Trail,Winger
27121|5632334498185|Cyrus,Glenwood,Lowry,Starbuck,Villard
27123|551010203040506070809101213141617192627303133444546556164656668697071727577878891|Saint Paul*50
27125|56715424850|Brooks,Oklee,Plummer,Red Lake Falls
27127|56083 561526680 5621424556366708387929394|Belview,Clements,Lamberton,Lucan,Milroy,Morgan,Morton,Redwood Falls,Revere,Sanborn,Seaforth,Vesta,Wabasso,Walnut Grove,Wanda
27129|5531014323342 56230778485|Bird Island,Buffalo Lake,Danube,Fairfax,Franklin,Hector,Olivia,Renville,Sacred Heart
27131|5501921465253578788|Dundas,Faribault,Lonsdale,Morristown,Nerstrand,Northfield,Warsaw,Webster
27133|5611634384647565873|Beaver Creek,Hardwick,Hills,Kanaranzi,Kenneth,Luverne,Magnolia,Steen
27135|5667382 56714265156596163|Badger,Greenbush,Roosevelt,Roseau,Salol,Strathcona,Swift,Wannaska,Warroad
27137|55602 5570102030506081011131719232425313234363841464750515863656668717779818290919296 5580102030405060708101112141516|Duluth*14,Hibbing*2,Virginia*2,Adolph,Alborn,Angora,Aurora,Babbitt,Biwabik,Brimson,Britt,Brookston,Buhl,Canyon,Chisholm,Cook,Cotton,Crane Lake,Ely,Embarrass,Eveleth,Floodwood,Forbes,Gilbert,Hoyt Lakes,Iron,Kinney,Makinen,Meadowlands,Melrude,Mountain Iron,Orr,Saginaw,Side Lake,Soudan,Tower,Twig,Winton
27139|5502054 55352727879 5601171|Elko New Market*2,Belle Plaine,Jordan,New Prague,Prior Lake,Savage,Shakopee
27141|553080919307798 56304|Becker,Big Lake,Clear Lake,Elk River,Santiago,Zimmerman
27143|553073435386696 56044|Arlington,Gaylord,Gibbon,Green Isle,Henderson,New Auburn,Winthrop
27145|5535382 563010203071012162021253135405256626869717274757677788788939596979899|Saint Cloud*12,Albany,Avon,Belgrade,Brooten,Cold Spring,Collegeville,Elrosa,Freeport,Greenwald,Holdingford,Kimball,Melrose,New Munich,Paynesville,Richmond,Rockville,Roscoe,Saint Joseph,Saint Martin,Saint Stephen,Sartell,Sauk Centre,South Haven,Waite Park
27147|5504960 55917 5602646|Blooming Prairie,Ellendale,Hope,Medford,Owatonna
27149|5620721354467|Alberta,Chokio,Donnelly,Hancock,Morris
27151|56208152631495271|Appleton,Benson,Clontarf,Danvers,Holloway,Kerkhoven,Murdock
27153|56318364789 56434373840465379|Aldrich,Bertha,Browerville,Burtrum,Clarissa,Eagle Bend,Grey Eagle,Hewitt,Long Prairie,Staples,West Union
27155|562193696 56583|Browns Valley,Dumont,Tintah,Wheaton
27157|55041 5593245565764688191|Elgin,Kellogg,Lake City,Mazeppa,Millville,Plainview,Reads Landing,Wabasha,Zumbro Falls
27159|5646477788182|Menahga,Nimrod,Sebeka,Verndale,Wadena
27161|56048729193|Janesville,New Richland,Waldorf,Waseca
27163|5500103162538424347557173828390 55115252829|Stillwater*2,Afton,Bayport,Cottage Grove,Forest Lake,Hugo,Lake Elmo,Lakeland,Marine On Saint Croix,Newport,Saint Paul Park,Scandia,Willernie
27165|5602256606281 5612060|Butterfield,Darfur,La Salle,Lewisville,Madelia,Odin,Saint James
27167|56520224353657994|Breckenridge,Campbell,Foxhome,Kent,Nashua,Rothsay,Wolverton
27169|55910254252596972798788|Altura,Dakota,Homer,Lewiston,Minnesota City,Rollingstone,Saint Charles,Stockton,Utica,Winona
27171|55301021320212841495862636573768090 5556163657275778081828485868788899091|Monticello*16,Rockford*3,Howard Lake*2,Albertville,Annandale,Buffalo,Clearwater,Cokato,Delano,Hanover,Maple Lake,Montrose,Saint Michael,Silver Creek,Waverly
27173|56220233741458097|Canby,Clarkfield,Echo,Granite Falls,Hanley Falls,Porter,Wood Lake
28001|3912021226590|Natchez*3,Sibley,Washington
28003|38834354665|Corinth*2,Glen,Rienzi
28005|396384564|Gloster,Liberty,Smithdale
28007|3906790 39107086092|Ethel,Kosciusko,Mc Adams,Mc Cool,Sallis,West
28009|38603334247|Ashland,Hickory Flat,Lamar,Michigan City
28011|38702252630323340465962646972737481|Cleveland*2,Benoit,Beulah,Boyle,Duncan,Gunnison,Merigold,Mound Bayou,Pace,Rosedale,Scott,Shaw,Shelby,Winstonville
28013|3883978 3891314151651|Banner,Big Creek,Bruce,Calhoun City,Derma,Pittsboro,Vardaman
28015|38917234347 39176|Carrollton,Coila,Mc Carley,North Carrollton,Vaiden
28017|3885051607577 39776|Houlka,Houston,Okolona,Trebloc,Van Vleet,Woodland
28019|397354572|Ackerman,French Camp,Weir
28021|3908696 3914450|Hermanville,Lorman,Pattison,Port Gibson
28023|39330556063|Enterprise,Quitman,Shubuta,Stonewall
28025|3974154555673|Cedarbluff,Montpelier,Pheba,Prairie,West Point
28027|3861417303139444569 387203967|Alligator,Clarksdale,Coahoma,Dublin,Farrell,Friars Point,Jonestown,Lula,Lyon,Rena Lara,Sherard
28029|39059777883 39191|Crystal Springs,Gallman,Georgetown,Hazlehurst,Wesson
28031|39119 3942879|Collins,Mount Olive,Seminary
28033|386323741515471728086|Southaven*2,Walls*2,Hernando,Horn Lake,Lake Cormorant,Nesbit,Olive Branch
28035|39401030406072565|Hattiesburg*6,Brooklyn,Petal
28037|39630475361|Bude,Mc Call Creek,Meadville,Roxie
28039|39452|Lucedale
28041|394515661|Leakesville,Mc Lain,Neely
28043|389010226294060|Grenada*2,Elliott,Gore Springs,Holcomb,Tie Plant
28045|395202122252956587276|Bay Saint Louis*2,Stennis Space Center*2,Diamondhead,Kiln,Lakeshore,Pearlington,Waveland
28047|39501020305060730313233343540607174|Biloxi*6,Gulfport*6,Diberville,Long Beach,Pass Christian,Saucier
28049|390415658606672 391547075 3920102030405060709101112131516172535365069717282838486899698|Jackson*28,Clinton*3,Bolton,Byram,Edwards,Pocahontas,Raymond,Terry,Utica
28051|38924 390637995 3914669|Cruger,Durant,Goodman,Lexington,Pickens,Tchula
28053|38754 3903897 3911566|Belzoni,Isola,Louise,Midnight,Silver City
28055|3870445 3911377|Grace,Mayersville,Valley Park
28057|3884347555676|Fulton,Golden,Mantachie,Marietta,Tremont
28059|39552535562636465666768698195|Pascagoula*5,Moss Point*2,Ocean Springs*2,Escatawpa,Gautier,Hurley,Vancleave
28061|3933847485666 39422396081|Bay Springs,Heidelberg,Louin,Moss,Pachuta,Paulding,Rose Hill,Stringer,Vossburg
28063|3906981 39668|Fayette*2,Union Church
28065|394212774 39656|Bassfield,Carson,Oak Vale,Prentiss
28067|39436374041424359647780|Laurel*4,Eastabuchie,Ellisville,Moselle,Ovett,Sandersville,Soso
28069|39328525458|De Kalb,Porterville,Preston,Scooba
28071|3860155737577 38949|Abbeville,Memphis Stc,Oxford,Paris,Taylor,University
28073|39402557582|Lumberton,Purvis,Sumrall
28075|39301020304050709202526354264|Meridian*7,Bailey,Collinsville,Daleville,Lauderdale,Marion,Toomsuba
28077|39140 39641546365|Jayess,Monticello,Newhebron,Silver Creek,Sontag
28079|3905194 391097189|Carthage,Lena,Madden,Thomastown,Walnut Grove
28081|3880102030426495762666879|Tupelo*4,Belden,Guntown,Mooreville,Plantersville,Saltillo,Shannon,Verona
28083|38930354144454652545859|Greenwood*3,Itta Bena,Minter City,Morgan City,Schlater,Sidon,Swan Lake,Swiftown
28085|3960102032962|Brookhaven*3,Bogue Chitto,Ruth
28087|3970102030405103640435366|Columbus*6,Artesia,Caledonia,Crawford,Mayhew,Steens
28089|390454671 391103057586374|Madison*2,Ridgeland*2,Camden,Canton,Flora,Sharon,Tougaloo
28091|394297883 39643|Columbia,Foxworth,Kokomo,Sandy Hook
28093|3861134354959617985|Holly Springs*2,Byhalia,Mount Pleasant,Potts Camp,Red Banks,Victoria,Waterford
28095|388212544485870 3973046|Aberdeen,Amory,Becker,Gattman,Greenwood Springs,Hamilton,Nettleton,Smithville
28097|3892567 39747|Duck Hill,Kilmichael,Winona
28099|3935065|Philadelphia,Union
28101|39057 393232732363745|Chunky,Conehatta,Decatur,Hickory,Lawrence,Little Rock,Newton
28103|3934161 39739|Brooksville,Macon,Shuqualak
28105|39759606269|Starkville*2,Mississippi State,Sturgis
28107|386061920215866|Batesville,Como,Courtland,Crenshaw,Pope,Sardis
28109|3942657636670|Carriere,Mc Neill,Nicholson,Picayune,Poplarville
28111|394236276|Beaumont,New Augusta,Richton
28113|39632354849525766|Mccomb*2,Chatawa,Fernwood,Magnolia,Osyka,Summit
28115|38820416364697174|Algoma,Ecru,Pontotoc,Randolph,Sherman,Thaxton,Toccopola
28117|38824295980|Baldwyn,Booneville,New Site,Wheeler
28119|38609222328434670 38964|Marks*2,Sledge*2,Crowder,Darling,Lambert,Vance
28121|39042434773 391454851616793 39208183288|Brandon*3,Pearl*2,Florence,Flowood,Pelahatchie,Piney Woods,Puckett,Richland,Sandhill,Star,Whitfield
28123|3907480879298 39117 39359|Forest,Harperville,Hillsboro,Lake,Ludlow,Morton,Sebastopol
28125|3872165 390546188 39159|Anguilla,Cary,Delta City,Holly Bluff,Panther Burn,Rolling Fork
28127|390446282 391111449|Braxton,D LO,Harrisville,Magee,Mendenhall,Pinola
28129|39116525368|Mize,Pulaski,Raleigh,Taylorsville
28131|395617377|Mc Henry,Perkinston,Wiggins
28133|38736373849515361687178|Indianola*2,Doddsville,Drew,Inverness,Moorhead,Parchman,Rome,Ruleville,Sunflower
28135|389202127285057626366|Cascilla,Charleston,Enid,Glendora,Philipp,Sumner,Tippo,Tutwiler,Webb
28137|3860218386568|Arkabutla,Coldwater,Independence,Sarah,Senatobia
28139|386102529637483|Blue Mountain,Dumas,Falkner,Ripley,Tiplersville,Walnut
28141|3882733385273|Belmont,Burnsville,Dennis,Iuka,Tishomingo
28143|386266476|Dundee,Robinsonville,Tunica
28145|386275052 38828|Blue Springs,Etta,Myrtle,New Albany
28147|39667|Tylertown
28149|3915680818283|Vicksburg*4,Redwood
28151|387010322233144485660768082|Greenville*4,Arcola,Avon,Chatham,Glen Allan,Hollandale,Leland,Metcalfe,Stoneville,Wayside,Winterville
28153|39322246267|Buckatunna,Clara,State Line,Waynesboro
28155|38955 39737445051526771|Bellefontaine,Eupora,Maben,Mantee,Mathiston,Slate Spring,Stewart,Walthall
28157|396313369|Centreville,Crosby,Woodville
28159|3933946|Louisville,Noxapater
28161|3892248536165|Coffeeville,Oakland,Scobey,Tillatoba,Water Valley
28163|3903940 39162737994|Benton,Bentonia,Satartia,Tinsley,Vaughan,Yazoo City
29001|6350133404659|Brashear,Gibbs,Greentop,Kirksville,Novinger
29003|6442127364959808385|Amazonia,Bolckow,Cosby,Fillmore,Helena,Rea,Rosendale,Savannah
29005|6444682919698|Fairfax,Rock Port,Tarkio,Watson,Westboro
29007|633455282 6523264658085|Benton City,Farber,Laddonia,Martinsburg,Mexico,Rush Hill,Thompson,Vandalia
29009|64874 6562325414758 6570834454772|Butterfield,Cassville,Eagle Rock,Exeter,Golden,Monett,Purdy,Seligman,Shell Knob,Washburn,Wheaton
29011|6474859626669|Golden City,Lamar,Liberal,Milford,Mindenmines
29013|6472022233045527980|Adrian,Amoret,Amsterdam,Butler,Foster,Hume,Rich Hill,Rockville
29015|65325263855|Cole Camp,Edwards,Lincoln,Warsaw
29017|63662 63750516064818287|Gipsy,Glenallen,Leopold,Marble Hill,Patton,Sedgewickville,Sturdivant,Zalma
29019|6501039 65201020305111215161718405556798499|Columbia*11,Ashland,Centralia,Hallsville,Harrisburg,Hartsburg,Rocheport,Sturgeon
29021|6440140434884 6450102030405060708|Saint Joseph*8,Agency,De Kalb,Easton,Faucett,Rushville
29023|639010232384045546162|Poplar Bluff*2,Broseley,Fagus,Fisk,Harviell,Neelyville,Qulin,Rombauer
29025|64624253744495071|Braymer,Breckenridge,Cowgill,Hamilton,Kidder,Kingston,Polo
29027|63388 650435963677780 652315162|Auxvasse,Fulton,Holts Summit,Kingdom City,Mokane,New Bloomfield,Portland,Steedman,Tebbetts,Williamsburg
29029|6502049526579 65324 6556791 6578687|Camdenton,Climax Springs,Lake Ozark,Linn Creek,Macks Creek,Montreal,Osage Beach,Roach,Stoutland,Sunrise Beach
29031|637010203394344454752556669707985|Cape Girardeau*3,Burfordville,Daisy,Delta,Dutchtown,Friedheim,Gordonville,Jackson,Millersville,Oak Ridge,Old Appleton,Pocahontas,Whitewater
29033|6462223333943688082|Bogard,Bosworth,Carrollton,De Witt,Hale,Norborne,Stet,Tina
29035|63937414365|Ellsinore,Fremont,Grandin,Van Buren
29037|6401278808390 6470125343942434647|Archie,Belton,Cleveland,Creighton,Drexel,East Lynne,Freeman,Garden City,Harrisonville,Peculiar,Pleasant Hill,Raymore,Strasburg
29039|6474456 65607 65785|Caplinger Mills,El Dorado Springs,Jerico Springs,Stockton
29041|646607681 6523646618186|Brunswick,Dalton,Keytesville,Mendon,Rothville,Salisbury,Sumner,Triplett
29043|65610202930315769 6571420215354|Billings,Bruner,Chadwick,Chestnutridge,Clever,Garrison,Highlandville,Nixa,Oldfield,Ozark,Sparta,Spokane
29045|63430455365667274|Alexandria,Kahoka,Luray,Revere,Saint Patrick,Wayland,Wyaconda
29047|6402448606869727389 641161718195556575861656667|Liberty*2,Excelsior Springs,Holt,Kearney,Missouri City,Mosby,Smithville
29049|644295465779293|Cameron,Gower,Lathrop,Plattsburg,Trimble,Turney
29051|6502340537476 6510102030405060708091011|Jefferson City*11,Centertown,Henley,Lohman,Russellville,Saint Thomas
29053|65068 65233377687 6532248|Blackwater,Boonville,Bunceton,Otterville,Pilot Grove,Prairie Home,Wooldridge
29055|6544146495356 655356586|Bourbon,Cherryville,Cook Sta,Cuba,Davisville,Leasburg,Steelville,Wesco
29057|6560335466182 65752|Arcola,Dadeville,Everton,Greenfield,Lockwood,South Greenfield
29059|65590 656224485 657646783|Buffalo,Elkland,Long Lane,Louisburg,Tunas,Urbana,Windyville
29061|6462036404748547089|Altamont,Coffey,Gallatin,Jameson,Jamesport,Lock Springs,Pattonsburg,Winston
29063|6442230476974909497|Maysville*2,Amity,Clarksdale,Osborn,Stewartsville,Union Star,Weatherby
29065|65440 65501324160|Boss,Jadwin,Lake Spring,Lenox,Salem
29067|6560838 6575568|Ava,Drury,Squires,Vanzant
29069|638212937474952555763757680 63933|Arbyrd,Campbell,Cardwell,Clarkton,Gibson,Gobler,Holcomb,Hornersville,Kennett,Malden,Rives,Senath,Whiteoak
29071|6301314153739415556606168697273777980848990|Beaufort,Berger,Catawissa,Gerald,Gray Summit,Grubville,Labadie,Leslie,Lonedell,Luebbering,New Haven,Pacific,Robertsville,Saint Albans,Saint Clair,Stanton,Sullivan,Union,Villa Ridge,Washington
29073|63091 650143641616266|Bland,Gasconade,Hermann,Morrison,Mount Sterling,Owensville,Rosebud
29075|6440238536389 64657|Albany,Darlington,Gentry,King City,Mc Fall,Stanberry
29077|65604121948 6573857657081 65801020304050607080910141790979899|Springfield*16,Ash Grove,Bois D Arc,Brookline,Fair Grove,Republic,Strafford,Turners,Walnut Grove,Willard
29079|64641527983|Galt,Laredo,Spickard,Trenton
29081|64424264258677181 6463242|Bethany,Blythedale,Cainsville,Eagleville,Gilman City,Hatfield,Martinsville,New Hampton,Ridgeway
29083|6472635407088 6532360|Blairstown,Calhoun,Clinton,Deepwater,Montrose,Urich,Windsor
29085|656345068 6572432357479|Cross Timbers,Flemington,Hermitage,Pittsburg,Preston,Quincy,Weaubleau,Wheatland
29087|6443751667073|Craig,Forest City,Maitland,Mound City,Oregon
29089|6523048505474|Armstrong,Fayette,Franklin,Glasgow,New Franklin
29091|65548 6562688 65775767788899093|Brandsville,Caulfield,Moody,Mountain View,Peace Valley,Pomona,Pottersville,South Fork,West Plains,Willow Springs
29093|6362021233650566375 65439 65566|Annapolis,Arcadia,Belleview,Bixby,Des Arc,Ironton,Middle Brook,Pilot Knob,Viburnum,Vulcan
29095|640021314151629303450515253545556575863646566707581828688 641010205060809101112131420212324252627282930313233343637383941444546474849687071727980838485878890919293949596979899 6494499|Kansas City*77,Independence*9,Lees Summit*7,Blue Springs*3,Buckner,Grain Valley,Grandview,Greenwood,Levasy,Lone Jack,Oak Grove,Sibley
29097|64755 648010203043032333435364149555759626970|Joplin*4,Alba,Asbury,Avilla,Carl Junction,Carterville,Carthage,Duenweg,Jasper,Neck City,Oronogo,Purcell,Reeds,Sarcoxie,Waco,Webb City
29099|63010121619202325284748495051525357656670|Arnold,Barnhart,Cedar Hill,Crystal City,De Soto,Dittmer,Eureka,Festus,Hematite,Herculaneum,High Ridge,Hillsboro,House Springs,Imperial,Kimmswick,Liguori,Mapaville,Morse Mill,Pevely
29101|64019406193 6473361 6530536|Centerview,Chilhowee,Holden,Kingsville,Knob Noster,Leeton,Warrensburg,Whiteman Air Force Base
29103|63446586064 635313747|Baring,Edina,Hurdland,Knox City,Newark,Novelty,Plevna
29105|6546370 6553643 65632 65722|Conway,Eldridge,Falcon,Lebanon,Lynchburg,Phillipsburg
29107|640011120212237677174769697|Alma,Bates City,Concordia,Corder,Dover,Higginsville,Lexington,Mayview,Napoleon,Odessa,Waverly,Wellington
29109|6484873 656055464 657050712235669|Aurora,Freistatt,Halltown,La Russell,Marionville,Miller,Mount Vernon,Pierce City,Stotts City,Verona,Wentworth
29111|6343538404748525773|Canton,Durham,Ewing,La Belle,La Grange,Lewistown,Monticello,Williamstown
29113|63343474962697077798789|Elsberry,Foley,Hawk Point,Moscow Mills,Old Monroe,Olney,Silex,Troy,Whiteside,Winfield
29115|63557 6462830315153585974|Brookfield,Browning,Bucklin,Laclede,Linneus,Marceline,Meadville,New Boston,Purdin
29117|64601353856648688|Chillicothe,Chula,Dawn,Ludlow,Mooresville,Utica,Wheeling
29119|648314347545661636768 65730|Anderson,Goodman,Lanagan,Noel,Pineville,Powell,Rocky Comfort,South West City,Stella,Tiff City
29121|63431 6353032343839495258 65247|Anabel,Atlanta,Bevier,Callao,Elmer,Ethel,Excello,La Plata,Macon,New Cambria
29123|6364555|Fredericktown,Marquand
29125|6501358 65443 6558082|Belle,Brinktown,Meta,Vichy,Vienna
29127|6340154616371|Hannibal,Maywood,Palmyra,Philadelphia,Taylor
29129|6466173|Mercer,Princeton
29131|6501726324764758283 65486|Brumley,Eldon,Eugene,Iberia,Kaiser,Olean,Saint Elizabeth,Tuscumbia,Ulman
29133|638202334458182|Anniston,Bertrand,Charleston,East Prairie,Wolf Island,Wyatt
29135|65018254246505581|California,Clarksburg,High Point,Jamestown,Latham,Mc Girk,Tipton
29137|63456 6525863758283|Holliday,Madison,Monroe City,Paris,Santa Fe,Stoutsville
29139|63333505159616384 65069|Bellflower,High Hill,Jonesburg,Middletown,Montgomery City,New Florence,Rhineland,Wellsville
29141|65011343738727884 6532954|Barnett,Florence,Fortuna,Gravois Mills,Laurie,Rocky Mount,Stover,Syracuse,Versailles
29143|63828334860626667686970737478|Canalou,Catron,Gideon,Kewanee,Lilbourn,Marston,Matthews,Morehouse,New Madrid,Parma,Portageville,Risco,Tallapoosa
29145|648404244505358646566|Diamond,Fairview,Granby,Neosho,Newtonia,Racine,Saginaw,Seneca,Stark City
29147|644232831323334455557616875767987|Barnard,Burlington Junction,Clearmont,Clyde,Conception,Conception Junction,Elmo,Graham,Guilford,Hopkins,Maryville,Parnell,Pickering,Ravenwood,Skidmore
29149|656069092 6577891|Alton,Couch,Koshkonong,Myrtle,Thayer
29151|6500116243548515485|Argyle,Bonnots Mill,Chamois,Freeburg,Koeltztown,Linn,Loose Creek,Westphalia
29153|656091837556676 657152941606162667384|Bakersfield,Brixey,Dora,Gainesville,Hardenville,Isabella,Noble,Pontiac,Rockbridge,Tecumseh,Theodosia,Thornfield,Udall,Wasola,Zanoni
29155|638262730394051537779|Bragg City,Braggadocio,Caruthersville,Cooter,Deering,Hayti,Holland,Steele,Wardell
29157|63732374648757683|Altenburg,Brazeau,Farrar,Frohna,Mc Bride,Perryville,Uniontown
29159|653010232333435374550|Sedalia*2,Green Ridge,Houstonia,Hughesville,Ionia,La Monte,Mora,Smithton
29161|654010209366162 655295059|Rolla*3,Beulah,Duke,Edgar Springs,Jerome,Newburg,Saint James
29163|633303436394453 6343341|Annada,Ashburn,Bowling Green,Clarksville,Curryville,Eolia,Frankford,Louisiana
29165|6401828799298 64150515253546364 6443944|Camden Point,Dearborn,Edgerton,Farley,Platte City,Riverside,Waldron,Weston
29167|6560113174045496374 657102527|Morrisville*2,Aldrich,Bolivar,Brighton,Dunnegan,Fair Play,Half Way,Humansville,Pleasant Hope,Polk
29169|65452575973 65534568384|Crocker,Devils Elbow,Dixon,Fort Leonard Wood,Laquey,Richland,Saint Robert,Waynesville
29171|635516567 6465572|Livonia,Lucerne,Powersville,Unionville,Worthington
29173|63436596267|Center,New London,Perry,Saverton
29175|6523943445759607078|Cairo,Clark,Clifton Hill,Higbee,Huntsville,Jacksonville,Moberly,Renick
29177|64017353662778485|Camden,Hardin,Henrietta,Lawson,Orrick,Rayville,Richmond
29179|63625293338546566|Black,Bunker,Centerville,Ellington,Lesterville,Redford,Reynolds
29181|639313539425355|Briar,Doniphan,Fairdealing,Gatewood,Naylor,Oxly
29183|6330102030432384146486566676873768586|Saint Charles*4,O Fallon*2,Augusta,Cottleville,Defiance,Flinthill,Foristell,Lake Saint Louis,New Melle,Portage Des Sioux,Saint Peters,Wentzville,West Alton
29185|647243863768189|Osceola*2,Appleton City,Collins,Lowry City,Roscoe
29186|636277073|Bloomsdale,Saint Mary,Sainte Genevieve
29187|6303687 63601242837405153|Bismarck,Bonne Terre,Doe Run,Farmington,French Village,Knob Lick,Leadwood,Park Hills,Valles Mines
29189|6300105061117212226313233343840424344457488 631051417192122232425262728293031323334353637384041434445466798|Florissant*4,Ballwin*3,Chesterfield*3,Wildwood*2,Allenton,Bridgeton,Earth City,Fenton,Hazelwood,Maryland Heights,Saint Ann,Valley Park
29195|65320212730394044474951|Arrow Rock,Blackburn,Emma,Gilliam,Malta Bend,Marshall,Miami,Nelson,Slater,Sweet Springs
29197|6353536414861|Coatsville,Downing,Glenwood,Lancaster,Queen City
29199|6343242 635435563|Arbela,Gorin,Granger,Memphis,Rutledge
29201|637364042586771748084 6380124|Benton,Blodgett,Chaffee,Commerce,Kelso,Morley,Oran,Perkins,Scott City,Sikeston,Vanduser
29203|6543866 6554688|Birch Tree,Eminence,Montier,Winona
29205|6343437394350516869|Bethel,Clarence,Emden,Hunnewell,Lentner,Leonard,Shelbina,Shelbyville
29207|637303538 6382225414650 6393660|Advance,Bell City,Bernie,Bloomfield,Brownwood,Dexter,Dudley,Essex,Grayridge,Puxico
29209|65611243356758186 6572837|Blue Eye,Cape Fair,Crane,Galena,Hurley,Kimberling City,Lampe,Ponce De Leon,Reeds Spring
29211|6354445566066 646454667|Green Castle,Green City,Harris,Humphreys,Milan,Newtown,Pollock,Winigan
29213|656141516275372737980 657012631333940445971|Branson*2,Hollister*2,Bradleyville,Cedarcreek,Forsyth,Kirbyville,Kissee Mills,Mc Clurg,Point Lookout,Powersite,Protem,Ridgedale,Rockaway Beach,Rueter,Taneyville,Walnut Shade
29215|654446468798384 6554252555764707189 65689|Bucyrus,Cabool,Elk Creek,Eunice,Hartshorn,Houston,Huggins,Licking,Plato,Raymondville,Roby,Solo,Success,Summersville,Yukon
29217|6472841506567717278838490|Bronaugh,Deerfield,Harwood,Metz,Milo,Moundville,Nevada,Richards,Schell City,Sheldon,Walker
29219|63342577880818390|Dutzow,Marthasville,Treloar,Truesdale,Truxton,Warrenton,Wright City
29221|6303071 6362226303148606474|Belgrade,Blackwell,Cadet,Caledonia,Fletcher,Irondale,Mineral Point,Potosi,Richwoods,Tiff
29223|63632 63763 6393444505152565763646667|Cascade,Clubb,Greenville,Lodi,Lowndes,Mc Gee,Mill Spring,Patterson,Piedmont,Shook,Silva,Wappapello,Williamsville
29225|6563652 65706134246 72643|Diggins,Fordland,Lead Hill,Marshfield,Niangua,Rogersville,Seymour
29227|6442041568699|Allendale,Denver,Grant City,Sheridan,Worth
29229|656606267 65702041117|Graff,Grovespring,Hartville,Macomb,Mansfield,Mountain Grove,Norwood
29510|63101020304060708091011121315161820394750555657586063646669717778798082889599|Saint Louis*67
30001|5972425323639466162|Dell,Dillon,Glen,Jackson,Lima,Polaris,Wisdom,Wise River
30003|59016222531343550667589|Busby,Crow Agency,Decker,Fort Smith,Garryowen,Hardin,Lodge Grass,Pryor,Saint Xavier,Wyola
30005|59523262729354247|Chinook,Harlem,Hays,Hogeland,Lloyd,Turner,Zurich
30007|59641434447|Radersburg,Toston,Townsend,Winston
30009|59007081314262941687071|Bearcreek,Belfry,Boyd,Bridger,Edgar,Fromberg,Joliet,Red Lodge,Roberts,Roscoe
30011|5931116192432|Alzada,Boyes,Capitol,Ekalaka,Hammond
30013|594010203040506121421436365727780838587|Great Falls*5,Belt,Black Eagle,Cascade,Fort Shaw,Malmstrom AFB,Monarch,Neihart,Sand Coulee,Simms,Stockett,Sun River,Ulm,Vaughn
30015|594204042465060 59520|Big Sandy,Carter,Floweree,Fort Benton,Geraldine,Highwood,Loma
30017|59301363845|Ismay,Kinsey,Miles City,Powderville
30019|59222536376|Flaxville,Peerless,Scobey,Whitetail
30021|59259 593153039|Bloomfield,Glendive,Lindsay,Richey
30023|5971156|Anaconda,Warm Springs
30025|593134454|Baker,Plevna,Willard
30027|59032 5942430415157647189|Coffee Creek,Denton,Forest Grove,Grass Range,Hilger,Lewistown,Moore,Roy,Winifred
30029|599010304111213161920212225262728323637|Kalispell*3,Bigfork,Columbia Falls,Coram,Essex,Hungry Horse,Kila,Lake Mc Donald,Lakeside,Marion,Martin City,Olney,Polebridge,Somers,West Glacier,Whitefish
30031|5971415161718193041525860717273|Bozeman*7,Belgrade,Big Sky,Gallatin Gateway,Manhattan,Three Forks,West Yellowstone,Willow Creek
30033|5905877 59312182237|Angela,Brusett,Cohagen,Jordan,Mosby,Sand Springs
30035|59411172734|Babb,Browning,Cut Bank,East Glacier Park
30037|5904674|Lavina,Ryegate
30039|598323758|Drummond,Hall,Philipsburg
30041|59501212528303240|Box Elder,Gildford,Havre,Hingham,Inverness,Kremlin,Rudyard
30043|59631323438 5972159|Basin,Boulder,Cardwell,Clancy,Jefferson City,Whitehall
30045|594184752626979|Buffalo,Geyser,Hobson,Moccasin,Raynesford,Stanford
30047|59821245560636465 5991014152931|Arlee,Big Arm,Charlo,Dayton,Elmo,Pablo,Polson,Proctor,Ravalli,Rollins,Ronan,Saint Ignatius
30049|59410 5960102042023242526333536394048|Helena*8,Augusta,Canyon Creek,East Helena,Fort Harrison,Lincoln,Marysville,Wolf Creek
30051|5944461 595223145|Chester,Galata,Joplin,Lothair,Whitlash
30053|59917182330333435|Eureka,Fortine,Libby,Rexford,Stryker,Trego,Troy
30055|59214152374|Brockway,Circle,Fort Peck,Vida
30057|5971020293540454749515455|Alder,Cameron,Ennis,Harrison,Mc Allister,Norris,Pony,Sheridan,Silver Star,Twin Bridges,Virginia City
30059|59053 5964245|Martinsdale,Ringling,White Sulphur Springs
30061|598203042666772|Alberton,De Borgia,Haugan,Saint Regis,Saltese,Superior
30063|59801020304060708122325263446475168|Missoula*8,Bonner,Clinton,Condon,Frenchtown,Huson,Lolo,Milltown,Seeley Lake
30065|59054597273|Roundup*2,Melstone,Musselshell
30067|590182027304765818286|Clyde Park,Cooke City,Emigrant,Gardiner,Livingston,Pray,Silver Gate,Springdale,Wilsall
30069|5908487|Teigen,Winnett
30071|59261 5952437384446|Dodson,Loring,Malta,Saco,Whitewater,Zortman
30073|5941625324886|Brady,Conrad,Dupuyer,Heart Butte,Valier
30075|59062 59314174351|Biddle,Broadus,Olive,Otter,Volborg
30077|5971322283133 5984354|Avon,Deer Lodge,Elliston,Garrison,Gold Creek,Helmville,Ovando
30079|593264149|Fallon,Mildred,Terry
30081|59827282933354041707175|Conner,Corvallis,Darby,Florence,Grantsdale,Hamilton,Pinesdale,Stevensville,Sula,Victor
30083|5921721436270|Crane,Fairview,Lambert,Savage,Sidney
30085|592011213182655|Bainville,Brockton,Culbertson,Froid,Poplar,Wolf Point
30087|590030412394383 59323273347|Ashland*2,Birney,Colstrip,Forsyth,Hathaway,Ingomar,Lame Deer,Rosebud,Sumatra
30089|598314445485356597374|Dixon,Heron,Hot Springs,Lonepine,Noxon,Paradise,Plains,Thompson Falls,Trout Creek
30091|59211194247525456575875|Antelope,Dagmar,Homestead,Medicine Lake,Outlook,Plentywood,Raymond,Redstone,Reserve,Westby
30093|5970102030727434850|Butte*5,Divide,Melrose,Ramsay
30095|59001192861636769|Absarokee,Columbus,Fishtail,Nye,Park City,Rapelje,Reed Point
30097|59011335255|Big Timber,Greycliff,Mc Leod,Melville
30099|594192233366768|Bynum,Choteau,Dutton,Fairfield,Pendroy,Power
30101|59435545666748284|Ethridge,Kevin,Ledger,Oilmont,Shelby,Sunburst,Sweet Grass
30103|590103876|Bighorn,Hysham,Sanders
30105|59225303140414448506073|Frazer,Glasgow,Glentana,Hinsdale,Larslan,Nashua,Opheim,Richland,Saint Marie,Vandalia
30107|590367885 59453|Harlowton,Judith Gap,Shawmut,Two Dot
30109|59353|Wibaux
30111|59002061524374457647988 5910102030405060708111214151617|Billings*14,Acton,Ballantine,Broadview,Custer,Huntley,Laurel,Molt,Pompeys Pillar,Shepherd,Worden
31001|68901022550555673|Hastings*2,Ayr,Holstein,Juniata,Kenesaw,Roseland
31003|68636 687202656616473|Brunswick,Clearwater,Elgin,Neligh,Oakdale,Orchard,Royal
31005|69121|Arthur
31007|69345|Harrisburg
31009|6882133 69157|Brewster,Dunning,Purdum
31011|6862027525560|Albion,Cedar Rapids,Petersburg,Primrose,Saint Edward
31013|6930148|Alliance,Hemingford
31015|6871922465577|Bristow,Butte,Lynch,Naper,Spencer
31017|692101417|Ainsworth,Johnstown,Long Pine
31019|68812364045474849586166697076|Kearney*4,Amherst,Elm Creek,Gibbon,Miller,Odessa,Pleasanton,Ravenna,Riverdale,Shelton
31021|6801920384561|Craig,Decatur,Lyons,Oakland,Tekamah
31023|680011436 68624263235586769|Abie,Bellwood,Brainard,Bruno,David City,Dwight,Linwood,Rising City,Surprise,Ulysses
31025|68016374858 6830407474966 684030709135563|Alvo,Avoca,Cedar Creek,Eagle,Elmwood,Greenwood,Louisville,Manley,Murdock,Murray,Nehawka,Plattsmouth,South Bend,Union,Weeping Water
31027|687172736394549717492|Belden,Coleridge,Fordyce,Hartington,Laurel,Magnet,Randolph,Saint Helena,Wynot
31029|69023273345|Champion,Enders,Imperial,Wauneta
31031|69135 6920111121618192021|Cody,Crookston,Elsmere,Kilgore,Merriman,Nenzel,Sparks,Valentine,Wood Lake
31033|691314149566062|Sidney*2,Dalton,Gurley,Lodgepole,Potter
31035|68452 68933343538414454757980|Clay Center,Deweese,Edgar,Fairfield,Glenvil,Harvard,Inland,Ong,Saronville,Sutton,Trumbull
31037|6862941435961|Clarkson,Howells,Leigh,Rogers,Schuyler
31039|68004 687168891|Bancroft,Beemer,West Point,Wisner
31041|68813142225285556607481 69120|Anselmo,Ansley,Arnold,Broken Bow,Callaway,Comstock,Mason City,Merna,Oconto,Sargent,Westerville
31043|68030 68731414376|Dakota City,Homer,Hubbard,Jackson,South Sioux City
31045|69337395467|Chadron,Crawford,Marsland,Whitney
31047|68834506378 69029 691303871|Cozad,Eddyville,Farnam,Gothenburg,Lexington,Overton,Sumner,Willow Island
31049|6912229|Big Springs,Chappell
31051|687102832335157708485|Allen,Concord,Dixon,Emerson,Maskell,Newcastle,Ponca,Wakefield,Waterbury
31053|68025263144576372 68621334964|Fremont*2,Ames,Dodge,Hooper,Nickerson,North Bend,Scribner,Snyder,Uehling,Winslow
31055|6800710226469 68101020304050607080910111214161718192022242730313234353739424445525455647275767879808182839798|Omaha*49,Bennington,Boys Town,Elkhorn,Valley,Waterloo
31057|69021303741|Benkelman,Haigler,Max,Parks
31059|68351546165 68406163644|Exeter,Fairmont,Geneva,Grafton,Milligan,Ohiowa,Shickley,Strang
31061|68929323947607281|Bloomington,Campbell,Franklin,Hildreth,Naponee,Riverton,Upland
31063|6902528383942|Curtis,Eustis,Maywood,Moorefield,Stockville
31065|689222636464867 6902246|Arapahoe,Beaver City,Cambridge,Edison,Hendley,Holbrook,Oxford,Wilsonville
31067|6830109101828315781 68415225866|Adams,Barneston,Beatrice,Blue Springs,Clatonia,Cortland,Filley,Liberty,Odell,Pickrell,Virginia,Wymore
31069|69147485490|Oshkosh*2,Lewellen,Lisco
31071|68823|Burwell
31073|6893776|Elwood,Smithfield
31075|693335066|Ashby,Hyannis,Whitman
31077|68665 688427582|Greeley,Scotia,Spalding,Wolbach
31079|68801020310243283|Grand Island*3,Alda,Cairo,Doniphan,Wood River
31081|688184143465465|Aurora,Giltner,Hampton,Hordville,Marquette,Phillips
31083|6892066697177|Alma,Orleans,Ragan,Republican City,Stamford
31085|69032|Hayes Center
31087|69024404344|Culbertson,Palisade,Stratton,Trenton
31089|687111325343542636680|Amelia,Atkinson,Chambers,Emmet,Ewing,Inman,Oneill,Page,Stuart
31091|69152|Mullen
31093|688203135387273|Boelus,Dannebrog,Elba,Farwell,Saint Libory,Saint Paul
31095|6833842505277 684242940|Daykin,Diller,Endicott,Fairbury,Jansen,Plymouth,Reynolds,Steele City
31097|683293248 6844350|Cook,Crab Orchard,Elk Creek,Sterling,Tecumseh
31099|68924455982|Axtell,Heartwell,Minden,Wilcox
31101|6912744465355|Brule,Keystone,Lemoyne,Ogallala,Paxton
31103|6875378|Mills,Springview
31105|691283345|Bushnell,Dix,Kimball
31107|6871824293060838689|Bloomfield,Center,Creighton,Crofton,Niobrara,Verdigre,Wausa,Winnetoon
31109|683173639586872 6840204192830386162 6850102030405060708091012141617202122232426272829313242448388|Lincoln*29,Bennet,Davey,Denton,Firth,Hallam,Hickman,Malcolm,Martell,Panama,Raymond,Roca,Sprague,Walton,Waverly
31111|691010323324351656970|North Platte*2,Brady,Dickens,Hershey,Maxwell,Sutherland,Wallace,Wellfleet
31113|69163|Stapleton
31115|68879|Taylor
31117|69167|Tryon
31119|68701021548525881|Norfolk*2,Battle Creek,Madison,Meadow Grove,Newman Grove,Tilden
31121|6862863 68816262764|Archer,Central City,Chapman,Clarks,Palmer,Silver Creek
31123|69125 693313436|Angora,Bayard,Bridgeport,Broadwater
31125|686233840|Belgrade,Fullerton,Genoa
31127|6830520217879 6841421|Auburn,Brock,Brownville,Johnson,Julian,Nemaha,Peru
31129|689435761647478|Hardy,Lawrence,Nelson,Oak,Ruskin,Superior
31131|68324444682 684101718464854|Burr,Douglas,Dunbar,Lorton,Nebraska City,Otoe,Palmyra,Syracuse,Talmage,Unadilla
31133|683234580 684204147|Burchard,Du Bois,Lewiston,Pawnee City,Steinauer,Table Rock
31135|69134405068|Elsie,Grant,Madrid,Venango
31137|6892327404958|Atlanta,Bertrand,Funk,Holdrege,Loomis
31139|6873847656769|Hadar,Mclean,Osmond,Pierce,Plainview
31141|6860102313442444753|Columbus*2,Creston,Duncan,Humphrey,Lindsay,Monroe,Platte Center
31143|68651546266|Osceola,Polk,Shelby,Stromsburg
31145|6900120263436|Bartley,Danbury,Indianola,Lebanon,Mc Cook
31147|683375576 6843133374257|Dawson,Falls City,Humboldt,Rulo,Salem,Shubert,Stella,Verdon
31149|6871459|Bassett,Newport
31151|68333414359 68445536465|Crete,De Witt,Dorchester,Friend,Swanton,Tobias,Western,Wilber
31153|6800528465659 6811323283336384757|Bellevue*3,Papillion*2,Gretna,La Vista,Offutt AFB,Springfield,St Columbans
31155|68003151718334041425065667073 68648|Ashland,Cedar Bluffs,Ceresco,Colon,Ithaca,Malmo,Mead,Memphis,Morse Bluff,Prague,Valparaiso,Wahoo,Weston,Yutan
31157|693415253555657586163|Scottsbluff*2,Gering,Lyman,Mcgrew,Melbeta,Minatare,Mitchell,Morrill
31159|6831314306064 6840523343956|Beaver Crossing,Bee,Cordova,Garland,Goehner,Milford,Pleasant Dale,Seward,Staplehurst,Utica
31161|69335404347516065|Bingham,Ellsworth,Gordon,Hay Springs,Lakeside,Rushville,Whiteclay
31163|6881744525371|Ashton,Hazard,Litchfield,Loup City,Rockville
31165|69346|Harrison
31167|6876879|Pilger,Stanton
31169|6830315222526273540627075|Alexandria,Belvidere,Bruning,Byron,Carleton,Chester,Davenport,Deshler,Gilead,Hebron,Hubbell
31171|691426166|Halsey,Seneca,Thedford
31173|680394755626771|Macy,Pender,Rosalie,Thurston,Walthill,Winnebago
31175|68815375962|Arcadia,Elyria,North Loup,Ord
31177|68002080923293468|Blair*2,Arlington,Fort Calhoun,Herman,Kennard,Washington
31179|68723408790|Carroll,Hoskins,Wayne,Winside
31181|6892830425270|Bladen,Blue Hill,Guide Rock,Inavale,Red Cloud
31183|6862237|Bartlett,Ericson
31185|68316196771 684016067|Benedict,Bradshaw,Gresham,Henderson,Mc Cool Junction,Waco,York
32001|894060796|Fallon*3
32003|8890105 890020405060709111214151618192124252627282930313233343637394044465253547074778184858687 89101020304050607080910111213141516171819202122232425262728293031323334353637383940414243444546474849505152535455565758596061626364656669707377787980838591939599|Las Vegas*77,Henderson*12,North Las Vegas*10,Mesquite*3,The Lakes*3,Boulder City*2,Coyote Springs*2,Indian Springs*2,Jean*2,Laughlin*2,Blue Diamond,Bunkerville,Cal Nev Ari,Logandale,Moapa,Nellis AFB,Overton,Searchlight,Sloan
32005|8941011132344484960 89705|Gardnerville*2,Genoa,Glenbrook,Minden,Stateline,Wellington,Zephyr Cove
32007|8980102031522232425262830313233343583|Elko*3,Carlin,Deeth,Halleck,Jackpot,Jarbidge,Lamoille,Montello,Mountain City,Owyhee,Ruby Valley,Spring Creek,Tuscarora,Wells,West Wendover
32009|890101347|Dyer,Goldfield,Silverpeak
32011|89316 89821|Crescent Valley,Eureka
32013|8940414212526384546|Winnemucca*2,Denio,Golconda,Mc Dermitt,Orovada,Paradise Valley,Valmy
32015|89310 89820|Austin,Battle Mountain
32017|890010817424367|Alamo,Caliente,Hiko,Panaca,Pioche
32019|894030828293047|Dayton,Fernley,Silver City,Silver Springs,Smith,Yerington
32021|89415202227|Hawthorne,Luning,Mina,Schurz
32023|89003202223414548496061 89314 89409|Pahrump*4,Amargosa Valley,Beatty,Duckwater,Gabbs,Manhattan,Mercury,Round Mountain,Tonopah
32027|8941819|Imlay,Lovelock
32029|8943740|Virginia City
32031|89402051224313233343536394142505152 895010203040506070809101112131519202123335557709599 89704|Reno*24,Sparks*7,Incline Village*3,Crystal Bay,Empire,Gerlach,Nixon,Sun Valley,Verdi,Wadsworth,Washoe Valley
32033|893011115171819|Ely*2,Baker,Lund,Mc Gill,Ruth
32510|897010203061112131421|Carson City*10
33001|032182025263746474952535669899899 038091037|Tilton*3,Laconia*2,Alton,Alton Bay,Barnstead,Belmont,Center Barnstead,Center Harbor,Gilford,Gilmanton,Gilmanton Iron Works,Lochmere,Meredith,New Hampton,Sanbornton,Winnisquam
33003|032275459 038121314161718303236384546474950536064727582838690949697|Bartlett,Center Conway,Center Ossipee,Center Sandwich,Center Tuftonboro,Chocorua,Conway,East Wakefield,Eaton Center,Effingham,Freedom,Glen,Intervale,Jackson,Kearsarge,Madison,Melvin Village,Mirror Lake,Moultonborough,North Conway,North Sandwich,Ossipee,Sanbornville,Silver Lake,South Tamworth,Tamworth,West Ossipee,Wolfeboro,Wolfeboro Falls,Wonalancet
33005|0343135414344454647485051525556576162646566676970 03602040809|Keene*2,Alstead,Ashuelot,Chesterfield,Drewsville,Dublin,Fitzwilliam,Gilsum,Harrisville,Hinsdale,Jaffrey,Marlborough,Marlow,Nelson,North Walpole,Rindge,Spofford,Stoddard,Sullivan,Swanzey,Troy,Walpole,West Chesterfield,West Swanzey,Westmoreland,Winchester
33007|03570757679818283848889909293959798|Berlin,Bretton Woods,Colebrook,Errol,Gorham,Groveton,Jefferson,Lancaster,Milan,Mount Washington,North Stratford,Pittsburg,Randolph,Twin Mountain,West Stewartstown,Whitefield
33009|0321517222338404145516264667479828593 0356174808586 037404148495055566566686971747779808485|Lebanon*2,Ashland,Bath,Bethlehem,Bristol,Campton,Canaan,Enfield,Enfield Center,Etna,Franconia,Glencliff,Grafton,Hanover,Haverhill,Hebron,Holderness,Lincoln,Lisbon,Littleton,Lyme,Lyme Center,Monroe,North Haverhill,North Woodstock,Orford,Piermont,Pike,Plymouth,Rumney,Stinson Lake,Sugar Hill,Thornton,Warren,Waterville Valley,Wentworth,West Lebanon,Woodstock,Woodsville
33011|0303133434547484951525455576061626364707176828486 03101020304050708091011 0324481 0344042495868|Manchester*9,Nashua*5,Amherst,Antrim,Bedford,Bennington,Brookline,Francestown,Goffstown,Greenfield,Greenville,Hancock,Hillsborough,Hollis,Hudson,Litchfield,Lyndeborough,Merrimack,Milford,Mont Vernon,New Boston,New Ipswich,Pelham,Peterborough,Temple,Weare,West Peterborough,Wilton
33013|03046 03106 0321621242930313334354243555758606368727375767887 033010203040507|Concord*4,Andover,Bow,Bradford,Canterbury,Chichester,Contoocook,Danbury,Dunbarton,East Andover,Elkins,Epsom,Franklin,Henniker,Hill,Hooksett,Loudon,New London,Newbury,North Sutton,Pittsfield,Salisbury,South Newbury,South Sutton,Suncook,Warner,Wilmot
33015|0303234363738404142445373777987 032619091 03801020304051119262733404142434448545657585962657071737485|Portsmouth*4,Hampton*2,Atkinson,Auburn,Candia,Chester,Danville,Deerfield,Derry,East Candia,East Derry,East Hampstead,East Kingston,Epping,Exeter,Fremont,Greenland,Hampstead,Hampton Falls,Kingston,Londonderry,New Castle,Newfields,Newington,Newmarket,Newton,Newton Junction,North Hampton,North Salem,Northwood,Nottingham,Plaistow,Raymond,Rye,Rye Beach,Salem,Sandown,Seabrook,Stratham,West Nottingham,Windham
33017|0381520212223242535395152556166676869788487|Rochester*4,Dover*3,Barrington,Center Strafford,Durham,Farmington,Lee,Madbury,Milton,Milton Mills,New Durham,Rollinsford,Somersworth,Strafford,Union
33019|0328084 03601030507 0374345465152535470738182|Acworth,Charlestown,Claremont,Cornish,Cornish Flat,Georges Mills,Goshen,Grantham,Guild,Lempster,Meriden,Newport,Plainfield,South Acworth,Springfield,Sunapee,Washington
34001|08037 082010305131517202125313234404144 08310171926304041424650 084010203040506|Atlantic City*3,Absecon*2,Brigantine,Buena,Cologne,Dorothy,Egg Harbor City,Egg Harbor Township,Elwood,Estell Manor,Hammonton,Landisville,Leeds Point,Linwood,Longport,Margate City,Mays Landing,Milmay,Minotola,Mizpah,Newtonville,Northfield,Oceanville,Pleasantville,Pomona,Port Republic,Richland,Somers Point,Ventnor City
34003|07010202224263157707172737475 07401071017233032364650515258638195 076010203040506070820212426272830313240414243444546474849505253565760616263667075767799|Hackensack*2,Mahwah*2,Paramus*2,Ridgewood*2,Teterboro*2,Allendale,Alpine,Bergenfield,Bogota,Carlstadt,Cliffside Park,Closter,Cresskill,Demarest,Dumont,East Rutherford,Edgewater,Elmwood Park,Emerson,Englewood,Englewood Cliffs,Fair Lawn,Fairview,Fort Lee,Franklin Lakes,Garfield,Glen Rock,Harrington Park,Hasbrouck Heights,Haworth,Hillsdale,Ho Ho Kus,Leonia,Little Ferry,Lodi,Lyndhurst,Maywood,Midland Park,Montvale,Moonachie,New Milford,North Arlington,Northvale,Norwood,Oakland,Oradell,Palisades Park,Park Ridge,Ramsey,Ridgefield,Ridgefield Park,River Edge,Rochelle Park,Rutherford,Saddle Brook,Saddle River,South Hackensack,Teaneck,Tenafly,Township Of Washington,Waldwick,Wallington,Westwood,Wood Ridge,Woodcliff Lake,Wyckoff
34005|08010111516192236414246485253545557606465687375767788 08224 085051115185462 0864041|Joint Base Mdl*2,Riverton*2,Beverly,Birmingham,Bordentown,Browns Mills,Burlington,Chatsworth,Chesterfield,Columbus,Cookstown,Florence,Hainesport,Jobstown,Juliustown,Lumberton,Maple Shade,Marlton,Medford,Moorestown,Mount Holly,Mount Laurel,New Gretna,New Lisbon,Palmyra,Pemberton,Rancocas,Riverside,Roebling,Vincentown,Willingboro,Wrightstown
34007|080020304070912182126293031333435434549597881838489919599 08101020304050607080910|Camden*5,Cherry Hill*3,Bellmawr*2,Atco,Audubon,Barrington,Berlin,Blackwood,Cedar Brook,Clementon,Collingswood,Gibbsboro,Glendora,Gloucester City,Haddon Heights,Haddonfield,Lawnside,Magnolia,Merchantville,Mount Ephraim,Oaklyn,Pennsauken,Runnemede,Sicklerville,Somerdale,Stratford,Voorhees,Waterford Works,West Berlin,Winslow
34009|082020410121418192326304243454647485051526070|Avalon,Cape May,Cape May Court House,Cape May Point,Dennisville,Goshen,Green Creek,Marmora,Ocean City,Ocean View,Rio Grande,Sea Isle City,South Dennis,South Seaville,Stone Harbor,Strathmere,Tuckahoe,Villas,Whitesboro,Wildwood,Woodbine
34011|083021113141516202123242729324548495253606162|Vineland*3,Bridgeton,Cedarville,Deerfield Street,Delmont,Dividing Creek,Dorchester,Fairton,Fortescue,Greenwich,Heislerville,Leesburg,Mauricetown,Millville,Newport,Port Elizabeth,Port Norris,Rosenhayn,Shiloh
34013|07003040607091718192128394041424344505152687879 07101020304050607080910111214758284888991929394959899|Newark*22,East Orange*3,Caldwell*2,Montclair*2,Orange*2,Belleville,Bloomfield,Cedar Grove,Essex Fells,Fairfield,Glen Ridge,Irvington,Livingston,Maplewood,Millburn,Nutley,Roseland,Short Hills,South Orange,Verona,West Orange
34015|0801420252728323951566162636671748085869093949697 0831222284344|Bridgeport,Clarksboro,Clayton,Ewan,Franklinville,Gibbstown,Glassboro,Grenloch,Harrisonville,Malaga,Mantua,Mickleton,Monroeville,Mount Royal,Mullica Hill,National Park,Newfield,Paulsboro,Pitman,Richwood,Sewell,Swedesboro,Thorofare,Wenonah,Westville,Williamstown,Woodbury,Woodbury Heights
34017|070022930324786879394969799 073020304050607080910119599|Jersey City*13,Kearny*2,Secaucus*2,Bayonne,Harrison,Hoboken,North Bergen,Union City,Weehawken,West New York
34019|07830 07979 0853051565759 088010203040922252627293334485867687085878889|Annandale,Asbury,Baptistown,Bloomsbury,Califon,Clinton,Flemington,Frenchtown,Glen Gardner,Hampton,High Bridge,Lambertville,Lebanon,Little York,Milford,Oldwick,Pittstown,Pottersville,Quakertown,Readington,Ringoes,Rosemont,Sergeantsville,Stanton,Stockton,Three Bridges,Whitehouse,Whitehouse Station
34021|085122025344041424344506061 086010203040506070809101118192025282938454647485066909195|Trenton*25,Princeton*5,Cranbury,Hightstown,Hopewell,Lawrence Township,Pennington,Princeton Junction,Robbinsville,Titusville,Windsor
34023|07001086467778095 08536 0881012161718202428303132374046505254555759616263717279828499 08901020304050622338889|New Brunswick*8,Edison*5,Perth Amboy*2,Piscataway*2,Sayreville*2,Avenel,Carteret,Colonia,Dayton,Dunellen,East Brunswick,Fords,Helmetta,Highland Park,Iselin,Keasbey,Kendall Park,Metuchen,Middlesex,Milltown,Monmouth Junction,Monroe Township,North Brunswick,Old Bridge,Parlin,Plainsboro,Port Reading,Sewaren,South Amboy,South Plainfield,South River,Spotswood,Woodbridge
34025|07701020304091011121516171819202122232426272830313233343537383940464748505152535455565758606263646599 085011014263555 08720303650|Belmar*2,Eatontown*2,Millstone Township*2,Neptune*2,Red Bank*2,Adelphia,Allenhurst,Allentown,Allenwood,Asbury Park,Atlantic Highlands,Avon By The Sea,Belford,Bradley Beach,Brielle,Cliffwood,Colts Neck,Cream Ridge,Deal,Englishtown,Fair Haven,Farmingdale,Fort Monmouth,Freehold,Hazlet,Highlands,Holmdel,Howell,Imlaystown,Keansburg,Keyport,Leonardo,Lincroft,Little Silver,Long Branch,Manasquan,Marlboro,Matawan,Middletown,Monmouth Beach,Morganville,Navesink,Oakhurst,Ocean Grove,Oceanport,Port Monmouth,Roosevelt,Rumson,Sea Girt,Shrewsbury,Spring Lake,Tennent,West Long Branch,Wickatunk
34027|0700534354546545882 0740538404457 07801020306283436424547495052535657666970767885 07926272830323335364045465060616263707680818399|Morristown*3,Whippany*3,Dover*2,Boonton,Brookside,Budd Lake,Butler,Cedar Knolls,Chatham,Chester,Convent Station,Denville,East Hanover,Flanders,Florham Park,Gillette,Green Village,Hibernia,Ironia,Kenvil,Lake Hiawatha,Lake Hopatcong,Landing,Ledgewood,Lincoln Park,Long Valley,Madison,Mendham,Millington,Mine Hill,Montville,Morris Plains,Mount Arlington,Mount Freedom,Mount Tabor,Mountain Lakes,Netcong,New Vernon,Oak Ridge,Parsippany,Pequannock,Picatinny Arsenal,Pine Brook,Pompton Plains,Randolph,Riverdale,Rockaway,Schooleys Mountain,Stirling,Succasunna,Towaco,Wharton
34029|080050608508792 0852733 087012122232431323334353839404142515253545556575859|Toms River*5,Brick*2,Barnegat,Barnegat Light,Bayville,Beach Haven,Beachwood,Forked River,Island Heights,Jackson,Lakehurst,Lakewood,Lanoka Harbor,Lavallette,Manahawkin,Manchester Township,Mantoloking,New Egypt,Normandy Beach,Ocean Gate,Pine Beach,Point Pleasant Beach,Seaside Heights,Seaside Park,Tuckerton,Waretown,West Creek
34031|070111213141555 074032021243542566570747780 0750102030405060708091011121314222433384344|Paterson*14,Clifton*5,Wayne*3,Haledon*2,Hawthorne*2,Totowa*2,Bloomingdale,Haskell,Hewitt,Little Falls,Newfoundland,Passaic,Pompton Lakes,Ringwood,Wanaque,West Milford
34033|080012338676970727998 0831847|Alloway,Deepwater,Elmer,Hancocks Bridge,Norma,Pedricktown,Penns Grove,Pennsville,Quinton,Salem,Woodstown
34035|0705969 079202124313438397778 0850204285358 0880507212335364453697375768090|Somerset*2,Basking Ridge,Bedminster,Belle Mead,Bernardsville,Blawenburg,Bound Brook,Bridgewater,Far Hills,Flagtown,Franklin Park,Gladstone,Hillsborough,Kingston,Liberty Corner,Lyons,Manville,Martinsville,Neshanic Station,Peapack,Pluckemin,Raritan,Rocky Hill,Skillman,Somerville,South Bound Brook,Warren,Watchung,Zarephath
34037|074161819222839606162 078212226273739434851556071747577798190|Branchville*2,Andover,Augusta,Franklin,Glasser,Glenwood,Greendell,Hamburg,Highland Lakes,Hopatcong,Lafayette,Layton,Mc Afee,Middleville,Montague,Newton,Ogdensburg,Sparta,Stanhope,Stillwater,Stockholm,Sussex,Swartswood,Tranquility,Vernon,Wallpack Center
34039|070162327333660616263656676818388909192 0720102030405060708 07901022274|Elizabeth*4,Plainfield*4,Summit*2,Westfield*2,Berkeley Heights,Clark,Cranford,Elizabethport,Fanwood,Garwood,Hillside,Kenilworth,Linden,Mountainside,New Providence,Rahway,Roselle,Roselle Park,Scotch Plains,Springfield,Union,Vauxhall
34041|078202325293132333840444663658082 088086586|Allamuchy,Belvidere,Blairstown,Broadway,Buttzville,Changewater,Columbia,Delaware,Great Meadows,Hackettstown,Hope,Johnsonburg,Oxford,Phillipsburg,Port Murray,Stewartsville,Vienna,Washington
35001|87008224759 8710102030405060708091011121314151617192021222325315153545865768184858790919293949596979899|Albuquerque*43,Cedar Crest,Isleta,Kirtland AFB,Sandia Park,Tijeras
35003|878202124272930 88039|Aragon,Datil,Glenwood,Luna,Pie Town,Quemado,Reserve
35005|882010203303253|Roswell*3,Dexter,Hagerman,Lake Arthur
35006|8700507142021263438404951 873152157|Bluewater,Casa Blanca,Cubero,Fence Lake,Grants,Laguna,Milan,New Laguna,Paguate,Pinehill,Pueblo Of Acoma,Ramah,San Fidel,San Rafael
35007|8771014182829404749|Angel Fire,Cimarron,Eagle Nest,Maxwell,Miami,Raton,Springer,Ute Park
35009|8810102031220243335|Clovis*2,Broadview,Cannon AFB,Grady,Melrose,Saint Vrain,Texico
35011|881193436|Fort Sumner,Taiban,Yeso
35013|87936374041 880010203040506082124273233444647485254586372|Las Cruces*5,Anthony,Berino,Chamberino,Dona Ana,Fairacres,Garfield,Hatch,La Mesa,Mesilla,Mesilla Park,Mesquite,Organ,Radium Springs,Rincon,Salem,San Miguel,Santa Teresa,Sunland Park,Vado,White Sands Missile Range
35015|88210112021505455566368|Artesia*2,Carlsbad*2,Hope,Lakewood,Loco Hills,Loving,Malaga,Whites City
35017|880222325262834363840414349515355616265|Silver City*2,Arenas Valley,Bayard,Buckhorn,Cliff,Faywood,Fort Bayard,Gila,Hachita,Hanover,Hurley,Mimbres,Mule Creek,Pinos Altos,Redrock,Santa Clara,Tyrone
35019|8771124 88353 8841735|Anton Chico,Cuervo,La Loma,Santa Rosa,Vaughn
35021|877303343|Mills,Mosquero,Roy
35023|88009204556|Animas,Lordsburg,Playas,Rodeo
35025|88114 882133140414244526062646567|Hobbs*4,Caprock,Crossroads,Eunice,Jal,Lovington,Maljamar,Mcdonald,Monument,Tatum
35027|87011 883011216182324363841434546485155|Ruidoso*2,Alto,Capitan,Carrizozo,Claunch,Corona,Fort Stanton,Glencoe,Hondo,Lincoln,Nogal,Picacho,Ruidoso Downs,San Patricio,Tinnie
35028|875444547|Los Alamos*2,White Rock
35029|880293031|Deming*2,Columbus
35031|87045 8730102051011121316171920222325262728476575|Gallup*3,Brimhall,Church Rock,Continental Divide,Crownpoint,Fort Wingate,Gamerco,Jamestown,Mentmore,Mexican Springs,Navajo,Prewitt,Rehoboth,Smith Lake,Thoreau,Tohatchi,Vanderwagen,Yatahey,Zuni
35033|877121315222332343536505253|Buena Vista,Chacon,Cleveland,Guadalupita,Holman,Mora,Ocate,Ojo Feliz,Rainsville,Valmora,Wagon Mound,Watrous
35035|88081 88310111417253037394042444749505254|Alamogordo*2,Bent,Chaparral,Cloudcroft,High Rolls Mountain Park,Holloman Air Force Base,La Luz,Mayhill,Mescalero,Orogrande,Pinon,Sacramento,Sunspot,Timberon,Tularosa,Weed
35037|88121 88401112627303334|Bard,House,Logan,Mcalister,Nara Visa,Quay,San Jon,Tucumcari
35039|87012172964 87510111516182022232728303132333739484951546675788182|Espanola*2,Abiquiu,Alcalde,Canjilon,Canones,Cebolla,Chama,Chimayo,Cordova,Coyote,Dixon,Dulce,El Rito,Embudo,Gallina,Hernandez,La Madera,Lindrith,Los Ojos,Medanales,Ohkay Owingeh,Ojo Caliente,Petaca,Tierra Amarilla,Truchas,Vallecitos,Velarde,Youngsville
35041|88113151618222325263032|Causey,Dora,Elida,Floyd,Kenna,Lingo,Milnesand,Pep,Portales,Rogers
35043|87001041318242527414344464852537283 871244474|Rio Rancho*3,Algodones,Bernalillo,Cochiti Lake,Cochiti Pueblo,Corrales,Counselor,Cuba,Jemez Pueblo,Jemez Springs,La Jara,Pena Blanca,Placitas,Ponderosa,Regina,San Ysidro,Santo Domingo Pueblo
35045|87037 87364 874010210121315161718192021556199|Farmington*3,Aztec,Blanco,Bloomfield,Flora Vista,Fruitland,Kirtland,La Plata,Nageezi,Navajo Dam,Newcomb,Sanostee,Sheep Springs,Shiprock,Waterflow
35047|8753852606265697383 8770131424546 88416213139|Conchas Dam,Garita,Ilfeld,Las Vegas,Montezuma,Newkirk,Pecos,Ribera,Rociada,Rowe,San Jose,Sapello,Serafina,Solano,Tererro,Trementina,Villanueva
35049|870101556 875010203040506070809354067749294|Santa Fe*11,Cerrillos,Edgewood,Glorieta,Lamy,Santa Cruz,Stanley,Tesuque
35051|8790130313335394243 88042|Arrey,Caballo,Derry,Elephant Butte,Hillsboro,Monticello,Truth Or Consequences,Williamsburg,Winston
35053|870062862 878012325283132|Bosque,La Joya,Lemitar,Magdalena,Polvadera,San Acacia,San Antonio,Socorro,Veguita
35055|8751213141719212425294353565758647176777980|Amalia,Arroyo Hondo,Arroyo Seco,Carson,Cerro,Chamisal,Costilla,El Prado,Llano,Penasco,Questa,Ranchos De Taos,Red River,San Cristobal,Taos,Taos Ski Valley,Trampas,Tres Piedras,Vadito,Valdez
35057|8700916323536616370 88321|Cedarvale,Clines Corners,Encino,Estancia,Mcintosh,Moriarty,Mountainair,Torreon,Willard
35059|8841014151819222436|Amistad,Capulin,Clayton,Des Moines,Folsom,Gladstone,Grenville,Sedan
35061|870022331426068|Belen,Bosque Farms,Jarales,Los Lunas,Peralta,Tome
36001|1200709234145464754555967778485 12107102028434758596183868993 1220102030405060708091011121420222324252627282930313233343536373839404142434445464748495052555657606188 12469|Albany*50,Alcove,Altamont,Berne,Clarksville,Coeymans,Coeymans Hollow,Cohoes,Delmar,Dormansville,East Berne,Feura Bush,Glenmont,Guilderland,Guilderland Center,Knox,Latham,Medusa,Newtonville,Preston Hollow,Ravena,Rensselaerville,Selkirk,Slingerlands,South Bethlehem,Voorheesville,Watervliet,Westerlo
36003|14029 1470708091114151721273539444554747786 14802030406132280849597|Alfred,Alfred Station,Allentown,Alma,Almond,Andover,Angelica,Belfast,Belmont,Black Creek,Bolivar,Canaseraga,Caneadea,Centerville,Ceres,Cuba,Fillmore,Friendship,Houghton,Hume,Little Genesee,Richburg,Rushford,Scio,Swain,Wellsville,West Clarksville,Whitesville
36005|1045152535455565758596061626364656667686970717273747599|Bronx*26
36007|1373744454648495460616263778790949597 138021326334850516265 1390102030405|Binghamton*5,Endicott*3,Vestal*2,Bible School Park,Castle Creek,Chenango Bridge,Chenango Forks,Conklin,Corbettsville,Deposit,Endwell,Glen Aubrey,Harpursville,Johnson City,Killawog,Kirkwood,Lisle,Maine,Nineveh,Ouaquaga,Port Crane,Tunnel,Whitney Point,Windsor
36009|1404142606570 14101293338687173 147061926293031374143485153556066707278798388|Allegany,Cattaraugus,Conewango Valley,Dayton,Delevan,East Otto,East Randolph,Ellicottville,Farmersville Station,Franklinville,Freedom,Gowanda,Great Valley,Hinsdale,Kill Buck,Leon,Limestone,Little Valley,Machias,Olean,Otto,Perrysburg,Portville,Randolph,Saint Bonaventure,Salamanca,Sandusky,South Dayton,Steamburg,Versailles,West Valley,Westons Mills,Yorkshire
36011|13021222426333464718192 13111131718394047566066|Auburn*3,Aurora,Cato,Cayuga,Fair Haven,Genoa,King Ferry,Locke,Martville,Meridian,Montezuma,Moravia,Poplar Ridge,Port Byron,Scipio Center,Sterling,Union Springs,Weedsport
36013|140486263 141353666 14701021012161820222324283233363840424750525657586769758182848587|Jamestown*2,Ashville,Bemus Point,Brocton,Cassadaga,Celoron,Chautauqua,Cherry Creek,Clymer,Dewittville,Dunkirk,Ellington,Falconer,Findley Lake,Forestville,Fredonia,Frewsburg,Gerry,Greenhurst,Kennedy,Lakewood,Lily Dale,Maple Springs,Mayville,Niobe,Panama,Portland,Ripley,Sheridan,Sherman,Silver Creek,Sinclairville,Stockton,Stow,Van Buren Point,Westfield
36015|1481416253845616471728994 149010203040525|Elmira*6,Big Flats,Breesport,Chemung,Erin,Horseheads,Lowman,Millport,Pine City,Pine Valley,Van Etten,Wellsburg
36017|131243655 134116064 1373033587880 138010914153032414344|Afton,Bainbridge,East Pharsalia,Greene,Guilford,Mc Donough,Mount Upton,New Berlin,North Norwich,North Pitcher,Norwich,Oxford,Pitcher,Plymouth,Sherburne,Smithville Flats,Smyrna,South New Berlin,South Otselic,South Plymouth
36019|12901031011121819212324293334355255585962727879818592|Keeseville*3,Lyon Mountain*2,Plattsburgh*2,Altona,Au Sable Forks,Cadyville,Champlain,Chazy,Churubusco,Dannemora,Ellenburg,Ellenburg Center,Ellenburg Depot,Mooers,Mooers Forks,Morrisonville,Peru,Redford,Rouses Point,Saranac,Schuyler Falls,West Chazy
36021|12017242937506075 121061525303236657273748495 125020313161721232629303441446593|Ancram,Ancramdale,Austerlitz,Brainard,Canaan,Chatham,Claverack,Columbiaville,Copake,Copake Falls,Craryville,East Chatham,Elizaville,Germantown,Ghent,Hillsdale,Hollowville,Hudson,Kinderhook,Livingston,Malden Bridge,Mellenville,New Lebanon,Niverville,North Chatham,Old Chatham,Philmont,Spencertown,Stottville,Stuyvesant,Stuyvesant Falls,Valatie,West Copake,West Lebanon
36023|1304045567787 131014158 1373884 1380363|Blodgett Mills,Cincinnatus,Cortland,East Homer,Harford,Homer,Little York,Marathon,Mc Graw,Preble,Truxton,Willet
36025|12167 1240621303438555974 12760 13731394050515253555657747582838688 13804063738394246475660|Andes,Arkville,Bloomville,Bovina Center,Davenport,Davenport Center,Delancey,Delhi,Denver,Downsville,East Branch,East Meredith,Fishs Eddy,Fleischmanns,Franklin,Grand Gorge,Halcottsville,Hamden,Hancock,Harpersfield,Hobart,Long Eddy,Margaretville,Masonville,Meridale,New Kingston,Roxbury,Shinhopple,Sidney,Sidney Center,South Kortright,Stamford,Treadwell,Trout Creek,Walton,West Davenport
36027|1250104060708101112142224273133373840454664676970717274788081828385909294 12601020304|Poughkeepsie*4,Amenia,Annandale On Hudson,Bangall,Barrytown,Beacon,Billings,Castle Point,Chelsea,Clinton Corners,Dover Plains,Fishkill,Glenham,Holmes,Hopewell Junction,Hughsonville,Hyde Park,Lagrangeville,Millbrook,Millerton,Pawling,Pine Plains,Pleasant Valley,Poughquag,Red Hook,Rhinebeck,Rhinecliff,Salt Point,Staatsburg,Stanfordville,Stormville,Tivoli,Verbank,Wappingers Falls,Wassaic,Wingdale
36029|14001040610252627303132333435384347515255575961686972758081858691 14102101112273439404150516970 1420102030405060708091011121314151617181920212223242526272831334041606163646567697072737680|Buffalo*44,Tonawanda*2,Akron,Alden,Angola,Athol Springs,Boston,Bowmansville,Brant,Chaffee,Clarence,Clarence Center,Colden,Collins,Collins Center,Crittenden,Depew,Derby,East Amherst,East Aurora,East Concord,Eden,Elma,Farnham,Getzville,Glenwood,Grand Island,Hamburg,Holland,Irving,Lake View,Lancaster,Lawtons,Marilla,North Boston,North Collins,North Evans,Orchard Park,Sardinia,South Wales,Spring Brook,Springville,Wales Center,West Falls
36031|128515255575870727983 12913283236414243444650566061647475778793969798|Newcomb*2,Bloomingdale,Crown Point,Elizabethtown,Essex,Jay,Keene,Keene Valley,Lake Placid,Lewis,Minerva,Mineville,Moriah,Moriah Center,New Russia,North Hudson,Olmstedville,Paradox,Port Henry,Port Kent,Ray Brook,Schroon Lake,Severance,Ticonderoga,Upper Jay,Westport,Willsboro,Wilmington,Witherbee
36033|129141516172026303739455357666970768083868995 13655|Bombay,Brainardsville,Brushton,Burke,Chateaugay,Constable,Dickinson Center,Fort Covington,Gabriels,Hogansburg,Lake Clear,Malone,Moira,North Bangor,Owls Head,Paul Smiths,Rainbow Lake,Saint Regis Falls,Saranac Lake,Tupper Lake,Vermontville,Whippleville
36035|12025327895 1211734 13470|Broadalbin,Caroga Lake,Gloversville,Johnstown,Mayfield,Northville,Stratford
36037|140051320213640545658 1412543 144162282 1452557|Batavia*2,Alexander,Basom,Bergen,Byron,Corfu,Darien Center,East Bethany,East Pembroke,Elba,Le Roy,Oakfield,Pavilion,South Byron,Stafford
36039|120154251588387 121247692 124050713141822232427313639424450515254606368707382859296|Acra,Ashland,Athens,Cairo,Catskill,Climax,Cornwallville,Coxsackie,Durham,Earlton,East Durham,East Jewett,Elka Park,Freehold,Greenville,Haines Falls,Hannacroix,Hensonville,Hunter,Jewett,Lanesville,Leeds,Lexington,Maplecrest,New Baltimore,Oak Hill,Palenville,Prattsville,Purling,Round Top,South Cairo,Surprise,Tannersville,West Coxsackie,West Kill,Windham
36041|12108396490 12812424764 1335360 13436|Blue Mountain Lake,Hoffmeister,Indian Lake,Inlet,Lake Pleasant,Long Lake,Piseco,Raquette Lake,Sabael,Speculator,Wells
36043|1332429314050576165 134060716203154727591|Cold Brook,Dolgeville,Eagle Bay,Frankfort,Herkimer,Ilion,Jordanville,Little Falls,Middleville,Mohawk,Newport,Old Forge,Poland,Salisbury Center,Thendara,Van Hornesville,West Winfield
36045|1360102030506070811121516181922242832343637384041435051565759616571737475798285919293|Antwerp*2,Watertown*2,Adams,Adams Center,Alexandria Bay,Belleville,Black River,Brownville,Calcium,Cape Vincent,Carthage,Chaumont,Clayton,Deferiet,Depauville,Dexter,Ellisburg,Evans Mills,Felts Mills,Fishers Landing,Fort Drum,Great Bend,Henderson,Henderson Harbor,La Fargeville,Limerick,Lorraine,Mannsville,Natural Bridge,Philadelphia,Pierrepont Manor,Plessis,Redwood,Rodman,Sackets Harbor,Theresa,Thousand Island Park,Three Mile Bay,Wellesley Island
36047|11201020304050607080910111213141516171819202122232425262829303132333435363738394041424344454748495152545556 11425|Brooklyn*52
36049|1330512252743456768 13404337389 1362026273148|Beaver Falls,Brantingham,Castorland,Constableville,Copenhagen,Croghan,Deer River,Denmark,Glenfield,Greig,Harrisville,Lowville,Lyons Falls,Martinsburg,Port Leyden,Turin,West Leyden
36051|144142335375462808185868788 145101733394556586092 1483646|Avon,Caledonia,Conesus,Dalton,Dansville,Geneseo,Groveland,Hunt,Lakeville,Leicester,Lima,Linwood,Livonia,Livonia Center,Mount Morris,Nunda,Piffard,Retsof,Scottsburg,Sonyea,South Lima,Springwater,York
36053|130303235374352617282 131223463 13310143234465564 1340208091821658485|Bouckville,Bridgeport,Brookfield,Canastota,Cazenovia,Chittenango,Clockville,De Ruyter,Earlville,Eaton,Erieville,Georgetown,Hamilton,Hubbardsville,Kirkville,Leonardsville,Madison,Morrisville,Munnsville,New Woodstock,North Brookfield,Oneida,Peterboro,Solsville,Wampsville,West Eaton,West Edmeston
36055|14410202830455064676872 1450611141526344346598086 1460203040506070809101112131415161718192021222324252627383942434445464749505152536473839294|Rochester*44,Adams Basin,Brockport,Churchville,Clarkson,East Rochester,Fairport,Hamlin,Henrietta,Hilton,Honeoye Falls,Mendon,Mumford,North Chili,North Greece,Penfield,Pittsford,Rush,Scottsville,Spencerport,Webster,West Henrietta
36057|12010166869707286 1216677 1331739 134102852|Amsterdam,Auriesville,Canajoharie,Fonda,Fort Hunter,Fort Johnson,Fort Plain,Fultonville,Hagaman,Nelliston,Palatine Bridge,Saint Johnsville,Sprakers,Tribes Hill
36059|11001031020212223242526273040414243445051525354559699 11501070910141618203031353642454748495051525354555657585960616365666869707172757677798081829092949596979899 11709101432353637535658626571737483919397 118010203041519535455|Great Neck*8,Hicksville*7,New Hyde Park*6,Port Washington*6,Garden City*5,Farmingdale*4,Westbury*4,Hempstead*3,Uniondale*3,Valley Stream*3,Jericho*2,Rockville Centre*2,Albertson,Atlantic Beach,Baldwin,Bayville,Bellmore,Bethpage,Carle Place,Cedarhurst,East Meadow,East Norwich,East Rockaway,Elmont,Franklin Square,Freeport,Glen Cove,Glen Head,Glenwood Landing,Greenvale,Hewlett,Inwood,Island Park,Lawrence,Levittown,Locust Valley,Long Beach,Lynbrook,Malverne,Manhasset,Massapequa,Massapequa Park,Merrick,Mill Neck,Mineola,Oceanside,Old Bethpage,Old Westbury,Oyster Bay,Plainview,Point Lookout,Rockville Center,Roosevelt,Roslyn,Roslyn Heights,Sea Cliff,Seaford,Syosset,Wantagh,West Hempstead,Williston Park,Woodbury,Woodmere
36061|10001020304050607080910111213141516171819202122232425262728293031323334353637383940414344454647485560656972757980818287909495969899 101010203040506070809101112131415161718192021222324252628293031323338495051525354555657585960616263646566676869707172737475767778798485969799 10203111213424956575859606165686970717273747576777879808182858692|New York*164
36063|14008122867929495 1410507080920263132447274 1430102030405|Niagara Falls*5,Lockport*2,Appleton,Barker,Burt,Gasport,Lewiston,Middleport,Model City,Newfane,Niagara University,North Tonawanda,Olcott,Ransomville,Sanborn,Stella Niagara,Wilson,Youngstown
36065|1304254 131235762 13301030408091316181921222328384152546263 13401031317242535384041424955566169717677787980838690929495 135010203040599|Utica*6,Rome*4,Alder Creek,Ava,Barneveld,Blossvale,Boonville,Bridgewater,Camden,Cassville,Chadwicks,Clark Mills,Clayville,Cleveland,Clinton,Deansboro,Durhamville,Forestport,Franklin Springs,Hinckley,Holland Patent,Knoxboro,Lee Center,Marcy,Mc Connellsville,New Hartford,New York Mills,North Bay,Oriskany,Oriskany Falls,Prospect,Remsen,Sangerfield,Sauquoit,Sherrill,Stittville,Sylvan Beach,Taberg,Vernon,Vernon Center,Verona,Verona Beach,Washington Mills,Waterville,Westdale,Westernville,Westmoreland,Whitesboro,Woodgate,Yorkville
36067|1302027293139415157606366788084888990 13104081012161920373852535964 13201020304050607080910111214151718192021242535445051526190|Syracuse*28,Liverpool*3,Apulia Station,Baldwinsville,Brewerton,Camillus,Cicero,Clay,Delphi Falls,East Syracuse,Elbridge,Fabius,Fayetteville,Jamesville,Jordan,La Fayette,Manlius,Marcellus,Marietta,Memphis,Minoa,Mottville,Nedrow,Plainville,Pompey,Skaneateles,Skaneateles Falls,Tully,Warners
36069|144242532435356616366697175 14504121832374748616485|Bloomfield,Canandaigua,Clifton Springs,East Bloomfield,Farmington,Fishers,Geneva,Gorham,Hall,Hemlock,Honeoye,Ionia,Manchester,Naples,Oaks Corners,Phelps,Port Gibson,Seneca Castle,Shortsville,Stanley,Victor,West Bloomfield
36071|109101214151617181921222425262830323340414349505358596369737579818587889092969798 12518204349505152535575778486 1272946718085|Newburgh*4,Middletown*3,Monroe*2,West Point*2,Arden,Bellvale,Blooming Grove,Bullville,Campbell Hall,Central Valley,Chester,Circleville,Cornwall,Cornwall On Hudson,Cuddebackville,Florida,Fort Montgomery,Goshen,Greenwood Lake,Harriman,Highland Falls,Highland Mills,Howells,Huguenot,Johnson,Maybrook,Montgomery,Mountainville,New Hampton,New Milford,New Windsor,Otisville,Pine Island,Port Jervis,Rock Tavern,Salisbury Mills,Slate Hill,Southfields,Sparrow Bush,Sterling Forest,Sugar Loaf,Thompson Ridge,Tuxedo Park,Unionville,Vails Gate,Walden,Warwick,Washingtonville,Westbrookville,Westtown
36073|14098 14103 14411295270767779 1450871|Albion,Clarendon,Fancher,Holley,Kendall,Kent,Knowlesville,Lyndonville,Medina,Morton,Waterport
36075|1302836446974768393 13103071415212631323542444567 13302 134263793|Altmar,Bernhards Bay,Central Square,Constantia,Fulton,Hannibal,Hastings,Lacona,Lycoming,Mallory,Maple View,Mexico,Minetto,New Haven,Orwell,Oswego,Parish,Pennellville,Phoenix,Pulaski,Redfield,Richland,Sandy Creek,West Monroe,Williamstown
36077|12064 121165597 1331520263335374248 13415395057688288 137477696 138070810202534495961|Burlington Flats,Cherry Valley,Colliersville,Cooperstown,East Springfield,East Worcester,Edmeston,Fly Creek,Garrattsville,Gilbertsville,Hartwick,Laurens,Maryland,Milford,Morris,Mount Vision,New Lisbon,Oneonta,Otego,Portlandville,Richfield Springs,Roseboom,Schenevus,Schuyler Lake,Springfield Center,Unadilla,Wells Bridge,West Burlington,West Oneonta,Westford,Worcester
36079|1050912162437414279 12563|Brewster,Carmel,Cold Spring,Garrison,Lake Peekskill,Mahopac,Mahopac Falls,Patterson,Putnam Valley
36081|110020405 1110102030405060920 1135152545556575859606162636465666768697071727374757778798081858690 1140511121314151617181920212223242627282930313233343536395199 11690919293949597|Jamaica*13,Flushing*9,Astoria*4,Far Rockaway*4,Bayside*3,Floral Park*3,Long Island City*3,Queens Village*3,East Elmhurst*2,Elmhurst*2,Fresh Meadows*2,Little Neck*2,Ozone Park*2,Ridgewood*2,Arverne,Bellerose,Breezy Point,Cambria Heights,College Point,Corona,Forest Hills,Glen Oaks,Hollis,Howard Beach,Jackson Heights,Kew Gardens,Maspeth,Middle Village,Oakland Gardens,Rego Park,Richmond Hill,Rockaway Park,Rosedale,Saint Albans,South Ozone Park,South Richmond Hill,Springfield Gardens,Sunnyside,Whitestone,Woodhaven,Woodside
36083|12018222833405261626382899094 1212123333840445354566869808182859698|Troy*4,Stephentown*2,Averill Park,Berlin,Buskirk,Castleton On Hudson,Cherry Plain,Cropseyville,East Greenbush,East Nassau,East Schodack,Grafton,Hoosick,Hoosick Falls,Johnsonville,Melrose,Nassau,North Hoosick,Petersburg,Poestenkill,Rensselaer,Sand Lake,Schaghticoke,Schodack Landing,Valley Falls,West Sand Lake,Wynantskill
36085|1030102030405060708091011121314|Staten Island*14
36087|109011113202327315254566062646568707476778082838486899394|Bear Mountain,Blauvelt,Congers,Garnerville,Haverstraw,Hillburn,Monsey,Nanuet,New City,Nyack,Orangeburg,Palisades,Pearl River,Piermont,Pomona,Sloatsburg,Sparkill,Spring Valley,Stony Point,Suffern,Tallman,Tappan,Thiells,Tomkins Cove,Valley Cottage,West Haverstraw,West Nyack
36089|129222749656773 1361314172123253033353942454647495254586062646667686970727677788081838487909495969799|Potsdam*2,Brasher Falls,Brier Hill,Canton,Chase Mills,Childwold,Chippewa Bay,Colton,Cranberry Lake,De Kalb Junction,De Peyster,Edwards,Fine,Gouverneur,Hailesboro,Hammond,Hannawa Falls,Helena,Hermon,Heuvelton,Lawrenceville,Lisbon,Madrid,Massena,Morristown,Newton Falls,Nicholville,Norfolk,North Lawrence,Norwood,Ogdensburg,Oswegatchie,Parishville,Piercefield,Pyrites,Raymondville,Rensselaer Falls,Richville,Rooseveltown,Russell,South Colton,Star Lake,Waddington,Wanakena,West Stockholm,Winthrop
36091|1201920276574 1211848517088 1280322313335505963667184|Ballston Lake,Ballston Spa,Burnt Hills,Clifton Park,Corinth,Galway,Gansevoort,Greenfield Center,Hadley,Mechanicville,Middle Grove,Porter Corners,Rexford,Rock City Falls,Round Lake,Saratoga Springs,Schuylerville,South Glens Falls,Stillwater,Victory Mills,Waterford
36093|120085356 121374150 1230102030405060708092545|Schenectady*11,Alplaus,Delanson,Duanesburg,Pattersonville,Quaker Street,Rotterdam Junction
36095|12031353643667173769293 1212231495760758794 13459|Carlisle,Central Bridge,Charlotteville,Cobleskill,Esperance,Fultonham,Gallupville,Gilboa,Howes Cave,Jefferson,Middleburgh,North Blenheim,Richmondville,Schoharie,Sharon Springs,Sloansville,Summit,Warnerville,West Fulton
36097|14805121518244163656976788791|Alpine,Beaver Dams,Bradford,Burdett,Cayuta,Hector,Mecklenburg,Montour Falls,Odessa,Reading Center,Rock Stream,Tyrone,Watkins Glen
36099|13065 1314865 145214188 1484760|Fayette,Interlaken,Lodi,Ovid,Romulus,Seneca Falls,Waterloo,Willard
36101|1452972 148010708091019202123262730313940435556587073747779859398|Corning*2,Addison,Arkport,Atlanta,Avoca,Bath,Cameron,Cameron Mills,Campbell,Canisteo,Cohocton,Coopers Plains,Greenwood,Hammondsport,Hornell,Jasper,Kanona,Lindley,Painted Post,Perkinsville,Prattsburgh,Pulteney,Rexville,Savona,Troupsburg,Wayland,Wayne,Woodhull
36103|0050144 06390 11701020304050607081315161718192021222425262729303133383940414243464749505152545557606364666768697072757677787980828486878889909294959698 11805 119013031323334353739404142444647484950515253545556575859606162636465676869707172737576777880|Melville*4,Holtsville*3,Amityville*2,Huntington Station*2,Southampton*2,Stony Brook*2,West Babylon*2,Amagansett,Aquebogue,Babylon,Bay Shore,Bayport,Bellport,Blue Point,Bohemia,Brentwood,Bridgehampton,Brightwaters,Brookhaven,Calverton,Center Moriches,Centereach,Centerport,Central Islip,Cold Spring Harbor,Commack,Copiague,Coram,Cutchogue,Deer Park,East Hampton,East Islip,East Marion,East Moriches,East Northport,East Quogue,East Setauket,Eastport,Farmingville,Fishers Island,Great River,Greenlawn,Greenport,Hampton Bays,Hauppauge,Holbrook,Huntington,Islandia,Islip,Islip Terrace,Jamesport,Kings Park,Lake Grove,Laurel,Lindenhurst,Manorville,Mastic,Mastic Beach,Mattituck,Medford,Middle Island,Miller Place,Montauk,Moriches,Mount Sinai,Nesconset,New Suffolk,North Babylon,Northport,Oakdale,Ocean Beach,Orient,Patchogue,Peconic,Port Jefferson,Port Jefferson Station,Quogue,Remsenburg,Ridge,Riverhead,Rocky Point,Ronkonkoma,Sag Harbor,Sagaponack,Saint James,Sayville,Selden,Shelter Island,Shelter Island Heights,Shirley,Shoreham,Smithtown,Sound Beach,South Jamesport,Southold,Speonk,Upton,Wading River,Wainscott,Water Mill,West Islip,West Sayville,Westhampton,Westhampton Beach,Wyandanch,Yaphank
36105|1270119202122232426273233343637384041424345474849505152545859626364656667686970757677787981838486878889909192|Cochecton*2,Barryville,Bethel,Bloomingburg,Burlingham,Callicoon,Callicoon Center,Eldred,Fallsburg,Ferndale,Forestburgh,Fremont Center,Glen Spey,Glen Wild,Grahamsville,Hankins,Harris,Highland Lake,Hortonville,Hurleyville,Jeffersonville,Kauneonga Lake,Kenoza Lake,Kiamesha Lake,Lake Huntington,Liberty,Livingston Manor,Loch Sheldrake,Mongaup Valley,Monticello,Mountain Dale,Narrowsburg,Neversink,North Branch,Obernburg,Parksville,Phillipsport,Pond Eddy,Rock Hill,Roscoe,Smallwood,South Fallsburg,Summitville,Swan Lake,Thompsonville,White Lake,White Sulphur Springs,Woodbourne,Woodridge,Wurtsboro,Youngsville,Yulan
36107|13732343643 13811122735404564 148598392|Apalachin,Barton,Berkshire,Candor,Lockwood,Newark Valley,Nichols,Owego,Richford,Smithboro,Spencer,Tioga Center,Waverly,Willseyville
36109|13053626873 13102 14817505152535467818286|Ithaca*4,Brooktondale,Dryden,Etna,Freeville,Groton,Jacksonville,Lansing,Mc Lean,Newfield,Slaterville Springs,Trumansburg
36111|1240102040910111216171920282932333540414346484953565758616465667172757780818384868789909193949598 1251525284247486166688889 12725|Kingston*2,Accord,Bearsville,Big Indian,Bloomington,Boiceville,Chichester,Claryville,Clintondale,Connelly,Cottekill,Cragsmoor,Ellenville,Esopus,Gardiner,Glasco,Glenford,Greenfield Park,High Falls,Highland,Highmount,Hurley,Kerhonkson,Lake Hill,Lake Katrine,Malden On Hudson,Marlboro,Milton,Modena,Mount Marion,Mount Tremper,Napanoch,New Paltz,Olivebridge,Phoenicia,Pine Bush,Pine Hill,Plattekill,Port Ewen,Rifton,Rosendale,Ruby,Saugerties,Shandaken,Shokan,Spring Glen,Stone Ridge,Tillson,Ulster Park,Walker Valley,Wallkill,Wawarsing,West Camp,West Hurley,West Park,West Shokan,Willow,Woodstock
36113|12801040810111415172024364345465356606274788586|Adirondack,Athol,Bakers Mills,Bolton Landing,Brant Lake,Chestertown,Cleverdale,Diamond Point,Glens Falls,Hague,Johnsburg,Lake George,Lake Luzerne,North Creek,North River,Pottersville,Queensbury,Riparius,Silver Bay,Stony Creek,Warrensburg,Wevertown
36115|12057 128091619212327283234373839414448495461657387|Argyle,Cambridge,Clemons,Comstock,Cossayuna,Eagle Bridge,Fort Ann,Fort Edward,Granville,Greenwich,Hampton,Hartford,Hudson Falls,Huletts Landing,Kattskill Bay,Middle Falls,Middle Granville,North Granville,Putnam Station,Salem,Shushan,Whitehall
36117|131434654 14413334989 145020513161920223842515563688990|Alton,Clyde,East Williamson,Lyons,Macedon,Marion,Newark,North Rose,Ontario,Ontario Center,Palmyra,Pultneyville,Red Creek,Rose,Savannah,Sodus,Sodus Point,South Butler,Union Hill,Walworth,Williamson,Wolcott
36119|1050102030405060710111417181920212223262728303233353638404345464748495051525357586062666770717273767778808387888990919495969798 1060102030405060710 10701020304050607080910 1080102030405|White Plains*7,Mount Vernon*6,Yonkers*6,New Rochelle*4,Pleasantville*3,Croton On Hudson*2,Amawalk,Ardsley,Ardsley On Hudson,Armonk,Baldwin Place,Bedford,Bedford Hills,Briarcliff Manor,Bronxville,Buchanan,Chappaqua,Cortlandt Manor,Crompond,Cross River,Croton Falls,Dobbs Ferry,Eastchester,Elmsford,Goldens Bridge,Granite Springs,Harrison,Hartsdale,Hastings On Hudson,Hawthorne,Irvington,Jefferson Valley,Katonah,Larchmont,Lincolndale,Mamaroneck,Maryknoll,Millwood,Mohegan Lake,Montrose,Mount Kisco,North Salem,Ossining,Peekskill,Pelham,Port Chester,Pound Ridge,Purchase,Purdys,Rye,Scarsdale,Shenorock,Shrub Oak,Somers,South Salem,Tarrytown,Thornwood,Tuckahoe,Valhalla,Verplanck,Waccabuc,West Harrison,Yorktown Heights
36121|1400911243739668283 14113304567 14427 145303649506991|Arcade,Attica,Bliss,Castile,Cowlesville,Dale,Gainesville,Java Center,Java Village,North Java,Perry,Pike,Portageville,Silver Lake,Silver Springs,Strykersville,Varysburg,Warsaw,Wyoming
36123|14415184178 145072744 148374257|Bellona,Branchport,Dresden,Dundee,Himrod,Keuka Park,Lakemont,Middlesex,Penn Yan,Rushville
37001|272010215161720445358 27302404959|Burlington*4,Alamance,Altamahaw,Elon,Graham,Haw River,Mebane,Saxapahaw,Snow Camp,Swepsonville
37003|28636788199|Hiddenite,Scotts,Stony Point,Taylorsville
37005|2862327636875|Ennice,Glade Valley,Piney Creek,Roaring Gap,Sparta
37007|2800791 2810219333570|Ansonville,Lilesville,Mc Farlan,Morven,Peachland,Polkton,Wadesboro
37009|286151726293140434472849394|Creston,Crumpler,Fleetwood,Glendale Springs,Grassy Creek,Jefferson,Lansing,Laurel Springs,Scottville,Todd,Warrensville,West Jefferson
37011|286162246475253576264|Crossnore,Elk Park,Linville,Linville Falls,Minneapolis,Montezuma,Newland,Pineola,Plumtree
37013|278060810141721606589|Aurora,Bath,Belhaven,Blounts Creek,Chocowinity,Edward,Pantego,Pinetown,Washington
37015|27805474972 27924576783|Aulander,Colerain,Kelford,Lewiston Woodville,Merry Hill,Powellsville,Roxobel,Windsor
37017|2832032379299 284333448|Bladenboro,Clarkton,Council,Dublin,Elizabethtown,Kelly,Tar Heel,White Oak
37019|28420225152596162656768697079|Shallotte*2,Ash,Bolivia,Calabash,Leland,Longwood,Oak Island,Ocean Isle Beach,Southport,Sunset Beach,Supply,Winnabow
37021|28701040911152830485770767887 2880102030405061013141516|Asheville*11,Alexander,Arden,Barnardsville,Black Mountain,Candler,Enka,Fairview,Leicester,Montreat,Ridgecrest,Skyland,Swannanoa,Weaverville
37023|28612192837415566718090|Morganton*2,Connelly Springs,Drexel,Glen Alpine,Hildebran,Icard,Jonas Ridge,Rutherford College,Valdese
37025|28025262775818283 2810724|Concord*3,Kannapolis*3,Harrisburg,Midland,Mount Pleasant
37027|28611303338456167|Lenoir*2,Collettsville,Granite Falls,Hudson,Patterson,Rhodhiss
37029|279217476|Camden,Shiloh,South Mills
37031|285111216202428315357707577798182848994|Atlantic,Atlantic Beach,Beaufort,Cedar Island,Davis,Emerald Isle,Gloucester,Harkers Island,Marshallberg,Morehead City,Newport,Salter Path,Sealevel,Smyrna,Stacy,Stella,Swansboro,Williston
37033|2721291 2730511141579|Blanch,Leasburg,Milton,Pelham,Prospect Hill,Providence,Yanceyville
37035|28601020309101350587382|Hickory*3,Catawba,Claremont,Conover,Maiden,Newton,Sherrills Ford,Terrell
37037|272070813285256 2731244 27559|Bear Creek,Bennett,Bonlee,Bynum,Goldston,Gulf,Moncure,Pittsboro,Siler City
37039|28901030506|Andrews,Culberson,Marble,Murphy
37041|2793280|Edenton,Tyner
37043|289020409|Brasstown,Hayesville,Warne
37045|2801720384273868990 2813650515269|Shelby*3,Boiling Springs,Casar,Earl,Fallston,Grover,Kings Mountain,Lattimore,Lawndale,Polkville,Waco
37047|2842324303132363839425055566372|Bolton,Brunswick,Cerro Gordo,Chadbourn,Clarendon,Delco,Evergreen,Fair Bluff,Hallsboro,Lake Waccamaw,Nakina,Riegelwood,Tabor City,Whiteville
37049|285192326273233606162636486|New Bern*5,Bridgeton,Cherry Point,Cove City,Dover,Ernul,Havelock,Vanceboro
37051|2830102030405060708091011121431424856719195|Fayetteville*10,Fort Bragg*2,Cumberland,Falcon,Hope Mills,Linden,Parkton,Pope Army Airfield,Stedman,Wade
37053|279161723272939414750565864656673|Aydlett,Barco,Coinjock,Corolla,Currituck,Grandy,Harbinger,Jarvisburg,Knotts Island,Maple,Moyock,Point Harbor,Poplar Branch,Powells Point,Shawboro
37055|2791520364348495354596872788182|Avon,Buxton,Frisco,Hatteras,Kill Devil Hills,Kitty Hawk,Manns Harbor,Manteo,Nags Head,Rodanthe,Salvo,Stumpy Point,Wanchese,Waves
37057|272399293949599 2735160617374|Lexington*4,Thomasville*2,Denton,Linwood,Southmont,Wallburg,Welcome
37059|270061428|Advance,Cooleemee,Mocksville
37061|28325414998 28453586466 28508182172|Albertson,Beulaville,Calypso,Chinquapin,Faison,Kenansville,Magnolia,Pink Hill,Rose Hill,Teachey,Wallace,Warsaw
37063|27503 27701020304050607080910111213151722|Durham*16,Bahama
37065|27801151952648186|Conetoe,Macclesfield,Pinetops,Speed,Tarboro
37067|2700910122340455051949899 271010203040506070809101113141516172027305051525556579899 2728485|Winston Salem*25,Rural Hall*4,Kernersville*2,Winston-salem*2,Belews Creek,Bethania,Clemmons,Lewisville,Pfafftown,Tobaccoville,Walkertown
37069|27508254996|Bunn,Franklinton,Louisburg,Youngsville
37071|28006121621323452535455567798 281012064|Gastonia*5,Alexis,Belmont,Bessemer City,Cherryville,Cramerton,Dallas,High Shoals,Lowell,Mc Adenville,Mount Holly,Stanley
37073|27926353738466979|Corapeake,Eure,Gates,Gatesville,Hobbsville,Roduco,Sunbury
37075|287023371|Almond,Fontana Dam,Robbinsville
37077|27507092264658182|Creedmoor*2,Bullock,Butner,Oxford,Stem,Stovall
37079|27888 285385480|Hookerton,Maury,Snow Hill,Walstonburg
37081|2721435496061626465688283 27301101342587795 2740102030405060708091011121315161719202527293538558095979899|Greensboro*30,High Point*7,Browns Summit,Colfax,Gibsonville,Jamestown,Julian,Mc Leansville,Oak Ridge,Pleasant Garden,Sedalia,Summerfield,Whitsett
37083|278233943445070748790|Enfield,Halifax,Hobgood,Hollister,Littleton,Roanoke Rapids,Scotland Neck,Tillery,Weldon
37085|27501050621434652 28323263435396890|Dunn*2,Angier,Broadway,Buies Creek,Bunnlevel,Cameron,Coats,Erwin,Kipling,Lillington,Mamers,Olivia,Spring Lake
37087|28716213845518586|Waynesville*2,Canton,Clyde,Hazelwood,Lake Junaluska,Maggie Valley
37089|287102426272931323539425859608490919293|Hendersonville*4,Bat Cave,Dana,East Flat Rock,Edneyville,Etowah,Flat Rock,Fletcher,Gerton,Horse Shoe,Mills River,Mountain Home,Naples,Tuxedo,Zirconia
37091|2781855 27910224286|Ahoskie,Cofield,Como,Harrellsville,Murfreesboro,Winton
37093|28376|Raeford
37095|27824267585 27960|Engelhard,Fairfield,Ocracoke,Scranton,Swanquarter
37097|28010 28115172366 28625346077878889|Statesville*3,Mooresville*2,Barium Springs,Harmony,Mount Mourne,Olin,Troutman,Turnersburg,Union Grove
37099|28707172325367479838889|Balsam,Cashiers,Cullowhee,Dillsboro,Glenville,Sapphire,Sylva,Tuckasegee,Webster,Whittier
37101|275042024272842556869767793|Clayton*3,Benson,Four Oaks,Kenly,Micro,Pine Level,Princeton,Selma,Smithfield,Wilsons Mills
37103|285227385|Comfort,Pollocksville,Trenton
37105|27237 273303132 28355|Sanford*3,Cumnock,Lemon Springs
37107|285010203042551|Kinston*4,Deep Run,La Grange
37109|2803337809293 28168|Lincolnton*2,Crouse,Denver,Iron Station,Vale
37111|2873749526162|Glenwood,Little Switzerland,Marion,Nebo,Old Fort
37113|287344144637581|Franklin*2,Highlands,Otto,Scaly Mountain,Topton
37115|287435354|Hot Springs,Mars Hill,Marshall
37117|2782540414657617192|Everetts,Hamilton,Hassell,Jamesville,Oak City,Parmele,Robersonville,Williamston
37119|2803135367078 2810506263034 2820102030405060708091011121314151617181920212223242627282930313233343536374142434446475053545556586062636566697071727374757778808182848587888990969799|Charlotte*74,Matthews*3,Davidson*2,Huntersville*2,Cornelius,Newell,Paw Creek,Pineville
37121|287056577|Bakersville,Penland,Spruce Pine
37123|272092947 273065671|Biscoe,Candor,Ether,Mount Gilead,Star,Troy
37125|272425981 2732576 283152750707374878894|Pinehurst*2,Southern Pines*2,Aberdeen,Carthage,Eagle Springs,Highfalls,Jackson Springs,Lakeview,Pinebluff,Robbins,Vass,West End
37127|27557 2780203040709165668788291|Rocky Mount*5,Bailey,Battleboro,Castalia,Middlesex,Nashville,Red Oak,Sharpsburg,Spring Hope,Whitakers
37129|28401020304050607080910111228294980|Wilmington*12,Carolina Beach,Castle Hayne,Kure Beach,Wrightsville Beach
37131|2782031324245535462666769767797|Conway,Garysburg,Gaston,Henrico,Jackson,Margarettsville,Milwaukee,Pendleton,Pleasant Hill,Potecasi,Rich Square,Seaboard,Severn,Woodland
37133|284455460 2853940414243444546475574|Jacksonville*3,Camp Lejeune*2,Holly Ridge,Hubert,Maple Hill,Maysville,Mccutcheon Field,Midway Park,Richlands,Sneads Ferry,Tarawa Terrace
37135|272314378 275101415161799|Chapel Hill*5,Carrboro,Cedar Grove,Efland,Hillsborough
37137|28509101529375256718387|Alliance,Arapahoe,Bayboro,Grantsboro,Hobucken,Lowland,Merritt,Oriental,Stonewall,Vandemere
37139|279060709|Elizabeth City*3
37141|284212535435778|Atkinson,Burgaw,Currie,Hampstead,Rocky Point,Willard
37143|27919304485|Hertford*2,Belvidere,Winfall
37145|27343 2754172737483|Roxboro*2,Hurdle Mills,Rougemont,Semora,Timberlake
37147|27811122728293334353637587984 285133090|Greenville*5,Ayden,Bellarthur,Bethel,Falkland,Farmville,Fountain,Grifton,Grimesland,Simpson,Stokes,Winterville
37149|2872250567382|Columbus,Lynn,Mill Spring,Saluda,Tryon
37151|2720304053033486398 273161741505570|Asheboro*3,Cedar Falls,Climax,Franklinville,Liberty,Ramseur,Randleman,Seagrove,Sophia,Staley,Trinity
37153|28330384547677980|Rockingham*2,Cordova,Ellerbe,Hamlet,Hoffman,Norman
37155|28319405758596062646972757778838486|Lumberton*3,Barnesville,Fairmont,Lumber Bridge,Marietta,Maxton,Orrum,Pembroke,Proctorville,Red Springs,Rex,Rowland,Saint Pauls,Shannon
37157|270252748 2728889 27320212223265775|Reidsville*4,Eden*2,Madison,Mayodan,Ruffin,Stokesdale,Stoneville,Wentworth
37159|2701354 280233941717288 28125384445464759|Salisbury*4,China Grove,Cleveland,East Spencer,Faith,Gold Hill,Granite Quarry,Landis,Mount Ulla,Rockwell,Spencer,Woodleaf
37161|28018192440437476 28114396067 2872046|Bostic,Caroleen,Chimney Rock,Cliffside,Ellenboro,Forest City,Harris,Henrietta,Lake Lure,Mooresboro,Rutherfordton,Spindale,Union Mills
37163|2831828294466828593 284414447|Clinton*2,Autryville,Garland,Godwin,Harrells,Ivanhoe,Newton Grove,Roseboro,Salemburg,Turkey
37165|283435152536396|Laurinburg*2,Gibson,Laurel Hill,Marston,Wagram
37167|28001020997 281092728293763|Albemarle*2,Badin,Locust,Misenheimer,New London,Norwood,Oakboro,Richfield,Stanfield
37169|270161921224243465253|Danbury,Germanton,King,Lawsonville,Pine Hall,Pinnacle,Sandy Ridge,Walnut Cove,Westfield
37171|2700717243031414749 286217683|Mount Airy*2,Ararat,Dobson,Elkin,Lowgap,Pilot Mountain,Siloam,State Road,Thurmond,Toast
37173|2871319|Bryson City,Cherokee
37175|28708121847666872|Balsam Grove,Brevard,Cedar Mountain,Lake Toxaway,Penrose,Pisgah Forest,Rosman
37177|27925|Columbia
37179|28079 2810304081011127374|Monroe*3,Indian Trail,Marshville,Mineral Springs,Waxhaw,Wingate
37181|2753637445684|Henderson*2,Kittrell,Middleburg,Townsville
37183|2750211121318192326293940456062718788919297 2760102030405060708091011121314151617192021222324252627282934353640505658616875769095979899|Raleigh*44,Cary*5,Apex*3,Wake Forest*2,Fuquay Varina,Garner,Holly Springs,Knightdale,Morrisville,New Hill,Rolesville,Wendell,Willow Spring,Zebulon
37185|27551536370868994|Macon,Manson,Norlina,Ridgeway,Vaughan,Warrenton,Wise
37187|279286270|Creswell,Plymouth,Roper
37189|286040507081879919298|Boone*2,Banner Elk,Blowing Rock,Deep Gap,Sugar Grove,Valle Crucis,Vilas,Zionville
37191|2753031323334 2783063 2833365 28578|Goldsboro*5,Dudley,Fremont,Mount Olive,Pikeville,Seven Springs
37193|2860624354951545659656970748597|North Wilkesboro*3,Boomer,Ferguson,Hays,Mc Grady,Millers Creek,Moravian Falls,Purlear,Roaring River,Ronda,Traphill,Wilkesboro
37195|27813225173808393949596|Wilson*4,Black Creek,Elm City,Lucama,Saratoga,Sims,Stantonsburg
37197|27011182055 28642|Boonville,East Bend,Hamptonville,Jonesville,Yadkinville
37199|287144055|Burnsville,Green Mountain,Micaville
38001|5863949|Hettinger,Reeder
38003|58031495662636572 584296179808192|Dazey,Fingal,Kathryn,Litchville,Luverne,Nome,Oriska,Pillsbury,Rogers,Sanborn,Spiritwood,Valley City,Wimbledon
38005|583253235434648515770798186|Churchs Ferry,Esmond,Fort Totten,Knox,Leeds,Maddock,Minnewaukan,Oberon,Saint Michael,Tokio,Warwick,York
38007|5862745|Fairfield,Medora
38009|5831884 58711485060628393|Antler,Bottineau,Kramer,Lansford,Maxbass,Newburg,Souris,Westhope,Willow City
38011|586235153|Bowman,Rhame,Scranton
38013|587212737527273|Bowbells,Columbus,Flaxton,Lignite,Portal,Powers Lake
38015|5847794 585010203040506072132586072|Bismarck*7,Baldwin,Driscoll,Menoken,Moffit,Regan,Sterling,Wing
38017|580020405060711122129363842474851525964717879 58102030405060708092122242526|Fargo*13,Absaraka,Amenia,Argusville,Arthur,Ayr,Buffalo,Casselton,Davenport,Erie,Gardner,Grandin,Harwood,Horace,Hunter,Kindred,Leonard,Mapleton,Page,Tower City,West Fargo,Wheatland
38019|582394955606981 5831123525572|Alsen,Calvin,Hannah,Langdon,Maida,Milton,Munich,Nekoma,Osnabrock,Sarles,Wales
38021|58436394174|Ellendale,Forbes,Fullerton,Oakes
38023|5873065 5883344|Ambrose,Crosby,Fortuna,Noonan
38025|586252636404244|Dodge,Dunn Center,Halliday,Killdeer,Manning,Marshall
38027|5835674|New Rockford,Sheyenne
38029|585244244495273|Braddock,Hague,Hazelton,Kintyre,Linton,Strasburg
38031|58421434564|Carrington,Glenfield,Grace City,Mchenry
38033|586213254|Beach,Golva,Sentinel Butte
38035|58201020304050607081428354451565866677578|Grand Forks*6,Grand Forks AFB*2,Arvilla,Emerado,Gilby,Inkster,Larimore,Manvel,Mekinock,Niagara,Northwood,Reynolds,Thompson
38037|5852933626469|Carson,Elgin,New Leipzig,Raleigh,Shields
38039|5841625485284|Binford,Cooperstown,Hannaford,Jessie,Sutton
38041|586464750|Mott,New England,Regent
38043|584287578828788|Dawson,Pettibone,Robinson,Steele,Tappen,Tuttle
38045|5841531335456586690|Berlin,Dickey,Edgeley,Jud,Kulm,Lamoure,Marion,Verona
38047|584404260 58561|Fredonia,Gackle,Lehr,Napoleon
38049|5871012133136414488899092|Anamoose,Balfour,Bantry,Deering,Drake,Granville,Karlsruhe,Towner,Upham,Velva,Voltaire
38051|5841395 58581|Ashley,Wishek,Zeeland
38053|58634 58757 5883135384754|Alexander,Arnegard,Cartwright,Grassy Butte,Keene,Mandaree,Watford City
38055|5853140596575767779 5871623597578|Benedict,Butte,Coleharbor,Garrison,Max,Mercer,Riverdale,Roseglen,Ruso,Turtle Lake,Underwood,Washburn,Wilton
38057|5852341457180|Beulah,Golden Valley,Hazen,Stanton,Zap
38059|585203554636670 5863138|Almont,Flasher,Glen Ullin,Hebron,Mandan,New Salem,Saint Anthony,Solen
38061|58763697071768494|New Town,Palermo,Parshall,Plaza,Ross,Stanley,White Earth
38063|5821224545972 583446180|Aneta,Dahlen,Lakota,Mcville,Michigan,Pekin,Petersburg,Tolna
38065|58530|Center
38067|582162022253638416265717682|Bathgate,Cavalier,Crystal,Drayton,Glasston,Hamilton,Hensel,Mountain,Neche,Pembina,Saint Thomas,Walhalla
38069|583136885|Balta,Rugby,Wolford
38071|583012127303845627782|Brocket,Crary,Devils Lake,Edmore,Hampden,Lawton,Penn,Starkweather,Webster
38073|58027335468|Enderlin,Fort Ransom,Lisbon,Sheldon
38075|58740618287|Glenburn,Mohall,Sherwood,Tolley
38077|580010815183041535758617475767781|Wahpeton*3,Abercrombie,Barney,Christine,Colfax,Fairmount,Hankinson,Lidgerwood,Mantador,Mcleod,Mooreton,Walcott,Wyndmere
38079|58310162953666769|Agate,Belcourt,Dunseith,Mylo,Rolette,Rolla,Saint John
38081|5801317324043606769|Cayuga,Cogswell,Forman,Gwinner,Havana,Milnor,Rutland,Stirum
38083|584304463 58758|Denhoff,Goodrich,Martin,Mcclusky
38085|585283868|Cannon Ball,Fort Yates,Selfridge
38087|5862043|Amidon,Marmarth
38089|5860102223041525556|Dickinson*2,Belfield,Gladstone,Lefor,Richardton,South Heart,Taylor
38091|58046 5823077|Finley,Hope,Sharon
38093|58401020520242655677276839697|Jamestown*3,Buchanan,Cleveland,Courtenay,Kensal,Medina,Montpelier,Pingree,Streeter,Woodworth,Ypsilanti
38095|583172431396365|Bisbee,Cando,Egeland,Hansboro,Perth,Rocklake
38097|58009163545 582181923405774|Blanchard,Buxton,Caledonia,Clifford,Cummings,Galesburg,Hatton,Hillsboro,Mayville,Portland
38099|5821027293133374350617073|Adams,Edinburg,Fairdale,Fordville,Forest River,Grafton,Hoople,Lankin,Minto,Park River,Pisek
38101|587010203040507182225333435465668798185|Minot*4,Minot AFB*2,Berthold,Burlington,Carpio,Des Lacs,Donnybrook,Douglas,Kenmare,Makoti,Norwich,Ryder,Sawyer,Surrey
38103|5831941 584182223385186|Bowdon,Bremen,Cathay,Chaseley,Fessenden,Harvey,Hurdsfield,Sykeston
38105|5875595 588010230434549525356|Williston*2,Alamo,Epping,Grenora,Mcgregor,Ray,Tioga,Trenton,Wildrose,Zahl
39001|4510544 45616185060799397|Bentonville,Blue Creek,Cherry Fork,Lynx,Manchester,Peebles,Seaman,West Union,Winchester
39003|4580102040506070809172033505487|Lima*6,Beaverdam,Bluffton,Cairo,Delphos,Gomer,Harrod,Lafayette,Spencerville
39005|44805384042485964667480|Ashland,Hayesville,Jeromesville,Loudonville,Nankin,Nova,Perrysville,Polk,Savannah,Sullivan
39007|4400304051030324147486876828485889399|Ashtabula*2,Andover,Austinburg,Conneaut,Dorset,Geneva,Jefferson,Kingsville,North Kingsville,Orwell,Pierpont,Rock Creek,Rome,Unionville,Williamsfield,Windsor
39009|457011011161719233235394061646677788082|Albany,Amesville,Athens,Buchtel,Carbondale,Chauncey,Coolville,Glouster,Guysville,Hockingport,Jacksonville,Millfield,Nelsonville,New Marshfield,Sharpsburg,Stewart,The Plains,Trimble
39011|45819656970718485889596|Buckland,Minster,New Bremen,New Hampshire,New Knoxville,Saint Johns,Saint Marys,Uniopolis,Wapakoneta,Waynesfield
39013|43713181959 43902050609121627283334353740424750516772778385|Alledonia,Bannock,Barnesville,Barton,Bellaire,Belmont,Bethesda,Blaine,Bridgeport,Colerain,Fairpoint,Flushing,Glencoe,Holloway,Jacobsburg,Lafferty,Lansing,Martins Ferry,Maynard,Morristown,Neffs,Piedmont,Powhatan Point,Saint Clairsville,Shadyside,Warnock
39015|4510115181921303154676871|Aberdeen,Decatur,Fayetteville,Feesburg,Georgetown,Hamersville,Higginsport,Mount Orab,Ripley,Russellville,Sardinia
39017|4500411121314151825264243445053555661626364676971|Hamilton*6,Middletown*3,Fairfield*2,West Chester*2,Collinsville,Monroe,Okeana,Overpeck,Oxford,Ross,Seven Mile,Shandon,Somerville,Trenton
39019|4460715203139445175|Augusta,Carrollton,Dellroy,Harlem Springs,Leesville,Malvern,Mechanicstown,Sherrodsville
39021|430094447607072788384 45389|Cable,Christiansburg,Mechanicsburg,Mingo,North Lewisburg,Rosewood,Saint Paris,Urbana,Westville,Woodstock
39023|43010 4531923414449686972 455010203040506|Springfield*6,Catawba,Donnelsville,Enon,Medway,New Carlisle,North Hampton,South Charleston,South Vienna,Tremont City
39025|45102030612202240454750535657586076 45245|Amelia,Batavia,Bethel,Chilo,Felicity,Goshen,Loveland,Marathon,Miamiville,Milford,Moscow,Neville,New Richmond,Newtonsville,Owensville,Williamsburg
39027|4510713143846485964666977|Blanchester,Clarksville,Cuba,Lees Creek,Martinsville,Midland,New Vienna,Port William,Reesville,Sabina,Wilmington
39029|43920456268 4440813152327313241455560909293 446253465|Columbiana,East Liverpool,East Palestine,East Rochester,Elkton,Hanoverton,Homeworth,Kensington,Leetonia,Lisbon,Negley,New Waterford,North Georgetown,Rogers,Salem,Salineville,Summitville,Washingtonville,Wellsville,West Point,Winona
39031|43803051112242836434445|Bakersville,Blissfield,Conesville,Coshocton,Fresno,Keene,Plainfield,Walhonding,Warsaw,West Lafayette
39033|448202527335456608187|Bucyrus,Chatfield,Crestline,Galion,New Washington,North Robinson,Oceola,Sulphur Springs,Tiro
39035|44017224070 4410102030405060708091011121314151617181920212223242526272829303132333435363738394041424344454647497881858889909192939495979899|Cleveland*43,Euclid*3,Chagrin Falls*2,Strongsville*2,Bay Village,Beachwood,Bedford,Berea,Brecksville,Broadview Heights,Brookpark,Gates Mills,Independence,Lakewood,Maple Heights,North Olmsted,North Royalton,Olmsted Falls,Rocky River,Solon,Westlake
39037|45303040828313246485051525862808890|Ansonia,Arcanum,Bradford,Gettysburg,Greenville,Hollansburg,New Madison,New Weston,North Star,Osgood,Palestine,Pitsburg,Rossburg,Union City,Versailles,Yorkshire
39039|4351219202630364956|Defiance,Evansport,Farmer,Hicksville,Jewell,Mark Center,Ney,Sherwood
39041|43003152132356165667482 43240|Ashley,Delaware,Galena,Kilbourne,Lewis Center,Ostrander,Powell,Radnor,Sunbury
39043|43438 44089 44814162439467071|Sandusky*2,Berlin Heights,Birmingham,Castalia,Huron,Kelleys Island,Milan,Vermilion
39045|43046 43102050712303647485054555763|Amanda,Baltimore,Bremen,Carroll,Lancaster,Lithopolis,Millersport,Pickerington,Pleasantville,Rushville,Stoutsville,Sugar Grove,Thurston,West Rushville
39047|43106284260|Bloomingburg,Jeffersonville,Milledgeville,Washington Court House
39049|4300204161726546869818586 431091019232526379495969899 432010203040506070910111213141516171819202122232426272829303132343536516065666870717279879199|Columbus*47,Groveport*5,Westerville*3,Dublin*2,Lockbourne*2,Reynoldsburg*2,Amlin,Blacklick,Brice,Canal Winchester,Galloway,Grove City,Harrisburg,Hilliard,New Albany
39051|4350215213340535867|Archbold,Delta,Fayette,Lyons,Metamora,Pettisville,Swanton,Wauseon
39053|456142023314358748586|Bidwell,Cheshire,Crown City,Gallipolis,Kerr,Patriot,Rio Grande,Thurman,Vinton
39055|44021232426334662646572738086|Novelty*2,Burton,Chardon,Chesterland,East Claridon,Huntsburg,Middlefield,Montville,Newbury,Parkman,Thompson
39057|4530105071416243570848587 454303132333435|Alpha,Bellbrook,Bowersville,Cedarville,Clifton,Fairborn,Jamestown,Spring Valley,Wilberforce,Xenia,Yellow Springs
39059|4372223253233364950556872737880|Buffalo,Byesville,Cambridge,Cumberland,Derwent,Fairview,Kimbolton,Kipling,Lore City,Old Washington,Pleasant City,Quaker City,Salesville,Senecaville
39061|45001023033415152 4511174 45201020304050607080911121314151617181920212223242526272829303132333435363738394041424344464748495051525354555862636467686970717374757780969899 45999|Cincinnati*72,Addyston,Camp Dennison,Cleves,Harrison,Hooven,Miamitown,Mount Saint Joseph,North Bend,Terrace Park
39063|44804 458141639404158676881899097|Findlay*2,Arcadia,Arlington,Benton Ridge,Jenera,Mc Comb,Mount Blanchard,Mount Cory,Rawson,Van Buren,Vanlue,Williamstown
39065|43326404546 458101235364359|Ada,Alger,Dola,Dunkirk,Forest,Kenton,Mc Guffey,Mount Victory,Ridgeway,Roundhead
39067|4390773747681848688 44679939599|Bowerston,Cadiz,Deersville,Freeport,Harrisville,Hopedale,Jewett,New Athens,New Rumley,Scio,Stillwater,Tippecanoe
39069|435101623242732343545485055|Colton,Deshler,Grelton,Hamler,Holgate,Liberty Center,Malinta,Mc Clure,Napoleon,New Bavaria,Okolona,Ridgeville Corners
39071|4511023323335425572|Buford,Greenfield,Highland,Hillsboro,Leesburg,Lynchburg,Mowrystown,Sinking Spring
39073|4311127353844495258|Carbon Hill,Haydenville,Laurelville,Logan,Murray City,Rockbridge,South Bloomingville,Union Furnace
39075|43006 43804 44610111724283337385460618790|Baltic,Berlin,Big Prairie,Brinkhaven,Charm,Dundee,Glenmont,Holmesville,Killbuck,Lakeville,Millersburg,Mount Hope,Nashville,Walnut Creek,Winesburg
39077|4482637475051555765888990|Willard*2,Collins,Greenwich,Monroeville,New Haven,New London,North Fairfield,Norwalk,Plymouth,Wakeman
39079|45621405692|Coalton,Jackson,Oak Hill,Wellston
39081|4390103081013172526303238394143444852536163647071|Steubenville*2,Adena,Amsterdam,Bergholz,Bloomingdale,Brilliant,Dillonvale,East Springfield,Empire,Hammondsville,Irondale,Mingo Junction,Mount Pleasant,Piney Fork,Rayland,Richmond,Smithfield,Stratton,Tiltonsville,Toronto,Wolf Run,Yorkville
39083|430051114192228374850|Bladensburg,Centerburg,Danville,Fredericktown,Gambier,Howard,Martinsburg,Mount Liberty,Mount Vernon
39085|4404557606177819294959697|Eastlake*2,Mentor*2,Willoughby*2,Grand River,Madison,Painesville,Perry,Wickliffe
39087|45619384559697578808896|Chesapeake,Ironton,Kitts Hill,Pedro,Proctorville,Rock Camp,Scottown,South Point,Waterloo,Willow Wood
39089|43001081318232527303133555658627173809398 4372140|Newark*3,Hebron*2,Alexandria,Brownsville,Buckeye Lake,Croton,Etna,Granville,Gratiot,Heath,Homer,Jacksontown,Johnstown,Kirkersville,Pataskala,Saint Louisville,Summit Station,Utica
39091|4331011181924313336434748575860|Belle Center,Bellefontaine,De Graff,East Liberty,Huntsville,Lakeview,Lewistown,Middleburg,Quincy,Rushsylvania,Russells Point,West Liberty,West Mansfield,Zanesfield
39093|44001111228353639444950525354557490|Lorain*3,Elyria*2,Amherst,Avon,Avon Lake,Columbia Station,Grafton,Kipton,Lagrange,North Ridgeville,Oberlin,Sheffield Lake,Wellington
39095|434051234 4350428374247606671 436010304050607080910111213141516171820233552545657596061666781829799|Toledo*32,Oregon*2,Berkey,Curtice,Harbor View,Holland,Maumee,Monclova,Neapolis,Sylvania,Waterville,Whitehouse
39097|43029 4314043515362|Irwin,London,Mount Sterling,Sedalia,South Solon,West Jefferson
39099|4440105061622293642434951525471 445010203040506070910111213141555 446091972|Youngstown*15,Beloit,Berlin Center,Campbell,Canfield,Damascus,Ellsworth,Greenford,Lake Milton,Lowellville,New Middletown,New Springfield,North Benton,North Jackson,North Lima,Petersburg,Sebring,Struthers
39101|433010206071422323537414256|Marion*4,Caledonia,Green Camp,La Rue,Martel,Morral,New Bloomington,Prospect,Waldo
39103|442121533355153545658737475808182|Medina*2,Wadsworth*2,Brunswick,Chippewa Lake,Hinckley,Homerville,Litchfield,Lodi,Seville,Sharon Center,Spencer,Valley City,Westfield Center
39105|457204143606970717275767983|Chester,Langsville,Long Bottom,Middleport,Pomeroy,Portland,Racine,Reedsville,Rutland,Shade,Syracuse,Tuppers Plains
39107|45310 458222628466062668283|Burkettsville,Celina,Chickasaw,Coldwater,Fort Recovery,Maria Stein,Mendon,Montezuma,Rockford,Saint Henry
39109|45312171826373956596171737483|Troy*2,Casstown,Conover,Covington,Fletcher,Laura,Ludlow Falls,Piqua,Pleasant Hill,Potsdam,Tipp City,West Milton
39111|4371647525457868993 43914153146 45734|Beallsville,Cameron,Clarington,Graysville,Hannibal,Jerusalem,Laings,Lewisville,Malaga,Sardis,Stafford,Sycamore Valley,Woodsfield
39113|45309152225274243455477 45400010203040506080910121314151617181920222324262728293739404148495458596369707579818290|Dayton*49,Miamisburg*2,Brookville,Clayton,Englewood,Farmersville,Germantown,New Lebanon,Phillipsburg,Vandalia
39115|43728565887|Chesterhill,Malta,Mcconnelsville,Stockport
39117|433151720212534384950|Cardington,Chesterville,Edison,Fulton,Iberia,Marengo,Mount Gilead,Shauck,Sparta
39119|43701022027343538466267717791 4380221223042|Zanesville*2,Adamsville,Blue Rock,Chandlersville,Dresden,Duncan Falls,East Fultonham,Frazeysburg,Fultonham,Hopewell,Nashport,New Concord,Norwich,Philo,Roseville,Trinway,White Cottage
39121|4371117247988 45727|Ava,Belle Valley,Caldwell,Dexter City,Sarahsville,Summerfield
39123|434081630323336394045464952565868|Clay Center,Elmore,Genoa,Graytown,Gypsum,Isle Saint George,Lacarne,Lakeside Marblehead,Martin,Middle Bass,Oak Harbor,Port Clinton,Put In Bay,Rocky Ridge,Williston
39125|458132149515561737980|Antwerp,Cecil,Grover Hill,Haviland,Latty,Melrose,Oakwood,Paulding,Payne
39127|43076 43730313948606164668283|Corning,Crooksville,Glenford,Junction City,Mount Perry,Moxahala,New Lexington,New Straitsville,Shawnee,Somerset,Thornville
39129|4310313161745465664|Ashville,Circleville,Commercial Point,Derby,New Holland,Orient,Tarlton,Williamsport
39131|4561324424661838790|Beaver,Cynthiana,Jasper,Latham,Piketon,Stockdale,Wakefield,Waverly
39133|44201021131344041424355606566728588 4441112|Kent*3,Atwater,Aurora,Brady Lake,Deerfield,Diamond,Garrettsville,Hiram,Mantua,Mogadore,Randolph,Ravenna,Rootstown,Streetsboro,Wayland,Windham
39135|4500370 453112021303847788182|Camden,College Corner,Eaton,Eldorado,Gratis,Lewisburg,New Paris,Verona,West Alexandria,West Elkton,West Manchester
39137|4581527303137444853566475767793|Belmore,Cloverdale,Columbus Grove,Continental,Dupont,Fort Jennings,Glandorf,Kalida,Leipsic,Miller City,Ottawa,Ottoville,Pandora,Vaughnsville
39139|448132243627578 4490102030405060799|Mansfield*8,Bellville,Butler,Lucas,Ontario,Shelby,Shiloh
39141|4310115 456011217283344477381|Adelphi,Bainbridge,Bourneville,Chillicothe,Clarksburg,Frankfort,Hallsville,Kingston,Londonderry,Richmond Dale,South Salem
39143|4340710203135426469 44811|Bellevue,Burgoon,Clyde,Fremont,Gibsonburg,Helena,Lindsey,Vickery,Woodville
39145|456293036485253576263717782849499|Lucasville*2,Franklin Furnace,Friendship,Haverhill,Mc Dermott,Minford,Otway,Portsmouth,Rarden,Scioto Furnace,South Webster,Stout,West Portsmouth,Wheelersburg
39147|4480207091518283036414553616783|Alvada,Attica,Bascom,Bettsville,Bloomville,Flat Rock,Fostoria,Green Springs,Kansas,Melmore,New Riegel,Old Fort,Republic,Tiffin
39149|4530206333436405360636567 45845|Sidney*2,Anna,Botkins,Fort Loramie,Houston,Jackson Center,Kettlersville,Maplewood,Pemberton,Port Jefferson,Russia
39151|44601081314263032404143464748505257626669708889 4470102030405060708091011141820213035506799|Canton*18,Massillon*3,Alliance,Beach City,Brewster,Canal Fulton,East Canton,East Sparta,Greentown,Hartville,Limaville,Louisville,Magnolia,Maximo,Middlebranch,Minerva,Navarre,North Canton,North Lawrence,Paris,Robertsville,Waynesburg,Wilmot
39153|440566787 442031016212223243236375062647886 44301020304050607080910111213141516171920212225262833347293969899 44685|Akron*30,Cuyahoga Falls*3,Hudson*2,Barberton,Bath,Clinton,Fairlawn,Green,Lakemore,Macedonia,Munroe Falls,Northfield,Peninsula,Richfield,Stow,Tallmadge,Twinsburg,Uniontown
39155|4440203041017182024252830373839404446505370738182838485868891|Warren*7,Bristolville,Brookfield,Burghill,Cortland,Farmdale,Fowler,Girard,Hartford,Hubbard,Kinsman,Leavittsburg,Masury,Mc Donald,Mesopotamia,Mineral Ridge,Newton Falls,Niles,North Bloomfield,Orangeville,Southington,Vienna,West Farmington
39157|438323740 4461221222953566371788081828397|Bolivar,Dennison,Dover,Gnadenhutten,Midvale,Mineral City,New Philadelphia,Newcomerstown,Port Washington,Sandyville,Somerdale,Stone Creek,Strasburg,Sugarcreek,Tuscarawas,Uhrichsville,Zoar
39159|4300736404145646777 43344|Marysville*2,Broadway,Magnetic Springs,Milford Center,Plain City,Raymond,Richwood,Unionville Center
39161|458323863748691949899|Convoy,Elgin,Middle Point,Ohio City,Scott,Van Wert,Venedocia,Willshire,Wren
39163|45622345154729598|Creola,Hamden,Mc Arthur,New Plymouth,Ray,Wilkesville,Zaleski
39165|45005323436394054656668 4515262|Franklin,Harveysburg,Kings Mills,Lebanon,Maineville,Mason,Morrow,Oregonia,Pleasant Plain,South Lebanon,Springboro,Waynesville
39167|4571213141521242942444546506768738486878889|Barlow,Bartlett,Belpre,Beverly,Coal Run,Cutler,Fleming,Little Hocking,Lowell,Lower Salem,Macksburg,Marietta,New Matamoras,Newport,Reno,Vincent,Waterford,Watertown,Whipple,Wingett Run
39169|442141730707687 44606182736455967767791|Apple Creek,Burbank,Creston,Dalton,Doylestown,Fredericksburg,Kidron,Marshallville,Mount Eaton,Orrville,Rittman,Shreve,Smithville,Sterling,West Salem,Wooster
39171|43501050617183143545770|Alvordton,Blakeslee,Bryan,Edgerton,Edon,Kunkle,Montpelier,Pioneer,Stryker,West Unity
39173|434020306131437414347505157606263656667 435112225294151526569 43619 44817 45872|Bowling Green*2,Perrysburg*2,Bloomdale,Bradner,Custar,Cygnet,Dunbridge,Grand Rapids,Haskins,Hoytville,Jerry City,Lemoyne,Luckey,Millbury,Milton Center,North Baltimore,Northwood,Pemberville,Portage,Risingsun,Rossford,Rudolph,Stony Ridge,Tontogany,Walbridge,Wayne,West Millgrove,Weston
39175|4331623305159 448444982|Carey,Harpster,Kirby,Mc Cutchenville,Nevada,Sycamore,Upper Sandusky,Wharton
40001|74931606465|Bunch,Stilwell,Watts,Westville
40003|7371619222628394149|Aline,Amorita,Burlington,Carmen,Cherokee,Goltry,Helena,Jet
40005|74525334042556976|Atoka*2,Caney,Daisy,Lane,Stringtown,Wardville
40007|73844 73931323850|Balko,Beaver,Forgan,Gate,Turpin
40009|736274445486268|Elk City*2,Carter,Erick,Sayre,Texola
40011|7304043 73646 737244455637072|Canton,Fay,Geary,Greenfield,Hitchcock,Longdale,Okeene,Southard,Watonga
40013|73449 74701022021232629303133414753|Durant*2,Achille,Albany,Bennington,Bokchito,Caddo,Calera,Cartwright,Colbert,Hendrix,Kemp,Mead,Platter
40015|7300105060915172933384247485394|Albert,Anadarko,Apache,Binger,Carnegie,Cement,Cyril,Eakly,Fort Cobb,Gracemont,Hinton,Hydro,Lookeba,Washita
40017|7301422366478859099 73128|Yukon*2,Calumet,Concho,El Reno,Mustang,Piedmont,Union City
40019|7340102033536373843445863818788|Ardmore*3,Fox,Gene Autry,Graham,Healdton,Hennepin,Lone Grove,Ratliff City,Springer,Tatums,Tussy,Wilson
40021|7442741445157646571|Tahlequah*2,Cookson,Hulbert,Moodys,Park Hill,Proctor,Welling
40023|7472735384356596061|Boswell,Fort Towson,Grant,Hugo,Sawyer,Soper,Spencerville,Swink
40025|73933374647|Boise City,Felt,Kenton,Keyes
40027|7301926516869707172 73160657073 74857|Norman*6,Lexington,Newalla,Noble
40029|7453435385672|Centrahoma,Clarita,Coalgate,Lehigh,Tupelo
40031|73501020305060727283840414352575867|Lawton*5,Cache,Chattanooga,Elgin,Faxon,Fletcher,Fort Sill,Geronimo,Indiahoma,Medicine Park,Meers,Sterling
40033|73531626872|Devol,Randlett,Temple,Walters
40035|74301334969|Bluejacket,Ketchum,Vinita,Welch
40037|74010283039414446505266676871 74131|Sapulpa*2,Bristow,Depew,Drumright,Kellyville,Kiefer,Mannford,Milfay,Oakhurst,Oilton,Shamrock,Slick
40039|73096 7360120253969|Arapaho,Butler,Clinton,Custer City,Thomas,Weatherford
40041|74331384244454647596468|Grove*2,Afton,Colcord,Eucha,Jay,Kansas,Oaks,Rose,Twin Oaks
40043|7365458596367 7383559|Camargo,Leedey,Oakwood,Putnam,Seiling,Taloga,Vici
40045|73832404358|Arnett,Fargo,Gage,Shattuck
40047|73701020305062027303335363843535473 74640|Enid*5,Bison,Carrier,Covington,Douglas,Drummond,Fairmont,Garber,Hillsdale,Hunter,Kremlin,Lahoma,Waukomis
40049|7305257747598 73433 74872|Elmore City,Lindsay,Maysville,Paoli,Pauls Valley,Stratford,Wynnewood
40051|7300204111823596779828992|Chickasha*2,Alex,Amber,Bradley,Minco,Ninnekah,Pocasset,Rush Springs,Tuttle,Verden
40053|7375859616671 7463643|Deer Creek,Lamont,Manchester,Medford,Nash,Pond Creek,Wakita
40055|7354754 73673|Granite,Mangum,Willow
40057|735445071|Gould,Hollis,Vinson
40059|73834485155|Buffalo,Laverne,May,Rosston
40061|744406272 74552 749414344|Hoyt,Keota,Kinta,Lequire,Mccurtain,Stigler,Whitefield
40063|7453170 7482739485083|Atwood,Calvin,Dustin,Holdenville,Lamar,Stuart,Wetumka
40065|73521222326323739495660|Altus*2,Altus AFB,Blair,Duke,Eldorado,Elmer,Headrick,Martha,Olustee
40067|73456 7352061656973|Addington,Oscar,Ringling,Ryan,Terral,Waurika
40069|734324750556061 74530 74748 7483656|Bromide,Coleman,Connerville,Kenefic,Mannsville,Milburn,Mill Creek,Ravia,Tishomingo,Wapanucka
40071|746010204313241464753|Ponca City*3,Blackwell,Braman,Kaw City,Nardin,Newkirk,Tonkawa
40073|73016 737344250566264|Cashion,Dover,Hennessey,Kingfisher,Loyal,Okarche,Omega
40075|7304162 735596466 7365155|Gotebo,Hobart,Lone Wolf,Mountain Park,Mountain View,Roosevelt,Snyder
40077|74545596378|Gowen,Panola,Red Oak,Wilburton
40079|745497177 74901023032353739404247495153565966|Arkoma,Bokoshe,Cameron,Fanshawe,Heavener,Hodgen,Honobia,Howe,Leflore,Monroe,Muse,Panama,Pocola,Poteau,Shady Point,Spiro,Talihina,Whitesboro,Wister
40081|7402679 7482432345564697581|Agra,Carney,Chandler,Davenport,Meeker,Prague,Sparks,Stroud,Tryon,Wellston
40083|7302728445056586373|Coyle,Crescent,Guthrie,Langston,Marshall,Meridian,Mulhall,Orlando
40085|7343041485359|Burneyville,Leon,Marietta,Overbrook,Thackerville
40087|730103165809395 74831|Blanchard,Byars,Dibble,Newcastle,Purcell,Washington,Wayne
40089|7472224283436374045505254556466 7495763|Battiest,Bethel,Broken Bow,Eagletown,Garvin,Golden,Haworth,Idabel,Millerton,Pickens,Ringold,Rufe,Smithville,Valliant,Watson,Wright City
40091|744262832385961 74845|Checotah,Council Hill,Eufaula,Hanna,Hitchita,Rentiesville,Stidham
40093|737182937476068 73838|Ames,Chester,Cleo Springs,Fairview,Isabella,Meno,Ringwood
40095|734394046|Kingston,Lebanon,Madill
40097|7433032374050526162656667 74452|Pryor*2,Adair,Big Cabin,Chouteau,Disney,Langley,Locust Grove,Peggs,Salina,Spavinaw,Strang
40099|73030323986|Davis*2,Dougherty,Sulphur
40101|7440102032223343639505563686970|Muskogee*3,Braggs*2,Boynton,Fort Gibson,Haskell,Oktaha,Porum,Taft,Wainwright,Warner,Webbers Falls
40103|7306177 73757 746304451|Billings,Lucien,Marland,Morrison,Perry,Red Rock
40105|7402742487283|Delaware,Lenapah,Nowata,S Coffeyville,Wann
40107|7482933596080|Boley,Castle,Okemah,Paden,Weleetka
40109|730030708121320253445495466838497 731010203040506070809101112131415161718192021222324252627293031323435363739404142434445464748495051525354555657596263646769727578798485899093949596979899|Oklahoma City*80,Edmond*6,Arcadia,Bethany,Choctaw,Harrah,Jones,Luther,Nicoma Park,Spencer,Wheatland
40111|74047 74421313745475660|Beggs,Dewar,Henryetta,Morris,Mounds,Okmulgee,Preston,Schulter
40113|7400102355456607084 746333752|Avant,Barnsdall,Burbank,Fairfax,Hominy,Osage,Pawhuska,Prue,Shidler,Skiatook,Wynona
40115|743353943545558606370|Miami*2,Cardin,Commerce,Fairland,North Miami,Picher,Quapaw,Wyandotte
40117|740203438455881 74650|Cleveland,Hallett,Jennings,Maramec,Pawnee,Ralston,Terlton
40119|74023325962747576777885|Stillwater*5,Cushing,Glencoe,Perkins,Ripley,Yale
40121|744253042 745010222282946475354606165|Mcalester*2,Alderson,Blanco,Blocker,Canadian,Crowder,Haileyville,Hartshorne,Indianola,Kiowa,Krebs,Pittsburg,Quinton,Savanna
40123|7482021254243446571|Ada*2,Allen,Fittstown,Fitzhugh,Francis,Roff,Stonewall
40125|7480102042640515254667378|Shawnee*3,Asher,Earlsboro,Macomb,Maud,Mcloud,Saint Louis,Tecumseh,Wanette
40127|745212336435758626774|Albion,Antlers,Clayton,Finley,Moyers,Nashoba,Rattan,Snow,Tuskahoma
40129|736283842506066|Cheyenne,Crawford,Durham,Hammon,Reydon,Sweetwater
40131|740151617181931365380|Claremore*3,Catoosa,Chelsea,Foyil,Inola,Oologah,Talala
40133|74818303749676884|Seminole*2,Bowlegs,Cromwell,Konawa,Sasakwa,Wewoka
40135|74435 74936454648545562|Gans,Gore,Marble City,Moffett,Muldrow,Roland,Sallisaw,Vian
40137|73055 73425344291 7352933343648|Duncan*3,Comanche,Countyline,Foster,Hastings,Loco,Marlow,Velma
40139|73901394244454951|Adams,Goodwell,Guymon,Hardesty,Hooker,Texhoma,Tyrone
40141|73530424651535570|Davidson,Frederick,Grandfield,Hollister,Loveland,Manitou,Tipton
40143|74008111221333743556373 74101020304050607081012141516171920212627282930323334353637414546474849505253555657585969707172828384868789929394|Tulsa*56,Broken Arrow*4,Bixby,Collinsville,Glenpool,Jenks,Leonard,Owasso,Sand Springs,Sperry
40145|7401314 744294654586777|Wagoner*2,Coweta,Okay,Porter,Redbird
40147|740030405062229516182|Bartlesville*4,Copan,Dewey,Ochelata,Ramona,Vera
40149|7302124 7362224263241476164|Bessie,Burns Flat,Canute,Colony,Cordell,Corn,Dill City,Foss,Rocky,Sentinel
40151|737173146 7384260|Alva,Dacoma,Freedom,Hopeton,Waynoka
40153|738010241525357|Woodward*2,Fort Supply,Mooreland,Mutual,Sharon
41001|978141933343740707784 9790507|Baker City,Bridgeport,Durkee,Haines,Halfway,Hereford,Huntington,Oxbow,Richland,Sumpter,Unity
41003|97324263031333970 97456|Corvallis*4,Alsea,Blodgett,Monroe,Philomath
41005|9700409111315172223272834353638424549556768708689 9722267|Lake Oswego*2,Beavercreek,Boring,Brightwood,Canby,Clackamas,Colton,Damascus,Eagle Creek,Estacada,Gladstone,Government Camp,Happy Valley,Marylhurst,Molalla,Mulino,Oregon City,Rhododendron,Sandy,Welches,West Linn,Wilsonville
41007|97102031021384546|Arch Cape,Astoria,Cannon Beach,Hammond,Seaside,Tolovana Park,Warrenton
41009|9701618485153545664|Clatskanie,Columbia City,Deer Island,Rainier,Saint Helens,Scappoose,Vernonia,Warren
41011|974071114202349585966|Allegany,Bandon,Broadbent,Coos Bay,Coquille,Lakeside,Myrtle Point,North Bend,Powers
41013|97751525354|Paulina,Post,Powell Butte,Prineville
41015|9740615445064657691|Agness,Brookings,Gold Beach,Langlois,Ophir,Port Orford,Sixes,Wedderburn
41017|97701020307080912395659|Bend*6,Brothers,La Pine,Redmond,Sisters
41019|974101617282932353641424347576267697071737981848694959699|Roseburg*2,Azalea,Camas Valley,Canyonville,Curtin,Days Creek,Dillard,Drain,Elkton,Gardiner,Glendale,Glide,Idleyld Park,Myrtle Creek,Oakland,Reedsport,Riddle,Scottsburg,Sutherlin,Tenmile,Tiller,Umpqua,Wilbur,Winchester,Winston,Yoncalla
41021|978122361|Arlington,Condon,Mikkalo
41023|97817202545485664656973|Bates,Canyon City,Dayville,John Day,Kimberly,Long Creek,Monument,Mount Vernon,Prairie City,Seneca
41025|9771020212232363858 97904|Burns,Crane,Diamond,Drewsey,Fields,Frenchglen,Hines,Princeton,Riley
41027|97014314144|Cascade Locks,Hood River,Mount Hood Parkdale,Odell
41029|975010203042022242530353637394041|Medford*2,Ashland,Butte Falls,Central Point,Eagle Point,Gold Hill,Jacksonville,Phoenix,Prospect,Rogue River,Shady Cove,Talent,Trail,White City
41031|977113034416061|Ashwood,Camp Sherman,Culver,Madras,Terrebonne,Warm Springs
41033|97497 9752326272831323334384344|Grants Pass*3,Cave Junction,Kerby,Merlin,Murphy,O Brien,Selma,Wilderville,Williams,Wolf Creek
41035|97425 976010203042122232425262732333439 977313337|Klamath Falls*3,Beatty,Bly,Bonanza,Chemult,Chiloquin,Crater Lake,Crescent,Crescent Lake,Dairy,Fort Klamath,Gilchrist,Keno,Malin,Merrill,Midland,Sprague River
41037|97620303637384041 97735|Adel,Christmas Valley,Fort Rock,Lakeview,Paisley,Plush,Silver Lake,Summer Lake
41039|974010203040508091213192426273031343738394048515253545561637277788082878889909293|Eugene*7,Cottage Grove*2,Springfield*2,Alvadore,Blachly,Blue River,Cheshire,Creswell,Culp Creek,Deadwood,Dexter,Dorena,Elmira,Fall Creek,Florence,Junction City,Lorane,Lowell,Mapleton,Marcola,Noti,Oakridge,Pleasant Hill,Swisshome,Thurston,Veneta,Vida,Walterville,Walton,Westfir,Westlake
41041|97341435764656667686972768088909194 97498|Depoe Bay,Eddyville,Gleneden Beach,Lincoln City,Logsden,Neotsu,Newport,Otis,Otter Rock,Rose Lodge,Seal Rock,Siletz,South Beach,Tidewater,Toledo,Waldport,Yachats
41043|973212227293536454855586074778689 97446|Albany*2,Brownsville,Cascadia,Crabtree,Crawfordsville,Foster,Halsey,Harrisburg,Lebanon,Lyons,Mill City,Scio,Shedd,Sweet Home,Tangent
41045|97901020306080910111314171820|Adrian,Arock,Brogan,Harper,Ironside,Jamieson,Jordan Valley,Juntura,Nyssa,Ontario,Riverside,Vale,Westfall
41047|9700220263271 97137 973010203050607080910111213141725424650526273758183848592|Salem*14,Aumsville,Aurora,Detroit,Donald,Gates,Gervais,Hubbard,Idanha,Jefferson,Keizer,Mehama,Mount Angel,Saint Benedict,Saint Paul,Scotts Mills,Silverton,Stayton,Sublimity,Turner,Woodburn
41049|97635 9781836394344|Boardman,Heppner,Ione,Irrigon,Lexington,New Pine Creek
41051|970101924306080 972010203040506070809101112131415161718192021272830313233363839404251535455565859666869717280818283869091929394969899|Portland*63,Gresham*2,Bridal Veil,Corbett,Fairview,Troutdale
41053|97304384447516171|Dallas,Falls City,Grand Ronde,Independence,Monmouth,Rickreall
41055|9702933395065|Grass Valley,Kent,Moro,Rufus,Wasco
41057|9710708121822303134353641434749|Bay City,Beaver,Cloverdale,Garibaldi,Hebo,Manzanita,Nehalem,Neskowin,Netarts,Oceanside,Pacific City,Rockaway Beach,Tillamook,Wheeler
41059|97801101326353859626875808286|Adams,Athena,Echo,Helix,Hermiston,Meacham,Milton Freewater,Pendleton,Pilot Rock,Stanfield,Ukiah,Umatilla,Weston
41061|97824274150677683|Cove,Elgin,Imbler,La Grande,North Powder,Summerville,Union
41063|9782842465785|Enterprise,Imnaha,Joseph,Lostine,Wallowa
41065|97001213740575863|Antelope,Dufur,Maupin,Mosier,Shaniko,The Dalles,Tygh Valley
41067|97003050607086275767778 971060913161719232425334044 97223242529|Beaverton*9,Hillsboro*2,Banks,Buxton,Cornelius,Forest Grove,Gales Creek,Gaston,Manning,North Plains,Sherwood,Timber,Tualatin
41069|97750 9783074|Fossil,Mitchell,Spray
41071|9710111141527283248 9737896|Amity,Carlton,Dayton,Dundee,Lafayette,Mcminnville,Newberg,Sheridan,Willamina,Yamhill
42001|173010304060710162025263740434450537275|Gettysburg*2,Abbottstown,Arendtsville,Aspers,Bendersville,Biglerville,Cashtown,East Berlin,Fairfield,Idaville,Littlestown,Mc Knightstown,Mc Sherrystown,New Oxford,Orrtanna,Peach Glen,York Springs
42003|15006071415171820242528303132343537444546474951565764657175768284868890919596 151010204060810121620222326272931323334353637394042434445464748 15201020304050607080910111213141516171819202122232425262728293031323334353637383940414243445051525354555758596061626364656667687072737475767778798182838586899095|Pittsburgh*79,Mckeesport*5,Warrendale*3,West Mifflin*2,Allison Park,Bairdford,Bakerstown,Bethel Park,Brackenridge,Braddock,Bradfordwoods,Bridgeville,Buena Vista,Bunola,Carnegie,Cheswick,Clairton,Coraopolis,Coulters,Creighton,Crescent,Cuddy,Curtisville,Dravosburg,Duquesne,East Mc Keesport,East Pittsburgh,Elizabeth,Gibsonia,Glassport,Glenshaw,Greenock,Harwick,Homestead,Imperial,Indianola,Ingomar,Leetsdale,Mc Donald,Mc Kees Rocks,Monroeville,Morgan,Natrona Heights,North Versailles,Oakdale,Oakmont,Pitcairn,Presto,Rural Ridge,Russellton,Sewickley,South Park,Springdale,Sturgeon,Tarentum,Turtle Creek,Verona,West Elizabeth,Wexford,Wildwood,Wilmerding
42005|156738286 1573674 16028 162011012151822232628293638444549505359616263|Kittanning*2,Adrian,Cadogan,Cowansville,Dayton,Distant,East Brady,Elderton,Ford City,Ford Cliff,Freeport,Manorville,Mc Grann,North Apollo,Nu Mine,Oak Ridge,Rural Valley,Sagamore,Schenley,Seminole,Shelocta,Spring Church,Templeton,Widnoon,Worthington,Yatesboro
42007|1500103050910262742435052596166747781 161152336|Aliquippa,Ambridge,Baden,Beaver,Beaver Falls,Clinton,Conway,Darlington,Fombell,Freedom,Georgetown,Hookstown,Industry,Koppel,Midland,Monaca,New Brighton,Rochester,Shippingport,South Heights
42009|1552122333435373945505459 1663350555964677072787995 17211|Alum Bank,Artemas,Bedford,Breezewood,Buffalo Mills,Clearville,Defiance,Everett,Fishertown,Hopewell,Hyndman,Imler,Loysburg,Manns Choice,New Enterprise,New Paris,Osterburg,Queen,Riddlesburg,Saxton,Schellsburg,Six Mile Run,Woodbury
42011|18056 1950304050607081011121618192223262930333435363839404142434445474850515455596062646567 19601020304050607080910111240|Reading*13,Bally,Barto,Bechtelsville,Bernville,Bethel,Birdsboro,Blandon,Bowers,Boyertown,Centerport,Douglassville,Earlville,Fleetwood,Geigertown,Hamburg,Hereford,Kempton,Kutztown,Leesport,Lenhartsville,Limekiln,Lyon Station,Maxatawny,Mertztown,Mohnton,Mohrsville,Monocacy Station,Morgantown,Mount Aetna,New Berlinville,Oley,Pine Forge,Rehrersburg,Robesonia,Shartlesville,Shoemakersville,Strausstown,Temple,Topton,Virginville,Wernersville,Womelsdorf
42013|16601020317253135374862657382848693|Altoona*3,Bellwood,Claysburg,Curryville,Duncansville,East Freedom,Hollidaysburg,Martinsburg,Newry,Roaring Spring,Sproul,Tipton,Tyrone,Williamsburg
42015|169101425264547 1772435 1881014151729313233374045464850515354|Alba,Athens,Burlington,Camptown,Canton,Columbia Cross Roads,East Smithfield,Gillett,Granville Summit,Grover,Le Raysville,Milan,Monroeton,New Albany,Rome,Sayre,Stevensville,Sugar Run,Sylvania,Towanda,Troy,Ulster,Warren Center,Wyalusing,Wysox
42017|180397781 189010210111213141617202122232526272829303132333435384042434446474950515354555660626366687072747677808191 190072021304753545556575867|Levittown*5,Doylestown*2,Warminster*2,Bedminster,Bensalem,Blooming Glen,Bristol,Buckingham,Carversville,Chalfont,Croydon,Danboro,Dublin,Durham,Erwinna,Fairless Hills,Feasterville Trevose,Ferndale,Forest Grove,Fountainville,Furlong,Gardenville,Hilltown,Holicong,Jamison,Kintnersville,Lahaska,Langhorne,Line Lexington,Lumberville,Mechanicsville,Milford Square,Morrisville,New Hope,Newtown,Ottsville,Penns Park,Perkasie,Pineville,Pipersville,Plumsteadville,Point Pleasant,Quakertown,Revere,Richboro,Richlandtown,Riegelsville,Rushland,Sellersville,Silverdale,Solebury,Southampton,Spinnerstown,Springtown,Trumbauersville,Upper Black Eddy,Warrington,Washington Crossing,Wycombe,Zionhill
42019|16001020316171820212223242527293033343537383940414546485051525355565759616366|Boyers*4,Butler*3,Branchton,Bruin,Cabot,Callery,Chicora,Connoquenessing,Cranberry Township,East Butler,Eau Claire,Evans City,Fenelton,Forestville,Harmony,Harrisville,Herman,Hilliards,Karns City,Lyndora,Mars,North Washington,Petrolia,Portersville,Prospect,Renfrew,Sarver,Saxonburg,Slippery Rock,Valencia,West Sunbury,Zelienople
42021|1571422373860627375 159010204050607091521222527303134384042434546485152555658606162 1661319242930363940414446687599|Johnstown*8,Cresson*2,Ashville,Beaverdale,Belsano,Blandburg,Carrolltown,Cassandra,Chest Springs,Colver,Coupon,Dunlo,Dysart,Ebensburg,Elmora,Elton,Emeigh,Fallentimber,Flinton,Gallitzin,Glasgow,Hastings,Lilly,Loretto,Marsteller,Mineral Point,Nanty Glo,Nicktown,Northern Cambria,Parkhill,Patton,Portage,Revloc,Saint Benedict,Saint Boniface,Saint Michael,Salix,Sidman,South Fork,Spangler,Summerhill,Twin Rocks,Vintondale,Wilmore
42023|158323461|Driftwood,Emporium,Sinnamahoning
42025|180123071 182101216293032354044505455 18624|Albrightsville,Aquashicola,Ashfield,Beaver Meadows,Bowmanstown,Jim Thorpe,Junedale,Lake Harmony,Lansford,Lehighton,Nesquehoning,Palmerton,Parryville,Summit Hill,Tresckow,Weatherly
42027|16677 168010203040520232627282932354144515253545659646566687072747582|State College*4,Aaronsburg,Bellefonte,Blanchard,Boalsburg,Centre Hall,Clarence,Coburn,Fleming,Howard,Julian,Lemont,Madisonburg,Milesburg,Millheim,Mingoville,Moshannon,Orviston,Pennsylvania Furnace,Philipsburg,Pine Grove Mills,Port Matilda,Rebersburg,Sandy Ridge,Snow Shoe,Spring Mills,University Park,Woodward
42029|19087 1930110111216182030333541434445464748505152535455575860626365666769717274757680818283889095979899 19421253242576065707580 19520|West Chester*5,Southeastern*3,Atglen,Avondale,Berwyn,Birchrunville,Brandamore,Chatham,Chester Springs,Coatesville,Cochranville,Devault,Devon,Downingtown,Elverson,Exton,Glenmoore,Honey Brook,Immaculata,Kelton,Kemblesville,Kennett Square,Kimberton,Landenberg,Lewisville,Lincoln University,Lionville,Lyndell,Malvern,Mendenhall,Modena,New London,Nottingham,Oxford,Paoli,Parker Ford,Parkesburg,Phoenixville,Pocopson,Pomeroy,Sadsburyville,Saint Peters,Spring City,Suplee,Thorndale,Toughkenamon,Unionville,Uwchland,Wagontown,West Grove,Westtown
42031|16036495458 16213142021242530323334354042485455575860 163263132346175|Callensburg,Clarion,Crown,Curllsville,Fairmount City,Fisher,Foxburg,Fryburg,Hawthorn,Knox,Kossuth,Lamartine,Leeper,Lickingville,Limestone,Lucinda,Marble,Mayport,New Bethlehem,Parker,Rimersburg,Saint Petersburg,Shippenville,Sligo,Snydersburg,Strattanville,Turkey City,Tylersburg,Vowinckel
42033|157215357 1580148495666 1661620274551566163667180819298 1682125303334363738394043454749505558606163717376787981|Houtzdale*2,Allport,Beccaria,Bigler,Brisbin,Burnside,Clearfield,Coalport,Curwensville,Drifting,Du Bois,Frenchville,Glen Hope,Glen Richey,Grampian,Grassflat,Hawk Run,Hyde,Irvona,Karthaus,Kylertown,La Jose,Lanse,Lecontes Mills,Luthersburg,Madera,Mahaffey,Mineral Springs,Morann,Morrisdale,Munson,New Millport,Olanta,Osceola Mills,Penfield,Pottersdale,Ramey,Rockton,Shawville,Smithmill,Smokerun,Troutville,Wallaceton,West Decatur,Westover,Winburne,Woodland
42035|1682248 1772126384547485051606467737879|North Bend*2,Avis,Beech Creek,Castanea,Lamar,Lock Haven,Loganton,Mackeyville,Mc Elhattan,Mill Hall,Renovo,Salona,Tylersville,Westport,Woolrich
42037|178141520394658597888 1792045 1860331|Aristes,Benton,Berwick,Bloomsburg,Catawissa,Lightstreet,Locustdale,Mifflinville,Millville,Numidia,Orangeville,Stillwater,Wilburton
42039|16110113134 1631416272835546088 16403040622243233343540|Meadville*2,Adamsville,Atlantic,Cambridge Springs,Centerville,Cochranton,Conneaut Lake,Conneautville,Guys Mills,Harmonsburg,Hartstown,Hydetown,Jamestown,Linesville,Riceville,Saegertown,Spartansburg,Springboro,Titusville,Townville,Venango
42041|170010708111213152527435055657072818993 17240415766 17324|Camp Hill*4,Carlisle*2,Mechanicsburg*2,Boiling Springs,Bowmansdale,Enola,Gardners,Grantham,Lemoyne,Mount Holly Springs,New Cumberland,New Kingstown,Newburg,Newville,Plainfield,Shippensburg,Summerdale,Walnut Bottom
42043|170051823283032333436485761809798 1710102030405060708091011121320212223242526272829304077 17978|Harrisburg*26,Berrysburg,Dauphin,Elizabethville,Grantville,Gratz,Halifax,Hershey,Highspire,Hummelstown,Lykens,Middletown,Millersburg,Pillow,Spring Glen,Wiconisco,Williamstown
42045|1900810131415161718222326282932333637394143505260616364657073747678798081828385868889919498 19113 19317193139404273|Wayne*4,Concordville*3,Media*3,Chester*2,Holmes*2,Aston,Brookhaven,Broomall,Bryn Mawr,Chadds Ford,Chester Heights,Cheyney,Clifton Heights,Crum Lynne,Darby,Drexel Hill,Edgemont,Essington,Folcroft,Folsom,Garnet Valley,Glen Mills,Glen Riddle Lima,Glenolden,Gradyville,Haverford,Havertown,Lansdowne,Lenni,Marcus Hook,Morton,Newtown Square,Norwood,Prospect Park,Ridley Park,Sharon Hill,Springfield,Swarthmore,Thornton,Upper Darby,Villanova,Wallingford,Woodlyn
42047|158212223273141454653576870 1672834|Benezett,Brandy Camp,Brockport,Byrnedale,Dagus Mines,De Young,Force,James City,Johnsonburg,Kersey,Ridgway,Saint Marys,Weedville,Wilcox
42049|1640107101112131517212326272830384142434475 1650102030405060708091011121415223031323334384144465053546365|Erie*29,Albion*2,Edinboro*2,Corry,Cranesville,East Springfield,Elgin,Fairview,Girard,Harborcreek,Lake City,Mc Kean,Mill Village,North East,North Springfield,Union City,Waterford,Wattsburg,West Springfield
42051|1540110131516172021222528303133353637383940424344454647495051545556585960616263646566676869707273747576788082848688899092 1562231|Adah,Allison,Brier Hill,Brownfield,Brownsville,Cardale,Chalk Hill,Champion,Chestnut Ridge,Connellsville,Dawson,Dickerson Run,Dunbar,East Millsboro,Everson,Fairbank,Fairchance,Farmington,Fayette City,Gans,Gibbon Glade,Grindstone,Hibbs,Hiller,Hopwood,Indian Head,Isabella,Keisterville,La Belle,Lake Lynn,Leckrone,Leisenring,Lemont Furnace,Markleysburg,Martin,Masontown,Mc Clellandtown,Melcroft,Merrittstown,Mill Run,Mount Braddock,New Geneva,New Salem,Newell,Normalville,Ohiopyle,Oliver,Perryopolis,Point Marion,Republic,Ronco,Smithfield,Smock,Star Junction,Uledi,Uniontown,Vanderbilt,Waltersburg,West Leisenring,White,Wickhaven
42053|1621739 16321225370|Cooksburg,East Hickory,Endeavor,Marienville,Tionesta,West Hickory
42055|1720102101417192021222425313235363744464750515254566162636568707172|Chambersburg*2,Amberson,Blue Ridge Summit,Concord,Doylesburg,Dry Run,Fannettsburg,Fayetteville,Fort Loudon,Greencastle,Lemasters,Lurgan,Marion,Mercersburg,Mont Alto,Orrstown,Pleasant Hall,Quincy,Rouzerville,Roxbury,Saint Thomas,Scotland,Shady Grove,South Mountain,Spring Run,State Line,Upperstrasburg,Waynesboro,Williamson,Willow Hill,Zullinger
42057|15536 1668991 1721215232829333867|Big Cove Tannery,Burnt Cabins,Crystal Spring,Fort Littleton,Harrisonville,Hustontown,Mc Connellsburg,Needmore,Warfordsburg,Waterfall,Wells Tannery
42059|1531015162022252734373841444649515253575962647080|Aleppo,Bobtown,Brave,Carmichaels,Clarksville,Crucible,Dilliner,Garards Fort,Graysville,Greensboro,Holbrook,Jefferson,Mather,Mount Morris,Nemacolin,New Freeport,Nineveh,Rices Landing,Rogersville,Spraggs,Sycamore,Waynesburg,Wind Ridge
42061|16611212223343847525457606974838594 16877 170526066 1721339434953556064|Huntingdon*2,Alexandria,Blairs Mills,Broad Top,Calvin,Cassville,Dudley,Entriken,Hesston,James Creek,Mapleton Depot,Mc Connellstown,Mill Creek,Mount Union,Neelyton,Orbisonia,Petersburg,Robertsdale,Rockhill Furnace,Saltillo,Shade Gap,Shirleysburg,Spruce Creek,Three Springs,Todd,Warriors Mark,Wood
42063|15681 15701051012131617202324252728293132343941424546474850525456585961636571727783 1592029495457 162114656|Indiana*2,Alverda,Arcadia,Armagh,Aultman,Beyer,Black Lick,Blairsville,Brush Valley,Chambersville,Cherry Tree,Clarksburg,Clune,Clymer,Commodore,Coral,Creekside,Dilltown,Dixonville,Ernest,Gipsy,Glen Campbell,Heilwood,Hillsdale,Home,Homer City,Josephine,Kent,Lucernemines,Marchand,Marion Center,Mc Intyre,Mentcle,Northpoint,Penn Run,Plumville,Robinson,Rochester Mills,Rossiter,Saltsburg,Seward,Smicksburg,Starford,Strongstown,West Lebanon
42065|1571115303340446467707678808184 1582425282940475160636465|Anita,Big Run,Brockway,Brookville,Clarington,Coolspring,Corsica,De Lancey,Falls Creek,Frostburg,Hamilton,Knox Dale,Oliveburg,Punxsutawney,Reynoldsville,Ringgold,Sigel,Sprankle Mills,Stump Creek,Summerville,Sykesville,Timblin,Valier,Walston,Worthville
42067|1701421354956585976828694|Cocolamus,East Waterford,Honey Grove,Mc Alisterville,Mexico,Mifflin,Mifflintown,Oakland Mills,Port Royal,Richfield,Thompsontown
42069|18403071011141620243334404447485271 185010203040507080910121415171819224077 18653|Scranton*15,Olyphant*2,Archbald,Carbondale,Chinchilla,Clarks Summit,Dalton,Elmhurst,Fleetville,Gouldsboro,Jermyn,Jessup,La Plume,Moosic,Moscow,Old Forge,Peckville,Ransom,Taylor,Waverly
42071|17022 175010203040506070809121617181920212227282932333435363738404345474950515254555760626364656667686970727375767879808182838485 1760102030405060708112299 19501|Lancaster*12,Adamstown,Akron,Bainbridge,Bart,Bausman,Bird In Hand,Blue Ball,Bowmansville,Brownstown,Christiana,Columbia,Conestoga,Denver,Drumore,East Earl,East Petersburg,Elizabethtown,Elm,Ephrata,Gap,Goodville,Gordonville,Holtwood,Hopeland,Intercourse,Kinzers,Kirkwood,Lampeter,Landisville,Leola,Lititz,Manheim,Marietta,Martindale,Maytown,Millersville,Mount Joy,Mountville,Narvon,New Holland,New Providence,Paradise,Peach Bottom,Penryn,Pequea,Quarryville,Reamstown,Refton,Reinholds,Rheems,Ronks,Silver Spring,Smoketown,Stevens,Strasburg,Talmage,Terre Hill,Washington Boro,West Willow,Willow Street,Witmer
42073|1610102030507081216172032404142435556576072|New Castle*6,New Wilmington*2,Bessemer,Edinburg,Ellwood City,Enon Valley,Hillsville,New Bedford,New Galilee,Pulaski,Villa Maria,Volant,Wampum,West Pittsburg
42075|17003101626383941424664677377788385878891|Lebanon*3,Annville,Campbelltown,Cornwall,Fredericksburg,Jonestown,Kleinfeltersville,Lawn,Mount Gretna,Myerstown,Newmanstown,Ono,Palmyra,Quentin,Rexmont,Richland,Schaefferstown
42077|180010203111618313234363746495152535960626566686978798087929899 181010203040506097595|Allentown*9,Emmaus*3,Lehigh Valley*3,Alburtis,Breinigsville,Catasauqua,Center Valley,Coopersburg,Coplay,East Texas,Fogelsville,Germansville,Laurys Station,Limeport,Macungie,Neffs,New Tripoli,Old Zionsville,Orefield,Schnecksville,Slatedale,Slatington,Trexlertown,Whitehall,Zionsville
42079|18201021921222324253439414647495156 1860102111217182122273435404142434451545556606190 187010203040506070809101162646566676973|Wilkes Barre*14,Pittston*3,Dallas*2,Hazleton*2,Beach Haven,Bear Creek,Cambra,Conyngham,Drifton,Drums,Duryea,Ebervale,Freeland,Glen Lyon,Harleigh,Harveys Lake,Hunlock Creek,Huntington Mills,Kingston,Lattimer Mines,Lehman,Luzerne,Milnesville,Mountain Top,Nanticoke,Nescopeck,Nuremberg,Plymouth,Rock Glen,Saint Johns,Shavertown,Shawanese,Shickshinny,Sugarloaf,Sweet Valley,Sybertsville,Wapwallopen,Weston,White Haven,Wyoming
42081|17701020305202327283739404244525456626369717476|Williamsport*4,Antes Fort,Cammal,Cedar Run,Cogan Station,Hughesville,Jersey Mills,Jersey Shore,Lairdsville,Linden,Montgomery,Montoursville,Muncy,Picture Rocks,Ralston,Slate Run,Trout Run,Unityville,Waterville
42083|16333 167012425262729303132333538404344454950|Bradford,Crosby,Custer City,Cyclone,Derrick City,Duke Center,East Smethport,Eldred,Gifford,Hazel Hurst,Kane,Lewis Run,Ludlow,Mount Jewett,Port Allegany,Rew,Rixford,Smethport,Turtlepoint
42085|161131421242527303337454648505153545961 16311|Carlton,Clark,Clarks Mills,Farrell,Fredonia,Greenville,Grove City,Hadley,Hermitage,Jackson Center,Mercer,Sandy Lake,Sharon,Sharpsville,Sheakleyville,Stoneboro,Transfer,West Middlesex,Wheatland
42087|1700204092944515463758499 17841|Allensville,Belleville,Burnham,Granville,Lewistown,Mattawana,Mc Clure,Mc Veytown,Milroy,Newton Hamilton,Reedsville,Yeagertown
42089|18058 1830102202122232526273031323334354142444647484950525354555657607072 18466 18610|East Stroudsburg*2,Analomink,Bartonsville,Blakeslee,Brodheadsville,Buck Hill Falls,Canadensis,Cresco,Delaware Water Gap,Effort,Gilbert,Henryville,Kresgeville,Kunkletown,Long Pond,Marshalls Creek,Minisink Hills,Mount Pocono,Mountainhome,Pocono Lake,Pocono Lake Preserve,Pocono Manor,Pocono Pines,Pocono Summit,Reeders,Saylorsburg,Sciota,Scotrun,Shawnee On Delaware,Skytop,Stroudsburg,Swiftwater,Tannersville,Tobyhanna
42091|18041547073747684 18915182436575864697179 190010203040609122527313435384044464849667275909596 19401030405060708091520222324262829303536373840414344465051535455566264687273747778818283848586878889909293949596 19525|Valley Forge*9,Norristown*5,Fort Washington*3,Blue Bell*2,Conshohocken*2,Eagleville*2,Harleysville*2,King Of Prussia*2,North Wales*2,Pottstown*2,Abington,Ambler,Arcola,Ardmore,Audubon,Bala Cynwyd,Bridgeport,Bryn Athyn,Cedars,Cheltenham,Collegeville,Colmar,Creamery,Dresher,Earlington,East Greenville,Elkins Park,Fairview Village,Flourtown,Franconia,Frederick,Gilbertsville,Gladwyne,Glenside,Green Lane,Gwynedd,Gwynedd Valley,Hatboro,Hatfield,Horsham,Huntingdon Valley,Jenkintown,Kulpsville,Lafayette Hill,Lansdale,Lederach,Mainland,Merion Station,Mont Clare,Montgomeryville,Narberth,Oaks,Oreland,Palm,Pennsburg,Perkiomenville,Plymouth Meeting,Red Hill,Royersford,Salford,Salfordville,Sassamansville,Schwenksville,Skippack,Souderton,Spring House,Spring Mount,Sumneytown,Telford,Tylersport,West Point,Willow Grove,Worcester,Woxall,Wyncote,Wynnewood,Zieglerville
42093|178212284|Danville*2,Washingtonville
42095|18010131415172025353840424344455055636467728385868891 1834351|Bethlehem*6,Easton*5,Ackermanville,Bangor,Bath,Cherryville,Danielsville,Flicksville,Hellertown,Martins Creek,Mount Bethel,Nazareth,Northampton,Pen Argyl,Portland,Stockertown,Tatamy,Treichlers,Walnutport,Wind Gap
42097|17017 17730497277 1780123243032343640475051576065666768727781|Coal Township,Dalmatia,Dewart,Dornsife,Elysburg,Herndon,Kulpmont,Leck Kill,Locust Gap,Marion Heights,Mc Ewensville,Milton,Montandon,Mount Carmel,Northumberland,Paxinos,Potts Grove,Rebuck,Riverside,Shamokin,Snydertown,Sunbury,Trevorton,Turbotville,Watsontown
42099|1700620243740454753626869717490|Blain,Duncannon,Elliottsburg,Ickesburg,Landisburg,Liverpool,Loysville,Marysville,Millerstown,New Bloomfield,New Buffalo,New Germantown,Newport,Shermans Dale
42101|19019929399 1910102030405060708091011121415161819202122232425262728293031323334353637383940414243444546474849505152535455606162707172737576777879818283848587889091929394959697 1924455|Philadelphia*87
42103|18324283637407173 1842526283551575864|Bushkill,Dingmans Ferry,Greeley,Greentown,Hawley,Lackawaxen,Matamoras,Milford,Millrift,Paupack,Rowland,Shohola,Tafton,Tamiment,Unity House
42105|167204648 16915222327374148 17729|Genesee*2,Austin,Coudersport,Cross Fork,Galeton,Harrison Valley,Mills,Roulette,Shinglehouse,Ulysses
42107|179012122232529303132333435363841424344464849515253545759606163646566676870727476798081828385 18211141820313742454852 19549|Frackville*2,Andreas,Ashland,Auburn,Barnesville,Branchdale,Brockton,Coaldale,Cressona,Cumbola,Delano,Friedensburg,Gilberton,Girardville,Gordon,Hegins,Kelayres,Klingerstown,Landingville,Lavelle,Llewellyn,Lost Creek,Mahanoy City,Mahanoy Plane,Mar Lin,Mary D,Mcadoo,Middleport,Minersville,Muir,New Philadelphia,New Ringgold,Oneida,Orwigsburg,Pine Grove,Pitman,Port Carbon,Port Clinton,Pottsville,Quakake,Ravine,Ringtown,Sacramento,Saint Clair,Schuylkill Haven,Seltzer,Shenandoah,Sheppton,Summit Station,Tamaqua,Tower City,Tremont,Tuscarora,Valley View,Zion Grove
42109|1781213273133424353616264707682|Beaver Springs*2,Beavertown,Freeburg,Hummels Wharf,Kreamer,Middleburg,Mount Pleasant Mills,Paxtonville,Penns Creek,Port Trevorton,Selinsgrove,Shamokin Dam,Troxelville
42111|154112485 15501021020303132384041424446474849515253555758606162636465 159242628353637535963|Somerset*2,Acosta,Addison,Berlin,Boswell,Boynton,Cairnbrook,Central City,Confluence,Davidsville,Fairhope,Fort Hill,Friedens,Garrett,Gray,Hidden Valley,Hollsopple,Hooversville,Jenners,Jennerstown,Jerome,Kantner,Listie,Markleton,Meyersdale,New Baltimore,Quecreek,Rockwood,Salisbury,Seanor,Shanksville,Sipesville,Springs,Stoystown,Tire Hill,Ursina,Wellersburg,West Salisbury,Windber
42113|177315868 186141619262832|Dushore,Eagles Mere,Forksville,Hillsgrove,Laporte,Lopez,Mildred,Muncy Valley,Shunk
42115|184132130416570 1880112131618202122232425262728303442434447|Brackney,Brooklyn,Clifford,Dimock,Forest City,Friendsville,Gibson,Great Bend,Hallstead,Harford,Herrick Center,Hop Bottom,Jackson,Kingsley,Lanesboro,Lawton,Lenoxville,Little Meadows,Montrose,New Milford,South Gibson,South Montrose,Springville,Susquehanna,Thompson,Union Dale
42117|169011112171820212829303233353638394042434650 17765|Arnot,Blossburg,Covington,Cowanesque,Elkland,Gaines,Knoxville,Lawrenceville,Liberty,Mainesburg,Mansfield,Middlebury Center,Millerton,Morris,Morris Run,Nelson,Osceola,Roaring Branch,Sabinsville,Tioga,Wellsboro,Westfield
42119|1781029353744455556808385868789|Allenwood,Hartleton,Laurelton,Lewisburg,Mifflinburg,Millmont,New Berlin,New Columbia,Swengel,Vicksburg,Weikert,West Milton,White Deer,Winfield
42121|1630117192341424344466264727374|Clintonville,Cooperstown,Cranberry,Emlenton,Franklin,Kennerdell,Oil City,Pleasantville,Polk,Reno,Rouseville,Seneca,Utica,Venus
42123|163121329404547505152656667686971 1640205162036|Warren*5,Bear Lake,Chandlers Valley,Clarendon,Columbus,Garland,Grand Valley,Irvine,Pittsfield,Russell,Sheffield,Spring Creek,Sugar Grove,Tidioute,Tiona,Youngsville
42125|15004192122333853545560636778 15301111213141721232429303132333639404245474850586061636566676876777879 154121923272932347783|Allenport,Amity,Atlasburg,Avella,Beallsville,Bentleyville,Bulger,Burgettstown,California,Canonsburg,Cecil,Charleroi,Claysville,Coal Center,Cokeburg,Daisytown,Denbo,Donora,Dunlevy,Eighty Four,Elco,Ellsworth,Elrama,Finleyville,Fredericktown,Gastonville,Hendersonville,Hickory,Houston,Joffre,Langeloth,Lawrence,Marianna,Meadow Lands,Midway,Millsboro,Monongahela,Muse,New Eagle,Prosperity,Richeyville,Roscoe,Scenery Hill,Slovan,Southview,Stockdale,Strabane,Taylorstown,Van Voorhis,Venetia,Vestaburg,Washington,West Alexander,West Finley,West Middletown,Westland
42127|184051517273136373839434549535455565960616263697273|Beach Lake,Damascus,Equinunk,Hamlin,Honesdale,Lake Ariel,Lake Como,Lakeville,Lakewood,Milanville,Newfoundland,Orson,Pleasant Mount,Poyntelle,Preston Park,Prompton,South Canaan,South Sterling,Starlight,Starrucca,Sterling,Tyler Hill,Waymart,White Mills
42129|150126268697283858789 1544879 1560105061011121315161718192021232425262728293233343536373839404142444647505556586061626364656668707172747576777879808384858788899091929395969798 15779 1592344|Greensburg*3,New Kensington*2,Acme,Adamsburg,Alverton,Apollo,Ardara,Armbrust,Arona,Avonmore,Belle Vernon,Bolivar,Bovard,Bradenville,Calumet,Claridge,Crabtree,Darragh,Delmont,Derry,Donegal,East Vandergrift,Export,Forbes Road,Grapeville,Hannastown,Harrison City,Herminie,Hostetter,Hunker,Hutchinson,Hyde Park,Irwin,Jacobs Creek,Jeannette,Jones Mills,Larimer,Latrobe,Laughlintown,Leechburg,Ligonier,Lowber,Loyalhanna,Luxor,Madison,Mammoth,Manor,Monessen,Mount Pleasant,Murrysville,New Alexandria,New Derry,New Florence,New Stanton,Norvelt,Penn,Pleasant Unity,Pricedale,Rector,Rillton,Ruffs Dale,Salina,Scottdale,Slickville,Smithton,Southwest,Stahlstown,Sutersville,Tarrs,Torrance,Trafford,United,Vandergrift,Webster,Wendel,West Newton,Westmoreland City,Whitney,Wyano,Youngstown,Youngwood,Yukon
42131|1841946 18615232529303657|Factoryville,Falls,Laceyville,Lake Winola,Mehoopany,Meshoppen,Nicholson,Noxen,Tunkhannock
42133|17019 17302091112131415171819212223272931323334353942454749525455565860616263646566687071 174010203040506070815|York*9,Hanover*5,Airville,Brogue,Codorus,Craley,Dallastown,Delta,Dillsburg,Dover,East Prospect,Emigsville,Etters,Fawn Grove,Felton,Franklintown,Glen Rock,Glenville,Lewisberry,Loganville,Manchester,Mount Wolf,New Freedom,New Park,Porters Sideling,Railroad,Red Lion,Rossville,Seven Valleys,Shrewsbury,Spring Grove,Stewartstown,Thomasville,Wellsville,Windsor,Wrightsville,York Haven,York New Salem
44001|028060985|Barrington,Bristol,Warren
44003|028161718278687888993|Warwick*4,Coventry,East Greenwich,Greene,West Greenwich,West Warwick
44005|028013537404142717278|Newport*2,Adamsville,Jamestown,Little Compton,Middletown,Portsmouth,Prudence Island,Tiverton
44007|02802141523242526282930313839575859606162636465769596 029010203040506070809101112141516171819202140|Providence*12,Cranston*3,Pawtucket*3,Albion,Central Falls,Chepachet,Clayville,Cumberland,East Providence,Fiskeville,Forestdale,Foster,Glendale,Greenville,Harmony,Harrisville,Hope,Johnston,Lincoln,Manville,Mapleville,North Providence,North Scituate,North Smithfield,Oakland,Pascoag,Riverside,Rumford,Slatersville,Smithfield,Woonsocket
44009|028040708121322323336525473747577798081828391929498|North Kingstown*2,Wakefield*2,Ashaway,Block Island,Bradford,Carolina,Charlestown,Exeter,Hope Valley,Hopkinton,Kenyon,Kingston,Narragansett,Peace Dale,Rockville,Saunderstown,Shannock,Slocum,West Kingston,Westerly,Wood River Junction,Wyoming
45001|2962028383959|Abbeville,Calhoun Falls,Donalds,Due West,Lowndesville
45003|29105293764 2980102030405080916222829313439414250515661|Aiken*6,North Augusta*3,Bath,Beech Island,Clearwater,Gloverville,Graniteville,Jackson,Langley,Monetta,Montmorenci,New Ellenton,Ridge Spring,Salley,Vaucluse,Wagener,Warrenville,Windsor
45005|2981027364649|Allendale,Fairfax,Martin,Sycamore,Ulmer
45007|296212223242526275455567077848997|Anderson*6,Belton,Honea Path,Iva,La France,Pendleton,Sandy Springs,Starr,Townville,Williamston
45009|290034281 29843|Bamberg,Denmark,Ehrhardt,Olar
45011|2981213172653|Barnwell,Blackville,Elko,Hilda,Williston
45013|2990102030405060709101415202526283135384041|Beaufort*6,Hilton Head Island*4,Bluffton,Dale,Daufuskie Island,Lobeco,Okatie,Parris Island,Port Royal,Saint Helena Island,Seabrook,Sheldon
45015|294103031343645505361686976798692|Bethera,Bonneau,Cordesville,Cross,Goose Creek,Hanahan,Huger,Jamestown,Moncks Corner,Pineville,Pinopolis,Russellville,Saint Stephen
45017|29030 29135|Cameron,Saint Matthews
45019|2940102030405060709121314151617181922232425262938394951555758646566708287|Charleston*16,North Charleston*5,Mount Pleasant*3,Johns Island*2,Adams Run,Awendaw,Charleston AFB,Edisto Island,Folly Beach,Hollywood,Isle Of Palms,Mc Clellanville,Ravenel,Sullivans Island,Wadmalaw Island
45021|293404142 29702|Gaffney*3,Blacksburg
45023|2901455 2970612142429|Blackstock,Chester,Edgemoor,Fort Lawn,Great Falls,Lando,Richburg
45025|29101 2952084 2970918272841|Cheraw,Chesterfield,Jefferson,Mc Bee,Mount Croghan,Pageland,Patrick,Ruby
45027|2900141 2910211434862|Alcolu,Davis Station,Manning,New Zion,Sardinia,Summerton,Turbeville
45029|29082 294333546527475818893 29929|Canadys,Cottageville,Green Pond,Islandton,Jacksonboro,Lodge,Round O,Ruffin,Smoaks,Walterboro,Williams
45031|2906979 2953240505193|Darlington*2,Hartsville*2,Lamar,Lydia,Society Hill
45033|2953643476365677392|Dillon,Fork,Hamer,Lake View,Latta,Little Rock,Minturn,Sellers
45035|2942037474856717277838485|Summerville*4,Dorchester,Grover,Harleyville,Ladson,Reevesville,Ridgeville,Saint George
45037|29824324760|Edgefield,Johnston,Trenton
45039|2901565 291303280|Blair,Jenkinsville,Ridgeway,Rion,Winnsboro
45041|2911461 295010203040506304155608391|Florence*6,Coward,Effingham,Johnsonville,Lake City,Olanta,Pamplico,Scranton,Timmonsville
45043|2944042 2951085|Georgetown*2,Andrews,Pawleys Island
45045|296010203040506070809101112131415161735364450516162697380818387889098|Greenville*18,Greer*3,Simpsonville*2,Cleveland,Conestee,Fountain Inn,Marietta,Mauldin,Pelzer,Piedmont,Slater,Taylors,Tigerville,Travelers Rest
45047|29646474849536695 2981948|Greenwood*4,Hodges*2,Bradley,Ninety Six,Troy
45049|29911131618212223243233394445|Brunson,Crocketville,Early Branch,Estill,Furman,Garnett,Gifford,Hampton,Luray,Miley,Scotia,Varnville,Yemassee
45051|295112627284445666869727576777879818287889798|Myrtle Beach*7,Conway*3,North Myrtle Beach*3,Aynor,Galivants Ferry,Green Sea,Little River,Longs,Loris,Murrells Inlet,Nichols
45053|2991227343643|Coosawhatchie,Hardeeville,Pineland,Ridgeland,Tillman
45055|29009202132457478 29175|Camden*2,Bethune,Cassatt,Elgin,Liberty Hill,Lugoff,Westville
45057|2905867 2970720212244|Lancaster*3,Heath Springs,Kershaw,Van Wyck
45059|29325325155607084 2964592|Clinton,Cross Hill,Gray Court,Joanna,Kinards,Laurens,Mountville,Ware Shoals,Waterloo
45061|290104680|Bishopville,Elliott,Lynchburg
45063|290063336535470717273 291236069707172 29212|West Columbia*4,Lexington*3,Batesburg,Cayce,Chapin,Gaston,Gilbert,Leesville,Pelion,Swansea
45065|29821353840444599|Mc Cormick*2,Clarks Hill,Modoc,Mount Carmel,Parksville,Plum Branch
45067|2951946717489|Centenary,Gresham,Marion,Mullins,Rains
45069|295121625709496|Bennettsville,Blenheim,Clio,Mc Coll,Tatum,Wallace
45071|2903775 291082226274578|Chappells,Little Mountain,Newberry,Peak,Pomaria,Prosperity,Silverstreet,Whitmire
45073|29643586465727576787986919396|Seneca*3,Fair Play,Long Creek,Mountain Rest,Newry,Richland,Salem,Tamassee,Walhalla,West Union,Westminster
45075|290183839474859 2910712131516171833424663 29432|Orangeburg*4,Bowman,Branchville,Cope,Cordova,Elloree,Eutawville,Holly Hill,Neeses,North,Norway,Rowesville,Santee,Springfield,Vance
45077|29630313233344041425767718285|Clemson*4,Easley*3,Central,Liberty,Norris,Pickens,Six Mile,Sunset
45079|290021644526163 2914777 292010203040506070809101114151617181920212223242526272829304050609092|Columbia*34,Ballentine,Blythewood,Eastover,Gadsden,Hopkins,Irmo,State Park,White Rock
45081|2913866|Saluda,Ward
45083|2930102030405060716181920222324293031333435363846484956656869727374757677788586889091 29652|Spartanburg*8,Duncan*3,Boiling Springs*2,Arcadia,Campobello,Chesnee,Clifton,Converse,Cowpens,Cross Anchor,Drayton,Enoree,Fairforest,Fingerville,Glendale,Gramling,Inman,Landrum,Lyman,Mayo,Moore,Pacolet,Pacolet Mills,Pauline,Reidville,Roebuck,Startex,Una,Wellford,White Stone,Woodruff
45085|290405162 291042528505152535468|Sumter*4,Dalzell,Gable,Horatio,Mayesville,Pinewood,Rembert,Shaw AFB,Wedgefield
45087|29031 2932153647995|Jonesville*2,Buffalo,Carlisle,Lockhart,Union
45089|29056 295185456648090|Cades,Greeleyville,Hemingway,Kingstree,Lane,Nesmith,Salters
45091|29703040810151617263031323334424345|Rock Hill*5,Fort Mill*4,Bowling Green,Catawba,Clover,Hickory Grove,Mc Connells,Sharon,Smyrna,York
46003|573687583|Plankinton,Stickney,White Lake
46005|573222448507981848699|Huron*2,Carpenter,Cavour,Hitchcock,Virgil,Wessington,Wolsey,Yale
46007|5755174 57714|Allen,Martin,Tuthill
46009|57059626366 57315|Avon,Scotland,Springfield,Tabor,Tyndall
46011|570020607266171 5722076|Brookings*2,Aurora,Bruce,Elkton,Sinai,Volga,White
46013|574010226273233394145464960747981|Aberdeen*2,Barnard,Bath,Claremont,Columbia,Ferney,Frederick,Groton,Hecla,Houghton,Mansfield,Stratford,Warner,Westport
46015|57325265570|Chamberlain*2,Kimball,Pukwana
46017|5733941|Fort Thompson,Gann Valley
46019|57717606288|Belle Fourche,Newell,Nisland,Vale
46021|576324648|Herreid,Mound City,Pollock
46023|57329425661676980|Dante,Geddes,Lake Andes,Marty,Pickstown,Platte,Wagner
46025|572172536587178|Bradley,Clark,Garden City,Raymond,Vienna,Willow Lake
46027|570106973|Burbank,Vermillion,Wakonda
46029|572013543456372|Florence,Henry,Kranzburg,South Shore,Wallace,Watertown
46031|57621343941424557585960|Bullhead,Keldron,Little Eagle,Mc Intosh,Mc Laughlin,Morristown,Trail City,Wakpala,Walker,Watauga
46033|5772230384473|Buffalo Gap,Custer,Fairburn,Hermosa,Pringle
46035|573013463|Ethan,Mitchell,Mount Vernon
46037|5721939617374 5742268|Andover,Bristol,Grenville,Pierpont,Roslyn,Waubay,Webster
46039|572131826373868|Astoria,Brandt,Clear Lake,Gary,Goodwin,Toronto
46041|57625303336525661|Eagle Butte,Glencross,Isabel,Lantry,Ridgeview,Timber Lake,Whitehorse
46043|5731328304464|Armour,Corsica,Delmont,Harrison,New Holland
46045|57428485171|Bowdle,Hosmer,Ipswich,Roscoe
46047|5773547636682|Edgemont,Hot Springs,Oelrichs,Oral,Smithwick
46049|5743538667073|Cresbard,Faulkton,Onaka,Rockham,Seneca
46051|57216465152535659646569|Milbank*2,Big Stone City,Labolt,Marvin,Ortley,Revillo,Stockholm,Strandburg,Twin Brooks
46053|5731735 5752329333871|Bonesteel,Burke,Dallas,Fairfax,Gregory,Herrick,Saint Charles
46055|575525367|Midland,Milesville,Philip
46057|572212334414248|Bryant,Castlewood,Estelline,Hayti,Hazel,Lake Norden
46059|573627173 57467|Miller,Orient,Ree Heights,Saint Lawrence
46061|573113240|Alexandria,Emery,Fulton
46063|5765051 57720245576|Buffalo,Camp Crook,Ludlow,Ralph,Redig,Reva
46065|575012236|Blunt,Harrold,Pierre
46067|570294552 57331546676|Dimock,Freeman,Kaylor,Menno,Olivet,Parkston,Tripp
46069|5734546 57540|Highmore,Holabird,Stephan
46071|57521434777 57750|Belvidere,Interior,Kadoka,Long Valley,Wanblee
46073|573125882|Alpena,Lane,Wessington Springs
46075|575315962|Draper,Murdo,Okaton
46077|57051 5721214313349 57353|Arlington,Badger,De Smet,Erwin,Iroquois,Lake Preston,Oldham
46079|57016425054577576|Chester,Madison,Nunda,Ramona,Rutland,Wentworth,Winfred
46081|57732545979839399|Spearfish*2,Deadwood,Lead,Nemo,Saint Onge,Whitewood
46083|57013273234396477 57108|Canton,Fairview,Harrisburg,Hudson,Lennox,Tea,Worthing
46085|57365 5754448686976|Kennebec,Lower Brule,Oacoma,Presho,Reliance,Vivian
46087|570124858 5731974|Bridgewater,Canistota,Montrose,Salem,Spencer
46089|574375657|Eureka,Leola,Long Lake
46091|572324770 574213054|Amherst,Britton,Eden,Lake City,Langford,Veblen
46093|57626 577061837415869858792|Black Hawk,Ellsworth AFB,Enning,Faith,Fort Meade,Mud Butte,Piedmont,Sturgis,Union Center,White Owl
46095|575607985|Norris,White River,Wood
46097|57321233749|Canova,Carthage,Fedora,Howard
46099|570030518202230333541555668 5710103040506070910171886888992939495969798|Sioux Falls*21,Baltic,Brandon,Colton,Crooks,Dell Rapids,Garretson,Hartford,Humboldt,Lyons,Renner,Rowena,Valley Springs
46101|57017242865|Colman,Egan,Flandreau,Trent
46102|57716525664707294|Batesland,Kyle,Manderson,Oglala,Pine Ridge,Porcupine,Wounded Knee
46103|5770102030919254551616775809091|Rapid City*4,Box Elder,Caputa,Hill City,Keystone,New Underwood,Owanka,Quinn,Scenic,Wall,Wasta
46105|5762038404449|Bison,Lemmon,Lodgepole,Meadow,Prairie City
46107|57442505575|Gettysburg,Hoven,Lebanon,Tolstoy
46109|5722427555760626679|Claire City,Corona,New Effington,Peever,Rosholt,Sisseton,Summit,Wilmot
46111|573145985|Artesian,Letcher,Woonsocket
46115|57424293436406165697677|Ashton,Brentford,Conde,Doland,Frankfort,Mellette,Northville,Redfield,Tulare,Turton
46117|5753237|Fort Pierre,Hayes
46119|5752064|Agar,Onida
46121|5755563667072|Mission,Okreek,Parmelee,Rosebud,Saint Francis
46123|5752834418084|Colome,Hamill,Ideal,Winner,Witten
46125|5701415213643475370|Centerville,Chancellor,Davis,Hurley,Marion,Monroe,Parker,Viborg
46127|5700104253849|Alcester,Beresford,Elk Point,Jefferson,North Sioux City
46129|574205272 5760131|Akaska,Glenham,Java,Mobridge,Selby
46135|5703137404667727879|Yankton*2,Gayville,Irene,Lesterville,Mission Hill,Utica,Volin
46137|5762223 57748|Cherry Creek,Dupree,Howes
47001|377051016175469 378283031|Clinton*2,Oak Ridge*2,Andersonville,Briceville,Heiskell,Norris,Rocky Top
47003|37020 3716061628083|Shelbyville*3,Bell Buckle,Unionville,Wartrace
47005|38221 383203341|Big Sandy,Camden,Eva,Holladay
47007|37367|Pikeville
47009|377013777 3780102030453788286|Maryville*4,Alcoa,Friendsville,Louisville,Rockford,Tallassee,Townsend,Walland
47011|3731011122023365364|Cleveland*5,Charleston,Georgetown,Mc Donald
47013|3771429576266 37819|Caryville,Duff,Jacksboro,Jellico,La Follette,Newcomb
47015|3701626 37190|Auburntown,Bradyville,Woodbury
47017|38201203558 383171821244244488790|Atwood,Bruceton,Buena Vista,Cedar Grove,Clarksburg,Hollow Rock,Huntingdon,Lavinia,Mc Kenzie,Mc Lemoresville,Trezevant,Westport,Yuma
47019|376434458828794|Elizabethton*2,Hampton,Milligan College,Roan Mountain,Watauga
47021|370153582 3714346|Ashland City,Chapmansboro,Kingston Springs,Pegram,Pleasant View
47023|38332404752|Enville,Henderson,Jacks Creek,Luray
47025|377071524305273 378242551677079|New Tazewell*2,Arthur,Clairfield,Cumberland Gap,Eagan,Harrogate,Lone Mountain,Pruden,Shawanee,Speedwell,Tazewell
47027|3855175|Celina,Moss
47029|37713222753 378212243|Newport*2,Bybee,Cosby,Del Rio,Hartford,Parrottsville
47031|37018 37342495560828889|Manchester*2,Arnold AFB,Beechgrove,Hillsboro,Normandy,Summitville,Tullahoma
47033|3800106213450 3833637|Alamo,Bells,Crockett Mills,Friendship,Fruitvale,Gadsden,Maury City
47035|37723 385555758717278|Crossville*5,Crab Orchard,Pleasant Hill
47037|370111370727680 37115163889 3720102030405060708091011121314151617181920212224272829303234353637384041424344454647484950|Nashville*44,Antioch*2,Goodlettsville*2,Madison*2,Hermitage,Joelton,Old Hickory,Whites Creek
47039|38311296380|Bath Springs,Decaturville,Parsons,Sugar Tree
47041|370125995 37166|Alexandria,Dowelltown,Liberty,Smithville
47043|3702936515556 371658187|Dickson*2,Burns,Charlotte,Cumberland Furnace,Slayden,Vanleer,White Bluff
47045|38007242530475970 38259|Dyersburg*2,Bogota,Finley,Lenox,Newbern,Tigrett,Trimble
47047|3801028364546485760666876|Braden,Eads,Gallaway,La Grange,Laconia,Macon,Moscow,Oakland,Rossville,Somerville,Williston
47049|3850453566589|Allardt,Clarkrange,Grimsley,Jamestown,Wilder
47051|373061824304575768398|Sewanee*2,Belvidere,Cowan,Decherd,Estill Springs,Huntland,Sherwood,Winchester
47053|38233 3831630313843465558698289|Bradford,Dyer,Eaton,Gibson,Humboldt,Idlewild,Kenton,Medina,Milan,Rutherford,Trenton,Yorkville
47055|38449556072737778|Ardmore,Elkton,Goodspring,Lynnville,Minor Hill,Prospect,Pulaski
47057|3770809 37848618188|Bean Station,Blaine,Powder Springs,Rutledge,Thorn Hill,Washburn
47059|3761641 377434445 378091018|Greeneville*3,Afton,Chuckey,Midway,Mohawk,Mosheim
47061|3730105133956656687|Altamont,Beersheba Springs,Coalmont,Gruetli Laager,Monteagle,Palmer,Pelham,Tracy City
47063|37778 37813141516607791|Morristown*4,Lowland,Russellville,Talbott,Whitesburg
47065|37302040815414350516373777984 3740102030405060708091011121415161921222450|Chattanooga*20,Soddy Daisy*2,Apison,Bakewell,Birchwood,Collegedale,Harrison,Hixson,Lookout Mountain,Lupton City,Ooltewah,Sale Creek,Signal Mountain
47067|37765 37869|Kyles Ford,Sneedville
47069|3800839424452616775 3837781|Bolivar,Grand Junction,Hickory Valley,Hornsby,Middleton,Pocahontas,Saulsbury,Silerton,Toone,Whiteville
47071|38326276165707276 38475|Counce,Crump,Morris Chapel,Olivehill,Pickwick Dam,Saltillo,Savannah,Shiloh
47073|3764245 3771131 378115773|Bulls Gap,Church Hill,Eidson,Mooresburg,Mount Carmel,Rogersville,Surgoinsville
47075|3801269|Brownsville,Stanton
47077|38328455168717488|Darden,Huron,Lexington,Reagan,Sardis,Scotts Hill,Wildersville
47079|3822223243136425156|Buchanan,Como,Cottage Grove,Henry,Mansfield,Paris,Puryear,Springville
47081|370253398 3713740 38454|Bon Aqua,Centerville,Duck River,Lyles,Nunnelly,Only
47083|37061 3717578|Erin,Stewart,Tennessee Ridge
47085|37078 371013485|Hurricane Mills,Mc Ewen,New Johnsonville,Waverly
47087|38545626488|Bloomington Springs,Gainesboro,Granville,Whitleyville
47089|3772560 378207190|Dandridge,Jefferson City,New Market,Strawberry Plains,White Pine
47091|3764080838891|Butler,Laurel Bloomery,Mountain City,Shady Valley,Trade
47093|37721 3780649 3790102091214151617181920212223242728293031323334383940509095969798|Knoxville*31,Corryton,Farragut,Mascot,Powell
47095|380777980|Ridgely,Tiptonville,Wynnburg
47097|38037404163|Gates,Halls,Henning,Ripley
47099|3845657646869818386|Ethridge,Five Points,Lawrenceburg,Leoma,Loretto,Saint Joseph,Summertown,Westpoint
47101|38462|Hohenwald
47103|37144 3732834354859 384535988|Dellrose,Elora,Fayetteville,Flintville,Frankewing,Kelso,Mulberry,Petersburg,Taft
47105|37742717274 37846|Lenoir City*2,Greenback,Loudon,Philadelphia
47107|373030929317071 37826|Athens*2,Calhoun,Englewood,Etowah,Niota,Riceville
47109|38310153439575967757993|Adamsville,Bethel Springs,Chewalla,Finger,Guys,Michie,Milledgeville,Ramer,Selmer,Stantonville
47111|3705783 37150|Dixon Springs,Lafayette,Red Boiling Springs
47113|38301020305081314566266789192|Jackson*6,Beech Bluff,Denmark,Medon,Mercer,Oakfield,Pinson,Spring Creek
47115|373404774809697|Guild,Jasper,Sequatchie,South Pittsburg,Whiteside,Whitwell
47117|37019344791|Belfast,Chapel Hill,Cornersville,Lewisburg
47119|38401025161748287|Columbia*2,Culleoka,Hampshire,Mount Pleasant,Santa Fe,Williamsport
47121|37322 37880|Decatur,Ten Mile
47123|373145485 3787485|Coker Creek,Madisonville,Sweetwater,Tellico Plains,Vonore
47125|37010404142434452 371427191|Clarksville*5,Adams,Cunningham,Palmyra,Southside,Woodlawn
47127|37352|Lynchburg
47129|37719263370 37829457287|Coalfield,Deer Lodge,Lancing,Oakdale,Petros,Rugby,Sunbright,Wartburg
47131|38227324053545760617181|Union City*2,Elbridge,Hornbeak,Obion,Rives,Samburg,South Fulton,Troy,Woodland Mills
47133|3854142435468707380|Allons,Allred,Alpine,Crawford,Hilham,Livingston,Monroe,Rickman
47135|3709697|Linden,Lobelville
47137|3854977|Byrdstown,Pall Mall
47139|37307161725263361626991|Benton,Conasauga,Copperhill,Delano,Ducktown,Farner,Ocoee,Old Fort,Reliance,Turtletown
47141|385010203050644487482|Cookeville*5,Baxter,Buffalo Valley,Monterey,Silver Point
47143|3732132373881|Dayton,Evensville,Grandview,Graysville,Spring City
47145|3774863 3784054|Harriman,Kingston,Oliver Springs,Rockwood
47147|370324973 37141527288|Cedar Hill,Cross Plains,Greenbrier,Orlinda,Ridgetop,Springfield,White House
47149|370376063858689 3711827282930313233495367|Murfreesboro*7,La Vergne*2,Christiana,Eagleville,Fosterville,Lascassas,Milton,Readyville,Rockvale,Smyrna
47151|377325556 37841475292|Elgin,Helenwood,Huntsville,Oneida,Pioneer,Robbins,Winfield
47153|37327|Dunlap
47155|3773864 378626364656876|Sevierville*3,Pigeon Forge*2,Gatlinburg,Kodak,Seymour
47157|3750144 380021416171827295354558388 381010304050607080910111213141516171819202224252627283031323334353637383941424547485051525759616365666768737475778182838486878890939497|Memphis*65,Millington*4,Cordova*3,Germantown*3,Collierville*2,Arlington,Brunswick,Ellendale
47159|37030 3714551 385475260636769|Brush Creek,Carthage,Chestnut Mound,Elmwood,Gordonsville,Hickman,Lancaster,Pleasant Shade,Riddleton
47161|3702328505879|Big Rock,Bumpus Mills,Cumberland City,Dover,Indian Mound
47163|37617182021256062636465698699|Kingsport*6,Bristol*3,Piney Flats*2,Blountville,Bluff City
47165|370223148667577 371194886|Hendersonville*2,Bethpage,Castalian Springs,Cottontown,Gallatin,Mitchellville,Portland,Westmoreland
47167|3800411151923495871|Atoka,Brighton,Burlison,Covington,Drummonds,Mason,Munford,Tipton
47169|37074|Hartsville
47171|376505792|Erwin,Flag Pond,Unicoi
47173|37779 3780766|Luttrell,Maynardville,Sharps Chapel
47175|38585|Spencer
47177|3711011 373577894 3855081|Mcminnville*2,Campaign,Morrison,Rock Island,Smartt,Viola
47179|3760102040514155659818490|Johnson City*6,Fall Branch,Jonesborough,Limestone,Mountain Home,Telford
47181|384255052637185|Clifton,Collinwood,Cypress Inn,Iron City,Lutts,Waynesboro
47183|3822526293037384155|Martin*2,Dresden,Dukedom,Gleason,Greenfield,Palmersville,Sharon
47185|38559798387|Doyle,Quebeck,Sparta,Walling
47187|37014242746626465676869 371357479 38476|Franklin*5,Brentwood*2,Arrington,College Grove,Fairview,Nolensville,Primm Springs,Spring Hill,Thompsons Station
47189|37071878890 37121223684|Lebanon*3,Mount Juliet*2,Gladeville,Norene,Watertown
48001|7576379 7580102033239536180828486|Palestine*4,Tennessee Colony*4,Cayuga,Elkhart,Frankston,Montalba,Neches
48003|79714|Andrews
48005|759010203041541496980|Lufkin*5,Diboll,Huntington,Pollok,Zavalla
48007|783588182|Rockport*2,Fulton
48009|7635166707989|Archer City,Holliday,Megargel,Scotland,Windthorst
48011|7901994|Claude,Wayside
48013|78008111226505262646569|Campbellton,Charlotte,Christine,Jourdanton,Leming,Lytle,Peggy,Pleasanton,Poteet,Somerset
48015|7741852737485 78931334450|Bellville,Bleiblerville,Cat Spring,Industry,Kenney,New Ulm,San Felipe,Sealy,Wallis
48017|79320244447|Bula,Enochs,Maple,Muleshoe
48019|780035563 7888385|Bandera,Medina,Pipe Creek,Tarpley,Vanderpool
48021|786021221505962 7895357|Bastrop,Cedar Creek,Elgin,Mc Dade,Paige,Red Rock,Rosanky,Smithville
48023|76380|Seymour
48025|78102042542454662 7838991|Beeville*2,Mineral,Normanna,Pawnee,Pettus,Skidmore,Tuleta,Tynan
48027|76501020304050813193334404142434546474849545964697179|Killeen*8,Temple*6,Belton,Burlington,Harker Heights,Heidenheimer,Holland,Little River Academy,Nolanville,Pendleton,Rogers,Salado,Troy
48029|7800215235473 7810912485052 78201020304050607080910111213141516171819202122232425262728293031323334353637383940414243444546474849505152535455565758596061626364656869707578798083848586878889919293949596979899|San Antonio*87,Atascosa,Converse,Elmendorf,Helotes,Jbsa Ft Sam Houston,Jbsa Lackland,Jbsa Randolph,Macdona,Saint Hedwig,Universal City,Von Ormy
48031|78606353663|Blanco,Hye,Johnson City,Round Mountain
48033|79738|Gail
48035|766343744495265718990|Clifton,Cranfills Gap,Iredell,Kopperl,Laguna Park,Meridian,Morgan,Valley Mills,Walnut Springs
48037|75501030405075961676970737499|Texarkana*6,De Kalb,Hooks,Maud,Nash,New Boston,Redwater,Simms
48039|774223031638086 775111215163134414266777881838488|Pearland*3,Alvin*2,Angleton*2,Freeport*2,Brazoria,Clute,Damon,Danbury,Danciger,Lake Jackson,Liverpool,Manvel,Old Ocean,Rosharon,Sweeny,West Columbia
48041|77801020305060708404142434445626681|Bryan*7,College Station*6,Kurten,Millican,Wellborn
48043|798303132344252|Alpine*3,Big Bend National Park,Marathon,Terlingua
48045|7925557|Quitaque,Silverton
48047|7835355|Encino,Falfurrias
48049|76432 7680102030423275790|Brownwood*2,Early*2,Bangs,Blanket,Brookesmith,May,Zephyr
48051|778363852637879|Caldwell,Chriesman,Deanville,Lyons,Snook,Somerville
48053|78605081154|Bertram,Briggs,Burnet,Marble Falls
48055|78616224448555661|Dale,Fentress,Lockhart,Luling,Martindale,Maxwell,Prairie Lea
48057|77978798283|Point Comfort,Port Lavaca,Port O Connor,Seadrift
48059|7644369 7950410|Baird,Clyde,Cross Plains,Putnam
48061|785202122232635505152535966676875788386929397|Brownsville*5,Harlingen*4,Combes,La Feria,Los Fresnos,Los Indios,Lozano,Olmito,Port Isabel,Rio Hondo,San Benito,Santa Maria,Santa Rosa,South Padre Island
48063|75451 75686|Leesburg,Pittsburg
48065|79039688097|Groom,Panhandle,Skellytown,White Deer
48067|75551555660626364656672 75656|Atlanta,Bivins,Bloomburg,Douglassville,Hughes Springs,Kildare,Linden,Lodi,Marietta,Mc Leod,Queen City
48069|79027436385|Dimmitt,Hart,Nazareth,Summerfield
48071|7751423608097 7766165|Anahuac,Hankamer,Mont Belvieu,Stowell,Wallisville,Winnie
48073|757596466728085 7592576|Alto,Cuney,Gallatin,Jacksonville,Maydelle,New Summerfield,Rusk,Wells
48075|7920159|Childress,Tell
48077|76228 76352576577|Bellevue,Bluegrove,Byers,Henrietta,Petrolia
48079|793144679|Bledsoe,Morton,Whiteface
48081|76933454953|Bronte,Robert Lee,Silver,Tennyson
48083|7682834457378828488 7951938|Burkett,Coleman,Goldsboro,Gouldbusk,Novice,Rockwood,Santa Anna,Talpa,Valera,Voss
48085|7500209132324252634356469707172747578828693949798 75121646673 75252 754070924425485|Plano*9,Mckinney*4,Allen*2,Anna,Blue Ridge,Celina,Copeville,Farmersville,Josephine,Lavon,Melissa,Nevada,Princeton,Prosper,Westminster,Weston,Wylie
48087|7907795 7923051|Dodson,Quail,Samnorwood,Wellington
48089|774123442607075 7893435435162|Alleyton,Altair,Columbus,Eagle Lake,Garwood,Glidden,Nada,Oakland,Rock Island,Sheridan,Weimar
48091|78070 781303132333563 78266 78623|New Braunfels*4,Bulverde,Canyon Lake,Fischer,Spring Branch
48093|764424452556874|Comanche,De Leon,Energy,Gustine,Proctor,Sidney
48095|76837556266|Eden,Lowake,Millersview,Paint Rock
48097|7623840415052536372|Gainesville*2,Era,Lindsay,Muenster,Myra,Rosston,Valley View
48099|76522252628384458616696979899|Gatesville*5,Copperas Cove,Evant,Flat,Fort Hood,Jonesboro,Mound,Oglesby,Purmela
48101|7922348|Cee Vee,Paducah
48103|7973140|Crane,Girvin
48105|76943 79942|Ozona
48107|793224357|Crosbyton,Lorenzo,Ralls
48109|79855|Van Horn
48111|790225187|Dalhart,Kerrick,Texline
48113|75001061114151617193037383940414243444546474849505152536061626380818385888999 75104061516233437384146495059728081828587 752010203040506070809101112141516171819202122232425262728293031323334353637384041424344454647484950515354586062636465666770757783848586 75301031012131520232634363940424344535455565758596063646768707172737476787980818286878889909192939495969798|Dallas*121,Irving*13,Garland*9,Grand Prairie*5,Mesquite*5,Richardson*5,Carrollton*4,Duncanville*3,Rowlett*3,Cedar Hill*2,Coppell*2,Desoto*2,Lancaster*2,Addison,Balch Springs,Hutchins,Sachse,Seagoville,Sunnyvale,Wilmer
48115|7933177 79713|Ackerly,Lamesa,Welch
48117|7902545|Dawn,Hereford
48119|754153241485069|Ben Franklin,Cooper,Enloe,Klondike,Lake Creek,Pecan Gap
48121|7500710222728293336565765676877 75287 76201020304050607080910262747495859626699|Denton*10,Frisco*4,Lewisville*4,Flower Mound*3,Roanoke*2,Argyle,Aubrey,Justin,Krum,Lake Dallas,Little Elm,Pilot Point,Ponder,Sanger,The Colony
48123|77954678994 7814164|Cuero,Hochheim,Nordheim,Thomaston,Westhoff,Yorktown
48125|792202943 79370|Afton,Dickens,Mcadoo,Spur
48127|78827303436|Asherton,Big Wells,Carrizo Springs,Catarina
48129|792263740|Clarendon,Hedley,Lelia Lake
48131|7834149577684|Benavides,Concepcion,Freer,Realitos,San Diego
48133|7643537454854667071|Carbon,Cisco,Desdemona,Eastland,Gorman,Olden,Ranger,Rising Star
48135|79741585960616263646566686976|Odessa*9,Gardendale,Goldsmith,Notrees,Penwell
48137|7882880|Barksdale,Rocksprings
48139|751011920255254656768 760416465 766235170|Waxahachie*3,Ennis*2,Avalon,Bardwell,Ferris,Forreston,Italy,Maypearl,Midlothian,Milford,Palmer,Red Oak
48141|798213536384953 7990102030405060708101112131415161718202223242526272829303132343536373840414344454647484950515253545558606168767880909596979899 8851011121314151617181920212324252627282930313233343536383940414243444546474849505354555657585960616263656667686970717273747576777879808182838485868788899095|El Paso*138,Fort Bliss*2,Anthony,Canutillo,Clint,Fabens,San Elizario,Tornillo
48143|764010233466165|Stephenville*2,Bluff Dale,Dublin,Lingleville,Morgan Mill
48145|76570 7663256618085|Chilton,Lott,Marlin,Reagan,Rosebud,Satin
48147|754131838394346474952757679889092|Bailey,Bonham,Dodd City,Ector,Gober,Honey Grove,Ivanhoe,Ladonia,Leonard,Randolph,Ravenna,Savoy,Telephone,Trenton,Windom
48149|789323840414549525456606163|Carmine,Ellinger,Fayetteville,Flatonia,La Grange,Muldoon,Plum,Round Top,Schulenburg,Warda,Warrenton,West Point
48151|79534434660|Mc Caulley,Roby,Rotan,Sylvester
48153|7922131354158|Aiken,Dougherty,Floydada,Lockney,South Plains
48155|79227|Crowell
48157|77053 77406071741445159616469717677787981878994969798 77545|Sugar Land*5,Richmond*3,Missouri City*2,Stafford*2,Beasley,Fresno,Fulshear,Guy,Kendleton,Needville,Orchard,Rosenberg,Simonton,Thompsons
48159|7545780|Mount Vernon,Scroggins
48161|7583840485960 76693|Donie,Fairfield,Kirvin,Streetman,Teague,Wortham
48163|78005175761|Bigfoot,Dilley,Moore,Pearsall
48165|793425960|Loop,Seagraves,Seminole
48167|7751017183946495051525354556365687374909192 776172350|Galveston*6,Texas City*3,Friendswood*2,League City*2,Santa Fe*2,Bacliff,Dickinson,Gilchrist,High Island,Hitchcock,Kemah,La Marque,Port Bolivar
48169|7933056|Justiceburg,Post
48171|7861824317175|Doss,Fredericksburg,Harper,Stonewall,Willow City
48173|79739|Garden City
48175|779606393 78107|Berclair,Fannin,Goliad,Weesatche
48177|781224059 786041429325877 78959|Belmont,Cost,Gonzales,Harwood,Leesville,Nixon,Ottine,Smiley,Waelder,Wrightsboro
48179|7900254576566|Pampa*2,Alanreed,Lefors,Mclean
48181|7502021585976909192 7541459899195 762334564687173|Sherman*3,Denison*2,Bells,Collinsville,Gordonville,Gunter,Howe,Pottsboro,Sadler,Southmayd,Tioga,Tom Bean,Van Alstyne,Whitesboro,Whitewright
48183|756010203040506070815414760626393|Longview*9,Kilgore*2,Easton,Gladewater,Judson,White Oak
48185|77363 7783031616869737576|Navasota*2,Anderson,Bedias,Iola,Plantersville,Richards,Roans Prairie,Shiro
48187|78108152324545556 7863870|Seguin*2,Cibolo,Geronimo,Kingsbury,Marion,Mc Queeney,Schertz,Staples
48189|7902132417273 79250 79311|Plainview*2,Abernathy,Cotton Center,Edmonson,Hale Center,Petersburg
48191|79233394561|Estelline,Lakeview,Memphis,Turkey
48193|7643657 7653165|Carlton,Hamilton,Hico,Pottsville
48195|790406281|Gruver,Morse,Spearman
48197|7922552|Chillicothe,Quanah
48199|7737476 7751985 7762556575963|Batson,Kountze,Lumberton,Saratoga,Silsbee,Sour Lake,Thicket,Village Mills,Votaw
48201|7700102030405060708091011121314151617181920212223242526272829303132333435363738394041424344454647484950515254555657585960616263646566676869707172737475767778798081828384858687888990919293949596979899 77201020304050607080910121315161718192021222324252627282930313334353637384041424344454647484950515253545556575859606162636566676869707172737475767778798082848586878889909192939496979899 7731525363738394546477375777983878889919396 7740102101113293347495093 775010203040506070820212230323647627172868798|Houston*190,Spring*12,Pasadena*8,Katy*6,Baytown*4,Humble*4,Cypress*3,Kingwood*3,Bellaire*2,La Porte*2,Tomball*2,Alief,Barker,Channelview,Crosby,Deer Park,Galena Park,Highlands,Hockley,Huffman,Hufsmith,North Houston,Seabrook,South Houston,Webster
48203|7564250515961707172889294|Marshall*3,Elysian Fields,Hallsville,Harleton,Jonesville,Karnack,Scottsville,Waskom,Woodlawn
48205|7901844|Channing,Hartley
48207|76388 7952139444748|Rule*2,Haskell,O Brien,Rochester,Weinert
48209|78610192040666776 78737|San Marcos*2,Buda,Driftwood,Dripping Springs,Kyle,Wimberley
48211|79014|Canadian
48213|7512443485663 75751525658707882|Athens*2,Brownsboro,Chandler,Eustace,Kemp,Larue,Malakoff,Murchison,Poynor,Trinidad
48215|78501020304051637383940414243495758606263657072737476777989959699|Mcallen*5,Edinburg*4,Mission*3,Weslaco*2,Alamo,Donna,Edcouch,Elsa,Hargill,Hidalgo,La Blanca,La Joya,La Villa,Linn,Los Ebanos,Mercedes,Penitas,Pharr,Progreso,San Juan,Sullivan City
48217|76055 7662122272831364548506066737692|Abbott,Aquilla,Blum,Brandon,Bynum,Covington,Hillsboro,Hubbard,Irene,Itasca,Malone,Mertens,Mount Calm,Penelope,Whitney
48219|7931336385358677280|Levelland*2,Anton,Pep,Ropesville,Smyer,Sundown,Whitharral
48221|7604849 764626776|Granbury*2,Lipan,Paluxy,Tolar
48223|754203133377178818283|Sulphur Springs*2,Brashear,Como,Cumby,Dike,Pickton,Saltillo,Sulphur Bluff
48225|758354447495158|Crockett,Grapeland,Kennard,Latexo,Lovelady,Ratcliff
48227|79511 79720213348|Big Spring*2,Coahoma,Forsan,Knott
48229|79837394751|Dell City,Fort Hancock,Salt Flat,Sierra Blanca
48231|75135 754010203042223282953587496|Greenville*4,Commerce*2,Caddo Mills,Campbell,Celeste,Lone Oak,Merit,Quinlan,Wolfe City
48233|7900708367883|Borger*2,Fritch,Sanford,Stinnett
48235|7693041|Barnhart,Mertzon
48237|76427585986|Bryson,Jacksboro,Jermyn,Perrin
48239|77957616269707191|Edna,Francitas,Ganado,La Salle,La Ward,Lolita,Vanderbilt
48241|759315156 7761215|Brookeland,Buna,Evadale,Jasper,Kirbyville
48243|79734 79854|Fort Davis,Valentine
48245|7761319222729404142435155 7770102030405060708091013202526|Beaumont*14,Port Arthur*4,China,Groves,Hamshire,Nederland,Nome,Port Neches,Sabine Pass
48247|7836061|Guerra,Hebbronville
48249|783323342727583|Alice*2,Ben Bolt,Orange Grove,Premont,Sandia
48251|760092831334450585961849397|Burleson*2,Cleburne*2,Alvarado,Godley,Grandview,Joshua,Keene,Lillian,Rio Vista,Venus
48253|795010320253353|Anson,Avoca,Hamlin,Hawley,Lueders,Stamford
48255|78111161718194451|Ecleto,Gillett,Hobson,Karnes City,Kenedy,Panna Maria,Runge
48257|751141826424757586061|Mabank*2,Terrell*2,Crandall,Elmo,Forney,Kaufman,Rosser,Scurry
48259|7800406132774|Boerne*2,Bergheim,Comfort,Kendalia,Waring
48261|7833885|Armstrong,Sarita
48263|7951828|Girard,Jayton
48265|780102425282958|Kerrville*2,Center Point,Hunt,Ingram,Mountain Home
48267|768495483|Junction,London,Telegraph
48269|79236|Guthrie
48271|78832|Brackettville
48273|783636479|Kingsville*2,Riviera
48275|7636371 7950529|Benjamin,Goree,Knox City,Munday
48277|7541116212534356061626870737786|Paris*3,Arthur City,Blossom,Brookston,Chicota,Cunningham,Deport,Pattonville,Petty,Powderly,Roxton,Sumner
48279|790316482 7931226396971|Amherst,Earth,Fieldton,Littlefield,Olton,Spade,Springlake,Sudan
48281|7653950 76853|Kempner,Lampasas,Lometa
48283|78001141921|Artesia Wells,Cotulla,Encinal,Fowlerton
48285|779647584868795|Hallettsville,Moulton,Shiner,Sublime,Sweet Home,Yoakum
48287|77853 78942464748|Dime Box,Giddings,Ledbetter,Lexington,Lincoln
48289|7583133465055 77850556571|Buffalo,Centerville,Concord,Flynn,Jewett,Leona,Marquez,Normangee,Oakwood
48291|773276869 77533353861647582|Cleveland*2,Daisetta,Dayton,Devers,Hardin,Hull,Liberty,Raywood,Romayor,Rye
48293|76635425367788687|Coolidge,Groesbeck,Kosse,Mexia,Prairie Hill,Tehuacana,Thornton
48295|7900524344656|Booker,Darrouzett,Follett,Higgins,Lipscomb
48297|78022607175 78350|Dinero,George West,Oakville,Three Rivers,Whitsett
48299|7683185 786070939435772|Bluffton,Buchanan Dam,Castell,Horseshoe Bay,Kingsland,Llano,Tow,Valley Spring
48301|79754|Mentone
48303|793295063646682 794010203040506070809101112131415162324305253576490919399|Lubbock*27,Idalou,New Deal,Ransom Canyon,Shallowater,Slaton,Wolfforth
48305|79351738183|New Home,Odonnell,Tahoka,Wilson
48307|768253652587287|Brady,Doole,Lohn,Melvin,Rochelle,Voca
48309|7652457 76624303338404354555764828491 767010203040506070810111214151695979899|Waco*17,Axtell,Bruceville,China Spring,Crawford,Eddy,Elm Mott,Hewitt,Leroy,Lorena,Mart,Mc Gregor,Moody,Riesel,Ross,West,Woodway
48311|7800772|Calliham,Tilden
48313|75852 7786472|Madisonville,Midway,North Zulch
48315|7563057|Avinger,Jefferson
48317|797498283|Lenorah,Stanton,Tarzan
48319|76820425669|Art,Fredonia,Mason,Pontotoc
48321|77404141519284056575865688283|Bay City*2,Blessing,Cedar Lane,Collegeport,Elmaton,Markham,Matagorda,Midfield,Palacios,Pledger,Van Vleck,Wadsworth
48323|78852536077|Eagle Pass*2,El Indio,Quemado
48325|780091639565966 788506186|Castroville,D Hanis,Devine,Hondo,La Coste,Mico,Natalia,Rio Medina,Yancey
48327|768414859|Fort Mc Kavett,Hext,Menard
48329|7970102030405060708101112|Midland*11
48331|765182023566777 77857|Buckholts,Cameron,Davilla,Gause,Milano,Rockdale,Thorndale
48333|76844647080|Goldthwaite,Mullin,Priddy,Star
48335|795123265|Colorado City,Loraine,Westbrook
48337|76230395155616570|Bowie,Forestburg,Montague,Nocona,Ringgold,Saint Jo,Sunset
48339|77301020304050616182833535455565762657278808182848586|Conroe*8,Magnolia*3,Montgomery*2,Willis*2,Dobbin,New Caney,Pinehurst,Porter,Splendora
48341|790132986 79105|Cactus,Dumas,Sunray
48343|7556871 756363868|Cason,Daingerfield,Lone Star,Naples,Omaha
48345|792344456|Flomot,Matador,Roaring Springs
48347|7576088 7593743444658616263646578|Nacogdoches*5,Chireno,Cushing,Douglass,Etoile,Garrison,Martinsville,Sacul,Woden
48349|7510205091044515355 7662639417981|Corsicana*3,Barry,Blooming Grove,Chatfield,Dawson,Frost,Kerens,Powell,Purdon,Rice,Richland
48351|7592832336677 77614|Bon Wier,Burkeville,Call,Deweyville,Newton,Wiergate
48353|7950635374556|Blackwell,Maryneal,Nolan,Roscoe,Sweetwater
48355|7833035394347517380 784010203040506070809101112131415161718192627606163656667686970717273747576777880|Corpus Christi*39,Aransas Pass*2,Agua Dulce,Banquete,Bishop,Chapman Ranch,Driscoll,Port Aransas,Robstown
48357|790337093|Farnsworth,Perryton,Waka
48359|790019298|Adrian,Vega,Wildorado
48361|7761126303132396270|Orange*3,Vidor*2,Bridge City,Mauriceville,Orangefield
48363|76067 764495363727584|Mineral Wells*2,Gordon,Graford,Mingus,Palo Pinto,Santo,Strawn
48365|75631333739436985|Beckville,Carthage,Clayton,De Berry,Gary,Long Branch,Panola
48367|760083566688285868788 76439858790|Weatherford*4,Aledo,Cresson,Dennis,Millsap,Peaster,Poolville,Springtown,Whitt
48369|790093553 79325|Bovina,Farwell,Friona,Lazbuddie
48371|7973035434481|Coyanosa,Fort Stockton,Imperial,Iraan,Sheffield
48373|759343960 77326323550516099|Livingston*2,Ace,Camden,Corrigan,Dallardsville,Goodrich,Leggett,Moscow,Onalaska
48375|7901058 79101020304060708111416172024596668727478858789|Amarillo*28,Boys Ranch,Masterson
48377|798434546|Marfa,Presidio,Redford
48379|7544072|Emory,Point
48381|79012151691 7910910181921|Canyon*2,Bushland,Umbarger
48383|76932|Big Lake
48385|788337379|Camp Wood,Leakey,Rio Frio
48387|75412172636 7555054|Annona,Avery,Bagwell,Bogata,Clarksville,Detroit
48389|797187072808586|Balmorhea,Orla,Pecos,Saragosa,Toyah,Toyahvale
48391|7795090 783407793|Austwell,Bayside,Refugio,Tivoli,Woodsboro
48393|79059|Miami
48395|76629 778375659677082|Bremond,Calvert,Franklin,Hearne,Mumford,New Baden,Wheelock
48397|7503287 7513289|Rockwall*2,Fate,Royse City
48399|76821616575 79567|Ballinger,Miles,Norton,Rowena,Winters
48401|75652535458666780818284878991 75784|Henderson*3,Joinerville,Laird Hill,Laneville,Minden,Mount Enterprise,New London,Overton,Price,Reklaw,Selman City,Tatum
48403|75930485968|Bronson,Hemphill,Milam,Pineland
48405|7592972|Broaddus,San Augustine
48407|77331596471|Coldspring,Oakhurst,Pointblank,Shepherd
48409|783365259626870748790|Edroy,Gregory,Ingleside,Mathis,Odem,Portland,Sinton,Taft
48411|76824327177|Bend,Cherokee,Richland Springs,San Saba
48413|76936|Eldorado
48415|795161726274950|Snyder*2,Dunn,Fluvanna,Hermleigh,Ira
48417|7643064|Albany,Moran
48419|7593554737475|Center,Joaquin,Shelbyville,Tenaha,Timpson
48421|73960 79084|Stratford,Texhoma
48423|75701020304050607080910111213505762718991929899|Tyler*15,Arp,Bullard,Flint,Lindale,Troup,Whitehouse,Winona
48425|760437077|Glen Rose,Nemo,Rainbow
48427|785364547488284858891|Delmita,Falcon Heights,Garciasville,Grulla,Rio Grande City,Roma,Salineno,San Isidro,Santa Elena
48429|7642429|Breckenridge,Caddo
48431|76951|Sterling City
48433|7950240|Aspermont,Old Glory
48435|76874 76950|Roosevelt,Sonora
48437|790425288|Happy,Kress,Tulia
48439|75054 75261 760010203040506071011121314151617181920212234363940515253546063929495969899 7610102030405060708091011121314151617181920212223242627293031323334353637404748505561626364667779808182859192939596979899 7624448|Fort Worth*55,Arlington*19,Bedford*3,Azle*2,Euless*2,Grapevine*2,Hurst*2,Keller*2,North Richland Hills*2,Colleyville,Crowley,Haltom City,Haslet,Kennedale,Mansfield,Naval Air Station Jrb,Southlake
48441|7950830364161626366 7960102030405060708979899|Abilene*10,Buffalo Gap,Dyess AFB,Lawn,Merkel,Ovalo,Trent,Tuscola,Tye,Wingate
48443|78851 79848|Dryden,Sanderson
48445|79316457678|Brownfield,Meadow,Tokio,Wellman
48447|7648391|Throckmorton,Woodson
48449|75455568793 75558|Mount Pleasant*2,Cookville,Talco,Winfield
48451|76886 76901020304050608093435373940555758|San Angelo*7,Carlsbad,Christoval,Eola,Goodfellow AFB,Knickerbocker,Mereta,Vancourt,Veribest,Wall,Water Valley
48453|7330144 7861517455253606991 78701020304050809101112131415161819202122232425262728303132333435363839414244454647484950515253545556575859606162636465666768697273747879808183858688899899|Austin*81,Pflugerville*2,Coupland,Del Valle,Manchaca,Manor,Spicewood
48455|7583445566265 75926|Apple Springs,Centralia,Groveton,Pennington,Trinity,Woodlake
48457|7593638427990 77616246064|Woodville*2,Chester,Colmesneil,Doucette,Fred,Hillister,Spurger,Warren
48459|75640444583 7575597|Big Sandy*2,Gilmer*2,Diana,Ore City
48461|797525578|Mc Camey,Midkiff,Rankin
48463|788010238708184|Uvalde*2,Concan,Knippa,Sabinal,Utopia
48465|78837404142434771|Del Rio*4,Comstock,Langtry,Laughlin AFB
48467|7510317274069 7575490|Ben Wheeler,Canton,Edgewood,Fruitvale,Grand Saline,Van,Wills Point
48469|779010203040551687374767788|Victoria*5,Bloomington,Inez,Mcfaddin,Meyersville,Nursery,Placedo,Telferner
48471|7732034404142434448495867|Huntsville*8,Dodge,New Waverly,Riverside
48473|77423454666849192|Brookshire,Hempstead,Pattison,Prairie View,Waller
48475|7971942567788|Barstow,Grandfalls,Monahans,Pyote,Wickett
48477|77426 77833343580|Brenham*2,Burton,Chappell Hill,Washington
48479|7804041424344454649 783446971|Laredo*8,Bruni,Mirando City,Oilton
48481|774203235363743485354556788|Boling,Danevang,East Bernard,Egypt,El Campo,Glen Flora,Hungerford,Lane City,Lissie,Louise,Pierce,Wharton
48483|7900311617996|Allison,Briscoe,Mobeetie,Shamrock,Wheeler
48485|76301020506070809101154606769|Wichita Falls*8,Burkburnett,Electra,Iowa Park,Kamay,Sheppard AFB
48487|76364738485 79247|Vernon*2,Harrold,Odell,Oklaunion
48489|785616980909498|Lasara,Lyford,Port Mansfield,Raymondville,San Perlita,Sebastian
48491|76511273037737478 78613262728303334414246516465737480818283 7871729|Round Rock*6,Georgetown*4,Leander*3,Cedar Park*2,Bartlett,Florence,Granger,Hutto,Jarrell,Liberty Hill,Mc Neil,Schwertner,Taylor,Thrall,Walburg,Weir
48493|7810113142143476061|Adkins,Falls City,Floresville,La Vernia,Pandora,Poth,Stockdale,Sutherland Springs
48495|7974589|Kermit,Wink
48497|76023717378 76225344667 7642631|Alvord,Boyd,Bridgeport,Chico,Decatur,Greenwood,Newark,Paradise,Rhome,Slidell
48499|75410449497 757657383|Alba,Golden,Hawkins,Mineola,Quitman,Winnsboro,Yantis
48501|7932355|Denver City,Plains
48503|7637274 764506081|Graham,Loving,Newcastle,Olney,South Bend
48505|7806776 78564|Lopeno,San Ygnacio,Zapata
48507|788293972|Batesville,Crystal City,La Pryor
49001|84713315152|Beaver,Greenville,Milford,Minersville
49003|843010206070911121314162429303134363740|Bear River City,Brigham City,Collinston,Corinne,Deweyville,Fielding,Garland,Grouse Creek,Honeyville,Howell,Mantua,Park Valley,Plymouth,Portage,Riverside,Snowville,Tremonton,Willard
49005|84304050818192021222325262728323335383941|Logan*4,Cache Junction,Clarkston,Cornish,Hyde Park,Hyrum,Lewiston,Mendon,Millville,Newton,Paradise,Providence,Richmond,Smithfield,Trenton,Wellsville
49007|845012026293942|East Carbon,Helper,Kenilworth,Price,Sunnyside,Wellington
49009|8402346|Dutch John,Manila
49011|8401011141516253740415456758789|Clearfield*3,Bountiful*2,Layton*2,Centerville,Farmington,Hill AFB,Kaysville,North Salt Lake,Syracuse,Woods Cross
49013|840010207212731515253667273|Altamont,Altonah,Bluebell,Duchesne,Fruitland,Hanna,Mountain Home,Myton,Neola,Roosevelt,Tabiona,Talmage
49015|845131618212223252837|Castle Dale,Clawson,Cleveland,Elmo,Emery,Ferron,Green River,Huntington,Orangeville
49017|84712161718263536596476|Antimony,Boulder,Bryce,Bryce Canyon,Cannonville,Escalante,Hatch,Henrieville,Panguitch,Tropic
49019|845153240|Cisco,Moab,Thompson
49021|84714192021425356606172|Cedar City*2,Beryl,Brian Head,Kanarraville,Modena,Newcastle,Paragonah,Parowan,Summit
49023|84628394548|Eureka,Levan,Mona,Nephi
49025|84533 847102941555862|Alton,Duck Creek Village,Glendale,Kanab,Lake Powell,Mount Carmel,Orderville
49027|84624313536373840444956 84728|Delta,Fillmore,Garrison,Hinckley,Holden,Kanosh,Leamington,Lynndyl,Meadow,Oak City,Scipio
49029|8401850|Croydon,Morgan
49031|8472332404350|Circleville,Greenwich,Junction,Kingston,Marysvale
49033|84028386486|Garden City,Laketown,Randolph,Woodruff
49035|8400609204447657081848890919293949596 8410102030405060708091011121314151617181920212223242526272829303132333436383941434445474850515257586570718084899099|Salt Lake City*53,Sandy*6,West Jordan*3,West Valley City*3,South Jordan*2,Bingham Canyon,Draper,Herriman,Magna,Midvale,Riverton
49037|8451011123031343536|Aneth,Blanding,Bluff,La Sal,Mexican Hat,Montezuma Creek,Monticello,Monument Valley
49039|846212223272930323442434647626567|Axtell,Centerfield,Chester,Ephraim,Fairview,Fayette,Fountain Green,Gunnison,Manti,Mayfield,Moroni,Mount Pleasant,Spring City,Sterling,Wales
49041|84620525457 8470111243039445466|Annabella,Aurora,Elsinore,Glenwood,Joseph,Koosharem,Monroe,Redmond,Richfield,Salina,Sevier,Sigurd
49043|840172433365560616898|Park City*3,Coalville,Echo,Henefer,Kamas,Oakley,Peoa
49045|8402229346971748083|Dugway,Grantsville,Ibapah,Rush Valley,Stockton,Tooele,Vernon,Wendover
49047|840082635396376787985|Vernal*2,Bonanza,Fort Duchesne,Jensen,Lapoint,Randlett,Tridell,Whiterocks
49049|84003040513424345485758596297 8460102030405062633515355606364|Provo*6,Orem*3,Lehi*2,Alpine,American Fork,Cedar Valley,Eagle Mountain,Elberta,Goshen,Lindon,Mapleton,Payson,Pleasant Grove,Salem,Santaquin,Saratoga Springs,Spanish Fork,Springville,Vineyard
49051|840324982|Heber City,Midway,Wallsburg
49053|84722253337384546576365677071747980818283849091|Saint George*4,Central,Dammeron Valley,Enterprise,Gunlock,Hildale,Hurricane,Ivins,La Verkin,Leeds,New Harmony,Pine Valley,Rockville,Santa Clara,Springdale,Toquerville,Veyo,Virgin,Washington
49055|847153447497375|Bicknell,Hanksville,Loa,Lyman,Teasdale,Torrey
49057|84067 8420144 843101517 8440102030405070809121415|Ogden*13,Eden,Hooper,Huntsville,Roy
50001|05443566972738791 05734404748536066697078|Bridport,Bristol,East Middlebury,Ferrisburgh,Granville,Hancock,Middlebury,Monkton,New Haven,North Ferrisburgh,Orwell,Ripton,Salisbury,Shoreham,Starksboro,Vergennes,Whiting
50003|05152 0520150515253545557606162 053405052 0576876|Arlington,Bennington,Bondville,Dorset,East Arlington,East Dorset,Manchester,Manchester Center,North Bennington,North Pownal,Peru,Pownal,Readsboro,Rupert,Shaftsbury,Stamford,West Rupert
50005|05042465069 058192128323638434849505161626366677173|Barnet,Danville,East Burke,East Hardwick,East Ryegate,East Saint Johnsbury,Groton,Hardwick,Lower Waterford,Lyndon,Lyndon Center,Lyndonville,Mc Indoe Falls,Passumpsic,Peacham,Saint Johnsbury,Saint Johnsbury Center,Sheffield,South Ryegate,Sutton,West Burke,West Danville
50007|0540102030405060708394546495152536162656668778289909495|Burlington*5,Colchester*3,Essex Junction*3,South Burlington*2,Charlotte,Essex,Hinesburg,Huntington,Jericho,Jonesville,Milton,Richmond,Shelburne,Underhill,Underhill Center,Westford,Williston,Winooski
50009|0582437404658 05901020304050607|Averill,Beecher Falls,Canaan,Concord,East Haven,Gilman,Granby,Guildhall,Island Pond,Lunenburg,North Concord,Norton
50011|05441444748505455575960707176787981838588|Bakersfield,Cambridge,East Berkshire,East Fairfield,Enosburg Falls,Fairfax,Fairfield,Franklin,Highgate Center,Highgate Springs,Montgomery,Montgomery Center,Richford,Saint Albans,Saint Albans Bay,Sheldon,Sheldon Springs,Swanton
50013|0544058637486|Alburgh,Grand Isle,Isle La Motte,North Hero,South Hero
50015|054426492 05652535556576162657280|Belvidere Center,Eden,Eden Mills,Hyde Park,Jeffersonville,Johnson,Lake Elmore,Morrisville,Moscow,North Hyde Park,Stowe,Waterville,Wolcott
50017|050333638394041434551545860617072747576777981838586 0567579|Bradford,Brookfield,Chelsea,Corinth,East Corinth,East Randolph,East Thetford,Fairlee,Newbury,North Thetford,Post Mills,Randolph,Randolph Center,South Strafford,Strafford,Thetford,Thetford Center,Topsham,Tunbridge,Vershire,Washington,Wells River,West Fairlee,West Newbury,West Topsham,Williamstown
50019|0582022232526272930333941424547535557596068727475|Barton*2,Albany,Beebe Plain,Coventry,Craftsbury,Craftsbury Common,Derby,Derby Line,East Charleston,Glover,Greensboro,Greensboro Bend,Irasburg,Lowell,Morgan,Newport,Newport Center,North Troy,Orleans,Troy,West Charleston,Westfield
50021|057010230313233353637383941424344455051575859616263646573747577|Rutland*2,Belmont,Benson,Bomoseen,Brandon,Castleton,Center Rutland,Chittenden,Cuttingsville,Danby,East Poultney,East Wallingford,Fair Haven,Florence,Forest Dale,Hydeville,Killington,Middletown Springs,Mount Holly,North Clarendon,Pawlet,Pittsfield,Pittsford,Poultney,Proctor,Wallingford,Wells,West Pawlet,West Rutland
50023|05601020304092033404147484950515458606364666769707173747677788182|Montpelier*7,Waterbury*2,Adamant,Barre,Cabot,Calais,East Barre,East Calais,East Montpelier,Graniteville,Marshfield,Moretown,North Montpelier,Northfield,Northfield Falls,Plainfield,Roxbury,South Barre,Waitsfield,Warren,Waterbury Center,Websterville,Woodbury,Worcester
50025|0510141464854555859 05301020304414243444546515354555657585960616263|Brattleboro*4,Bellows Falls,Cambridgeport,East Dover,Grafton,Jacksonville,Jamaica,Londonderry,Marlboro,Newfane,Putney,Saxtons River,South Londonderry,South Newfane,Townshend,Vernon,Wardsboro,West Dover,West Dummerston,West Halifax,West Townshend,West Wardsboro,Westminster,Westminster Station,Whitingham,Williamsville,Wilmington
50027|0500109303132343537474849525355565962656768717384888991 051424344495051535661 057466772|White River Junction*2,Ascutney,Barnard,Bethel,Bridgewater,Bridgewater Corners,Brownsville,Cavendish,Chester,Chester Depot,Gaysville,Hartford,Hartland,Hartland Four Corners,Ludlow,North Hartland,North Pomfret,North Springfield,Norwich,Perkinsville,Plymouth,Proctorsville,Quechee,Reading,Rochester,Sharon,South Pomfret,South Royalton,South Woodstock,Springfield,Stockbridge,Taftsville,West Hartford,Weston,Wilder,Windsor,Woodstock
51001|2330102030608363741455657585989959699 2340104070910121415161718202122232627404142808388|Oak Hall*2,Accomac,Assawoman,Atlantic,Belle Haven,Bloxom,Chincoteague Island,Craddockville,Davis Wharf,Greenbackville,Greenbush,Hacksneck,Hallwood,Harborton,Horntown,Jenkins Bridge,Keller,Locustville,Mappsville,Mears,Melfa,Modest Town,Nelsonia,New Church,Onancock,Onley,Painter,Parksley,Pungoteague,Quinby,Sanford,Saxis,Tangier,Tasley,Temperanceville,Wachapreague,Wallops Island,Wattsville,Withams
51003|22901041124313236374043454647596987|Batesville,Covesville,Crozet,Earlysville,Esmont,Free Union,Greenwood,Ivy,Keene,Keswick,North Garden,Schuyler,White Hall
51005|2442226485774|Clifton Forge,Covington,Iron Gate,Low Moor,Selma
51007|2300283 23105 23822|Amelia Court House,Ammon,Jetersville,Mannboro
51009|2452133727495|Amherst,Clifford,Madison Heights,Monroe,Sweet Briar
51011|2393958 245225393|Appomattox,Evergreen,Gladstone,Pamplin,Spout Spring
51013|222010203040506070910111213141516171819222325262729303440414243444546|Arlington*32,Fort Myer
51015|22121 22843 2293952 2441121303132374059636769767779828586|Augusta Springs,Churchville,Craigsville,Crimora,Deerfield,Fishersville,Fort Defiance,Greenville,Lyndhurst,Middlebrook,Mint Spring,Mount Sidney,Mount Solon,Mount Vernon,New Hope,Steeles Tavern,Stuarts Draft,Swoope,Verona,West Augusta,Weyers Cave
51017|2441245608487|Bacova,Hot Springs,Millboro,Warm Springs,Williamsville
51019|24095 2410421227478 245232636515670|Bedford,Big Island,Coleman Falls,Forest,Goode,Goodview,Huddleston,Lowry,Moneta,Montvale,Thaxton,Villamont
51021|24314151866|Bastian,Bland,Ceres,Rocky Gap
51023|240646677838590 2413075 24438|Blue Ridge,Buchanan,Cloverdale,Daleville,Eagle Rock,Fincastle,Glen Wilton,Oriskany,Troutville
51025|2382143455657687376878993 2392038|Alberta,Brodnax,Dolphin,Dundas,Ebony,Freeman,Gasburg,Lawrenceville,Meredithville,Rawlings,Valentines,Warfield,White Plains
51027|24239 246030714202224272831344647565758|Big Rock,Breaks,Davenport,Grundy,Hurley,Jewell Ridge,Keen Mountain,Mavisdale,Maxie,Oakwood,Pilgrims Knob,Rowe,Shortt Gap,Vansant,Whitewood,Wolford
51029|23004 23123 2392136 2456299|Arvonia,Buckingham,Dillwyn,Howardsville,New Canton,Wingina
51031|2451728385054717688|Altavista,Brookneal,Concord,Evington,Gladys,Lynch Station,Naruna,Rustburg
51033|224272846 22501143538465280|Bowling Green*2,Corbin,Ladysmith,Milford,Port Royal,Rappahannock Academy,Ruther Glen,Sparta,Woodford
51035|2431217252843515281|Austinville,Cana,Dugspur,Fancy Gap,Hillsville,Lambsburg,Laurel Fork,Woodlawn
51036|23030 23147|Charles City,Ruthville
51037|23923343747596263646776|Charlotte Court House,Cullen,Drakes Branch,Keysville,Phenix,Randolph,Red House,Red Oak,Saxe,Wylliesburg
51041|23112131420 2323435363797 2380631323638|Midlothian*3,Chester*2,Chesterfield*2,Moseley,Virginia State University
51043|2013035 226112046|Berryville,Bluemont,Boyce,Millwood,Paris
51045|2412731|New Castle,Paint Bank
51047|20106 22701131418242629333536374146|Amissville,Boston,Brandy Station,Culpeper,Elkwood,Jeffersonton,Lignum,Mitchells,Rapidan,Reva,Richardsville,Rixeyville,Stevensburg,Viewtown
51049|2302740|Cartersville,Cumberland
51051|2421720262837566972|Bee,Birchleaf,Clinchco,Clintwood,Dante,Haysi,Mc Clure,Nora
51053|23833404150728594|Church Road,Dewitt,Dinwiddie,Ford,Mc Kenney,Sutherland,Wilsons
51057|2243637385476 225040960 23115|Caret,Center Cross,Champlain,Dunnsville,Hustle,Laneview,Loretto,Millers Tavern,Tappahannock
51059|2200315273132333739414243446066677981829296 22101020306091619202224505152535658596061808485 22303060708091012|Springfield*9,Fairfax*7,Falls Church*7,Merrifield*5,Mc Lean*4,Vienna*3,Annandale,Burke,Dunn Loring,Fairfax Station,Fort Belvoir,Great Falls,Greenway,Herndon,Lorton,Newington,Oakton,Reston,West Mclean
51061|201151619283738394044848586878898 2263943 227122028343942|Warrenton*3,Marshall*2,Upperville*2,Bealeton,Broad Run,Calverton,Casanova,Catlett,Delaplane,Goldvein,Hume,Markham,Midland,Orlean,Rectortown,Remington,Somerville,Sumerduck,The Plains
51063|240727991 24105 24380|Check,Copper Hill,Floyd,Indian Valley,Willis
51065|2296374 230225584 24590|Bremo Bluff,Fork Union,Kents Store,Palmyra,Scottsville,Troy
51067|24065678892 24101023746517684|Boones Mill,Callaway,Ferrum,Glade Hill,Hardy,Henry,Penhook,Redwood,Rocky Mount,Union Hall,Wirtz
51069|226020322242537454954555663|Middletown*2,Brucetown,Clear Brook,Cross Junction,Gore,Star Tannery,Stephens City,Stephenson,White Post
51071|2408693 24124283436475067|Eggleston,Glen Lyn,Narrows,Newport,Pearisburg,Pembroke,Rich Creek,Ripplemead,Staffordsville
51073|230010318616272 2310731545578838490|Achilles,Ark,Bena,Gloucester,Gloucester Point,Hayes,Maryus,Ordinary,Schley,Severn,Ware Neck,White Marsh,Wicomico,Woods Cross Roads
51075|2303839636567 23102032953|Columbia,Crozier,Goochland,Gum Spring,Hadensville,Maidens,Manakin Sabot,Oilville,Sandy Hook
51077|24292 2432630486378|Elk Creek,Fries,Independence,Mouth Of Wilson,Troutdale,Whitetop
51079|2292335656873|Barboursville,Dyke,Quinque,Ruckersville,Stanardsville
51081|23847677079|Jarratt*2,Emporia,Skippers
51083|24520343539587789929798|Alton,Clover,Cluster Springs,Crystal Hill,Halifax,Nathalie,Scottsburg,South Boston,Vernon Hill,Virgilina
51085|23005154769 2311116466292|Mechanicsville*2,Ashland,Beaverdam,Doswell,Hanover,Montpelier,Rockville,Studley
51087|23058596075 23150 23222232728293031333842505573889495|Henrico*11,Glen Allen*3,Sandston
51089|24054557889 24112486568|Axton,Bassett,Collinsville,Fieldale,Ridgeway,Spencer,Stanleytown
51091|244133342586568|Blue Grass,Doe Hill,Head Waters,Mc Dowell,Monterey,Mustoe
51093|23304141597 23424303187 23898|Smithfield*2,Battery Park,Carrollton,Carrsville,Isle Of Wight,Rescue,Windsor,Zuni
51095|2308190 23127688588|Williamsburg*4,Jamestown,Lightfoot,Norge,Toano
51097|230238591 23108102648566177|Bruington,King And Queen Court House,Little Plymouth,Mascot,Mattaponi,Newtown,Saint Stephens Church,Shacklefords,Stevensville,Walkerton
51099|22448518185 225264447|Dahlgren,Dogue,Jersey,King George,Ninde,Rollins Fork,Sealston
51101|2300986 2310681|Aylett,King William,Manquin,West Point
51103|2248082 2250307131723287678|Irvington,Kilmarnock,Lancaster,Lively,Merry Point,Mollusk,Morattico,Nuttsville,Weems,White Stone
51105|242182143486365778182|Ben Hur,Blackwater,Dryden,Ewing,Jonesville,Keokee,Pennington Gap,Rose Hill,Saint Charles
51107|2010102030405071718293132344142464748495258596063646566677576777880899799 22093|Dulles*6,Ashburn*5,Sterling*5,Leesburg*4,Hamilton*2,Middleburg*2,Purcellville*2,Round Hill*2,Aldie,Arcola,Chantilly,Lincoln,Lovettsville,Paeonian Springs,Philomont,Waterford
51109|22942 2302493 2311770|Bumpass,Gordonsville,Louisa,Mineral,Trevilians
51111|23941445274|Fort Mitchell,Kenbridge,Lunenburg,Victoria
51113|227091115192122232527303132384348 2294889|Aroda,Banco,Brightwood,Etlan,Graves Mill,Haywood,Hood,Leon,Locust Dale,Madison,Oakpark,Pratts,Radiant,Rochelle,Syria,Wolftown,Woodberry Forest
51115|23021253545505664666876 23109192528303863|Bohannon,Cardinal,Cobbs Creek,Diggs,Dutton,Foster,Grimstead,Gwynn,Hallieford,Hudgins,Mathews,Moon,New Point,North,Onemo,Port Haywood,Susan
51117|2391517192427506870 2452980|Baskerville,Boydton,Bracey,Buffalo Junction,Chase City,Clarksville,La Crosse,Nelson,Skipwith,South Hill
51119|23031324370717992 2314969757680|Christchurch,Church View,Deltaville,Hardyville,Hartfield,Jamaica,Locust Hill,Saluda,Topping,Urbanna,Wake,Water View
51121|24060616263687387 241384962|Blacksburg*4,Christiansburg*2,Elliston,Pilot,Riner,Shawsville
51125|229202238495864677176 24464 24581|Afton,Arrington,Faber,Lovingston,Montebello,Nellysford,Norwood,Piney River,Roseland,Shipman,Tyro
51127|2301189 231244041|Barhamsville,Lanexa,New Kent,Providence Forge,Quinton
51131|2330710131647505498 2340508131929438286|Birdsnest,Cape Charles,Capeville,Cheriton,Eastville,Exmore,Franktown,Jamesville,Machipongo,Marionville,Nassawadox,Oyster,Seaview,Townsend,Wardtown,Willis Wharf
51133|22432355673 22511303979|Burgess,Callao,Edwardsville,Heathsville,Lottsburg,Ophelia,Reedville,Wicomico Church
51135|2382425 239223055|Blackstone*2,Burkeville,Crewe,Nottoway
51137|22433 225084267 229576072|Burr Hill,Locust Grove,Montpelier Station,Orange,Rhoadesville,Somerset,Unionville
51139|22650 228354951|Luray,Rileyville,Shenandoah,Stanley
51141|240537682 2412033717785|Ararat,Claudville,Critz,Meadows Of Dan,Patrick Springs,Stuart,Vesta,Woolwine
51143|24069 2413961 2452730314957636566698694|Blairs,Callands,Cascade,Chatham,Dry Fork,Gretna,Hurt,Java,Keeling,Long Island,Pittsville,Ringgold,Sandy Level,Sutherlin
51145|23014 231013960|Beaumont,Macon,Powhatan,State Farm
51147|23901094243546066|Farmville*2,Green Bay,Hampden Sydney,Meherrin,Prospect,Rice
51149|23801304275|Carson,Disputanta,Fort Lee,Prince George
51153|2010911123643555668698182 2202526 221253435729192939495|Woodbridge*5,Dumfries*2,Gainesville*2,Haymarket*2,Nokesville*2,Quantico*2,Bristow,Catharpin,Occoquan,Triangle
51155|2405884 24111262932 243012447|Belspring,Draper,Dublin,Hiwassee,Mc Coy,New River,Newbern,Parrott,Pulaski
51157|226232740 22716404749|Castleton,Chester Gap,Flint Hill,Huntly,Sperryville,Washington,Woodville
51159|2246072 225487072|Farnham,Haynesville,Sharps,Village,Warsaw
51161|24012141819205970 24179|Bent Mountain,Catawba,Vinton
51163|24415353950727383 245557879|Brownsburg,Fairfield,Glasgow,Goshen,Lexington,Natural Bridge,Natural Bridge Station,Raphine,Rockbridge Baths,Vesuvius
51165|2281112152021273031323334404146485053 2444171|Bergton,Bridgewater,Broadway,Criders,Dayton,Elkton,Fulks Run,Grottoes,Hinton,Keezletown,Lacey Spring,Linville,Mc Gaheysville,Mount Crawford,Penn Laird,Pleasant Valley,Port Republic,Singers Glen,Timberville
51167|2422425606680 24649|Castlewood,Cleveland,Honaker,Lebanon,Rosedale,Swords Creek
51169|24244455051587190|Duffield,Dungannon,Fort Blackmore,Gate City,Hiltons,Nickelsville,Weber City
51171|22626414452576064 228102442444547|Strasburg*2,Basye,Edinburg,Fishers Hill,Fort Valley,Maurertown,Mount Jackson,New Market,Orkney Springs,Quicksburg,Toms Brook,Woodstock
51173|2431119547075|Atkins,Chilhowie,Marion,Saltville,Sugar Grove
51175|238272829374451667478|Boykins,Branchville,Capron,Courtland,Drewryville,Franklin,Ivor,Newsoms,Sedley
51177|2240708 22534515365|Spotsylvania*2,Partlow,Thornburg
51179|2240506306371 22545545556|Stafford*3,Brooke,Garrisonville,Hartwood,Ruby
51181|2383946818399|Claremont,Dendron,Elberon,Spring Grove,Surry
51183|238828488909197|Waverly*2,Stony Creek,Sussex,Wakefield,Yale
51185|2431677 2460102040506080912131930353739404151|Amonate,Bandy,Bishop,Bluefield,Boissevain,Broadford,Burkes Garden,Cedar Bluff,Doran,Falls Mills,Horsepen,North Tazewell,Pocahontas,Pounding Mill,Raven,Red Ash,Richlands,Tannersville,Tazewell
51187|226103042|Bentonville,Front Royal,Linden
51191|242021011123670 243274061|Abingdon*3,Damascus,Emory,Glade Spring,Meadowview,Mendota
51193|22442436988 225202429587781|Coles Point,Colonial Beach,Hague,Kinsale,Montross,Mount Holly,Oldhams,Sandy Point,Stratford,Zacata
51195|2421516193046798393|Andover,Appalachia,Big Stone Gap,Coeburn,East Stone Gap,Pound,Saint Paul,Wise
51197|2431322235060687482|Barren Springs,Cripple Creek,Crockett,Ivanhoe,Max Meadows,Rural Retreat,Speedwell,Wytheville
51199|23665909192939496|Yorktown*4,Lackey,Seaford
51510|2230102040511131420213132333436|Alexandria*21
51520|24201030509|Bristol*5
51530|24416|Buena Vista
51540|2290203050607080910|Charlottesville*11
51550|233202122232425262728|Chesapeake*9
51570|23834|Colonial Heights
51590|24540414344|Danville*4
51600|220303538|
51610|220404647|
51630|2240102030412|Fredericksburg*9
51640|24333|Galax
51650|2363051616364666768697081|Hampton*11,Fort Monroe
51660|22801020307|Harrisonburg*4
51670|23860|Hopewell
51680|24501020304050612131415|Lynchburg*10
51683|201081013|Manassas*6
51690|241131415|Martinsville*4
51700|2360102030405060708091228|Newport News*10,Fort Eustis
51710|2350102030405060708091011121314151718192023294151|Norfolk*24
51720|24273|Norton
51730|238030405|Petersburg*3
51735|23662|Poquoson
51740|2370102030405070809|Portsmouth*8
51750|241414243|Radford*3
51760|23173 2321920212425263240414960616974767879828485869091929398|Richmond*38
51770|240010203040506070809101113151617222324252627282930313233343536373840424344454850|Roanoke*44
51775|24153|Salem
51790|2440102|Staunton*2
51800|2343233343536373839|Suffolk*8
51810|2345051525354555657585960616263646566677179 23521|Virginia Beach*20
51820|22980|Waynesboro
51830|2318687|
51840|2260104|Winchester*4
53001|9910569 993414471|Benge,Lind,Othello,Ritzville,Washtucna
53003|994010203|Anatone,Asotin,Clarkston
53005|99320363738454650525354|Kennewick*3,Richland*2,Benton City,Paterson,Plymouth,Prosser,West Richland
53007|9880107111516172122262831364752|Wenatchee*2,Ardenvoir,Cashmere,Chelan,Chelan Falls,Dryden,Entiat,Leavenworth,Malaga,Manson,Monitor,Peshastin,Stehekin
53009|9830524263143505762638182|Port Angeles*2,Beaver,Carlsborg,Clallam Bay,Forks,Joyce,La Push,Neah Bay,Sekiu,Sequim
53011|986010406072229426061626364656667687175828384858687|Vancouver*15,Amboy,Battle Ground,Brush Prairie,Camas,Heisson,La Center,Ridgefield,Washougal,Yacolt
53013|9932859|Dayton,Starbuck
53015|98581 98603091116252632454974|Ariel,Carrolls,Castle Rock,Cougar,Kalama,Kelso,Longview,Ryderwood,Silverlake,Toutle,Woodland
53017|98802133043455058|Bridgeport,East Wenatchee,Mansfield,Orondo,Palisades,Rock Island,Waterville
53019|991071821384046506066|Boyds,Curlew,Danville,Inchelium,Keller,Laurier,Malo,Orient,Republic
53021|993010226303543|Pasco*2,Connell,Eltopia,Kahlotus,Mesa
53023|99347|Pomeroy
53025|988232432374851535760 99115233335 993214957|Beverly,Coulee City,Electric City,Ephrata,George,Grand Coulee,Hartline,Marlin,Mattawa,Moses Lake,Quincy,Royal City,Soap Lake,Stratford,Warden,Wilson Creek
53027|985202635363741475052575962636668697175838795|Aberdeen,Amanda Park,Copalis Beach,Copalis Crossing,Cosmopolis,Elma,Grayland,Hoquiam,Humptulips,Malone,Mccleary,Moclips,Montesano,Neilton,Oakville,Ocean Shores,Pacific Beach,Quinault,Satsop,Taholah,Westport
53029|9823639495360777882|Oak Harbor*2,Camano Island,Clinton,Coupeville,Freeland,Greenbank,Langley
53031|98320253958656876|Brinnon,Chimacum,Nordland,Port Hadlock,Port Ludlow,Port Townsend,Quilcene
53033|98001020304050607080910111314151922232425272829303132333435383940414245475051525354555657585962636465707172737475778283899293 981010203040506070809111213141516171819212224252627293132333436383941444546485154555860616465666870717475777881848588909194959899 9822488|Seattle*63,Bellevue*7,Kent*7,Renton*5,Auburn*4,Bothell*4,Federal Way*4,Kirkland*3,Redmond*3,Issaquah*2,Sammamish*2,Woodinville*2,Baring,Black Diamond,Burton,Carnation,Duvall,Enumclaw,Fall City,Hobart,Kenmore,Maple Valley,Medina,Mercer Island,Mill Creek,North Bend,Pacific,Preston,Ravensdale,Redondo,Seahurst,Skykomish,Snoqualmie,Vashon
53035|98061 98110 983101112141522374042454653596466677078808384869293|Bremerton*5,Port Orchard*2,Silverdale*2,Bainbridge Island,Burley,Hansville,Indianola,Keyport,Kingston,Manchester,Olalla,Port Gamble,Poulsbo,Retsil,Rollingbay,Seabeck,South Colby,Southworth,Suquamish,Tracyton
53037|98068 989222526344041434650|Cle Elum,Easton,Ellensburg,Kittitas,Ronald,Roslyn,Snoqualmie Pass,South Cle Elum,Thorp,Vantage
53039|98602051317192023283550707273 9932256|Appleton,Bickleton,Bingen,Centerville,Dallesport,Glenwood,Goldendale,Husum,Klickitat,Lyle,Roosevelt,Trout Lake,Wahkiacus,White Salmon,Wishram
53041|983365556617798 9852231323338394244646570728285919396|Adna,Centralia,Chehalis,Cinebar,Curtis,Doty,Ethel,Galvin,Glenoma,Mineral,Morton,Mossyrock,Napavine,Onalaska,Packwood,Paradise Inn,Pe Ell,Randle,Salkum,Silver Creek,Toledo,Vader,Winlock
53043|990082932 991031722344447545985|Almira,Creston,Davenport,Edwall,Harrington,Lamona,Lincoln,Mohler,Odessa,Reardan,Sprague,Wilbur
53045|985242846485560848892|Allyn,Belfair,Grapeview,Hoodsport,Lilliwaup,Matlock,Shelton,Tahuya,Union
53047|98812141927293334404144464955565962 991162455|Brewster,Carlton,Conconully,Coulee Dam,Elmer City,Loomis,Malott,Mazama,Methow,Nespelem,Okanogan,Omak,Oroville,Pateros,Riverside,Tonasket,Twisp,Wauconda,Winthrop
53049|985275461778690 9861424313738404144|Bay Center,Chinook,Ilwaco,Lebam,Long Beach,Menlo,Nahcotta,Naselle,Ocean Park,Oysterville,Raymond,Seaview,South Bend,Tokeland
53051|991193952535680|Cusick,Ione,Metaline,Metaline Falls,Newport,Usk
53053|9830304212327282930323335384449515254607172737475858788909194959697 98401020304050607080911121315161718192122243031333839424344454647485055606465666771778190929396979899 9855880|Tacoma*40,Lakewood*5,Puyallup*5,Gig Harbor*3,Sumner*2,Anderson Island,Ashford,Bonney Lake,Buckley,Camp Murray,Carbonado,Dupont,Eatonville,Elbe,Fife,Fox Island,Graham,Kapowsin,Lakebay,Longbranch,Longmire,Mcchord AFB,Mckenna,Milton,Orting,Roy,South Prairie,Spanaway,Steilacoom,University Place,Vaughn,Wauna,Wilkeson
53055|982224345506179808697|Blakely Island,Deer Harbor,Eastsound,Friday Harbor,Lopez Island,Olga,Orcas,Shaw Island,Waldron
53057|9822132333537385557636773748384|Mount Vernon*2,Anacortes,Bow,Burlington,Clearlake,Concrete,Conway,Hamilton,La Conner,Lyman,Marblemount,Rockport,Sedro Woolley
53059|98610394851|Carson,North Bonneville,Stevenson,Underwood
53061|980122021263637434687 9820103040506070813234151525658597071727587909192939496|Everett*8,Lynnwood*4,Snohomish*3,Edmonds*2,Marysville*2,Arlington,Darrington,Gold Bar,Granite Falls,Index,Lake Stevens,Monroe,Mountlake Terrace,Mukilteo,North Lakewood,Silvana,Stanwood,Startup,Sultan
53063|9900103040506091112141618192021222325273031363739 9920102030405060708091011121314151617181920232428515256586099|Spokane*29,Airway Heights,Chattaroy,Cheney,Colbert,Deer Park,Elk,Fairchild Air Force Base,Fairfield,Four Lakes,Greenacres,Latah,Liberty Lake,Marshall,Mead,Medical Lake,Mica,Newman Lake,Otis Orchards,Rockford,Spangle,Valleyford,Veradale,Waverly
53065|99013263440 991010910142629313741485157677381|Addy,Chewelah,Clayton,Colville,Evans,Ford,Fruitland,Gifford,Hunters,Kettle Falls,Loon Lake,Marcus,Nine Mile Falls,Northport,Rice,Springdale,Tumtum,Valley,Wellpinit
53067|98348 985010203040506070809111213163040567679899799|Olympia*11,Lacey*2,Bucoda,East Olympia,La Grande,Littlerock,Rainier,Rochester,Tenino,Tumwater,Yelm
53069|98612214347|Cathlamet,Grays River,Rosburg,Skamokawa
53071|9932324294860616263|Burbank,College Place,Dixie,Prescott,Touchet,Waitsburg,Walla Walla,Wallula
53073|982202526272829303140444748626466768195|Bellingham*5,Blaine*2,Acme,Custer,Deming,Everson,Ferndale,Lummi Island,Lynden,Maple Falls,Nooksack,Point Roberts,Sumas
53075|9901733 9910204111325283036434958616364657071747679 99333|Pullman*3,Albion,Belmont,Colfax,Colton,Endicott,Farmington,Garfield,Hay,Hooper,Lacrosse,Lamont,Malden,Oakesdale,Palouse,Rosalia,Saint John,Steptoe,Tekoa,Thornton,Uniontown
53077|9890102030407080920212329303233353637383942444748515253|Yakima*7,Naches*2,Brownstown,Buena,Cowiche,Grandview,Granger,Harrah,Mabton,Moxee,Outlook,Parker,Selah,Sunnyside,Tieton,Toppenish,Wapato,White Swan,Zillah
54001|262385075 26349 2640516|Belington,Galloway,Junior,Moatsville,Philippi,Volga
54003|25401020304051319202127282940|Martinsburg*6,Bunker Hill,Falling Waters,Gerrardstown,Glengary,Hedgesville,Inwood,Ridgeway
54005|250092124284951538193 2510814304248495465698193 252030405060809 25529|Ashford,Bim,Bloomingrose,Bob White,Comfort,Costa,Danville,Foster,Gordon,Hewett,Jeffrey,Julian,Madison,Nellis,Orgas,Ottawa,Peytona,Racine,Ridgeview,Seth,Sylvester,Turtle Creek,Twilight,Uneeda,Van,Wharton,Whitesville
54007|25063 2633576 26601151921232427293136|Burnsville,Copen,Duck,Exchange,Flatwoods,Frametown,Gassaway,Heaters,Ireland,Little Birch,Napier,Rosedale,Sutton
54009|26030323537587075|Beech Bottom,Bethany,Colliers,Follansbee,Short Creek,Wellsburg,Windsor Heights
54011|25504102037414559 257010203050607080910111213141516171819202122232425262728295570717273747576777879|Huntington*40,Barboursville,Culloden,Glenwood,Lesage,Milton,Ona,Salt Rock
54013|25234356168 2613637475152|Arnoldsburg,Big Bend,Big Springs,Chloe,Grantsville,Millstone,Mount Zion,Munday,Orma
54015|25019304388 251111325334164 2521185 26617|Bickmore,Bomont,Clay,Dille,Glen,Indore,Ivydale,Lizemores,Maysel,Nebo,Procious,Wallback,Widen
54017|26339 264113656|Center Point,New Milton,Smithburg,West Union
54019|2500231364057598590 25115181936395261738586 25812313337404654556264666879 259010407173638427686 2668090|Alloy,Ansted,Boomer,Cannelton,Charlton Heights,Danese,Deep Water,Dixie,Dothan,Edmond,Fayetteville,Gauley Bridge,Glen Ferris,Glen Jean,Hico,Hilltop,Kanawha Falls,Kimberly,Kincaid,Lansing,Layland,Lochgelly,Lookout,Meadow Bridge,Minden,Montgomery,Mount Carbon,Mount Olive,Nallen,Oak Hill,Page,Pax,Powellton,Prince,Robson,Scarbro,Smithers,Spring Dale,Swiss,Thurmond,Victor,Winona
54021|25267 263425184 2643043 2661138|Cedarville,Coxs Mills,Glenville,Linn,Normantown,Sand Fork,Shock,Troy
54023|26707203139 268334755|Bayard,Cabins,Gormania,Lahmansville,Maysville,Mount Storm,Petersburg
54025|249010210162531384357616670778691 2595862728184|White Sulphur Springs*2,Alderson,Asbury,Caldwell,Charmco,Crawley,Fairlea,Frankford,Grassy Meadows,Leslie,Lewisburg,Maxwelton,Quinwood,Rainelle,Renick,Ronceverte,Rupert,Smoot,Williamsburg
54027|25431343744 26704111422576163 2680817235265|Augusta,Bloomery,Capon Bridge,Capon Springs,Delray,Green Spring,High View,Levels,Paw Paw,Points,Purgitsville,Romney,Shanks,Slanesville,Springfield,Yellow Spring
54029|2603447505662|Chester,New Cumberland,New Manchester,Newell,Weirton
54031|26755 2680110121836384551|Baker,Fisher,Lost City,Mathias,Milam,Moorefield,Old Fields,Rio,Wardensville
54033|26301020623306166698586 26404082226313848516163 26568|Clarksburg*3,Anmoore,Bridgeport,Enterprise,Gypsy,Haywood,Hepzibah,Lost Creek,Lumberport,Meadowbrook,Mount Clare,Reynoldsville,Salem,Shinnston,Spelter,Wallace,West Milford,Wilsonburg,Wyatt
54035|2523139414445485262647175 26164|Advent,Cottageville,Evans,Gay,Given,Kenna,Le Roy,Millwood,Mount Alto,Ravenswood,Ripley,Sandyville
54037|2541014232530323841424346|Bakerton,Charles Town,Halltown,Harpers Ferry,Kearneysville,Millville,Ranson,Rippon,Shenandoah Junction,Shepherdstown,Summit Point
54039|250152526353945546164677175798386 25102030710122632344356606277 252010214 2530102030405060911121314151720212223242526272829303132333435363738395056575860616264657587899296|Charleston*45,South Charleston*2,Belle,Blount,Blue Creek,Cabin Creek,Cedar Grove,Clendenin,Dawes,Drybranch,Dunbar,East Bank,Elkview,Eskdale,Falling Rock,Gallagher,Glasgow,Handley,Hansford,Hernshaw,Hugheston,Institute,London,Mammoth,Miami,Nitro,Pinch,Pond Gap,Pratt,Saint Albans,Tad,Tornado,Winifrede
54041|26321387278 264124752|Alum Bridge,Camden,Horner,Jane Lew,Orlando,Walkersville,Weston
54043|25003 2550106212324404457646567717273|Alkol,Alum Creek,Branchland,Griffithsville,Hamlin,Harts,Midkiff,Myra,Ranger,Sod,Spurlockville,Sumerco,West Hamlin,Woodville,Yawkey
54045|250224776 2512183 255050847 256010607111214172425283032343537383944464749525354|Accoville,Amherstdale,Big Creek,Blair,Bruno,Chapmanville,Chauncey,Clothier,Cora,Davin,Ethel,Henlawson,Holden,Kistler,Lake,Logan,Lorado,Lyburn,Mallory,Man,Mount Gay,Omar,Peach Creek,Pecks Mill,Sarah Ann,Sharples,Stollings,Switzer,Verdunville,Whitman,Wilkinson,Yolyn
54047|248010811131516172628293031364243444850535561626668717273787981848788929495|Anawalt,Avondale,Bartley,Berwind,Big Sandy,Bradshaw,Cucumber,Davy,Eckman,Elbert,Elkhorn,Gary,Hemphill,Hensley,Iaeger,Jenkinjones,Jolo,Kimball,Kyle,Maybeury,Mohawk,Newhall,Northfork,Pageton,Panther,Paynesville,Premier,Raysal,Roderfield,Squire,Switchback,Thorpe,War,Warriormine,Welch,Wilcoe
54049|2655455596063667172747678828586878891|Fairmont*2,Barrackville,Baxter,Carolina,Colfax,Farmington,Four States,Grant Town,Idamay,Kingmont,Mannington,Metz,Montana Mines,Rachel,Rivesville,Worthington
54051|2603133363839404155|Benwood,Cameron,Dallas,Glen Dale,Glen Easton,Mcmechen,Moundsville,Proctor
54053|251062387 2524753606587 25502031550|Apple Grove,Ashton,Gallipolis Ferry,Hartford,Henderson,Leon,Letart,Mason,New Haven,Point Pleasant,Southside,West Columbia
54055|24701121415242931323336373839404751 2582041 2592271|Princeton*2,Athens,Beeson,Bluefield,Bramwell,Camp Creek,Flat Top,Freeman,Hiawatha,Kegley,Kellysville,Lashmeet,Lerona,Matoaka,Montcalm,Nemours,Rock,Spanishburg,Wolfe
54057|2671017192643505367|Burlington,Elk Garden,Fort Ashby,Keyser,New Creek,Piedmont,Ridgeley,Wiley Ford
54059|2484651 256082150516165666770717274767885868890919296|Baisden,Borderland,Breeden,Chattaroy,Delbarton,Dingess,Edgarton,Gilbert,Isaban,Justice,Kermit,Lenore,Matewan,Naugatuck,Newtown,North Matewan,Ragland,Rawl,Red Jacket,Varney,Verner,Wharncliffe,Williamson
54061|2650102040506070821273134414344467090|Morgantown*7,Blacksville,Cassville,Dellslow,Fairview,Granville,Maidsville,Osage,Pentress,Pursglove,Wana
54063|2491841455163747683848593|Ballard,Gap Mills,Greenville,Lindside,Peterstown,Secondcreek,Sinks Grove,Union,Waiteville,Wayside,Wolfcreek
54065|2541122|Berkeley Springs,Great Cacapon
54067|262020561 2661051566062677175767879818491|Belva,Birch River,Calvin,Canvas,Craigsville,Drennen,Fenwick,Gilboa,Keslers Cross Lanes,Leivasy,Mount Lookout,Mount Nebo,Nettie,Pool,Richwood,Summersville,Tioga
54069|26003596074|Triadelphia,Valley Grove,West Liberty,Wheeling
54071|2680204071415668486|Brandywine,Circleville,Franklin,Onego,Riverton,Seneca Rocks,Sugar Grove,Upper Tract
54073|2613470|Belmont,Saint Marys
54075|2491520242734444654 262096491|Arbovale,Bartow,Buckeye,Cass,Dunmore,Durbin,Green Bank,Hillsboro,Marlinton,Slatyfork,Snowshoe
54077|26374 264102544 26519202425374247 267051664|Albright,Arthurdale,Aurora,Bretz,Bruceton Mills,Eglon,Independence,Kingwood,Masontown,Newburg,Reedsville,Rowlesburg,Terra Alta,Tunnelton
54079|25011337082 25109245968 25213 255266069|Bancroft,Buffalo,Eleanor,Fraziers Bottom,Hometown,Hurricane,Liberty,Poca,Red House,Scott Depot,Teays,Winfield
54081|250070844486062 251407480 2580102131718232527323639434449515357606571737880 2590206080911151819202126273289|Beckley*3,Arnett,Artie,Beaver,Bolt,Bradley,Clear Creek,Coal City,Colcord,Cool Ridge,Crab Orchard,Daniels,Dorothy,Dry Creek,Eccles,Fairdale,Ghent,Glen Daniel,Glen White,Harper,Helen,Josephine,Lanark,Lester,Mabscott,Mac Arthur,Midway,Mount Hope,Naoma,Odd,Piney View,Princewick,Prosperity,Raleigh,Rhodell,Rock Creek,Saxon,Shady Spring,Skelton,Slab Fork,Sophia,Stanaford,Surveyor,White Oak
54083|2622430364153545759687073767880828385939496|Beverly,Bowden,Coalton,Dailey,Elkins,Glady,Harman,Helvetia,Huttonsville,Kerens,Mabie,Mill Creek,Monterville,Montrose,Norton,Pickens,Selbyville,Valley Bend,Valley Head,Whitmer
54085|261486178 2632527374662 2641521|Auburn,Berea,Cairo,Ellenboro,Harrisville,Macfarlan,Pennsboro,Petroleum,Pullman,Smithville
54087|25005 25243515966707686|Amma,Gandeeville,Left Hand,Looneyville,Newton,Reedy,Spencer,Walton
54089|249356281 2595165666977787985|Elton,Forest Hill,Green Sulphur Springs,Hinton,Jumping Branch,Meadow Creek,Nimitz,Pence Springs,Pipestem,Sandstone,Talcott
54091|2634754 264243540|Flemington,Grafton,Rosemont,Simpson,Thornton
54093|26260636971878992|Davis,Dryfork,Hambleton,Hendricks,Parsons,Red Creek,Thomas
54095|261464975 26320 26434|Alma,Friendly,Middlebourne,Shirley,Sistersville
54097|262011018192829343767 26343|Adrian,Buckhannon,Crawford,Ellamore,French Creek,Frenchton,Kanawha Head,Lorentz,Rock Cave,Tallmansville
54099|2550711121417303435556270 2566999 25704|Ceredo,Crum,Dunlow,East Lynn,Fort Gay,Genoa,Kenova,Kiahsville,Lavalette,Prichard,Shoals,Wayne,Wilsondale
54101|262030608151722668898|Bergoo,Camden On Gauley,Cleveland,Cowen,Diana,Erbacon,Hacker Valley,Upperglade,Webster Springs
54103|26155596267 2634877 2641937 26561627581|Big Run,Burton,Folsom,Hundred,Jacksonburg,Littleton,New Martinsville,Paden City,Pine Grove,Porters Falls,Reader,Smithfield
54105|26138414360|Brohard,Creston,Elizabeth,Palestine
54107|26101020304050620213342506980818487|Parkersburg*5,Mineral Wells*3,Belleville,Davisville,Rockport,Vienna,Walker,Washington,Waverly,Williamstown
54109|247161926 2481822232734394547495457596067697074808298 258101126454870757682 25913162843|Allen Junction,Amigo,Brenton,Bud,Clear Fork,Coal Mountain,Corinne,Covel,Cyclone,Fanrock,Glen Fork,Glen Rogers,Hanover,Herndon,Ikes Fork,Itmann,Jesse,Kopperston,Lynco,Maben,Marianna,Matheny,Mc Graws,Mullens,New Richmond,North Spring,Oceana,Pineville,Ravencliff,Rock View,Sabine,Saulsville,Simon,Stephenson,Wyco,Wyoming
55001|5391027343652 54613|Adams,Arkdale,Dellwood,Friendship,Grand Marsh,Oxford
55003|54514172746 5480646505561|Ashland,Butternut,Clam Lake,Glidden,High Bridge,La Pointe,Marengo,Mellen,Odanah
55005|547283362 5480512131822262941576889|Almena,Barron,Barronett,Brill,Cameron,Chetek,Comstock,Cumberland,Dallas,Haugen,Mikana,Prairie Farm,Rice Lake,Turtle Lake
55007|5481416212732394447566591|Bayfield,Benoit,Cable,Cornucopia,Drummond,Grand View,Herbster,Iron River,Mason,Port Wing,Washburn
55009|541152655627380 5420829 543010203040506070811132444|Green Bay*12,De Pere,Denmark,Greenleaf,New Franken,Oneida,Pulaski,Suamico,Wrightstown
55011|546102229 547435556|Alma,Cochrane,Fountain City,Gilmanton,Mondovi,Nelson
55013|5483040457293|Danbury,Grantsburg,Hertel,Siren,Webster
55015|53014616288 5411023296069|New Holstein*2,Brillion,Chilton,Forest Junction,Hilbert,Potter,Sherwood,Stockbridge
55017|54724262729324548576874|Chippewa Falls*2,Bloomer,Boyd,Cadott,Cornell,Holcombe,Jim Falls,New Auburn,Stanley
55019|54405202122253637465660889398 5474671|Abbotsford,Chili,Colby,Curtiss,Dorchester,Granton,Greenwood,Humbird,Loyal,Neillsville,Owen,Thorp,Unity,Willard,Withee
55021|53555 539011123252832355455576069|Arlington,Cambria,Columbus,Doylestown,Fall River,Friesland,Lodi,Pardeeville,Portage,Poynette,Rio,Wyocena
55023|5382126 5462628314045545557|Eastman,Ferryville,Gays Mills,Lynxville,Mount Sterling,Prairie Du Chien,Seneca,Soldiers Grove,Steuben,Wauzeka
55025|5350815172123272829313258596062717275899093969798 53701030405060708111314151617181925264474777879828384858688899091929394|Madison*35,Sun Prairie*2,Belleville,Black Earth,Blue Mounds,Brooklyn,Cambridge,Cottage Grove,Cross Plains,Dane,Deerfield,Deforest,Marshall,Mazomanie,Mcfarland,Middleton,Morrisonville,Mount Horeb,Oregon,Stoughton,Verona,Waunakee,Windsor
55027|530030616323435394748505978919899 5355779 5391622335663|Randolph*2,Ashippun,Beaver Dam,Brownsville,Burnett,Clyman,Fox Lake,Horicon,Hustisford,Iron Ridge,Juneau,Lebanon,Lomira,Lowell,Mayville,Neosho,Reeseville,Rubicon,Theresa,Waupun,Woodland
55029|5420204091011121326343546|Baileys Harbor,Brussels,Egg Harbor,Ellison Bay,Ephraim,Fish Creek,Forestville,Maplewood,Sister Bay,Sturgeon Bay,Washington Island
55031|5482036384249546473748090|Brule,Foxboro,Gordon,Hawthorne,Lake Nebagamon,Maple,Poplar,Solon Springs,South Range,Superior,Wascott
55033|547253034353739495163646572|Boyceville,Colfax,Downing,Downsville,Eau Galle,Elk Mound,Knapp,Menomonie,Ridgeland,Rock Falls,Sand Creek,Wheeler
55035|5470102032022384142|Eau Claire*3,Altoona,Augusta,Eleva,Fairchild,Fall Creek
55037|5412021 54542|Fence,Florence,Long Lake
55039|530101949576579 5391931 54932353637717479|Fond Du Lac*3,Brandon,Campbellsport,Eden,Eldorado,Fairwater,Malone,Mount Calvary,Oakfield,Ripon,Rosendale,Saint Cloud,Van Dyne
55041|54103 54511204166|Argonne,Armstrong Creek,Crandon,Laona,Wabeno
55043|535546973 53801020405060708091011121316171820242527|Bagley,Beetown,Bloomington,Boscobel,Cassville,Cuba City,Dickeyville,Fennimore,Glen Haven,Hazel Green,Kieler,Lancaster,Livingston,Montfort,Mount Hope,Muscoda,Patch Grove,Platteville,Potosi,Sinsinawa,Stitzer,Woodman
55045|53502202250667074|Albany,Brodhead,Browntown,Juda,Monroe,Monticello,New Glarus
55047|53926394647 549234168|Berlin,Dalton,Green Lake,Kingston,Markesan,Marquette,Princeton
55049|53503060726333543445365808295|Dodgeville*2,Arena,Avoca,Barneveld,Cobb,Edmund,Highland,Hollandale,Linden,Mineral Point,Rewey,Ridgeway
55051|54525343647505965|Gile,Hurley,Iron Belt,Mercer,Montreal,Saxon,Upson
55053|54611153541424359 54754|Alma Center,Black River Falls,Hixton,Mather,Melrose,Merrillan,Millston,Taylor
55055|530363894 531375678 53538495194|Watertown*2,Fort Atkinson,Helenville,Ixonia,Jefferson,Johnson Creek,Lake Mills,Palmyra,Sullivan,Waterloo
55057|539294448506268 546183746|Camp Douglas,Elroy,Hustler,Lyndon Station,Mauston,Necedah,New Lisbon,Union Center,Wonewoc
55059|5310102040940414243445258596870717981929499|Kenosha*5,Silver Lake*2,Bassett,Benet Lake,Bristol,Camp Lake,New Munster,Pleasant Prairie,Powers Lake,Salem,Somers,Trevor,Twin Lakes,Wilmot,Woodworth
55061|54201051617|Algoma,Casco,Kewaunee,Luxemburg
55063|546010203143644505369|La Crosse*3,Bangor,Holmen,Mindoro,Onalaska,Rockland,West Salem
55065|5350410163041868799 53803|Argyle,Belmont,Benton,Blanchardville,Darlington,Gratiot,Shullsburg,South Wayne,Woodford
55067|54409182428306264658591|Antigo,Bryant,Deerbrook,Elcho,Elton,Pearson,Phlox,Pickerel,Summit Lake,White Lake
55069|54435425287 54532|Gleason,Heafford Junction,Irma,Merrill,Tomahawk
55071|530154263 54207141520212728303240414547|Manitowoc*2,Cleveland,Collins,Francis Creek,Kellnersville,Kiel,Maribel,Mishicot,Newton,Reedsville,Saint Nazianz,Tisch Mills,Two Rivers,Valders,Whitelaw
55073|544010203081117262729324048557174767984|Wausau*3,Aniwa,Athens,Brokaw,Edgar,Eland,Elderon,Galloway,Hatley,Marathon,Mosinee,Ringle,Rothschild,Schofield,Spencer,Stratford
55075|54102041214192543515657596177|Amberg,Athelstane,Coleman,Crivitz,Dunbar,Goodman,Marinette,Niagara,Pembine,Peshtigo,Porterfield,Pound,Wausaukee
55077|5392030495364 54960|Briggsville,Endeavor,Montello,Neshkoro,Packwaukee,Westfield
55078|5413550|Keshena,Neopit
55079|531102930325472 53201020304050607080910111213141516171819202122232425262728333435374459636768747888909395|Milwaukee*42,Cudahy,Franklin,Greendale,Hales Corners,Oak Creek,Saint Francis,South Milwaukee
55081|54619203848495660626670|Cashton,Cataract,Kendall,Norwalk,Oakdale,Sparta,Tomah,Tunnel City,Warrens,Wilton
55083|5410124383941495354717475|Abrams,Gillett,Lakewood,Lena,Little Suamico,Mountain,Oconto,Oconto Falls,Sobieski,Suring,Townsend
55085|54463 5450129313943486264|Harshaw,Hazelhurst,Lake Tomahawk,Mc Naughton,Minocqua,Pelican Lake,Rhinelander,Three Lakes,Tripoli
55087|541061330313640526570 54911121314151922314244|Appleton*6,Bear Creek,Black Creek,Combined Locks,Dale,Freedom,Greenville,Hortonville,Kaukauna,Kimberly,Little Chute,Nichols,Seymour,Shiocton
55089|5300412212474809297|Mequon*2,Belgium,Cedarburg,Fredonia,Grafton,Port Washington,Saukville
55091|54721365969|Arkansaw,Durand,Pepin,Stockholm
55093|540031011142122 5472340506167|Bay City,Beldenville,East Ellsworth,Ellsworth,Elmwood,Hager City,Maiden Rock,Plum City,Prescott,River Falls,Spring Valley
55095|5400104050609202426 5481024375358|Amery,Balsam Lake,Centuria,Clayton,Clear Lake,Cushing,Dresser,Frederic,Luck,Milltown,Osceola,Saint Croix Falls,Star Prairie
55097|54406072343586773818292 5490921|Stevens Point*3,Almond,Amherst,Amherst Junction,Bancroft,Custer,Junction City,Nelsonville,Plover,Rosholt
55099|54459 54513152437525556|Brantwood,Catawba,Fifield,Kennan,Ogema,Park Falls,Phillips,Prentice
55101|5310508263967778285 5340102030405060708|Racine*8,Burlington,Caledonia,Franksville,Kansasville,Rochester,Sturtevant,Union Grove,Waterford
55103|5351840568184 53924 54664|Blue River,Cazenovia,Gotham,Lone Rock,Richland Center,Sextonville,Viola
55105|535010511122534363742454647486376|Janesville*4,Beloit*2,Afton,Avalon,Clinton,Edgerton,Evansville,Footville,Hanover,Milton,Orfordville
55107|545263063 5473166 548194895|Bruce,Conrath,Glen Flora,Hawkins,Ladysmith,Sheldon,Tony,Weyerhaeuser
55109|5400207131516172325272882|Baldwin,Deer Park,Glenwood City,Hammond,Houlton,Hudson,New Richmond,Roberts,Somerset,Wilson,Woodville
55111|5356177788388 5391337404142435158596165|Reedsburg*2,Baraboo,Hillpoint,La Valle,Lake Delton,Lime Ridge,Loganville,Merrimac,North Freedom,Plain,Prairie Du Sac,Rock Springs,Sauk City,Spring Green,Wisconsin Dells
55113|5482834354362677696|Couderay,Edgewater,Exeland,Hayward,Ojibwa,Radisson,Stone Lake,Winter
55115|54107112728376682 5441416508699 549284878|Birnamwood,Bonduel,Bowler,Caroline,Cecil,Green Valley,Gresham,Krakow,Leopolis,Mattoon,Shawano,Tigerton,Tilleda,Wittenberg,Zachow
55117|53001111320232631447073758182838593|Sheboygan*3,Adell,Cascade,Cedar Grove,Elkhart Lake,Glenbeulah,Greenbush,Hingham,Kohler,Oostburg,Plymouth,Random Lake,Sheboygan Falls,Waldo
55119|5443334394751708090|Gilman,Hannibal,Jump River,Lublin,Medford,Rib Lake,Stetsonville,Westboro
55121|546121625273061 5474758607073|Arcadia,Blair,Dodge,Ettrick,Galesville,Independence,Osseo,Pigeon Falls,Strum,Trempealeau,Whitehall
55123|5462123243234395152586567|Chaseburg,Coon Valley,De Soto,Genoa,Hillsboro,La Farge,Ontario,Readstown,Stoddard,Viroqua,Westby
55125|545121921384045545758606168|Boulder Junction,Conover,Eagle River,Lac Du Flambeau,Land O Lakes,Manitowish Waters,Phelps,Presque Isle,Saint Germain,Sayner,Star Lake,Woodruff
55127|531141520212528384748577684909195 53585|Darien,Delavan,East Troy,Elkhorn,Fontana,Genoa City,Honey Creek,Lake Geneva,Lyons,Pell Lake,Sharon,Springfield,Walworth,Whitewater,Williams Bay,Zenda
55129|54801175970717588|Birchwood,Minong,Sarona,Shell Lake,Spooner,Springbrook,Trego
55131|530021722273337406076869095|West Bend*2,Allenton,Colgate,Germantown,Hartford,Hubertus,Jackson,Kewaskum,Newburg,Richfield,Slinger
55133|53005070818294546515256586466697289 531031819222746495051538386878889 53702|Waukesha*4,Brookfield*3,Menomonee Falls*2,New Berlin*2,Big Bend,Butler,Delafield,Dousman,Eagle,Elm Grove,Genesee Depot,Hartland,Lannon,Merton,Mukwonago,Muskego,Nashotah,North Lake,North Prairie,Oconomowoc,Okauchee,Pewaukee,Sussex,Wales
55135|549262933404546495061626977818390|Iola*2,Big Falls,Clintonville,Embarrass,Fremont,King,Manawa,Marion,New London,Ogdensburg,Readfield,Scandinavia,Waupaca,Weyauwega
55137|549304365666770768284|Coloma,Hancock,Pine River,Plainfield,Poy Sippi,Redgranite,Saxeville,Wautoma,Wild Rose
55139|54901020304062734475256576364808586|Oshkosh*5,Neenah*2,Butte Des Morts,Eureka,Larsen,Menasha,Omro,Pickett,Waukau,Winnebago,Winneconne
55141|54404101213154149545766697275899495|Marshfield*3,Wisconsin Rapids*2,Arpin,Auburndale,Babcock,Blenker,Hewitt,Milladore,Nekoosa,Pittsville,Port Edwards,Rudolph,Vesper
56001|8205152555863707172738384|Laramie*4,Bosler,Buford,Centennial,Garrett,Jelm,Rock River,Tie Siding
56003|82410111220212223262831323441|Basin,Burlington,Byron,Cowley,Deaver,Emblem,Frannie,Greybull,Hyattville,Lovell,Manderson,Otto,Shell
56005|82716171825273132|Gillette*3,Recluse,Rozet,Weston,Wright
56007|8230121232425272931323435 82615|Baggs,Dixon,Elk Mountain,Encampment,Hanna,Medicine Bow,Rawlins,Saratoga,Savery,Shirley Basin,Sinclair,Walcott
56009|8222429 8263337|Douglas,Glenrock,Lost Springs,Shawnee
56011|82710111214202129|Aladdin,Alva,Beulah,Devils Tower,Hulett,Moorcroft,Sundance
56013|82310 82501101213141516202324 8264249|Arapahoe,Crowheart,Dubois,Fort Washakie,Hudson,Jeffrey City,Kinnear,Lander,Lysite,Pavillion,Riverton,Saint Stephens,Shoshoni
56015|822121718192123404344|Fort Laramie,Hawk Springs,Huntley,Jay Em,Lagrange,Lingle,Torrington,Veteran,Yoder
56017|8243043|Kirby,Thermopolis
56019|8263940 8283440|Buffalo,Kaycee,Linch,Saddlestring
56021|8200102030506070809105053545960618182|Cheyenne*8,Albin,Burns,Carpenter,Fe Warren AFB,Granite Canon,Hillsdale,Horse Creek,Meriden,Pine Bluffs
56023|83101101112141618192021222324262728|Afton,Alpine,Auburn,Bedford,Cokeville,Diamondville,Etna,Fairview,Freedom,Frontier,Grover,Kemmerer,La Barge,Opal,Smoot,Thayne
56025|8260102040509203035363843444648|Casper*5,Alcova,Arminto,Edgerton,Evansville,Hiland,Midwest,Mills,Natrona,Powder River
56027|82222252742|Lance Creek,Lusk,Manville,Van Tassell
56029|82190 8241433354050|Cody,Meeteetse,Powell,Ralston,Wapiti,Yellowstone National Park
56031|8220110131415|Chugwater,Glendo,Guernsey,Hartville,Wheatland
56033|828013132333536373839424445|Arvada,Banner,Big Horn,Clearmont,Dayton,Leiter,Parkman,Ranchester,Sheridan,Story,Wolf,Wyarno
56035|82922232541 8311315|Big Piney,Bondurant,Boulder,Cora,Daniel,Pinedale
56037|8232236 82901022932343538424345|Rock Springs*2,Bairoil,Farson,Granger,Green River,Little America,Mc Kinnon,Point Of Rocks,Reliance,Superior,Wamsutter
56039|83001021112131425 83414|Jackson*2,Alta,Kelly,Moose,Moran,Teton Village,Wilson
56041|82930313336373944|Evanston*2,Fort Bridger,Lonetree,Lyman,Mountain View,Robertson
56043|8240142|Ten Sleep,Worland
56045|82701152330|Four Corners,Newcastle,Osage,Upton
`;
