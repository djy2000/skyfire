
'use strict';
(()=>{
const web=true;
const speechLevels={"duel01": "01367ab952028bb8204bb43bfbec8999a6441005fbb428eb316ec41038fdccacfe96fffc58eacbbc9babaa8420000", "duel03": "0038acdd956be548bbccbd668d7205bda36bb937effffb3100", "duel05": "0136a732139dacd6459a89db431599378641135faa8b76ff94318bbcde7489afbff8631000", "duel07": "015aca53100000000027dfecdffea532257afb842128bb7774abefa69738864210000", "duel09": "039deedf921019eeb20007a87db64125dbadeea400003bea118c7310004ee95fefffecfcdc97100", "duel11": "0359b996200566efffd4110015adda1000002aea248300004b721110006c900dffb94320", "duel13": "0136898a944221016bdcffeefc55333bded965663432217823234cfefb789b9743221000", "duel15": "0035656532115ba8c76654221106fa66efff8754207acca58f565348dc78eb6433200000", "duel17": "01589853226ba421017dffed7aba52cc832002ffb63100ceefd6420000036a8621100000", "duel19": "00266542124ada69a732027ca632036887854bffeeeffdefbb9642100000000000", "duel21": "001865cffa3387631001378852167446cde522bfacf8311adcafeeebc852110000", "duel23": "0037bdb6457311146deeff99a68dfffbb5218de7310025bb9bc9abbd631000", "duel29": "01b7752115dfbfeb4332000000001898621117df864210019dcfe77ffcce6632220000000", "duel31": "0049ab55a8675fe645a844cf43378cffff944217932228bca231145cba87788978787757211000", "duel33": "01579b9bfd57438d9ee55eeffeba7432106828933224afeb76428d8adfeb987432110000", "duel35": "01bc76fa46420048aabaa9863321000000000048fd6653786343aecbfea7745fff7bcba97542100", "duel37": "016379cffa9bf79f875dfd865377589659abca98536eee6fee875ed9bca988b9a86422211000", "duel39": "03cb7999778bddded9543338bddffe96543259b9647cffee8654221000", "n7boss0": "0001468edbee4216ed7531365789676321004797bdda7657444447fe25777520028fe2000afffccffeeeada85321000000", "n7boss1": "00028723226cd800000005aeef989bdb776ba22aa51369a9986332100000000000004beeedbdfdbada72affffffe753100000", "n7boss2": "000148610110147bffffd98653310000000012568cbbb96cc89ba10000005cfffe3005ba10049960352034686443000000", "n7boss3": "000135a93000000167669baa7200124554322221000000000000005beeecd5400049dbff720007dfffff810000000000000", "n7boss4": "000134445557deedbbe915f9116cdcf8155456dd65642100000001afff50002bf91015fb34adbaaabcaa854442100000", "n7boss5": "0001479dfd5201aa751034acdcc52017db31128a6599200588998874211000000013456788885335fffffeeffeedb732100000", "n7boss6": "0001469cbdee630001249abbbaaa98400004dfb3000009fffffcda3bb7108bb799fc512aa998200003ceeb400000000000", "n7lords0": "00049a6007a5245dffdeb871167a99aa45400000000003afffff6229aa500000003669bbcc9cc988dbceeecccdb634300000", "n7lords1": "0002bfdaaa9200028b9cbbbcdccc94211298512468a899897555789aa21110039981000017cec425ffefffffeec5000100000", "n7lords2": "000248bacdb9448cd830148aee8229dc8763100026bb5006bda2000127bffc3138cec7310049cffffffeeddedcb94100110000", "n7alien0": "00000000000025784000146521398878bb9567777874aca98642000000000000002f95558ffdbeeeefd717ec28ffffc768730000000000", "n7alien3": "0001137ab921000004affebb44220000000000047aaa9310014adea58888766554335aba73affffffecb99876555432111100000"};
const references={"roofs": ["square", "horse", "cardB5"], "strathMap": ["strath"], "science": ["cardA1", "cardA2", "scienceCentre"], "museum": ["cardA3", "tallship"], "hospital": ["cardA0"], "clyde": ["crane", "armadillo"], "cluthaQuay": ["clutha", "clydeStreet"], "gardenMap": ["garden"], "valley": ["kelvin", "uni"], "festival": ["gart", "cardA4"], "pool": ["cardA5"], "west": ["ashton", "oran"], "byresRow": ["byres"], "stadia": ["celtic"], "ibroxMap": ["ibrox"], "hampdenMap": ["hampden"], "underground": ["cardA8"], "tunnel": ["cardA8"], "corners": ["cardB3", "cardB4"], "enochMap": ["stEnoch"], "quay": ["kingston", "anderston", "crane", "armadillo"], "midnight": ["squintySky", "kingston"], "barras": ["cardB6"], "gallowgateMap": ["green"], "carnival": ["cardA6", "cardA7"], "hall": ["cardA6"], "stations": ["cardB0"], "streetMap": ["cardB1"], "busMap": ["cardB2"], "crossing": ["bridgeB", "bridgeA", "forth"], "firth": ["forth"], "gigs": ["cardC0", "cardB7", "cardC1"], "clubs": ["garage", "cardC3"], "subclub": ["cardC7", "cardC6"], "hayMap": ["haymarket"], "capital": ["waverley", "princes"], "storm": ["cardB5"], "old95": ["cardB3"], "savoy95": ["cardB4"], "night0": ["site66"], "clydeSide": ["site67", "site68"], "map1": ["site67", "site68"], "night1": ["site67", "site68"], "night2": ["site69", "site70"], "map3": ["site71"], "night3": ["site71"], "night4": ["site72"], "night5": ["site73"], "map6": ["site74", "site75"], "night6": ["site74", "site75"], "night21": ["site76"], "map21": ["site76"], "map7": ["site77"], "night7": ["site77"], "night8": ["site78"], "wheatsheaf": ["site79"], "shops72": ["site80"], "bakery72": ["site81"], "night9": ["site82"], "rambler": ["site83"], "houses72": ["site84"], "torranceInn": ["site85"], "kirkyHall": ["site86"], "kirkyCanal": ["site87"], "briggsCross": ["site88"], "briggsTriangle": ["site89"], "map10": ["site90"], "night20": ["site90"], "night10": ["site90"], "night13": ["site91"], "map14": ["site92", "site93"], "night14": ["site92", "site93"], "night15": ["site94"], "night16": ["site95"], "night17": ["site96"], "night18": ["site97"], "night19": ["site98"], "night11": ["site99"], "night12": ["site100"], "kirkyClock": ["site101", "site102"], "kirkyPuffer": ["site103", "site104"], "kirkyShops": ["site105"], "kirkyNonnas": ["site106"], "kirkyBridges": ["site107", "site108"], "kirkyFort": ["site109"], "briggsQuins": ["site110"], "briggsManor": ["site111"], "briggsLibrary": ["site112"], "briggsTunnel": ["site113"], "briggsStation": ["site114"], "briggsRetail": ["site115", "site116"], "briggsMarket": ["site117"], "briggsDrome": ["site118"], "wall01": ["mural1"], "wall02": ["mural2"], "wall03": ["mural3"], "wall04": ["mural4"], "wall05": ["mural5"], "wall06": ["mural6"], "wall07": ["mural7"], "wall08": ["mural8"], "wall09": ["mural9"], "wall10": ["mural10"], "wall11": ["mural11"], "wall12": ["mural12"], "wall13": ["mural13"], "wall14": ["mural14"], "wall15": ["mural15"], "wall16": ["mural16"], "wall17": ["mural17"], "wall18": ["mural18"], "wall19": ["mural19"], "wall20": ["mural20"], "wall21": ["mural21"], "wall22": ["mural22"], "wall23": ["mural23"], "wall24": ["mural24"], "wall25": ["mural25"], "wall26": ["mural26"], "wall27": ["mural27"], "wall28": ["mural28"], "wall29": ["mural29"], "wall30": ["mural30"], "fallShoe": ["pubShoe"], "fallWaxy": ["pubWaxy"], "fallQueen": ["pubQueen"], "fallCount": ["pubCount"], "fallNorth": ["pubNorth"], "fallSouth": ["pubSouth"]};
const gameFonts={"Mono": "assets/f98ada968dc3b6b2c08d3f5c.ttf", "Barlow": "assets/53550669f93c07de6221e051.ttf"};
const photos={"square": {"title": "00 104 0403 Glasgow - Rathaus.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:00_104_0403_Glasgow_-_Rathaus.jpg", "author": "W. Bulach", "label": "George Square"}, "horse": {"title": "Glasgow City Chambers Exterior.jpg", "license": "CC0", "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "url": "https://commons.wikimedia.org/wiki/File:Glasgow_City_Chambers_Exterior.jpg", "author": "Michael D Beckwith", "label": "Glasgow City Chambers"}, "monument": {"title": "Duke of Wellington coned statue Glasgow.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:Duke_of_Wellington_coned_statue_Glasgow.jpg", "author": "Germanlphoto", "label": "Duke of Wellington"}, "strath": {"title": "Castle Street, Barony Parish Church, Church Hall.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:Castle_Street,_Barony_Parish_Church,_Church_Hall.jpg", "author": "Drkirstyross", "label": "University of Strathclyde"}, "cardA1": {"title": "Glasgow Science Centre and The Glasgow Tower - geograph.org.uk - 1944933.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "url": "https://commons.wikimedia.org/wiki/File:Glasgow_Science_Centre_and_The_Glasgow_Tower_-_geograph.org.uk_-_1944933.jpg", "author": "Stevie Spiers", "label": "Glasgow Science Centre"}, "cardA2": {"title": "Glasgow Tower, October 2023.jpg", "license": "CC0", "licenseUrl": "http://creativecommons.org/publicdomain/zero/1.0/deed.en", "url": "https://commons.wikimedia.org/wiki/File:Glasgow_Tower,_October_2023.jpg", "author": "Goodreg3", "label": "Glasgow Tower"}, "cardA3": {"title": "Riverside Museum Glasgow EC2018.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:Riverside_Museum_Glasgow_EC2018.jpg", "author": "Cutkiller2018", "label": "Riverside Museum"}, "tallship": {"title": "The Glenlee Tallship berthed at the Riverside Museum, Glasgow.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:The_Glenlee_Tallship_berthed_at_the_Riverside_Museum,_Glasgow.jpg", "author": "Rosser1954", "label": "The Tall Ship"}, "cardA0": {"title": "Stobhill Hospital - Clock Tower - geograph.org.uk - 2141891.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "url": "https://commons.wikimedia.org/wiki/File:Stobhill_Hospital_-_Clock_Tower_-_geograph.org.uk_-_2141891.jpg", "author": "G Laird", "label": "Stobhill Hospital"}, "crane": {"title": "Finnieston Crane.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "url": "https://commons.wikimedia.org/wiki/File:Finnieston_Crane.jpg", "author": "Thomas Nugent", "label": "Finnieston Crane"}, "armadillo": {"title": "The Armadillo, Glasgow - geograph.org.uk - 6725740.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "url": "https://commons.wikimedia.org/wiki/File:The_Armadillo,_Glasgow_-_geograph.org.uk_-_6725740.jpg", "author": "Thomas Nugent", "label": "SEC Armadillo"}, "clutha": {"title": "The Clutha Bar - geograph.org.uk - 4644842.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://commons.wikimedia.org/wiki/File:The_Clutha_Bar_-_geograph.org.uk_-_4644842.jpg", "author": "Thomas Nugent", "label": "Clutha Vaults"}, "green": {"title": "Glasgow Green, Nelson Monument.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:Glasgow_Green,_Nelson_Monument.jpg", "author": "dave souza", "label": "Glasgow Green"}, "garden": {"title": "Kibble Palace Botanic Gardens Glasgow.jpg", "license": "Public domain", "licenseUrl": "https://commons.wikimedia.org/wiki/File:Kibble_Palace_Botanic_Gardens_Glasgow.jpg#Licensing", "url": "https://commons.wikimedia.org/wiki/File:Kibble_Palace_Botanic_Gardens_Glasgow.jpg", "author": "C.Dev", "label": "Botanic Gardens"}, "uni": {"title": "University of Glasgow Main Building 01.JPG", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:University_of_Glasgow_Main_Building_01.JPG", "author": "MSeses", "label": "University of Glasgow"}, "kelvin": {"title": "Kelvingrove Art Gallery and Museum - aerial - 2025-04-17.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:Kelvingrove_Art_Gallery_and_Museum_-_aerial_-_2025-04-17.jpg", "author": "\u745e\u4e3d\u6c5f\u7684\u6cb3\u6c34", "label": "Kelvingrove Art Gallery"}, "gart": {"title": "Glasgow Garden Festival panorama.jpg", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0", "url": "https://commons.wikimedia.org/wiki/File:Glasgow_Garden_Festival_panorama.jpg", "author": "Jim McDougall from Glasgow, Scotland. Images composited in Photoshop by Yottanesia.", "label": "Garden Festival 1988"}, "cardA4": {"title": "Coca Cola Roller Coaster, Glasgow Garden Festival, 1.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:Coca_Cola_Roller_Coaster,_Glasgow_Garden_Festival,_1.jpg", "author": "LornaMCampbell", "label": "Garden Festival ride"}, "cardA5": {"title": "The Time Capsule, Coatbridge - geograph.org.uk - 21328.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "url": "https://commons.wikimedia.org/wiki/File:The_Time_Capsule,_Coatbridge_-_geograph.org.uk_-_21328.jpg", "author": "Gordon McKinlay", "label": "The Time Capsule"}, "ashton": {"title": "AshtonLaneGlasgow.JPG", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "url": "https://commons.wikimedia.org/wiki/File:AshtonLaneGlasgow.JPG", "author": "GeorgeRob", "label": "Ashton Lane"}, "oran": {"title": "The Oran Mor - geograph.org.uk - 740741.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://commons.wikimedia.org/wiki/File:The_Oran_Mor_-_geograph.org.uk_-_740741.jpg", "author": "Lynn M Reid", "label": "\u00d2ran M\u00f3r"}, "garage": {"title": "Glasgow, The Garage nightclub - geograph.org.uk - 2091651.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://commons.wikimedia.org/wiki/File:Glasgow%2C_The_Garage_nightclub_-_geograph.org.uk_-_2091651.jpg", "author": "Chris Downer", "label": "The Garage"}, "byres": {"title": "Byres Road in Glasgow's West End, Scotland, UK.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:Byres_Road_in_Glasgow%27s_West_End,_Scotland,_UK.jpg", "author": "Osama Shukir Muhammed Amin FRCP(Glasg)", "label": "Byres Road"}, "celtic": {"title": "Celtic Park during an Old Firm derby between Celtic FC and Rangers FC.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:Celtic_Park_during_an_Old_Firm_derby_between_Celtic_FC_and_Rangers_FC.jpg", "author": "Vincenzo.togni", "label": "Celtic Park"}, "ibrox": {"title": "Ibrox Stadium, Rangers FC (cropped).jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:Ibrox_Stadium,_Rangers_FC_(cropped).jpg", "author": "Lesterhobbes764", "label": "Ibrox Stadium"}, "hampden": {"title": "Barclay's Hampden.jpg", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0", "url": "https://commons.wikimedia.org/wiki/File:Barclay%27s_Hampden.jpg", "author": "Goodreg3", "label": "Hampden Park"}, "cardA8": {"title": "Subway train at Buchanan Street, Glasgow - DSC06202.JPG", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0", "url": "https://commons.wikimedia.org/wiki/File:Subway_train_at_Buchanan_Street,_Glasgow_-_DSC06202.JPG", "author": "Rept0n1x", "label": "Glasgow Subway"}, "govan": {"title": "Govan Subway Station, Glasgow - geograph.org.uk - 7260464.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "url": "https://commons.wikimedia.org/wiki/File:Govan_Subway_Station,_Glasgow_-_geograph.org.uk_-_7260464.jpg", "author": "habiloid", "label": "Govan Subway"}, "partick": {"title": "Partick Station Entrance Feb 2023.png", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:Partick_Station_Entrance_Feb_2023.png", "author": "Radeen Moncrieffe", "label": "Partick Station"}, "stEnoch": {"title": "St Enoch subway station entrance September 2022.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:St_Enoch_subway_station_entrance_September_2022.jpg", "author": "Nick-D", "label": "St Enoch"}, "cardB3": {"title": "Christmas day 2020 in Glasgow (50758823902).jpg", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0", "url": "https://commons.wikimedia.org/wiki/File:Christmas_day_2020_in_Glasgow_(50758823902).jpg", "author": "Daniel from Glasgow, United Kingdom", "label": "Four Corners"}, "cardB4": {"title": "140-160 Sauchiehall Street, Savoy Centre.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:140-160_Sauchiehall_Street,_Savoy_Centre.jpg", "author": "Stinglehammer", "label": "Savoy Centre"}, "o2": {"title": "121 Eglinton Street, Bedford Social Club 01.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:121_Eglinton_Street,_Bedford_Social_Club_01.jpg", "author": "Stinglehammer", "label": "O2 Academy"}, "pub1": {"title": "The Horseshoe, Drury Street, Glasgow (geograph 7570087).jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "url": "https://commons.wikimedia.org/wiki/File:The_Horseshoe,_Drury_Street,_Glasgow_(geograph_7570087).jpg", "author": "habiloid", "label": "The Horseshoe Bar"}, "kingston": {"title": "Wfm kingston bridge.jpg", "license": "CC BY-SA 3.0", "licenseUrl": "http://creativecommons.org/licenses/by-sa/3.0/", "url": "https://commons.wikimedia.org/wiki/File:Wfm_kingston_bridge.jpg", "author": "Finlay McWalter", "label": "Kingston Bridge"}, "squintySky": {"title": "Squinty Bridge (Clyde Arc).jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:Squinty_Bridge_(Clyde_Arc).jpg", "author": "Clydiee", "label": "Clyde Arc"}, "cardB6": {"title": "The Barrowlands.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://commons.wikimedia.org/wiki/File:The_Barrowlands.jpg", "author": "Rob Sinclair", "label": "Barrowland Ballroom"}, "cardA6": {"title": "Kelvin Hall Glasgow (6056655822).jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "url": "https://commons.wikimedia.org/wiki/File:Kelvin_Hall_Glasgow_(6056655822).jpg", "author": "dun_deagh", "label": "Kelvin Hall"}, "cardA7": {"title": "Entrance to the SEC Centre (geograph 5692529).jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "url": "https://commons.wikimedia.org/wiki/File:Entrance_to_the_SEC_Centre_(geograph_5692529).jpg", "author": "Richard Sutcliffe", "label": "SECC"}, "cardB0": {"title": "Glasgow Central railway station - aerial - 2025-04-17 04.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:Glasgow_Central_railway_station_-_aerial_-_2025-04-17_04.jpg", "author": "\u745e\u4e3d\u6c5f\u7684\u6cb3\u6c34", "label": "Glasgow Central"}, "cardB1": {"title": "2025 at Glasgow Queen Street station - exterior.JPG", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:2025_at_Glasgow_Queen_Street_station_-_exterior.JPG", "author": "Geof Sheppard", "label": "Queen Street Station"}, "cardB2": {"title": "Glasgow seen from St Andrew House 2006 - Buchanan Bus Station (cropped).jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "url": "https://commons.wikimedia.org/wiki/File:Glasgow_seen_from_St_Andrew_House_2006_-_Buchanan_Bus_Station_(cropped).jpg", "author": "Ross Little", "label": "Buchanan Bus Station"}, "bridgeB": {"title": "Queensferry Crossing - geograph.org.uk - 5701326.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "url": "https://commons.wikimedia.org/wiki/File:Queensferry_Crossing_-_geograph.org.uk_-_5701326.jpg", "author": "Greg Fitchett", "label": "Queensferry Crossing"}, "bridgeA": {"title": "The Forth Road Bridge (40863936623).jpg", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0", "url": "https://commons.wikimedia.org/wiki/File:The_Forth_Road_Bridge_(40863936623).jpg", "author": "Mike McBey", "label": "Forth Road Bridge"}, "forth": {"title": "Forthrailbridgefromsouthqueensferry.jpg", "license": "CC BY-SA 3.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/", "url": "https://commons.wikimedia.org/wiki/File:Forthrailbridgefromsouthqueensferry.jpg", "author": "George Gastin", "label": "Forth Rail Bridge"}, "cardC0": {"title": "The Arches Glasgow 22.jpg", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0/", "url": "https://commons.wikimedia.org/wiki/File:The_Arches_Glasgow_22.jpg", "author": "TheArches", "label": "The Arches"}, "cardC1": {"title": "Glasgow Cathouse.jpg", "license": "CC BY 4.0", "licenseUrl": "https://creativecommons.org/licenses/by/4.0/", "url": "https://commons.wikimedia.org/wiki/File:Glasgow_Cathouse.jpg", "author": "Kirsty S. Ross", "label": "The Cathouse"}, "cardB7": {"title": "King Tut's Wah Wah Hut 1.jpg", "license": "Public domain", "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-user", "url": "https://commons.wikimedia.org/wiki/File:King_Tut%27s_Wah_Wah_Hut_1.jpg", "author": "Stuart1000", "label": "King Tut\u2019s Wah Wah Hut"}, "cardC3": {"title": "Queen Street - geograph.org.uk - 727334.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://commons.wikimedia.org/wiki/File:Queen_Street_-_geograph.org.uk_-_727334.jpg", "author": "Thomas Nugent", "label": "Archaos"}, "cardC6": {"title": "Elgin Place Congregational Church, Glasgow.jpeg", "license": "Public domain", "licenseUrl": "https://commons.wikimedia.org/wiki/Template:PD-US", "url": "https://commons.wikimedia.org/wiki/File:Elgin_Place_Congregational_Church%2C_Glasgow.jpeg", "author": "Thomas Annan, circa 1880", "label": "The Shack site, c. 1880"}, "cardC7": {"title": "140-160 Sauchiehall Street, Savoy Centre.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "url": "https://commons.wikimedia.org/wiki/File:140-160_Sauchiehall_Street%2C_Savoy_Centre.jpg", "author": "Stinglehammer", "label": "Savoy Centre entrance"}, "haymarket": {"title": "New entrance to Haymarket station, Edinburgh.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "url": "https://commons.wikimedia.org/wiki/File:New_entrance_to_Haymarket_station,_Edinburgh.jpg", "author": "M J Richardson", "label": "Haymarket"}, "princes": {"title": "Princes Street - aerial - 2025-04-19.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:Princes_Street_-_aerial_-_2025-04-19.jpg", "author": "\u745e\u4e3d\u6c5f\u7684\u6cb3\u6c34", "label": "Princes Street"}, "waverley": {"title": "Edinburgh Waverley railway station - aerial - 2025-04-19 01.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:Edinburgh_Waverley_railway_station_-_aerial_-_2025-04-19_01.jpg", "author": "\u745e\u4e3d\u6c5f\u7684\u6cb3\u6c34", "label": "Waverley Station"}, "pub2": {"title": "The Pot Still - geograph.org.uk - 8368954.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "url": "https://commons.wikimedia.org/wiki/File:The_Pot_Still_-_geograph.org.uk_-_8368954.jpg", "author": "Richard Sutcliffe", "label": "The Pot Still"}, "pub3": {"title": "Glasgow City - The Laurieston Bar, 58 Bridge Street And 2 And 4 Nelson Street - 20231202154311.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:Glasgow_City_-_The_Laurieston_Bar,_58_Bridge_Street_And_2_And_4_Nelson_Street_-_20231202154311.jpg", "author": "Crowsus", "label": "The Laurieston"}, "cardB5": {"title": "George Square, Glasgow, Christmas.JPG", "license": "CC BY 3.0", "licenseUrl": "https://creativecommons.org/licenses/by/3.0", "url": "https://commons.wikimedia.org/wiki/File:George_Square,_Glasgow,_Christmas.JPG", "author": "Archibald99", "label": "Christmas lights"}, "glasgow": {"title": "Glasgow - aerial - 2025-04-17 14.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0", "url": "https://commons.wikimedia.org/wiki/File:Glasgow_-_aerial_-_2025-04-17_14.jpg", "author": "\u745e\u4e3d\u6c5f\u7684\u6cb3\u6c34", "label": "Glasgow from above"}, "riverView": {"title": "A Tuesday evening walk in Glasgow (50346266487).jpg", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0", "url": "https://commons.wikimedia.org/wiki/File:A_Tuesday_evening_walk_in_Glasgow_(50346266487).jpg", "author": "Daniel from Glasgow, United Kingdom", "label": "The Clyde"}, "riverEvening": {"title": "A Tuesday evening walk in Glasgow (50345411428).jpg", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0", "url": "https://commons.wikimedia.org/wiki/File:A_Tuesday_evening_walk_in_Glasgow_(50345411428).jpg", "author": "Daniel from Glasgow, United Kingdom", "label": "The Clyde"}, "dawn": {"title": "Dawn over Glasgow (48659596342).jpg", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0", "url": "https://commons.wikimedia.org/wiki/File:Dawn_over_Glasgow_(48659596342).jpg", "author": "Ian Dick from Glasgow, UK", "label": "Glasgow at dawn"}, "scienceCentre": {"title": "Glasgow Science Centre (15927441565).jpg", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0", "url": "https://commons.wikimedia.org/wiki/File:Glasgow_Science_Centre_(15927441565).jpg", "author": "Tony Webster from Portland, Oregon, United States", "label": "Science Centre"}, "clydeStreet": {"title": "Across the river to Clyde Street - geograph.org.uk - 3663154.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "url": "https://commons.wikimedia.org/wiki/File:Across_the_river_to_Clyde_Street_-_geograph.org.uk_-_3663154.jpg", "author": "Craig Wallace", "label": "Clyde Street"}, "anderston": {"title": "Anderston Quay from Kingston Bridge - geograph.org.uk - 5149164.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0", "url": "https://commons.wikimedia.org/wiki/File:Anderston_Quay_from_Kingston_Bridge_-_geograph.org.uk_-_5149164.jpg", "author": "M J Richardson", "label": "Anderston"}, "riverWinter": {"title": "A Winters Day in Glasgow (19) (28039781099).jpg", "license": "CC BY 2.0", "licenseUrl": "https://creativecommons.org/licenses/by/2.0", "url": "https://commons.wikimedia.org/wiki/File:A_Winters_Day_in_Glasgow_(19)_(28039781099).jpg", "author": "Daniel from Glasgow, United Kingdom", "label": "Clydeside"}, "site66": {"title": "Glasgow Necropolis", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/4852856", "author": "Mary and Angus Hogg", "label": "Glasgow Necropolis", "run": 21}, "site67": {"title": "The Clyde Tunnel", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/3961869", "author": "M J Richardson", "label": "Clyde Tunnel entrance", "run": 22}, "site68": {"title": "Inside the Clyde Tunnel", "license": "Source terms", "licenseUrl": "https://www.scottishroadsarchive.org/clyde-tunnel-gallery", "url": "https://www.scottishroadsarchive.org/clyde-tunnel-gallery", "author": "Scottish Roads Archive", "label": "Inside the Clyde Tunnel", "run": 22}, "site69": {"title": "Tennent Caledonian Wellpark Brewery", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/3559862", "author": "Thomas Nugent", "label": "Wellpark Brewery", "run": 23}, "site70": {"title": "Wellpark tank yard", "license": "Source terms", "licenseUrl": "https://www.zerowastescotland.org.uk/resources/tennents-case-study", "url": "https://www.zerowastescotland.org.uk/resources/tennents-case-study", "author": "Zero Waste Scotland", "label": "Wellpark tank yard", "run": 23}, "site71": {"title": "Pollok House", "license": "Source terms", "licenseUrl": "https://www.visitglasgow.org.uk/businesses/business-support/", "url": "https://www.visitglasgow.org.uk/businesses/business-support/", "author": "Visit Glasgow", "label": "Pollok House", "run": 24}, "site72": {"title": "Silverburn Shopping Centre main entrance", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/674077", "author": "Johnny Durnan", "label": "Silverburn", "run": 25}, "site73": {"title": "Glasgow Zoo sign", "license": "Source terms", "licenseUrl": "https://uk.news.yahoo.com/looking-back-glasgow-zoos-freda-201242371.html", "url": "https://uk.news.yahoo.com/looking-back-glasgow-zoos-freda-201242371.html", "author": "Yahoo News UK", "label": "Glasgow Zoo sign", "run": 26}, "site74": {"title": "Cumbernauld town centre from the air", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/4998258", "author": "Thomas Nugent", "label": "Cumbernauld from above", "run": 27}, "site75": {"title": "Cumbernauld Centre", "license": "Source terms", "licenseUrl": "https://www.sosbrutalism.org/cms/15889277", "url": "https://www.sosbrutalism.org/cms/15889277", "author": "SOS Brutalism", "label": "Cumbernauld Centre", "run": 27}, "site76": {"title": "Cumbernauld precinct", "license": "Source terms", "licenseUrl": "https://www.northlanmuseums.co.uk/album/cumbernauld/", "url": "https://www.northlanmuseums.co.uk/album/cumbernauld/", "author": "North Lanarkshire Museums", "label": "Cumbernauld precinct", "run": 27}, "site77": {"title": "Glasgow Airport - terminal building", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/2922025", "author": "Stacey Harris", "label": "Glasgow Airport", "run": 28}, "site78": {"title": "M&Ds amusement park, Strathclyde Park", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/3512303", "author": "Mike Pennington", "label": "M&D\u2019s Theme Park", "run": 29}, "site79": {"title": "Wheatsheaf Inn, Torrance", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/116524", "author": "Chris Upson", "label": "Wheatsheaf Inn", "run": 30}, "site80": {"title": "Torrance shops & caf\u00e9", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/6917990", "author": "Richard Sutcliffe", "label": "Torrance shops & caf\u00e9", "run": 30}, "site81": {"title": "Gibson\u2019s Bakery", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/6918036", "author": "Richard Sutcliffe", "label": "Gibson\u2019s Bakery", "run": 30}, "site82": {"title": "Village Inn & memorial", "license": "Source terms", "licenseUrl": "https://www.caingram.info/Scotland/Pic_htm/torrance_lennox.htm", "url": "https://www.caingram.info/Scotland/Pic_htm/torrance_lennox.htm", "author": "Caingram", "label": "Village Inn & memorial", "run": 30}, "site83": {"title": "The Rambler", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/7115878", "author": "Richard Sutcliffe", "label": "The Rambler", "run": 30}, "site84": {"title": "Torrance \u2022 supplied Street View, June 2026", "license": "Source terms", "licenseUrl": "https://www.google.com/permissions/geoguidelines/", "url": "https://www.google.com/maps/search/?api=1&query=92+Main+Street+Torrance+Scotland", "author": "Google Street View", "label": "92 Main Street", "run": 30}, "site85": {"title": "The Torrance Inn", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/6918052", "author": "Richard Sutcliffe", "label": "The Torrance Inn", "run": 30}, "site86": {"title": "Kirkintilloch Town Hall", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/7378401", "author": "Richard Sutcliffe", "label": "Kirkintilloch Town Hall", "run": 31}, "site87": {"title": "Canal boats in Southbank Marina,...", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/4747355", "author": "Gordon Brown", "label": "Southbank Marina", "run": 31}, "site88": {"title": "Bishopbriggs Cross", "license": "Source terms", "licenseUrl": "https://mapcarta.com/17656842", "url": "https://mapcarta.com/17656842", "author": "Mapcarta", "label": "Bishopbriggs Cross", "run": 32}, "site89": {"title": "Triangle Shopping Centre", "license": "Source terms", "licenseUrl": "https://www.loopnet.co.uk/listing/kirkintilloch-rd-bishopbriggs/4300049/", "url": "https://www.loopnet.co.uk/listing/kirkintilloch-rd-bishopbriggs/4300049/", "author": "LoopNet", "label": "Triangle Shopping Centre", "run": 32}, "site90": {"title": "The Kelpies sculptures", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/7799169", "author": "Richard Law", "label": "The Kelpies", "run": 33}, "site91": {"title": "Three Sisters of Glencoe", "license": "Source terms", "licenseUrl": "https://www.nordicvisitor.com/blog/visit-top-outlander-sights-in-scotland/", "url": "https://www.nordicvisitor.com/blog/visit-top-outlander-sights-in-scotland/", "author": "Nordic Visitor", "label": "Three Sisters of Glencoe", "run": 34}, "site92": {"title": "Ben Nevis summit", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://commons.wikimedia.org/wiki/File%3ATrig_point_at_the_summit_of_Ben_Nevis_-_geograph.org.uk_-_4086469.jpg", "author": "Steven Brown", "label": "Ben Nevis summit", "run": 35}, "site93": {"title": "Ben Nevis north face", "license": "Source terms", "licenseUrl": "https://www.walkhighlands.co.uk/fortwilliam/north-face.shtml", "url": "https://www.walkhighlands.co.uk/fortwilliam/north-face.shtml", "author": "Walkhighlands", "label": "Ben Nevis north face", "run": 35}, "site94": {"title": "Eilean Donan Castle", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/408621", "author": "Dominic Moore", "label": "Eilean Donan Castle", "run": 36}, "site95": {"title": "Dunnottar Castle", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/2156252", "author": "Stephen McKay", "label": "Dunnottar Castle", "run": 36}, "site96": {"title": "Kilchurn Castle", "license": "Source terms", "licenseUrl": "https://www.audleytravel.com/ca/united-kingdom/scotland/things-to-do/argyll-safari-castles-tour", "url": "https://www.audleytravel.com/ca/united-kingdom/scotland/things-to-do/argyll-safari-castles-tour", "author": "Audley Travel", "label": "Kilchurn Castle", "run": 36}, "site97": {"title": "Urquhart Castle, Loch Ness", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/5523947", "author": "G Laird", "label": "Urquhart Castle", "run": 36}, "site98": {"title": "Edinburgh Castle", "license": "Source terms", "licenseUrl": "https://choosewhere.com/edinburgh-castle-visitor-guide", "url": "https://choosewhere.com/edinburgh-castle-visitor-guide", "author": "Choosewhere", "label": "Edinburgh Castle", "run": 36}, "site99": {"title": "George Square", "license": "Source terms", "licenseUrl": "https://ca.hotels.com/go/scotland/uk-glasgow-tips-saving-money", "url": "https://ca.hotels.com/go/scotland/uk-glasgow-tips-saving-money", "author": "Hotels.com", "label": "George Square", "run": 38}, "site100": {"title": "Glasgow Central Station, Argyle Street", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "url": "https://www.geograph.org.uk/photo/6598903", "author": "David Dixon", "label": "Central Station bridge", "run": 2088}, "site101": {"title": "Auld Kirk \u2022 town steeple", "author": "Nippon.com", "url": "https://www.nippon.com/en/views/b04203/", "license": "Source terms", "licenseUrl": "https://www.nippon.com/en/views/b04203/", "label": "Auld Kirk \u2022 town steeple", "run": 31}, "site102": {"title": "Auld Kirk Museum", "author": "EDLC", "url": "https://www.edlc.co.uk/venues/auld-kirk-museum/", "license": "Source terms", "licenseUrl": "https://www.edlc.co.uk/venues/auld-kirk-museum/", "label": "Auld Kirk Museum", "run": 31}, "site103": {"title": "The Kirky Puffer", "author": "Richard Sutcliffe", "url": "https://www.geograph.org.uk/photo/7577339", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "label": "The Kirky Puffer", "run": 31}, "site104": {"title": "St Mary\u2019s Church", "author": "John Lord", "url": "https://www.geograph.org.uk/photo/2882674", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "label": "St Mary\u2019s Church", "run": 31}, "site105": {"title": "Cowgate shops", "author": "Richard Sutcliffe", "url": "https://www.geograph.org.uk/photo/7421588", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "label": "Cowgate shops", "run": 31}, "site106": {"title": "Nonna\u2019s Kitchen & Bar", "author": "CAMRA", "url": "https://camra.org.uk/pubs/nonnas-kitchen-bar-kirkintilloch-169177", "license": "Source terms", "licenseUrl": "https://camra.org.uk/pubs/nonnas-kitchen-bar-kirkintilloch-169177", "label": "Nonna\u2019s Kitchen & Bar", "run": 31}, "site107": {"title": "Canal footbridge", "author": "Caingram", "url": "https://caingram.com/Scotland/Kirkintilloch/DSC03353.JPG", "license": "Source terms", "licenseUrl": "https://caingram.com/Scotland/Kirkintilloch/DSC03353.JPG", "label": "Canal footbridge", "run": 31}, "site108": {"title": "Canal road bridge", "author": "Historic Environment Scotland", "url": "https://www.trove.scot/place/168450", "license": "Source terms", "licenseUrl": "https://www.trove.scot/place/168450", "label": "Canal road bridge", "run": 31}, "site109": {"title": "Peel Park \u2022 fort site", "author": "Antonine Wall", "url": "https://www.antoninewall.org/peel-park-kirkintilloch", "license": "Source terms", "licenseUrl": "https://www.antoninewall.org/peel-park-kirkintilloch", "label": "Peel Park \u2022 fort site", "run": 31}, "site110": {"title": "Quin\u2019s Bar \u2022 interior", "author": "CAMRA", "url": "https://camra.org.uk/pubs/quins-bar-bishopbriggs-169219", "license": "Source terms", "licenseUrl": "https://camra.org.uk/pubs/quins-bar-bishopbriggs-169219", "label": "Quin\u2019s Bar \u2022 interior", "run": 32}, "site111": {"title": "Kirkintilloch Road", "author": "Caingram", "url": "https://www.caingram.info/Scotland/Bishopbriggs/DSCN3032.JPG", "license": "Source terms", "licenseUrl": "https://www.caingram.info/Scotland/Bishopbriggs/DSCN3032.JPG", "label": "Kirkintilloch Road", "run": 32}, "site112": {"title": "Bishopbriggs Library", "author": "Richard Sutcliffe", "url": "https://www.geograph.org.uk/photo/7111305", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "label": "Bishopbriggs Library", "run": 32}, "site113": {"title": "Railway underbridge", "author": "Network Rail", "url": "https://www.networkrailmediacentre.co.uk/news/bishopbriggs-railway-bridge-to-receive-gbp-550-000-makeover", "license": "Source terms", "licenseUrl": "https://www.networkrailmediacentre.co.uk/news/bishopbriggs-railway-bridge-to-receive-gbp-550-000-makeover", "label": "Railway underbridge", "run": 32}, "site114": {"title": "Bishopbriggs station", "author": "Thomas Nugent", "url": "https://www.geograph.org.uk/photo/3623098", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "label": "Bishopbriggs station", "run": 32}, "site115": {"title": "ASDA Bishopbriggs", "author": "Stephen Sweeney", "url": "https://www.geograph.org.uk/photo/1324906", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "label": "ASDA Bishopbriggs", "run": 32}, "site116": {"title": "Arnold Clark", "author": "AccessAble", "url": "https://www.accessable.co.uk/arnold-clark/access-guides/arnold-clark-bishopbriggs-renault-dacia", "license": "Source terms", "licenseUrl": "https://www.accessable.co.uk/arnold-clark/access-guides/arnold-clark-bishopbriggs-renault-dacia", "label": "Arnold Clark", "run": 32}, "site117": {"title": "Morrisons", "author": "Richard Sutcliffe", "url": "https://www.geograph.org.uk/photo/7848473", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "label": "Morrisons", "run": 32}, "site118": {"title": "Leisuredrome exterior", "author": "Richard Sutcliffe", "url": "https://www.geograph.org.uk/photo/7079949", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "label": "Leisuredrome exterior", "run": 32}, "mural1": {"title": "The Future is Ours", "author": "City Centre Mural Trail", "url": "https://www.citycentremuraltrail.co.uk/murals/muralabout/80", "license": "Source terms", "licenseUrl": "https://www.citycentremuraltrail.co.uk/murals/muralabout/80", "label": "The Future is Ours", "artist": "Articulate Cultural Trust & Artisan Artworks", "street": "Cathedral Street", "image": "wall01", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/80", "run": 37, "wall": 0}, "mural2": {"title": "UCI CWC 2023", "author": "City Centre Mural Trail", "url": "https://www.citycentremuraltrail.co.uk/murals/muralabout/79", "license": "Source terms", "licenseUrl": "https://www.citycentremuraltrail.co.uk/murals/muralabout/79", "label": "UCI CWC 2023", "artist": "SWG3 Yardworks", "street": "George Street / Montrose Street", "image": "wall02", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/79", "run": 37, "wall": 1}, "mural3": {"title": "Strathclyde University", "author": "University of Strathclyde", "url": "https://www.strath.ac.uk/courses/postgraduatetaught/businessmanagement/chun-yuyeh/", "license": "Source terms", "licenseUrl": "https://www.strath.ac.uk/courses/postgraduatetaught/businessmanagement/chun-yuyeh/", "label": "Strathclyde University", "artist": "Art Pistol, Rogue One & Ejek", "street": "George Street", "image": "wall03", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/19", "run": 37, "wall": 2}, "mural4": {"title": "Cult of St Enoch", "author": "Saint Teneu", "url": "https://www.saintteneu.com/about", "license": "Source terms", "licenseUrl": "https://www.saintteneu.com/about", "label": "Cult of St Enoch", "artist": "Smug", "street": "George Street", "image": "wall04", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/88", "run": 37, "wall": 3}, "mural5": {"title": "Saint Mungo", "author": "Colin Bathgate", "url": "https://blog.colinbathgate.photography/glasgow-mural-trail-st-mungo/", "license": "Source terms", "licenseUrl": "https://blog.colinbathgate.photography/glasgow-mural-trail-st-mungo/", "label": "Saint Mungo", "artist": "Smug", "street": "High Street", "image": "wall05", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/22", "run": 37, "wall": 4}, "mural6": {"title": "Fellow Glasgow Residents", "author": "Street Art Cities", "url": "https://streetartcities.com/markers/24196", "license": "Source terms", "licenseUrl": "https://streetartcities.com/markers/24196", "label": "Fellow Glasgow Residents", "artist": "Smug", "street": "Ingram Street", "image": "wall06", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/28", "run": 37, "wall": 5}, "mural7": {"title": "Rainbow Street", "author": "Head Topics UK", "url": "https://uk.headtopics.com/news/glasgow-s-pride-sees-thousands-head-to-the-city-to-56168939", "license": "Source terms", "licenseUrl": "https://uk.headtopics.com/news/glasgow-s-pride-sees-thousands-head-to-the-city-to-56168939", "label": "Rainbow Street", "artist": "Art Pistol Projects", "street": "Wilson Street", "image": "wall07", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/90", "run": 37, "wall": 6}, "mural8": {"title": "Bow Down, Honour the Roots", "author": "Little Discoveries", "url": "https://littlediscoveries.net/reisen/schottland/so-findest-du-die-schonste-street-art-in-glasgow/", "license": "Source terms", "licenseUrl": "https://littlediscoveries.net/reisen/schottland/so-findest-du-die-schonste-street-art-in-glasgow/", "label": "Bow Down, Honour the Roots", "artist": "Fearless Collective", "street": "Brunswick Street", "image": "wall08", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/78", "run": 37, "wall": 7}, "mural9": {"title": "Keeper of Light", "author": "Street Art Cities", "url": "https://streetartcities.com/markers/428c0df4-74ed-4bc9-a68f-d9c4eac9fab2", "license": "Source terms", "licenseUrl": "https://streetartcities.com/markers/428c0df4-74ed-4bc9-a68f-d9c4eac9fab2", "label": "Keeper of Light", "artist": "Smug", "street": "Wilson Street", "image": "wall09", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/86", "run": 37, "wall": 8}, "mural10": {"title": "Butterflies in Her Eyes", "author": "Street Art Cities", "url": "https://streetartcities.com/markers/adbaeca3-67e2-4730-b080-4277b27d3ef7", "license": "Source terms", "licenseUrl": "https://streetartcities.com/markers/adbaeca3-67e2-4730-b080-4277b27d3ef7", "label": "Butterflies in Her Eyes", "artist": "Rogue One", "street": "Brunswick Lane / Candleriggs", "image": "wall10", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/85", "run": 37, "wall": 9}, "mural11": {"title": "Study of a Woman in Black 2", "author": "Street Art Sheffield", "url": "https://streetartsheffield.com/blog/street-art-glasgow", "license": "Source terms", "licenseUrl": "https://streetartsheffield.com/blog/street-art-glasgow", "label": "Study of a Woman in Black 2", "artist": "James Klinge", "street": "St Andrew\u2019s Street", "image": "wall11", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/51", "run": 37, "wall": 10}, "mural12": {"title": "CR Mackintosh", "author": "City Centre Mural Trail", "url": "https://www.citycentremuraltrail.co.uk/murals/muralabout/72", "license": "Source terms", "licenseUrl": "https://www.citycentremuraltrail.co.uk/murals/muralabout/72", "label": "CR Mackintosh", "artist": "Art Pistol & Rogue One", "street": "Clutha Bar, Clyde Street", "image": "wall12", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/72", "run": 37, "wall": 11}, "mural13": {"title": "Dr Connolly I Presume?", "author": "City Centre Mural Trail", "url": "https://www.citycentremuraltrail.co.uk/murals/muralabout/46", "license": "Source terms", "licenseUrl": "https://www.citycentremuraltrail.co.uk/murals/muralabout/46", "label": "Dr Connolly I Presume?", "artist": "Rogue One after Jack Vettriano", "street": "Dixon Street", "image": "wall13", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/46", "run": 37, "wall": 12}, "mural14": {"title": "Are Ye Dancin?", "author": "ScotRail", "url": "https://www.scotrail.co.uk/blog/glasgows-mural-trail-by-train", "license": "Source terms", "licenseUrl": "https://www.scotrail.co.uk/blog/glasgows-mural-trail-by-train", "label": "Are Ye Dancin?", "artist": "Conzo & Globel", "street": "Sloans, Argyle Street", "image": "wall14", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/57", "run": 37, "wall": 13}, "mural15": {"title": "The World's Most Economical Taxi", "author": "Hotels.com", "url": "https://www.hotels.com/go/scotland/things-to-do-glasgow", "license": "Source terms", "licenseUrl": "https://www.hotels.com/go/scotland/things-to-do-glasgow", "label": "The World's Most Economical Taxi", "artist": "Rogue One", "street": "Mitchell Street", "image": "wall15", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/41", "run": 37, "wall": 14}, "mural16": {"title": "Honey...I Shrunk The Kids", "author": "Street Art Sheffield", "url": "https://streetartsheffield.com/blog/street-art-glasgow", "license": "Source terms", "licenseUrl": "https://streetartsheffield.com/blog/street-art-glasgow", "label": "Honey...I Shrunk The Kids", "artist": "Smug", "street": "Mitchell Street", "image": "wall16", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/42", "run": 37, "wall": 15}, "mural17": {"title": "Wind Power", "author": "Justin Plus Lauren", "url": "https://justinpluslauren.com/glasgow-mural-trail/", "license": "Source terms", "licenseUrl": "https://justinpluslauren.com/glasgow-mural-trail/", "label": "Wind Power", "artist": "Rogue One & Art Pistol", "street": "Mitchell Street", "image": "wall17", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/40", "run": 37, "wall": 16}, "mural18": {"title": "Mo Chridhe", "author": "Street Art Cities", "url": "https://streetartcities.com/cities/glasgow", "license": "Source terms", "licenseUrl": "https://streetartcities.com/cities/glasgow", "label": "Mo Chridhe", "artist": "Keiti Forbes", "street": "Mitchell Lane", "image": "wall18", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/84", "run": 37, "wall": 17}, "mural19": {"title": "Good as Gold", "author": "City Centre Mural Trail", "url": "https://www.citycentremuraltrail.co.uk/murals/muralabout/56", "license": "Source terms", "licenseUrl": "https://www.citycentremuraltrail.co.uk/murals/muralabout/56", "label": "Good as Gold", "artist": "Conzo & Globel", "street": "Springfield Court", "image": "wall19", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/56", "run": 37, "wall": 18}, "mural20": {"title": "Bubbles", "author": "Walkhighlands", "url": "https://www.walkhighlands.co.uk/glasgow/glasgow-murals.shtml", "license": "Source terms", "licenseUrl": "https://www.walkhighlands.co.uk/glasgow/glasgow-murals.shtml", "label": "Bubbles", "artist": "Rogue One & Art Pistol", "street": "Renfield Lane", "image": "wall20", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/55", "run": 37, "wall": 19}, "mural21": {"title": "The Musician", "author": "City Centre Mural Trail", "url": "https://www.citycentremuraltrail.co.uk/murals/muralabout/37", "license": "Source terms", "licenseUrl": "https://www.citycentremuraltrail.co.uk/murals/muralabout/37", "label": "The Musician", "artist": "Rogue One & Art Pistol", "street": "Sauchiehall Lane", "image": "wall21", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/37", "run": 37, "wall": 20}, "mural22": {"title": "Garnethill Garden Mural", "author": "City Centre Mural Trail", "url": "https://www.citycentremuraltrail.co.uk/murals/muralabout/77", "license": "Source terms", "licenseUrl": "https://www.citycentremuraltrail.co.uk/murals/muralabout/77", "label": "Garnethill Garden Mural", "artist": "Ida Henrich", "street": "Reid Lane", "image": "wall22", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/77", "run": 37, "wall": 21}, "mural23": {"title": "Streets for All", "author": "City Centre Mural Trail", "url": "https://www.citycentremuraltrail.co.uk/murals/muralabout/83", "license": "Source terms", "licenseUrl": "https://www.citycentremuraltrail.co.uk/murals/muralabout/83", "label": "Streets for All", "artist": "Jemima Vaughan & Ciaran Gl\u00f6bel", "street": "M8 underpass, Scott Street", "image": "wall23", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/83", "run": 37, "wall": 22}, "mural24": {"title": "The Lost Giant", "author": "Mindtrip", "url": "https://mindtrip.ai/attraction/glasgow-scotland/lost-giant-mural-trail-23/at-Olp6QTjl", "license": "Source terms", "licenseUrl": "https://mindtrip.ai/attraction/glasgow-scotland/lost-giant-mural-trail-23/at-Olp6QTjl", "label": "The Lost Giant", "artist": "Stormie Mills", "street": "Sauchiehall Lane / Elmbank Street", "image": "wall24", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/49", "run": 37, "wall": 23}, "mural25": {"title": "Art Under the Bridge", "author": "City Centre Mural Trail", "url": "https://www.citycentremuraltrail.co.uk/murals/muralabout/89", "license": "Source terms", "licenseUrl": "https://www.citycentremuraltrail.co.uk/murals/muralabout/89", "label": "Art Under the Bridge", "artist": "SWG3 Yardworks artists", "street": "Kingston Bridge", "image": "wall25", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/89", "run": 37, "wall": 24}, "mural26": {"title": "Generation Green", "author": "ScottishPower", "url": "https://www.scottishpower.com/news/pages/scottishpower_unveils_generation_green_mural_in_glasgow_to_kick_off_cop26_legacy.aspx", "license": "Source terms", "licenseUrl": "https://www.scottishpower.com/news/pages/scottishpower_unveils_generation_green_mural_in_glasgow_to_kick_off_cop26_legacy.aspx", "label": "Generation Green", "artist": "Smug", "street": "Newton Street", "image": "wall26", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/73", "run": 37, "wall": 25}, "mural27": {"title": "The Swimmer", "author": "City Centre Mural Trail", "url": "https://www.citycentremuraltrail.co.uk/murals/muralabout/34", "license": "Source terms", "licenseUrl": "https://www.citycentremuraltrail.co.uk/murals/muralabout/34", "label": "The Swimmer", "artist": "Smug", "street": "Kingston Bridge, North Street", "image": "wall27", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/34", "run": 37, "wall": 26}, "mural28": {"title": "The Rescue", "author": "City Centre Mural Trail", "url": "https://www.citycentremuraltrail.co.uk/murals/muralabout/87", "license": "Source terms", "licenseUrl": "https://www.citycentremuraltrail.co.uk/murals/muralabout/87", "label": "The Rescue", "artist": "The Rebel Bear", "street": "Washington Street", "image": "wall28", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/87", "run": 37, "wall": 27}, "mural29": {"title": "Today We're In Love Aren't We?", "author": "City Centre Mural Trail", "url": "https://www.citycentremuraltrail.co.uk/murals/muralabout/54", "license": "Source terms", "licenseUrl": "https://www.citycentremuraltrail.co.uk/murals/muralabout/54", "label": "Today We're In Love Aren't We?", "artist": "Cobolt Collective", "street": "Brown Street", "image": "wall29", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/54", "run": 37, "wall": 28}, "mural30": {"title": "Afro Scot", "author": "City Centre Mural Trail", "url": "https://www.citycentremuraltrail.co.uk/murals/muralabout/71", "license": "Source terms", "licenseUrl": "https://www.citycentremuraltrail.co.uk/murals/muralabout/71", "label": "Afro Scot", "artist": "Michael Uzor", "street": "Nelson Street, Tradeston", "image": "wall30", "trail": "https://www.citycentremuraltrail.co.uk/murals/muralabout/71", "run": 37, "wall": 29}, "pubShoe": {"author": "habiloid", "url": "https://commons.wikimedia.org/wiki/File:The_Horseshoe%2C_Drury_Street%2C_Glasgow_%28geograph_7570087%29.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "label": "The Horse Shoe Bar \u00b7 Drury Street", "title": "The Horse Shoe Bar \u00b7 Drury Street", "run": 38}, "pubWaxy": {"author": "Stephen Armstrong", "url": "https://commons.wikimedia.org/wiki/File:Carlton_George_Hotel%2C_West_George_Street%2C_Glasgow_%28geograph_7492049%29.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "label": "Waxy O\u2019Connor\u2019s \u00b7 West George Street", "title": "Waxy O\u2019Connor\u2019s \u00b7 West George Street", "run": 38}, "pubQueen": {"author": "Geof Sheppard", "url": "https://commons.wikimedia.org/wiki/File:2025_at_Glasgow_Queen_Street_station_-_exterior.JPG", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "label": "Glasgow Queen Street Station", "title": "Glasgow Queen Street Station", "run": 38}, "pubCount": {"author": "John Lucas", "url": "https://commons.wikimedia.org/wiki/File:The_Counting_House%2C_St_Vincent_Place%2C_Glasgow_-_geograph.org.uk_-_5664093.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "label": "The Counting House \u00b7 George Square West", "title": "The Counting House \u00b7 George Square West", "run": 38}, "pubNorth": {"author": "Stephen Sweeney", "url": "https://commons.wikimedia.org/wiki/File:Millennium_Hotel%2C_Glasgow_-_geograph.org.uk_-_573824.jpg", "license": "CC BY-SA 2.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0/", "label": "Millennium Hotel \u00b7 George Square North", "title": "Millennium Hotel \u00b7 George Square North", "run": 38}, "pubSouth": {"author": "Twospoonfuls", "url": "https://commons.wikimedia.org/wiki/File:Former_General_Post_Office.jpg", "license": "CC BY-SA 4.0", "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/", "label": "Former General Post Office \u00b7 George Square South", "title": "Former General Post Office \u00b7 George Square South", "run": 38}};
const cast={"bosses": [[{"stem": "duel01", "line": "I beat Napoleon! Who put this cone on my heid?", "duration": 3.75, "voiced": true}, {"stem": "duel02", "line": "A wee lassie, on her pal\u2019s shoulders.", "duration": 3.15, "voiced": true}, {"stem": "duel03", "line": "I demand a proper hat!", "duration": 2.04, "voiced": true}, {"stem": "duel04", "line": "Try the horse\u2019s arse. It\u2019s your size.", "duration": 2.96, "voiced": true}], [{"stem": "duel05", "line": "Who called me a big inflatable dildo?", "duration": 3.02, "voiced": true}, {"stem": "duel06", "line": "The lassie at the Science Centre. I said nothing.", "duration": 3.82, "voiced": true}, {"stem": "duel07", "line": "That\u2019s pure malt I\u2019m breathing!", "duration": 2.79, "voiced": true}, {"stem": "duel08", "line": "Aye, I can smell your liver from Govan.", "duration": 3.0, "voiced": true}], [{"stem": "duel09", "line": "I\u2019ve brought the entire Scottish summer!", "duration": 3.19, "voiced": true}, {"stem": "duel10", "line": "What, both fucking days?", "duration": 2.3, "voiced": true}, {"stem": "duel11", "line": "Your blood tastes like a fish supper.", "duration": 2.92, "voiced": true}, {"stem": "duel12", "line": "Try my left leg. That\u2019s salt and vinegar.", "duration": 3.11, "voiced": true}], [{"stem": "duel13", "line": "I\u2019ve swallowed a bus and six motors!", "duration": 2.92, "voiced": true}, {"stem": "duel14", "line": "Yet you\u2019re still too wee for the council to fix.", "duration": 3.77, "voiced": true}, {"stem": "duel15", "line": "I\u2019m getting bigger by the minute!", "duration": 2.9, "voiced": true}, {"stem": "duel16", "line": "Aye, they\u2019ll put a wee fence round you in May.", "duration": 3.42, "voiced": true}], [{"stem": "duel17", "line": "I\u2019m the pride of the Buckfast fleet!", "duration": 2.93, "voiced": true}, {"stem": "duel18", "line": "You\u2019re a bottle with a fucking engine.", "duration": 3.2, "voiced": true}, {"stem": "duel19", "line": "You\u2019ll never take me alive!", "duration": 2.68, "voiced": true}, {"stem": "duel20", "line": "I\u2019d take you back if I got money on the empties.", "duration": 3.65, "voiced": true}], [{"stem": "duel21", "line": "Call me Squinty one more time!", "duration": 2.66, "voiced": true}, {"stem": "duel22", "line": "Christ! Did ma da build you after the pub?", "duration": 3.54, "voiced": true}, {"stem": "duel23", "line": "I\u2019m the Clyde Arc, actually!", "duration": 2.51, "voiced": true}, {"stem": "duel24", "line": "Clyde Arc? Sounds like a tanning shop in Partick.", "duration": 3.89, "voiced": true}], [{"stem": "duel25", "line": "I\u2019m the king of the Barras!", "duration": 2.4, "voiced": false}, {"stem": "duel26", "line": "Nice antlers! D\u2019you get Sky Sports on they things?", "duration": 4.09, "voiced": true}, {"stem": "duel27", "line": "I\u2019ve got twelve points, Santa!", "duration": 2.6, "voiced": false}, {"stem": "duel28", "line": "So\u2019s ma licence. You\u2019re driving us hame!", "duration": 3.49, "voiced": true}], [{"stem": "duel29", "line": "Eight legs! Eight great steel legs!", "duration": 2.95, "voiced": true}, {"stem": "duel30", "line": "Eight legs, and you still dance like a prick!", "duration": 3.66, "voiced": true}, {"stem": "duel31", "line": "You\u2019ll need a bigger glass to catch me!", "duration": 3.16, "voiced": true}, {"stem": "duel32", "line": "I\u2019ve got a Dyson and a free afternoon.", "duration": 3.6, "voiced": true}], [{"stem": "duel33", "line": "We apologise for the slight delay.", "duration": 2.93, "voiced": true}, {"stem": "duel34", "line": "The milk in ma tea\u2019s turned to fucking cheese!", "duration": 3.76, "voiced": true}, {"stem": "duel35", "line": "Tickets, please. That\u2019s another tenner.", "duration": 3.21, "voiced": true}, {"stem": "duel36", "line": "For that, I want a lap dance off the conductor!", "duration": 3.79, "voiced": true}], [{"stem": "duel37", "line": "I\u2019m every season in one afternoon!", "duration": 3.06, "voiced": true}, {"stem": "duel38", "line": "And ye picked the shite bit out of every one!", "duration": 3.74, "voiced": true}, {"stem": "duel39", "line": "Any last words, Santa?", "duration": 2.35, "voiced": true}, {"stem": "duel40", "line": "Aye! Stick yer yellow warning up yer arse!", "duration": 3.6, "voiced": true}]], "nostalgia": [{"stem": "memory01", "line": "That wean\u2019s circled the whole Argos catalogue. Even the fucking index!", "duration": 4.54, "voiced": true}, {"stem": "memory02", "line": "Quick, the ice cream van! Get me a 10p mix-up and a mortgage.", "duration": 4.48, "voiced": true}, {"stem": "memory03", "line": "Nineteen ninety-five! Thank Christ, nobody can film this.", "duration": 4.23, "voiced": true}, {"stem": "memory04", "line": "That Nova\u2019s got more speakers than seats!", "duration": 3.14, "voiced": true}, {"stem": "memory05", "line": "An orange bus! Christ, I\u2019ve still got a half fare.", "duration": 3.82, "voiced": true}, {"stem": "memory06", "line": "The Arches! I lost a weekend in there. And a shoe.", "duration": 3.78, "voiced": true}, {"stem": "memory07", "line": "Get the empties back. That\u2019s the weans\u2019 inheritance!", "duration": 3.89, "voiced": true}, {"stem": "memory08", "line": "The Time Capsule! My swimming trunks are still on the flume.", "duration": 4.42, "voiced": true}, {"stem": "memory09", "line": "George Square\u2019s lit up. So\u2019s half the fucking city.", "duration": 3.78, "voiced": true}, {"stem": "memory10", "line": "Last train\u2019s cancelled. I\u2019m no taking you all to East Kilbride!", "duration": 4.49, "voiced": true}, {"stem": "memory11", "line": "At the Kelvin Hall I got an ashtray and a goldfish. I was six!", "duration": 4.5, "voiced": true}, {"stem": "memory12", "line": "The Garden Festival! That roller coaster took a year off my life.", "duration": 4.43, "voiced": true}], "routes": [{"line": "That\u2019s one more than the bloke in front of me at Charing Cross.", "stem": "route01", "duration": 4.31, "voiced": true}, {"line": "Tell them it\u2019s still got six months on the tick.", "stem": "route02", "duration": 4.31, "voiced": true}, {"line": "It\u2019s a ten minute stop. I\u2019ve got my hazards on.", "stem": "route03", "duration": 4.31, "voiced": true}, {"line": "Wrap it up for the bastard that gave me it.", "stem": "route04", "duration": 4.31, "voiced": true}, {"line": "I\u2019ve had the wristband on since 1988.", "stem": "route05", "duration": 4.31, "voiced": true}, {"line": "I was six foot four when this thing started.", "stem": "route06", "duration": 4.31, "voiced": true}, {"line": "Then why\u2019s he left me a button with X on it?", "stem": "route07", "duration": 4.31, "voiced": true}, {"line": "I\u2019ve been in this changing cubicle since 1991.", "stem": "route08", "duration": 4.31, "voiced": true}, {"line": "I\u2019m on my third lap. At this point I live here.", "stem": "route09", "duration": 4.31, "voiced": true}, {"line": "Everything goes to Ibrox if you sit on it long enough.", "stem": "route10", "duration": 4.31, "voiced": true}, {"line": "That\u2019s the first one I\u2019ve seen leave the shop.", "stem": "route11", "duration": 4.31, "voiced": true}, {"line": "I\u2019m number five. Tell my wife I loved her.", "stem": "route12", "duration": 4.31, "voiced": true}, {"line": "I am screaming. That nut just came aff.", "stem": "route13", "duration": 4.31, "voiced": true}, {"line": "That\u2019s the guy that runs the waltzers. Put him down.", "stem": "route14", "duration": 4.31, "voiced": true}, {"line": "Is it still going to East Kilbride?", "stem": "route15", "duration": 4.31, "voiced": true}, {"line": "I\u2019ve got a sack of copper and a whole night to ruin.", "stem": "route16", "duration": 4.31, "voiced": true}, {"line": "I\u2019m on a fucking stained-glass window. How\u2019s that?", "stem": "route17", "duration": 4.31, "voiced": true}, {"line": "If it comes down, tell them it\u2019s the ground floor reunion.", "stem": "route18", "duration": 4.31, "voiced": true}, {"line": "If it\u2019s from the wife, tell her the queue for the cloakroom\u2019s murder.", "stem": "route19", "duration": 4.31, "voiced": true}, {"line": "I can\u2019t see it, but my fillings reckon it\u2019s on Bath Street.", "stem": "route20", "duration": 4.31, "voiced": true}, {"line": "Under the clock at Central. If I\u2019m late, just wait another thirty years.", "stem": "route21", "duration": 4.31, "voiced": true}, {"line": "You\u2019ve taped the DJ talking right over the best bit, ya dick.", "stem": "route22", "duration": 4.31, "voiced": true}], "idents": [{"line": "Radio Glasgow! Aye, it\u2019s Santa. I\u2019ve nicked the studio.", "stem": "fm01", "duration": 4.06, "voiced": true}, {"line": "G B X Christmas! Rudolph, put the hazards on!", "stem": "fm02", "duration": 4.06, "voiced": true}, {"line": "Glasgow Indie! Mind your pint, the floor\u2019s bouncing!", "stem": "fm03", "duration": 4.06, "voiced": true}, {"line": "Highland F M. That\u2019ll be the satnav away again.", "stem": "fm04", "duration": 4.06, "voiced": true}, {"line": "Electric ceilidh! Somebody catch that fiddler!", "stem": "fm05", "duration": 4.06, "voiced": true}, {"line": "Pure dead festive! Pass the tin of Roses.", "stem": "fm06", "duration": 4.06, "voiced": true}, {"line": "Nineteen ninety-five. Get your finger on record!", "stem": "fm07", "duration": 4.06, "voiced": true}, {"line": "Heavy Glasgow! Who let the reindeer in the pit?", "stem": "fm08", "duration": 4.06, "voiced": true}, {"line": "Your tunes. If they\u2019re shite, that\u2019s on you.", "stem": "fm09", "duration": 4.06, "voiced": true}], "terrace": ["Rangers and Celtic! I\u2019m wearing red. Explain that to both ends!", "That\u2019s the first clean tackle I\u2019ve seen all night!", "Check the replay! That pie was miles offside!", "Ref! That snowball\u2019s got a battery in it!", "Two sets of fans, and it\u2019s me getting pelters!", "Hampden Park! Come on, Scotland! Intae them!", "What a goal! Get that man a fish supper!", "Keeper! Were you away for a pish?", "A draw? I\u2019ve had more action in the bingo!", "We\u2019ve won! Where\u2019s the bastard that said we wouldnae?", "Right. Get the big coat. We\u2019re walking hame.", "Somebody get that post on a Scotland contract!", "SCOTLAND!", "COME ON!", "HAMPDEN! Make some noise!", "Penalty? Away and boil yer heid!", "That was never a foul!"], "midnight": {"intro": [{"stem": "n7intro0", "line": "That\u2019s the first time I\u2019ve seen a ghost wearing a fake tan.", "duration": 4.05, "voiced": true}, {"stem": "n7intro1", "line": "Right, everybody hold their breath. We\u2019re in the Clyde Tunnel!", "duration": 4.14, "voiced": true}, {"stem": "n7intro2", "line": "Seventeen thousand litres of lager? Get ma brother round!", "duration": 4.15, "voiced": true}, {"stem": "n7intro3", "line": "Rudolph, that\u2019s a Highland coo. Stop flirting!", "duration": 4.06, "voiced": true}, {"stem": "n7intro4", "line": "It\u2019s a bloody air fryer, Margaret. Let it go!", "duration": 4.12, "voiced": true}, {"stem": "n7intro5", "line": "The penguins have nicked ma keys. Again!", "duration": 4.13, "voiced": true}, {"stem": "n7intro6", "line": "We\u2019ve been past that roundabout four bloody times.", "duration": 3.99, "voiced": true}, {"stem": "n7intro7", "line": "Tell the tower I\u2019m landing. I\u2019m bursting for a pee!", "duration": 4.24, "voiced": true}, {"stem": "n7intro8", "line": "I paid a tenner to feel sick. I could\u2019ve taken the bus.", "duration": 4.1, "voiced": true}, {"stem": "n7intro9", "line": "Torrance! Which one of you ordered all this shite?", "duration": 4.08, "voiced": true}, {"stem": "n7intro10", "line": "Two horses that size, and I\u2019ve only brought one carrot.", "duration": 4.09, "voiced": true}, {"stem": "n7intro11", "line": "I reported that bastard in nineteen ninety seven!", "duration": 4.08, "voiced": true}, {"stem": "n7intro12", "line": "Twenty eighty eight, and they\u2019re still digging up the same road!", "duration": 4.13, "voiced": true}], "boss": [{"stem": "n7boss0", "line": "I\u2019ve been deid for a hundred and fifty years!", "duration": 4.01, "voiced": true}, {"stem": "n7boss1", "line": "Exact fare only, big man. Where are ye going?", "duration": 4.1, "voiced": true}, {"stem": "n7boss2", "line": "This brewery\u2019s running at full capacity!", "duration": 3.98, "voiced": true}, {"stem": "n7boss3", "line": "That\u2019s the last one! I saw it first!", "duration": 4.03, "voiced": true}, {"stem": "n7boss4", "line": "We are the guardians of the canal!", "duration": 3.91, "voiced": true}, {"stem": "n7boss5", "line": "Your complaint has been received. Please hold.", "duration": 4.14, "voiced": true}, {"stem": "n7boss6", "line": "Your sleigh has failed its emissions test!", "duration": 4.01, "voiced": true}], "reply": [{"stem": "n7reply0", "line": "And you\u2019re still waiting on a dentist?", "duration": 4.14, "voiced": true}, {"stem": "n7reply1", "line": "Easterhouse. Can I use ma bus pass?", "duration": 4.08, "voiced": true}, {"stem": "n7reply2", "line": "Right, open the taps. I\u2019ll get the glasses.", "duration": 4.07, "voiced": true}, {"stem": "n7reply3", "line": "It\u2019s Christmas Eve and you\u2019re fighting over a toaster!", "duration": 4.13, "voiced": true}, {"stem": "n7reply4", "line": "That\u2019s lovely. Which end do I feed the carrot?", "duration": 4.11, "voiced": true}, {"stem": "n7reply5", "line": "I\u2019ve been on hold since the bloody Commonwealth Games!", "duration": 4.13, "voiced": true}, {"stem": "n7reply6", "line": "It\u2019s the reindeer. They had sprouts for their dinner!", "duration": 4.17, "voiced": true}, {"stem": "n7reply7", "line": "Right, which one of you wee bastards was that?", "duration": 4.07, "voiced": true}, {"stem": "n7reply8", "line": "I\u2019m held together with Sellotape and hope.", "duration": 4.14, "voiced": true}, {"stem": "n7reply9", "line": "Parcel\u2019s behind the bin. Merry Christmas!", "duration": 4.11, "voiced": true}, {"stem": "n7reply10", "line": "That\u2019s the gas bill sorted for eleven minutes.", "duration": 3.99, "voiced": true}, {"stem": "n7reply11", "line": "It\u2019s hotter than a Greggs steak bake in here!", "duration": 4.03, "voiced": true}, {"stem": "n7reply12", "line": "Have they no finished this bloody road yet?", "duration": 4.16, "voiced": true}, {"stem": "n7reply13", "line": "That\u2019s ma supper, ya feathered bastard!", "duration": 4.05, "voiced": true}, {"stem": "n7reply14", "line": "That\u2019s the schools shut till April!", "duration": 4.03, "voiced": true}, {"stem": "n7reply15", "line": "Right! Now we\u2019re talking!", "duration": 3.9, "voiced": true}, {"stem": "n7reply16", "line": "Absolutely outstanding. Somebody tell ma maw!", "duration": 3.97, "voiced": true}], "alien": [{"stem": "n7alien0", "line": "Take me to your leader! And hurry up about it!", "duration": 4.48, "voiced": true}, {"stem": "n7alien1", "line": "This is a council message. The road is shut.", "duration": 4.13, "voiced": true}, {"stem": "n7alien2", "line": "We've come for the most intelligent life in Torrance.", "duration": 4.17, "voiced": true}, {"stem": "n7alien3", "line": "That dug is coming with us!", "duration": 4.23, "voiced": true}], "new": [{"stem": "n7new0", "line": "You want our leader? Try the woman at the post office!", "duration": 4.14, "voiced": true}, {"stem": "n7new1", "line": "Pepsi! Good lass! Bring that parcel here!", "duration": 4.15, "voiced": true}, {"stem": "n7new2", "line": "I\u2019m going down! Save the selection boxes!", "duration": 4.19, "voiced": true}, {"stem": "n7new3", "line": "Back again! I\u2019m claiming overtime for this!", "duration": 4.01, "voiced": true}, {"stem": "n7new4", "line": "That\u2019s you off the Christmas list!", "duration": 3.95, "voiced": true}, {"stem": "n7new5", "line": "Edinburgh? I cannae afford to park the sleigh!", "duration": 3.97, "voiced": true}, {"stem": "n7new6", "line": "You\u2019re no getting ma Labrador. She\u2019s the brains of this outfit!", "duration": 4.08, "voiced": true}], "hills": [{"stem": "n7hills0", "line": "Glen Coe! Three sisters, and no one\u2019s brought a flask!", "duration": 4.1, "voiced": true}, {"stem": "n7hills1", "line": "Ben Nevis! Who ordered a trampoline up here?", "duration": 4.09, "voiced": true}, {"stem": "n7hills2", "line": "Five castles in one night. I\u2019m no cleaning all those chimneys!", "duration": 4.2, "voiced": true}, {"stem": "n7hills3", "line": "You\u2019re a big bird. Fancy pulling a sleigh?", "duration": 4.16, "voiced": true}, {"stem": "n7hills4", "line": "I\u2019ve got a hot water bottle with your name on it!", "duration": 4.17, "voiced": true}, {"stem": "n7hills5", "line": "I\u2019ve been up five hundred stairs. You can come down for it!", "duration": 4.12, "voiced": true}, {"stem": "n7hills6", "line": "There\u2019s Eilean Donan. Mind the bridge!", "duration": 3.62, "voiced": true}, {"stem": "n7hills7", "line": "Dunnottar! Drop the parcel before we hit the cliffs!", "duration": 4.1, "voiced": true}, {"stem": "n7hills8", "line": "Kilchurn! That\u2019s the only reflection I\u2019ve seen all night.", "duration": 4.12, "voiced": true}, {"stem": "n7hills9", "line": "Urquhart Castle! Keep an eye out for Nessie!", "duration": 4.13, "voiced": true}, {"stem": "n7hills10", "line": "Edinburgh Castle. Right, who\u2019s got the key?", "duration": 4.1, "voiced": true}], "lords": [{"stem": "n7lords0", "line": "This is my glen! Turn that sleigh around!", "duration": 4.09, "voiced": true}, {"stem": "n7lords1", "line": "You\u2019ll freeze before you reach the summit!", "duration": 4.13, "voiced": true}, {"stem": "n7lords2", "line": "Leave the presents at the castle gate!", "duration": 4.17, "voiced": true}], "guest": [{"stem": "n7guest0", "line": "Haw, big man! Gie's a lift down the road!", "duration": 4.16, "voiced": true}, {"stem": "n7guest1", "line": "Blythswood Square! And keep yer hands off ma handbag!", "duration": 4.14, "voiced": true}, {"stem": "n7guest2", "line": "These keys open every close in Glasgow!", "duration": 4.11, "voiced": true}, {"stem": "n7guest3", "line": "Get that sleigh off ma good boots!", "duration": 4.07, "voiced": true}], "patter72": [{"stem": "n7patter720", "line": "Who fired that? Ma arse just took a screenshot!", "duration": 3.9, "voiced": true}, {"stem": "n7patter721", "line": "That went right up ma Christmas jumper!", "duration": 3.81, "voiced": true}, {"stem": "n7patter722", "line": "Easy! That's ma good pair of balls!", "duration": 3.8, "voiced": true}, {"stem": "n7patter723", "line": "Ye nearly turned Rudolph intae square sausage!", "duration": 3.77, "voiced": true}, {"stem": "n7patter724", "line": "Ho ho, ya wee shite!", "duration": 3.73, "voiced": true}, {"stem": "n7patter725", "line": "I've had harder hits aff a wet tea towel!", "duration": 3.71, "voiced": true}, {"stem": "n7patter726", "line": "That's no a dent. That's a speed hole.", "duration": 3.75, "voiced": true}, {"stem": "n7patter727", "line": "Right, who's gettin' a microwave through their windae?", "duration": 3.76, "voiced": true}, {"stem": "n7patter728", "line": "Parcel delivered. Right through the cat flap!", "duration": 3.69, "voiced": true}, {"stem": "n7patter729", "line": "Signed for by a wheelie bin. Magic.", "duration": 3.81, "voiced": true}, {"stem": "n7patter7210", "line": "That's yer new telly. It's a jigsaw now.", "duration": 3.77, "voiced": true}, {"stem": "n7patter7211", "line": "Left it somewhere safe. On the roof.", "duration": 3.69, "voiced": true}, {"stem": "n7patter7212", "line": "Tell yer maw the batteries cost extra.", "duration": 3.5, "voiced": true}, {"stem": "n7patter7213", "line": "That's a fragile sticker, no a challenge!", "duration": 3.8, "voiced": true}, {"stem": "n7patter7214", "line": "If anybody asks, it wis Evri.", "duration": 3.79, "voiced": true}, {"stem": "n7patter7215", "line": "One more delivery and I'm on the swally!", "duration": 3.69, "voiced": true}, {"stem": "n7patter7216", "line": "Rudolph! Stop licking the windscreen!", "duration": 3.71, "voiced": true}, {"stem": "n7patter7217", "line": "Ma sleigh's failed its M O T. Again.", "duration": 3.78, "voiced": true}, {"stem": "n7patter7218", "line": "Who put a speed bump in the sky?", "duration": 2.52, "voiced": true}, {"stem": "n7patter7219", "line": "It's Baltic! Ma nipples are changing the radio!", "duration": 3.82, "voiced": true}, {"stem": "n7patter7220", "line": "Hang on. Did we leave the dug at Greggs?", "duration": 3.83, "voiced": true}, {"stem": "n7patter7221", "line": "That's no turbulence. I had a vindaloo.", "duration": 3.82, "voiced": true}, {"stem": "n7patter7222", "line": "Sod the sat nav. Follow the smell of chips.", "duration": 3.92, "voiced": true}, {"stem": "n7patter7223", "line": "Mrs Claus thinks I'm at the bingo.", "duration": 3.76, "voiced": true}], "quips72": [{"stem": "n7quips720", "line": "That's a Glasgow kiss. Tongue costs extra.", "duration": 4.29, "voiced": true}, {"stem": "n7quips721", "line": "Jingle these, ya fud!", "duration": 3.9, "voiced": true}, {"stem": "n7quips722", "line": "Girders in. Fillings oot!", "duration": 3.97, "voiced": true}, {"stem": "n7quips723", "line": "That's yer peas. Now eat yer bloody peas!", "duration": 3.96, "voiced": true}, {"stem": "n7quips724", "line": "Buckfast! Comes wi' a free court appearance!", "duration": 3.91, "voiced": true}, {"stem": "n7quips725", "line": "That'll be two quid. D'ye want it heated?", "duration": 3.87, "voiced": true}, {"stem": "n7quips726", "line": "Incoming teacakes! Mind the bloody foil!", "duration": 3.86, "voiced": true}, {"stem": "n7quips727", "line": "Size nine. Special delivery, ya rocket!", "duration": 4.0, "voiced": true}, {"stem": "n7quips728", "line": "Forty per cent? Did I just buy the council?", "duration": 3.97, "voiced": true}, {"stem": "n7quips729", "line": "Maw! He's looking at me again!", "duration": 3.78, "voiced": true}, {"stem": "n7quips7210", "line": "Cumbernauld! I've just overtaken masel'!", "duration": 4.11, "voiced": true}, {"stem": "n7quips7211", "line": "I asked for the exit. They gave me a flat.", "duration": 3.96, "voiced": true}, {"stem": "n7quips7212", "line": "The Wheatsheaf? Park the sleigh. I'm walking hame.", "duration": 4.07, "voiced": true}, {"stem": "n7quips7213", "line": "Pepsi! Out the pub! You're barred!", "duration": 3.91, "voiced": true}, {"stem": "n7quips7214", "line": "Two giant horses. Who's picking that shite up?", "duration": 4.03, "voiced": true}, {"stem": "n7quips7215", "line": "Ben Nevis! It's aw downhill fae here.", "duration": 3.68, "voiced": true}], "towns": [{"stem": "n7towns0", "line": "Kirkintilloch! Somebody\u2019s parked a boat in ma parking space!", "duration": 4.34, "voiced": true}, {"stem": "n7towns1", "line": "Bishopbriggs! Even the bloody trolleys have got sat nav!", "duration": 4.11, "voiced": true}, {"stem": "n7towns2", "line": "That\u2019s the canal, Rudolph! We\u2019re no a pedalo!", "duration": 3.55, "voiced": true}, {"stem": "n7towns3", "line": "I asked for a lock key. He gave me a Yale!", "duration": 3.89, "voiced": true}, {"stem": "n7towns4", "line": "The Triangle! Three sides and still nae bloody exit!", "duration": 4.16, "voiced": true}, {"stem": "n7towns5", "line": "That trolley\u2019s got a better turning circle than this thing!", "duration": 3.93, "voiced": true}]}};
const audioPack={"blast": "assets/bf8868bba0f2f3e38c71fc69.mp3", "bomb": "assets/cc74f69f368fff2f53dd5369.mp3", "gun": "assets/a74a6f155a31648eb92efa5e.mp3", "pickup": "assets/4764cae39eb2a8aba3c476a1.mp3", "rocket": "assets/1ee212b2777f0272287b0f91.mp3", "roll": "assets/2b338f8a5a439967868d93b3.mp3", "music": "assets/5040b3b955ec6f63214bf8d3.mp3", "antler": "assets/0612c1c247387d490efed786.mp3", "belch": "assets/38b4c4ef4abe759bf4e4264d.mp3", "bossvoice": "assets/872d36de56dd6338b55d05b3.mp3", "breach": "assets/97c10e3abe9f7f02f1f96169.mp3", "bruvoice": "assets/a503633b8514345978784ec8.mp3", "ceilidh": "assets/32b6cf948711b26cfbc45d35.mp3", "coffee": "assets/38b3dd269cfc06d4ca37472a.mp3", "cone": "assets/da07dbcf3310d7f73a2c03e8.mp3", "crowd": "assets/5f0ac5a5403395fce17af0f4.mp3", "duel01": "assets/10fa36916624eb5c9fe6fe63.mp3", "duel02": "assets/652292d1408f87ceae9ab37e.mp3", "duel03": "assets/525a53fd4a234513df076f2f.mp3", "duel04": "assets/b9d1a75f0a59246f388d3362.mp3", "duel05": "assets/e2d84d8f53fbe5483f4f2f91.mp3", "duel06": "assets/a60b95dda6e62cbbd2ed9a56.mp3", "duel07": "assets/eb02afcf76ea2d311858828c.mp3", "duel08": "assets/054771a441a3cc7001e95718.mp3", "duel09": "assets/2c0bbf40ab2ea9fa82fbab92.mp3", "duel10": "assets/5609f44de2e87989e02bb240.mp3", "duel11": "assets/7c9479a52c664a3a702c4340.mp3", "duel12": "assets/ec017b6626f58a5591e4dbfd.mp3", "duel13": "assets/e4c37c127871a84381423831.mp3", "duel14": "assets/0e90b145a6e50c677bacb40c.mp3", "duel15": "assets/d58371e4f23c2e4e58a0fb79.mp3", "duel16": "assets/3e59f8e3b84611f05959ed04.mp3", "duel17": "assets/ab26e5d74c0118a782bd6286.mp3", "duel18": "assets/bdf4f3d8634a1db9b9d9d500.mp3", "duel19": "assets/eccce4738d2d0cacdbaca36d.mp3", "duel20": "assets/fcc361fa1c3d6f9bdef723f3.mp3", "duel21": "assets/5175ab491b6416e5ddf8ae73.mp3", "duel22": "assets/a002477527dfb7c5a9374244.mp3", "duel23": "assets/40d924d5fa9fe3794b7b028c.mp3", "duel24": "assets/12d921846a7139b9c8128327.mp3", "duel26": "assets/0eb8787704db1b1a9cde79ef.mp3", "duel28": "assets/b3974a9e7a68226cd319e60b.mp3", "duel29": "assets/e4e7e26a11addab21a01277f.mp3", "duel30": "assets/750369d48135e719b303faee.mp3", "duel31": "assets/788d7bbf159bb06fd4736848.mp3", "duel32": "assets/012119eaa61f4338ecb82a8a.mp3", "duel33": "assets/87bd9e4f6b038256ab263253.mp3", "duel34": "assets/c2ee5ae64bafee7a1cd8331f.mp3", "duel35": "assets/02dc7dc5205c48af646ecd68.mp3", "duel36": "assets/5d3505ab3a1d7a47e4f5c888.mp3", "duel37": "assets/96d2f0faafaafc50ca116b77.mp3", "duel38": "assets/29da09dfa55740e4b17c5259.mp3", "duel39": "assets/a4dff6901da8fae30fe18450.mp3", "duel40": "assets/2973ce1d9cd6c2998501e40b.mp3", "duke": "assets/9d08d520be72973a827b7630.mp3", "fart": "assets/50b640058b3f117ad364495b.mp3", "fm01": "assets/888d218318af2beab3574a51.mp3", "fm02": "assets/d9fc14b46a85bc7ae9467368.mp3", "fm03": "assets/a7a12c7b84c4f2825f867bb7.mp3", "fm04": "assets/65caba26915308a82a74a955.mp3", "fm05": "assets/9bf42738dda3295c3ec72b44.mp3", "fm06": "assets/8ed9c151221fb23298fda17c.mp3", "fm07": "assets/47b91fac55b7731845e0b7de.mp3", "fm08": "assets/22446bc0024c36765ed8de21.mp3", "fm09": "assets/6bb6c71167070bd4862f8098.mp3", "fold": "assets/db48562818e25be3ca289a84.mp3", "fx72_0": "assets/16383843f51bc21c58756187.mp3", "fx72_1": "assets/8dff8a0198acc2b8801182cc.mp3", "fx72_10": "assets/83ae452ff9a175230a6095c5.mp3", "fx72_11": "assets/0bb975b017ffa9cb17713f32.mp3", "fx72_2": "assets/0da360d1ff354e5202032b21.mp3", "fx72_3": "assets/e329e20c55acd4319fad7e86.mp3", "fx72_4": "assets/6e249adac458499cc61c4824.mp3", "fx72_5": "assets/47ac5e32bc06db2105effccc.mp3", "fx72_6": "assets/f72b38ce977c3b929b3e05b7.mp3", "fx72_7": "assets/7649a4fe6769929fccf2e96f.mp3", "fx72_8": "assets/5e88abafb50689706bc548d7.mp3", "fx72_9": "assets/bb11e599947f476a4e85a9ca.mp3", "glassfx": "assets/5aa701ec9b7565764d392ddb.mp3", "hammer": "assets/8d03d0b21b05b542f7b35c60.mp3", "hit": "assets/66f6dfb97bb4b8df74a4f5e1.mp3", "icebell": "assets/430393ba2ad3318801ffd6bc.mp3", "leather": "assets/9ddd9cbea31c53655cd15067.mp3", "lez": "assets/378a17c7042812a16d6c6adc.mp3", "memory01": "assets/8f19f87e013a91bc9f080d80.mp3", "memory02": "assets/da6c2a87cbf614337e127536.mp3", "memory03": "assets/4845112c6f7a1813ff854890.mp3", "memory04": "assets/520bac3a7e8cf7fcac742bfc.mp3", "memory05": "assets/757b3039c10c1d691a56e55e.mp3", "memory06": "assets/77445be75a60e4b71c8a0b56.mp3", "memory07": "assets/3f44bc06d7a288870eca6c63.mp3", "memory08": "assets/30840fc0d863ce8c4cbd5f23.mp3", "memory09": "assets/a836c2b4d5bab7073a52f41a.mp3", "memory10": "assets/d83c27b93bc9799707dd2663.mp3", "memory11": "assets/b035d33c64d15f91a960a2e0.mp3", "memory12": "assets/ef4abfb00cc10f1ddea9e46c.mp3", "n7alien0": "assets/61cab1585bc1b7cab7960d73.mp3", "n7alien1": "assets/ba4cb0ffaed6298326acde90.mp3", "n7alien2": "assets/ce1fe3218479d344b238f70a.mp3", "n7alien3": "assets/c2282034148c94b8a12e08e0.mp3", "n7boss0": "assets/b8ce05bb7333c40e07964d8f.mp3", "n7boss1": "assets/17f3bb066655d7a5a5f8f65a.mp3", "n7boss2": "assets/4a67fd8e97ca90a8b909dffe.mp3", "n7boss3": "assets/630ff7ad98208c39fa207195.mp3", "n7boss4": "assets/3db1850f90b3b57da48449e0.mp3", "n7boss5": "assets/1f6c0ee29c38b1c3f977955e.mp3", "n7boss6": "assets/266491e06ccf5cfd42284d6b.mp3", "n7guest0": "assets/44767e50daa087c76870e330.mp3", "n7guest1": "assets/ddb8802bc8a3ae189604d80a.mp3", "n7guest2": "assets/ce648e2f4e65c71c2f042389.mp3", "n7guest3": "assets/f1cefafc8e5746bde124464d.mp3", "n7hills0": "assets/7b774ab1b8b311dbbbbfc2b4.mp3", "n7hills1": "assets/da64ec351948aeb506312224.mp3", "n7hills10": "assets/ea522519292cd53ff158f176.mp3", "n7hills2": "assets/a6420938fcb6daff7267ea4d.mp3", "n7hills3": "assets/e432e3b8e696dfc70db0eb6a.mp3", "n7hills4": "assets/c3340165ccf317ee1f28e7fd.mp3", "n7hills5": "assets/756db9e2ee2cf984e01c4a06.mp3", "n7hills6": "assets/58af6a85803e1b09e2e8f5f2.mp3", "n7hills7": "assets/91886bcd71beafa035128270.mp3", "n7hills8": "assets/2eb2e352dcedd107ca99c720.mp3", "n7hills9": "assets/0bb78276e96c5b29d5a4ef5f.mp3", "n7intro0": "assets/2a01bf1ad4ddde188cac5b99.mp3", "n7intro1": "assets/3a71f6d0caac551cb4d4831b.mp3", "n7intro10": "assets/9e9dab183642aecdab553fac.mp3", "n7intro11": "assets/b2bfc9c01e5dfce27b880389.mp3", "n7intro12": "assets/aedcdb15e70d2a3247f23466.mp3", "n7intro2": "assets/503145b0449557887fd987fe.mp3", "n7intro3": "assets/af1e9bcf466ede0c42a1bf5f.mp3", "n7intro4": "assets/6bef354c139a447f1d162d51.mp3", "n7intro5": "assets/395d85383be81068604ef30c.mp3", "n7intro6": "assets/0d349cce90c9265b0302d05b.mp3", "n7intro7": "assets/5c2bccf0f0a6a4b66f6c01f2.mp3", "n7intro8": "assets/031a118627c923e9e730c22c.mp3", "n7intro9": "assets/4d62265bf3568ff746fc4f65.mp3", "n7lords0": "assets/a5eece3702b2800c18879ec3.mp3", "n7lords1": "assets/6414073cb38080dae1355168.mp3", "n7lords2": "assets/8b382c3eb8991c1f26223c65.mp3", "n7new0": "assets/80f5fb8e6eb7f4fc72e1fc04.mp3", "n7new1": "assets/05e0d8a618dd8f4e3d4d89f2.mp3", "n7new2": "assets/215a169305c354c3ebfe57a9.mp3", "n7new3": "assets/57873bf4f9d2fa5fa8342b6d.mp3", "n7new4": "assets/9469cf99ab671a8e02bd8076.mp3", "n7new5": "assets/f85f8aec795dd93b90faf801.mp3", "n7new6": "assets/2ab3e0a4caa210d840c33519.mp3", "n7patter720": "assets/f579e8162aaf18c5cbcf3a7a.mp3", "n7patter721": "assets/91f9365c6389e0945cd5f204.mp3", "n7patter7210": "assets/5a6cd0380c589a9a6c7fa79a.mp3", "n7patter7211": "assets/5f1ef5725884dacc56ed7075.mp3", "n7patter7212": "assets/b85aa466784b34fac11159c3.mp3", "n7patter7213": "assets/856545120ba72c3accdf2b1a.mp3", "n7patter7214": "assets/089587cd20b3bc2da7131e33.mp3", "n7patter7215": "assets/ad441d6065d0b76d650c496e.mp3", "n7patter7216": "assets/b532b84c14369dc4f410f56d.mp3", "n7patter7217": "assets/9e6cdc8030c70cd6bf31b4c7.mp3", "n7patter7218": "assets/f222fdc1e541b5cc91596f2a.mp3", "n7patter7219": "assets/1efb139b6cc8a3afabc9de48.mp3", "n7patter722": "assets/310aa5da1d5b8c1913fb189b.mp3", "n7patter7220": "assets/1bd3d5880d8076ad7f062466.mp3", "n7patter7221": "assets/df7653e192a53e1335744ffb.mp3", "n7patter7222": "assets/bc9ab8882543df6bc700a927.mp3", "n7patter7223": "assets/a39890a96c4adc212f883b8c.mp3", "n7patter723": "assets/d174f05240e147a7abd336ed.mp3", "n7patter724": "assets/71d1e2eae2703a7ac771756e.mp3", "n7patter725": "assets/19a3c7f84d1376383badecfe.mp3", "n7patter726": "assets/16d29263acf4bbb3891f84a0.mp3", "n7patter727": "assets/f08bec1d8c8daf91d86a6a88.mp3", "n7patter728": "assets/e7618fe43c230b89006e7c3c.mp3", "n7patter729": "assets/eecb0efb29737a135999ec09.mp3", "n7quips720": "assets/d224f2086464b4b92e6a65b0.mp3", "n7quips721": "assets/d60769687a53d0249b52f62b.mp3", "n7quips7210": "assets/a7de3defc6f6a2957d456307.mp3", "n7quips7211": "assets/21d4137858d1070211296c44.mp3", "n7quips7212": "assets/99a36e192c58746e9a235ce8.mp3", "n7quips7213": "assets/0fd558c77edbc1d811a5ce48.mp3", "n7quips7214": "assets/01353bdabf30509b56ba0d80.mp3", "n7quips7215": "assets/20308a1d700b622a325e594c.mp3", "n7quips722": "assets/5fe5f84293157a52be34d952.mp3", "n7quips723": "assets/f9916100a5e13899171c56da.mp3", "n7quips724": "assets/13f532b4e52c816dc7f5f644.mp3", "n7quips725": "assets/a9b56fcc961502b56bc8109f.mp3", "n7quips726": "assets/ba395e3810b3cc11c4b2cd00.mp3", "n7quips727": "assets/4f6126003275c8531d86fe62.mp3", "n7quips728": "assets/bc9ae0b3bb828be1965cccf4.mp3", "n7quips729": "assets/c4d02d40459f14a3e98250f1.mp3", "n7reply0": "assets/57e1e584734a21e9d0dc02c5.mp3", "n7reply1": "assets/cef8204bb7e45e671499e445.mp3", "n7reply10": "assets/5e60eeaa84362a2ea8a01178.mp3", "n7reply11": "assets/fffab62dc9a300197e99076c.mp3", "n7reply12": "assets/1ec49072282a6750ea5bed32.mp3", "n7reply13": "assets/5451a2a8b91060c7aca73c49.mp3", "n7reply14": "assets/7349644d50e89f944110d61b.mp3", "n7reply15": "assets/703341bbbf6359832b56372a.mp3", "n7reply16": "assets/da8abae195164e12a4ec5b42.mp3", "n7reply2": "assets/b7367411f1a0e0c5ddf7a207.mp3", "n7reply3": "assets/4f21375c513deab5a320f1ca.mp3", "n7reply4": "assets/ce946a636c244d991b563a6d.mp3", "n7reply5": "assets/35c3e3f620472f0cc703e021.mp3", "n7reply6": "assets/42812a131cc81e2cb48fe75b.mp3", "n7reply7": "assets/5a495471e265d9b581ebdebe.mp3", "n7reply8": "assets/a28420a40109200a34743a79.mp3", "n7reply9": "assets/f22e419e0b0de137546ee0f6.mp3", "n7towns0": "assets/585f688689dab4ca7931aecd.mp3", "n7towns1": "assets/b106b32104dd3ed50afd16a4.mp3", "n7towns2": "assets/0016ebbb51a0a50914be2e1b.mp3", "n7towns3": "assets/a8e907c6223c419d9791fd4f.mp3", "n7towns4": "assets/0003eba912b0975b3f92ab2c.mp3", "n7towns5": "assets/9709bbb0d0d8fee1087bea8e.mp3", "novaSfx": "assets/cbaf3bae37a4557b5d9b9a23.mp3", "rave": "assets/66a4e39ad9b14996a678de88.mp3", "referee": "assets/85b524105e82e8dd90ff18b6.mp3", "reroute": "assets/b14d974411369229abecdff0.mp3", "roar": "assets/e80c38463c2e146d7168096d.mp3", "rollon": "assets/2e76014ab160bccdee4b997e.mp3", "route01": "assets/1986c016071e6f15194b24ab.mp3", "route02": "assets/2a0258759c1e05bf0ad6881e.mp3", "route03": "assets/423f167ade23ebb368e0d489.mp3", "route04": "assets/29b398f37a1c851519ad085b.mp3", "route05": "assets/ae7c25b28b47b6c993f85ab0.mp3", "route06": "assets/2f69af23615789d74cb9c223.mp3", "route07": "assets/4aa292f26be7c11eda640a48.mp3", "route08": "assets/23c999e7f0453607eddfbd1b.mp3", "route09": "assets/e14b45a6b299129dcf8928cd.mp3", "route10": "assets/59955602dbda4e68149b2a1f.mp3", "route11": "assets/a8276721123dc4cfe9d4eb35.mp3", "route12": "assets/658cb553993fbc6f77da98cc.mp3", "route13": "assets/9ba29da96b6a389ade6aedd6.mp3", "route14": "assets/26f558c8da7ebe6672520740.mp3", "route15": "assets/7c90570ef204fdf0056fd88f.mp3", "route16": "assets/ff4c61febf6c272b2d5b62bb.mp3", "route17": "assets/aaac67b38523fbde8fee5d9d.mp3", "route18": "assets/d7d0444261361e565d987c7b.mp3", "route19": "assets/2304353dd5fa47a2e3565c83.mp3", "route20": "assets/268df93ab2e043906e553d53.mp3", "route21": "assets/6bd93fbafd9d1acf77c3bd8a.mp3", "route22": "assets/349c21640bcf4358d93eeda9.mp3", "sausage": "assets/12d9e6064bb378e9de40ba4e.mp3", "slab": "assets/4eb24c39d6e4402b896876d8.mp3", "start": "assets/d14c8b17cd268d83eb5d24a5.mp3", "swarm": "assets/2a10d62d227d1df5b8b7ee9e.mp3", "tail": "assets/e427283cacd3e49a018aa5b8.mp3", "taxi": "assets/ca6c0665829e92038be79917.mp3", "tech": "assets/04bd6f59555fec5a256f4636.mp3", "terrace": "assets/06d4b87229fe67a70b5e7e4a.mp3", "thunder": "assets/842a5f96fe9ee1df54d7281a.mp3", "tracker": "assets/0160629cb141eac57c462995.mp3", "trambell": "assets/e2d34ce6b5d194543c92fa32.mp3", "v01": "assets/b1d673d562c43b03f4765553.mp3", "v02": "assets/c147472e56d260b31c1f064a.mp3", "v03": "assets/dd037f6974895bc46b707213.mp3", "v04": "assets/5e5d13ef774510deb3e2c914.mp3", "v05": "assets/998b4043dec7ce394248b374.mp3", "v06": "assets/eef3a4eb28f6bff923e7f5a6.mp3", "v07": "assets/fc32ef3377503416668cee22.mp3", "v08": "assets/648c4709c296227ea3f6375a.mp3", "v09": "assets/6e55b928f3bbf7948e93d10b.mp3", "v10": "assets/f200c499eac1697e0391c6c0.mp3", "v11": "assets/855f515ad5e72b07c43f7c61.mp3", "v12": "assets/ac21d8034b2a2d7a722de46c.mp3", "v13": "assets/a5cffcb049e736b362d9322f.mp3", "v14": "assets/bc71511dd6e488403c7c5233.mp3", "v15": "assets/dce47acd15cd540d6133eb1e.mp3", "v16": "assets/2b434406a1219a7fb918cdc9.mp3", "v17": "assets/a38fa2df91f062fdbca17547.mp3", "v18": "assets/8eed5c82b674bf0beaf2da0f.mp3", "v19": "assets/a2dd086461ed963958ecb914.mp3", "v20": "assets/472c859d5f01ce09a9232d65.mp3", "win": "assets/3bfc4c5ae7648c51ab05bdbd.mp3"};
const artPack={"ape": "assets/ba1e7ec29c34e02615849af8.webp", "armadillo": "assets/8d5cb31142ea27dcc74bd5ee.jpg", "ashton": "assets/8d5334e89c5fabd9cf7c394a.jpg", "bakery72": "assets/bb079f6ddd6a3586ba12fed8.webp", "banger": "assets/1e7429c09e8edd15c0f248e7.webp", "bargain": "assets/46239a5d2b20b875a98972e4.webp", "barras": "assets/c9aa03dde2cbb2b45e706a7c.webp", "blyth": "assets/2c9a1ba02ffc28a9f62898d9.webp", "boost": "assets/c58ed7783e308439b31c06e6.png", "boot": "assets/df794c76f28bcc7632618726.webp", "brewbot": "assets/c88e4d35afd7e57e76976fdf.webp", "briggsCross": "assets/89c61a3727d869fefc275a38.webp", "briggsDrome": "assets/2f7ad441aa03ddac9e3896d1.webp", "briggsLibrary": "assets/dcc36ce06311a8e00905b6d5.webp", "briggsManor": "assets/b7c5a35813ce05e918a9e928.webp", "briggsMarket": "assets/300a5cd8891d2486af8661fb.webp", "briggsQuins": "assets/a93dfd10d649bfc039afc392.webp", "briggsRetail": "assets/1c1c8945ef0e6ad67a78a1f6.webp", "briggsStation": "assets/6ef0e31d8a0a318f87a2ccea.webp", "briggsTriangle": "assets/6fcff096bbf9c1c9c5adfaef.webp", "briggsTunnel": "assets/ceda9c701b712f65ba4ae8df.webp", "bru": "assets/37a52fca98a14a679265c40c.png", "bru1901": "assets/03eb622b6e68969bf99d1b1f.webp", "buck": "assets/7152309c6f9be1bdf512f366.webp", "bus": "assets/6e2d6cb8475e26d6d437090f.webp", "busMap": "assets/840cf72de7c6f26d3e81c66b.webp", "byresRow": "assets/b9db5b72055f9a46caadeced.webp", "capital": "assets/277fc4284bbc623ba2a366e9.webp", "car": "assets/cfe1cb949ef2ba2b188251e1.webp", "cardA0": "assets/29cc20b7fe2d15db8399b18d.jpg", "cardA1": "assets/9cd5a62dc8cc40ab7d382806.jpg", "cardA2": "assets/1120c207d8cb4d656a41effc.jpg", "cardA3": "assets/7e12553074be196e5d758b4f.jpg", "cardA4": "assets/0fa38a3a005847d5e95b2436.jpg", "cardA5": "assets/98d5d0ebd1a1c17d37423d83.jpg", "cardA6": "assets/72adc5a55401a109c0919791.jpg", "cardA7": "assets/7641b10f3f0e8ab90c6d1cc4.jpg", "cardA8": "assets/e5c988b136984f235f85ecbb.jpg", "cardB0": "assets/806597df5f062b5452b475f8.jpg", "cardB1": "assets/7535adbf5be5d7490c75340e.jpg", "cardB2": "assets/e4f1025529555cc3fe29bc32.jpg", "cardB3": "assets/422492760779e9c3368b47e8.jpg", "cardB4": "assets/03c2e1e57a0cfeecad1e1a41.jpg", "cardB5": "assets/7901e4c79a8de9001ae0db90.jpg", "cardB6": "assets/f177c9e39bb259aaab35461b.jpg", "cardB7": "assets/f52c91f4b7f48ac3d95a69dc.jpg", "cardB8": "assets/69744643d2b344b72e3fe95c.jpg", "cardC0": "assets/294e392997b92e827919484e.jpg", "cardC1": "assets/c82cb4c580c324c045197046.jpg", "cardC2": "assets/5c36c3ac1140d7ffb5fa9b1e.jpg", "cardC3": "assets/26c931cc0edefef92f25e123.jpg", "cardC4": "assets/7cedf19741581c301ae385fe.jpg", "cardC5": "assets/e1f2c5374dd602587ea8237e.jpg", "cardC6": "assets/f50a4180f6b82becb672a448.jpg", "cardC7": "assets/de7e7b0502ad975000bae545.jpg", "cardC8": "assets/6e1b4c32777f00c7c0186975.jpg", "carnival": "assets/2ef4eecfee363543399d2790.webp", "case7": "assets/b5de5d2de24dbe933d7673c1.webp", "catalogue": "assets/147ceabd75300bf3d573832b.webp", "celtic": "assets/4de0b8159ea1d589b187f866.jpg", "chips": "assets/ffc78dbdf9585432760a1bab.webp", "clubs": "assets/85eced31deec22228145783b.webp", "clutha": "assets/9b9ce61b002de2cb209a787c.jpg", "cluthaQuay": "assets/1c772ff620e909dc7d3703ed.webp", "clyde": "assets/df3972ff1481418dcb46896e.webp", "clydeSide": "assets/e94288769fb68f81c7d02b86.webp", "cone": "assets/99702798575dc03ec81d5469.webp", "coo": "assets/0276572488702161160003bc.webp", "corners": "assets/21b0189309716cdf08052bac.webp", "cover": "assets/ce8118df809c14e9b4670ec4.jpg", "crane": "assets/d7983ef0a99866ca831c6700.jpg", "crossing": "assets/f68a549b974f2c2aa02e653d.webp", "cybercoo": "assets/da89fd7f98fa30c00afc57e2.webp", "deliveroo": "assets/329e81b01129d6ca0ce5ab07.webp", "dodgem": "assets/446730d6885a267467f72bdf.webp", "dragon7": "assets/d81f3365824207f16d7eabe7.webp", "dram": "assets/60ea26f642baf582256b98f0.webp", "drone7": "assets/0a33aa622b8fad34c7735aff.webp", "duke": "assets/b61522bc77500ee02f32924d.webp", "eagle7": "assets/874f8c40bb1ffaca458b0980.webp", "elf": "assets/19763f2c39ae142eb4727352.png", "enochMap": "assets/84b6846130c4bff44ed166c5.webp", "ewe": "assets/5302ebdef16a1bf31b9933dd.webp", "fallCount": "assets/6c736a58aa3a94420307c019.webp", "fallNorth": "assets/a497277b4084321ebe597f92.webp", "fallQueen": "assets/84f3e28211f37b9966f3d2dd.webp", "fallShoe": "assets/7efb77de1c671cab27915a57.webp", "fallSouth": "assets/418d04c9094fb655d198007d.webp", "fallWaxy": "assets/ca8ee5097591809bbcb165fd.webp", "fare": "assets/fe231d174f84f848761e939f.webp", "festival": "assets/2c0e576b2fd7ed4ee6eb7946.webp", "firth": "assets/357a48371698c8fefd95e257.webp", "fish": "assets/1b3e008dca90e54711091261.webp", "foal": "assets/32f225265cea627007b2f8b0.webp", "football": "assets/7ff31cf1d8a3c74038bffce7.webp", "gable": "assets/7b82949c1cffc02c6ead68db.webp", "gables": "assets/1f037283a71a00f3a25d35a7.webp", "gallowgateMap": "assets/ddf033b502146d25cdc08a75.webp", "garage": "assets/c7a9d76a934ceeca1910ada2.jpg", "garden": "assets/4c01825b88075c16b539e3cb.jpg", "gardenMap": "assets/a69a9502bc4e8325353b5caa.webp", "gargoyle": "assets/f9633088f9596ae7aa603c35.webp", "gift": "assets/91ed6789d3a9a66b10edb305.png", "gigs": "assets/d8eae5d22bd79da76c1edb5e.webp", "glass": "assets/ce7f03529a52afcfcba9aecb.webp", "glove": "assets/39fc710c2ca485bd5cf884fa.webp", "greggs": "assets/f10ae5fea94772ad4dac33d1.webp", "gull": "assets/3a8447bc4fc53a01b0b76ba1.webp", "haggis": "assets/2da77f1d5c7715424cfbf5e0.webp", "hall": "assets/8dddeb06c03be2c4ea1c327d.webp", "hampden": "assets/c548793c79414fa13f7e99f3.jpg", "hampdenMap": "assets/29d1d56db2c62cecb42713d1.webp", "hampdenPitch": "assets/94436f48635d145e94a98422.webp", "hayMap": "assets/79467c2805100d7ba69987ca.webp", "hole": "assets/312bc88912ca1129e7014f51.webp", "horse": "assets/3e24fd5f035a59dfe9d3e264.webp", "hospital": "assets/a0bc134807e12030e7e27bbf.webp", "houses72": "assets/7ee076eb37ea924b5f411574.webp", "hover": "assets/2dfc042ccd5b99dadd64be58.webp", "ibrox": "assets/a7c912680b0eb3de66dc9b5c.jpg", "ibroxMap": "assets/f0f8756cacc02ef8eba14860.webp", "iceking": "assets/3181722b676294d325eb5415.webp", "jet": "assets/d8cd03b6d155de600d0dee97.webp", "justeat": "assets/cc0bdfe988c08c2e4a88dce2.webp", "keg": "assets/022daea38b9c880fd4c29453.webp", "kelvin": "assets/c0453d4d4623e81307eb32f3.jpg", "kirkyBridges": "assets/676f21fa355d999930f618e9.webp", "kirkyCanal": "assets/ed21708175030086b433b996.webp", "kirkyClock": "assets/33d9afb97565ab0dae1b35dd.webp", "kirkyFort": "assets/f1eefc9abed9ca4ff4bbd118.webp", "kirkyHall": "assets/f4b8da255ac1c682b3788c8a.webp", "kirkyNonnas": "assets/2e344a59e192d8fe41f304ec.webp", "kirkyPuffer": "assets/03649ef0de4a3d5a580cbaac.webp", "kirkyShops": "assets/3315a566ea5118d9ca81ef6a.webp", "knight7": "assets/d963acaee72711baf907f459.webp", "lid": "assets/e56208bdd95ca61bdc75655f.webp", "loc_anderston": "assets/fa770cc2b80e7b1ef40aaa1c.jpg", "loc_armadillo": "assets/61a5928179b867b3dc7ebe9f.jpg", "loc_ashton": "assets/9483f9bf9edf5980f8118793.jpg", "loc_bridgeA": "assets/0b6cfd2f122294d091132eed.jpg", "loc_bridgeB": "assets/8ce80b724222937854434704.jpg", "loc_byres": "assets/1019d78efc87f3d9de5beead.jpg", "loc_cardA0": "assets/d52942608cb4ae3a046b9fc2.jpg", "loc_cardA1": "assets/3e1c678607130da247fbb764.jpg", "loc_cardA2": "assets/b7bb6ca82c81c1862fb8ff44.jpg", "loc_cardA3": "assets/39c5cccc5ba3ac2aebef3cd7.jpg", "loc_cardA4": "assets/4bb78c123fcff59f622aec51.jpg", "loc_cardA5": "assets/0e1adce951ad4916c84366ab.jpg", "loc_cardA6": "assets/ddf68efa4b3f7c5c9329e726.jpg", "loc_cardA7": "assets/3e753004068c8034cf843d67.jpg", "loc_cardA8": "assets/4ceb2d65bb587e1f605eddd6.jpg", "loc_cardB0": "assets/e87de03d721e924c9cfad8f6.jpg", "loc_cardB1": "assets/09cf4adf8a021144e3f6c734.jpg", "loc_cardB2": "assets/b3cfbddeba1b0400bd00cbe5.jpg", "loc_cardB3": "assets/4dd53fb3bf973d02ca7484a1.jpg", "loc_cardB4": "assets/428adb37eb74290df973f5f6.jpg", "loc_cardB5": "assets/fc1e45b9abbcf27c42f7380e.jpg", "loc_cardB6": "assets/e536d922b432bf2fe2eb2dd1.jpg", "loc_cardB7": "assets/22f8a520fb8c0ae624fcedeb.jpg", "loc_cardC0": "assets/abba49683d212e3c789bbe73.jpg", "loc_cardC1": "assets/15327953e6a55168fdf2b093.jpg", "loc_cardC3": "assets/260b16dc9bfb4cbecc560600.jpg", "loc_cardC6": "assets/fbc1eec8b9b1fdfe7575a9e6.jpg", "loc_cardC7": "assets/a1ba1c610f8b3308978a0218.jpg", "loc_celtic": "assets/d137bad6956c03b9ca95923b.jpg", "loc_clutha": "assets/b6cd06584fb0f477bcac3162.jpg", "loc_clydeStreet": "assets/9f22f4d5b21edf0eb985d606.jpg", "loc_crane": "assets/4f4353f4b54287d58f263082.jpg", "loc_dawn": "assets/6debd88d3d1293a36d3f849c.jpg", "loc_forth": "assets/ca6f5a29179192aab7097167.jpg", "loc_garage": "assets/86a76fb0641af4b9c3ca7f3d.jpg", "loc_garden": "assets/6858aaee139babe863533e46.jpg", "loc_gart": "assets/a68543404414dd5c0da1e3eb.jpg", "loc_glasgow": "assets/f3ecf4e65f64659d79a6ef45.jpg", "loc_govan": "assets/7f806a66a56dcc436b26dad1.jpg", "loc_green": "assets/719c7e25b0f93305ddbaa20d.jpg", "loc_hampden": "assets/03d10954de47d93afbeacb81.jpg", "loc_haymarket": "assets/276fd8c5eff7e0a808b66077.jpg", "loc_horse": "assets/fd243353b2366c17719bb573.jpg", "loc_ibrox": "assets/3f0ec85074b90c725e1bac36.jpg", "loc_kelvin": "assets/3c1390e84540f59cdefb01d7.jpg", "loc_kingston": "assets/e5e4894f7bf57afd3449f4fe.jpg", "loc_monument": "assets/0462638c567e913611e4b2ba.jpg", "loc_o2": "assets/12b5132ceff701add00714e6.jpg", "loc_oran": "assets/f4ffc72dd8d41b3d013d5dca.jpg", "loc_partick": "assets/4f6ab3270fe1f6105672d3f4.jpg", "loc_princes": "assets/6a0799aadbf3e13e73d06f7f.jpg", "loc_pub1": "assets/95c2dab0ccd382b4caf7d552.jpg", "loc_pub2": "assets/c57f545e356a591130688a20.jpg", "loc_pub3": "assets/9b285960bd3a3d0737c91ac8.jpg", "loc_pubCount": "assets/c5a612cea324d859b81665ec.jpg", "loc_pubNorth": "assets/1a5d49c45e8195794fa60471.jpg", "loc_pubQueen": "assets/b0cda1107036e444a592f024.jpg", "loc_pubShoe": "assets/c7173de1e4075f33b9e3d82b.jpg", "loc_pubSouth": "assets/53cf3bab895481a0c2460be8.jpg", "loc_pubWaxy": "assets/7fbb9b1824e516876a767241.jpg", "loc_riverEvening": "assets/23bbd6430b301b1197abc6b2.jpg", "loc_riverView": "assets/2e92c5342e9e90d65a0cb55a.jpg", "loc_riverWinter": "assets/440c0f6653867c13cd2ee299.jpg", "loc_scienceCentre": "assets/02deb9c480e7025ef3ab19a1.jpg", "loc_site100": "assets/f1a504c84b0a8a177c0c4970.png", "loc_site101": "assets/b8bc3a97ff9ba498a7f9df76.jpg", "loc_site102": "assets/b5869cd9f0581f82d7e72d94.jpg", "loc_site103": "assets/413cffb1754f42d9328c4b30.jpg", "loc_site104": "assets/75bcdc720daf31b625bad893.jpg", "loc_site105": "assets/04da133e8ee793ceaf192cec.jpg", "loc_site106": "assets/5222ed9a77efa50e95fc5a21.jpg", "loc_site107": "assets/1f67a9ee5f3c2788681c784d.jpg", "loc_site108": "assets/e51e2848b784510b2b162082.jpg", "loc_site109": "assets/1540196fb259dd404525a88a.jpg", "loc_site110": "assets/129f16f71982dd90b2494650.jpg", "loc_site111": "assets/982bdcd67adf23f784b28a16.jpg", "loc_site112": "assets/41ef7f873dea952b9d6cddbe.jpg", "loc_site113": "assets/822c3c6a2e464d6c6978cfc5.jpg", "loc_site114": "assets/2811d3710625dbc44e43f6fc.jpg", "loc_site115": "assets/ba465f0742f49c330658efb4.png", "loc_site116": "assets/40cad6d0bf48ac29b061cc9c.jpg", "loc_site117": "assets/13009509b6b76bc7f16796b6.jpg", "loc_site118": "assets/8de7a0bb58c096557005b31e.jpg", "loc_site66": "assets/40bef108cceaa43066944b1e.png", "loc_site67": "assets/00ba82cc43dfb2051981de7e.jpg", "loc_site68": "assets/c90018ee09d1fd3dd0e54014.jpg", "loc_site69": "assets/c1dd5848c5cebe14b3a8e51f.png", "loc_site70": "assets/f9ace8af21a7d0f197d223d0.jpg", "loc_site71": "assets/e9d9736ffb954050b60417e6.jpg", "loc_site72": "assets/92f382adb9c19c364029fe96.png", "loc_site73": "assets/0866d82235bd4f55d3042c8a.png", "loc_site74": "assets/9390749d561102025336bdc0.png", "loc_site75": "assets/774bded3d80465aecb056515.jpg", "loc_site76": "assets/0505bb4c3423da9d7fda9a21.jpg", "loc_site77": "assets/2ed65304d72cc8cd2460328b.png", "loc_site78": "assets/3a4e1520ac037c022430b854.png", "loc_site79": "assets/62f86139713579e7f8c1fd4b.png", "loc_site80": "assets/fa45f6b104d1d6d53303408f.png", "loc_site81": "assets/20b232fc77db67a0d76f6ddb.png", "loc_site82": "assets/2180f59b85da7978b0c30de1.jpg", "loc_site83": "assets/9a20d89c797d40095a8c19d6.png", "loc_site84": "assets/040b0912e7fc1b88baaae3ea.webp", "loc_site85": "assets/76ebce98939c70b07fa88f0f.png", "loc_site86": "assets/448accd74562d38e167f8ce4.png", "loc_site87": "assets/aeefc21831f75dd4b85b2fe7.png", "loc_site88": "assets/4408fd79f1c292ff1b52b1d2.jpg", "loc_site89": "assets/6fa87bca424a4d5d626dfc8b.jpg", "loc_site90": "assets/14c73ae3318e5e277fda0eeb.png", "loc_site91": "assets/bcbca584aa909619d6f5285a.jpg", "loc_site92": "assets/6ebefe87b7c85c67760d81d1.jpg", "loc_site93": "assets/c40192220f36cf4fa0eb8bf9.jpg", "loc_site94": "assets/104ad309f30c1a713a716477.png", "loc_site95": "assets/699380b1776144ad84ce4505.png", "loc_site96": "assets/363a17f581012f29d744740e.png", "loc_site97": "assets/efee84327fe4f41cc43b5556.png", "loc_site98": "assets/e0a1cba96a30b19cbab61ae6.png", "loc_site99": "assets/2ae3a9b54db8c402c13e5b67.jpg", "loc_square": "assets/dd50a99f64a486cb8e37637e.jpg", "loc_squintySky": "assets/c39c0e2114910577e7761963.jpg", "loc_stEnoch": "assets/aef885f4b711224082fd5881.jpg", "loc_strath": "assets/035902944b6f9f036809f14c.jpg", "loc_tallship": "assets/00c20ef149abb7fe59ad4cd6.jpg", "loc_uni": "assets/2a36f9cc63c0f87925e2ff54.jpg", "loc_waverley": "assets/cb0761f10b8c66eb5b06f670.jpg", "lord7": "assets/ae4b5953ca147416107caa13.webp", "map1": "assets/96c81b23a715379bd64e912f.webp", "map10": "assets/6ace7c40e0f9d5cfd02b003d.webp", "map14": "assets/505c869a232fe652f1da20bf.webp", "map21": "assets/bf60153db0fefb1dffaa0836.webp", "map3": "assets/e14a113da0119722164bc955.webp", "map6": "assets/7a3000e7fedf1cb1537efc84.webp", "map7": "assets/fd10705186e8e6338dc2df16.webp", "mars": "assets/19dce55ac094c62ccd6a1f8c.webp", "midge": "assets/f76b874791e592ceb784d0ed.webp", "midnight": "assets/71f1b84ebafc567523d0c62b.webp", "monarch": "assets/f75507ded18bdb63faf91b4d.webp", "monument": "assets/22832cd25689187d1c65301f.jpg", "museum": "assets/435b57df342b72285aae472d.webp", "nessie": "assets/47d7f20dcbbdfe757cf6b39f.webp", "night0": "assets/dedcdac744edec4cd53c1fcc.webp", "night1": "assets/af646432a48f7f3349e5f44d.webp", "night10": "assets/30341d2a4fa552071a6148fd.webp", "night11": "assets/fc2a5f372e039d77af170b9f.webp", "night12": "assets/a8de5cf6f15076943b80f179.webp", "night13": "assets/e229a44e16c02ea513138d94.webp", "night14": "assets/6cf817374c68ce4e88ed4f64.webp", "night15": "assets/3f327d23cc1085a56eb53594.webp", "night16": "assets/699bd0239a2bef46dbe9df67.webp", "night17": "assets/8e6afcdcda05dcbd49b8e4dc.webp", "night18": "assets/790ac06836aae5216c511eb4.webp", "night19": "assets/e605ae6be40b94707b625bc4.webp", "night2": "assets/a58f9119cf18df363065343f.webp", "night20": "assets/69102aab3a38a301ad965b89.webp", "night21": "assets/b084290efd370e2f4c82911f.webp", "night3": "assets/f12592fcfc0e3e39a63f9b5d.webp", "night4": "assets/8a557e0f50ee228c260656d2.webp", "night5": "assets/4a07415112c6cface4bd18db.webp", "night6": "assets/bde0cc7ad2a299c9bc9bccf4.webp", "night7": "assets/b245f98f5bd4248b3b8392fb.webp", "night8": "assets/5abe3a2263a7936096be7e52.webp", "night9": "assets/54788677ab66460278a29cfc.webp", "nightOwl": "assets/65eef47afe717ab9a2798f2c.webp", "nova": "assets/58285a04b5d73680e72c49fa.webp", "o2": "assets/511f9d9d22711e27c089dbc1.jpg", "old95": "assets/2c4967d5036af77f6d44d16d.webp", "oran": "assets/6b20de66fc344ae0da29b826.jpg", "orangeBus": "assets/50889fbcfa639117f979a092.webp", "owl7": "assets/21b31e9522a1e7b4c9caad91.webp", "pal": "assets/7bbc54f3f5ad8d3e2dbfe399.png", "parcel": "assets/c32b993c30e1cbf2b16b6ebf.webp", "peas": "assets/caa8bd79d1d19d70edeb71be.webp", "penguin": "assets/2fc8747610d19dd4494f0f9a.webp", "pepsi7": "assets/0dba514e714d021822eaea59.webp", "phantom": "assets/560f12a1051ff416baae367e.webp", "pigeon": "assets/ba0c4425d07c8d6d28620f86.webp", "pizza": "assets/9d3500ee641bb6f3b7727fdd.webp", "pool": "assets/eead077298aea8631a40ebf8.webp", "quay": "assets/ed88a2602951816e9afb7265.webp", "queen": "assets/4a9447d744c5dfe91c43b647.webp", "radio": "assets/513dfa195a70dcdcc0332b1a.jpg", "rambler": "assets/146f78a13fe6020889b47c3d.webp", "raven7": "assets/3a88fcd84b57ee9d785ca9ca.webp", "refbot": "assets/cfd1a6c29a2a6d19937738fc.webp", "retro": "assets/a0ff88ba2513d2b825631115.webp", "roll": "assets/d677f0b1b443a89ee6a63304.png", "roofs": "assets/5d8c86ebc5da818a0a53c49d.webp", "santa": "assets/5ab2e0205a459c41635618aa.png", "saucer": "assets/0d57fee84502706389e1ae18.webp", "savoy95": "assets/52bf29b57d07e3696bdb758e.webp", "science": "assets/c7f2fb7a90768a364078883d.webp", "ship": "assets/30d0ae110ef18dc85bd085f6.webp", "shops72": "assets/abd4a687f35cb0f7de957c3e.webp", "side": "assets/72e7f6f132c65ef05faaad5d.png", "sign7": "assets/479e4339958336e9683ed2ef.webp", "sink": "assets/ace88d29b4c981b151c89eb9.webp", "speedcam": "assets/274ba4813dcadc47ec14413b.webp", "spider": "assets/a003a1df86d41a3f4bbbcd94.webp", "square": "assets/a0cce9a7eaf35a4caf2c43ab.jpg", "squinty": "assets/8df70ab202f2e80b3f77701d.webp", "stadia": "assets/04c1298e3f83b905e214e152.webp", "stag": "assets/28c887300460fb2701715dd2.webp", "stag7": "assets/6c6a8efeeb863225122ccb01.webp", "stations": "assets/4ea1ed1e2a38968a02cb072e.webp", "storm": "assets/e707486bb7b88abf95ce7985.webp", "strath": "assets/75f46f3f93ecd7454c659a34.jpg", "strathMap": "assets/6760e93916827958bf96890d.webp", "streetMap": "assets/206b2f1440a4393f3b5713a0.webp", "strike": "assets/5e7533555c275358c48edb01.webp", "subclub": "assets/211c6bf34398db22feaedcd1.webp", "teacake": "assets/d5026ba25c49534870090fb0.webp", "tenements": "assets/2698f74c0c27fc13784bec2f.png", "torranceInn": "assets/268556ce0d555e55746b002f.webp", "tram": "assets/bfa22d3ffbb97e41f2d3ab43.webp", "trolley": "assets/f096d21c3ab057895d8118e0.webp", "tunnel": "assets/67bcf467a3a70e6f3ee5526a.webp", "tyre": "assets/884d58cc0f47d8a804f20966.webp", "uber": "assets/319c478567a3c9cfe0cd14aa.webp", "underground": "assets/32dd2b558620eac5a4c547c4.webp", "undertaker": "assets/bfa1735661c165f909746e51.webp", "uni": "assets/7917bbbdd5390bac58242425.jpg", "valley": "assets/c29d20ac921f2048c75d70b1.webp", "van": "assets/4df4dc40fa050d4783909171.webp", "wall01": "assets/1970db1fd3787959e25b6de7.webp", "wall02": "assets/465a5c057b84f39b6cde7bdf.webp", "wall03": "assets/d85a0a4956e86c65f9cfc792.webp", "wall04": "assets/54ab47cd43c67eb3105fa49b.webp", "wall05": "assets/4ee1c9655c756954a4c74bd3.webp", "wall06": "assets/1cda258c8e87e584be8d23dc.webp", "wall07": "assets/3c4a5fcbc68abab8e762e3f4.webp", "wall08": "assets/b4a31f85a731b75b4dc3fb45.webp", "wall09": "assets/4f0975ac64f7434cef7d1bc4.webp", "wall10": "assets/1f0fead5dd8c4193e3fbb4b1.webp", "wall11": "assets/0cfef5bf82667a4b91cab49d.webp", "wall12": "assets/eaff21b5f4ba1f8a1a1e4264.webp", "wall13": "assets/99c5c3441039d20dc25176a8.webp", "wall14": "assets/ecef47b890065c8ff3db6510.webp", "wall15": "assets/2f50a74bfa1e12f1a17a72ac.webp", "wall16": "assets/0ad9cfd8d213d3d0e87e2425.webp", "wall17": "assets/dae0aafea9a2b980f94f7b1b.webp", "wall18": "assets/08893da9df404a8bc80ed991.webp", "wall19": "assets/760fed66d6a7f1bbbe26e48c.webp", "wall20": "assets/6f0aec916d2f474b5348fe4f.webp", "wall21": "assets/b0e3aed049391c4001f7ce48.webp", "wall22": "assets/6fe2ffb8da380db51e1ca6a4.webp", "wall23": "assets/bc1bcfec16aa11ea9a2b9738.webp", "wall24": "assets/61d62ff1d763387e29b05fdc.webp", "wall25": "assets/757bb04489369508d9a5eae5.webp", "wall26": "assets/1310359196b0df518a16eb96.webp", "wall27": "assets/8d8061e73e7692475833ce17.webp", "wall28": "assets/0126cfb83f1cd0641974fddf.webp", "wall29": "assets/59333bcb2a681b4e79408b7b.webp", "wall30": "assets/75d1b49e7eff7c11f576773f.webp", "weather": "assets/4a15354f32277ee32964a8c0.webp", "west": "assets/a8df298ba59387c7b6171168.webp", "wheatsheaf": "assets/0c4d20cfd8b7c89278926d92.webp", "whistler": "assets/74cd0e53cd6f87be796eb1b7.webp", "witness": "assets/bba1625663aac99189b426df.png", "wolf7": "assets/dacdb22350d764a0a4fccae5.webp"};
const thumbURLs={"thumb_ape": "assets/a973b80d6edbac0857a6309d.webp", "thumb_armadillo": "assets/e26190dec39532de39bb8678.webp", "thumb_ashton": "assets/38e4cb7f52c1d163abe6a25e.webp", "thumb_bakery72": "assets/d06e5c4e9922f4d766f01394.webp", "thumb_banger": "assets/222dffbf6da2b72d39ab75a8.webp", "thumb_bargain": "assets/620b013cc20d2e39fa80055e.webp", "thumb_barras": "assets/cea657953fb4ec1176d79d14.webp", "thumb_blyth": "assets/0025c07be502a58810f1f2ee.webp", "thumb_boost": "assets/96a1b672d6fc4f24cdc5e595.webp", "thumb_boot": "assets/155b71e1880e5d3918a3ed26.webp", "thumb_brewbot": "assets/84f457fb4d1446629f15f70e.webp", "thumb_briggsCross": "assets/ea202cdf40cf573465d1b2ff.webp", "thumb_briggsDrome": "assets/8eb1026e58687cf3022a8b39.webp", "thumb_briggsLibrary": "assets/15166e549995dfc57bb6483a.webp", "thumb_briggsManor": "assets/0a26e6404c4be146c43b076f.webp", "thumb_briggsMarket": "assets/e1f826ddfe210fda85b9ce19.webp", "thumb_briggsQuins": "assets/9cce62e4066f36e0ff1231ff.webp", "thumb_briggsRetail": "assets/69fa6a60de92ebf03c9463d1.webp", "thumb_briggsStation": "assets/edf849ecce9fa2ca6d5da681.webp", "thumb_briggsTriangle": "assets/4d0d793052bd5c93524f9082.webp", "thumb_briggsTunnel": "assets/bf3f320f0e4a4d864571f39f.webp", "thumb_bru": "assets/32435d8955aadf0fdad13398.webp", "thumb_bru1901": "assets/72f1ca7da999bf60b4cfba0a.webp", "thumb_buck": "assets/db092311c851b0523b830305.webp", "thumb_bus": "assets/533dcbb28fafff60ebdadf1e.webp", "thumb_busMap": "assets/b1922d1b4da323469891c817.webp", "thumb_byresRow": "assets/745e8f58649186dfe0741262.webp", "thumb_capital": "assets/ebbf6f7e53a9dc455bee3e2d.webp", "thumb_car": "assets/6daea1fc1199ffab673b3306.webp", "thumb_cardA0": "assets/5d06108415d79ebca139636d.webp", "thumb_cardA1": "assets/2f5176fff33ffa685a9ba4d2.webp", "thumb_cardA2": "assets/3d1aa94a160de1bcdb585dc3.webp", "thumb_cardA3": "assets/23360525ad5e958232103050.webp", "thumb_cardA4": "assets/05892b33d5e084bf533ee651.webp", "thumb_cardA5": "assets/80a1545628885a3a952be45c.webp", "thumb_cardA6": "assets/d24383424aeca88dd937bd83.webp", "thumb_cardA7": "assets/39cdc5bc081a2d9897144fd3.webp", "thumb_cardA8": "assets/b8e5b4afd721d0966790a67b.webp", "thumb_cardB0": "assets/a12f6f1019184267affd3fe0.webp", "thumb_cardB1": "assets/78f3c9298f95b108c4fa7c64.webp", "thumb_cardB2": "assets/87da94e00eaddd71bb9b27c6.webp", "thumb_cardB3": "assets/d8b9abd3b3074a047f7a58e6.webp", "thumb_cardB4": "assets/ddae61a51783e93f6530770f.webp", "thumb_cardB5": "assets/2fab39cea9f87e69d98f87ca.webp", "thumb_cardB6": "assets/9d3aa772e822d551e3d8d0ef.webp", "thumb_cardB7": "assets/eb3625dbb51991975b03341e.webp", "thumb_cardB8": "assets/03a80238ee4d8fefece82751.webp", "thumb_cardC0": "assets/5552d520bd1a7ba3e9142b87.webp", "thumb_cardC1": "assets/e193755294f525de642250e3.webp", "thumb_cardC2": "assets/2f2e876f7395c5dd2a52ade3.webp", "thumb_cardC3": "assets/3b17c12631350c114aed42fc.webp", "thumb_cardC4": "assets/91de06e0f3bd756eb2afb9eb.webp", "thumb_cardC5": "assets/92413f129dae4583dc61f7f9.webp", "thumb_cardC6": "assets/07741ca2433bc03f3ec49390.webp", "thumb_cardC7": "assets/c1f47a312d8a05acd078f676.webp", "thumb_cardC8": "assets/33b6f9388fd17d0d2effb6e2.webp", "thumb_carnival": "assets/4f2b5585b22731efa03007b6.webp", "thumb_case7": "assets/db1243f54a29d09cf91d4a0d.webp", "thumb_catalogue": "assets/f03c6606539b3f186237571d.webp", "thumb_celtic": "assets/ce69b2b33ed857b0aece758a.webp", "thumb_chips": "assets/df68a1d384ee7540c94c1b5d.webp", "thumb_clubs": "assets/f839fb6648206d0355891940.webp", "thumb_clutha": "assets/249886d09877533d958922ad.webp", "thumb_cluthaQuay": "assets/2cbb395ce32505abf09e19de.webp", "thumb_clyde": "assets/909aec68906bb9c7c56c0492.webp", "thumb_clydeSide": "assets/e28f2874b387f0dccd9fca4d.webp", "thumb_cone": "assets/84a267d3c57da8e941524d43.webp", "thumb_coo": "assets/81684e1832a62c8ca0ebb48a.webp", "thumb_corners": "assets/59e1b1becd3deca540467486.webp", "thumb_cover": "assets/90a71e5f0fce966df92bc5f0.webp", "thumb_crane": "assets/19e65f438262e5646cf5f198.webp", "thumb_crossing": "assets/99577615b4d62041211c910e.webp", "thumb_cybercoo": "assets/2beef5a0ceaa1aaa9ce562f2.webp", "thumb_deliveroo": "assets/74508062f5ef15a9475a4977.webp", "thumb_dodgem": "assets/33d8715fb1b6de334292f60d.webp", "thumb_dragon7": "assets/38558995de779f666f6d516e.webp", "thumb_dram": "assets/c12b7f3350f61af44451091a.webp", "thumb_drone7": "assets/f178a6eb8bcb39e45ba34f9c.webp", "thumb_duke": "assets/1c1f9809ab5e0c3116ba5e0d.webp", "thumb_eagle7": "assets/bcc8504130de34c894730626.webp", "thumb_elf": "assets/df568411f86c9ce835671482.webp", "thumb_enochMap": "assets/16884445ab0119e4fbd685ca.webp", "thumb_ewe": "assets/806dbee56ed75800c47b4ca6.webp", "thumb_fallCount": "assets/7f632be48ea281ff98dd7042.webp", "thumb_fallNorth": "assets/7936056563fe3d5ddf1de475.webp", "thumb_fallQueen": "assets/d20f5e57f6c451a3a1b80995.webp", "thumb_fallShoe": "assets/2747f07355e47a7df5dc5f06.webp", "thumb_fallSouth": "assets/c5485ae904990014cbf78395.webp", "thumb_fallWaxy": "assets/bd448e0aa394c8d10c8e1eb7.webp", "thumb_fare": "assets/33d990deef5aec20208fba51.webp", "thumb_festival": "assets/80d92b59a1120e429ce940df.webp", "thumb_firth": "assets/6025f9f3a81566c4c006b70c.webp", "thumb_fish": "assets/0edfad7b585879efc1205e6b.webp", "thumb_foal": "assets/3472da7d848689e28f28b0f3.webp", "thumb_football": "assets/d5a88acb2e74744ce93d8363.webp", "thumb_gable": "assets/9dde2bbb8300bd1e837f121f.webp", "thumb_gables": "assets/ae2b105c1b16245a9ccff5db.webp", "thumb_gallowgateMap": "assets/c2416e5513688658ddf631fa.webp", "thumb_garage": "assets/43f6c3d5b0908f5fb5785989.webp", "thumb_garden": "assets/cca69be9376c2e32c5b55ba2.webp", "thumb_gardenMap": "assets/41ff9c6b537b418ffe7253c1.webp", "thumb_gargoyle": "assets/b5de9e7e8f8ff34d04d1bab9.webp", "thumb_gift": "assets/1a9117e129962c81691bec83.webp", "thumb_gigs": "assets/9c5657f6c2281c9b0de300bd.webp", "thumb_glass": "assets/386091061363274a3d77be04.webp", "thumb_glove": "assets/ca9db7f31cf0b141a5d36541.webp", "thumb_greggs": "assets/68678827cbd03e16574c7666.webp", "thumb_gull": "assets/49f7fbc8372ae266ba6e33fe.webp", "thumb_haggis": "assets/45ff7df7fc4756bb80127cd6.webp", "thumb_hall": "assets/31491f45a50601a4306dfabf.webp", "thumb_hampden": "assets/ef0322bb40a93f583c36857c.webp", "thumb_hampdenMap": "assets/293f1a0ed4bee011f0ea81b5.webp", "thumb_hampdenPitch": "assets/822127399324178de36b9054.webp", "thumb_hayMap": "assets/e6dd4d651e5a1bda6969c2a4.webp", "thumb_hole": "assets/1cf5c3650865248c3ca23046.webp", "thumb_horse": "assets/8492658e881d12add944c455.webp", "thumb_hospital": "assets/e47b7f8b1f77b17a6d1d832c.webp", "thumb_houses72": "assets/8093bf8de6cb2e7e0b5483cc.webp", "thumb_hover": "assets/3d9f70f4e1403425c5fa4a05.webp", "thumb_ibrox": "assets/cadf0b219e84e16255ec651d.webp", "thumb_ibroxMap": "assets/32ff639a60cae2a68f654e25.webp", "thumb_iceking": "assets/f00863289e66cdbb47306949.webp", "thumb_jet": "assets/d1476cef004df5534d5abf15.webp", "thumb_justeat": "assets/6ca0c60af443d3e970b4e999.webp", "thumb_keg": "assets/ba200d17c25c141b24448f89.webp", "thumb_kelvin": "assets/0ec557032e63870d4d35eb86.webp", "thumb_kirkyBridges": "assets/6698d8442b90e74a5f2aa271.webp", "thumb_kirkyCanal": "assets/9808d13e35b2efa3efa7890a.webp", "thumb_kirkyClock": "assets/201f3ad075c77005dfcca933.webp", "thumb_kirkyFort": "assets/3df2521bb8d4d61b3787b3a3.webp", "thumb_kirkyHall": "assets/62f80981c524a61937883d12.webp", "thumb_kirkyNonnas": "assets/a3c8b5847714c4674a5def5a.webp", "thumb_kirkyPuffer": "assets/651fe16513ee7c81be8ad95f.webp", "thumb_kirkyShops": "assets/ad34a1ade958ba7c22198647.webp", "thumb_knight7": "assets/1e54c8b28e5ac098a9af3e6c.webp", "thumb_lid": "assets/78d56d24e4e8f68fd39a0afd.webp", "thumb_lord7": "assets/caf7480eec8ca010ac08d506.webp", "thumb_map1": "assets/266879c0dbb40cc31c6c3779.webp", "thumb_map10": "assets/4b315d4b7b12bf0fe8334174.webp", "thumb_map14": "assets/cda9af9fb7fd77ac607faf70.webp", "thumb_map21": "assets/b2f11bca0081ccdbe4bd58c4.webp", "thumb_map3": "assets/68ce142a498e9659d6765c41.webp", "thumb_map6": "assets/24a3f07739a0b158aa242ad7.webp", "thumb_map7": "assets/37097785bc529399bb2d34f8.webp", "thumb_mars": "assets/70bf2fe366667e009ef9050e.webp", "thumb_midge": "assets/a0f4d8a99f5668a54b53fc3a.webp", "thumb_midnight": "assets/4e12d2ec8f4abd8ad7b5ad68.webp", "thumb_monarch": "assets/6a92e3c1b06a93fa7ae0f9cb.webp", "thumb_monument": "assets/e2650a338b3f684b720dca46.webp", "thumb_museum": "assets/d43a58bf3034bc5075fb7423.webp", "thumb_nessie": "assets/63aeed200af7e8423afca89a.webp", "thumb_night0": "assets/076a8bd99c98d5b34aeece4b.webp", "thumb_night1": "assets/4e8846cb3aa232d5f4ac35f8.webp", "thumb_night10": "assets/196d65f85930b01b397e1407.webp", "thumb_night11": "assets/183c5448fd51ad7041e36fac.webp", "thumb_night12": "assets/0722d34fb1124e6d88dac2cd.webp", "thumb_night13": "assets/a535ebbe6b15b017a299a759.webp", "thumb_night14": "assets/8e80b5d118227652d7369679.webp", "thumb_night15": "assets/8af92baa37a779c63415fe80.webp", "thumb_night16": "assets/26420f92e3b7bea43efcffdb.webp", "thumb_night17": "assets/402009a8f8cc4672adc72890.webp", "thumb_night18": "assets/85c7a5e6dcbc54b5152429c1.webp", "thumb_night19": "assets/b3f22e92d71862070f4a5d7a.webp", "thumb_night2": "assets/bc6eae18580e859baf04e523.webp", "thumb_night20": "assets/c751343235cb07484db7c25a.webp", "thumb_night21": "assets/59f94bf9dd2c80b910e23209.webp", "thumb_night3": "assets/6510e93857ec9197e914f7c8.webp", "thumb_night4": "assets/63513bb260c3baee6f7b3bfa.webp", "thumb_night5": "assets/7ecfc56b4e7e38d3c0e37fb5.webp", "thumb_night6": "assets/f7022b8f0ec6b57d5d5959d2.webp", "thumb_night7": "assets/9bca2f20f23f3e8bf69a7a77.webp", "thumb_night8": "assets/69b328281c68548602eebbf7.webp", "thumb_night9": "assets/87f95dea1541db7069d5d550.webp", "thumb_nightOwl": "assets/befcb2e2359c0c7ea71977d8.webp", "thumb_nova": "assets/68640494cc3326f059476e09.webp", "thumb_o2": "assets/c4715455a2d11948aa1646cf.webp", "thumb_old95": "assets/7d779f0ca33aa0672cddf351.webp", "thumb_oran": "assets/dcfae3314f7c9112584926c9.webp", "thumb_orangeBus": "assets/703f78d5d7c48d5fe96b5e34.webp", "thumb_owl7": "assets/c31d22ddaab0d3741a94eb03.webp", "thumb_pal": "assets/8af3ea74d494e5f0f47c5598.webp", "thumb_parcel": "assets/e5033c58751f9743d730b9b1.webp", "thumb_peas": "assets/4fe56bbe93181fe69c8c831d.webp", "thumb_penguin": "assets/c40f84853b2a9c3266e06759.webp", "thumb_pepsi7": "assets/114b372c9129ceeebaaffc16.webp", "thumb_phantom": "assets/03a86346dffe022f2adcbe39.webp", "thumb_pigeon": "assets/0d1eefa87bec49122fba1bc6.webp", "thumb_pizza": "assets/a9f3b7103512a6483514840f.webp", "thumb_pool": "assets/a40515a1af5055a80bb27381.webp", "thumb_quay": "assets/2d84a229291d790ad3cc4679.webp", "thumb_queen": "assets/f83df1931a81d0f7c4881ec5.webp", "thumb_radio": "assets/34e73cffedf6375721e1e3c3.webp", "thumb_rambler": "assets/d20ce3026112cd713f20748e.webp", "thumb_raven7": "assets/9ffda9e5eb5ccd060718682c.webp", "thumb_refbot": "assets/b7d1f747e70da259a4f49215.webp", "thumb_retro": "assets/3e939c2092cb653829cacae3.webp", "thumb_roll": "assets/972e53bbf28cbff738cb17cf.webp", "thumb_roofs": "assets/53c48cbd58b813284debddc8.webp", "thumb_santa": "assets/bef0c73aec5b1e7671d51379.webp", "thumb_saucer": "assets/bce9c501e560f89d9c319d80.webp", "thumb_savoy95": "assets/3f9506e9312b975ac0c0d3df.webp", "thumb_science": "assets/50d644fccabb7c88fb27785f.webp", "thumb_ship": "assets/7ab3d66fe60c63abbb8fe515.webp", "thumb_shops72": "assets/e442a2de27f3861392a34baa.webp", "thumb_side": "assets/694e1783b4cb4b383d7de03b.webp", "thumb_sign7": "assets/9a7c8f7c237d2616ad1079a3.webp", "thumb_sink": "assets/f1d011415e28096063cfc76f.webp", "thumb_speedcam": "assets/e1b91c48ee98d979e460a728.webp", "thumb_spider": "assets/646e9d773aeb3b1eb04227f9.webp", "thumb_square": "assets/88409de8003404a7fd9537f3.webp", "thumb_squinty": "assets/ecf147f1a09bb96785bbb731.webp", "thumb_stadia": "assets/eb3208b0df611999a10003e6.webp", "thumb_stag": "assets/1d0ff6195cc6d39573d35a8a.webp", "thumb_stag7": "assets/20503e4f155cca9d43779679.webp", "thumb_stations": "assets/64f03d12031a26163ac92c93.webp", "thumb_storm": "assets/a4b4547366d4da666e32053d.webp", "thumb_strath": "assets/75eec2d52568e7c729dd88f1.webp", "thumb_strathMap": "assets/192f6a01f2b842aa5a36db1f.webp", "thumb_streetMap": "assets/2cd3f1254143d6a64f4dbc60.webp", "thumb_strike": "assets/4f97366b4d0c620132660053.webp", "thumb_subclub": "assets/adbf007c289d473af67fc91f.webp", "thumb_teacake": "assets/adb30612d8abacd8d6534049.webp", "thumb_tenements": "assets/5e5986fb8e155d7ac2c915bf.webp", "thumb_torranceInn": "assets/27a39baf8195638bf8539a27.webp", "thumb_tram": "assets/b29edd7e656320a1d9a77e31.webp", "thumb_trolley": "assets/3dcf07997d954dd3936d9ebe.webp", "thumb_tunnel": "assets/fc286c9af91fb0597641c2b0.webp", "thumb_tyre": "assets/3e4f6c82306431e07f8ad715.webp", "thumb_uber": "assets/f0f1c4cfab354b4187f3381c.webp", "thumb_underground": "assets/e05eaf374f7413228c892af8.webp", "thumb_undertaker": "assets/a7075d861173bf596ae523ea.webp", "thumb_uni": "assets/2534d98fbe184afc4811943c.webp", "thumb_valley": "assets/9443221f8a95b953533f3f38.webp", "thumb_van": "assets/fd41e83a0a1a42f0e24dcf65.webp", "thumb_wall01": "assets/8abee297756cd039a5e39e18.webp", "thumb_wall02": "assets/ff5e8b782395ef7496490cc1.webp", "thumb_wall03": "assets/b7ffed90b876eef2767d2c48.webp", "thumb_wall04": "assets/752ff16573ac206d195c0650.webp", "thumb_wall05": "assets/7781402be15537f1eb8cd530.webp", "thumb_wall06": "assets/dc9b43139297e2dffb8772bf.webp", "thumb_wall07": "assets/fd48022047cd1b20d6104d2f.webp", "thumb_wall08": "assets/8f45b061aaf5467162eb2dd6.webp", "thumb_wall09": "assets/89db8492367a94502766520d.webp", "thumb_wall10": "assets/2ff040da7222346c0b3d0efd.webp", "thumb_wall11": "assets/f6ce5cf269acee102cfa1a5e.webp", "thumb_wall12": "assets/5bc8a19c080cbdd85e3cb932.webp", "thumb_wall13": "assets/33429b8ddb01a2ecd13a457f.webp", "thumb_wall14": "assets/0bca01cdc2c4e423a19da308.webp", "thumb_wall15": "assets/53b3dbb73cf82ed2240c4afe.webp", "thumb_wall16": "assets/2258d0b7984a5a30d7a5a1e7.webp", "thumb_wall17": "assets/719450d2098870883b1997c6.webp", "thumb_wall18": "assets/6f78187971875eaf349f108d.webp", "thumb_wall19": "assets/27886ea06a67149e06e4c7d0.webp", "thumb_wall20": "assets/e4a4fd3bcf2c96f1d4c7ae9c.webp", "thumb_wall21": "assets/0de9c48ba2b42c4108a1f1ee.webp", "thumb_wall22": "assets/400cb985137b052f4baa8cbd.webp", "thumb_wall23": "assets/c9bd71179484554054af9031.webp", "thumb_wall24": "assets/ffd02c8105a9e818f93547fc.webp", "thumb_wall25": "assets/e1f5a565a8cc2a1a54212393.webp", "thumb_wall26": "assets/2672e6f4397b4be3ebecd51f.webp", "thumb_wall27": "assets/6369b4e951e1f9bcd2692ea3.webp", "thumb_wall28": "assets/edb71722d394caf8736a057e.webp", "thumb_wall29": "assets/6f4bd6394ec9b06954501f47.webp", "thumb_wall30": "assets/91893c3aac6dc4640a6dcf8c.webp", "thumb_weather": "assets/efd561a1d9c685ddb978faea.webp", "thumb_west": "assets/794b4866b756f45ed3976479.webp", "thumb_wheatsheaf": "assets/928e020ad17343fffd46c33c.webp", "thumb_whistler": "assets/ae4e5b481ea4ddf2ec5c0633.webp", "thumb_witness": "assets/dedbf5c716a1e3384cb1bb5c.webp", "thumb_wolf7": "assets/dd635bccd29f2ce7a82793d0.webp"};
// The standalone build bypasses this loader. The URL map stays intact for retries.
const webLoader=(()=>{
 const pending=new Map(),recent=new Set(),screen=document.getElementById('load');
 const shared=Object.keys(artPack).filter(k=>!k.startsWith('loc_')&&!references[k]&&!['gable','gables','hampdenPitch'].includes(k));
 let busy=false;
 function image(k){
  if(art[k])return Promise.resolve(art[k]);
  if(!pending.has(k))pending.set(k,new Promise((resolve,reject)=>{
   const pic=new Image();
   pic.onload=()=>{
    art[k]=pic;menuAt=-1;
    if(k.startsWith('loc_')){
     recent.add(k);
     if(recent.size>4){
      const old=recent.values().next().value;
      recent.delete(old);delete art[old];
     }
    }
    resolve(pic);
   };
   pic.onerror=()=>reject(Error('Unable to load '+k));
   pic.src=artPack[k]||thumbURLs[k];
  }).finally(()=>pending.delete(k)));
  return pending.get(k);
 }
 function progress(title,ratio){
  screen.hidden=false;
  screen.querySelector('span').textContent=title+'  '+Math.round(ratio*100)+'%';
  screen.querySelector('progress').value=ratio;
 }
 function gate(keys,title,done){
  if(busy)return true;
  const queue=[...new Set(keys)].filter(k=>!art[k]);
  if(!queue.length)return false;
  busy=true;ready=false;resetInput();
  const count=queue.length;
  let n=0,failed=false;
  progress(title,0);
  async function worker(){
   while(queue.length&&!failed){
    await image(queue.shift());
    if(!failed)progress(title,++n/count);
   }
  }
  Promise.all(Array.from({length:8},worker)).then(()=>{
   screen.hidden=true;busy=false;ready=true;last=performance.now();done();
  }).catch(err=>{
   failed=true;
   screen.querySelector('span').textContent=err.message;
   const retry=screen.querySelector('button');retry.hidden=false;
   retry.onclick=()=>{retry.hidden=true;busy=false;if(!gate(keys,title,done)){ready=true;screen.hidden=true;done()}};
  });
  return true;
 }
 function route(i,fn){
  const r=routes[i],n=r.chapter;
  const list=[...shared,...flights[i],r.sky,...r.icons];
  if(n!=null&&!r.side)list.push('map'+n);
  if(n===6)list.push('map21');
  if(n===18)list.push('gable','gables');
  // Release the preceding route's source bitmaps. Browser caching handles revisits.
  for(const k of Object.keys(references))if(!list.includes(k))delete art[k];
  return gate(list,r.name,fn);
 }
 function albumAssets(keys){
  return !gate(keys.filter(Boolean),'Photo album',()=>{menuAt=-1});
 }
 return {image,gate,route,shared,albumAssets,progress};
})();

// core.js
// Skyfire: Pacific Strike browser engine, converted for two firing axes.
// Equation of motion and collisions stay at 120 Hz independently of display refresh.
const field=document.getElementById('field'),c=field.getContext('2d',{alpha:false});
const W=1440,H=810,K=1;

const TAU=Math.PI*2, sin=Math.sin, cos=Math.cos, clamp=(a,b,x)=>Math.max(a,Math.min(b,x)), rand=(a,b)=>a+Math.random()*(b-a), abs=Math.abs;
const fmt=x=>String(x).padStart(6,'0');
const standard={radioVolume:65,returned:0,secret:false,best:0,unlocked:0,level:1,fx:61,music:46,quality:0,stats:false,voice:true,sound:true,shake:!matchMedia('(prefers-reduced-motion: reduce)').matches};
let prefs={...standard};
try{Object.assign(prefs,JSON.parse(localStorage.getItem('skyfire.overdrive.4'))||{});}catch{}
function save(){try{localStorage.setItem('skyfire.overdrive.4',JSON.stringify(prefs));}catch{}}

const art={},coarse=matchMedia('(pointer:coarse)');
let mode='home',keys={},pointer=null,clock=0,world=0,stage=0,score=0,game=null,p,side=false;
let enemies=[],allies=[],fire=[],drops=[],particles=[],notes=[],beams=[],boss=null,shake=0,wash=0,ripple=null;
let combo=0,chainTime=0,transition=0,elapsed=0,bossAt=0,down=0,last=performance.now();
let reduced=false,aimX=0,aimY=0,dropHeld=false,accumulator=0;
const maxHP=()=>[10,7,4][prefs.level],speeds=[.76,1,1.18];

const colors=['#ffb735','#ff6430','#fff1a1','#69eaff','#c599ff','#ff274f','#7dfff4'];
function prune(list){
 let dst=0;
 for(let i=0;i<list.length;i++)if(!list[i].dead)list[dst++]=list[i];
 list.length=dst;
}

const fx=(()=>{
 let ac,mixer,music,gains={music:.62,gun:.093,blast:.32,bomb:.48,rocket:.21,roll:.43,pickup:.29},clips={},due={},bus;
 const files={};
 for(const k of Object.keys(audioPack))if(!(k in gains))gains[k]=1;
 const loading={},tracks=new Set(['music','rave','ceilidh']);
 let crowd=null,standGain=null;
 const stadium=()=>mode==='pitch'||mode==='play'&&stage===8;
 let talk=null,musicSource=null,activeTrack='',request=0;
 function loadClip(k){
  if(clips[k])return Promise.resolve(clips[k]);
  if(web&&ac&&audioPack[k]&&!files[k]){
   files[k]=fetch(audioPack[k]).then(r=>{if(!r.ok)throw Error(k);return r.arrayBuffer()});
  }
  if(!files[k]||!ac)return Promise.resolve(null);
  return loading[k]??=files[k].then(f=>ac.decodeAudioData(f)).then(buf=>clips[k]=buf).catch(()=>{
   if(web){delete files[k];delete loading[k]}
   return null;
  });
 }
 function switchTrack(){
  const wanted=mode==='home'||!game?'music':trackFor();
  if(wanted===activeTrack)return;
  activeTrack=wanted;
  loadClip(wanted).then(buffer=>{
   if(!buffer||activeTrack!==wanted)return;
   if(musicSource)try{musicSource.stop()}catch{}
   musicSource=ac.createBufferSource();musicSource.buffer=buffer;musicSource.loop=true;
   musicSource.connect(music);musicSource.start();
  });
 }
 function speech(k){
  if(!ac||!prefs.sound||!prefs.voice)return;
  const id=++request;
  if(!clips[k]){loadClip(k).then(buf=>{if(buf&&request===id&&['play','book','tuner','pitch'].includes(mode))speech(k)});return}
  if(talk)try{talk.stop()}catch{}
  const src=ac.createBufferSource();src.buffer=clips[k];talk=src;
  const gain=ac.createGain();gain.gain.value=.91;src.connect(gain);gain.connect(mixer);src.onended=()=>{if(src===talk){talk=null;update()}};
  src.start();update();
 }
 const preload=()=>Object.keys(gains).forEach(k=>{
  const data=audioPack[k];
  if(Uint8Array.fromBase64)files[k]=Promise.resolve(Uint8Array.fromBase64(data).buffer);
  else{
   const raw=atob(data),bytes=new Uint8Array(raw.length);
   for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i);
   files[k]=Promise.resolve(bytes.buffer);
  }
  audioPack[k]=true;
 });
 if(!web)preload();
 function setup(){
  if(!ac){
   try{
    ac=new (window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});
    mixer=ac.createGain();bus=ac.createGain();bus.connect(mixer);mixer.connect(ac.destination);
    music=ac.createGain();music.connect(mixer);
    try{fm.attach(ac,mixer)}catch{}
    for(const k of ['gun','blast','roll','rocket','pickup','bomb','fart','belch','breach','fold','glassfx','v08','v20','referee','leather','roar'])loadClip(k);
   }catch{return}
  }
  ac?.resume().catch(()=>{});fm.wake();update();
 }
 function update(){
  if(!ac)return;
  switchTrack();
  if(stadium()&&!crowd)loadClip('terrace').then(buf=>{
   if(!buf||!stadium()||crowd)return;
   crowd=ac.createBufferSource();crowd.loop=true;crowd.buffer=buf;
   standGain=ac.createGain();standGain.gain.value=0;
   crowd.connect(standGain);standGain.connect(bus);crowd.start();update();
  });
  if(!stadium()&&crowd){crowd.stop();crowd=standGain=null}
  if(!prefs.voice||!prefs.sound||!['play','book','tuner','pitch','lost'].includes(mode)){
   request++;if(talk){talk.stop();talk=null}
  }
  const set=(node,v)=>node&&node.gain.setTargetAtTime(v,ac.currentTime,.045);
  set(mixer,prefs.sound?1:0);set(bus,prefs.fx/72);
  const duck=talk?.29:1;
  set(standGain,football.singing()?.08:(talk?.13:mode==='pitch'?.45:.21));
  const background=mode==='pitch'||mode==='pitchPause'?0:duck;
  fm.mix(set,background*(mode==='pause'?.38:1));
  set(music,fm.selected()?0:background*gains.music*prefs.music/62*(mode==='play'?1:mode==='home'?.44:.29));
 }
 function play(k,v=1,rate=1){
  if(!prefs.sound||!ac||ac.currentTime<(due[k]||0))return;
  if(!clips[k]){loadClip(k).then(buf=>{if(buf&&['play','pitch','fulltime'].includes(mode))play(k,v,rate)});return}
  due[k]=ac.currentTime+(k==='blast'?.052:.033);
  const src=ac.createBufferSource(),g=ac.createGain();src.buffer=clips[k];src.playbackRate.value=rate*(['gun','blast','rocket'].includes(k)?rand(.94,1.06):1);g.gain.value=gains[k]*v;
  src.connect(g);g.connect(bus);src.start();
 }
 return {play,setup,speech,update,suspend:()=>ac?.suspend().catch(()=>{})};
})();

function record(){
 if(!game?.duel&&!secret()&&score>prefs.best){prefs.best=score;save()}
}

function multiplier(){return (1+Math.min(4,Math.floor(combo/4))*.5)*(game?.incident?.id===3?2:1)}
function roll(){
 if(mode!=='play'||p.cd>0||down||transition)return;
 p.cd=2.15;p.spin=.28;p.inv=Math.max(p.inv,.56);fx.play('roll');
 burst(p.x,p.y,24,3,1);
}
function bomb(){
 if(mode!=='play'||!p.blasts||ripple||down||transition)return;
 p.blasts--;if(!voice('hammer'))quip('hammer');p.inv=Math.max(p.inv,1.15);
 ripple={x:p.x,y:p.y,life:1.03};
 wash=.22;shake=9;fx.play('bomb');
 for(const f of fire)burst(f.x,f.y,3,3,.48);
 fire.length=beams.length=0;
 for(const e of enemies)if(!e.dead&&depth(e)>-40)damage(e,e.big?57:55);
}

function enemyShot(x,y,angle,speed,size=7){
 const v=speed*speeds[prefs.level]*clamp(.84,1.08,K);
 fire.push({x,y,vx:sin(angle)*v,vy:cos(angle)*v,r:size*K,life:8});
}
function volley(x,y,n,gap,speed,target=true,adjust=0,size=7){
 const a=target?Math.atan2(p.x-x,p.y-y):0;
 for(let i=0;i<n;i++)enemyShot(x,y,a+adjust+(i-(n-1)/2)*gap,speed,size);
}

function gun(x,y,vx,vy,kind,damage){
 allies.push({x,y,vx,vy,kind,damage,life:2,age:0,target:null});
}

function burst(x,y,count,color,power){
 for(let i=0;i<(reduced?count*.45:count)&&particles.length<(reduced?136:365);i++){
  const a=rand(0,TAU),v=rand(57,480)*power;
  const t=rand(.14,.6);
  particles.push({x,y,vx:cos(a)*v,vy:sin(a)*v,life:t,t,kind:0,col:color===0?i%3:color,r:rand(1,3)*K});
 }
}
function cloud(x,y,r,kind,col=0){
 const t=kind===1?rand(.36,.86):kind===3?.27:rand(.21,.49);
 if(particles.length<(reduced?155:415))particles.push({x,y,vx:rand(-38,38),vy:kind===1?rand(36,113):rand(-87,44),r,life:t,t,kind,col});
}
function detonate(x,y,scale=1){
 const k=scale*K;
 for(let i=0;i<(reduced?2:4);i++)cloud(x+rand(-23,23)*k,y+rand(-21,22)*k,rand(20,46)*k,1);
 cloud(x,y,95*k,3);
 for(let i=0;i<(reduced?3:6);i++)cloud(x+rand(-26,26)*k,y+rand(-22,24)*k,rand(21,56)*k,2,i%3);
 burst(x,y,Math.floor(23*scale),0,.9*k);shake=Math.max(shake,Math.min(9,3.4*k));fx.play('blast',Math.min(1.25,.78*k+.35),clamp(.7,1.55,rand(.84,1.25)/scale));
}
function note(x,y,text,col='#fff9d9',big=false){
 const margin=big?Math.min(158,8*text.length+10):41;
 x=clamp(margin,W-margin,x);y=Math.max(106,y);
 if(big)for(const old of notes){
  if(old.big&&old.t>.34&&abs(old.x-x)<192&&abs(old.y-y)<32){
   if(old.text===text){old.t=1.12;return}
   y=old.y+34;
  }
 }
 notes.push({x,y,text,col,big,t:big?1.12:.76});
}

function texture(draw){
 const a=document.createElement('canvas');a.width=a.height=128;draw(a.getContext('2d'));return a;
}
const lights=colors.map(h=>texture(g=>{
 const grad=g.createRadialGradient(64,64,0,64,64,64);grad.addColorStop(0,'#ffffff');grad.addColorStop(.1,h);grad.addColorStop(.36,h+'77');grad.addColorStop(.68,h+'20');grad.addColorStop(1,h+'00');
 g.fillStyle=grad;g.fillRect(0,0,128,128);
}));
const smoke=texture(g=>{
 for(let i=0;i<15;i++){
  const x=64+rand(-26,26),y=64+rand(-22,22),r=rand(22,42);
  const a=g.createRadialGradient(x,y-6,0,x,y,r);a.addColorStop(0,'#586072e6');a.addColorStop(.59,'#182033c1');a.addColorStop(1,'#13203100');
  g.fillStyle=a;g.fillRect(0,0,128,128);
 }
});
const flame=texture(g=>{
 for(let i=0;i<20;i++){
  const angle=rand(0,TAU),f=rand(4,31),x=64+cos(angle)*f,y=64+sin(angle)*f,r=rand(15,33);
  const a=g.createRadialGradient(x,y,1,x,y,r);a.addColorStop(0,'#fffce6');a.addColorStop(.22,'#ffdf5e');a.addColorStop(.5,'#ff8a0d');a.addColorStop(.82,'#ff3403b4');a.addColorStop(1,'#cb190000');
  g.fillStyle=a;g.fillRect(0,0,128,128);
 }
});
function light(x,y,r,index,ry=r){c.drawImage(lights[index],x-r,y-ry,r*2,ry*2)}
function circle(x,y,r,style,fill=true,line=1){
 c.beginPath();c.arc(x,y,r,0,TAU);if(fill){c.fillStyle=style;c.fill()}else{c.strokeStyle=style;c.lineWidth=line;c.stroke()}
}
function line(x,y,x2,y2,col,width){
 c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.lineWidth=width;c.strokeStyle=col;c.stroke();
}

// Cache gun streaks at their actual muzzle slopes. Rockets still turn each step.
const shotSprites=new Map();
function tracer(b){
 const id=side*20+b.kind*3+(side?b.vy>0:b.vx>0);
 let tile=shotSprites.get(id);
 if(!tile){
  const v=Math.hypot(b.vx,b.vy),len=[32,28,47,70][b.kind];
  const dx=-b.vx/v*len,dy=-b.vy/v*len;
  const col=[0,3,1,4][b.kind],r=[4.6,3.4,5,10][b.kind];
  const w=Math.ceil(side?len*.66:r*3),h=Math.ceil(side?r*3:len*.66);
  const x=w,y=h;
  const sheet=make(w*2+Math.max(0,-dx)+r,h*2+Math.max(0,dy)+r);
  const g=sheet.getContext('2d');
  const ox=x+Math.max(0,-dx),oy=y;
  g.lineCap='round';
  for(const [color,f,size] of [[colors[col]+'41',1,2.05],[colors[col],.84,1],['#fff4c8',.64,.54]]){
   g.beginPath();g.moveTo(ox,oy);g.lineTo(ox+dx*f,oy+dy*f);g.strokeStyle=color;g.lineWidth=r*size;g.stroke();
  }
  g.globalCompositeOperation='lighter';g.drawImage(lights[col],ox-w,oy-h,2*w,2*h);
  tile={sheet,ox,oy};shotSprites.set(id,tile);
 }
 c.drawImage(tile.sheet,Math.round(b.x-tile.ox),Math.round(b.y-tile.oy));
}
function drawAllies(){
 c.save();c.globalCompositeOperation='lighter';c.lineCap='round';
 for(const b of allies){
  if(drawRound(b))continue;
  if(b.kind!==2){tracer(b);continue}
  const x=b.x,y=b.y,k=47/(Math.hypot(b.vx,b.vy)||1),dx=-b.vx*k,dy=-b.vy*k;
  line(x,y,x+dx,y+dy,'#ff912a88',11);
  line(x,y,x+dx*.84,y+dy*.84,'#ffe178',4);
  light(x+dx*.44,y+dy*.44,18,0);
  c.globalCompositeOperation='source-over';line(x,y,x+dx*.31,y+dy*.31,'#203250',9);line(x,y,x+dx*.31,y+dy*.31,'#fffcd0',5);c.globalCompositeOperation='lighter';
 }
 c.restore();
}
function drawHostile(){
 for(const b of beams){
  c.save();c.translate(b.x,b.y);c.rotate(-b.a);
  if(b.t<0){
   c.setLineDash([13,11]);c.lineDashOffset=clock*87;
   line(0,0,0,H*3,'#ff3b31',4);c.setLineDash([]);
   line(0,0,0,H*3,'#ff74663a',32*K);
   light(0,0,(1.25+b.t)*51,5);
  }else{
   c.globalCompositeOperation='lighter';
   if(b.fixed){
    for(let j=0;j<810;j+=27){
     const t=Math.floor(clock*25),k=sin(j*.81+t)*12,h=sin((j+27)*.81+t)*12;
     line(k,j,h,j+27,'#75beffb5',42);line(k,j,h,j+27,'white',10);
    }
   }else for(const [w,h] of [[83,'#ff2c2226'],[48,'#ff132d83'],[25,'#ff632e'],[12,'#fffff1']])line(0,0,0,H*3,h,w*K);
   light(0,0,84,1);
  }
  c.restore();
 }
 for(const f of fire){
  if(hostileSprite(f))continue;
  const {x,y,r}=f;
  line(x,y,x-f.vx*.056,y-f.vy*.056,'#ff3d238c',r*1.57);
  light(x,y,r*3.24,5);
  circle(x,y,r*1.28,'#ad1221');circle(x,y,r,'#ff482b');circle(x,y,r*.72,'#fff8a0');circle(x,y,r*.46,'#fffcea');
 }
}

function effects(){
 for(const part of particles){
  const {x,y,r,kind}=part,a=part.life/part.t;
  if(kind===1){const s=r*(1.67-a);c.globalAlpha=a*.68;c.drawImage(smoke,x-s,y-s,s*2,s*2)}
  if(kind===2){const s=r*(1.37-a*.83);c.globalAlpha=Math.min(1,a*1.77);c.drawImage(flame,x-s,y-s,s*2,s*2)}
 }
 c.globalCompositeOperation='lighter';
 for(const part of particles){
  const {x,y,r,kind,col}=part,a=part.life/part.t;c.globalAlpha=a;
  if(kind===3){light(x,y,r*1.45,0);light(x,y,r*2.23,1,r*.114);circle(x,y,r*(1-a)+2,'#ffd890',false,r*.044*a)}
  if(kind===0){line(x,y,x-part.vx*.036,y-part.vy*.036,colors[col],r);if(r>2.65&&!reduced)light(x,y,r*3.5,col)}
 }
 if(ripple){
  const {x,y,life}=ripple,r=(1.04-life)*Math.hypot(W,H)*1.1;c.globalAlpha=life*.85;
  for(const [size,h] of [[55,'#69ddff3d'],[20,'#58eeff82'],[5,'#ffe49c']])circle(x,y,r,h,false,size);
  light(x,y,r*.98,3);
 }
 c.globalCompositeOperation='source-over';c.globalAlpha=1;
}

// waves.js
// Each run follows the stops in order. Lane/forward coordinates keep flight
// and collision rules the same when crossing over to a side-on run.
const bossRoutes=[
 ['George Square','roofs','Cone of silence','The Duke of Wellington’s Revenge','duke',34,'VCSWVAJWXCSAVHXCW','George Square|Duke of Wellington|University of Strathclyde|The Counting House|City Chambers','square monument strath square square'],
 ['Clydeside','clyde','Whisky business','The Loch Ness Menace','nessie',36,'WBRVBCHBRXWBAHCWVB','Finnieston Crane|SEC Armadillo|Clutha Vaults|The Hydro|Glasgow Green','crane armadillo clutha clyde clyde'],
 ['Kelvin Valley','valley','Four million plus ones','The Mother of All Midges','queen',36,'XSVCHJVXACHWSVXAHCW','Botanic Gardens|University of Glasgow|Kelvingrove Art Gallery|The Park Bar|Kelvin Walkway','garden uni kelvin valley valley'],
 ['West End','west','Byres Road blackout','The Great Glasgow Pothole','hole',38,'BHRXBWASBRCHWVBBAXSW','Ashton Lane|Òran Mór|The Garage|The Ubiquitous Chip|Byres Road','ashton oran garage ashton west'],
 ['Rangers v Celtic','stadia','Derby day','The Buckfast Battleship','ship',38,'JXVAHCSJAWXSVHJC','Celtic Park|Ibrox Stadium|Hampden Park|The Louden Tavern|Mount Florida','celtic ibrox hampden ibrox hampden'],
 ['The bridges','midnight','The Squinty run','The Squinty Bridge','squinty',39,'BXCVAHRBSXCHBVRASXHBWV','O2 Academy Glasgow|The Horseshoe Bar|Tradeston Bridge|Kingston Bridge|Clyde Arc','o2 midnight midnight midnight clyde'],
 ['The Barras','barras','Sack and grab','The Giant Stag of the Barras','monarch',40,'JVAXHSWCJXVHAWXSJHACV','Barras Market|Barrowland Ballroom|The Saracen Head|The Gallowgate|Glasgow Cross','barras cardB6 barras barras barras'],
 ['Firth of Forth','firth','Eight legs. Three bridges.','The Forth Rail Bridge Transformer','spider',41,'VCRHAWXSRCWJXHA','Queensferry Crossing|Forth Road Bridge|Forth Rail Bridge|North Queensferry|South Queensferry','crossing crossing firth firth firth'],
 ['Edinburgh','capital','Replacement bus service','The Edinburgh Tram','tram',42,'XJASVCHAJVWCXAHSJ','Haymarket|Princes Street|Waverley|St Andrew Square|Leith Walk','capital capital capital capital capital'],
 ['Midnight on the Clyde','storm','Last sleigh home','The Scottish Weather','weather',44,'BXCVAHRBSXCHBVRASXHBWV','Glasgow Central|The Pot Still|The Laurieston|The Clyde|George Square Christmas Lights','cardB0 storm storm storm cardB5']
].map(([name,sky,title,boss,id,duration,pattern,locations,icons])=>({name,sky,title,boss,id,duration,pattern,locations:locations.split('|'),icons:icons.split(' ')}));
const dist2=(a,b)=>(a.x-b.x)**2+(a.y-b.y)**2;
const lane=a=>side?a.y:a.x,depth=a=>side?W-a.x:a.y;
function place(e,u,v){e.x=side?W-v:u;e.y=side?u:v}
const across=()=>side?598:W;
let cursor=0,waveAt=0,killCount=0,nextBonus=0;
const mob={
 midge:[76,2.3,'Weaponized midges','Summer in Scotland, now with live ammunition.'],
 gull:[110,4,'Seagulls on Buckfast','Dives for chips. Settles for the pilot.'],
 pigeon:[80,3.5,'Feral pigeon','Heroin-addicted pigeon. Can’t fly a straight line.'],
 cone:[58,4,'Traffic cones','One careless owner. Previously worn as a hat.'],
 trolley:[99,6,'Lost shopping trollies','Wobbly wheel. Still quicker than the subway.'],
 jet:[77,8,'Jetpack Neds','The balaclava’s for the cold, officer.'],
 justeat:[78,5,'Just Eat','Coming straight to you. Via East Kilbride.'],
 deliveroo:[78,5,'Deliveroo','Your rider is completing another dogfight.'],
 uber:[78,5,'Uber Eats','Leave at door. Ring buzzer. Flatten close.'],
 bus:[178,16,'Night Bus','Miss the first one and three arrive at once.'],
 stag:[178,22,'Giant stag','Twelve points. Still driving.']
};
mob.orangeBus=[192,16,'Orange Bus','The last one before they put the fares up.'];
mob.nova=[171,15,'Vauxhall Nova','Enough bass to set off a car alarm in Lenzie.'];
const crews=['cone jet pigeon trolley gull','gull trolley jet deliveroo pigeon','midge pigeon gull midge jet','justeat deliveroo uber trolley cone','gull jet cone pigeon midge','uber jet trolley gull cone','trolley cone justeat pigeon jet','jet gull midge pigeon deliveroo','cone uber trolley jet gull','jet midge gull pigeon trolley'].map(s=>s.split(' '));
function spawn(type,pattern,u,v,speed,delay,index,dir){
 if(classicRun())type=type==='bus'?'orangeBus':['justeat','uber','deliveroo'].includes(type)?'nova':type;
 if(fresh()&&pattern!=='boss'&&!midnightTypes.includes(type)&&!game.spawningIncident){
  type=lineup()[(cursor+index)%5];
 }
 const big=pattern==='boss',info=big?null:mob[type],heavy=['bus','orangeBus','nova','stag'].includes(type);
 const width=big?(fresh()?midnightBosses[bossIndex()-10][2]:bossSize[bossIndex()]):info[0];
 const hp=big?(865+Math.min(10,bossIndex())*81)*[.78,1,1.23][prefs.level]:info[1]*(1+difficultyStep()*.045);
 const e={type,big,heavy,pattern,base:u,d:v,speed,index,dir,delay,age:0,w:width,hp,max:hp,
   h:width*art[type].height/art[type].width,worth:big?5000+difficultyStep()*1000:heavy?530:200,
   bank:0,flash:0,cycle:0,dead:false,reload:big?1.68:.53+.12*(index%4),volley:0};
 place(e,u,v);enemies.push(e);return e;
}
function wave(pattern){
 if(stage===8)return derbyWave();
 const j=cursor++,dir=(j+stage)%2?1:-1;
 const span=across(),min=side?125:72,max=span-66;
 const q=(j*.618033+stage*.21)%1;
 const centre=clamp(min+span*.22,max-span*.22,lane(p)*.45+(.18+.64*q)*span*.55);
 const speed=(side?475:265)+10*difficultyStep();
 const add=(t,s,u,d,k,i,delay=0)=>spawn(t,s,u,d,speed*k,delay,i,dir);
 const type=lineup()[j%5];
 switch(pattern){
  case 'V':
   for(let i=-2;i<=2;i++)add(i===0?'jet':type,'wave',centre+i*(side?78:133),-49-abs(i)*73,1,i+2);
   break;
  case 'B':
   for(let i=0;i<3;i++)add(i===2?'bus':'trolley','jump',570,-85-i*216,1.07,i);
   break;
  case 'J':
   for(let i=0;i<4;i++)add('jet','slalom',centre+(i-1.5)*(side?92:155),-65-i*102,1.22,i);
   break;
  case 'S':case 'C':
   for(let i=0;i<5;i++)add(type,pattern==='S'?'sweep':'cross',dir>0?min:max,-50,.88,i,i*.17);
   break;
  case 'X':
   for(let i=0;i<4;i++)add(i%2?type:'midge','split',i%2?min:max,-50,.96,i,Math.floor(i/2)*.34);
   break;
  case 'H':
   for(let i of [-1,1])add('bus','hold',span*(.5+.26*i),-100,1.15,i+1);
   break;
  case 'A':
   add('stag','hunter',span/2,-92,1.1,0);
   for(let i of [-1,1])add(type,'wave',centre+i*span*.23,-82,1.27,i+2,.28);
   break;
  case 'R':
   for(let i=0;i<3;i++)add(['justeat','deliveroo','uber'][i],'rush',min+i*168,-66,.86,i,i*.32);
   break;
  default:
   for(let i=0;i<4;i++)add(i===2?'pigeon':type,'rush',centre+(i-1.5)*(side?91:157),-60,1.26,i,i*.12);
 }
}
function tickFoe(e,dt){
 if(e.delay>0){e.delay-=dt;return}
 e.flash=Math.max(0,e.flash-dt*8);
 if(e.frozen>0){e.frozen-=dt;dt*=.24}
 e.age+=dt;
 if(e.pattern==='guest')return guestTurn(e,dt);
 if(e.pattern==='traffic'){
  e.d=-90+e.age*e.speed;place(e,e.base,e.d);
  e.w=158;e.h=98;if(e.d>W+105)e.dead=true;return;
 }
 if(e.big){bossTurn(e,dt);return}
 if(e.objective){moveTarget(e,dt);return}
 const a=e.age,span=across(),old=lane(e),length=side?W:H;
 const z=(e.d+50)/(length+80);
 let l=e.base,speed=e.speed;
 switch(e.pattern){
  case 'flank':l+=e.dir*span*.11*sin(a*2.15);break;
  case 'wave':l+=e.dir*span*.083*sin(a*2.7);break;
  case 'sweep':l+=e.dir*span*.71*(1-cos(clamp(0,1,z*1.45)*Math.PI))*.5;break;
  case 'cross':l+=e.dir*span*.70*z;break;
  case 'split':l+=(e.index%2?1:-1)*span*.77*z;break;
  case 'rush':l+=e.dir*span*.18*sin(a*3.2);break;
  case 'slalom':l+=e.dir*span*.113*sin(a*3.4+e.index);break;
  case 'jump':if(!e.heavy)l-=Math.max(0,sin(a*2.96+e.index*.35))*(130+e.index*41);break;
  case 'hold':l+=sin(a*1.9)*span*.115;if(e.d>167&&a<3.6)speed=28;break;
  case 'hunter':
   if(a<1.55){l=lane(p);speed*=.48;e.lock=l}
   else{l=e.lock;speed*=1.68}
   break;
 }
 if(midnightTypes.includes(e.type)){const m=nightMotion(e,a,z);l+=m[0];speed*=m[1]}
 switch(e.type){
  case 'football':l+=41*sin(5*a+e.index);speed*=1+.32*cos(6*a);break;
  case 'glove':l+=149*sin(a*3.9);speed*=.81;break;
  case 'refbot':l+=23*sin(a*8);break;
  case 'whistler':l+=94*sin(a*2.3);break;
  case 'nova':l+=39*sin(7*a);break;
  case 'pigeon': l+=64*sin(a*9)+26*cos(17*a);speed*=1+.51*sin(a*11);break;
  case 'gull':if(z>.41){speed*=1.45;l+=(lane(p)-l)*.33}break;
  case 'trolley':l+=sin(a*22)*13;break;
  case 'midge':l+=28*cos(a*12);speed*=1.11;break;
  case 'justeat':case 'deliveroo':case 'uber':
   if(z>.27&&z<.6){l+=(lane(p)-l)*sin((z-.27)*9)*.48}
 }
 l=clamp(side?107:53,side?610:W-53,l);
 e.d+=speed*dt;place(e,l,e.d);
 if(e.type==='trolley'&&!game.trolley&&e.d>25&&elapsed>9&&bark(7))game.trolley=true;
 e.bank+=(clamp(-1,1,(l-old)/(dt*381))-e.bank)*Math.min(1,dt*11);
 if(e.d>length+117){e.dead=true;return}
 if(e.d>50&&e.d<length*.89&&(e.reload-=dt)<=0){
  if(derbyTypes.includes(e.type)){derbyFire(e);return}
  const ace=e.heavy,jet=e.type==='jet';
  if(ace||jet||e.type==='midge'||(e.index+stage)%3===0){
   const count=ace?3:jet&&stage>1?2:1;
   volley(e.x,e.y,count,.21,ace?357:274+difficultyStep()*10,true,0,ace?8:7);
   if(e.type==='pubZombie')for(const f of fire.slice(-count))f.skin='pint';
   e.flash=.42;e.shotPose=e.age;
  }
  e.reload=ace?1.31:jet?2.45:3.3;
 }
}

// bosses.js
// Each fight owns a local animation clock. Weapons, transforms, sound markers
// and the corresponding collisions use that clock independently of the FPS.
const {bossSize,flagship,bossTurn,bossArt,hostileSprite,approachBridge}=(()=>{
const bossSize=[417,535,504,489,683,614,542,635,509,653];
const entrance=[1.83,2.56,1.65,1.91,2.12,1.99,2.04,4.13,3.61,2.5];
const lerp=(a,b,t)=>a+(b-a)*t;
function phase(a,start,end){
 const t=clamp(0,1,(a-start)/(end-start));
 return t*t*(3-2*t);
}
function flagship(){
 sceneIndex=4;
 boss=spawn(routes[stage].id,'boss',across()*.5,-220,0,0,0,1);
 boss.entrance=entrance[bossIndex()]??2.1;boss.reload=boss.entrance+.32-(bossIndex()===8?2.85:0);
 fx.play('roll',.92,.68);
 game.bossPoint={crowns:game.crowns,score,level:p.level,blasts:p.blasts,gifts:game.gifts,rescues:game.rescues,kills:game.kills,best:game.best,weapon:p.weapon,taxUsed:p.kit.taxUsed,goals:game.derby?.goals||0,empties:game.empties};
 startBanter();
}
function laser(e,angle,u=0,v=0){
 beams.push({x:e.x+u,y:e.y+v,dx:u,dy:v,a:angle,t:-.87,owner:e});
 fx.play('rocket',.95,.65);
}
function salvoFrom(e,kind,n,gap,speed,r=9,offset=0,dx=0,dy=0,angle=null){
 const x=e.x+dx,y=e.y+dy,aim=angle??Math.atan2(p.x-x,p.y-y);
 for(let i=0;i<n;i++){
  enemyShot(x,y,aim+offset+(i-(n-1)/2)*gap,speed,r);
  fire[fire.length-1].skin=kind;
 }
 burst(x,y,4,0,.38);
}
function hostileSprite(f){
 if(f.dinner){circle(f.x,f.y,f.r+3,'#6fbd38');circle(f.x-2,f.y-2,f.r*.56,'#cafa78');return true}
 const {x,y,r,skin}=f;
 if(!skin)return false;
 if(skin==='pint'){
  c.save();c.translate(x,y);c.rotate(f.life*5);
  light(0,0,32,1);circle(0,0,14,'#ff313aad');
  rect(-8,-11,16,23,'#521625');rect(-6,-10,12,20,'#ff8d00');
  rect(-6,-10,3,19,'#ffd751');rect(-9,10,18,3,'#fff5be');
  for(const dx of [-6,0,6])circle(dx,-10,5,'#fff7e2');
  c.restore();return true;
 }
 if(skin==='key7'||skin==='bag7'){
  c.save();c.translate(x,y);c.rotate(f.life*6);light(0,0,29,1);
  if(skin==='key7'){
   circle(-6,-5,7,amber,false,3);line(0,0,10,10,white,4);line(6,6,10,2,white,3);
  }else{
   circle(0,-6,8,amber,false,3);rect(-13,-6,26,18,'#cc1534');rect(-11,-5,22,3,amber);
  }
  c.restore();return true;
 }
 const a=8-f.life;
 if(skin==='fire'){
  light(x,y,62,1);c.drawImage(flame,x-29,y-29,58,58);
  return true;
 }
 light(x,y,r*3.22,skin==='hail'?3:5);
 if(skin==='hail'){
  circle(x,y,r,'#3699ff');circle(x,y,r*.72,'#e5ffff');return true;
 }
 if(skin==='cork'){
  c.save();c.translate(x,y);c.rotate(a*6);
  rect(-15,-8,30,16,'#733416');rect(-13,-6,26,12,'#ffc683');
  rect(-7,-6,3,12,'#b7642d');rect(7,-6,2,12,'#b7642d');c.restore();
  return true;
 }
 if(skin==='card'){
  c.save();c.translate(x,y);c.rotate(.26*sin(a*8));rect(-8,-12,16,24,'#220d02');rect(-6,-10,12,20,'#ffe12a');c.restore();return true;
 }
 sprite(skin,x,y,skin==='cone'?21:skin==='haggis'?36:48,a*5);
 return true;
}
function bossTurn(e,dt){
 if(fresh())return nightTurn(e,dt,salvoFrom,laser);
 const idx=bossIndex(),a=e.age,ang=a*(.92+.02*idx)-1.04,fury=e.hp<e.max*.45;
 const enter=phase(a,0,e.entrance),recoil=e.lastShot==null?0:Math.exp(-8*(a-e.lastShot));
 e.kick=recoil;
 if(side){
  e.x=lerp(1760,1064+65*cos(a*1.42),enter);
  e.y=386+sin(ang)*107;
 }else{
  e.x=720+sin(ang)*358*enter;
  e.y=lerp(-274,268+sin(a*1.89)*26,enter);
 }
 e.bank=cos(ang)*.36;
 switch(idx){
 case 0:
  e.y+=(41+37*Math.abs(sin(a*2.53)))*enter;
  break;
 case 1:{
  // The head crests just ahead of a sheet of foam. Gravity brings the
  // shoulders back down to the waterline, then the neck tracks the player.
  const up=phase(a,.35,1.42),land=phase(a,1.42,2.13);
  e.x=1112+47*sin(a*1.87)+32*recoil;
  e.y=lerp(971,320,up)+land*(84+19*sin(a*2.94));
  e.pose=serpentPose(e);
  if(!e.breach&&a>=.5){e.breach=true;fx.play('breach',.63)}
  if(!e.surge&&a>=.85){e.surge=true;shake=10;burst(e.x-85,647,24,3,1.1)}
  if(!e.slam&&a>=1.89){e.slam=true;shake=6}
  break;
 }
 case 2: e.y+=69*enter;break;
 case 3:{
  const dx=e.x-p.x,dy=e.y-p.y,d=Math.hypot(dx,dy)||1;
  const pull=clamp(0,335,(fury?338:255)-d*.112)*dt*enter;
  p.x=clamp(94,W-87,p.x+dx/d*pull);p.y=clamp(109,612,p.y+dy/d*pull);
  break;
 }
 case 4:
  e.x=720+sin(ang)*319*enter;
  e.y+=recoil*-16;
  break;
 case 5:
  e.y=349+54*sin(a*1.33);
  if(e.swing!==undefined){
   const t=a-e.swing;
   if(t>2.25)e.swing=undefined;
   else if(t>=.74&&!ripple)arch(e,true);
  }
  break;
 case 6:{
  const cycle=(a+1.1)%6.3;
  if(cycle<3.3||!e.targetX)e.targetX=clamp(255,1185,p.x);
  const brace=phase(cycle,2.35,3.35)*(1-phase(cycle,4.4,5.8));
  e.x=lerp(720+sin(1.05*a)*344,e.targetX,brace);
  e.charge=phase(cycle,3.59,4.12)*(1-phase(cycle,4.25,5.22))*enter;
  e.y=lerp(-310,307+sin(a*2.18)*22+e.charge*271,enter);
  e.warning=cycle>2.46&&cycle<3.59;
  if(cycle<3)e.stomp=false;
  if(cycle>=4.08&&!e.stomp){
   e.stomp=true;fx.play('blast',.95,.6);shake=8;burst(e.x,e.y+91,32,0,1.5);
  }
  if(e.warning||e.charge>.24)return;
  break;
 }
 case 7:{
  const crawl=phase(a,1.42,4.1);
  e.x=720+(328+69*sin(a*1.41))*crawl;
  e.y=423-(60+78*sin(a*1.21)+9*cos(a*6.42))*crawl;
  if(!e.fold&&a>=.7){e.fold=true;fx.play('fold',.62)}
  if(!e.buckle&&a>1.31){e.buckle=true;shake=8;for(const d of [-1,1])burst(e.x+d*258,e.y+18,22,0,1)}
  if(!e.land&&a>=3.74){e.land=true;shake=10;fx.play('bomb',.59,.74)}
  break;
 }
 case 8:{
  if(a<2.85){e.x=720;e.y=-312;e.hp=e.max;return}
  if(!e.arrived){e.arrived=true;fx.play('trambell',.79);shake=7}
  const t=(a-2.85)%4.8;if(e.charging>4.7&&t<.1)fx.play('trambell',.65);e.charging=t;
  if(t<.75){e.x=e.track=clamp(210,W-210,p.x);e.y=lerp(-322,259,phase(t,0,.75))}
  else if(t<2.05){e.x=e.track;e.y=259}
  else if(t<3.15){e.x=e.track;e.y=259+(t-2.05)*775}
  else if(t<4.12)e.y=lerp(-308,269,phase(t,3.15,4.12));
  if(t>2.05&&t<3.15){
   for(const obj of enemies)if(obj!==e&&!obj.dead&&abs(obj.x-e.x)<202&&abs(obj.y-e.y)<168){obj.dead=true;detonate(obj.x,obj.y)}
   if(e.y>300&&e.y<785&&Math.random()<dt*26)burst(e.x,e.y,9,1,1);
  }
  // A departing tram stops firing until it returns to the rails.
  if(t>3.1&&t<3.65)return;
  break;
 }
 case 9:
  e.y=382+51*sin(a*1.42);
  e.wind=sin(a*1.53)*162*enter;
  p.y=clamp(109,612,p.y+e.wind*dt);
 }
 if((e.reload-=dt)>0)return;
 const t=e.cycle++;e.lastShot=a;
 e.reload=fury?.64:.84;
 switch(idx){
 case 0:{
  // Dense, turning wheel of cones with a gap that travels with each volley.
  e.reload=fury?.39:.52;
  const count=fury?25:21;
  for(let i=0;i<count;i++){
   if(i===(t%4+count-2)%count)continue;
   enemyShot(e.x,e.y+53,i*TAU/count+sin(t*.61)*.51,226+24*(t%3),7);
   fire[fire.length-1].skin='cone';
  }
  break;
 }
 case 1:{
  const {mx,my}=e.pose;
  e.reload=t%11===10?1.21:.133;
  salvoFrom(e,'fire',fury?2:1,.28,477,15,sin(t*.59)*.45,mx-e.x,my-e.y);
  if(!(t%11))fx.play('rocket',.97,.55);
  break;
 }
 case 2:
  if(t%3===0)for(let j=0;j<7;j++)spawn('midge','slalom',e.x-226+76*j,e.y+40,282,.085*j,j,j%2?1:-1);
  else volley(e.x,e.y,fury?9:6,.18,316);
  break;
 case 3:
  for(const d of [-1,1])volley(e.x,e.y,fury?6:4,.28,261,false,-Math.PI/2+d*.53+sin(t*.6)*.7);
  if(t%4===2)laser(e,Math.atan2(p.x-e.x,p.y-e.y));
  break;
 case 4:
  for(const d of [-1,1])salvoFrom(e,'cork',fury?6:4,.22,308+19*(t%4),10,0,d*174,116);
  if(t%4===0)fx.play('bomb',.58,1.4);
  break;
 case 5:
  if(t%4===0){e.swing=a;e.sign=t%8?1:-1;fx.play('roll',.85,.48)}
  else volley(e.x,e.y+131,5,.21,342);
  break;
 case 6:
  for(const d of [-1,1])salvoFrom(e,'haggis',fury?4:3,.23,298,12,sin(t)*.17,d*168,-85);
  if(t%3===2){for(const d of [-1,1])spawn('stag','wave',clamp(105,W-105,e.x+d*340),-148,345,0,1,d)}
  break;
 case 7:
  if(t%3===0){
   for(const d of [-1,1])laser(e,-Math.PI/2+d*.14,-122,84*d);
  }else volley(e.x-86,e.y,fury?8:6,.16,405);
  if(t%6===2)wave('J');
  break;
 case 8:
  if(e.charging<2){volley(e.x,e.y+70,7,.23,389);e.reload=.59}
  else{e.reload=.42;if(e.charging<2.61)wave('V')}
  break;
 case 9:
  if(t%3!==1){
   const mark=clamp(50,W-50,p.x+p.dx*.13);
   for(const d of fury?[-1,0,1]:[0,1])beams.push({owner:e,fixed:true,x:mark+d*257,y:0,a:0,t:-.89});
   fx.play('rocket',.8,.57);
  }
  if(t%3!==0)salvoFrom(e,'hail',fury?9:6,.18,418,10,sin(a)*.11);
  if(t%6===3)salvoFrom(e,'fire',5,.27,345,13);
 }
}
// Rigid parts cut once from the original artwork. Joint transforms are applied
// to the individual masked sections with generous overlap at each pivot.
const parts=new Map();
function piece(name,key,points,px=0,py=0,angle=0,dx=0,dy=0){
 const id=name+key;
 let part=parts.get(id);
 if(!part){
  const xs=points.filter((_,i)=>i%2===0),ys=points.filter((_,i)=>i%2!==0);
  const x=Math.min(...xs),y=Math.min(...ys);
  const tile=make(Math.max(...xs)-x,Math.max(...ys)-y),g=tile.getContext('2d');
  g.translate(-x,-y);g.beginPath();
  for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);
  g.closePath();g.clip();g.drawImage(art[name],0,0);
  if(id==='monarchcoat'){
   const fade=g.createLinearGradient(0,682,0,845);
   fade.addColorStop(0,'#000');fade.addColorStop(1,'#0000');
   g.globalCompositeOperation='destination-in';g.fillStyle=fade;g.fillRect(x,y,tile.width,tile.height);
  }
  part={tile,x,y};parts.set(id,part);
 }
 c.save();c.translate(px+dx,py+dy);if(angle)c.rotate(angle);
 c.drawImage(part.tile,part.x-px,part.y-py);c.restore();
}
function initialize(e,rot=0){
 const src=art[e.type],k=e.w/src.width;
 c.translate(e.x,e.y);if(rot)c.rotate(rot);c.scale(k,k);c.translate(-src.width/2,-src.height/2);
}
// Four neck joints use forward kinematics. Calculate the same mouth location
// for the collision simulation and the rendered muzzle.
function serpentPose(e){
 const a=e.age,k=e.w/577,thrust=phase(a,.45,1.38)*(1-phase(a,1.41,2.3));
 const nod=clamp(-.32,.34,(245-p.y)*.00092);
 const joints=[[185,431,.094*sin(2.8*a)-thrust*.16],
               [237,343,.089*sin(2.8*a-.9)+thrust*.1],
               [281,263,.105*sin(2.8*a-1.63)],
               [233,172,nod+.066*sin(a*4.81)+thrust*.34+.052*e.kick]];
 let x=74,y=171;
 for(let i=joints.length-1;i>=0;i--){
  const [px,py,r]=joints[i],dx=x-px,dy=y-py;
  x=px+cos(r)*dx-sin(r)*dy;y=py+sin(r)*dx+cos(r)*dy;
 }
 return {joints,mx:e.x+(x-288.5)*k,my:e.y+(y-305.5)*k};
}
function serpent(e){
 const a=e.age;
 if(!e.pose)return;
 const {joints,mx,my}=e.pose;
 const open=phase(a,.82,1.47);
 c.save();initialize(e);
 piece('nessie','body',[0,359,106,355,152,391,284,393,313,326,577,320,577,611,0,611]);
 const neck=[
  [86,418,123,348,168,336,320,337,263,479,174,474,116,481],
  [121,388,196,244,360,247,329,319,286,378,236,400],
  [190,305,200,190,230,131,308,148,391,303,320,336,167,305],
  [0,0,410,0,410,181,282,168,243,209,157,194,124,159,65,141,0,172]
 ];
 for(let i=0;i<4;i++){
  const [px,py,r]=joints[i];c.translate(px,py);c.rotate(r);c.translate(-px,-py);
  if(i===3){
   // The dark throat remains behind the hinged lower jaw.
   c.fillStyle='#351016';c.beginPath();c.moveTo(65,132);c.lineTo(183,124);
   c.lineTo(146,187);c.lineTo(91,221);c.fill();
   piece('nessie','jaw',[38,133,207,137,175,192,116,268,50,272,43,203,72,186],159,155,.33*(1-open)+.119*(1-e.kick)+.056*sin(a*8)-.245*vocal(e)-.13*hitMotion(e));
  }
  piece('nessie','neck'+i,neck[i]);
 }
 light(133,106,15+e.kick*10,0);
 if(a>e.entrance){
  c.globalCompositeOperation='lighter';
  light(96,163,40+e.kick*39,1);light(72,174,18+e.kick*26,0);
 }
 c.restore();
 if(e.kick>.15){
  const heading=Math.atan2(p.y-my,p.x-mx);
  c.save();c.translate(mx,my);c.rotate(heading);c.globalCompositeOperation='lighter';
  for(let j=0;j<5;j++){
   const t=(j/5+a*4)%1,r=15+24*t;
   c.globalAlpha=e.kick*(1-t)*.79;
   c.drawImage(flame,t*128-r,sin(t*6+a*33)*10-r,2*r,2*r);
  }
  c.restore();
 }
}
function ellipse(x,y,rx,ry,col,angle=0){
 c.beginPath();c.ellipse(x,y,rx,ry,angle,0,TAU);c.fillStyle=col;c.fill();
}
// Particle trajectories start at three different contact times. A second
// impact travels outwards as the heavy shoulders fall back into the Clyde.
const spray=Array.from({length:336},(_,i)=>{
 const t=i+1,h=sin(t*239.71)*1255.76,q=abs(h%1);
 return {d:i%2?-1:1,lag:.43*q,ox:sin(t*23.13)*128,vx:105+q*252,vy:245+abs(cos(t*1.96))*520,rad:1.25+abs(sin(t*61))*3.04};
});
function splash(x,y,t,h){
 if(t<0||t>2.45)return;
 for(let i=0;i<(reduced?96:232);i++){
  const f=spray[i],u=t-f.lag;
  if(u<0)continue;
  const drop=u*(u*470-f.vy*h);
  if(drop>28)continue;
  const px=x+f.ox+u*f.vx*f.d,py=y+drop,dy=940*u-f.vy*h;
  const r=f.rad*(1-.37*u);
  if(i%4===0)ellipse(px,py,r*4,r*7,'#78cdff24',f.d*.47);
  ellipse(px,py,r,r+abs(dy)*.012,i%3?'#b5e7fcca':'#f5ffff',-Math.atan2(f.d*f.vx,dy));
 }
}
function river(e){
 const a=e.age,x=e.x-45,y=643+5*sin(a*4);
 const swell=phase(a,.06,.86)*(1-phase(a,1.1,2.45));
 const crest=(u)=>y-53*swell*Math.exp(-(((u-x)/270)**2))+5*sin(u*.049-a*3.92)+4*sin(u*.091+a*2.94);
 const sea=c.createLinearGradient(0,588,0,810);
 sea.addColorStop(0,'#629bb3');sea.addColorStop(.39,'#10354d');sea.addColorStop(1,'#031526');
 c.save();c.globalAlpha=phase(a,0,.39);
 c.beginPath();c.moveTo(0,H);for(let u=0;u<=W;u+=8)c.lineTo(u,crest(u));c.lineTo(W,H);c.closePath();c.fillStyle=sea;c.fill();
 for(let i=0;i<(reduced?120:280);i++){
  const u=(i*123.56+W-(a*(34+i%11))%W)%W,z=(i*79.43)%168;
  const v=crest(u)+z+sin(a*4+i)*3;
  const amberGlow=abs(cos(u*.012))>.96;
  line(u,v,u+10+z*.21,v+sin(i*3+a*2)*4,amberGlow?'#ffba707f':i%2?'#72d6ff48':'#11263597',1.7);
 }
 for(let j=0;j<4;j++){
  const u=(a*.78+j*.25)%1;
  c.globalAlpha=(1-u)*.52;
  c.beginPath();c.ellipse(x,y,108+u*426,9+u*39,0,0,TAU);c.lineWidth=2+4*(1-u);c.strokeStyle='#8edcff';c.stroke();
 }
 c.restore();
 // Clip to the moving river surface, retaining the wake at the shoulders.
 c.save();c.beginPath();c.moveTo(0,0);c.lineTo(W,0);
 for(let u=W;u>=0;u-=8)c.lineTo(u,crest(u)+31);
 c.closePath();c.clip();serpent(e);c.restore();
 for(let i=0;i<(reduced?28:66);i++){
  const d=(i%2?1:-1),off=(i*77.7+a*117)%278,u=x+off*d;
  const v=crest(u)+11+12*sin(i*13+a*5);
  const f=1-off/280;
  ellipse(u,v,15+18*f,4+7*f,i%3?'#86d7f580':'#eeffffa3',d*sin(a*8+i)*.24);
 }
 splash(x-89,y,a-.42,.93);splash(x+58,y,a-.81,1.04);splash(x,y,a-1.73,.74);
}
// Riveted trusses are rendered once. Every linkage below is rigid, hinged
// at each end, with constant length as it folds from deck to walking leg.
let beamTile,bearingTile,pierTile;
function steelwork(){
 if(beamTile)return;
 beamTile=make(234,52);const g=beamTile.getContext('2d');
 function bar(x,y,u,v,size,col){
  g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=col;g.lineWidth=size;g.stroke();
 }
 for(let j=0;j<7;j++){
  const x=8+j*31;
  bar(x,8,x+31,43,6,'#541e20');bar(x,43,x+31,8,6,'#641b1b');
  bar(x,7,x+31,42,3,'#c94a2c');bar(x,42,x+31,7,3,'#ff793e');
  bar(x,7,x,45,4,'#88241a');bar(x+1,7,x+1,44,1,'#ff9955');
 }
 for(const y of [0,36]){
  const metal=g.createLinearGradient(0,y,0,y+16);
  for(const [t,col] of [[0,'#ffb964'],[.12,'#f06c32'],[.35,'#b62f1a'],[.78,'#6f1713'],[1,'#260710']])metal.addColorStop(t,col);
  g.fillStyle=metal;g.fillRect(0,y,234,16);
  for(let x=4;x<231;x+=10){g.fillStyle='#270d16';g.fillRect(x,y+5,3,4);g.fillStyle='#e79b67';g.fillRect(x,y+4,3,2)}
 }
 bearingTile=make(70,70);const b=bearingTile.getContext('2d');
 function cap(r,col,x=35,y=35){b.beginPath();b.arc(x,y,r,0,TAU);b.fillStyle=col;b.fill()}
 for(const [r,h] of [[35,'#1b0c15'],[33,'#fab572'],[31,'#89251f'],[26,'#381821'],[18,'#c85a3e'],[15,'#0f1221'],[12,'#b64129'],[9,'#fd9a37'],[6,'#ffe59d']])cap(r,h);
 for(let j=0;j<10;j++)cap(2,'#e7c099',35+cos(j*TAU/10)*22,35+sin(j*TAU/10)*22);
 pierTile=make(70,124);const h=pierTile.getContext('2d');
 const stone=h.createLinearGradient(0,0,70,0);
 stone.addColorStop(0,'#856451');stone.addColorStop(.25,'#c79a6c');stone.addColorStop(.6,'#71533e');stone.addColorStop(.61,'#4e3532');stone.addColorStop(1,'#251321');
 h.fillStyle=stone;h.fillRect(6,2,58,121);
 for(let j=0;j<10;j++){
  h.fillStyle='#2c1927ab';h.fillRect(6,j*13,58,2);
  for(let u=0;u<2;u++)h.fillRect(12+u*23+(j%2)*14,j*13,1,13);
 }
 for(let j of [2,108]){h.fillStyle=stone;h.fillRect(0,j,70,14);h.fillStyle='#ffd69b';h.fillRect(0,j,70,2)}
}
function beam(x,y,bx,by,size){
 const dx=bx-x,dy=by-y;
 c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
 c.drawImage(beamTile,0,-size*.5,Math.hypot(dx,dy),size);c.restore();
}
function pivot(x,y,r){c.drawImage(bearingTile,x-r,y-r,2*r,2*r)}
const limbs=[
 // shoulder, elbow and wrist lengths, then their deck and walking angles
 [[167,176,206],[0,0,0],[-.74,.29,1.35]],
 [[210,211,170],[-.97,.99,-.04],[-1.29,-.18,.94]],
 [[176,184,153],[-.49,.48,.06],[-.17,.95,1.73]],
 [[163,182,157],[.23,-.18,-.02],[-.5,.31,1.61]]
];
// The three double cantilevers share a level railway, with short suspended
// spans between them. Coordinates are the actual hinge pins in elevation.
// Four chains run down each bank: track, tension chord, curved compression
// chord and tower posts. The last two points in each row are the free end.
const forthChains=[
 [[0,4,230,4],[230,4,460,4],[460,4,690,4]],
 [[35,-141,206,-21],[254,-21,425,-141],[495,-141,666,-21]],
 [[44,97,206,12],[254,12,416,97],[504,97,666,12]],
 [[44,97,35,-141],[425,-141,416,97],[504,97,495,-141]]
].map(row=>row.map(([x,y,u,v])=>({x,y,u,v,len:Math.hypot(u-x,v-y),angle:Math.atan2(v-y,u-x)})));
let forth;
function buildForth(){
 // Bake each profile once at double resolution, including the far-side
 // steel, fishplates, rivets, walkway handrails and the rim of snow.
 function tile(w,h,draw){
  const t=make(2*w,2*h),g=t.getContext('2d');g.scale(2,2);
  function rect(x,y,a,b,col){g.fillStyle=col;g.fillRect(x,y,a,b)}
  function rod(x,y,u,v,r,col){g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=col;g.lineWidth=r;g.stroke()}
  function grad(x,y,u,v,colors){
   const m=g.createLinearGradient(x,y,u,v);colors.forEach((h,i)=>m.addColorStop(i/(colors.length-1),h));return m;
  }
  draw(g,rect,rod,grad);return t;
 }
 const rails=forthChains.map(([{len}],n)=>tile(266,80,(g,rect,rod,grad)=>{
  g.translate(17,51);
  const half=[7,6,8,8][n],curve=t=>n===2?-74*t*(1-t):0;
  const bays=[22,21,18,22][n],w=len/bays;
  for(let j=0;j<bays;j++){
   const x=j*w,y=curve(j/bays),u=x+w,v=curve((j+1)/bays);
   rod(x-7,y-4,u-7,v-4,half*1.4,'#3f101c');
   rod(x-7,y-4,x,y,2,'#b93627');
   if(n===0||n===1){
    rod(x,y-half+1,u,v+half-1,3,'#401426');rod(x,y+half-1,u,v-half+1,3,'#491021');
    rod(x,y-half,u,v+half-2,1.4,'#fa8051');rod(x,y+half-2,u,v-half,1.7,'#bd3525');
   }
   g.save();g.translate(x,y);g.rotate(Math.atan2(v-y,w));const width=Math.hypot(w,v-y)+.45;
   if(n===0){
    rect(0,-13,width,.7,'#1b1a29');rect(0,-11,width,.6,'#5f251f');rect(0,-13,.9,7,'#29202a');
    rect(0,-9,width,2,'#281328');rect(0,-8,width,1,'#c2bec9');
    if(j%4===0){rect(1,-11,3,2,'#ffcf74');rect(1,-11,2,1,'#fffde6')}
   }
   const pipe=n<2?4:half*2;
   for(const off of n<2?[-half,half-4]:[-half]){
    rect(0,off,width,pipe,grad(0,off,0,off+pipe,['#ff9863','#d44225','#a71f19','#731823','#360e1e']));
    rect(0,off,width,.75,j%5?'#ffbf8d':'#fff2e1');
    if(j%3===0){
     rect(0,off,3,pipe,'#32112098');rect(.2,off,.65,pipe-1,'#ff9a5d');
     for(let z=off+1;z<off+pipe-1;z+=2.8)rect(1.6,z,.95,.9,'#e8aa85');
    }
    for(let k=1;k<width;k+=3)rect(k,off+pipe*.72,1,.8,'#eaa67f99');
    // Fixed speckling, without consuming game randomness each frame.
    if(n>1)for(let k=1;k<10;k++){
     const patina=sin(j*1.7+k*26)*.5+.5;
     rect(k*.96,off+patina*(pipe-2),1.1,k%2?.72:1.3,k%3?'#260f253c':'#ffe4a833');
    }
   }
   g.restore();
  }
 }));
 const brace=tile(180,8,(g,r,l,grad)=>{
  r(0,0,180,8,grad(0,0,0,8,['#ffba73','#d73c21','#991a15','#341223']));
  for(let j=0;j<180;j+=9){r(j,0,1,8,'#541524');r(j+1,1,1,2,'#eba270')}
 });
 const stone=tile(75,93,(g,r,l,grad)=>{
  const stone=grad(0,0,75,0,['#5c4347','#d39269','#b27550','#63433b','#372338','#1f1727']);
  for(let j=0;j<14;j++){
   const y=j*6+6,x=14-j*.42;
   r(x,y,75-x*2,6,stone);r(x,y,75-x*2,1,'#2b15259a');
   for(let k=x+(j%2)*6;k<60;k+=12){
    r(k,y,.85,6,'#321522a0');r(k+1,y+1,Math.min(11,75-x-k-1),4,(j+k|0)%3?'#efe8d615':'#2c162633');
   }
  }
  for(const [x,y,h] of [[12,1,12],[9,7,5],[6,72,9],[2,80,13]]){
   r(x,y,75-2*x,h,stone);r(x,y,75-2*x,1.5,y<10?'#dfded9':'#ad7561');r(x,y+h-2,75-2*x,2,'#2f1a2a');
  }
  r(2,70,71,23,grad(0,70,0,93,['#11132200','#060f26e8']));
 });
 const train=tile(355,27,(g,r,l,grad)=>{
  for(let j=0;j<4;j++){
   const x=j*89;
   r(x,6,86,18,'#15182a');r(x+2,3,82,2,'#d4d8de');r(x+4,2,78,2,'#d3dee7');
   r(x,5,86,16,grad(0,5,0,21,['#6591c3','#0c3064','#061f59','#3158a6','#0c1e46']));
   r(x,18,86,1,'#76ccea');r(x+81,19,7,3,'#0e1024');
   for(const u of [12,64]){r(x+u,6,8,14,'#c3e4ee');r(x+u+1,8,6,6,'#18233a');r(x+u+4,6,.6,14,'#283c67')}
   for(let i=0;i<5;i++){r(x+22+i*8.2,8,6.7,6,'#ffd386');r(x+22+i*8.2,8,6.7,2,'#fff4d8');r(x+23+i*8.2,11,2,3,'#67423891')}
   l(x+1,8,x+10,17,2,'#e0fafb');l(x+1,17,x+10,8,2,'#e0fafb');
   r(x+77,8,7,6,'#130d1c');
  }
  r(345,6,7,15,'#ffd535');r(344,7,8,7,'#14263e');r(351,15,3,4,'#fff');
  r(0,15,4,3,'#ff5240');
 });
 return {rails,stone,train,brace};
}
// Pin the webbing to the upper and lower chords. The diagonals scissor
// shut against the steel before the individual walking chains separate.
function forthWeb(a){
 const fold=phase(a,.7,1.49);
 if(fold>=1)return;
 function link(x,y,u,v,thick,target){
  // Two equal bars articulate around the midpoint and double back onto
  // the girder. Both ends remain pinned until the launch sequence.
  const len=Math.hypot(v-y,u-x),angle=Math.atan2(v-y,u-x);
  c.save();c.translate(x,y);c.rotate(lerp(angle,target,fold));
  if(!fold)c.drawImage(forth.brace,0,-thick/2,len,thick);
  else{
   c.drawImage(forth.brace,0,-thick/2,len/2,thick);
   c.translate(len/2,0);c.rotate(Math.PI*fold*(target<angle?1:-1));
   c.drawImage(forth.brace,0,-thick/2,len/2,thick);
   pivot(0,0,thick*.7);
  }
  c.restore();
 }
 for(const center of [-460,0,460]){
  c.save();c.translate(center,0);
  for(const d of [-1,1]){
   c.save();c.scale(d,1);
   // Two planes of struts, joined across the width of the bridge.
   for(let j=0;j<5;j++){
    const t=j/5,t1=(j+1)/5,tx=35+171*t,ty=-141+120*t;
    const bx=44+162*t1,by=97-85*t1-74*t1*(1-t1);
    const len=7-j*.8;
    if(!reduced){
     line(tx-8,ty-4,lerp(bx-8,tx-8,fold),lerp(by-4,ty-4,fold),'#371426',len);
     line(bx-8,by-4,lerp(tx+27,bx-8,fold),lerp(ty+20,by-4,fold),'#732323',len*.64);
    }
    link(tx,ty,bx,by,len,.612);
    link(tx+34,ty+24,bx,by,len*.63,j===4?1.54:.612);
   }
   // Twin suspended trusses close the two gaps, with a shorter
   // transition onto each stone viaduct.
   for(let j=0;j<2;j++){
    const u=206+j*12,x=u+12;
    link(u,-21,x,-21,6,Math.PI/2);
    link(u,-21,u,1,3.4,0);
    link(u,-21,x,1,3.1,0);
    link(x,-21,u,1,2.2,Math.PI);
   }
   link(230,-21,230,1,3.4,0);
   link(35,-141,-44,97,9,1.53);
   link(35,-141,-35,-141,11,Math.PI/2);
   link(44,97,-44,97,12,Math.PI*1.5);
   const beacon=13+8*Math.max(0,sin(a*6+center));
   // Warm service lamps pick out the towers against the water.
   if(!reduced&&fold<1){
    light(43,89,25,0);circle(43,89,1.6,'#ffc65f');
    for(const x of [42,127,211])light(x,-5,11,0);
   }
   line(35,-144,35,-155,'#261831',1.5);light(35,-155,beacon,5);circle(35,-155,2,'#ffbe90');
   c.restore();
  }
  c.restore();
 }
}
function spiderLeg(e,d,n){
 const a=e.age,spread=phase(a,1.45+.095*n,3.38+.13*n),raise=sin(spread*Math.PI);
 const walk=limbs[n][2],step=a*3.27+Math.PI*(n+(d<0?1:0));
 const stride=phase(a,3.12,4.26),lift=Math.max(0,sin(step))*stride;
 const sweep=cos(step)*stride;
 const motion=[.12*sweep-.17*lift,.21*sweep-.19*lift,-.28*sweep+.24*lift];
 // The two rear limbs plant their feet on the quayside. Solve the knee
 // from the walking target to prevent the longer tower struts skating
 // through the floor when the spider crouches to fire.
 let knee,ankle;
 if(n>=2&&stride>0){
  const front=n===2,hip=front?82:92,height=front?59:14;
  const x=hip+forthChains[n][0].len*cos(walk[0]+motion[0]);
  const y=height+forthChains[n][0].len*sin(walk[0]+motion[0]);
  const dx=(front?318:563)+63*sweep-x;
  const dy=(front?652:622)-e.y-y-97*lift;
  const b=forthChains[n][1].len,h=forthChains[n][2].len;
  const r=clamp(Math.abs(b-h)+1,b+h-1,Math.hypot(dx,dy));
  const axis=Math.atan2(dy,dx);
  knee=axis-Math.acos((b*b+r*r-h*h)/(2*r*b));
  ankle=axis+Math.acos((h*h+r*r-b*b)/(2*r*h));
 }
 const swing=n===1?[.09,-.13,.58]:[-.28,-.49,.52];
 const origin=lerp(forthChains[n][0].x,[71,96,82,92][n],spread);
 let x=origin,y=lerp(forthChains[n][0].y,[46,-31,59,14][n],spread);
 const points=[[x,y]],size=[33,26,30,22][n],armour=phase(a,1.41+.11*n,2.44+.15*n);
 c.save();c.scale(d,1);
 for(let j=0;j<3;j++){
  const {len,angle,x:sx,y:sy}=forthChains[n][j];
  // Move detached tower uprights onto a common pivot before swinging.
  if(j){
   const dock=phase(a,1.36+.08*n,1.96+.09*n);
   x=lerp(sx,x,dock);y=lerp(sy,y,dock);
  }
  let theta=lerp(angle,walk[j],spread)+swing[j]*raise+motion[j];
  if(n>=2&&stride&&j>0)theta=lerp(theta,j===1?knee:ankle,stride);
  const u=x+len*cos(theta),v=y+len*sin(theta);
  c.save();c.translate(x,y);c.rotate(theta);
  c.drawImage(forth.rails[n],-17,-51,266,80);
  if(armour>0){
   const thick=(size-j*3)*armour;
   c.drawImage(beamTile,0,-thick*.5,len,thick);
  }
  c.restore();
  x=u;y=v;points.push([x,y]);
 }
 if(armour>.03){
  const [[x0,y0],[x1,y1],[x2,y2]]=points;
  const px=lerp(x0,x1,.77),py=lerp(y0,y1,.77),u=lerp(x1,x2,.3),v=lerp(y1,y2,.3);
  line(px,py,u,v,'#251423',11*armour);line(px,py,u,v,'#d8b492',4*armour);
 }
 for(let j=1;j<=3;j++)pivot(...points[j],lerp(n===0?3:6,size*.65-j,armour));
 const foot=phase(a,1.6,2.44);
 if(foot>0){
  c.save();c.translate(x,y);c.rotate(-.27);
  c.drawImage(pierTile,-21,-6,42,48*foot);light(0,34*foot,25*foot,1);c.restore();
 }
 c.restore();
}
function forthFootings(a,origin){
 const plunge=phase(a,1.01,1.81),release=phase(a,1.12,1.7);
 const water=180;
 c.save();c.beginPath();c.rect(-1800,-200,3600,water+200);c.clip();
 // The approach viaduct remains on shore as its suspended joint breaks.
 for(const d of [-1,1]){
  const offset=690+release*190;
  if(d===1&&origin+offset>W+45||d===-1&&origin-offset< -45)continue;
  c.save();c.scale(d,1);c.translate(offset,0);
  for(let u=0;u<=920;u+=230){
   if(u<920)c.drawImage(forth.rails[0],-17+u,-47,266,80);
   c.drawImage(forth.stone,u-30,1,60,105);c.drawImage(forth.stone,u-37,86,74,100);
   if(u===920){
    c.drawImage(forth.stone,u-19,-37,38,52);
    c.drawImage(forth.stone,u-45,81,90,103);
    light(u,-37,19,5);
   }
  }
  c.restore();
 }
 for(const t of [-460,0,460])if(origin+t<W+115)for(const d of [-1,1]){
  const x=t+d*44;
  c.drawImage(forth.stone,x-46,88+plunge*107,65,93);
  c.drawImage(forth.stone,x-37,96+plunge*107,75,93);
 }
 c.restore();
 for(const t of [-460,0,460]){
  if(origin+t>W+125)continue;
  if(plunge<1){
   for(const d of [-1,1]){
    const x=t+d*44;
    ellipse(x,water,45,6,'#070c2480');
    for(let j=0;j<12;j++){
     const u=x+sin(35.67*j+a*1.8)*32;
     if(!reduced){
      const v=water+4.3*j+sin(a*2+j*5);
      line(u-8,v,u+18,v,j%3?'#160e238c':'#9240218c',3.3);
      line(x-4+5*sin(a*3+j),v,x+4+3*cos(a*3+j),v,'#ffc06b99',1.5);
     }
     line(u-7,water+2*j,u+10,water+j*2,j%4?'#1415329c':'#edd9b976',1.8);
    }
   }
  }
  splash(t,water,a-1.21,.68);
 }
}
function spider(e){
 steelwork();if(!forth)forth=buildForth();
 const a=e.time??e.age,rumble=phase(a,.59,1.42)*(1-phase(a,1.42,2.2));
 const coast=e.time===undefined?720:e.x;
 if(a<2.49){
  c.save();c.translate(coast,423);forthFootings(a,coast);c.restore();
 }
 if(e.x>W+704)return;
 c.save();c.translate(e.x,e.y);
 c.translate(0,sin(a*45)*4*rumble);
 if(a<1.03&&a>-4.2){
  const x=135+a*580;
  c.drawImage(forth.train,x,-30,355,27);light(x+353,-13,35,1,16);light(x,-14,13,5);
 }
 forthWeb(a);
 for(const n of [3,1,2,0])for(const d of [-1,1])spiderLeg(e,d,n);
 // The central nacelle breaks the surface between the two inner caissons.
 const lift=phase(a,1.33,2.82);
 if(lift>0){
  c.save();
  if(lift<1){c.beginPath();c.rect(-288,-451,576,630);c.clip()}
  c.translate(0,-37+557*(1-lift)+7*sin(a*5));c.scale(1.32,1.32);c.translate(-312,-252);
  piece('spider','hull',[132,66,174,59,159,18,247,0,321,0,371,25,429,58,419,142,384,206,411,264,354,298,282,291,236,288,205,227,173,160]);
  for(const d of [-1,1]){
   const tooth=d<0?[273,268,302,274,297,329,314,373,245,345,239,307]:[333,267,360,267,402,301,395,337,344,374,340,346];
   piece('spider','jaw'+d,tooth,315+d*43,279,d*(.12*sin(a*6)-e.kick*.22-.33*vocal(e)+.28*hitMotion(e)));
   light(316+d*25,254,38+e.kick*33,5);
  }
  c.restore();
  if(a<3){splash(-92,180,a-1.54,.82);splash(88,180,a-1.61,.83)}
 }
 c.restore();
}
// The horse's forelegs, wrist, head, plume and rider all have their own
// pivots. Rearing rotates the assembly at the hip, leaving a planted hoof.
function duke(e){
 const a=e.age,t=sin(5.06*a),kick=e.kick;
 c.save();initialize(e);
 piece('duke','hind',[136,613,133,532,170,440,230,397,384,365,432,361,477,523,475,614]);
 piece('duke','tail',[388,366,540,385,596,482,596,606,450,581,415,472],420,397,.15*sin(a*4));
 c.translate(337,397);c.rotate(.106*t+kick*.074);c.translate(-337,-397);
 piece('duke','rearleg',[125,283,192,322,143,403,101,389,45,389,28,339],145,347,-.14*sin(a*6));
 piece('duke','rearhoof',[26,339,75,345,84,390,102,501,12,505,15,376],59,367,.22*sin(a*6));
 piece('duke','cloth',[389,151,529,191,596,223,596,391,499,399,427,353],400,189,-.053*cos(a*8));
 piece('duke','body',[91,307,145,241,172,173,184,130,281,193,330,157,381,139,403,169,433,296,424,362,439,427,399,501,305,479,194,447,114,411]);
 piece('duke','hat',[303,0,438,0,437,140,358,140,316,120],370,118,.081*sin(5*a)+.14*kick+.34*hitMotion(e),0,-kick*21-22*vocal(e)-40*abs(hitMotion(e)));
 piece('duke','rider',[274,196,331,168,315,109,394,92,405,144,438,203,430,363,303,360,312,465,232,456],338,288,-.036*t-.13*vocal(e)+.14*hitMotion(e));
 piece('duke','horse',[40,111,150,59,253,74,296,165,286,222,254,265,150,230,149,199,57,220],212,217,-.074*t+.046*kick);
 const fore=.183*sin(5*a-.75)+.078*kick;
 c.translate(173,298);c.rotate(fore);c.translate(-173,-298);
 piece('duke','arm',[41,242,114,242,197,270,211,337,176,350,44,292],167,302);
 piece('duke','hoof',[0,295,50,243,83,250,49,331,56,379,0,396],52,274,-.29*sin(5*a));
 c.restore();
 if(kick>0)light(e.x,e.y+53,105*kick,0);
}
function queen(e){
 const a=e.age;
 const beat=sin(a*42);
 c.save();initialize(e,e.bank*.19);
 const wings=[
  [0,0,109,0,174,219,144,263,0,249],
  [309,239,346,89,464,0,619,0,619,246,492,249]
 ];
 for(const d of [-1,1]){
  const px=d<0?150:317,py=217;
  c.save();c.translate(px,py);
  // Wing foreshortening under rotation around a horizontal wing root.
  c.rotate(d*(beat*.38-.09));c.scale(1,cos(.81+sin(a*42-.7)*.59));c.translate(-px,-py);
  piece('queen','wing'+d,wings[d<0?0:1]);
  c.restore();
 }
 piece('queen','legs',[0,258,123,260,179,334,240,326,215,445,121,598,10,462],151,344,.082*sin(a*8));
 piece('queen','legsR',[371,241,463,252,619,420,619,600,445,495,424,338,359,373],403,300,.13*sin(a*8));
 piece('queen','body',[116,136,174,0,354,0,341,188,292,227,378,229,428,265,519,446,473,528,368,457,257,385,122,343,34,237,7,190,131,223]);
 piece('queen','claw',[191,600,263,400,302,291,355,272,351,409,235,603],313,314,.17*cos(a*8));
 piece('queen','teeth',[156,272,261,267,275,365,235,448,155,416],202,278,.054*sin(a*11)-.25*vocal(e)-.21*hitMotion(e));
 for(const x of [150,250])light(x,245,26+15*e.kick,5);
 c.restore();
 for(let i=0;i<(reduced?5:13);i++){
  const t=i*2.42+a*(2.1+i%4*.37),r=210+60*sin(i+a);
  sprite('midge',e.x+r*cos(t),e.y+(r*.65)*sin(t*2),i%2?28:39,.53*sin(t));
 }
}
function singularity(e){
 const a=e.age;
 c.save();c.translate(e.x,e.y);c.rotate(.24*sin(a*1.7));
 sprite('hole',0,0,e.w);
 // A separate accretion disc rotates inside the broken asphalt.
 const x=-19,y=37;
 c.save();c.translate(x,y);c.beginPath();c.arc(0,0,118,0,TAU);c.clip();
 c.rotate(-a*2.61+hitMotion(e));c.scale(1+.28*vocal(e),1+.28*vocal(e));sprite('hole',-x,-y,e.w);c.restore();
 c.save();c.translate(x,y);c.globalCompositeOperation='lighter';
 for(let i=0;i<8;i++){
  const theta=a*2+i*2.4;
  c.lineWidth=1+i%3;c.strokeStyle=i%2?'#ff7535a6':'#ffbf7491';
  c.beginPath();c.arc(0,0,95+8*i,theta,theta+.8);c.stroke();
 }
 c.restore();c.restore();
 for(let j=0;j<10;j++){
  const t=(a*.365+j/10)%1,angle=t*5.74+j*2.45,r=758*(1-t);
  const dx=e.x+x+r*cos(angle),dy=e.y+y+.68*r*sin(angle),k=1-t;
  c.save();c.translate(dx,dy);c.rotate(angle);c.scale(k,k);
  if(j%3===2){
   const src=art.tenements;
   c.drawImage(src,src.width*.24,0,src.width*.24,src.height,-62,-95,124,190);
   rect(-61,87,124,8,'#392128');
  }else sprite(j%3?'bus':'car',0,0,161);
  c.restore();
 }
}
function thruster(x,y,r,a,col=3){
 const len=r*(1+.16*sin(55*a+x));
 c.save();c.globalCompositeOperation='lighter';
 light(x,y+len*.18,r*.56,col,len);light(x,y+len*.08,r*.29,col,len*.78);
 c.beginPath();c.moveTo(x-r*.17,y-6);c.lineTo(x,y+len*.83);c.lineTo(x+r*.14,y-6);c.fillStyle='#fffbd5bb';c.fill();c.restore();
}
function battleship(e){
 const a=e.age,r=e.kick;
 c.save();initialize(e,.065*sin(a*2.13));
 c.save();c.translate(597,220);c.rotate(-Math.PI*.5);thruster(0,0,105,a,0);c.restore();
 piece('ship','hull',[0,0,640,0,640,337,0,337]);
 // Both launchers slew towards Santa and recoil independently.
 for(const d of [-1,1]){
  const x=320+164*d,y=265;
  const turn=clamp(-.84,.84,Math.atan2(x-p.x+e.x-320,Math.max(128,p.y-e.y-95)));
  c.save();c.translate(x,y);c.rotate(turn);
  for(const v of [-13,13]){
   const end=91-34*r-28*hitMotion(e)-14*vocal(e);
   line(v,0,v,end,'#2b1920',23);line(v,0,v,end,'#b97425',16);line(v+2,0,v+2,end,'#ffca6e',5);
   rect(v-12,end-9,24,13,'#844118');rect(v-10,end-11,20,3,'#ffb452');
   if(r>.1)light(v,end,55*r,0);
  }
  pivot(0,0,33);c.restore();
 }
 for(let j=0;j<5;j++)light(208+j*53,145,11+6*sin(a*9+j),6);
 c.restore();
}
function monarch(e){
 const a=e.age,q=e.charge||0;
 c.save();c.translate(e.x,e.y);
 if(e.warning){
  const left=e.targetX-e.x;
  c.fillStyle='#ff452515';c.fillRect(left-179,55,358,H);
  c.save();c.setLineDash([15,10]);c.lineDashOffset=-a*95;
  for(const d of [-1,1])line(left+d*179,55,left+d*179,H,'#ff5b45ed',4);
  c.restore();
 }
 // A joint at the scarf carries the head and antlers. The jaw opens on
 // the bellow, then the shoulders drop forward for the charge.
 const nod=sin(a*3.32),braced=e.warning?1:0;
 c.rotate(.037*sin(a*2.36)+.022*sin(a*34)*braced);
 c.scale(1+.1*q,1+.1*q);
 c.save();c.scale(542/842,542/842);c.translate(-421,-425);
 const pose=421+6*sin(a*2);
 piece('monarch','coat',[0,326,246,356,305,367,529,364,609,345,842,325,842,850,0,850],421,649,.016*nod);
 c.save();c.translate(pose,535+nod*9+braced*19-32*q);
 c.rotate(.054*sin(a*2.91)+(e.warning?.021*sin(a*26):0));c.translate(-421,-535);
 piece('monarch','rack',[0,0,842,0,842,325,620,324,549,382,513,489,467,549,396,548,344,497,298,362,237,324,0,324]);
 // Upper teeth are fixed. The lower lip, tongue and chin follow the roar.
 const shout=Math.max(e.kick,braced,q,vocal(e),abs(hitMotion(e)),1-phase(a,1,1.5),.14+.12*sin(a*5));
 c.fillStyle='#260914';c.fillRect(399,412,55,68);
 piece('monarch','jaw',[385,425,465,425,464,502,429,535,397,516,383,490],424,463,.025*nod,0,2-31*(1-shout));
 c.globalCompositeOperation='lighter';
 for(const [x,y] of [[352,324],[489,324]])light(x,y,17+shout*23,braced?5:0);
 for(const [i,[x,y,k]] of [[24,228,0],[96,291,0],[149,104,3],[219,184,5],[270,219,0],[391,223,5],[470,209,0],[552,230,3],[635,258,5],[691,184,3],[755,139,5],[804,245,5]].entries()){
  light(x,y,17+10*sin(a*7+i*2)+e.kick*65,k);
 }
 for(const d of [-1,1]){
  for(let j=0;j<(reduced?3:7);j++){
   const t=(j/7+a*1.58)%1;
   c.globalAlpha=(1-t)*(.26+.58*shout);
   light(423+d*(28+t*(105+shout*70)),360+52*t-87*t*t+(j%3)*6,15+62*t,3);
  }
 }
 c.restore();c.restore();
 // The apparition bursts through a rolling bank of road grit and frost.
 for(let j=0;j<(reduced?9:16);j++){
  const t=(a*1.13+j*.382)%1,s=104+92*t;
  const x=(reduced?j*55:j*31)-222+(t-.5)*49,y=229-23*t-abs(x)*.088;
  c.globalAlpha=.67*(1-t*t);c.drawImage(smoke,x-s*.5,y-s*.29,s,s*.61);
 }
 c.globalCompositeOperation='lighter';c.globalAlpha=.7;
 light(0,231,267,q>.3?0:3,12+20*q);
 if(e.kick>.04)for(const d of [-1,1])light(d*171,-85,e.kick*91,0);
 c.restore();
 if(e.warning)chip('CHARGE',e.targetX,553,red);
}
// Use the same analytical arc for the sweeping attack and its contact test.
function arch(e,test){
 const t=e.age-e.swing,windup=t<.74;
 const u=clamp(0,1,(t-.74)/1.51),a=e.sign*(.88-1.76*u);
 const len=998+161*sin(u*Math.PI);
 let x=e.x-98,y=e.y+133;
 const ox=x,oy=y;
 if(!test){c.save();if(windup)c.setLineDash([11,9]);c.lineCap='round'}
 for(let i=1;i<=38;i++){
  const f=i/38,bow=sin(f*Math.PI)*203*e.sign;
  const xx=ox-len*f*cos(a)-bow*sin(a),yy=oy-len*f*sin(a)+bow*cos(a);
  if(test){
   if((p.x-xx)**2+(p.y-yy)**2<35**2)hurt();
  }else{
   if(!windup){
    line(x,y,xx,yy,'#211c31',39);line(x,y,xx,yy,'#63778c',31);
    line(x,y-4,xx,yy-4,'#d4dde2',16);
    if(!(i%3))line(xx,yy,ox-len*f*cos(a),oy-len*f*sin(a),'#e0e7fb80',1.6);
   }
   line(x,y,x*.2+xx*.8,y*.2+yy*.8,windup?'#ff6949':'#ea4136',6);
   if(!(i%4))light(xx,yy,windup?16:27,5);
  }
  x=xx;y=yy;
 }
 if(!test)c.restore();
}
function squinty(e){
 const t=e.swing!==undefined?e.age-e.swing:0;
 const swing=sin(Math.PI*clamp(0,1,t/2.25));
 c.save();initialize(e);
 piece('squinty','span',[0,0,611,0,611,368,432,337,286,314,57,316,0,355],289,328,-.018*swing*(e.sign||1)+.008*sin(e.age*3)+.04*hitMotion(e)-.022*vocal(e));
 piece('squinty','base',[0,315,243,308,421,317,611,343,611,456,0,456]);
 for(const d of [-1,1])light(320+d*61,388,49+swing*26+29*vocal(e),5);
 c.restore();
 if(e.swing!==undefined)arch(e,false);
}
function tram(e){
 const {x,y,age:a,charging:t}=e;
 if(!e.arrived){
  chip('DELAYED   /   £'+(1+a*.61).toFixed(2)+' BILLION AND COUNTING',720,217,amber);return;
 }
 if(t<2.05){
  rect(x-173,80,346,730,'#fb10251d');
  for(const d of [-1,1]){
   line(x+173*d,80,x+173*d,H,'#ff4a48af',4);
   line(x+102*d,80,x+102*d,H,'#c0cbdb99',4);
  }
  for(let j=0;j<14;j++)line(x-129,j*64,x+129,j*64,'#dd9f8c66',5);
  chip('STAND CLEAR',x,545,'#ff8570');
 }
 c.save();initialize(e,.035*sin(a*3.5));
 const rumble=t>2&&t<3.1?.044:.012;
 piece('tram','rear',[437,202,627,277,627,571,392,514,403,382],418,324,.18*sin(a*3.4));
 piece('tram','front',[0,0,492,0,488,170,439,220,414,479,398,587,0,587],420,315,rumble*sin(a*15));
 for(const d of [-1,1]){
  light(123+58*d,280,41+sin(a*19)*9+30*vocal(e),1);thruster(228+108*d,447+33*d,87+37*e.kick,a);
 }
 const tilt=sin(a*6)*.12+.36*hitMotion(e)-.18*vocal(e);
 piece('tram','wire',[311,0,515,0,486,74,359,94,329,60],374,71,tilt);
 light(406,51,19+21*abs(sin(a*47)),3);
 c.restore();
}
function lightning(x,y,bx,by,scale,t){
 const dx=bx-x,dy=by-y;
 let q=x,r=y;
 for(let i=1;i<=21;i++){
  const u=i/21,j=sin(i*3.74+t*7.76)*sin(Math.PI*u)*scale;
  const a=x+dx*u+j,b=y+dy*u+cos(i*3.12+t)*j;
  line(q,r,a,b,'#358cfc72',8);line(q,r,a,b,'#cbf6ff',2);
  if(i%6===0)line(q,r,q+j*1.46,r+j*2,'#a3cdfebb',1.5);
  q=a;r=b;
 }
}
function weatherGod(e){
 const {age:a,x,y}=e,t=Math.floor(a*24);
 const v=phase(a,0,e.entrance);
 c.save();c.globalAlpha=v;
 for(let j=0;j<(reduced?38:122);j++){
  const u=(j*415-a*945%W+W)%W,z=(j*57+a*256)%H;
  line(u,z,u-39,z+17+e.wind*.065,'#b0ddee61',1.7);
 }
 for(let j=0;j<12;j++){
  const theta=j*3.745+a*.52,w=195+67*cos(j+a);
  c.globalAlpha=(.49+sin(a+j)*.18)*v;
  c.drawImage(smoke,x+cos(theta)*252-w*.5,y+sin(theta)*232-w*.5,w,w);
 }
 c.globalAlpha=v;
 c.save();c.translate(x,y);c.rotate(sin(a*2.15)*.039);
 const img=art.weather,h=e.w*img.height/img.width,split=Math.round(img.height*.49);
 const jaw=26*vocal(e)+12*abs(hitMotion(e));
 c.drawImage(img,0,0,img.width,split,-e.w/2,-h/2,e.w,h*split/img.height);
 c.drawImage(img,0,split-2,img.width,img.height-split+2,-e.w/2,-h/2+h*(split-2)/img.height,e.w,h*(img.height-split+2)/img.height+jaw);
 light(8,-5,jaw*2+1,3);c.restore();
 c.globalCompositeOperation='lighter';
 for(const d of [-1,1]){
  const xx=x+56*d+10,yy=y-92;
  light(xx,yy,39+10*sin(a*43),3);
  if(e.kick>.28||sin(a*2.89)>.8)lightning(xx,yy,x+315*d,y-215+48*sin(a*3),39,t+d);
 }
 for(const b of beams)if(b.owner===e&&b.t>=0)lightning(x,y-41,b.x,13,58,t);
 c.restore();
}
// The last span and its transforming counterpart share joints and piers.
function approachBridge(x){
 const approach=(x-720)/127;
 // Bring in the abutment from beyond the right edge, then coast to a
 // stop at precisely the same bridge coordinates used in a practice duel.
 const near=Math.min(1,approach);
 const slide=127*approach*near*(2-near)+15*Math.max(0,approach-4)**2;
 spider({x:720+slide,y:423,age:0,time:-approach,kick:0});
}
const rigs=[duke,river,queen,singularity,battleship,squinty,monarch,spider,tram,weatherGod];
function bossArt(e){
 if(!e.age)return;
 if(e.type==='ship')steelwork();
 rigs[bossIndex()](e);
}
return {bossSize,flagship,bossTurn,bossArt,hostileSprite,approachBridge};
})();

// armoury.js
// Weapon order is shared by the controls, the flight display and the guide.
const {arsenal,weaponInfo,snacks,snackNames,snackInfo,equip,salvo,arsenalTick,
       arsenalDraw,drawRound,impact,consume,kitStatus}=(()=>{
 const arsenal=[
  'Glasgow Kiss','Bawbag Blaster','Irn-Bru Cannon','Frozen Pea Shooter','Buckfast Barrage',
  'Greggs Gatling Gun',"Tunnock’s Torpedo",'Big Slipper','Council Tax Bomb','Emergency Scottish Mum','Skyfire lasers'
 ];
 const weaponInfo=[
  'Headbutt plus a ranged shockwave.',
  'Rapid baubles with homing backup.',
  'Pierce ships and burn through enemy shots.',
  'Freeze packs. Hit again to shatter.',
  'Aimed bottle fan with explosive splash.',
  'Every fifth burst pierces three targets.',
  'Fast multi-lock salvo with splash.',
  'Bat up to six shots back at attackers.',
  'Wipe the sky once per stage. Costs 40%.',
  'Summon a giant ghost slipper. 9s cooldown.',
  'Twin pulse → spread → seekers → plasma.'
 ];
 const snacks=['roll','bru','boost','buck','bru1901','chips','haggis','mars','pizza','fish','dram'];
 const snackNames=[
  'Roll ’n’ Lorne','Irn-Bru','Boost','Buckfast','Irn-Bru 1901','Chips & Cheese',
  'Haggis','Battered Mars Bar','Pizza Crunch','Fish Supper','A Wee Dram'
 ];
 const snackInfo=[
  'Repair 2 armour','6s overdrive','Gun rank +1 or hammer','8s rapid fire',
  '11s overdrive, +40% damage','10s pickup magnet','9s bullet shield',
  '1,500 points and a hammer','Hold fire for 2 pizza rings','Full repair','5s invincible'
 ];
 const timers=['buck','bru1901','chips','haggis','dram','mum','beam','sweep','taxFx'];
 function consume(kind){
  const k=p.kit,i=snacks.indexOf(kind);
  if(i<0)return;
  let what=snackNames[i]+' / '+snackInfo[i];
  switch(kind){
   case 'roll':
    if(!voice('sausage'))quip('roll');
    p.health=Math.min(maxHP(),p.health+2);what='LORNE  +2 ARMOUR';break;
   case 'bru':case 'bru1901':{
    if(!voice('bruvoice'))quip('bru');
    const vintage=kind==='bru1901';
    p.bru=Math.max(p.bru,vintage?11:6);
    p.inv=Math.max(p.inv,vintage?3:1.52);
    if(vintage)k.bru1901=11;
    what=vintage?'1901  /  +40% DAMAGE':'IRN-BRU  /  OVERDRIVE';break;
   }
   case 'boost':
    if(p.level<5){advanceRank();what='POWER  /  RANK '+p.level}
    else{p.blasts=Math.min(5,p.blasts+1);what='SLEDGEHAMMER +1'}
    break;
   case 'buck':k.buck=8;break;
   case 'chips':k.chips=10;what='CHIPS  /  MAGNET';break;
   case 'haggis':k.haggis=9;what='HAGGIS  /  SHIELD';break;
   case 'mars':score+=1250;p.blasts=Math.min(5,p.blasts+1);what='MARS  /  +1500 & HAMMER';break;
   case 'pizza':k.pizza=2;k.sliceWait=0;what='PIZZA  /  HOLD FIRE';break;
   case 'fish':p.health=maxHP();what='FISH SUPPER  /  FULL ARMOUR';break;
   case 'dram':k.dram=5;p.inv=Math.max(p.inv,5);break;
  }
  score+=250;
  note(p.x,p.y-52,what.toUpperCase(),'#ffe19b',true);
  burst(p.x,p.y,31,3,.77);fx.play('pickup',.95,kind==='roll'?1.08:1);
 }
 function kitStatus(){
  const k=p.kit;
  if(p.weapon===8)return k.taxUsed?'TAX SPENT':k.taxLock?'RELEASE FIRE':'COST 40%';
  if(p.weapon===9&&k.mum)return 'MUM '+Math.ceil(k.mum)+'s';
  if(k.pizza)return 'PIZZA ×'+k.pizza;
  const active=[];
  if(p.bru)active.push((k.bru1901?'1901 ':'BRU ')+Math.ceil(p.bru)+'s');
  for(const [key,label] of [['buck','RAPID'],['haggis','SHIELD'],['dram','DRAM'],['chips','MAGNET'],['mum','MUM']])
   if(k[key])active.push(label+' '+Math.ceil(k[key])+'s');
  return active.length?active[Math.floor(clock/1.5)%active.length]:'';
 }
 function equip(index){
  if(!p?.kit||!Number.isInteger(index)||index<0||index>=arsenal.length||p.weapon===index)return;
  const k=p.kit;
  if(p.weapon<8||p.weapon===10)k.last=p.weapon;
  p.weapon=index;
  // Holding the trigger while scrolling past a tax bomb must not spend money.
  if(index===8)k.taxLock=fireHeld();
  k.beam=0;
  fx.play('pickup',.37,.84+index*.044);
  note(p.x,p.y-78,arsenal[index].toUpperCase(),'#9cf7ff',true);
 }
 const ahead=e=>depth(p)-depth(e);
 const apart=e=>lane(e)-lane(p);
 const live=e=>!e.dead&&e.delay<=0&&depth(e)>0&&depth(e)<(side?W:H);
 const rank=()=>p.bru?5:p.level;
 const strength=()=>p.kit.bru1901?1.4:1;
 function clearShots(test,onHit){
  for(const f of fire)if(!f.dead&&test(f)){
   if(onHit)onHit(f);
   f.dead=true;burst(f.x,f.y,3,3,.43);
  }
  prune(fire);
 }
 // Use the common projectile physics. Artwork and secondary effects travel
 // with the round so a weapon swap doesn't change a shot already in flight.
 function shoot(mount,forward,speed,cross,kind,power,skin,target=null){
  const x=p.x+(side?forward:mount),y=p.y+(side?mount:-forward);
  gun(x,y,side?speed:cross,side?cross:-speed,kind,power*strength());
  const b=allies[allies.length-1];
  b.skin=skin;b.target=target;
 }
 function pizzaRing(offset){
  for(let i=0;i<16;i++){
   const a=offset+i*TAU/16;
   shoot(0,0,986*cos(a),986*sin(a),3,13,'pizza');
  }
  fx.play('rocket',.75,1.45);
 }
 function firePizza(dt){
  // A tap fires one ready volley. Releasing between volleys reserves the
  // second ring for the next trigger, centred on the pilot's new position.
  const k=p.kit;
  if(!k.pizza||(k.sliceWait-=dt)>0||!fireHeld()||p.weapon===8)return;
  const heading=Math.atan2((side?p.dy:p.dx)||0,(side?p.dx:-p.dy)||0);
  pizzaRing(heading+(k.pizza===1?TAU/32:0));k.pizza--;k.sliceWait=.24;
 }
 function aim(speed){
  let best=Infinity,lean=0;
  for(const e of enemies){
   const a=ahead(e),b=apart(e);
   if(!live(e)||a<94||abs(b)>128)continue;
   const d=a+abs(b)*3;
   if(d<best){best=d;lean=clamp(-.115,.115,b/a)*speed}
  }
  return lean;
 }
 function blaster(r){
  const steer=aim(1110);
  fx.play('gun',.77,rand(.94,1.08));
  for(const d of [-1,1]){
   const mount=side?d*13:d*55,nose=side?66:14;
   shoot(mount,nose,1420,steer-d*41,0,1.22,'ruby');
   if(r>=2)shoot(mount,nose,1250,steer+d*141,1,.97,'gold');
   if(r>=4)shoot(mount,nose,1185,steer+d*289,1,.84,'ice');
   if(p.missile<=0&&r>=2)shoot(mount,nose,555,d*187,2,6.6,'comet');
  }
  if(p.missile<=0&&r>=2){
   p.missile=r>=5?.57:r>=3?.88:1.45;
   fx.play('rocket',.69,1.19);
  }
  if(r===5&&p.glint<=0){shoot(0,side?84:49,1650,steer,3,4.2,'comet');p.glint=.193}
 }
 function beam(r){
  const width=10+2*r;
  p.kit.beam=.09;
  for(const e of enemies)if(live(e)&&ahead(e)>=-7){
   const size=side?Math.min(e.h*.38,e.w*.64):e.w*(e.big?.38:.42);
   if(abs(apart(e))<width+size)damage(e,(2.88+r*.71)*strength());
  }
  clearShots(f=>ahead(f)>0&&abs(apart(f))<=width+f.r);
  fx.play('gun',.63,1.53);
 }
 function melee(r,slipper){
  const k=p.kit;
  k.sweep=slipper?.37:.24;k.slipper=slipper;k.flip=!k.flip;
  const reach=slipper?245:127;
  const touches=(obj,pad)=>((ahead(obj)-(slipper?78:103))/(reach*.83+pad))**2+
    (apart(obj)/(reach+pad))**2<1;
  let returned=0;
  clearShots(f=>touches(f,f.r),f=>{
   if(!slipper||returned>=6)return;
   // Convert hostile fire to friendly seekers at the point of contact.
   gun(f.x,f.y,side?750:0,side?0:-750,2,(7+r)*strength());
   allies.at(-1).skin='comet';returned++;
  });
  if(returned)note(p.x,p.y-76,'RETURN TO SENDER ×'+returned,cyan);
  if(!slipper){
   shoot(0,112,1030,aim(1030),3,10+3*r,'ice');
   allies.at(-1).passes=2;
  }
  let hit=false;
  for(const e of enemies)if(live(e)&&touches(e,e.w*.29)){
   hit=true;damage(e,(slipper?26+r*6:31+r*7)*strength());burst(e.x,e.y,16,2,1.16);
  }
  if(!slipper)p.inv=Math.max(p.inv,.19);
  if(hit){shake=Math.max(shake,6);fx.play('blast',.82,.83)}
  fx.play('roll',.95,slipper?.9:1.42);
 }
 function taxBomb(){
  const k=p.kit;
  if(k.taxUsed||k.taxLock)return;
  k.taxUsed=true;k.taxFx=.93;
  const bill=Math.round(score*.4),balance=score-bill;
  for(const e of enemies)if(!e.dead){
   // This once-per-stage hit also reaches bosses during their entrance.
   e.delay=0;if(e.big)e.age=Math.max(e.age,e.entrance??1.24);
   damage(e,e.hp+1);
  }
  score=balance;
  fire.length=beams.length=0;
  p.inv=Math.max(p.inv,1.25);wash=.21;shake=13;fx.play('bomb',1.2,.76);
  note(W*.5,H*.48,'COUNCIL TAX  −'+bill,'#ffb987',true);
  p.weapon=k.last??10;
 }
 function callMum(){
  const k=p.kit;
  if(k.mum)return;
  let best=null,value=0;
  for(const e of enemies)if(live(e)){
   let n=e.big?100:0;
   for(const other of enemies)if(live(other)&&dist2(e,other)<330**2)n++;
   if(n>value){best=e;value=n}
  }
  const x=best?.x??clamp(100,W-100,p.x+(side?364:0));
  const y=best?.y??clamp(150,H-100,p.y-(side?0:278));
  k.strike={x,y,target:best,t:0,power:(172+rank()*16)*strength()};
  k.mum=9;p.weapon=k.last??10;fx.play('rocket',1.1,.67);
 }
 function salvo(){
  const r=rank(),w=p.weapon,k=p.kit;
  if(w===8&&k.taxLock)return;
  if(w===10){if(k.pizza)firePizza(0);classicLaser(r);return}
  if(k.pizza)firePizza(0);
  const cadence=[.394,p.bru?.065:r>=4?.083:.094,.073,.287,.29,.049,.51,.55,.12,.12];
  p.shot=cadence[w]*(k.buck?.67:1)*(p.bru&&w!==1?.8:1);
  if(w!==8||!k.taxUsed)weaponCue(w);
  if(w===0||w===7){melee(r,w===7);return}
  if(w===8){taxBomb();return}
  if(w===9){callMum();return}
  p.heat=.052;
  const nose=side?78:58;
  switch(w){
   case 1:blaster(r);break;
   case 2:beam(r);break;
   case 3:{
    const lean=aim(1100);
    for(const d of [-1,1])shoot(d*19,nose,1130,lean+d*74,3,6.4+r*1.59,'peas');
    fx.play('gun',.97,.73);break;
   }
   case 4:{
    const lean=aim(1060),spread=r>=4?2:1;
    for(let d=-spread;d<=spread;d++)
     shoot(0,nose,1060-abs(d)*45,lean+d*204,3,10+2*r,'buck');
    fx.play('rocket',.69,rand(.8,.99));break;
   }
   case 5:{
    const lean=aim(1560);
    k.oven=((k.oven||0)+1)%5;
    for(const d of [-1,1]){
     shoot(d*17,nose,1680,lean-d*31,0,1.08+r*.32,'greggs');
     if(!k.oven)allies.at(-1).passes=3;
    }
    fx.play('gun',.64,rand(1.22,1.42));break;
   }
   case 6:{
    const targets=enemies.filter(e=>live(e)&&ahead(e)>0).sort((a,b)=>dist2(a,p)-dist2(b,p));
    const dirs=r>=4?[-1.5,-.5,.5,1.5]:[-1,0,1];
    dirs.forEach((d,i)=>shoot(d*32,nose,825,d*178,2,12+r*3,'teacake',targets[i%Math.max(1,targets.length)]));
    fx.play('rocket',.96,1.31);break;
   }
  }
 }
 function impact(b,e){
  const icy=b.skin==='peas',bottle=b.skin==='buck',foil=b.skin==='teacake';
  if(!icy&&!bottle&&!foil)return;
  const shatter=icy&&e.frozen>0;
  const radius=icy?(shatter?212:155):bottle?143:127;
  if(shatter){
   e.frozen=0;damage(e,b.damage*1.5);
   burst(b.x,b.y,30,3,1.5);fx.play('glassfx',.36,1.48);
  }
  for(const q of enemies)if(live(q)&&(q===e||dist2(q,b)<radius**2)){
   if(q!==e)damage(q,b.damage*(shatter?1.1:icy?.53:.66));
   if(icy&&!(shatter&&q===e)&&!q.big&&!q.dead)q.frozen=1.32;
  }
  if(icy)burst(b.x,b.y,18,3,.86);
  if(bottle)detonate(b.x,b.y,.6);
 }
 function arsenalTick(dt){
  const k=p.kit;
  if(p.weapon===8&&(k.taxLock===undefined||!fireHeld()))k.taxLock=fireHeld();
  if(k.pizza)firePizza(dt);
  for(const t of timers)if(k[t]>0)k[t]=Math.max(0,k[t]-dt);
  if(k.chips)for(const d of drops)if(!d.dead&&dist2(p,d)<560**2){
   d.x+=(p.x-d.x)*5*dt;d.y+=(p.y-d.y)*5*dt;
  }
  if(k.haggis)clearShots(f=>dist2(f,p)<(p.w*.64+f.r)**2);
  const m=k.strike;
  if(!m)return;
  if(m.t<.39&&m.target&&live(m.target)){m.x=m.target.x;m.y=m.target.y}
  m.t+=dt;
  if(!m.hit&&m.t>=.48){
   m.hit=true;
   clearShots(f=>dist2(m,f)<365**2);
   for(const e of enemies)if(live(e)&&dist2(m,e)<(365+e.w*.3)**2)damage(e,m.power);
   detonate(m.x,m.y,1.35);burst(m.x,m.y,56,4,1.85);
   fx.play('bomb',.88,1.28);shake=10;
  }
  if(m.t>.98)k.strike=null;
 }

 // Cache each bauble at native size, including the foil cap and reflections.
 const ornaments=new Map();
 const lacquer={ruby:'#ff1f5e',gold:'#ffbb20',ice:'#21eaff',comet:'#aa6cff'};
 function bauble(key){
  if(ornaments.has(key))return ornaments.get(key);
  const tile=make(26,26),g=tile.getContext('2d');
  const grad=g.createRadialGradient(10,9,1,13,14,9);
  grad.addColorStop(0,'#fffceb');grad.addColorStop(.32,lacquer[key]);grad.addColorStop(1,'#480a33');
  g.fillStyle='#ffe5a4';g.fillRect(10,2,6,6);
  g.fillStyle=grad;g.strokeStyle='#fff5c6';g.lineWidth=1.4;
  g.beginPath();g.arc(13,14,8.2,0,TAU);g.fill();g.stroke();
  g.fillStyle='#fff';g.fillRect(9,9,3,3);g.fillRect(15,17,2,2);
  ornaments.set(key,tile);return tile;
 }
 const sizes={teacake:39,buck:21,peas:39,greggs:28,pizza:42};
 function drawRound(b){
  const skin=b.skin;
  if(!skin)return false;
  const {x,y,vx,vy,age}=b;
  const size=sizes[skin];
  if(size&&!art[skin]||!size&&!lacquer[skin])return false;
  const hot=skin==='teacake'||skin==='comet',long=hot?52:skin==='greggs'?28:21;
  const scale=long/(Math.hypot(vx,vy)||1);
  const color=lacquer[skin]||(skin==='peas'?'#64f7ff':skin==='buck'?'#c4ff80':'#ffb84d');
  line(x,y,x-vx*scale,y-vy*scale,color+'9e',hot?8:4);
  if(!reduced||hot)light(x,y,hot?34:size?23:17,skin==='peas'?3:hot?4:0);
  c.globalCompositeOperation='source-over';
  if(b.passes)light(x,y,38,0);
  if(size){
   const rot=skin==='greggs'?Math.atan2(vy,vx)+Math.PI/4:age*(skin==='teacake'?5:11);
   sprite(skin,x,y,size,rot);
  }else{
   const s=hot?33:22;
   c.drawImage(bauble(skin),Math.round(x-s/2),Math.round(y-s/2),s,s);
  }
  c.globalCompositeOperation='lighter';
  return true;
 }
 function swing(k){
  // Draw in the pilot's local frame with the nose along positive X.
  const t=1-k.sweep/(k.slipper?.37:.24),dir=k.flip?1:-1;
  c.save();c.translate(p.x,p.y);if(!side)c.rotate(-Math.PI/2);
  c.globalAlpha=clamp(0,1,(1-t)*3);
  if(k.slipper){
   const angle=dir*(-1.34+2.68*(1-(1-t)**2));
   for(const [r,w,col] of [[190,98,'#ffc67539'],[235,5,'#ffefac'],[165,3,'#ffcf60']]){
    c.beginPath();c.arc(10,0,r,-dir*1.34,angle,dir<0);
    c.lineWidth=w;c.strokeStyle=col;c.stroke();
   }
   c.rotate(angle);light(198,0,140,0);sprite('strike',151,0,266,.13*dir);
  }else{
   const x=69+101*sin(t*Math.PI);
   for(const [offset,col] of [[-38,'#5bcaff5a'],[-16,'#d0ffffaa'],[4,'#ecffff']]){
    c.beginPath();c.arc(x+offset,0,75,-1.31,1.31);
    c.lineWidth=5;c.strokeStyle=col;c.stroke();
   }
   light(x,0,122,3);
   c.translate(x,0);c.rotate(.36*sin(t*Math.PI));
   circle(0,0,61,'#003551d9');circle(0,0,61,'#ffe1a7',false,3);
   c.beginPath();c.arc(0,0,59,0,TAU);c.clip();
   c.drawImage(art.side,139,0,111,110,-68,-46,133,132);
  }
  c.restore();
 }
 function spectral(m){
  const elapsed=m.t/.48,fall=Math.min(1,elapsed)**3;
  const decay=Math.max(0,1-elapsed*.65);
  c.save();c.globalAlpha=clamp(0,1,(.98-m.t)*2.8);
  for(const r of [365,341]){
   c.beginPath();c.arc(m.x,m.y,r,0,TAU);c.lineWidth=r===365?4:1;
   c.strokeStyle='#d8a2ff';c.stroke();
  }
  const y=-298+(m.y+298)*fall;
  if(!m.hit){
   line(m.x-55,m.y,m.x+55,m.y,'#ffdcff',3);
   line(m.x,m.y-55,m.x,m.y+55,'#ffdcff',3);
  }else{
   circle(m.x,m.y,(m.t-.48)*775,'#ffdaff',false,13*decay+1);
  }
  c.save();c.globalCompositeOperation='lighter';
  light(m.x,y,363,4,235);
  if(!reduced)for(let i=1;i<=2;i++){
   c.globalAlpha=.15*decay;
   sprite('strike',m.x,y-i*103,516,.42*(1-fall));
  }
  c.restore();c.globalAlpha*=.78;
  sprite('strike',m.x,y,516,.42*(1-fall));c.restore();
 }
 function arsenalDraw(){
  if(!p?.kit)return;
  const k=p.kit;
  c.save();
  if(k.haggis||k.dram){
   const r=p.w*.64,hue=k.haggis?'#95ffcf':'#ffd780';
   circle(p.x,p.y,r,hue+'1e');circle(p.x,p.y,r,hue,false,3);
   if(k.haggis)for(const a of [clock*3,clock*3+Math.PI]){
    sprite('haggis',p.x+r*cos(a),p.y+r*sin(a),43,a);
   }
  }
  if(k.chips){
   c.save();c.globalAlpha=.48;c.setLineDash([5,13]);c.lineDashOffset=clock*70;
   for(const d of drops)if(dist2(p,d)<560**2)line(p.x,p.y,d.x,d.y,'#ffef82',2);
   c.restore();
  }
  for(const e of enemies)if(e.frozen>0&&!e.dead){
   circle(e.x,e.y,e.w*.52,'#73ecff4d');circle(e.x,e.y,e.w*.52,'#c2ffff',false,2);
  }
  if(k.sweep)swing(k);
  if(k.beam){
   const ox=p.x+(side?77:0),oy=p.y-(side?0:59);
   c.save();c.globalAlpha=Math.min(1,k.beam*28);c.globalCompositeOperation='lighter';
   const r=10+2*rank()+sin(clock*66)*2;
   for(const [width,col] of [[r*3.4,'#ff520040'],[r*1.9,'#ff640086'],[r,'#ff9512'],[r*.28,'#fff8c3']])
    line(ox,oy,side?W:ox,side?oy:0,col,width);
   light(ox,oy,98,0);c.restore();
  }
  if(k.strike)spectral(k.strike);
  if(k.taxFx){
   const u=k.taxFx/.93,r=(1-u)*1750;
   c.save();c.globalAlpha=u;
   for(const [w,col] of [[90,'#43ffa428'],[15,'#50ffbc'],[5,'#fffadc']])
    circle(p.x,p.y,r,col,false,w);
   c.restore();
  }
  c.restore();
 }
 return {arsenal,weaponInfo,snacks,snackNames,snackInfo,equip,salvo,arsenalTick,
         arsenalDraw,drawRound,impact,consume,kitStatus};
})();

// The original twin pulse mounts, exact muzzle angles, seeker turn logic
// and plasma tracers. Only the active trigger may enter this path.
const gunRanks=['Twin pulse','Quad fire','Seekers','Barrage','Plasma storm'];
function advanceRank(){
 if(p.level>=5)return;
 p.level++;
 if(p.weapon===10)note(p.x,p.y-82,gunRanks[p.level-1].toUpperCase(),'#7af9ff',true);
}
function classicLaser(r){
 const k=p.kit;
 p.shot=(p.bru?.065:r>=4?.083:.094)*(k.buck?.67:1);
 p.heat=.052;fx.play('gun',.77,rand(.94,1.08));
 for(const d of [-1,1]){
  const x=p.x+(side?66:d*55),y=p.y+(side?d*13:-14);
  const fireGun=(spread,speed,kind,power)=>{
   const damage=power*(k.bru1901?1.4:1);
   if(side)gun(x,y,speed,d*spread,kind,damage);
   else gun(x,y,d*spread,-speed,kind,damage);
  };
  fireGun(-41,1420,0,1.22);
  if(r>=2)fireGun(141,1250,1,.97);
  if(r>=4)fireGun(289,1185,1,.84);
  if(p.missile<=0&&r>=3)fireGun(187,555,2,6.6);
 }
 if(p.missile<=0&&r>=3){
  p.missile=r>=5?.57:.88;fx.play('rocket',.69,1.19);
 }
 if(r===5&&p.glint<=0){
  gun(p.x+(side?84:0),p.y-(side?0:49),side?1650:0,side?0:-1650,3,k.bru1901?5.88:4.2);p.glint=.193;
 }
}

// radio.js
// North Pole dispatch. Retain the last 50 lines even when action interrupts.
const brief=[
 'Someone’s nicked the presents. Five drops, then sort out the Duke.',
 'Jetpack Neds on the roofs. Skim low to pick up our stranded elves.',
 'They’ve taken the Kelvin route. Follow the scorch marks and the smell of Lynx.',
 'Hostage in the West End. Sorry, tenant. Same ransom, monthly.',
 'They’re flogging your sack at the Barras. Try to get a receipt this time.',
 'The Big Bam’s in that chopper. Get the presents out and bring him down.'
];
const scenes=[
 [['BIG BAM','I’ve got your list, fat man. Half the city’s on it twice.'],
  ['SANTA','That’s the naughty list, prick. The other one’s my bar tab.'],
  ['NED','He sees you when you’re sleeping? That’s a bit fucking creepy.'],
  ['SANTA','I’ve seen your search history, son. Let’s call it a draw.']],
 [['NED','Yer sleigh’s no LEZ compliant, big man.'],
  ['SANTA','It runs on magic and spite. What bit of that’s diesel?'],
  ['CONTROL','Two men were seen trying to make off with your sack.'],
  ['SANTA','Finally. Somebody’s read my Christmas letter.']],
 [['CONTROL','You’ve passed the Torrance roundabout three times.'],
  ['SANTA','The satnav says “take the next exit”. It’s fucking fenced off.'],
  ['CONTROL','Calypso’s down. Want me to raise a ticket?'],
  ['SANTA','It’s Christmas Eve. Restart the bastard and deny everything.']],
 [['BIG BAM','I’ve got a sniper on Byres Road.'],
  ['SANTA','Tell him his oat latte’s ready. That’ll buy us ten minutes.'],
  ['CONTROL','Rudolph’s away home. Says this is outside IR35.'],
  ['SANTA','He’s got a company harness and I tell him when to piss. Good luck.']],
 [['NED','Want to buy a PlayStation? Fifty quid. Sealed.'],
  ['SANTA','That’s a paving slab in a box, ya wee dick. I wrapped it.'],
  ['CONTROL','The gang’s using your tracking app to follow the sleigh.'],
  ['SANTA','Switch it to Evri. Even I’ll have no idea where I am.']],
 [['BIG BAM','I own Glasgow. I own the skies. I own Christmas.'],
  ['SANTA','Aye? Go on then. Get a taxi on Sauchiehall Street.'],
  ['CONTROL','What do I put down as the cause of the explosion?'],
  ['SANTA','A disagreement over whether it’s a roll ON sausage.']]
];
const wisecracks={
 hit:['That was my good bollock.','Mind the sack! I’ve got two fragile items in there.','That’s coming straight out your fucking stocking.','I’ve had worse off a self-checkout in Asda.','Ho, ho, holy shite!','My insurance says “social, domestic and light bombing”.'],
 hammer:['Right. Who ordered a fucking demolition?','Mind yer heid. I’m assembling a flat-pack.','That’s the close buzzer fixed.','Merry Christmas to everybody except that particular bastard.','Some assembly required. Aye, good luck with that.'],
 bru:['That’s the original recipe. I can see through time.','The label says two servings. Who’s the other prick?','Who needs cocaine when you’ve got girders?','Get that sugar-free pish out my cockpit.'],
 roll:['Brown sauce on a square sausage. Look at that. I’m getting emotional.','You can stick yer continental breakfast up yer arse.','That’s the first square meal I’ve had since Easter.','Aye, half a roll for the dog. She’s my designated driver.'],
 chain:['That’s more deliveries than the Royal Mail managed all week.','Somebody get me a union rep and a fresh pair of pants.','See that? Zero downtime. Stick it on my CV.','I could do this in my sleep. In fact I did. Just there.']
};
const firstLines=[
 'The Duke’s new hat. You try gift-wrapping a traffic cone.',
 'A new bell for the Finnieston lift. It only goes up when you swear.',
 'Wee Pepsi got her bone. My glove’s still attached.',
 'A sourdough starter for a wean called Struan. No judgement. Well, some.',
 'He’s just sold me my own parcel and charged for the bag.',
 'An electric blanket. I’m keeping that. Tell them it went missing.'
];
let voiceCool=0,radioPriority=0,radioSpeaker='',lineOffset=0,sceneAt=0,sceneIndex=0;
// Leave a clear lead-in for a boss's first line. Short optional reactions
// should not get interrupted halfway through a syllable.
const banterDue=seconds=>boss&&!boss.dead&&game.dialogue&&game.dialogue.line<game.dialogue.lines.length||
 bossIndex()>=0&&!boss&&elapsed<bossAt&&bossAt-elapsed<seconds;
function voice(key,priority=false){
 if(!priority&&banterDue(4.1))return false;
 if(!audioPack[key]||!prefs.voice||!prefs.sound||!priority&&clock<voiceCool)return false;
 if(!priority&&(radioPriority>=2&&radioLeft>.5||sceneIndex<4&&sceneAt-elapsed<(sceneIndex%2?4.4:.75)))return false;
 voiceCool=clock+(priority?4.6:3.7);
 fx.speech(key);
 const captions={hit:'Ho, ho, holy shite!',tail:'Get that bastard off my tail!',bruvoice:'Now we’re cooking with girders!',sausage:'You can stick yer continental breakfast up yer arse.',hammer:'Time for the Sledgehammer.',cone:'You try gift-wrapping a traffic cone.'};
 if(captions[key])say('SANTA',captions[key],3.4,'',2);
 return true;
}
function quip(type){
 const lines=wisecracks[type];
 let k=game[type+'Line']??(lineOffset+stage);
 game[type+'Line']=k+1;
 say('SANTA',lines[k%lines.length],3.1,'',type==='hammer'?1:0);
}
function chatter(){
 if(game.dialogue&&game.dialogue.line<game.dialogue.lines.length&&!boss.dead)return;
 if(radioLeft<=0&&game.pendingCall&&((sceneAt-elapsed)>3||sceneIndex>=4)){
  const {who,text,ttl,icon}=game.pendingCall;
  game.pendingCall=null;radioSpeaker=who;dispatch=text;radioLeft=ttl;radioIcon=icon;radioPriority=1.5;
 }
 if(elapsed<sceneAt||sceneIndex>=4||radioLeft>.45&&radioPriority>=2)return;
 const [speaker,line]=scenes[introKey()][sceneIndex++];
 const key=sceneIndex%2?null:linesVoice[introKey()][sceneIndex/2-1];
 if(key)voice(key,true);
 say(speaker,line,key?4.43:3.55,'',2);
 sceneAt=elapsed+(sceneIndex%2?3.7:10.4);
}
const endLines=[
 '“I’ve saved George Square. The cone can look after itself.”',
 '“The bridge was like that when I got here.”',
 '“Roads are clear. Somebody inform the one bus an hour.”',
 '“We’ve liberated Byres Road. A flat’s still four hundred grand.”',
 '“That was my own bloody sleigh. He offered me a warranty.”'
];
const linesVoice=[['duke',null],['lez',null],['reroute','tech'],['coffee',null],['slab','tracker'],['taxi','rollon']];

const voiceLines=[
 "HO HO HOLY FUCK!",
 "Away tae fuck, ya flying sausage!",
 "GET TAE!",
 "That's another bastard aff the Christmas list.",
 "Who put a fucking pothole up here?",
 "Rudolph, hawd ma beer!",
 "It's Christmas Eve and I'm getting attacked by a fucking trolley.",
 "Right, which one of you wee shites stole ma presents?",
 "I preferred working in Lapland.",
 "That's it. Edinburgh's getting fuck all.",
 "Even the fucking midges are still out in December!",
 "I'm no delivering up that close. The lift's broken.",
 "Somebody's getting a square go for Christmas.",
 "BELTER!","YA BEAUTY!","GET INTAE THEM!","ABSOLUTE SCUD!","PURE MURDER!",
 "Good guy, good guy, wank… wank… WANK!",
 "Sports socks, sports socks, three fur a pound!"
];
const clipName=k=>'v'+String(k).padStart(2,'0');
function bark(k,force=false){
 if(!force&&(clock<voiceCool||radioLeft>.25&&radioPriority>=2||sceneIndex<4&&sceneAt-elapsed<3.1))return false;
 const length=[2.51,2.71,1.12,2.81,2.52,2.25,3.91,3.32,2.15,2.78,3.43,3.46,3.04,1.31,1.55,1.55,1.87,1.63,4.29,3.8][k-1];
 if(!force&&banterDue(length+.15))return false;
 fx.speech(clipName(k));voiceCool=clock+length+1;
 say(k===20?'BARRAS TRADER':'SANTA',voiceLines[k-1],Math.max(1.92,length+.26),'',3);return true;
}
function bodily(name){
 if(mode!=='play'||transition||down||clock<(game[name]||0))return;
 const burp=name==='belch';game[name]=clock+(burp?1.48:2.43);
 fx.play(name,1.1,rand(.94,1.08));
 const d=burp?1:-1;
 const x=p.x+(side?d*74:0),y=p.y-(side?0:d*64);
 burst(x,y,28,burp?0:6,.71);cloud(x,y,44,1);
 note(x,y-48,burp?'BRUUUURP!':'PFFFFFRRRT!',burp?amber:mint,true);
 if(!burp)say('CONTROL',stage===lastStage?'That was you, wasn’t it? The Met Office just rang.':'Rudolph’s opened a window. There isn’t a window.',2.7);
}
brief.splice(4,0,'Shoot the footballs back into the net. Every hat-trick earns a bonus.','Follow the bridges. If one of them moves, duck.');
brief.splice(7,0,'We’re at the Forth. Somebody’s taken the safety catches off the bridge.','Edinburgh’s asked for the trams. We’ve got one coming the other way.');
brief[9]='Final run. Glasgow’s getting four seasons in the next forty seconds.';
scenes.splice(4,0,
 [['CONTROL','Read out the nice list. Just the first five.'],['SANTA',voiceLines[18]],['CONTROL','You’re live on the tannoy at Hampden.'],['SANTA','Tell them I’m doing the team sheet.']],
 [['CONTROL','There’s a delivery driver trying to rate you.'],['SANTA',voiceLines[3]],['NED','My pal’s got a black belt.'],['SANTA','Aye, and his arse is still hanging out his trackies.']]);
scenes.splice(7,0,
 [['CONTROL','How much for express delivery to Fife?'],['SANTA','It’s free. Getting back’s where they get you.'],['NED','How come your beard’s so white?'],['SANTA','I’ve just seen the fucking scaffolding quote.']],
 [['CONTROL','The tram is arriving in four minutes.'],['SANTA','Which year?'],['NED','Can I get the Castle for Christmas?'],['SANTA','Aye. Mind you’re out by eleven. It’s a short-term let.']]);
scenes[4][0]=['SUPERSCOREBOARD','Clyde 1, you’re on the air. Read out the nice list. First five.'];
linesVoice.splice(4,0,['v19',null],['v04',null]);linesVoice.splice(7,0,[null,null],[null,null]);
firstLines.splice(4,0,'Three strips. Same size. I’m no getting involved.','A spirit level. I know a bridge that could use it.');
firstLines.splice(7,0,'Red paint. Just the half million tins, then.','Somebody wants a tram set. I’ve got the real thing chasing me.');
endLines.splice(4,0,'“Full time. One nil to the fat man.”','“I’ve straightened the bridge. It looks fucking weird.”');
endLines.push('“Eight legs and the bastard still needed a lift.”','“Cheapest bit of tram work they’ve had in years.”');

// tuner.js
// Radio Glasgow. Only user-selected audio files enter this deck. The numbers
// on the dial are game presets. No streams, network lookups or broadcasts.
const fm=(()=>{
 const stations=[
  ['All tracks','Mix the whole collection','Add files here to sort them into stations, or choose a station first.',''],
  ['GBX Christmas','Artemesia  /  QFX  /  The Time Frequency','Bits N Pieces   •   Freedom   •   New Emotion',
   'gbx|artemesia|artemisia|bits n pieces|bits and pieces|bits pieces|qfx|public domain|operation blade|the time frequency|ttf|ultrasonic|dj jean|zombie nation|alice deejay|lasgo|ian van dahl|fragma|darude|sash|gala|dario g|dj quicksilver|b b e|energy 52|system f|atb|lmc|george bowie|dance'],
  ['Glasgow Indie','Kyle Falconer  /  The View  /  Gerry Cinnamon','Same Jeans   •   Belter   •   Jenna',
   'indie|kyle falconer|the view|same jeans|gerry cinnamon|dylan john thomas|travis|fran healy|joesef|texas|sharleen spiteri|franz ferdinand|paolo nutini|biffy clyro|glasvegas|belle and sebastian|deacon blue'],
  ['Highland FM','Beluga Lagoon  /  Scottish folk','The Glen   •   The Lighthouse   •   The Harbour',
   'highland|beluga lagoon|runrig|tide lines|skerryvore|loch lomond|the proclaimers|capercaillie|folk'],
  ['Electric Ceilidh','Talisk  /  electric folk','Echo   •   Abyss   •   Dystopia   •   Storm   •   Beast',
   'talisk|electric ceilidh|ceilidh|nitelworks|niteworks|peatbog faeries|elephant sessions|trails west'],
  ['Pure Dead Festive','Christmas tunes','Something to drown out your uncle’s karaoke.',
   'festive|christmas|santa|xmas|noel|jingle|snowman|fairytale of new york|hogmanay'],
  ['Retro 1995','N-Trance  /  Robert Miles  /  Faithless','Set You Free   •   Children   •   Insomnia',
   'retro|1995|happy hardcore|n trance|set you free|robert miles|faithless|underworld|born slippy|insomnia|rave|scooter|prodigy'],
  ['Heavy Glasgow','Heavy rock  /  metal','The Cathouse. Mind your boots on the stairs.',
   'heavy|metal|rock|ac dc|motorhead|metallica|iron maiden|ozzy osbourne|black sabbath|slayer|rammstein'],
  ['Custom Radio','Your own playlist','Any tracks you like. No requests from the back seat.',
   'custom radio']
 ];
 const normal=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
 const includes=(s,word)=>(' '+s+' ').includes(' '+word+' ');
 // Title-only files are common in older music folders. Give an explicit
 // station folder or a recognised artist precedence over a short title.
 const titles=[
  '',
  'every time you touch me|freedom|new emotion|real love|the ultimate high|obsession|annihilating rhythm|the launch|kernkraft 400|better off alone|something|castles in the sky|toca s miracle|sandstorm|ecuador|freed from desire|sunchyme|bellissima|seven days and one week|cafe del mar|out of the blue|9 pm till i come|take me to the clouds above',
  'belter|jenna|inner smile|sing|comedown',
  'the glen|the den|the lighthouse|the harbour',
  'echo|abyss|dystopia|the light of day|farewell|storm|the millhouse|aura|beast|catalyst',
  '',
  'children|set you free|insomnia'
 ];
 const exactTitles=new Map();
 titles.forEach((row,i)=>{if(row)for(const name of row.split('|'))exactTitles.set(name,i)});
 const tags=stations.map(s=>s[3].split('|'));
 function classify(name){
  const s=normal(name);
  for(let i=1;i<stations.length;i++)if(includes(s,normal(stations[i][0])))return i;
  for(let i=1;i<stations.length;i++)if(tags[i].some(w=>includes(s,w)))return i;
  const title=normal(name.split('/').pop().replace(/\.[a-z0-9]{2,5}$/i,'')).replace(/^\d{1,3} /,'');
  return exactTitles.get(title)||8;
 }
 // Read bounded ID3v2.3 / v2.4 text fields. Artwork stays in the file.
 async function describe(file){
  const fallback=file.name.replace(/\.[^.]+$/,'').replace(/_/g,' ').trim()||file.name;
  if(!/\.mp3$/i.test(file.name))return fallback;
  try{
   const d=new Uint8Array(await file.slice(0,65536).arrayBuffer());
   const ascii=(i,n)=>String.fromCharCode(...d.subarray(i,i+n));
   const num=(i,base)=>((d[i]*base+d[i+1])*base+d[i+2])*base+d[i+3];
   if(ascii(0,3)!=='ID3'||![3,4].includes(d[3])||(d[5]&192))return fallback;
   const end=Math.min(10+num(6,128),d.length),tags={};
   for(let p=10;p+10<end;){
    const id=ascii(p,4),len=num(p+4,d[3]===4?128:256);p+=10;
    if(!len||p+len>end)break;
    if((id==='TIT2'||id==='TPE1')&&len<1024){
     const enc=['windows-1252',d[p+1]===254?'utf-16be':'utf-16le','utf-16be','utf-8'][d[p]];
     tags[id]=new TextDecoder(enc).decode(d.subarray(p+1,p+len)).split('\0')[0].trim();
    }
    p+=len;
   }
   return tags.TIT2?[tags.TPE1,tags.TIT2].filter(Boolean).join('  –  '):fallback;
  }catch{return fallback}
 }
 let library=[],dial=0,page=0,backTo='home',active=null,paused=false,channel=0,token=0;
 let element,objectURL,node,analyser,bins,gain,blurred=false,msg='',until=0,confirmUntil=0,reading=false;
 let remembered=false,writing=false,snapshot=0;
 let groups=[];
 function regroup(){
  groups=stations.map(()=>[]);groups[0]=library;
  for(const file of library)groups[file.station].push(file);
 }
 regroup();
 const tracks=(station=dial)=>groups[station];
 const notice=s=>{msg=s;until=performance.now()+4500;menuAt=-1};
 const on=()=>!!active&&!paused;
 const playTime=()=>element?.currentTime||0;
 const volume=()=>clamp(0,100,prefs.radioVolume??65);
 const time=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
 function attach(ac,mixer){
  if(element)return;
  const a=new Audio();a.preload='auto';
  node=ac.createMediaElementSource(a);
  analyser=ac.createAnalyser();analyser.fftSize=256;analyser.smoothingTimeConstant=.7;
  bins=new Uint8Array(analyser.frequencyBinCount);
  gain=ac.createGain();gain.gain.value=0;
  node.connect(analyser);analyser.connect(gain);gain.connect(mixer);
  element=a;
 }
 function mix(set,duck){
  if(gain)set(gain,on()?duck*volume()/100:0);
 }
 function suspend(){
  if(on()){blurred=true;element.pause()}
 }
 function wake(){
  if(blurred&&on()&&!document.hidden){blurred=false;startMusic(token)}
 }
 function release(){
  ++token;blurred=false;
  if(!element)return;
  element.onended=element.onerror=null;element.pause();
  element.removeAttribute('src');element.load();
  if(objectURL)URL.revokeObjectURL(objectURL);
  objectURL=null;
 }
 function off(){
  release();active=null;paused=false;fx.update();
 }
 function bad(id){
  if(id!==token||!active)return;
  active.failed=true;
  const list=tracks(channel),pos=list.indexOf(active);
  const next=list.slice(pos+1).concat(list.slice(0,pos)).find(f=>!f.failed);
  if(next){play(next,channel);notice('Skipped an unreadable track.')}
  else{off();notice('No playable tracks here. Try an MP3, WAV or Ogg file.')}
 }
 function startMusic(id){
  element.play().catch(err=>{
   if(id!==token||paused||blurred||err.name==='AbortError')return;
   if(err.name==='NotAllowedError'){paused=true;fx.update();notice('Select Play to start the radio.')}
   else bad(id);
  });
 }
 function announce(i){
  if(!prefs.voice||!prefs.sound)return notice('Switch on voice and sound in Options to hear Santa.');
  if(mode==='play'&&(clock<voiceCool||radioPriority>=2&&radioLeft>0||boss))return;
  const clip=cast.idents[i];
  if(mode==='play'){scriptedLine(clip,'RADIO GLASGOW');return}
  fx.speech(clip.stem);
  notice(clip.line);
 }
 function play(file,station=dial){
  if(!file)return select();
  fx.setup();
  if(!element)return notice('Audio playback is unavailable in this browser.');
  const tuning=!active||station!==channel;
  release();active=file;channel=station;paused=false;file.failed=false;
  const id=token;
  objectURL=URL.createObjectURL(file.blob);
  element.onended=()=>{if(id===token)skip(1,channel)};
  element.onerror=()=>bad(id);element.src=objectURL;
  startMusic(id);fx.update();if(tuning&&prefs.voice&&prefs.sound)announce(station);
  if(mode==='play')nowUntil=clock+3.8;
 }
 function skip(dir,station=mode==='tuner'?dial:active?channel:dial){
  const list=tracks(station).filter(f=>!f.failed);
  if(!list.length)return notice('Add a playable file first.');
  const i=list.indexOf(active);
  const next=list[i<0?0:(i+dir+list.length)%list.length];
  if(mode==='tuner'&&dial===station)page=Math.floor(tracks().indexOf(next)/4);
  play(next,station);
 }
 function toggle(){
  if(!active||channel!==dial){
   const list=tracks();return play(list[page*4]||list[0]);
  }
  if(paused){paused=false;blurred=false;startMusic(token)}
  else{paused=true;element.pause()}
  fx.update();
 }
 function choose(n){
  dial=n;page=0;confirmUntil=0;
  if(active&&channel===dial)page=Math.floor(tracks().indexOf(active)/4);
 }
 let nowUntil=0;
 function tune(){
  for(let k=1;k<stations.length;k++){
   const n=((active?channel:dial)+k)%stations.length;
   const file=tracks(n).find(f=>!f.failed);
   if(n&&file){choose(n);play(file,n);return}
  }
  if(!active)open();
 }
 function open(){
  if(mode==='tuner')return close();
  if(mode==='play'&&(down||transition))return;
  backTo=mode;
  if(active)choose(channel);
  change('tuner');
 }
 function close(){
  if(backTo==='play'&&on())nowUntil=clock+3.5;
  change(backTo);
 }
 // Optional local persistence. A single transaction saves the entire crate
 // or rolls back. Session playback works without permission to store files.
 let db;
 function storage(action){
  return new Promise((resolve,reject)=>{
   if(!window.indexedDB)return reject();
   const run=()=>{
    const tx=db.transaction('collection',action==='read'?'readonly':'readwrite');
    const store=tx.objectStore('collection');
    const req=action==='read'?store.get('tracks'):action==='erase'?store.delete('tracks'):store.put(library,'tracks');
    tx.oncomplete=()=>resolve(req.result);
    tx.onabort=tx.onerror=()=>reject();
   };
   if(db)return run();
   const req=window.indexedDB.open('skyfire.glasgow.radio',1);
   req.onupgradeneeded=()=>req.result.createObjectStore('collection');
   req.onerror=req.onblocked=()=>reject();
   req.onsuccess=()=>{db=req.result;try{run()}catch{reject()}};
  });
 }
 async function restore(){
  const id=snapshot;
  try{
   const saved=await storage('read');
   if(id!==snapshot||!Array.isArray(saved)||!saved.length)return;
   library=saved;regroup();remembered=true;menuAt=-1;
  }catch{} // Private browsing can disable local persistence.
 }
 async function retain(enable){
  if(writing||reading||!library.length)return;
  ++snapshot;writing=true;
  try{
   await storage(enable?'write':'erase');remembered=enable;
   notice(enable?'Saved on this device.':'Saved copy removed. Listening for this session only.');
  }catch{notice('Storage unavailable or full. Your previous save is unchanged.')}
  finally{writing=false}
 }
 async function clear(){
  if(writing||reading||!library.length)return;
  if(confirmUntil<performance.now()){
   confirmUntil=performance.now()+5500;
   return notice('Press Clear again to remove the playlist and any saved copies.');
  }
  ++snapshot;writing=true;
  try{
   if(remembered)await storage('erase');
   off();library=[];regroup();remembered=false;confirmUntil=0;choose(0);notice('Playlist cleared. Original files left in place.');
  }catch{notice('The saved copy could not be removed.')}
  finally{writing=false}
 }
 async function add(files,target){
  if(reading||writing||!files.length)return;
  reading=true;++snapshot;confirmUntil=0;
  const seen=new Set(library.map(f=>f.id)),added=[];
  try{
   for(const file of files){
    if(!file.size||!(/\.(mp3|wav|m4a|flac|ogg|aac|opus|weba|oga)$/i.test(file.name)||file.type.startsWith('audio/')))continue;
    const id=[file.name,file.size,file.lastModified].join('/');
    if(seen.has(id)){const prior=library.find(f=>f.id===id);if(prior&&target&&prior.station!==target){
     prior.station=target;added.push(prior);
    }continue}
    seen.add(id);
    const title=await describe(file);
    const station=target||classify((file.webkitRelativePath||file.name)+'/'+title);
    const f={blob:file,id,title,station};library.push(f);added.push(f);
   }
   if(!added.length)return notice('No new audio files selected.');
   regroup();choose(target);page=Math.floor(tracks().indexOf(added[0])/4);
   if(!active||channel&&active.station!==channel)play(added[0],target);
   if(active!==added[0])notice(added.length+' track'+(added.length===1?'':'s')+' added. Select a song to tune in.');
  }catch{regroup();notice('Some files were unavailable. Please reselect them.')}
  finally{reading=false;if(remembered&&added.length)await retain(true)}
 }
 function select(folder=false){
  if(writing||reading)return;
  const input=document.getElementById(folder?'folder':'files');
  const target=dial;
  input.value='';
  input.onchange=()=>add([...input.files],target);
  input.click();
 }
 function fromDesktop(e){
  if(!['home','pause','tuner'].includes(mode))return;
  e.preventDefault();
  if(e.type==='drop'&&e.dataTransfer?.files?.length){
   fx.setup();if(mode!=='tuner')open();add([...e.dataTransfer.files],dial);
  }
 }
 window.addEventListener('dragover',fromDesktop);window.addEventListener('drop',fromDesktop);
 function equalizer(x,y,w,h,n){
  if(on())analyser.getByteFrequencyData(bins);
  for(let i=0;i<n;i++){
   const f=on()?bins[Math.floor((i/n)**1.6*89)]/255:0;
   const steps=1+Math.round(f*(h/5-1));
   for(let j=0;j<steps;j++)rect(x+i*w/n,y-5*j,w/n-2,3,j*5>.75*h?amber:j?mint:'#236355');
  }
 }
 function ticker(){
  if(!on()||clock>nowUntil||radioLeft>0||transition||down)return;
  const x=touch?230:20;
  panel(x,724,604,59,'#041623ee');equalizer(x+13,768,58,34,10);
  textAt(stations[channel][0].toUpperCase(),x+84,742,15,mint,'left',485,true);
  textAt(active.title,x+84,765,22,white,'left',485);
 }
 function display(){
  cover();rect(0,0,W,H,'#020a15b8');
  panel(80,43,1280,727,'#040e1af8',27);rect(80,43,1280,4,amber);
  textAt('RADIO GLASGOW',125,97,48,white);
  textAt('SLEIGH  FM    /    LOCAL MUSIC',493,99,18,amber,'left',463,true);
  button('HEAR SANTA',908,68,202,54,()=>announce(dial));
  button(backTo==='play'?'RESUME':'BACK',1130,68,183,54,close);
  const list=tracks(),offset=page*4,count=list.length;
  stations.forEach(([name],i)=>{
   const y=153+i*58,hover=region(124,y,345,51,()=>choose(i));
   const selected=dial===i,live=on()&&channel===i;
   panel(124,y,345,51,hover?'#29516a':selected?'#194154':'#102232',8);
   if(selected)rect(124,y,4,51,amber);
   textAt(String(i).padStart(2,'0'),143,y+25,17,selected?amber:ice,'left',36,true);
   textAt(name,188,y+24,24,live?mint:white,'left',213);
   if(live)equalizer(409,y+36,40,25,7);
   else textAt(String(tracks(i).length),447,y+25,17,ice,'right',51,true);
  });
  panel(492,153,822,145,'#102c36',12);panel(495,156,816,139,'#071d23',12);
  const label=active?stations[channel][0].toUpperCase():'ORIGINAL SOUNDTRACK';
  textAt((!prefs.sound?'MUTED':paused?'PAUSED':on()?'ON AIR':'RADIO OFF')+'   /   '+label,519,184,18,on()?mint:amber,'left',552,true);
  textAt(active?.title||'Skyfire  •  Glasgow Overdrive',518,228,32,white,'left',603);
  equalizer(1146,243,143,70,23);
  const length=element?.duration||0,t=playTime();
  meter(520,270,587,5,length?t/length:0,mint);
  if(active&&Number.isFinite(length)&&length>0)region(518,255,592,33,point=>{
   if(point)element.currentTime=clamp(0,length,(point.x-520)/587*length);
  });
  textAt(time(t)+' / '+time(Number.isFinite(length)?length:0),1286,273,16,ice,'right',159,true);
  button('PREV',493,312,102,51,()=>skip(-1));
  button(!count?'ADD':on()&&channel===dial?'PAUSE':on()?'TUNE IN':'PLAY',604,312,128,51,toggle);
  button('NEXT',741,312,102,51,()=>skip(1));
  button('RADIO OFF',852,312,155,51,off);
  const adjust=d=>{prefs.radioVolume=clamp(0,100,volume()+d);save();fx.update()};
  button('−',1040,312,60,51,()=>adjust(-5));
  textAt('VOL '+volume(),1177,338,18,white,'center',131,true);
  button('+',1254,312,60,51,()=>adjust(5));
  textAt(stations[dial][0].toUpperCase()+'   /   '+count+' TRACK'+(count===1?'':'S'),495,399,18,amber,'left',490,true);
  if(count>4){
   textAt((page+1)+' / '+Math.ceil(count/4),1105,399,16,ice,'right',105,true);
   button('UP',1126,378,86,40,()=>page=(page+Math.ceil(count/4)-1)%Math.ceil(count/4));
   button('DOWN',1220,378,94,40,()=>page=(page+1)%Math.ceil(count/4));
  }
  for(let i=0;i<4;i++){
   const f=list[offset+i];if(!f)break;
   const y=428+i*44,hover=region(493,y,821,40,()=>play(f));
   panel(493,y,821,40,hover?'#234b60':f===active?'#153d3c':'#112436',7);
   textAt(String(offset+i+1).padStart(2,'0'),510,y+20,16,ice,'left',43,true);
   textAt(f.title,561,y+19,21,f===active?mint:white,'left',530);
   textAt(f.failed?'UNREADABLE':stations[f.station][0].toUpperCase(),1292,y+20,15,f.failed?red:ice,'right',180,true);
  }
  if(!count){
   panel(493,428,821,171,'#0d1f30',11);
   textAt(stations[dial][1],519,470,30,white,'left',753);
   textAt(stations[dial][2],520,512,23,ice,'left',758);
   textAt(dial?'ADD FILES HERE TO LOAD THIS PRESET':'DROP YOUR MUSIC HERE OR CHOOSE FILES BELOW',520,563,17,mint,'left',754,true);
  }
  button('ADD FILES',493,618,208,53,()=>select(),true);
  button('FOLDER',712,618,156,53,()=>select(true));
  button(remembered?'SAVED HERE  ✓':'REMEMBER',880,618,237,53,()=>library.length?retain(!remembered):notice('Add a track first to save a local copy.'));
  button(performance.now()<confirmUntil?'CLEAR?':'CLEAR',1129,618,185,53,clear);
  rect(124,691,1190,1,'#264451');
  const feedback=writing?'Updating your saved playlist…':reading?'Reading audio files…':performance.now()<until?msg:'Music stays on this device. Remember saves a copy in this browser.';
  textAt(feedback,125,726,21,ice,'left',745);
  textAt('R  RADIO    N  NEXT    V  PRESET',1311,726,16,amber,'right',431,true);
 }
 return {selected:()=>!!active,open,close,display,attach,wake,suspend,on,mix,ticker,tune,skip,restore,classify};
})();

// delivery.js
// Couriers never need to stop. A manual launch has greater reach than a fly-by.
// If a beacon slips away, a replacement appears on the same route.
let stops=[],packages=[],nextStop=0,stopNumber=0,dispatch='',radioLeft=0,radioIcon='',historyLog=[];
const targetCount=5;
const reach=()=>prefs.level===0?468:side?204:290;
const patter=[
 ['A traffic cone for the Duke. He’s worn the arse out the old one.','City Chambers signed for it. Allow 28 working days.','A tenner for the Christmas market. That’ll buy the stick.','A parking space. Christ, Santa, you really ARE magic.','Bagpipes for the upstairs flat. Silent Night’s fucked.'],
 ['A wee carry-out for Finnieston. Cost more than the sleigh.','Govan wants a ferry. We’ve sent a bath toy.','The Hydro’s getting a new roof. Somebody’s flung a shoe through it.','Partick, ya rocket. Stop putting Patrick in the satnav.','New straight edge for the Squinty Bridge.'],
 ['That’s a Highland coo, Rudolph. Stop flirting.','Slippers for a man who still puts the bins out barefoot.','A grit lorry. It’s only three winters late.','Pepsi’s signed for it. Tiny paw print. Big muddy arse.','A full tank of fuel. Santa, are ye made of money?'],
 ['West End wean asked for a pony. Sent a sourdough starter.','Byres Road ordered a bollard. They’ve lost the other 900.','A fiddle for the flat downstairs. Battle of the bands starts at six.','Two pints on Ashton Lane. There goes the mortgage.','“Is that artisan?” Mate, it came out my sack.'],
 ['Goal-line technology. Uses a man in a coat shouting “Naw”.','A VAR monitor. Batteries sold separately.','A scarf in neutral colours. Good luck finding one.','A whistle for the ref. Apparently he’s swallowed his.','A home win. I said I’d see what I could do.'],
 ['New hinges for the Squinty Bridge. Keep the receipt.','The O2 wants a pint glass. Twelve quid deposit.','That’s the Laurieston sorted for another sixty years.','An umbrella for the smoking bit. It’s in Renfrew now.','A taxi home? I only do miracles.'],
 ['A genuine designer bag. Says Glesga Vuitton.','“Still in the box!” Aye, it’s still in the bloody van.','A drum kit for the Barrowland. Mind the spring floor.','We’ve just bought our own sleigh back. Again.','A receipt from the Barras. Rarest thing in the sack.'],
 ['More red paint. See ye again on Tuesday.','A spider catcher. You’re going to need a bigger glass.','A wee bolt. Christ. Where did that come out of?','A ferry for the Forth. Put it in the bath first.','A second coat? He’s still on the first one.'],
 ['A tram timetable. Filed under fiction.','A one-way ticket to Glasgow. Sensible.','The Castle ordered a new gun. Delivery at one.','An invoice for the trams. Needed a second sleigh.','A bag of salt and sauce. No comment.'],
 ['Last train’s cancelled. Every bugger wants a lift.','A karaoke mic for the Horseshoe. We’re all doomed.','New batteries for the clock at Central. Still late.','A kebab with everything. Even the bloody tinsel.','That’s the last one. Somebody put the tatties on!']
];
const community={
 pal:['Wullie and his dug • “Two hot dinners! He’ll still want mine.”','Big Jim • “A warm room for the night. The dug gets the big pillow.”','Rab • “Dry boots! Take the shortcut by the cone, pal.”'],
 witness:['Jehovah’s Witnesses • “You do every door in ONE NIGHT?”','Jehovah’s Witnesses • “We chapped yours. Mrs Claus hid.”','Jehovah’s Witnesses • “We’ve left a leaflet in your other trousers.”']
};
function say(who,text,ttl=3,icon='',priority=1){
 historyLog.unshift(who+'   /   '+text);if(historyLog.length>50)historyLog.pop();
 if(radioLeft>.36&&priority<radioPriority){
  if(icon)game.pendingCall={who,text,ttl,icon};
  return;
 }
 radioSpeaker=who;dispatch=text;radioLeft=ttl;radioIcon=icon;radioPriority=priority;
}
function spawnStop(){
 const n=stopNumber,limit=routes[stage].duration;
 const kind=n===1?'pal':n===5?'witness':side&&(n===3||n===8)?'elf':'gift';
 const i=routes[stage].chapter===1?clydeZone(elapsed+2.1):castleRun()?castleIndex():muralRun()?muralIndex(elapsed+2.1):
  [9,11,16,17].includes(routes[stage].chapter)?villageBlock(elapsed+2.1,routes[stage].chapter):n%routes[stage].locations.length;
 if(castleRun()&&((game.crowns||0)&(1<<i))){nextStop=elapsed+.4;return}
 stopNumber++;
 const a={location:routes[stage].locations[i],icon:routes[stage].icons[i],kind,age:0,done:false,pending:false};
 if(side){a.x=W+80;a.y=kind==='gift'?612:589}
 else{a.x=170+((n*419+stage*223+387)%1090);a.y=-64}
 stops.push(a);game.stop=a;
 nextStop=elapsed+(elapsed<limit?3.16:2.08);
}
function rangeTo(a){
 if(a.dead||a.done||a.pending||a.x<35||a.x>W-35||a.y<100||a.y>H-42)return Infinity;
 return side?Math.hypot((a.x-p.x)*.92,(a.y-p.y)*.96):Math.sqrt(dist2(a,p));
}
function launch(a){
 if(a.pending||a.done||p.parcel>0)return;
 a.pending=true;p.parcel=.24;
 packages.push({x:p.x,y:p.y,ox:p.x,oy:p.y,a,t:0});
 fx.play('rocket',.49,1.56);
}
function deliver(){
 if(mode!=='play'||down||transition||p.parcel>0)return;
 let best=reach(),target=null;
 for(const a of stops){const d=rangeTo(a);if(d<best){best=d;target=a}}
 if(target)launch(target);
}
function arrive(a){
 if(castleRun()){
  const mask=1<<routes[stage].locations.indexOf(a.location);
  if(game.crowns&mask){a.done=true;return}
  game.crowns=(game.crowns||0)|mask;
 }
 a.done=true;historyLog.unshift('DELIVERED   /   '+a.location);if(historyLog.length>50)historyLog.pop();
 game.gifts++;
 if(a.kind==='gift'&&game.gifts%2===1&&!(stage===0&&game.lines===0))reaction('parcel');
 let points=500;
 if(a.kind!=='gift'){
  points=950;game.rescues++;
  if(a.kind==='elf'){p.blasts=Math.min(5,p.blasts+1);say('CONTROL','Elf extracted. He’s asking for double time and a kebab.',3.1,'elf')}
  else say(a.kind==='pal'?'HOT MEAL':'DOORSTEP',community[a.kind][stage%3],3.7,a.kind);
  if(a.kind!=='elf')p.health=Math.min(maxHP(),p.health+1);
 }else{
  if(stage===0&&game.lines===0)voice('cone');
  say('SANTA',game.lines++===0?firstLines[introKey()]:patter[introKey()][(game.lines+lineOffset)%5],2.65);
 }
 if([1,3,5,7].includes(game.gifts)){
  if(p.level<5)advanceRank();
  else p.blasts=Math.min(5,p.blasts+1);
 }
 combo++;chainTime=2.65;game.best=Math.max(game.best,combo);
 points=Math.floor(points*multiplier());score+=points;
 burst(a.x,a.y,31,6,.83);cloud(a.x,a.y,73,3);
 note(a.x,a.y-46,'+'+points,'#61ffda',true);fx.play(game.gifts%3?'pickup':'fx72_9',game.gifts%3?.91:.31,rand(1.02,1.25));
}
function routeStep(dt){
 if(elapsed>=nextStop&&(elapsed<bossAt-2||game.gifts<targetCount))spawnStop();
 for(const a of stops){
  a.age+=dt;
  if(side)a.x-=scrollSpeed()*dt;else a.y+=scrollSpeed()*dt;
  if(!a.pending&&(a.x<-95||a.y>H+90))a.dead=true;
  const d=rangeTo(a);
  if(d<(side?135:115)||d<reach()&&(dropHeld||keys.Space||padDrop))launch(a);
 }
 for(const b of packages){
  b.t=Math.min(1,b.t+dt*2.88);
  const a=b.a,q=b.t*(2-b.t);
  if(a.kind==='elf'){
   b.x=a.x+(p.x-a.x)*q;b.y=a.y+(p.y-a.y)*q;
  }else{
   b.x=b.ox+(a.x-b.ox)*q;
  b.y=b.oy+(a.y-b.oy)*q-82*sin(Math.PI*b.t);
  }
  if(b.t===1){arrive(a);a.pending=false;b.dead=true}
 }
 prune(stops);prune(packages);
}
function take(d){
 d.dead=true;
 if(d.kind==='glass')return collectGlass(d);
 consume(d.kind);
}
function pickupStep(dt){
 for(const d of drops){
  if(d.dead)continue;
  d.age+=dt;
  const a=p.x-d.x,b=p.y-d.y,l=Math.hypot(a,b);
  if(l<(d.kind==='glass'?78:62)){take(d);continue}
  if(l<(d.kind==='glass'?225:176)){d.x+=a*dt*7;d.y+=b*dt*7}
  else if(side){d.x-=dt*237;d.y+=sin(d.age*3)*dt*34}
  else{d.y+=dt*194;d.x+=sin(d.age*3)*dt*34}
  if(d.y>H+48||d.x<-60||d.age>9)d.dead=true;
 }
 prune(drops);
}

// campaign.js
// The main route alternates flight axes. Special deliveries have independent
// mechanics and scripts. Only marked stages ever summon a boss.
const challengeRoutes=[
 ['Science Centre','science','Going up?',35,'SCANS','gate','Science Centre|Glasgow Tower|IMAX|Riverside Transport Museum|The Tall Ship','cardA1 cardA2 science cardA3 science',
  'Fly through three blue scanner rings before the Tower gets ideas.',
  'The Tower’s rotating again. Somebody hold my chips.',
  'CONTROL','The Tower’s made a complete turn.','SANTA','That’s one more than the bloke in front of me at Charing Cross.',
  'CONTROL','The museum wants the sleigh.','SANTA','Tell them it’s still got six months on the tick.',
  'The Tower’s pointing at Paisley. That’s their problem now.',7],
 ['Stobhill','hospital','Night shift',35,'PARCELS','medic','Stobhill Hospital|Clock Tower|Springburn Park|Hawthorn Street|Bishopbriggs','cardA0 hospital hospital hospital hospital',
  'Collect three red parcels for the night shift at Stobhill.',
  'Those are the good biscuits. Hide them from management.',
  'CONTROL','There’s a man trying to park his sleigh in the ambulance bay.','SANTA','It’s a ten minute stop. I’ve got my hazards on.',
  'CONTROL','You’ve got a ticket.','SANTA','Wrap it up for the bastard that gave me it.',
  'They’ve let me keep the gown. Lovely breeze up the back.',2],
 ['Garden Festival ’88','festival','The loop of doom',39,'LOOPS','coaster','Garden Festival|Coca-Cola Roller Coaster|Festival Park|The Rotunda|Princes Dock','festival cardA4 festival festival festival',
  'Follow the roller coaster lights. Fly through three red hoops.',
  'Ma stomach’s still at the top of the loop.',
  'CONTROL','The Festival’s shut. How did you get in?','SANTA','I’ve had the wristband on since 1988.',
  'NED','You need to be this tall to ride.','SANTA','I was six foot four when this thing started.',
  'Found my keys. Still got a Ford Cortina attached.',12],
 ['Coatbridge','pool','No running. No bombing.',38,'RINGS','float','The Time Capsule|The Flumes|Wave Pool|The Ice Rink|Coatbridge','cardA5 pool pool pool pool',
  'Catch three lost rubber rings. The flumes have a sideways current.',
  'Somebody’s left a jobby in the wave machine.',
  'CONTROL','The lifeguard says no bombing.','SANTA','Then why’s he left me a button with X on it?',
  'CONTROL','A red band means you’re out of time.','SANTA','I’ve been in this changing cubicle since 1991.',
  'One dry sock and a locker key. Best Christmas yet.',8],
 ['The Underground','underground','Clockwork Orange',37,'GATES','tunnel','Buchanan Street|St Enoch|Govan|Partick|Hillhead','cardA8 underground underground cardA8 underground',
  'Thread three orange gates. The inner circle is for cowards.',
  'Mind the gap. And the bloke asleep across it.',
  'CONTROL','Are you on the inner or the outer?','SANTA','I’m on my third lap. At this point I live here.',
  'NED','Does this go to Ibrox?','SANTA','Everything goes to Ibrox if you sit on it long enough.',
  '£3 to go round in circles. I used to do that at the Dancin’.',0],
 ['Four Corners','corners','Everything circled',40,'PAGES','argos','Four Corners|Old Savoy Centre|Argos|Union Street|Jamaica Street','cardB3 cardB4 catalogue corners corners',
  'Pick up three Argos catalogues. Take the red pen off that wean.',
  'Item 420 slash 6969. Sold out. Course it fucking is.',
  'CONTROL','There’s a wee blue pen jammed in the engine.','SANTA','That’s the first one I’ve seen leave the shop.',
  'CONTROL','Ticket number four, please go to collection point B.','SANTA','I’m number five. Tell my wife I loved her.',
  'I asked for a second sack. They gave me a three-year guarantee.',1],
 ['SECC Carnival','carnival','All the fun of the fair',41,'TARGETS','balloon','SECC Carnival|Waltzers|Kelvin Hall Shows|Kelvin Hall Circus|The Dodgems','cardA7 carnival cardA6 carnival carnival',
  'Shoot three gold targets. The Kelvin Hall goldfish is judging you.',
  'Paid a fiver and won my own fucking watch.',
  'NED','Scream if you want to go faster!','SANTA','I am screaming. That nut just came aff.',
  'CONTROL','You’ve won a giant teddy.','SANTA','That’s the guy that runs the waltzers. Put him down.',
  'The goldfish survived the dodgems. My marriage didn’t.',11],
 ['Last train home','stations','All change',40,'TICKETS','ticket','Glasgow Central|Queen Street Station|Buchanan Bus Station|Gordon Street|Low Level','cardB0 cardB1 cardB2 stations cardB0',
  'Pick up three stranded passengers’ tickets. Watch for late buses.',
  'You can have a lift but I’m no going via Cumbernauld.',
  'CONTROL','Santa, your replacement bus is on fire.','SANTA','Is it still going to East Kilbride?',
  'CONTROL','The driver’s asking if you’ve got the exact fare.','SANTA','I’ve got a sack of copper and a whole night to ruin.',
  'The last service is now a taxi with a bin bag for a window.',10],
 ['The gig circuit','gigs','One more tune',42,'RECORDS','vinyl','The Arches|The Cathouse|King Tut’s Wah Wah Hut|The Apollo|Sub Club','cardC0 cardC1 cardB7 cardB8 cardC8',
  'Collect three records. Dodge the bass waves coming off the Nova.',
  'That’s not the smoke machine. It’s my clutch.',
  'CONTROL','The Cathouse wants to see your ID.','SANTA','I’m on a fucking stained-glass window. How’s that?',
  'CONTROL','The Apollo balcony’s bouncing.','SANTA','If it comes down, tell them it’s the ground floor reunion.',
  'Got my jacket back. There’s a stranger in it.',6],
 ['Last orders','clubs','The sticky floor tour',44,'SPEAKERS','amp','The Tunnel|Archaos|Bamboo|Bonkers|The Shack|The Savoy|The Garage','cardC2 cardC3 cardC4 cardC5 cardC6 cardC7 garage',
  'Blow three speakers. That Nova is rattling the teeth out my pocket.',
  'A stamp on each wrist and one on my arse. Good night, then.',
  'CONTROL','George Bowie’s got a GBX dedication for you.','SANTA','If it’s from the wife, tell her the queue for the cloakroom’s murder.',
  'NED','Where did you park the Nova?','SANTA','I can’t see it, but my fillings reckon it’s on Bath Street.',
  'I went into The Tunnel with a fringe. Look at the state of me.',4],
 ['Glasgow 1995','old95','Last bus to 1995',49,'TAPES','tape','Argyle Street|The Savoy|Virgin Megastore|Woolworths|Buchanan Street','old95 cardB4 old95 old95 old95',
  'Grab three mixtapes, five drops and all the original-recipe Bru you can carry.',
  'A tenner for a night out. I’ve still got change for chips.',
  'CONTROL','Where do you want picked up?','SANTA','Under the clock at Central. If I’m late, just wait another thirty years.',
  'NED','That’s my tape in your stereo!','SANTA','You’ve taped the DJ talking right over the best bit, ya dick.',
  'Found my youth. It’s got a centre parting and smells of Joop.',3]
];
const campaignOrder=[0,-1,-2,1,2,-3,-4,3,4,-5,-6,5,6,-7,-8,7,-9,-10,8,9,-11];
const lastStage=37,secretStage=38,futureStage=39;
const routes=campaignOrder.map((id,index)=>{
 if(id>=0)return {...bossRoutes[id],index,story:id,enemy:id,side:!!(index%2),bossNo:id};
 const [name,sky,title,duration,objective,job,locations,icons,intro,first,s1,t1,s2,t2,s3,t3,s4,t4,end,memory]=challengeRoutes[-id-1];
 const story=brief.length;
 brief.push(intro);firstLines.push(first);endLines[story]='“'+end+'”';
 scenes.push([[s1,t1],[s2,t2],[s3,t3],[s4,t4]]);
 linesVoice.push(cast.routes.slice((-id-1)*2,-id*2).map(clip=>clip.stem));
 patter.push([first,t2,t4,'Signed for. Dinnae shake it.',end]);
 return {index,story,name,sky,title,duration,objective,job,memory,bossNo:-1,enemy:-id%10,side:!!(index%2)||index===secretStage,
  locations:locations.split('|'),icons:icons.split(' '),pattern:['VCWRSBXHASVXCW','XSVJCWHXSACVSH','WRHBVAXRCVWBHS','JXCSAHVWJCSW'][index%4]};
});
const bossIndex=()=>routes[stage].bossNo;
const classicRun=()=>stage===secretStage;
const secret=()=>classicRun()||stage===futureStage;
const difficultyStep=()=>secret()?6:Math.min(9,Math.floor(stage*.5));
const stageName=()=>stage===futureStage?'88':classicRun()?'95':String(stage+1).padStart(2,'0');
const introKey=()=>routes[stage].story;
const lineup=()=>fresh()?routes[stage].crew:stage===8?derbyTypes:secret()?['gull','trolley','pigeon','cone','midge']:crews[routes[stage].enemy];
const trackFor=()=>game?.incident?.id===5||secret()||[16,17].includes(stage)?'rave':[1,4,5,8,11,13,15,19].includes(stage)?'ceilidh':'music';
function introRoute(){
 const route=routes[stage];
 if(fresh()){
  sceneIndex=4;
  if(route.chapter===18){
   say('CONTROL',brief[introKey()],5,'',4);return;
  }
  if(route.chapter===11){
   say('LAST ORDERS','Stamp your card. Take out a zombie at each of the three pubs!',5,'',4);return;
  }
  scriptedLine(route.chapter>=16?cast.midnight.towns[route.chapter-16]:highlands()?cast.midnight.hills[route.chapter-13]:cast.midnight.intro[route.chapter],'SANTA');
  return;
 }
 if(stage===8){fx.play('referee',.25);fx.play('crowd',.36)}
 say('CONTROL',brief[introKey()],4.7,'',2);
 if(stage===8)say('SANTA',cast.terrace[0],4.5,'',3);
 else if(route.memory)throwback(route.memory);
 else if(route.id==='monarch')bark(20,true);
 else if(stage===0)bark(8,true);
}
function scriptedLine(clip,speaker,portrait=''){
 const voiced=!!audioPack[clip.stem],len=Math.max(2.45,voiced?clip.duration+.24:clip.line.length*.058+.7);
 if(voiced)fx.speech(clip.stem);
 voiceCool=clock+len+.09;
 say(speaker,clip.line,len,portrait,5);
 return len;
}
function throwback(n){scriptedLine(cast.nostalgia[n-1],'SANTA')}
function startBanter(){
 const k=bossIndex();
 if(k===6)fx.play('antler',.75);
 if(k===2)fx.play('swarm',.58);
 if(k===9)fx.play('thunder',.52);
 if(k>=10){
  const i=k-10,v=cast.midnight;
  const lines=i>=8?[v.lords[i-8],v.hills[i-5]]:i===7?[v.alien[0],v.new[0],v.alien[3],v.new[6]]:[v.boss[i],v.reply[i]];
  game.dialogue={line:0,due:clock,lines};
 }else game.dialogue={line:0,due:clock,lines:cast.bosses[k]};
 bossDialogue();
}
function bossDialogue(){
 const convo=game.dialogue;
 if(!convo||!boss||boss.dead||convo.line>=convo.lines.length||clock<convo.due)return;
 if(convo.line===2&&boss.age<8.2&&boss.hp>boss.max*.61)return;
 const me=convo.line%2===1,clip=convo.lines[convo.line++];
 if(!me)boss.speech={at:clock,end:clock+clip.duration,levels:speechLevels[clip.stem]};
 convo.due=clock+scriptedLine(clip,me?'SANTA':routes[stage].boss.toUpperCase(),me?'':boss.type)+.1;
}

// mural.js
// The album and flight share the same photograph for each numbered work.
// Build the gables in world coordinates. Only nearby sections need a canvas.
const muralStops=Object.values(photos).filter(entry=>entry.trail).sort((a,b)=>a.wall-b.wall);
const muralRun=()=>routes[stage]?.chapter===18;
const muralIndex=t=>Math.round(flightDistance(18,t)/W)%muralStops.length;
const wallCache=new Map();
const inks=['#69f6ef','#ff659f','#ffcf55','#8dff95','#c4a1ff'];

function muralPanel(i){
 if(wallCache.has(i)){
  const pic=wallCache.get(i);
  wallCache.delete(i);wallCache.set(i,pic);return pic;
 }
 // Recycle the oldest of four tiles rather than allocating a 43,200px strip.
 let tile;
 if(wallCache.size===4){
  const oldest=wallCache.keys().next().value;
  tile=wallCache.get(oldest);wallCache.delete(oldest);
 }else tile=make(W,H);
 const g=tile.getContext('2d'),m=muralStops[i],img=art[m.image],ink=inks[i%inks.length];
 g.save();g.imageSmoothingQuality='high';
 // Coordinate the frame with the artwork, e.g. the tunnel for the bridge pillars.
 const style=[0,4,1,3,0,1,2,3,4,1,0,3,1,4,0,1,2,3,4,0,1,3,2,0,2,4,2,3,1,0][i];
 function building(){
  if(!style){g.drawImage(art.gable,0,0,W,H);return}
  const k=style-1,w=art.gables.width/2,h=art.gables.height/2;
  g.drawImage(art.gables,k%2*w+2,Math.floor(k/2)*h+2,w-4,h-4,0,0,W,H);
 }
 building();
 const scale=Math.min([1086,994,1086,994,1050][style]/img.width,516/img.height);
 const w=Math.round(img.width*scale),h=Math.round(img.height*scale);
 const portrait=w<600,offset=portrait?(i%2?-153:153):0;
 const x=Math.round((W-w)/2)+offset,y=Math.round(394-h/2);
 // Paint the image into the masonry, retaining the entire photographed work.
 g.save();
 g.shadowColor='#000b';g.shadowBlur=28;g.shadowOffsetY=6;
 g.fillStyle='#08172a';g.fillRect(x-5,y-5,w+10,h+10);
 g.restore();
 g.drawImage(img,x,y,w,h);
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
 g.globalCompositeOperation='overlay';g.globalAlpha=.27;building();
 g.globalCompositeOperation='source-over';g.globalAlpha=1;
 const grade=g.createLinearGradient(0,y,0,y+h);
 grade.addColorStop(0,'#08163150');grade.addColorStop(.46,'#00113514');grade.addColorStop(1,'#0011266a');
 g.fillStyle=grade;g.fillRect(x,y,w,h);g.restore();
 // A small painted inventory mark on landscape works, large stencils beside portraits.
 const number=String(i+1).padStart(2,'0');
 if(portrait){
  const center=offset>0?x/2+64:(x+w+W)/2-64;
  g.save();g.translate(center,385);g.rotate(-.087);
  g.fillStyle=ink;g.globalAlpha=.86;g.textAlign='center';g.font='700 190px Barlow';
  g.fillText(number,0,45);g.fillRect(-108,62,216,6);
  g.font='20px Mono';g.fillStyle='#fff7de';g.fillText('GLASGOW  /  ART',0,98,215);
  g.restore();
 }else{
  g.fillStyle='#041128e0';g.fillRect(x-8,y+14,69,43);
  g.fillStyle=ink;g.fillRect(x-8,y+14,5,43);g.font='700 32px Barlow';
  g.fillText(number,x+10,y+46);
 }
 // Fragmented reflections in the wet setts are anchored to the wall.
 g.save();g.globalAlpha=.2;g.globalCompositeOperation='lighter';
 for(let j=0;j<100;j+=3){
  const sy=Math.max(0,img.height-1-Math.round(j*img.height/126));
  g.drawImage(img,0,sy,img.width,1,x+Math.round(sin(j*9)*7),708+j,w,2);
 }
 g.restore();
 // Iron downpipes conceal the vertical joint between adjacent closes.
 for(const edge of [0,W]){
  const pipe=g.createLinearGradient(edge-18,0,edge+18,0);
  pipe.addColorStop(0,'#00082000');pipe.addColorStop(.3,'#05122a');pipe.addColorStop(.4,'#385477');
  pipe.addColorStop(.58,'#07132a');pipe.addColorStop(1,'#00082000');
  g.fillStyle=pipe;g.fillRect(edge-18,0,36,693);
  for(let a=118;a<690;a+=177){g.fillStyle='#050b1c';g.fillRect(edge-11,a,22,11);g.fillStyle='#8498ad';g.fillRect(edge-11,a,22,2)}
 }
 g.restore();wallCache.set(i,tile);return tile;
}
function paintStreet(d){
 const start=Math.floor(d/W),left=-Math.floor(d%W);
 c.drawImage(muralPanel(start%muralStops.length),left,0);
 if(left<0)c.drawImage(muralPanel((start+1)%muralStops.length),left+W,0);
 rect(0,0,W,H,'#03102b2a');
}
function muralCaption(i){
 const m=muralStops[i],ink=inks[i%inks.length];
 const w=Math.max(438,Math.min(626,Math.max(m.label.length*13,(m.artist.length+m.street.length)*9)+100));
 panel(18,611,w,70,'#061121ed',8);rect(18,612,5,68,ink);
 textAt(String(i+1).padStart(2,'0'),57,636,28,ink,'center',57);
 textAt('/ 30',57,661,15,ice,'center',54,true);
 textAt(m.label,94,634,24,white,'left',w-91);
 textAt(m.artist+'   /   '+m.street,94,661,17,ink,'left',w-91);
}
function drawCan(a){
 const ink=inks[a.i%inks.length];
 c.rotate(.21);
 rect(-15,-21,30,51,ink);rect(-15,-20,4,50,'#fff8');rect(9,-20,6,50,'#0004');
 rect(-16,-24,32,5,white);rect(-16,27,32,4,white);
 rect(-11,-28,22,5,ice);rect(-5,-35,10,8,ink);
 circle(0,3,11,'#09162b');textAt('G',0,3,18,ink,'center',20);
 if(!reduced)for(let i=0;i<5;i++)circle(11+i*4,-32+sin(7*a.age+i)*i,1.4+i*.43,ink);
}
function paintBurst(a){
 p.inv=Math.max(p.inv,game.collected>=3?3:1.2);
 if(game.collected>=3)note(a.x,a.y-90,'PAINT SHIELD   +3s',inks[a.i%5],true);
 if(!reduced)for(let i=0;i<5;i++)burst(a.x+26*cos(i*1.26),a.y+26*sin(i*1.26),9,i,.74);
}

// midnight.js
// The last twelve deliveries and the post-credits flight. Boss descriptors
// share an index with the portrait, voice pair and attack controller.
const midnightBosses=[
 ['undertaker','The Night Shift',322],
 ['fare','Last Bus to Easterhouse',340],
 ['brewbot','The Tennents Tank',350],
 ['bargain','The Shopping Maw',343],
 ['horse','The Kelpies',535],
 ['sink','Pothole • City Eater',445],
 ['hover','The Last Black Hack',375],
 ['saucer','The Campsie Collector',392],
 ['eagle7','Eagle of the Glen',401],['iceking','The Summit Keeper',343],['lord7','The Last Laird',344]
];
const midnightRoutes=[
 ['Graveyard Shift','Cathedral & Necropolis',0,'phantom gargoyle','Castle Street|Cathedral steps|Bridge of Sighs|Necropolis|Cathedral Square','Dodge the bells. The undertaker has called in the night shift.','Six feet under and he’s still got a shift tomorrow.'],
 ['Hold Yer Breath','Clyde Tunnel',1,'speedcam tyre','Whiteinch|North portal|Under the Clyde|South portal|Govan','Follow the lights to Govan. Dodge the Novas and the bus charge.','Made it through on one breath. Lost a filling.'],
 ['Vitamin T','Wellpark Brewery',2,'keg banger','Duke Street|Wellpark gates|Bottling hall|Tank yard|Drygate','Keep clear of the pressure valves when the tank starts walking.','That’s New Year sorted. What about Boxing Day?'],
 ['Highland Coo Apocalypse','Pollok Country Park',-1,'coo banger','Pollokshaws|White Cart Water|Old Stable Courtyard|Pollok House|The Burrell Collection','Round up three lost calves. Dodge the stampede.','Got all three back. One of them’s driving.','calf','CALVES'],
 ['Christmas Eve Hell','Silverburn',3,'parcel drone7','Barrhead Road|Car park|West entrance|Winter garden|Food court','The trolley charges on the red warning. Dash across its path.','Nobody move. I’ve forgotten the wrapping paper.'],
 ['Back to Calderpark','Glasgow Zoo',-1,'penguin ape','Calderpark gates|Aviary|Big cat house|Penguin pool|Keeper’s lodge','Rescue three bunches of keys from the penguins.','Found the key to the zoo. Where did I leave the zoo?','keyring','KEYS'],
 ['Cumbernauld Town Centre','What’s It Called?',-1,'sign7 tyre','Central Way|Town Centre|The shopping precinct|The ramps|Carbrain','Follow three green exits. Orange diversions lead back to the start.','Welcome to Cumbernauld. Again.','exit7','EXITS'],
 ['Cleared for Takeoff','Glasgow Airport',-1,'case7 drone7','Abbotsinch|Terminal Two|Baggage reclaim|Control tower|Runway lights','Collect three bags before the runway lights sweep across.','My bag’s in Tenerife. Lucky bastard.','casejob','BAGS'],
 ['All the Fun of the Fair','M&D’s',-1,'dodgem parcel','Strathclyde Loch|Dodgems|Waltzers|Roller coaster|Big wheel','Ride through three moving hoops. Follow the bulbs.','That was the queue. The ride’s another fiver.','coaster','LOOPS'],
 ['The Campsie Incident','Torrance',7,'ewe drone7','Wheatsheaf Inn|Shops & café|Gibson’s Bakery|Village Inn & memorial|The Rambler|92 Main Street|The Torrance Inn','Break the tractor beam with a dash. Bring the dug home.','Pepsi’s fine. The visitors have asked for a transfer.'],
 ['The Kelpies','Steel Horses',4,'foal gargoyle','The Helix|Lagoon|Canal basin|Lock gates|The Kelpies','Two heads, one health bar. Watch for crossing beams.','They’ve eaten the carrots. And half the towpath.'],
 ['The Great Glasgow Collapse','Zombie pub crawl',5,'pubZombie lid','The Horseshoe Bar • Drury Street|Waxy O’Connor’s • West George Street|Queen Street Station|The Counting House • West|Millennium Hotel • North|Old General Post Office • South|City Chambers • East','Dodge flying pints and dash out of the City Eater’s pull.','Three pubs. No pulse. Still got asked for ID.'],
 ['Glasgow 2088','Neon after midnight',6,'cybercoo drone7','Argyle Skyway|Hologram chippy|Central Orbital|Union Street Upper|The last taxi rank','Dodge the laser meter. The fare doubles after midnight.','Roadworks finish in 2089. Allegedly.']
];
midnightRoutes.push(
 ['Glencoe','Through the Three Sisters',8,'raven7 stag7','Loch Achtriochtan|Aonach Eagach|Three Sisters|Lost Valley|Pass of Glen Coe','Dash through crosswinds. Watch for the eagle’s diving shadow.','That’s the only bird I’ve seen up here without a waterproof.'],
 ['Ben Nevis','Above the clouds',9,'owl7 wolf7','Glen Nevis|Halfway Lochan|Red Burn|North Face|Summit cairn','Avoid the falling ice. The summit keeper fires through the gaps.','Bagged a Munro. Lost a boot.'],
 ['Castles of Scotland','Five crowns',10,'knight7 dragon7','Eilean Donan|Dunnottar|Kilchurn|Urquhart|Edinburgh Castle','Make a delivery at each castle. Missed castles return after the battle.','Five castles. Five chimneys. One very sooty beard.']
);
midnightRoutes.push(
 ['Kirkintilloch','Canal caper',-1,'gargoyle drone7','Town Hall|The Kirky Puffer & St Mary’s|Cowgate shops|Nonna’s Kitchen|Auld Kirk & town steeple|Peel Park • Roman fort|Canal bridges|Southbank Marina','Catch three brass lock keys as they bob over the canal.','The canal’s open. Somebody tell the bloke in the pedalo.','locks','LOCK KEYS'],
 ['Bishopbriggs','Triangle trouble',-1,'parcel sign7','Bishopbriggs Cross|Quin’s & The Briggs Bar|The Manor & Domino’s|Library|The Triangle|The tunnel|Train station|ASDA & Arnold Clark|Morrisons|Old Leisuredrome • Marathon Man','Fly through three gold triangles. Dodge the runaway trolleys.','Three sides, four car parks and a tenner in trolley deposits.','triangle','TRIANGLES']
);
midnightRoutes.push(['Glasgow Mural Trail','City Centre',-1,'drone7 gargoyle',
 muralStops.map(m=>m.label).join('|'),
 'Collect three spray cans and make five drops. Catch another can to recharge your shield.',
 'Thirty murals and somebody’s still written WASH ME on the sleigh.','paint','SPRAY CANS']);
const highlands=()=>[13,14,15].includes(routes[stage]?.chapter);
const castleRun=()=>routes[stage]?.chapter===15;
const midnightTypes=['phantom','speedcam','keg','coo','parcel','penguin','sign7','case7','dodgem','ewe','foal','lid','cybercoo','gargoyle','tyre','banger','ape','drone7'];
const midnightNames=['Night porter','Speed trap','Foaming keg','Festive coo','Return to sender','Key thief','Wrong exit','Cabin baggage','Live dodgem','Alien ewe','Steel foal','Manhole cover','Cyber coo','Gargoyle','Loose wheel','Square sausage','Clockwork ape','Council drone'];
const fresh=()=>routes[stage]?.chapter!=null;
function addMidnightRoutes(){
 const classic=routes.pop();
 for(const [chapter,row] of midnightRoutes.entries()){
  const [name,title,k,types,locations,hint,end,job,objective]=row;
  const index=routes.length,story=brief.length,sky=chapter===1?'clydeSide':chapter===18?muralStops[0].image:chapter===11?'fallShoe':chapter===16?'kirkyHall':chapter===17?'briggsCross':'night'+chapter;
  const [id,boss]=midnightBosses[k]||[];
  const [a,b]=types.split(' ');
  const views=chapter===18?muralStops.map(m=>m.image):
   chapter===11?[sky,'fallWaxy','fallQueen','fallCount','fallNorth','fallSouth','night11']:
   chapter===16?[sky,'kirkyPuffer','kirkyShops','kirkyNonnas','kirkyClock','kirkyFort','kirkyBridges','kirkyCanal']:
   chapter===17?[sky,'briggsQuins','briggsManor','briggsLibrary','briggsTriangle','briggsTunnel','briggsStation','briggsRetail','briggsMarket','briggsDrome']:chapter===9?['wheatsheaf','shops72','bakery72','night9','rambler','houses72','torranceInn']:chapter===6?[6,6,21,21,6].map(i=>'night'+i):chapter===15?[15,16,17,18,19].map(i=>'night'+i):Array(5).fill(sky);
  const side=![3,6,7,10,14].includes(chapter);
  routes.push({chapter,name,title,index,story,sky,side,id,boss,job,objective,
   crew:[a,b,a,b,a],enemy:0,bossNo:k<0?-1:k+10,duration:[40,38,41,41,40,42,44,40,44,43,46,52,49,42,45,55,42,43,114][chapter],
   locations:locations.split('|'),icons:views,pattern:['VCSXWHJAW','SWXJVCAH','AXWSVJC'][chapter%3]});
  brief.push(hint);endLines.push('“'+end+'”');firstLines.push('Signed, sealed and halfway up the next close.');
  patter.push([end,'That’ll be the right close. Probably.','There’s yer parcel.','Signed for by a snowman.','Next stop, please!']);
  linesVoice.push([]);scenes.push([]);
 }
 // Use the same physical order for progression, selection and scorekeeping.
 // Story, dialogue and artwork remain keyed by the original chapter IDs.
 const chapters=routes.splice(20);
 classic.side=true;
 for(const n of [...Array(10).keys(),16,17,10,13,14,15,18,11])routes.push(chapters[n]);
 routes.push(classic,chapters[12]);
 routes.forEach((r,i)=>r.index=i);
}
addMidnightRoutes();
midnightTypes.push('nightOwl','blyth');
midnightNames.push('Late-Night Junkie','Blythswood Hooker');
midnightTypes.push('raven7','stag7','wolf7','owl7','knight7','dragon7');
midnightNames.push('Black raven','Glen stag','Frost wolf','Snowy owl','Iron guard','Castle dragon');
midnightTypes.forEach((key,i)=>{
 const size=[108,95,92,125,98,103,101,98,118,109,122,93,126,110,91,92,120,112,159,166,101,129,126,114,110,136][i];
 mob[key]=[size,i>=18&&i<20?72:size>110?7:4,midnightNames[i],'Midnight shift'];
});
midnightTypes.push('pubZombie');
midnightNames.push('Last Orders Larry');
mob.pubZombie=[115,6,'Last Orders Larry','A pint and a bite.'];
function nightGallery(){
 const page=-2-bookPage;
 modal('FIELD GUIDE    /    THE NIGHT SHIFT    /    '+(page+1)+' OF 3',['Midnight arrivals','After hours','Bosses'][page]);
 const list=page===2?midnightBosses.map(b=>b[0]):midnightTypes.slice(page*14,page*14+14);
 list.forEach((key,i)=>{
  const x=236+Math.floor(i/7)*488,y=236+i%7*55,info=mob[key];
  panel(x,y,471,52,'#102537',6);
  const w=Math.min(62,46*art[key].width/art[key].height);
  sprite(key,x+43,y+26,w,.08*sin(clock*3+i));
  textAt(info?info[2]:midnightBosses.find(b=>b[0]===key)[1],x+90,y+26,22,white,'left',265);
  textAt(info?(i>=4&&i<6&&page===1?'GUEST':'WAVE'):'BOSS',x+452,y+26,16,info?cyan:amber,'right',80,true);
 });
 button('NEXT',240,638,290,61,()=>{bookPage=-2-(page+1)%3;focusIndex=0},true);
 button('BACK TO GUIDE',846,638,338,61,()=>{bookPage=previousChapter;focusIndex=0});
}

// zombies.js
// Three regulars on the last orders run. Local coordinates centre a 115 x 140
// portrait. t is in seconds, attack and hurt are independent amounts in [0,1].
function paintPubZombie(g,t=0,variant=0,attack=0,hurt=0){
 const v=Math.abs(variant)%3,punk=v===1,tweed=v===2,kilt=v===0;
 const {sin,cos,max}=Math,phase=t*Math.PI*2,step=sin(phase),lift=sin(2*phase);
 const ink='#0b0c1e',bone='#fff6c6',ice='#b6f8ff';
 const skin=['#8bcd72','#7ae3b6','#aac97c'][v],shade=['#376958','#3c767c','#506655'][v];
 const wool=['#34334a','#3e2457','#865338'][v],seam=['#8182a2','#b24b92','#d69a60'][v];
 const cloth=['#d72a45','#1882bd','#337d5a'][v],trim=['#ff967b','#61dcff','#a5ec83'][v];
 const hair=['#c84a19','#e22c88','#b5b6a6'][v],glint=['#ffb434','#ff94cc','#fff5db'][v];
 function finish(fill,width){
  g.fillStyle=fill;g.fill();
  if(width){g.strokeStyle=ink;g.lineWidth=width;g.stroke()}
 }
 function dot(x,y,w,h,color,edge=0){
  g.beginPath();g.ellipse(x,y,w,h,0,0,Math.PI*2);finish(color,edge);
 }
 function shape(color,edge,x,y,...points){
  g.beginPath();g.moveTo(x,y);
  for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);
  g.closePath();finish(color,edge);
 }
 function stroke(color,width,x,y,...points){
  g.beginPath();g.moveTo(x,y);
  for(let i=0;i<points.length;i+=2)g.lineTo(points[i],points[i+1]);
  g.lineWidth=width;g.strokeStyle=color;g.stroke();
 }
 function lit(x,y,r,hot,mid,cold){
  const grad=g.createRadialGradient(x,y,0,x,y,r);
  grad.addColorStop(0,hot);grad.addColorStop(.54,mid);grad.addColorStop(1,cold);
  return grad;
 }
 function tartan(){
  g.save();g.clip();
  for(let x=-28;x<29;x+=11){
   stroke('#081d47a8',5,x,-40,x+2,40);stroke('#ffce7dab',1,x+4,-40,x+6,40);
  }
  for(let y=-34;y<39;y+=10){
   stroke('#280d39a1',4,-28,y+2,28,y-2);stroke('#ffdf88c5',1,-28,y-1,28,y-5);
  }
  g.restore();
 }
 function leg(d){
  const swing=d*step,kick=max(0,swing),trail=max(0,-swing);
  g.save();g.translate(d*9,17);
  g.rotate(-d*(.26+.28*swing+.24*hurt));
  stroke(ink,17,0,0,0,20);stroke(kilt?shade:wool,12,0,0,0,20);
  stroke(kilt?skin:seam,2,-4,3,-4,17);
  g.translate(0,20-7*kick);g.rotate(d*(.2+.75*trail-.29*kick));
  stroke(ink,15,0,0,0,16);stroke(kilt?'#e0d2ac':wool,10,0,0,0,16);
  if(kilt){
   dot(0,-1,6,5,skin,1.4);stroke(cloth,3,-5,5,5,5);stroke(ink,1,-5,8,5,8);
  }else{
   shape(ink,0,-6,-4,6,0,-5,3,5,5,-6,6);
   stroke(seam,1.5,-5,0,3,1);
  }
  // The raised boot shows the tread, the trailing one turns out at the ankle.
  g.translate(0,16);g.rotate(-d*(.25+.4*trail));g.scale(d*(1+.17*kick),1+.28*kick);
  shape('#221e32',2.6,-7,-5,6,-6,8,-2,15,0,16,6,12,9,-7,8);
  stroke('#967878',1.5,-4,-3,3,-4,7,0,12,1);
  stroke('#dfbf8f',1,-2,-1,3,-2,-1,2,4,1);
  shape('#0a0c19',1.5,-7,5-kick*5,15,4-kick*6,15,8,9,10,-7,9);
  for(let x=-4;x<=12;x+=5)stroke('#6b5060',1.7,x,7,x+2,5-kick*4);
  g.restore();
 }
 function arm(d){
  const mug=d===1;
  const ex=d*(28+3*d*step),ey=8+4*d*step-6*attack;
  const wx=d*(39+2*sin(phase-.55)),wy=(mug?-8:-4)+d*6*step-max(attack*16,hurt*8);
  stroke(ink,20,15*d,-5,ex,ey);stroke(wool,15,15*d,-5,ex,ey);
  stroke(seam,2,16*d,-11,22*d,-9,ex+4*d,ey-1);
  stroke(ink,15,ex,ey,wx,wy);stroke(shade,10,ex,ey,wx,wy);
  stroke(skin,4,ex,ey-2,wx,wy-2);
  shape(wool,1.8,ex-d*9,ey-3,ex+d*3,ey-7,ex+d*6,ey-3,ex+d*2,ey-3,ex+d*4,ey+2,ex,ey,ex-d*5,ey+6);
  g.save();g.translate(wx,wy);
  if(mug)pint();else claw();
  g.restore();
 }
 function claw(){
  const reach=1+.21*attack;
  g.rotate(-.4+.32*step-.48*hurt);g.scale(reach,reach);
  stroke(ink,4,-3,6,6,4);stroke(punk?'#ff61b9':trim,1.4,-3,6,6,4);
  dot(0,-2,8,8,shade,2);
  for(let j=0;j<3;j++){
   const x=-6+5*j,y=-13-(j===1?5:0)-attack*3;
   const tip=x-3-2*step;
   stroke(ink,6,x,-5,x-1,y,tip,y+2);
   stroke(skin,3,x,-5,x-1,y,tip,y+2);
   stroke(bone,1.5,tip,y+2,tip+1,y+5);
  }
  stroke(ink,6,5,-1,11,-6,10,-10);stroke(skin,3.5,5,-1,11,-6,10,-10);
  shape(skin,0,-6,-5,5,-6,4,0,-2,2);
  stroke(shade,1.3,-4,-4,1,-2,3,-4);
 }
 function pint(){
  g.rotate(.14+.18*cos(phase)-.62*attack+.37*hurt);
  stroke(ink,6,6,-12,13,-13,13,0,7,1);stroke(ice,3.2,6,-12,13,-13,13,0,7,1);
  shape('#9cdbf4',2,-10,-19,9,-19,7,5,-7,5);
  shape(lit(-3,-8,13,'#fff955','#ffab12','#b74913'),0,-8,-16,7,-16,5,2,-6,2);
  stroke('#fff7ba',1.8,-6,-13,-5,-3);stroke('#fffaca',1,-5,3,5,3);
  dot(2,-8,1,1,bone);dot(4,-11,.7,.7,bone);dot(1,-5,.6,.6,bone);
  // A foamy head that peels into a little arc of airborne drops.
  for(let j=0;j<3;j++){
   const u=(t*2+j/3)%1;
   dot(6+u*8,-21-(8+max(attack*8,hurt*10))*4*u*(1-u)+6*u,2.4-u,2.6-u,j===1?bone:'#ffbe2f',.7);
  }
  for(const [x,y,r] of [[-7,-18,4],[-2,-21,5],[4,-20,4],[8,-18,3],[5,-15,3]])dot(x,y,r,r,'#ffd986',1.4);
  stroke('#fffde5',6,-7,-18,-2,-21,6,-19,7,-16,5,-12);
  dot(-6,3,6,4,shade,1.7);
  for(let j=0;j<3;j++)stroke(skin,2.3,-10,j*2,-6,j*2-1);
 }
 function jacket(){
  if(kilt){
   shape(cloth,2.5,-16,14,16,14,22,31,3,34,-18,32,-23,30);
   tartan();stroke(ink,1.7,-22,30,3,34,21,31);
  }else{
   shape('#302237',2,-16,14,16,14,16,24,0,26,-16,24);
  }
  shape(lit(-10,-6,29,seam,wool,'#19172a'),2.7,-21,-9,-7,-16,9,-15,21,-8,17,4,21,21,12,18,9,24,3,19,-4,22,-12,18,-21,22,-17,9);
  shape(tweed?bone:cloth,1.3,-12,-9,12,-9,6,16,-6,16);
  if(tweed){
   shape('#c43631',1,-6,-6,3,-6,-1,0,4,11,1,15,-3,10,-3,0);
  }else if(punk){
   stroke(ice,3.4,-7,-2,5,10);stroke(ice,3.4,7,-2,-5,10);
  }else{
   stroke('#ffce84',1,-6,8,1,11,6,8);dot(1,11,1.8,2,'#ffd166',1);
  }
  for(const d of [-1,1]){
   shape(wool,1.6,16*d,-14,8*d,-11,5*d,16,15*d,2,11*d,0,17*d,-4);
   stroke(seam,1.5,15*d,-12,15*d,-5,11*d,-2);
   stroke(ink,1.4,14*d,7,10*d,12);
   dot(9*d,5,1.35,1.35,'#e0b269',.8);
  }
  stroke(trim,1.6,-20,-8,-17,-9,-16,-5);
  if(punk)for(let j=0;j<3;j++)shape(ice,.8,15+j*2,-8+j,18+j*2,-7+j,19+j*2,-11+j);
  stroke(ink,6,-14,16,13,16);
  shape('#c68838',1,-4,13,4,13,4,19,-4,19);stroke(bone,1.5,-2,15,2,15);
  if(kilt){
   dot(0,24,8,6,'#583543',1.6);stroke('#ca8857',2,-6,22,0,25,6,22);
   for(let x=-4;x<6;x+=4)stroke(bone,1,x,26,x,29);
  }
 }
 function cap(){
  g.save();g.translate(0,-hurt*4-.5*lift);g.rotate(-.12+hurt*.24+.03*step);
  if(kilt){
   dot(0,-21,23,10,cloth,2.2);tartan();
   shape('#212438',1.6,-19,-22,-7,-19,18,-20,16,-15,-6,-14,-19,-17);
   stroke('#ff7065',2,-19,-25,-12,-28,-5,-28);
   dot(10,-18,3.5,3.5,'#ffce64',1);stroke(ink,1,9,-19,11,-17);
   dot(-4,-31,4,4,'#fa4131',1.6);dot(-5,-32,2,1,'#ffb258');
  }else if(punk){
   shape(hair,2,-17,-16,-22,-26,-12,-23,-14,-34,-5,-26,3,-35,3,-27,17,-32,12,-24,22,-22,13,-17,-6,-14);
   stroke(glint,2,-10,-20,-12,-28,-6,-22);stroke(glint,1.6,1,-24,11,-28);
  }else{
   shape(lit(-7,-25,28,'#c78753','#75503c','#291c25'),2,-22,-18,-21,-25,-10,-31,6,-30,19,-24,22,-19,12,-15,-16,-14);
   stroke('#472a28',1,-9,-30,-4,-25,-3,-17);
   stroke('#e7b779',1,-18,-24,-10,-28,-4,-27);
   shape('#31242b',1,-21,-19,16,-18,19,-15,-15,-12,-25,-15);
   stroke(seam,1,-23,-15,-14,-13,-2,-14);
  }
  g.restore();
 }
 function head(){
  g.save();g.translate(-1-2*step,-30+2*lift+2*attack);
  g.rotate(-.12+.15*cos(phase-.22)+.27*hurt);
  for(const d of [-1,1]){
   dot(20*d,1,4.5,6,shade,2);
   if(punk)dot(22*d,6,2,2,'#ffe666',1);
   else shape(hair,1.8,15*d,-19,22*d,-17,20*d,-12,24*d,-9,20*d,-5,20*d,6,14*d,1);
  }
  const face=lit(-7,-12,34,'#dcf698',skin,shade);
  shape(face,2.5,-20,-5,-17,-17,-8,-22,11,-20,19,-13,20,1,16,7,13,7,14,15,9,20,-8,20,-14,16,-15,8,-20,4);
  shape(shade,0,-18,1,-7,3,-13,5,-10,9,-16,6);
  stroke('#c5f999',1.5,-18,-4,-17,-10,-13,-14);
  stroke(ink,1,-14,-14,-9,-11,-7,-14,-4,-12);
  stroke(shade,1,12,-11,16,-7,17,-10);
  const gape=2.6+1.6*sin(phase*2-.3)+4*attack+3*hurt;
  g.save();g.translate(0,gape*.6);
  shape(shade,1.7,-14,8,13,7,13,15,9,20,1,22,-10,20,-13,16);
  stroke(skin,1.8,-9,18,-3,20,4,20);
  g.restore();
  shape(ink,1.6,-13,9,-7,6,6,7,12,6,11,12+gape,4,14+gape,-8,13+gape,-12,12);
  dot(2,12+gape,5,2,'#c0355f');
  for(const x of [-10,-6,2,6])shape(bone,.5,x,7.5,x+3,7.7,x+3,10,x,11);
  shape(bone,.5,-8,13+gape,-7,10+gape,-4,10+gape,-4,13+gape);
  shape(bone,.5,5,13+gape,6,11+gape,8,10+gape,9,13+gape);
  if(tweed){
   shape(hair,1,-2,4,-8,4,-15,10,-8,9,-10,11,-2,9,1,6,5,10,13,10,10,5,4,4);
   stroke(glint,1,-9,7,-4,5);
  }else{
   stroke('#a7fb5e',1.9,10,12,9,16+gape,9+step,18+gape);
   dot(9+step,19+gape,1.4,1.8,'#c6fd6d');
  }
  shape('#213b3e',.7,-1,-2,-4,5,0,4,3,5,2,0);
  stroke('#d8f891',1.1,-2,0,-3,3);
  for(const d of [-1,1]){
   g.save();g.translate(d*9,-3);
   g.rotate(-d*(.18+.29*attack));
   dot(0,0,7,6,'#133436',1.3);
   dot(0,0,5.5,4.7,'#1a0b20');
   const glow=attack>.45?'#ff4020':'#c9ff15';
   const r=8+attack*7;
   dot(0,0,r,r,lit(0,0,r,glow,glow+'60',glow+'00'));
   dot(-1,0,3.7+attack,3.4+attack,'#fff97b');
   dot(-2,-1,1.5,1.5,'#fffffc');
   if(hurt>.25)stroke(ink,2.3,-5,-2,3,2,-3,3);
   stroke(ink,3,-6,-6,2,-7,6,-8);
   stroke(hair,1.6,-5,-7,4,-8);
   g.restore();
  }
  if(kilt){
   for(let x=-15;x<17;x+=6)dot(x,-16+cos(x)*1.4,4,4,hair,1);
   for(const d of [-1,1]){
    shape(hair,1.3,16*d,-13,22*d,-15,19*d,-7,21*d,-4,17*d,3,18*d,-5);
    stroke(glint,1.3,19*d,-12,18*d,-8);
   }
  }else if(punk){
   stroke(ice,1.7,-12,-13,-11,-9);stroke(ice,1.7,-9,-12,-8,-9);
  }else{
   g.beginPath();g.arc(9,-3,7,0,2*Math.PI);
   g.lineWidth=1.2;g.strokeStyle='#ffdf98';g.stroke();
   stroke('#ffdf98',1,16,-3,17,7,21,11);
  }
  cap();g.restore();
 }
 g.save();g.lineCap='round';g.lineJoin='round';
 g.scale(.96,.94);g.translate(0,1.6*lift+1);
 leg(step>0?-1:1);leg(step>0?1:-1);
 g.rotate(.053*step-.085*hurt);
 arm(1);arm(-1);jacket();head();
 g.restore();
}

// Keep the ordinary stagger on a small frame cache. Wind-ups and impacts
// are drawn live so they always line up with the volley and the hit reaction.
const pubZombieFrames=[];
function zombiePortrait(){
 const stamp=art.pubZombie=make(115,140),g=stamp.getContext('2d');
 g.translate(57.5,70);paintPubZombie(g,.13,0,0,0);
}
function drawPubZombie(e,rot=0){
 const {x,y,w=115,age=0,index=0}=e;
 if(x<-w||x>W+w||y<-w||y>H+w)return;
 const variant=Math.abs(index)%3,cycle=age*(reducedAction ? .55 : 1.46)+variant*.31;
 const t=cycle-Math.floor(cycle);
 const charging=(index+stage)%3===0&&e.d>50&&e.d<(side?W:H)*.89&&e.reload<.32;
 const attack=charging?clamp(0,1,1-e.reload/.32):Math.exp(-14*(age-(e.shotPose??-99)));
 const hurt=Math.min(1,Math.abs(hitMotion(e))*(reducedAction ? .35 : 1.6));
 c.save();c.translate(x,y);c.rotate(rot);c.scale(w/115,w/115);
 if(attack>.025||hurt>.06){
  paintPubZombie(c,t,variant,attack,hurt);
 }else{
  const frame=Math.floor(t*20),key=variant*20+frame;
  let tile=pubZombieFrames[key];
  if(!tile){
   tile=pubZombieFrames[key]=make(136,156);
   const g=tile.getContext('2d');g.translate(68,78);
   paintPubZombie(g,frame/20,variant);
  }
  c.drawImage(tile,-68,-78);
 }
 c.restore();
}

// One stamp per pub. Count the location visible when a zombie falls.
// This optional score bonus never blocks the boss or the campaign.
const pubStops=[0,1,3];
function stampPub(e){
 if(game.duel||stage!==lastStage||elapsed>=bossAt)return;
 const i=pubStops.indexOf(villageBlock(elapsed,11));
 if(i<0)return;
 const bit=1<<i;
 if(game.stamps&bit)return;
 game.stamps=(game.stamps||0)|bit;
 const full=game.stamps===7;
 score+=full?3500:500;
 if(full)p.blasts=Math.min(5,p.blasts+1);
 note(e.x,Math.max(183,e.y-62),full?'CRAWL COMPLETE   +3500':'PUB STAMP   +500',amber,true);
 fx.play('glassfx',.45,1.2+i*.15);
 const heckles=[
  'Brains? In here? Try the university.',
  'I died in the queue. They still want to see my ID.',
  'Three pubs and I’ve still got a pulse. I want my money back!'
 ];
 say('LAST ORDERS LARRY',heckles[full?2:i===0?0:1],3.2,'pubZombie',3);
}
function pubCard(){
 const mask=game.stamps||0;
 const count=pubStops.reduce((n,_,i)=>n+((mask>>i)&1),0);
 chip('ZOMBIE PUB CRAWL   '+count+' / 3   '+(mask===7?'•   +1 HAMMER':'•   ONE KILL PER PUB'),720,113,mask===7?mint:amber);
}

// carnage.js
// Each actor banks along its flight path. Additional pose changes, exhaust,
// light, recoil and moving joints follow that actor's simulation clock.
function nightMotion(e,a,z){
 switch(e.type){
 case 'pubZombie':return [31*sin(a*5+e.index),.84+.14*cos(5*a)];
 case 'phantom':return [71*sin(5*a),1+.32*cos(5*a)];
 case 'speedcam':return [0,z<.45?.72:1.64];
 case 'keg':case 'lid':case 'tyre':return [42*sin(7*a),1.13];
 case 'coo':case 'cybercoo':case 'foal':return [18*sin(12*a),z>.45?1.36:.94];
 case 'penguin':case 'ape':return [-abs(sin(4*a))*71,1];
 case 'gargoyle':case 'parcel':case 'case7':return [31*cos(6*a),.94];
 case 'sign7':return [75*Math.tanh(3*sin(3*a)),.92];
 case 'ewe':return [44*cos(a*3),1+.25*sin(6*a)];
 case 'drone7':return [40*sin(4*a),.79];
 case 'banger':return [34*cos(6*a),1.19];
 case 'dodgem':return [60*sin(6*a),1.1];
 default:return [0,1];
 }
}
function routeHazards(dt){
 const n=routes[stage].chapter;
 if(highlands())hillTick(n,dt);
 if(elapsed>=game.guestAt){
  const type=stage===20||stage===futureStage?'nightOwl':'blyth';
  const e=spawn(type,'guest',370,-75,0,0,0,1);
  const guestLine=({20:0,24:1,[lastStage]:3,[futureStage]:2})[stage];
  scriptedLine(cast.midnight.guest[guestLine],mob[type][2].toUpperCase(),type);
  e.hp=e.max=140;e.worth=2200;e.reload=1.55;game.guestAt=Infinity;
  note(720,253,mob[type][2].toUpperCase(),amber,true);
 }
 if(elapsed>game.roadAt&&elapsed<bossAt-4){
  game.roadAt=elapsed+5.1;
  switch(n){
  case 1:{
   const e=eventSpawn('nova',Math.random()<.5?495:574,'traffic',535);
   e.heavy=false;e.reload=100;break;
  }
  case 3:
   for(let j=0;j<3;j++)spawn('coo','wave',295+j*401,-91-j*88,343,0,j,-1);
   fx.play('antler',.26,.73);break;
  case 6:{
   const g={age:0,x:p.x<720?1030:385,y:0};game.gates.push(g);break;
  }
  case 7:game.gates.push({age:0,x:p.x,y:0});break;
  case 8:for(let j=0;j<2;j++)spawn('dodgem','jump',544,-120-j*245,491,0,j,1);break;
  case 9:game.gates.push({age:0,x:p.x,y:0});break;
  case 16:
   for(let j=0;j<3;j++)eventSpawn('gull',210+j*138,'wave',368+j*44);
   break;
  case 17:
   eventSpawn('trolley',clamp(150,595,p.y),'rush',550);
   fx.play('trambell',.3,1.2);break;
  case 12:if(game.roadAt%2<1)eventSpawn('nova',485,'rush',580);break;
  }
 }
 for(const g of game.gates){
  g.age+=dt;g.y=-90+g.age*215;
  if(n===6&&game.collected<3&&Math.hypot(g.x-p.x,g.y-p.y)<77&&!p.spin){g.dead=true;game.collected=Math.max(0,game.collected-1);note(p.x,p.y,'DIVERSION  −1 EXIT',amber,true)}
  if(n===7&&g.age>1.45&&g.age<1.84&&abs(p.x-g.x)<48&&!p.spin)hurt();
  if(n===9&&g.age>1&&g.age<3&&abs(p.x-g.x)<95&&!p.spin)p.y=Math.max(114,p.y-dt*200);
  if(g.age>(n===6?4.9:3.1))g.dead=true;
 }
 prune(game.gates);
}
function guestTurn(e,dt){
 const t=e.age,keys=e.type==='nightOwl';
 e.x=1660-590*Math.min(1,t)+58*cos(t*3)-Math.max(0,t-8)*638;
 e.y=361+(keys?137:177)*sin(t*(keys?2.2:1.48));
 if(!keys&&t>2&&t<8)e.x-=521*Math.max(0,sin((t-2)*2.2))**5;
 if((e.reload-=dt)<0){
  volley(e.x-33,e.y-50,keys?5:3,.22,keys?301:382);
  for(const f of fire.slice(keys?-5:-3))f.skin=keys?'key7':'bag7';
  e.reload=keys?1.6:1.11;e.swing=t;
  fx.play(keys?'glassfx':'roll',.38,keys?1.45:1);
 }
 if(e.x< -125)e.dead=true;
}
function nightGround(){
 const r=routes[stage],n=r.chapter,t=elapsed;
 nightFlight(n);
 if(n===1)tunnelHeadlamps();
 if(n===18)muralCaption(muralIndex(t));
 if(n===11||n===16||n===17){
  const i=villageBlock(t,n);
  const name=(n===11&&pubStops.includes(i)?'PUB   •   ':'')+r.locations[i];
  const w=Math.min(466,name.length*10+55);
  panel(20,642,w,36,'#071325de',8);
  rect(20,642,4,36,amber);
  textAt(name.toUpperCase(),36,660,16,white,'left',w-27,true);
 }
 if(n===6&&t>=13&&t<34)chip('TOWN CENTRE   /   SHOPPING PRECINCT',720,158,cyan);
 if(n===15&&!game.duel)chip(r.locations[castleIndex()].toUpperCase()+"   •   "+game.gifts+" OF 5",720,159,amber);
 for(const g of game.gates){
  if(n===6){circle(g.x,g.y,61,'#e8661b');textAt('DIVERT',g.x,g.y,21,white,'center',108,true)}
  if(n===7&&g.age<1.84){
   rect(g.x-48,86,96,H,g.age>1.45?'#ff523aa8':'#ffab3933');
   chip('RUNWAY',g.x,190,amber);
  }
  if(n===9){rect(g.x-95,78,190,H,'#8fffd432');sprite('saucer',g.x,150,157)}
 }
}
function nightTurn(e,dt,shoot,laser){
 const t=e.age,a=t-e.entrance,ang=side?-Math.PI/2:0;
 const q=1-Math.max(0,1-t/e.entrance)**3,fury=e.hp<e.max*.45;
 e.x=side?1710-q*(630+78*sin(t*1.4)):720+324*sin(t*.92);
 e.y=side?362+118*cos(t*1.27):-240+q*(491+33*sin(t*1.8));
 if(e.type==='eagle7')e.x-=135*Math.max(0,sin(t*2))**5;
 e.bank=.22*sin(t*2.3);e.tractor=e.type==='saucer'&&a>0&&a%6<2.55;
 if(['fare','bargain'].includes(e.type)&&a>0){
  const phase=a%5.8;
  if(phase<2.4)e.aim=lane(p);
  if(phase>2.4&&phase<5.7){
   const push=Math.max(0,sin((phase-3.48)*Math.PI/2.22));
   place(e,e.aim??lane(p),(side?350:229)+push*(side?780:421));
  }
  e.warn=phase>2.4&&phase<3.48;
 }
 if((e.reload-=dt)>0)return;
 const j=e.cycle++;e.lastShot=t;
 if(highlands()){e.reload=fury?1.37:1.88;return highlandAttack(e,j,fury,shoot,laser)}
 e.reload=fury?1.35:1.81;
 const fan=(skin,count,v=342,delta=0)=>shoot(e,skin,count,.19,v,10,delta);
 switch(e.type){
 case 'undertaker':
  fan('hail',fury?7:5);
  if(j%2===0){fx.play('trambell',.46,.62);spawn('phantom','sweep',150,-50,335,0,2,1)}
  break;
 case 'fare':fan('card',5,373);if(j%3===1)eventSpawn('bus',p.y>355?170:545,'rush',395);break;
 case 'brewbot':
  for(let s of [-1,1])shoot(e,'cork',4,.19,329,10,s*.15,-75,s*88);
  if(j%2)spawn('keg','rush',lane(p),-88,360,0,j,1);
  break;
 case 'bargain':fan('card',6,385);eventSpawn('trolley',450,'jump',481);break;
 case 'saucer':if(j%2)laser(e,ang+.24*sin(t));else fan('hail',7,388);break;
 case 'horse':
  for(let s of [-1,1]){
   if(j%3===1)laser(e,-s*.43,s*137,-31);
   else shoot(e,'hail',fury?5:3,.21,352,10,0,s*127,-20);
  }
  if(j%3===1)fx.play('thunder',.46);
  break;
 case 'sink':
  for(let k=0;k<14;k++)shoot(e,'fire',1,0,271,10,0,0,0,TAU*k/14+t);
  if(j%2)eventSpawn('lid',lane(p),'rush',440);
  if(!e.repaired&&fury){e.repaired=true;e.hp+=e.max*.12;note(e.x,e.y-145,'TEMPORARY REPAIR  +12%',amber,true)}
  break;
 case 'hover':
  if(j%2===0)for(const s of [-1,1])laser(e,ang+s*.18,0,s*23);
  else fan('fire',7,424);e.reload*=.86;break;
 }
}

// 11 seconds per castle. After the fight, stay at the first missed stop
// until its delivery arrives. Each bit survives a retry at the final boss.
function castleIndex(){
 if(elapsed<bossAt)return Math.min(4,Math.floor(elapsed/11));
 for(let i=0;i<5;i++)if(!(game.crowns&(1<<i)))return i;
 return 4;
}
function hillTick(n,dt){
 if(n===13&&!p.spin)p.y=clamp(109,612,p.y+dt*115*sin(elapsed*1.41));
 if(n===15&&elapsed<bossAt&&elapsed>=4.75+11*(game.tourLine||0)){
  const i=game.tourLine||0;
  if(i<5){nightQuip(6+i,true,'hills');game.tourLine=i+1}
 }
}
function highlandAttack(e,j,fury,shoot,laser){
 if(e.type==='eagle7'){
  shoot(e,'hail',5,.18,393);
  if(j%2)spawn('raven7','hunter',lane(p),-80,492,0,1,1);
 }else if(e.type==='iceking'){
  for(let k=0;k<11;k++)if((j+k)%4!==0)shoot(e,'hail',1,0,264+9*k,12,0,0,0,(k-5)*.22);
  if(j%3===2)laser(e,0);
 }else{
  if(j%3===1)laser(e,-Math.PI/2+.29*sin(e.age));
  else shoot(e,'fire',fury?8:5,.21,358);
  if(j%2)spawn('dragon7','wave',216+280*(j%4===1),-68,336,0,j,1);
 }
}
// Joint masks in normalised texture coordinates. Cut on clothing seams or
// overlapping feathers, then swing each layer about a shoulder, hip or hub.
const jointSets={
 nightOwl:[[.35,.31,.23,[0,0,.43,0,.36,.35,.09,.37,0,.27]]],
 blyth:[[.43,.31,.25,[0,0,.45,0,.46,.31,0,.32]]],
 undertaker:[
  [.49,.61,.24,[0,.7,.37,.59,.58,.53,.8,.37,.88,.49,.46,.70,0,.99]],
  [.38,.32,-.12,[.12,0,.55,0,.5,.23,.34,.38,.11,.32]]],
 brewbot:[
  [.25,.63,.26,[0,.48,.21,.5,.30,.63,.07,1,0,1]],
  [.47,.61,-.28,[.35,.58,.47,.59,.45,1,.12,1]],
  [.64,.55,.25,[.61,.46,.75,.57,.73,1,.53,1]],
  [.83,.57,-.29,[.73,.62,.9,.44,1,.56,1,1,.73,1]]],
 eagle7:[
  [.44,.39,-.40,[0,0,.4,0,.47,.35,.24,.43,0,.25]],
  [.53,.43,.43,[.43,.34,.67,0,1,0,1,.62,.70,.64,.53,.55]],
  [.61,.68,.18,[.53,.68,.66,.61,1,.8,1,1,.38,1]],
  [.20,.53,-.26,[.06,.53,.24,.51,.15,.64,.06,.65]]],
 owl7:[[.57,.49,.35,[.51,.43,.76,0,1,0,1,.55,.68,.69]]],
 raven7:[[.5,.43,.36,[.44,.34,.65,0,1,0,1,.47,.62,.54]]],
 gargoyle:[[.63,.39,.27,[.61,.32,.78,0,1,0,1,.73,.71,.49]]],
 dragon7:[[.63,.31,.22,[.54,.23,.79,0,1,0,1,.64,.68,.4]]],
 case7:[[.57,.41,.26,[.55,.34,.98,0,1,0,1,.37,.65,.55]]],
 parcel:[[.61,.39,.24,[.55,.32,.95,0,1,0,1,.36,.68,.53]]],
 lord7:[
  [.43,.68,.22,[0,.58,.36,.66,.43,.67,.51,.55,.63,.52,.92,.72,.91,.88,.48,.89,0,.76]],
  [.30,.29,-.10,[0,0,.39,0,.39,.25,.23,.38,0,.36]]],
 iceking:[
  [.71,.42,-.23,[.75,.26,1,.2,1,.8,.72,.86,.54,.74,.62,.46]],
  [.29,.32,.24,[0,.2,.23,.23,.27,.36,.13,.63,0,.63]]],
 penguin:[[.68,.32,.27,[.63,.25,1,.16,1,.75,.65,.44]]],
 knight7:[[.27,.61,.19,[0,0,.33,.54,.39,.79,0,.59]]],
 ape:[[.64,.55,.13,[.59,.53,.94,.38,1,1,.56,1]]],
 bargain:[
  [.51,.43,-.062,[0,.1,.39,.12,.47,.27,.69,.33,.59,.87,.52,1,0,1]],
  [.60,.23,.12,[.49,0,.75,0,.64,.24,.55,.28,.49,.2]]],
 sign7:[[.34,.55,.31,[0,.54,.41,.53,.31,1,0,1]]],
 ewe:[[.48,.15,.22,[.25,0,.72,0,.59,.19,.25,.32]]]
};
for(const key of ['foal','coo','stag7','wolf7','cybercoo'])jointSets[key]=[
 [.32,.73,.24,[.03,.69,.48,.68,.4,1,0,1]],[.79,.73,-.17,[.64,.72,1,.57,1,1,.6,1]]
];
const rigCache7=new Map();
function puppet7(type,w,t,impulse){
 const img=art[type],h=w*img.height/img.width;
 if(!jointSets[type]){sprite(type,0,0,w);return}
 if(!rigCache7.has(type)){
  const size=img.width,H=img.height,body=make(size,H),b=body.getContext('2d');
  b.drawImage(img,0,0);b.globalCompositeOperation='destination-out';
  const parts=jointSets[type].map(([x,y,r,poly])=>{
   const part=make(size,H),g=part.getContext('2d');
   for(const ctx of [g,b]){
    ctx.beginPath();
    for(let i=0;i<poly.length;i+=2)ctx.lineTo(poly[i]*size,poly[i+1]*H);
    ctx.closePath();
   }
   g.clip();g.drawImage(img,0,0);b.fill();
   return {x,y,r,part};
  });
  // Leave a rounded socket under the rotating limb so the scenery
  // cannot show through the joint during a hard impact.
  b.globalCompositeOperation='source-over';
  for(const joint of parts){
   const radius=type==='eagle7'&&joint.y===.53?.032:type==='brewbot'?.061:.104;
   b.save();b.beginPath();b.arc(joint.x*size,joint.y*H,Math.min(size,H)*radius,0,TAU);
   b.clip();b.drawImage(img,0,0);b.restore();
  }
  rigCache7.set(type,{body,parts});
 }
 const rig=rigCache7.get(type);
 c.drawImage(rig.body,-w/2,-h/2,w,h);
 for(const [j,{part,x,y,r}] of rig.parts.entries()){
  const phase=type==='eagle7'?j*.17:type==='brewbot'?j*1.63:j*.81;
  const gait=type==='eagle7'||type==='owl7'||type==='raven7'? .9 : .59;
  c.save();c.translate(w*(x-.5),h*(y-.5));const swing=clamp(-1.2,1.27,gait*sin(t*6+phase)+impulse);
  c.rotate(r*swing);
  if(type==='eagle7'&&j<2)c.scale(1,1-.25*(1+sin(t*6+phase-.55)));
  if(type==='iceking'&&j===0)c.scale(1+.24*impulse,1+.22*impulse);
  c.drawImage(part,-x*w,-y*h,w,h);c.restore();
 }
}
function nightActor(e,rot){
 const {x,y,w,type,age:t}=e;
 const kick=Math.exp(-9*(t-(e.swing??e.lastShot??-10)));
 const voice=e.big?vocal(e):0,hit=hitMotion(e);
 const pulse=sin(t*6+e.index);
 if(e.warn){
  if(side)rect(0,y-52,W,104,'#ff282852');else rect(x-68,0,136,H,'#ff282852');
  chip('CHARGE',side?580:x,side?y:521,amber);
 }
 if(e.tractor){line(x,y,p.x,p.y,'#ad58ff73',23);line(x,y,p.x,p.y,'#aaffe7cc',3)}
 c.save();c.translate(x,y);
 if(e.spectral||type==='phantom'){light(0,0,w*.7,3);c.globalAlpha=.77+.17*pulse}
 if(type==='horse'){
  for(const s of [-1,1]){
   c.save();c.translate(s*w*.237,15+25*sin(t*2+s));c.scale(-s,1);
   c.rotate(.14*sin(t*2.4+s)+.16*kick+s*.19*hit+.12*voice);sprite(type,0,0,w*.58);
   light(-w*.14,-w*.148,18+6*pulse+33*voice,5);
   for(let i=0;i<8;i++)light((i-4)*29,115+10*cos(i+t*4),33,3,11);
   c.restore();
  }
 }else{
  const rolling=['tyre','lid','keg'].includes(type);
  c.rotate(rolling?t*(type==='keg'?2:5):rot+.045*pulse);
  if(type==='sink')for(let j=0;j<9;j++){
   const a=j*.698+t*1.29,r=w*(.51+.066*cos(3*t+j));sprite('cone',r*cos(a),r*.79*sin(a),36,a);
  }

  if(type==='drone7'){line(-w*.45,-w*.34,w*.4,-w*.38,'#bed2e588',2+1.8*pulse)}
  if(type==='banger'||type==='speedcam'||type==='hover'||type==='dodgem'||type==='saucer'){
   for(const s of [-1,1])light(w*(type==='saucer'?.1:.29)*s,w*.28,w*.16,3,w*(.21+.09*pulse));
  }
  if(type==='fare')for(let j=0;j<2;j++)light(w*(-.33+.23*j),w*.18,47+19*pulse,0);
  if(type==='sink')light(0,0,w*.78,1);
  if(e.big)light(0,8,w*.66,5,w*.45);
  c.scale(1-.024*pulse+.075*kick,1+.032*pulse-.06*kick);
  const brace=clamp(0,1,1-e.reload/.35);
  puppet7(type,w,t,kick+hit*.88+voice*.36-brace*.69);
  if(e.big)nightDetails(e,w,e.h,voice,kick);
 }
 c.restore();
 if(e.pattern==='guest'){
  chip(mob[type][2].toUpperCase(),x,y-123,amber);
  meter(x-65,y+112,130,5,e.hp/e.max,amber);
 }
}

// incidents.js
// Draw without replacement across flights. No hazards in boss practice.
// Schedule only in simulation time so pause, retry and low FPS stay fair.
const incidentNames=[
 'DREICH  /  CROSSWIND','SCOTTISH SUMMER  /  HAIL IN 3','ROADWORKS  /  KEEP CLEAR',
 'AURORA  /  DOUBLE POINTS','POWER CUT  /  LIGHTS OUT','GBX  /  OVERDRIVE',
 'FULL MOON  /  PHANTOMS','GINGER REFUNDS  /  20p EACH','BLACK ICE  /  SLIDE',
 'DINNER  /  SPROUT VOLLEY','REWIND  /  VHS',
 'TRAIN CANCELLED  /  BUS SERVICE','EDINBURGH  /  TOURIST PRICES','THE BIG LIGHT',
 'PEPSI  /  FETCH!'
];
let incidentBag=[];
function initIncidents(){
 game.incident=null;game.incidentAt=game.duel||stage===8?Infinity:rand(6.5,9);
 game.guestAt=({20:17,24:17,[lastStage]:15,[futureStage]:18})[stage]??Infinity;
 game.roadAt=2;game.gates=[];game.eventSeen=[];
}
function nightQuip(i,force=false,bank='reply'){
 if(!force&&(clock<voiceCool||banterDue(4.6)||radioLeft>.3&&radioPriority>=2||sceneIndex<4&&sceneAt-elapsed<4.5))return false;
 scriptedLine(cast.midnight[bank][i],'SANTA');return true;
}
function beginIncident(id){
 const t=elapsed;
 game.incident={id,start:t,next:t,until:t+([1,13,4].includes(id)?5.2:7.4),count:0,lock:lane(p)};
 game.eventSeen.push(id);
 if(id===5)fx.update();
 if(id===14)nightQuip(1,false,'new');
 if(id===12)nightQuip(5,false,'new');
 if(id===1)nightQuip(14);
 if(id===2){if(stage%2)nightQuip(12);else if(clock>=voiceCool&&!banterDue(4.5))scriptedLine(cast.midnight.alien[1],'COUNCIL')}
 if(id===7)nightQuip(10);
 if(id===5)nightQuip(15);
 if(id===9)nightQuip(11);
 if(id===4)fx.play('thunder',.31,.65);
 if(id===11)fx.play('trambell',.36);
 if(id===7)fx.play('glassfx',.48);
}
function incidentVelocity(x,y,dt){
 const v=game.incident;
 if(v?.id===8&&!p.spin){
  const a=1-Math.exp(-dt*5.8);
  x=p.dx+(x-p.dx)*a;y=p.dy+(y-p.dy)*a;
 }
 if(v?.id===0&&!p.spin)x+=202*sin(elapsed*2.5);
 if(v?.id===5){x*=1.18;y*=1.18}
 if(boss&&!boss.dead&&!p.spin&&boss.age>boss.entrance){
  const pull=boss.type==='sink'?234:boss.type==='saucer'&&boss.tractor?320:0;
  const d=Math.max(80,Math.sqrt(dist2(boss,p)));
  x+=pull*(boss.x-p.x)/d;y+=pull*(boss.y-p.y)/d;
 }
 return [x,y];
}
function eventSpawn(type,u,pattern='wave',speed=side?410:258){
 game.spawningIncident=true;
 const e=spawn(type,pattern,u,-75,speed,0,1,1);
 game.spawningIncident=false;return e;
}
function incidentTick(dt){
 if(game.duel)return;
 if(fresh())routeHazards(dt);
 if(elapsed>=game.incidentAt&&elapsed<bossAt-8.5){
  if(!incidentBag.length)incidentBag=incidentNames.map((_,i)=>i);
  beginIncident(incidentBag.splice(Math.floor(Math.random()*incidentBag.length),1)[0]);
  game.incidentAt=elapsed+rand(14,17);
 }
 const v=game.incident;if(!v)return;
 const t=elapsed-v.start;
 if(elapsed>=v.until||elapsed>=bossAt){
  game.incident=null;if(v.id===5)fx.update();return;
 }
 if(v.id===14){
  const dog=v.dog??={x:p.x,y:p.y};
  const target=drops.find(d=>!d.dead)??{x:p.x+(side?-100:98),y:p.y-55+16*sin(t*5)};
  const d=Math.max(1,Math.sqrt(dist2(dog,target))),k=Math.min(1,dt*870/d);
  dog.x+=(target.x-dog.x)*k;dog.y+=(target.y-dog.y)*k;
  if(d<47&&target.kind)take(target);
 }
 if(v.id===5)p.bru=Math.max(.2,p.bru);
 if(v.id===6)for(const e of enemies)if(!e.objective&&!e.big)e.spectral=true;
 if(v.id===9)for(const f of fire)f.dinner=true;
 if(elapsed<v.next)return;
 v.next=elapsed+1.22;const j=v.count++;
 switch(v.id){
 case 1:if(t<3){v.next=v.start+3;break}
  for(let i=0;i<9;i++){enemyShot(80+160*i,50,0,305,9);fire.at(-1).skin='hail'}v.next+=.02;break;
 case 2:eventSpawn('cone',v.lock,'hold');v.lock=lane(p);break;
 case 7:drop(side?1350:p.x,side?p.y:102,'glass');v.next=elapsed+.92;break;
 case 11:eventSpawn('bus',side?470:330+j%3*360,'rush');v.next+=1.3;break;
 case 12:score=Math.max(0,score-14);note(p.x,p.y-58,'−£14  HOT CHOCOLATE',amber);v.next+=1;break;
 }
}
function incidentBackground(){
 const v=game.incident;if(!v)return;
 const t=elapsed-v.start;
 c.save();
 switch(v.id){
 case 0:
  rect(0,0,W,H,'#51607688');
  for(let i=0;i<125;i++){
   const x=(i*319+1650*t)%1550-70,y=(i*119+765*t)%845;
   line(x,y,x+59,y+28,'#b6dcff88',2);
  }break;
 case 1:rect(0,0,W,H,t<3?'#ffdf7144':'#537dba55');light(1140,112,330,t<3?0:3);break;
 case 2:{
  const a=side?W-90:v.lock,b=side?v.lock:187;
  panel(a-17,b-45,34,90,navy,6);
  for(let i=0;i<3;i++)circle(a,b-26+i*26,10,i===Math.floor(t*2)%3?[red,amber,mint][i]:'#273440');
  break;
 }
 case 3:
  for(let i=0;i<W;i+=8){
   const h=167+87*sin(i*.007+t)+53*sin(.011*i-t*1.8);
   c.globalAlpha=.23+.12*cos(i*.047+t);
   light(i,h,17,i<820?6:3,h+35);
  }break;
 case 4:{
  const g=c.createRadialGradient(p.x,p.y,40,p.x,p.y,410);g.addColorStop(0,'#02081600');g.addColorStop(1,'#020716f5');rect(0,0,W,H,g);break;
 }
 case 5:for(let i=0;i<12;i++)line(i%2?W:0,H,720+704*sin(t*2+i),0,i%2?'#ff57bf75':'#35ffff72',3);break;
 case 6:rect(0,0,W,H,'#32155777');light(1140,221,202,3);circle(1140,221,78,'#eeeafd');break;
 case 7:case 11:case 12:break;
 case 8:for(let j=0;j<9;j++)line(0,615+j*19,W,505+j*19,'#95e7ff47',12);break;
 case 10:rect(0,0,W,H,'#94105344');break;
 case 13:light(720,100,590,0);rect(0,0,W,H,'#fff3cf37');line(720,0,720,135,navy,5);circle(720,155,22,'#fffde5');break;
 }
 c.restore();
}
function incidentFront(){
 const v=game.incident;if(!v)return;
 if(v.dog){
  const {x,y}=v.dog;
  light(x-47,y+14,33+7*sin(clock*31),3,12);sprite('pepsi7',x,y,109,.12*sin(clock*9));
 }
 if(v.id===10){
  for(let y=0;y<H;y+=5)rect(0,y,W,2,'#0a041743');
  rect(0,(elapsed*140)%H,W,8,'#c7e3ff2b');
 }
}
function incidentBanner(){
 const v=game.incident;if(!v)return;
 const message=v.id===1&&elapsed-v.start>=3?'SCOTTISH SUMMER  /  HAIL':incidentNames[v.id];
 panel(473,618,494,38,'#041023eb',8);
 textAt(message,720,636,18,white,'center',469,true);
 meter(488,652,464,3,(v.until-elapsed)/(v.until-v.start),mint);
}

// banter.js
// Keep the bags between flights. Draw only when there is room to finish.
const jokeBags=new Map(),lastJoke=new Map();
function nextJoke(group,first,count){
 let bag=jokeBags.get(group);
 if(!bag?.length){
  bag=Array.from({length:count},(_,i)=>i+first);
  for(let i=count-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1));
   [bag[i],bag[j]]=[bag[j],bag[i]];
  }
  if(count>1&&bag.at(-1)===lastJoke.get(group))
   [bag[0],bag[count-1]]=[bag[count-1],bag[0]];
  jokeBags.set(group,bag);
 }
 const i=bag.pop();lastJoke.set(group,i);return i;
}
function spareAir(){
 if(game.duel||down||transition||clock<voiceCool||elapsed<(game.jokeAt||0))return false;
 if(banterDue(4.9)||radioLeft>.3&&radioPriority>=2||sceneIndex<4&&sceneAt-elapsed<4.9)return false;
 if(castleRun()&&game.tourLine!==5&&4.75+11*(game.tourLine||0)-elapsed<4.9)return false;
 return game.guestAt-elapsed>4.9;
}
function tellJoke(clip){
 scriptedLine(clip,'SANTA');
 game.jokeAt=elapsed+8.4;
}
function reaction(group){
 if(!spareAir())return false;
 const start={hit:0,parcel:8,flight:16}[group];
 tellJoke(cast.midnight.patter72[nextJoke(group,start,8)]);return true;
}
function weaponCue(w){
 const k=p.kit;
 if(elapsed>=(k.soundAt||0)||w!==k.soundGun){
  fx.play('fx72_'+[0,9,1,2,3,5,6,8,4,7][w],.33,rand(.91,1.13));
  k.soundGun=w;k.soundAt=elapsed+rand(1.6,2.6);
 }
 if(!((game.heard||0)&(1<<w)))game.queuedGun={w,until:elapsed+5};
}
function spareBanter(){
 if(!spareAir())return;
 const cues=cast.midnight.quips72,shot=game.queuedGun;
 if(shot&&shot.until>=elapsed){
  game.heard=(game.heard||0)|(1<<shot.w);game.queuedGun=null;
  tellJoke(cues[shot.w]);return;
 }
 const local={26:[10,11],29:[12,13],32:[14],34:[15]}[stage];
 const i=game.localLine||0,chapter=routes[stage].chapter;
 if((chapter===16||chapter===17)&&i<2&&elapsed>=(i?21:7)){
  tellJoke(cast.midnight.towns[2+(chapter-16)*2+i]);game.localLine=i+1;return;
 }
 if(local&&i<local.length&&elapsed>=(i?21:5)){
  tellJoke(cues[local[i]]);game.localLine=i+1;
 }else if(elapsed>=(game.idleJoke||12)&&elapsed<bossAt-5){
  if(reaction('flight'))game.idleJoke=elapsed+20;
 }
}

// photos.js
// The original photographs are only opened from the separate album.
const sourceKeys=Object.keys(photos);
function photoCrop(img,x,y,w,h,pan=.5,focus=.5){
 const scale=Math.min(img.width/w,img.height/h);
 c.drawImage(img,Math.max(0,(img.width-w*scale)*pan),Math.max(0,(img.height-h*scale)*focus),
   Math.min(img.width,w*scale),Math.min(img.height,h*scale),x,y,w,h);
}
let splitView=false,albumIndex=0,albumReturn='home',comparison=-1,largePhoto,photoKey;
function album(from,index=0){
 splitView=false;albumIndex=clamp(0,sourceKeys.length-1,index);comparison=-1;albumReturn=from;
 change('album');focusIndex=albumIndex===sourceKeys.length-1?1:0;
}
function turnPhoto(by){
 const next=clamp(0,sourceKeys.length-1,albumIndex+by);
 if(next!==albumIndex){albumIndex=next;comparison=splitView?0:-1}
 focusIndex=by>0?0:1;menuAt=-1;
}
function sourceImage(key){
 // The album holds just the photograph being viewed. Do not decode all
 // full-size reference photos before the player can leave the title.
 if(photos[key].image)return art[photos[key].image];
 const name='loc_'+key;
 if(art[name])return art[name];
 if(key!==photoKey){
  photoKey=key;largePhoto=new Image();
  largePhoto.onload=()=>menuAt=-1;
  largePhoto.src=artPack[name];
 }
 return largePhoto.complete&&largePhoto.naturalWidth?largePhoto:null;
}
const newLocations=sourceKeys.findIndex(k=>photos[k].run);
function albumPanel(image,label,x,y,w,h,color){
 panel(x,y,w,h,'#0c1c2c',10);
 rect(x,y,4,38,color);
 textAt(label,x+17,y+19,17,color,'left',w-34,true);
 if(!image){textAt('LOADING IMAGE',x+w/2,y+h/2,18,ice,'center',w-20,true);return}
 const scale=Math.min((w-12)/image.width,(h-45)/image.height);
 const iw=image.width*scale,ih=image.height*scale;
 c.drawImage(image,x+(w-iw)/2,y+38+(h-38-ih)/2,iw,ih);
}
function albumTown(run){
 albumIndex=sourceKeys.findIndex(k=>photos[k].run===run&&photos[k].label.includes(run===31?'steeple':'Quin'));
 comparison=0;splitView=true;focusIndex=0;menuAt=-1;
}
function albumTrail(run){
 albumIndex=sourceKeys.findIndex(k=>photos[k].run===run&&(run!==38||k==='pubShoe'));
 comparison=0;splitView=true;focusIndex=0;menuAt=-1;
}
function albumView(){
 const key=sourceKeys[albumIndex],entry=photos[key];
 const related=Object.keys(references).filter(k=>references[k].includes(key));
 const paired=splitView&&related.length>0;
 const match=related[comparison];
 if(web&&!webLoader.albumAssets([entry.image||'loc_'+key,match,...(entry.image&&match?['gable','gables']:[])]))return;
 const scene=match&&(entry.image?muralPanel(entry.wall):match==='clydeSide'?tunnelPreview():art[match]);
 const photo=paired||!scene?sourceImage(key):null;
 const run=entry.run===2088?'2088':entry.run?'RUN '+entry.run:'';
 const caption=entry.trail?('MURAL '+(entry.wall+1)+' OF 30   /   '+entry.street.toUpperCase()):entry.run?run+'   /   '+routes[entry.run===2088?futureStage:entry.run-1].name.toUpperCase():entry.title;
 const artLabel=scene?'GAME ART   /   '+(match==='clydeSide'?'SIDE SCROLLER':match==='night1'?'TUNNEL STUDY':match.startsWith('map')?'OVERHEAD':entry.run?'LANDSCAPE':entry.label.toUpperCase())+
  (related.length>1?'   '+(comparison+1)+' OF '+related.length:''):'';
 rect(0,0,W,H,'#050e1b');
 if(paired){
  // Stack panoramic scenes. Tall maps can use the entire height.
  if(scene.width>scene.height*1.35&&(!photo||photo.width>photo.height)){
   albumPanel(photo,'PHOTOGRAPH',22,65,1000,333,mint);
   albumPanel(scene,artLabel,22,410,1000,333,amber);
  }else{
   const left=scene.width<scene.height?595:494;
   albumPanel(photo,'PHOTOGRAPH',22,65,left,678,mint);
   albumPanel(scene,artLabel,34+left,65,988-left,678,amber);
  }
 }else albumPanel(scene||photo,scene?artLabel:'PHOTOGRAPH',22,65,1000,678,scene?amber:mint);
 panel(1040,65,375,678,'#112537',20);rect(1040,65,375,5,amber);
 textAt('SKYFIRE   /   PHOTO ALBUM',1065,101,18,amber,'left',330,true);
 textAt(String(albumIndex+1).padStart(2,'0')+' / '+sourceKeys.length,1064,145,20,ice,'left',125,true);
 textAt(entry.label,1064,201,32,white,'left',321);
 textAt(entry.license==='Source terms'?'PHOTO SOURCE':'PHOTOGRAPHER',1065,250,15,ice,'left',317,true);
 textAt(entry.author,1065,278,21,white,'left',323);
 textAt(entry.license,1065,309,17,mint,'left',325,true);
 // Keep paging actions in fixed slots for keyboard and controller repeat.
 const nav=(by,y,label)=>{
  if(albumIndex===(by>0?sourceKeys.length-1:0))c.globalAlpha=.46;
  button(label,1062,y,328,54,()=>turnPhoto(by));
  c.globalAlpha=1;
 };
 nav(1,462,'NEXT');
 nav(-1,529,'PREVIOUS');
 if(related.length){
  button(paired?'SINGLE VIEW':'COMPARE',1062,333,328,48,()=>{
   splitView=!paired;comparison=splitView?Math.max(0,comparison):-1;
  });
  if(!paired||related.length>1){
   const last=comparison===related.length-1;
   button(!scene?'VIEW GAME ART':last?(paired?'FIRST ARTWORK':'VIEW PHOTO'):'NEXT ARTWORK',1062,390,328,49,()=>{
    comparison=last?(paired?0:-1):comparison+1;
   });
  }else textAt('PHOTO  +  GAME ART',1226,414,18,mint,'center',312,true);
 }else textAt('Photo album only',1064,408,21,ice,'left',328);
 button('SOURCE',1062,589,entry.licenseUrl===entry.url?328:155,50,()=>window.open(entry.url,'_blank','noopener,noreferrer'));
 if(entry.licenseUrl!==entry.url)
  button(entry.license==='Source terms'?'TERMS':'LICENCE',1228,589,162,50,()=>window.open(entry.licenseUrl,'_blank','noopener,noreferrer'));
 button('BACK',1062,659,328,55,()=>change(albumReturn));
 button(albumIndex<newLocations?'NEW LOCATIONS':'FIRST PHOTO',1202,121,188,45,()=>{
  if(albumIndex<newLocations){albumIndex=newLocations;splitView=true}
  else albumIndex=0;
  comparison=splitView?0:-1;focusIndex=0;menuAt=-1;
 });
 button('KIRKINTILLOCH',22,10,224,45,()=>albumTown(31));
 button('BISHOPBRIGGS',256,10,215,45,()=>albumTown(32));
 button('MURAL TRAIL',481,10,180,45,()=>albumTrail(37));
 button('PUB CRAWL',671,10,175,45,()=>albumTrail(38));
 if(entry.trail){
  textAt(entry.artist,862,32,18,amber,'left',292);
  button('TRAIL PAGE',1174,10,240,45,()=>window.open(entry.trail,'_blank','noopener,noreferrer'));
 }
 const note=({briggsDrome:'Marathon Man reconstructed',briggsQuins:'Pub exteriors reconstructed',briggsManor:'Period reconstruction',kirkyFort:'Imagined Roman fort',briggsTunnel:'Railway underbridge'})[match];
 if(note)textAt(note,1415,32,17,amber,'right',550,true);
 const i=scene&&!entry.run?flights.findIndex(row=>row.includes(match)):-1;
 textAt(i>=0?'GAME ART   /   '+routes[i].name.toUpperCase()+'   /   '+(routes[i].side?'SIDE VIEW':'OVERHEAD'):caption,522,775,17,ice,'center',964,true);
}

// specials.js
// Specials, bonus pickups and scripted set pieces have their own clock.
// Missed objectives repeat until the quota is met, even after the timer.
const jobDone=()=>!routes[stage].job||game.collected>=3;

const objectiveName=()=>routes[stage].objective||'';
const jobType=()=>routes[stage].job;
const jobKinds={
 paint:'CATCH',locks:'CATCH',triangle:'FLY THROUGH',calf:'RESCUE',keyring:'CATCH',exit7:'FOLLOW',casejob:'CATCH',gate:'SCAN',medic:'SUPPLIES',coaster:'LOOP',float:'CATCH',tunnel:'GATE',argos:'CATALOGUE',
 balloon:'SHOOT',ticket:'TICKET',vinyl:'RECORD',amp:'SHOOT',tape:'MIXTAPE'
};
const iceList=[
 ['10p MIX-UP','Aniseed balls, cola bottles and a loose filling.','boost'],
 ['QUENCHY CUP','Bit the bottom aff and shot it up my nose.','bru'],
 ['ICE POLE','Blue tongue. Red beard. What a state.','haggis'],
 ['99 FLAKE','Cost £4.50. The 99 must be the APR.','roll'],
 ['BOOZE','A half bottle. He’s put a Flake in it.','dram'],
 ['CIGARETTES','Twenty fags? I asked for twenty bags. Have the chips.','chips'],
 ['DRUGS','He offered me gear. I got a second-hand gearbox.','boost']
];
function initExtras(){
 Object.assign(game,{events:[],bottlesAt:2.8,vanAt:[2,5,8,10,13,17,secretStage].includes(stage)?8:Infinity,
  jobAt:1.7,jobSerial:0,extrasAt:4,job:jobType(),nextWise:14.6,flags:{},sweep:0});
}
function collectGlass(d){
 game.empties++;fx.play('glassfx',.68,rand(.93,1.07));
 if(classicRun()){p.bru=Math.max(p.bru,6);p.inv=Math.max(p.inv,1);p.kit.bru1901=Math.max(p.kit.bru1901||0,6)}
 burst(d.x,d.y,11,0,.51);
 note(d.x,d.y-35,classicRun()?'ORIGINAL BRU  +20p':'+20p  EMPTY','#fee080',true);
}
function settleReturn(){
 if(game.cleared||game.duel)return;
 game.cleared=true;
 game.refund=game.empties*20;game.bottleBonus=game.empties*250;
 score+=game.bottleBonus;
 if(!secret()){
  prefs.returned=(prefs.returned||0)+game.empties;
  if(!prefs.secret&&prefs.returned>=10){prefs.secret=true;game.discovered=true}
 }
 if(stage===lastStage)prefs.future=true;
 if(stage===futureStage)prefs.best2088=Math.max(prefs.best2088||0,score);
 if(classicRun())prefs.classic=Math.max(prefs.classic||0,score);
 save();
}
function glassSprite(d){
 const x=d.x,y=d.y,s=art.glass;
 light(x,y,53,0);circle(x,y,32,'#241004e8');circle(x,y,32,'#ffbb31',false,2);
 sprite('glass',x,y,Math.min(46,Math.round(59*s.width/s.height)),.14*sin(6*clock));
 panel(x-23,y+20,46,21,'#ffbe37',4);textAt('20p',x,y+30,17,navy,'center');
}
function addObjective(){
 const i=game.jobSerial++,key=game.job;
 const ring=['gate','coaster','tunnel','triangle'].includes(key);
 const u=side?[250,463,340,190,516,298][(i+stage)%6]:[593,955,490,826,325,1080][(i+stage)%6];
 // If the player missed a few, send the overtime wave down their lane.
 const base=elapsed>=bossAt?lane(p):u;
 const a={base,job:key,age:0,d:-65,i,ring,rate:side?324:196,dead:false};
 place(a,base,-65);
 if(['amp','balloon'].includes(key)){
  Object.assign(a,{type:key,objective:true,delay:0,hp:5,max:5,w:82,h:82,flash:0,index:i,bank:0,worth:0});
  enemies.push(a);
 }else game.events.push(a);
 game.jobAt=elapsed+(elapsed>=bossAt?2.65:key==='paint'?7.4:4.25);
}
function moveTarget(a,dt){
 a.d+=dt*a.rate;
 const u=a.base+(side?65:92)*sin(2.3*a.age+a.i);
 place(a,u,a.d);
 if(a.d>(side?W:H)+85)a.dead=true;
}
function clearTarget(a){
 if(a.job==='paint')paintBurst(a);
 a.dead=true;game.collected++;const points=game.collected<=3?900:450;score+=points;
 note(a.x,a.y-53,'+'+points+'  '+objectiveName(),mint,true);burst(a.x,a.y,25,6,.9);
 fx.play('pickup',.8,1.27);
 if(game.collected===3){
  p.blasts=Math.min(p.blasts+1,5);note(a.x,a.y-91,'JOB DONE   /   X +1',amber,true);
 }
}
function drawTarget(a){
 const {x,y,job}=a;light(x,y,68,0);
 if(job==='amp'){
  rect(x-38,y-45,76,90,'#030911');rect(x-34,y-41,68,82,'#3e4653');
  for(const v of [-21,18]){circle(x,y+v,19,'#090e18');circle(x,y+v,12+2*cos(clock*35),amber,false,3);circle(x,y+v,6,red)}
 }else{
  circle(x,y,42,'#c72819');circle(x,y,34,'#ffcd53');circle(x,y,23,'#bb2215');circle(x,y,11,'#fff3ae');
  circle(x-17,y-20,8,'#fff9b4a4');
 }
 chip('SHOOT',x,y-62,amber);
}
function takeVan(a){
 a.dead=true;const item=iceList[(stage+game.jobSerial+game.empties)%iceList.length];
 consume(item[2]);game.vanItem=item[0];score+=500;
 say('ICE CREAM VAN   /   '+item[0],item[1],3.5,'van',2);
 note(a.x,a.y-87,item[0],mint,true);
}
function specialWaves(){
 if([16,17,secretStage].includes(stage)){
  const e=spawn('nova','rush',side?380:710,-60,side?358:216,0,1,1);
  e.reload=.69;fx.play('novaSfx',.52);
 }
 if(stage===14||classicRun())spawn(classicRun()?'orangeBus':'bus','wave',side?518:514,-68,side?363:180,0,1,1);
 if(stage===2&&elapsed>11)spawn('stag','hunter',W*.48,-75,250,0,0,-1);
 game.extrasAt+=7.5;
}
function tickExtras(dt){
 if(game.duel)return;
 if(elapsed<bossAt-2&&elapsed>game.bottlesAt){
  const shift=(game.empties%2?1:-1)*(side?93:120);
  drop(side?W-34:clamp(91,W-91,p.x+shift),side?clamp(146,562,p.y+shift):104,'glass');
  game.bottlesAt+=classicRun()?3.15:5.82;
 }
 if(elapsed>=game.vanAt&&elapsed<bossAt-3){
  fx.play('icebell',.53);game.events.push({van:true,x:side?W+134:292,y:side?542:-88,age:0,dead:false});
  game.vanAt+=21;
 }
 if(game.job&&elapsed>=game.jobAt&&(elapsed<bossAt-3||!jobDone()))addObjective();
 if(elapsed>=game.extrasAt&&elapsed<bossAt-3)specialWaves();
 if(stage===6&&!p.spin)p.x=clamp(60,W-60,p.x+dt*123*sin(elapsed*1.7));
 if(stage===16||stage===17||classicRun())for(const e of enemies)if(e.type==='nova'&&e.d>0&&!e.dead){
  const r=350*((e.age*.85)%1);
  if(r>100&&Math.abs(Math.sqrt(dist2(e,p))-r)<13&&!p.spin)hurt();
 }
 for(const a of game.events){
  a.age+=dt;
  if(a.van){
   if(side)a.x-=dt*264;else a.y+=dt*141;
   if(dist2(a,p)<149**2)takeVan(a);
   if(a.x<-136||a.y>H+120)a.dead=true;
   continue;
  }
  a.d+=dt*a.rate;
  const bob=a.job==='locks'?68*sin(a.age*2.4+a.i):a.job==='coaster'?91*sin(a.age*2.1+a.i):a.job==='float'?86*sin(a.age*2.61+a.i):18*cos(a.age*3);
  place(a,a.base+bob,a.d);
  const dy=p.y-a.y;
  if(a.job==='triangle'?dy>=-102&&dy<=76&&abs(p.x-a.x)<(dy+102)*107/178:
     dist2(a,p)<(a.ring?102:92)**2)clearTarget(a);
  if(a.d>(side?W:H)+94)a.dead=true;
 }
 prune(game.events);
 if(stage===8&&!game.halfTime&&elapsed>16&&radioLeft<.3&&sceneIndex===2){
  game.halfTime=true;
  say('CLYDE 1   /   SUPERSCOREBOARD','“First time caller. I’ve supported both teams since I was a boy.”',3.65,'',3);
 }
 if(!fresh()&&stage!==8&&!boss&&elapsed>game.nextWise&&clock>voiceCool&&radioLeft<.22&&sceneAt-elapsed>3.55&&elapsed<bossAt-5){
  if(classicRun())throwback(game.nextWise<20?4:5);
  else bark([1,6,11,5,2,13,9,12,10,3][bossIndex()]??(stage%2?2:6));
  game.nextWise=elapsed+12;
 }
}
function drawBonus(a){
 const {x,y,job}=a;
 if(a.van){
  sprite('van',x,y,211);
  chip('ICE CREAM   /   FLY BY',x,y-91,mint);return;
 }
 if(job==='triangle'){
  const tri=[[0,-102],[107,76],[-107,76]];
  for(let i=0;i<3;i++){
   const [u,v]=tri[i],[m,n]=tri[(i+1)%3];
   line(x+u,y+v,x+m,y+n,'#5e2d09',14);
   line(x+u,y+v,x+m,y+n,amber,7);
   light(x+u,y+v,34,0);
  }
  chip('FLY THROUGH',x,y-121,amber);return;
 }
 if(a.ring){
  const hue=job==='gate'?cyan:job==='coaster'?'#ff6361':amber;
  circle(x,y,86,hue+'1e');circle(x,y,91,hue+'55',false,18);circle(x,y,89,hue,false,4);
  for(let i=0;i<14;i++){
   const f=clock*1.47+i*TAU/14;light(x+cos(f)*89,y+sin(f)*89,13,job==='gate'?3:0);
  }
  line(x-13,y-14,x+2,y,hue,4);line(x-13,y+14,x+2,y,hue,4);
  chip(jobKinds[job],x,y-103,hue);return;
 }
 light(x,y,63,6);circle(x,y,42,'#001722df');circle(x,y,43,mint,false,3);
 c.save();c.translate(x,y);c.rotate(.12*sin(clock*6));
 if(job==='paint')drawCan(a);
 if(job==='calf')sprite('coo',0,0,62);
 if(job==='casejob')sprite('case7',0,0,58);
 if(job==='locks'){circle(-16,-12,14,amber,false,8);line(-6,-2,21,25,amber,8);line(13,17,24,6,amber,6);line(4,8,15,-3,amber,6)}
 if(job==='keyring'){circle(-12,-11,13,amber,false,7);line(-4,-3,20,21,amber,7);line(14,15,23,6,amber,6)}
 if(job==='exit7'){rect(-33,-23,66,46,'#007647');line(-24,0,23,0,white,6);for(const s of [-1,1])line(7,s*16,23,0,white,6)}
 if(job==='argos')sprite('catalogue',0,0,85);
 if(job==='medic'){
  rect(-29,-22,58,44,'#c92331');rect(-24,-16,48,5,'#ff7063');
  rect(-4,-12,8,24,white);rect(-12,-4,24,8,white);
 }
 if(job==='float'){
  circle(0,0,25,'#ef5627',false,16);
  for(let i=0;i<4;i++){rect(-7,-33,14,16,white);c.rotate(TAU/4)}
 }
 if(job==='ticket'){
  rect(-33,-21,66,42,white);rect(-33,-21,66,9,'#ff8926');textAt('GLC',0,4,20,navy,'center');
 }
 if(job==='vinyl'){
  circle(0,0,34,'#151422');for(let i=0;i<6;i++)circle(0,0,19+i*2.5,'#676077',false,1);
  circle(0,0,13,'#ef3172');circle(0,0,3,white);
 }
 if(job==='tape'){
  rect(-34,-21,68,42,'#777b81');rect(-31,-19,62,23,'#fae473');rect(-26,7,52,9,'#18171e');
  for(const d of [-1,1]){circle(17*d,-6,8,navy);circle(17*d,-6,4,white)}
 }
 c.restore();chip(jobKinds[job],x,y-62,mint);
}
function drawExtras(){
 for(const a of game.events)drawBonus(a);
 for(const e of enemies)if(e.type==='nova'&&e.d>0&&!e.dead){
  const r=350*((e.age*.85)%1);
  circle(e.x,e.y,r,r>100?'#ff527dbb':'#ff96db66',false,4);
  circle(e.x,e.y,r*.94,'#f15dc752',false,8);
 }
}
let scanTexture;
function crtScreen(){
 if(!scanTexture){
  scanTexture=make(W,H);const g=scanTexture.getContext('2d');
  g.fillStyle='#07001738';for(let y=0;y<H;y+=4)g.fillRect(0,y,W,2);
  const vignette=g.createRadialGradient(720,405,230,720,405,816);
  vignette.addColorStop(0,'#06000a00');vignette.addColorStop(.8,'#00041120');vignette.addColorStop(1,'#130520d5');
  g.fillStyle=vignette;g.fillRect(0,0,W,H);
 }
 c.drawImage(scanTexture,0,0);rect(0,Math.floor(clock*167%H),W,4,'#cbfaff19');
 if(elapsed<2.3){
  c.save();c.globalAlpha=clamp(0,1,(2.3-elapsed)*2);
  const slide=clamp(0,1,elapsed*1.65);
  rect(0,0,W,H*(1-slide)/2,navy);rect(0,H*(1+slide)/2,W,H*(1-slide)/2,navy);
  textAt('GLASGOW   1995',723,351,72,'#f81b9e','center',900,true,7);
  textAt('GLASGOW   1995',718,348,72,'#94ffed','center',900,true,3);
  textAt('PLAY    ▶    SP    00:00:01',720,422,24,white,'center',780,true,4);
  c.restore();
 }
}

// main.js
let entryLevel=2,flankAt=0,bossDefeated=false,entryScore=0,runKills=0,runGifts=0,entryKills=0,entryGifts=0;
const scrollSpeed=()=>((side?377:289)+difficultyStep()*12)*(boss&&!boss.dead?.63:1);
function start(i=0,carry=false,retry=false,duel=false){
 if(web&&webLoader.route(i,()=>start(i,carry,retry,duel)))return;
 if(retry)duel=game.duel;
 const cp=retry?game.bossPoint:null;
 stage=i;side=routes[i].side;
 if(!carry&&!retry){score=runKills=runGifts=0}
 if(retry){score=entryScore;runKills=entryKills;runGifts=entryGifts}
 entryScore=score;entryKills=runKills;entryGifts=runGifts;
 const power=1;entryLevel=power;
 game={duel,empties:cp?.empties||0,collected:0,bottleBonus:0,refund:0,cleared:false,kills:0,gifts:0,lines:0,best:0,rescues:0,damage:0,hammer:0,};
 p={x:side?215:720,y:side?372:630,w:side?188:136,level:cp?.level||power,health:maxHP(),
  inv:1.55,bru:0,blasts:cp?Math.max(2,cp.blasts):3,spin:0,cd:0,shot:0,heat:0,glint:0,
  weapon:cp?.weapon??10,kit:{taxUsed:cp?.taxUsed||false},missile:0,bank:0,parcel:0,dx:0,dy:0};
 boss=null;bossDefeated=false;
 voiceCool=clock;enemies=[];allies=[];fire=[];drops=[];particles=[];notes=[];beams=[];stops=[];packages=[];
 sceneIndex=0;sceneAt=5.1;radioPriority=radioLeft=0;lineOffset=Math.floor(rand(0,20));
 historyLog=[];ripple=null;dispatch='';
 shake=wash=combo=chainTime=elapsed=down=transition=world=cursor=stopNumber=killCount=0;
 bossAt=routes[i].duration;waveAt=0;flankAt=.51;nextStop=.62;nextBonus=2.3;
 if(i===8&&!duel)game.derby={balls:[],goals:cp?.goals||0,kick:-1,cheer:-1,patterAt:12.9,quip:1};
 game.roarAt=Math.random()<(i===8?.82:.24)?rand(17,25):Infinity;
 initExtras();initIncidents();prepareLevel();change('play');
 if(cp){
  elapsed=bossAt;game.crowns=cp.crowns;score=cp.score;game.gifts=cp.gifts;game.rescues=cp.rescues;
  runKills+=cp.kills;game.kills=cp.kills;game.best=cp.best;
  nextStop=bossAt+1;nextBonus=elapsed+3;flagship();
 }else if(duel){
  elapsed=bossAt;game.gifts=targetCount;nextStop=bossAt+1;nextBonus=bossAt+2;
  p.level=4;flagship();
 }else{
  if(retry&&fresh()){sceneIndex=4;nightQuip(3,true,'new')}else introRoute();
 }
}
function pilot(dt){
 let x=+(keys.KeyD||keys.ArrowRight||false)-(keys.KeyA||keys.ArrowLeft||false);
 let y=+(keys.KeyS||keys.ArrowDown||false)-(keys.KeyW||keys.ArrowUp||false);
 if(aimX||aimY){x=aimX;y=aimY}
 const m=Math.max(1,Math.hypot(x,y));
 const speed=(p.spin>0?1.64:1)*(p.bru?1.07:1);
 let vx=x*847*speed/m,vy=y*704*speed/m;
 if(pointer&&!x&&!y){
  const u=pointer.x-p.x,v=pointer.y-p.y,k=Math.min(45,2080*speed/(Math.hypot(u,v)||1));
  vx=u*k;vy=v*k;
 }
 [vx,vy]=incidentVelocity(vx,vy,dt);
 p.dx=vx;p.dy=vy;
 p.y=clamp(109,side?612:H-73,p.y+vy*dt);
 p.x=clamp(side?94:60,W-(side?87:60),p.x+vx*dt);
 p.bank+=(clamp(-1,1,(side?vy:vx)/670)-p.bank)*Math.min(1,dt*17);
 for(const n of timers)p[n]=Math.max(0,p[n]-dt);
 p.shot=Math.max(0,p.shot-dt);
 arsenalTick(dt);
 if(fireHeld()&&p.shot<=0)salvo();
}
const timers=['cd','spin','inv','missile','heat','glint','bru','parcel'];
function damage(e,v,shot=null){
 if(e.dead||e.delay>0||e.big&&e.age<(e.entrance??1.23))return;
 e.hp-=v;e.flash=.99;enemyImpact(e,v,shot);
 if(e.hp>0)return;
 e.dead=true;
 if(e.objective){clearTarget(e);return}
 if(e.type==='pubZombie')stampPub(e);
 const points=Math.round(e.worth*multiplier());
 score+=points;game.kills++;runKills++;combo++;chainTime=2.65;
 game.best=Math.max(game.best,combo);
 if(combo%8===0&&combo%24!==0){const k=14+((game.streaks||0)+stage)%5;game.streaks=(game.streaks||0)+1;note(p.x,p.y-112,voiceLines[k-1],amber,true);bark(k)}
 if(combo%24===0){quip('chain');p.blasts=Math.min(5,p.blasts+1);note(p.x,p.y-78,'HAMMER +1','#ffcf69',true)}
 if(e.big){
  if(fresh()&&stage!==lastStage&&clock>=voiceCool)nightQuip(4,false,'new');
  bossDefeated=true;fire.length=beams.length=0;
  shake=13;wash=.22;fx.play('bomb',1.2,.89);detonate(e.x,e.y,2.7);
  for(const other of enemies)if(!other.dead){other.dead=true;burst(other.x,other.y,12,3,.6)}
  if(game.gifts<targetCount){
   nextStop=elapsed+.1;waveAt=elapsed+1;
   say('CONTROL','Airspace clear. Finish the drops, Santa. Hold the parcel trigger.',4);
  }
  return;
 }
 derbyGoal(e);
 detonate(e.x,e.y,e.heavy?1.09:.69);
 note(e.x,e.y,'+'+points);
 killCount++;
 if(killCount%14===4)drop(e.x,e.y,snacks[(stage*3+Math.floor(killCount/14)+2)%snacks.length]);
}
function drop(x,y,kind){drops.push({x:clamp(48,W-48,x),y:clamp(100,H-55,y),kind,age:0})}
function hurt(){
 if(p.inv>0||down||transition||ripple)return;
 p.health--;fx.play('fx72_'+(10+game.damage%2),.27,rand(.87,1.23));if(game.damage%2&&p.level>2)p.level--;p.inv=1.49;combo=chainTime=0;shake=9;wash=.21;game.damage++;
 detonate(p.x,p.y,.68);
 if(p.health<=0){
  if(fresh())nightQuip(2,true,'new');
  down=1.13;detonate(p.x,p.y,1.94);fx.play('bomb',.7,1.08);record();
 }else{
  note(p.x,p.y-53,'−1 ARMOUR','#ffceb3',true);
  if(!reaction('hit')&&(game.damage===1||game.damage%3===0)){if(!bark(game.damage===1?1:3))quip('hit')}
 }
}
function hits(e,x,y,r){
 const dx=(x-e.x)/(e.w*(e.big?.38:.42)+r),dy=(y-e.y)/(Math.min(e.h*.38,e.w*.64)+r);
 return dx*dx+dy*dy<1;
}
function tickGun(b,dt){
 b.life-=dt;b.age+=dt;
 const rocket=b.kind===2;
 if(rocket){
  if(b.age>1.54){b.dead=true;return}
  if(!b.target||b.target.dead||depth(b.target)>depth(b)+115){
   let distance=Infinity;b.target=null;
   for(const e of enemies){
    if(e.dead||e.delay>0||depth(e)<24||depth(e)>depth(b)+68)continue;
    const d=dist2(b,e);if(d<distance){distance=d;b.target=e}
   }
  }
  if(b.target){
   const a=Math.atan2(b.target.y-b.y,b.target.x-b.x),k=Math.min(1,dt*(10+Math.min(12,b.age*21)));
   b.vx+=(cos(a)*1007-b.vx)*k;b.vy+=(sin(a)*1007-b.vy)*k;
  }
  if(!reduced&&Math.floor(b.age*37)!==Math.floor((b.age-dt)*37))cloud(b.x,b.y,11,1);
 }
 b.x+=b.vx*dt;b.y+=b.vy*dt;
 if(b.y< -77||b.y>H+70||b.x<-60||b.x>W+60||b.life<=0){b.dead=true;return}
 for(const e of enemies){
  if(e.dead||e.delay>0||b.struck?.includes(e)||depth(e)<(side?87:74)||!hits(e,b.x,b.y,rocket?14:b.kind===3?13:6))continue;
  damage(e,b.damage*(e.big?1:clamp(.19,1,depth(e)/193)),b);
  impact(b,e);
  if(b.passes>1){
   (b.struck??=[]).push(e);b.passes--;
   burst(b.x,b.y,5,3,.55);continue;
  }
  b.dead=true;
  if(rocket)detonate(b.x,b.y,.39);
  else burst(b.x,b.y,3,b.kind===3?4:2,.46);
  return;
 }
}
function combat(dt){
 for(const e of enemies)if(!e.dead)tickFoe(e,dt);
 for(const b of allies)if(!b.dead)tickGun(b,dt);
 for(const e of enemies){
  if(e.dead||e.delay>0||depth(e)<0||e.big&&e.age<e.entrance)continue;
  if(e.hp<e.max*.33&&Math.random()<dt*17)cloud(e.x+rand(-.16,.16)*e.w,e.y-e.w*.14,e.w*.16,1);
  if(hits(e,p.x,p.y,12)){
   if(p.spin&&!e.rammed){e.rammed=true;damage(e,e.big?18:50)}
   else{if(e.type==='gull'&&!p.inv)nightQuip(13);hurt()}
  }else e.rammed=false;
 }
 for(const f of fire){
  f.life-=dt;f.x+=dt*f.vx;f.y+=dt*f.vy;
  if(ripple||f.life<=0||f.y>H+44||f.y<-105||f.x<-70||f.x>W+70){f.dead=true;continue}
  if(p.inv<=0&&dist2(f,p)<(f.r+14)**2){f.dead=true;hurt()}
 }
 for(const b of beams){
  b.t+=dt;if(!b.fixed){b.x=b.owner.x+b.dx;b.y=b.owner.y+b.dy}
  if(b.t>0&&b.t<=dt){if(b.fixed)fx.play('thunder',.52,1.16);else fx.play('rocket',1.5,.74);shake=4}
  const dx=p.x-b.x,dy=p.y-b.y;
  if(b.t>0&&dx*sin(b.a)+dy*cos(b.a)>0&&abs(dx*cos(b.a)-dy*sin(b.a))<29)hurt();
  if(b.t>.47||ripple||b.owner.dead)b.dead=true;
 }
 prune(enemies);prune(allies);prune(fire);prune(beams);
}
function advanceFX(dt){
 shake=Math.max(0,shake-dt*33);wash=Math.max(0,wash-dt*1.35);
 if(ripple&&(ripple.life-=dt)<=0)ripple=null;
 for(const a of particles){
  a.x+=a.vx*dt;a.y+=a.vy*dt;a.life-=dt;
  if(a.kind===0){a.vx*=1-dt*2.54;a.vy*=1-dt*2.54}
  if(a.life<=0)a.dead=true;
 }
 for(const n of notes){n.y-=dt*79;n.t-=dt;if(n.t<=0)n.dead=true}
 prune(particles);prune(notes);
}
function step(dt){
 clock+=dt;radioLeft-=dt;advanceFX(dt);
 if(down){if((down-=dt)<=0)change('lost');return}
 if(transition){
  if(boss&&transition>1&&Math.random()<dt*9)detonate(boss.x+rand(-96,96),boss.y+rand(-53,53),1.2);
  if((transition-=dt)<=0)change(!game.duel&&stage===lastStage?'won':'clear');return;
 }
 elapsed+=dt;world+=scrollSpeed()*dt;
 if(elapsed>=waveAt&&(elapsed<bossAt-1.6||bossDefeated)){
  const order=routes[stage].pattern;
  wave(order[cursor%order.length]);waveAt+=bossDefeated?2.7:muralRun()?2.4:1.55-.034*difficultyStep();
 }
 if(elapsed>=flankAt&&elapsed<bossAt-1.6){
  const dir=cursor%2?1:-1;
  for(let n=0;n<3;n++){
   const u=side?(dir>0?135+n*29:521-n*32):(dir>0?138+n*63:1300-n*63);
   spawn(n===2?(stage===8?'football':'pigeon'):lineup()[(cursor+2)%5],'flank',u,-56-n*103,(side?408:242)+11*difficultyStep(),0,n,dir);
  }
  flankAt+=muralRun()?5.2:2.4-difficultyStep()*.08;
 }
 if(elapsed>=bossAt&&!boss&&!bossDefeated){
  if(bossIndex()>=0){flagship()}else{bossDefeated=true;waveAt=elapsed+1.55}
 }
 if(elapsed>=nextBonus){
  const type=snacks[(Math.floor(nextBonus/5.65)+1+stage*4)%snacks.length];
  drop(side?W-58:clamp(120,W-120,p.x+(stage%2?124:-124)),side?clamp(140,560,p.y+80):104,type);
  nextBonus+=5.65;
 }
 if((chainTime-=dt)<=0)combo=0;
 incidentTick(dt);pilot(dt);routeStep(dt);pickupStep(dt);tickExtras(dt);combat(dt);fanTick(dt);bossDialogue();chatter();spareBanter();
 if(!down&&bossDefeated&&game.gifts>=targetCount&&jobDone()){

  transition=1.87;allies=[];fire=[];enemies=[];beams=[];runGifts+=game.gifts;
  score+=p.health*350+(game.duel?0:game.gifts*150);settleReturn();record();if(!game.duel&&!secret())prefs.unlocked=Math.max(prefs.unlocked,Math.min(lastStage,stage+1));save();
  if(!game.duel&&stage===lastStage){nightQuip(16,true);transition=4.6}
 }
}

// visuals.js
// Pre-scale the artwork once. During flight the world is a pair of source
// rectangles from a repeating canvas, never a full scene rebuilt per frame.

const spriteCache=new Map();
function make(w,h){const canvas=document.createElement('canvas');canvas.width=Math.round(w);canvas.height=Math.round(h);return canvas}
function scaled(name,w){
 const key=name+w;
 if(spriteCache.has(key))return spriteCache.get(key);
 const src=art[name],a=make(w,w*src.height/src.width),g=a.getContext('2d');
 g.imageSmoothingQuality='high';g.drawImage(src,0,0,a.width,a.height);
 spriteCache.set(key,a);return a;
}
function sprite(name,x,y,width,angle=0){
 const a=scaled(name,width);
 if(!angle){c.drawImage(a,Math.round(x-a.width/2),Math.round(y-a.height/2));return}
 c.save();c.translate(x,y);c.rotate(angle);c.drawImage(a,-a.width/2,-a.height/2);c.restore();
}
const flakes=Array.from({length:220},()=>({x:rand(0,W+80),y:rand(0,H+80),v:rand(.3,1.8)}));
function weather(title=false){
 const v=title?clock*39:world;
 c.save();
 for(let group=0;group<2;group++){
  c.beginPath();c.strokeStyle=group?'#b8e4ff75':'#d7f0ff52';c.lineWidth=group?1.9:1;
  for(let i=group;i<(reduced?76:205);i+=2){
   const f=flakes[i],d=f.v,dx=title?-5:side?-11:-1,dy=title?6:side?3:12;
   const x=(f.x+W+80-((title?clock*24:side?v*1.35:clock*35)*d)%(W+80))%(W+80);
   const y=(f.y+(side&&!title?clock*81:v*1.31)*d)%(H+80);
   c.moveTo(x,y);c.lineTo(x+dx*d,y+dy*d);
  }
  c.stroke();
 }
 c.restore();
}
function engine(x,y,size,redline){
 const s=size*(.87+.16*sin(clock*71));
 c.save();c.translate(x,y);if(side)c.rotate(Math.PI/2);
 c.globalCompositeOperation='lighter';
 light(0,s*.14,s*.68,redline?0:3,s*1.15);
 light(0,s*.18,s*.24,redline?1:3,s*1.24);
 c.fillStyle='#edfeff';c.beginPath();c.moveTo(-s*.089,-5);c.lineTo(0,s*.89);c.lineTo(s*.089,-5);c.fill();
 c.restore();
}
function drawPilot(){
 if(down)return;
 const x=p.x,y=p.y,rot=p.bank*(side?.125:.163);
 c.save();c.translate(x,y);c.rotate(rot);
 if(p.bru||p.spin||p.inv>.01){
  const color=p.bru?'#ffad38':'#76edff';
  c.globalAlpha=p.bru?.85:.58;circle(0,0,p.w*.55,color+'23');
  circle(0,0,p.w*.55,color,false,2);c.globalAlpha=1;
 }
 if(p.spin){
  const f=.24+.76*abs(cos(p.spin/.28*Math.PI));
  c.scale(side?1:f,side?f:1);
 }
 const length=p.spin?122:p.bru?90:57;
 if(side)engine(-p.w*.475,13,length,p.bru);
 else for(const d of [-1,1])engine(p.w*.132*d,p.w*.392,length,p.bru);
 if(p.inv>0&&!p.spin&&p.inv<1.38&&Math.floor(p.inv*14)%2)c.globalAlpha=.6;
 sprite(side?'side':'santa',0,0,p.w);
 c.globalAlpha=1;
 if(p.heat>0){
  c.globalCompositeOperation='lighter';
  c.globalAlpha=Math.min(1,p.heat*29);
  for(const d of [-1,1]){
   const gx=side?68:d*57,gy=side?d*12:-12;
   light(gx,gy,23,0);
   light(gx+(side?21:0),gy-(side?0:20),side?29:9,2,side?9:30);
  }
 }
 c.restore();
 // Centre of the forgiving 14px collision core.
 circle(x,y+5,5.6,'#001d2f');circle(x,y+5,3.8,'#ceffff');
}
function foe(e){
 if(e.dead||e.delay>0)return;
 const {x,y,w,type,bank}=e;
 const rot=type==='cone'?e.age*2.3:['orangeBus','bus','nova'].includes(type)?bank*.05:bank*(side?.14:.21);
 if(!side&&!reduced){
  c.globalAlpha=.32;c.fillStyle='#010204';c.beginPath();c.ellipse(x+15,y+23,w*.48,w*.23,rot,0,TAU);c.fill();c.globalAlpha=1;
 }
 if(e.spectral){light(x,y,w*.8,3);circle(x,y,w*.49,"#af8dff99",false,2)}
 if(e.objective){drawTarget(e);return}
 poseStart(e);
 if(type==='pubZombie')drawPubZombie(e,rot);
 else if(midnightTypes.includes(type)||e.big&&fresh())nightActor(e,rot);
 else if(e.big)bossArt(e);
 else if(!drawMob(e,rot))drawFootballEnemy(e,rot);
 c.save();c.globalCompositeOperation='lighter';
 if(e.flash>0){c.globalAlpha=e.flash*(e.big?.11:.36);light(x,y,w*.55,0)}
 c.restore();
 poseEnd(e);
 if(e.heavy&&e.hp<e.max){rect(x-w*.27,y-52,w*.54,4,'#29132c');rect(x-w*.27,y-52,w*.54*e.hp/e.max,4,'#ffa0de')}
}
function drawItem(d){
 if(d.kind==='glass'){glassSprite(d);return}
 const x=d.x,y=d.y,r=32+sin(clock*6)*2,bru=d.kind==='bru',roll=d.kind==='roll';
 const color=bru?'#ff9b24':roll?'#5affbf':'#8de6ff';
 light(x,y,58,bru?0:roll?6:3);circle(x,y,r,'#021226e0');circle(x,y,r,color,false,2.4);
 const icon=art[d.kind];
 sprite(d.kind,x,y,Math.min(51,Math.round(53*icon.width/icon.height)),sin(clock*4)*.11);
}
function marker(a){
 if(a.done||a.dead)return;
 const {x,y,kind}=a,d=rangeTo(a),hot=d<reach();
 const r=hot?45:39,col=hot?'#5bffce':'#ffce67';
 if(side){line(x,y+24,x,673,col+'a0',2);light(x,672,36,0,9)}
 if(!a.pending){
  c.save();c.translate(x,y);c.rotate(clock*1.6);c.strokeStyle=col;c.lineWidth=3;
  for(let j=0;j<4;j++){c.beginPath();c.arc(0,0,r+6,j*1.571,j*1.571+1.04);c.stroke()}
  c.restore();
  circle(x,y,r,'#03172de8');circle(x,y,r,col,false,1.7);
  if(kind==='gift')sprite('gift',x,y,47);
  else sprite(kind,x,y-3,kind==='pal'?60:kind==='elf'?36:65);
  if(hot){
   c.save();c.setLineDash([6,13]);c.lineDashOffset=-clock*97;
   line(p.x,p.y,x,y,'#8effd9a8',2);c.restore();
  }
  const msg=hot?(touch?'DROP':padMode?'A  /  DROP':'SPACE'):(kind==='pal'?'HOT MEAL':kind==='witness'?'WITNESSES':kind==='elf'?'RESCUE':'GIFT');
  chip(msg,x,y-67,col);
 }
}
function scene(){
 c.save();
 const j=prefs.shake?shake:0;
 if(j>0)c.translate(rand(-j,j),rand(-j,j));
 ground();if(stage!==9&&stage!==21&&stage!==24&&!(stage===26&&elapsed>13&&elapsed<34))weather();
 incidentBackground();
 drawExtras();
 for(const a of stops)marker(a);
 finishers();
 for(const e of enemies)foe(e);
 arsenalDraw();drawAllies();
 for(const a of packages){
  light(a.x,a.y,49,6);
  if(a.a.kind==='elf'){line(p.x,p.y,a.x,a.y,cyan,2);sprite('elf',a.x,a.y,40)}
  else sprite('gift',a.x,a.y,45,a.t*6.28);
 }
 effects();drawPilot();incidentFront();
 for(const d of drops)drawItem(d);
 drawHostile();
 for(const n of notes){
  c.globalAlpha=Math.min(1,3*n.t);textAt(n.text,n.x,n.y,n.big?28:20,n.col,'center',320,false,4);
 }
 c.restore();
 if(wash>0)rect(0,0,W,H,'rgba(255,131,69,'+wash+')');
}

// performance.js
// Boss-specific comic asides. Radio dialogue and its sound channel remain independent.
const bossAsides=[
 ['Mind the cone, ya wee vandal!', 'I’ll have yer sleigh up on bricks!', 'Stick a cone on ma grave.'],
 ['That’s ma good hump!', 'I’ll drag ye doon to the gift shop!', 'Tell them ye saw nothing.'],
 ['That was ma cousin! All six million of him!', 'I’m going straight up yer trouser leg!', 'Avenge me, weans!'],
 ['Stop filling me in!', 'I’ll swallow yer sleigh and charge ye parking!', 'Back on Monday. Same hole.'],
 ['That’s vintage! Bottled on Tuesday!', 'I’ll launch ye into the Gallowgate!', 'Mind and recycle me.'],
 ['That’s a load-bearing bit, ya tube!', 'One more and yer swimming hame!', 'Tell them I went straight.'],
 ['Those antlers were on finance!', 'I’ll mount yer arse above ma fireplace!', 'Two quid for the lot?'],
 ['Seven legs left to boot yer arse!', 'I’m wrapping ye in scaffolding!', 'Who’s painting me now?'],
 ['That’ll be a three quid booking fee.', 'I’ll put ye on the replacement bus!', 'Delayed. Indefinitely.'],
 ['That was ma only dry bit!', 'I’ll blow yer roof clean into Fife!', 'Sunny spells after lunch.'],
 ['I’ve just had that suit pressed!', 'I’ve dug ye a grave. Cracking view!', 'Put me back where ye found me.'],
 ['That’s coming aff yer day ticket!', 'Right. Yer walking tae Easterhouse!', 'Next stop… the scrapyard.'],
 ['That’s a whole wedding down the drain!', 'I’ll stick yer beard in the bottling line!', 'Last orders, troops.'],
 ['Oi! That trolley’s got ma pound in it!', 'Touch ma shopping and I’ll flatten ye!', 'Keep the bloody receipt.'],
 ['Ye dented ma brother!', 'We’ll tow ye tae Falkirk by the pants!', 'Get the wee tin of polish.'],
 ['I’m reporting ye for damaging the road!', 'I’ll take the whole square with me!', 'Repair due in twelve years.'],
 ['Meter’s still running, big man.', 'I’ll take ye via Aberdeen!', 'Cash only. Machine’s away.'],
 ['That was the bloody cup holder!', 'I’ll beam yer pants tae Milngavie!', 'Tell ma maw I met Santa.'],
 ['Mind the feathers, ya flying ham!', 'I’ll drop ye in the glen in yer vest!', 'I was only after a chip.'],
 ['That’s ma climbing hand, ya rocket!', 'I’ll freeze yer bells clean aff!', 'Stick me in a G and T.'],
 ['That crown’s a family heirloom!', 'I’ll hang yer bells from the battlements!', 'Leave the keys under the mat.']
];
const bossPaint=[0,3,5,1,6,5,0,1,0,3,4,0,0,5,3,1,3,4,0,3,5];
const reducedAction=matchMedia('(prefers-reduced-motion: reduce)').matches;
// A sample is 40 ms of RMS energy from the actual radio recording.
function vocal(e){
 const s=e?.speech;
 if(!s||clock<s.at||clock>=s.end||radioIcon!==e.type||radioLeft<=0)return 0;
 const a=(clock-s.at)*25,i=Math.floor(a),f=a-i;
 if(!s.levels)return .45+.32*sin(a*.95);
 const at=n=>parseInt(s.levels[n]||'0',16)/15;
 return at(i)*(1-f)+at(i+1)*f;
}
function retort(e,tier){
 const line=bossAsides[bossIndex()][tier];
 game.aside={line,tier,at:clock,duration:tier===2?1.8:2.65};
 historyLog.unshift(routes[stage].boss+'   /   '+line);
 if(historyLog.length>50)historyLog.pop();
}
function comicAside(){
 const a=game.aside;
 if(!a||down||clock-a.at>a.duration)return;
 const t=clock-a.at,death=a.tier===2;
 const w=Math.max(270,Math.min(600,a.line.length*12+49));
 const y=death&&transition?475:94;
 c.save();c.globalAlpha=clamp(0,1,Math.min(t*14,(a.duration-t)*6));
 c.translate(720,y);
 if(!reducedAction)c.translate(0,-12*Math.exp(-t*13)*cos(26*t));
 const color=death?amber:a.tier?red:cyan;
 panel(-w/2,0,w,48,'#041020f5',12);rect(-w/2,0,5,48,color);
 textAt(a.line,0,23,23,white,'center',w-30);
 c.restore();
}
function bossMeter(e){
 const amount=e.hp/e.max;
 const lag=Math.max(amount,(e.lag??amount)-Math.max(0,clock-(e.lagTime??clock)-.15)*.72);
 rect(450+535*amount,66,535*(lag-amount),5,'#ffdfa2');
 for(const f of [.7,.32])rect(449+535*f,64,3,9,navy);
}
function hitMotion(e){
 const a=clock-(e.struck??-99);
 return a<.55?sin(29*a)*Math.exp(-8.6*a)*(e.force||0):0;
}
function enemyImpact(e,value,shot){
 if(e.objective||value<=0)return;
 const before=(e.hp+value)/e.max;
 const tier=e.hp<=0?3:e.hp<=e.max*.32?2:e.hp<=e.max*.70?1:0;
 const changed=tier>(e.wounds||0);
 if(e.big){
  if(clock-(e.lagTime??-99)>.33){e.lag=before;e.lagTime=clock}
  if(changed)retort(e,tier-1);
 }
 if(changed)e.wounds=tier;
 if(!changed&&clock-(e.struck??-99)<.12)return;
 const dx=shot?.vx??e.x-p.x,dy=shot?.vy??e.y-p.y;
 const speed=Math.hypot(dx,dy)||1;
 e.struck=clock;e.pushX=dx/speed;e.pushY=dy/speed;
 e.force=e.big?(changed?1.55:.47):1;
 e.contactX=clamp(-e.w*.46,e.w*.46,(shot?.x??e.x-e.w*.27*e.pushX)-e.x);
 e.contactY=clamp(-e.h*.44,e.h*.44,(shot?.y??e.y-e.h*.24*e.pushY)-e.y);
 if(changed&&e.big){
  e.rattle=clock;
  fx.play('fx72_10',.35,.73+.13*tier);
  burst(e.x+e.contactX,e.y+e.contactY,15,bossPaint[bossIndex()],1.05);
 }
 if(tier===3){
  const falls=game.falls??=[];
  if(falls.length>=10)falls.shift();
  falls.push({x:e.x,y:e.y,type:e.type,w:e.w,h:e.h,big:e.big,at:clock,
   vx:e.pushX*(e.big?55:160),vy:e.pushY*105,color:e.big?bossPaint[bossIndex()]:0});
 }
}
// The timebase is simulation time. Recoil settles without moving a hitbox.
function poseStart(e){
 c.save();
 const recoil=hitMotion(e),amount=(reducedAction?.25:1)*recoil;
 const charge=e.big&&e.age>e.entrance?clamp(0,1,1-e.reload/.29):0;
 const twitch=e.big&&e.wounds>=2?.012*sin(23*e.age):0;
 const roll=(e.big?.048:.24)*amount*(e.contactX>0?-1:1);
 const shift=amount*Math.min(21,e.w*.16);
 c.translate(e.x+shift*(e.pushX||0),e.y+shift*(e.pushY||0));
 c.rotate(roll+twitch);
 const brace=(e.big?.045:.13)*amount+.035*charge;
 c.scale(1+brace,1-brace);
 c.translate(-e.x,-e.y);
}
function poseEnd(e){
 c.restore();
 const t=clock-(e.struck??-9),press=e.big&&e.age>e.entrance?clamp(0,1,1-e.reload/.34):0;
 const hue=e.big?bossPaint[bossIndex()]:0;
 if(press>0){
  // Pull motes inward just before a volley, away from hostile fire colours.
  const a=Math.atan2(p.y-e.y,p.x-e.x);
  const x=e.x+.26*e.w*cos(a),y=e.y+.22*e.h*sin(a);
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=press;
  for(let i=0;i<7;i++){
   const u=i*TAU/7+press*1.9,r=(1-press)*67+8;
   line(x+r*cos(u),y+r*sin(u),x+(r+12)*cos(u),y+(r+12)*sin(u),colors[hue],2.5);
  }
  light(x,y,press*55,hue);c.restore();
 }
 if(e.wounds&&e.big){
  // A sustained leak from each broken seal plus a short outward shock front.
  const age=clock-e.rattle;
  c.save();
  for(let j=0;j<e.wounds;j++){
   const x=e.x+e.w*(j?.176:-.155),y=e.y+e.h*(j?-.09:.18);
   for(let i=0;i<(reduced?3:7);i++){
    const u=(age*1.5+i*.31)%1,sz=8+u*32;
    c.globalAlpha=(1-u)*.63;
    c.drawImage(smoke,x-sz/2+13*sin(u*6+j),y-82*u-sz/2,sz,sz);
    c.globalAlpha=1-u;light(x+u*29*sin(11*i),y-45*u-10*i*u,5*(1-u),hue);
   }
   light(x,y,23+8*sin(28*age+j),1);
  }
  if(age<.38&&!reducedAction){
   c.globalAlpha=.77*(1-age/.38);
   circle(e.x,e.y,e.w*(.33+.9*age),colors[hue],false,6-12*age);
  }
  c.restore();
 }
 if(t<0||t>.22)return;
 const k=t/.22;
 c.save();c.translate(e.x+e.contactX,e.y+e.contactY);
 c.globalAlpha=1-k;c.globalCompositeOperation='lighter';
 light(0,0,(1-k)*(e.big?81:39),0);
 for(let j=0;j<(reduced?4:9);j++){
  const a=j*2.4+t*1.9,r=(e.big?105:56)*k*(.58+.37*sin(j*7));
  line(r*cos(a),r*sin(a)+47*k*k,(r+18*(1-k))*cos(a),(r+18*(1-k))*sin(a)+47*k*k,j%2?white:colors[hue],3-k*2);
 }
 c.restore();
}
// Radial fracture cells fly with separate angular velocities and gravity.
// Keep at most ten finishers, even when a whole wave dies on the same tick.
function finishers(){
 for(const f of game.falls||[]){
  const age=clock-f.at,duration=f.big?1.52:.42,u=age/duration;
  if(u<0||u>=1)continue;
  const count=f.big?(reduced?7:12):4;
  c.save();c.translate(f.x+f.vx*age,f.y+f.vy*age);
  c.globalAlpha=1-u*u;
  if(reducedAction){light(0,0,f.w*(.63-.4*u),f.color);c.restore();continue}
  const radius=Math.hypot(f.w,f.h)*.52;
  for(let j=0;j<count;j++){
   const a=TAU*j/count+.3,b=a+TAU/count,m=(a+b)/2;
   const r=f.w*u*(.62+.28*sin(3*j));
   c.save();c.translate(r*cos(m),r*sin(m)+age*(500*age-194));
   c.rotate(u*3.7*sin(9*j+2));c.scale(1-.42*u,1-.57*u);
   c.beginPath();c.moveTo(0,0);c.lineTo(radius*cos(a),radius*sin(a));
   c.lineTo(radius*1.5*cos(m),radius*1.5*sin(m));
   c.lineTo(radius*cos(b),radius*sin(b));c.closePath();c.clip();
   c.drawImage(art[f.type],-f.w/2,-f.h/2,f.w,f.h);
   if(f.big)line(0,0,.37*f.w*cos(a),.37*f.w*sin(a),colors[f.color],3);
   c.restore();
  }
  if(f.big){
   c.globalCompositeOperation='lighter';
   light(0,0,260*(1-u),f.color);
   light(0,0,620*(1-u),0,45*(1-u));
   for(let j=0;j<23;j++){
    const a=2.4*j,r=u*(270+170*sin(j*14));
    light(r*cos(a),r*sin(a)+230*u*u,13*(1-u),j%2?f.color:0);
   }
  }
  c.restore();
 }
}

// Radio portrait focus points [centre x, centre y, zoom] in source space.
const closeup={
 duke:[.606,.22,2.3],nessie:[.27,.23,1.95],queen:[.377,.39,1.83],
 hole:[.46,.56,1.45],ship:[.56,.55,1.81],squinty:[.52,.78,1.8],
 monarch:[.5,.43,1.94],spider:[.5,.48,1.83],tram:[.23,.44,1.84],
 weather:[.51,.426,2.1],undertaker:[.36,.294,2.45],fare:[.34,.54,1.36],
 brewbot:[.49,.46,1.49],bargain:[.57,.235,2.52],horse:[.225,.255,2.4],
 sink:[.52,.51,1.47],hover:[.38,.5,1.4],saucer:[.51,.37,1.43],
 eagle7:[.22,.52,2.23],iceking:[.255,.258,2.12],lord7:[.264,.22,2.68]
};
function livePortrait(e,x,y){
 const amp=vocal(e),[u,v,z]=closeup[e.type],pic=art[e.type],color=colors[bossPaint[bossIndex()]];
 const w=80*(z+.12*amp),h=w*pic.height/pic.width;
 c.save();c.translate(x,y);c.beginPath();c.rect(-41,-40,82,80);c.clip();
 rect(-41,-40,82,80,'#101932');light(0,0,67,bossPaint[bossIndex()]);
 c.save();c.translate(0,-4*amp);c.rotate(.037*sin(clock*8)+amp*.04);
 c.drawImage(pic,-u*w,-v*h,w,h);c.restore();
 for(let j=-40;j<41;j+=4)rect(-41,j,82,1,'#00091739');
 c.restore();
 for(let j=0;j<12;j++){
  const size=3+amp*(4+14*abs(sin(clock*19+j*1.3)));
  rect(x+739-j*6-(touch?156:0),y-24-size*.5,4,size,color);
 }
}
// Mechanisms, jets and creature articulations for the later missions.
function nightDetails(e,w,h,voice,kick){
 const t=e.age,key=e.type,tension=clamp(0,1,1-e.reload/.38);
 c.save();c.scale(w,h);c.translate(-.5,-.5);
 const lamp=(x,y,r,col)=>light(x,y,r,col,r*w/h);
 if(key==='saucer'){
  for(let i=0;i<18;i++){
   const a=t*4+TAU*i/18;
   if(sin(a)<0)continue;
   lamp(.5+.43*cos(a),.29-.108*cos(a)+.11*sin(a),.038+.024*voice,i%2?4:3);
  }
  lamp(.53,.425,.093+.1*(voice+kick),4);
 }else if(key==='sink'){
  // Individual enamel fangs close towards the centre in sequence.
  for(let i=0;i<19;i++){
   const a=i*TAU/19,q=.044+.037*voice+.022*sin(t*5+i)+.067*kick;
   c.save();c.translate(.52+.276*cos(a),.477+.205*sin(a));c.rotate(a);
   c.beginPath();c.moveTo(.02,-.018);c.lineTo(-q,.008);c.lineTo(.015,.016);c.closePath();
   c.fillStyle=i%3?'#c59a77':'#fddfbd';c.fill();c.restore();
  }
  lamp(.52,.48,.11+.07*voice,1);
 }else if(key==='fare'||key==='hover'){
  const headlights=key==='fare'?[[.102,.729],[.45,.714]]:[[.105,.256],[.478,.312]];
  for(const [x,y] of headlights)lamp(x,y,.07+.09*voice+.065*kick,0);
  for(let i=0;i<5;i++){
   const u=(t*2+.2*i)%1;
   c.globalAlpha=.62*(1-u);
   lamp(.82+u*.18,.71-u*.32,.04+.06*u,3);
  }
 }else if(key==='brewbot'){
  for(let j=0;j<6;j++){
   const u=(t*1.33+j/6)%1;
   c.globalAlpha=(1-u)*.75;
   c.drawImage(smoke,.565+.1*u*sin(j+t*3),.1-u*.29,.09+u*.11,.08+u*.13);
  }
  c.globalAlpha=1;
  const a=-2.7+1.8*tension+voice;
  circle(.486,.414,.062,'#180d05');circle(.486,.414,.056,'#edd19b');
  line(.486,.414,.486+.044*cos(a),.414+.044*sin(a),'#ad2110',.008);
 }else if(key==='iceking'||key==='lord7'||key==='undertaker'||key==='bargain'||key==='eagle7'){
  const [x,y]=closeup[key];
  if(voice>.06)lamp(x,y+.023,.031*voice,key==='iceking'?3:0);
  if(tension>0||kick>.1){
   const [ax,ay]=({iceking:[.762,.667],lord7:[.24,.737],undertaker:[.12,.86],bargain:[.341,.555],eagle7:[.26,.86]})[key];
   lamp(ax,ay,.15*(kick+tension),bossPaint[bossIndex()]);
  }
 }
 c.restore();
}


// foes.js
// Enemy rigs use the original transparent artwork. Each pivot and mask is in
// source-image coordinates. Only the finished poses are drawn during combat.
const drawMob=(()=>{
 const rigs=new Map();
 const riders={
  // shoulder, reaching arm, thrust ports [x,y,angle from horizontal], exhaust colour
  jet:[55,140,[-5,162,21,142,30,101,51,94,64,110,78,161,61,208,46,246,-5,246],[[303,166,1.2],[258,199,1.13]],1],
  justeat:[77,118,[-4,26,63,26,59,76,90,88,101,152,87,153,-4,137],[[334,164,1.1],[247,190,1.15]],0],
  deliveroo:[79,125,[-5,97,76,96,96,114,95,154,89,188,-5,204],[[319,163,1.13],[281,193,1.07]],3],
  uber:[96,129,[-4,52,68,53,93,102,110,100,113,165,88,167,-4,136],[[323,146,.32],[292,170,.27]],6]
 };
 const vehicle={
  // Axles are ellipses projected onto the side of the vehicle.
  bus:[[[248,266,9,22],[330,264,5,15]],[[16,253],[155,243]],1],
  orangeBus:[[[316,368,12,32],[438,348,7,23]],[[28,350],[174,352]],0],
  nova:[[[41,213,19,32],[236,225,24,35]],[[14,185]],4]
 };
 function polygon(g,pts){
  g.beginPath();g.moveTo(pts[0],pts[1]);
  for(let i=2;i<pts.length;i+=2)g.lineTo(pts[i],pts[i+1]);
  g.closePath();
 }
 function oval(g,x,y,rx,ry,color,stroke=0){
  g.beginPath();g.ellipse(x,y,rx,ry,0,0,TAU);
  if(stroke){g.strokeStyle=color;g.lineWidth=stroke;g.stroke()}
  else{g.fillStyle=color;g.fill()}
 }
 function glow(g,x,y,w,h,col){g.drawImage(lights[col],x-w,y-h,w*2,h*2)}
 function rig(type){
  if(!Object.hasOwn(riders,type)&&!Object.hasOwn(vehicle,type)&&
     !['midge','gull','pigeon','cone','trolley','stag'].includes(type))return null;
  const src=art[type],w=src.width,h=src.height,body=make(w,h),b=body.getContext('2d'),limbs=[];
  b.drawImage(src,0,0);
  let rate=2.4,frames=16,scale=1.06;
  function joint(x,y,mask,swing,phase=0,base=0,under=false){
   // Carve once. The pose builder rotates each rigid limb at its attachment.
   b.globalCompositeOperation='destination-out';
   polygon(b,mask);b.fill();
   limbs.push({x,y,mask,swing,phase,base,under});
  }
  function overlap(x,y,rx,ry){
   // Retain the covered side of a joint when the limbs pull apart.
   b.save();b.globalCompositeOperation='source-over';
   b.beginPath();b.ellipse(x,y,rx,ry,0,0,TAU);b.clip();b.drawImage(src,0,0);b.restore();
  }
  switch(type){
  case 'midge':
   rate=6.7;frames=10;scale=1.15;
   joint(139,142,[37,0,174,0,153,131,140,146,123,153,42,77],-.45,0,-.22,true);
   joint(202,149,[189,155,236,14,350,-3,348,99,213,166,194,161],.53,0,.29,true);
   break;
  case 'gull':
   rate=2.1;frames=20;
   joint(119,155,[-5,17,142,20,157,145,133,165,95,150,72,149,-5,107],-.27,0,-.05,true);
   joint(159,171,[121,170,157,134,175,58,243,-4,342,-4,346,143,231,199,170,191,138,187],.62,0,.34);
   joint(143,284,[12,270,82,271,111,262,160,271,244,290,252,363,15,364],.15,-1.25);
   overlap(142,174,44,28);
   break;
  case 'pigeon':
   rate=3.65;scale=1.14;
   joint(68,105,[-4,50,99,51,95,91,54,118,44,154,-3,146],-.37,0,-.16,true);
   joint(204,116,[171,96,182,19,276,-3,365,-4,364,158,255,193,224,148],.58,0,.34,true);
   joint(111,244,[26,213,97,211,121,236,103,308,23,306],.32,-1.3);
   overlap(206,122,38,37);overlap(86,94,18,18);
   break;
  case 'stag':
   rate=2;frames=20;scale=1;
   joint(183,429,[117,371,183,413,198,439,202,510,202,584,109,588],.32,0,0,true);
   joint(331,470,[317,444,371,443,351,500,308,549,279,643,175,645,207,556,299,472],.27,Math.PI);
   joint(439,485,[413,481,478,475,474,528,411,625,329,606,331,567,394,524],.23,-.85,0,true);
   joint(350,505,[314,502,379,497,373,551,321,556],.37,Math.PI-.85,0,true);
   overlap(182,402,40,54);overlap(336,451,47,42);overlap(437,478,40,36);overlap(350,497,27,17);
   break;
  case 'trolley':
   rate=3.2;scale=1.08;
   joint(143,64,[103,-3,154,-4,181,72,167,82,143,74],.16,-.2);
   joint(43,268,[12,262,58,268,49,336,7,333],.28);
   joint(111,286,[74,298,111,274,124,291,112,362,61,364],.32,-1.2);
   joint(265,255,[243,257,267,245,281,255,267,314,228,311],.25,1);
   overlap(143,65,24,26);
   break;
  case 'cone': rate=1.45;frames=12;break;
  default:
   if(Object.hasOwn(riders,type)){
    const [x,y,mask]=riders[type];rate=2.4;scale=1.15;
    joint(x,y,mask,type==='jet' ? .25 : .31);
    overlap(x,y,30,35);
    if(type==='jet'){
     joint(246,262,[211,271,232,244,259,232,324,343,317,365,278,359],.18,Math.PI);
     overlap(239,250,36,24);
    }else if(type==='deliveroo'){
     joint(168,264,[127,243,170,233,203,256,262,341,213,368,160,309,111,278],.22,Math.PI);
     overlap(157,246,45,33);
    }else{
     joint(267,277,[221,279,272,256,311,282,353,329,344,362,309,358],.2,Math.PI);
     overlap(251,265,36,25);
    }
   }else if(Object.hasOwn(vehicle,type)){
    rate=2.05;scale=1;
    if(type==='nova')joint(288,68,[261,-2,454,-3,448,47,377,85,278,77],.077,.4);
   }else return null;
  }
  return {type,src,w,h,body,limbs,rate,scale,frames,poses:[],count:0};
 }
 function wheel(g,x,y,rx,ry,p){
  g.save();g.translate(x,y);g.scale(rx/ry,1);g.rotate(p);
  oval(g,0,0,ry,ry,'#172336bc');
  oval(g,0,0,ry,ry,'#d6e2f0c7',ry*.1);
  for(let i=0;i<5;i++){
   g.rotate(TAU/5);g.fillStyle='#d2e1e7d7';
   g.fillRect(-ry*.11,ry*.18,ry*.22,ry*.72);
  }
  oval(g,0,0,ry*.29,ry*.29,'#f8ffff');
  g.restore();
 }
 function motor(g,type,p){
  const [wheels,lamps,color]=vehicle[type];
  for(const wheelPos of wheels)wheel(g,...wheelPos,-p*.6);
  const beat=(.5+.5*cos(p))**3;
  if(type==='nova'){
   // Bass cones throw in phase with the hatch and magenta underglow.
   for(const x of [319,372]){
    const r=x===319?15:20;
    oval(g,x,140,r+4*beat,25+6*beat,'#140e26b4');
    oval(g,x,140,r+4*beat,25+6*beat,'#fc95fb',3);
    glow(g,x,140,18+beat*21,33+beat*25,4);
   }
   glow(g,339,246,113,12+beat*17,4);
  }else{
   const orange=type==='orangeBus';
   glow(g,orange?103:102,orange?145:108,orange?69:53,12+8*beat,color);
   glow(g,orange?201:178,orange?350:241,11+beat*35,11+beat*24,1);
  }
  for(const [x,y] of lamps){
   glow(g,x,y,52+beat*15,27,color);
   glow(g,x-9,y,62,5,2);
  }
 }
 function exhaust(g,ports,col,p){
  const tints={0:'#ffac36',1:'#ff562b',3:'#07dfff',6:'#52fa93'};
  let phase=p;
  for(const [x,y,a] of ports){
   g.save();g.translate(x,y);g.rotate(a+.065*sin(phase*3));
   const length=115+22*sin(phase*3)+14*cos(phase*5);
   for(let i=0;i<2;i++){
    const reach=i?length*.71:length,r=i?9:17;
    const grad=g.createLinearGradient(0,0,reach,0);
    grad.addColorStop(0,'#ffffff');grad.addColorStop(.4,i?'#fffacb':tints[col]);grad.addColorStop(1,tints[col]+'00');
    polygon(g,[0,-r,reach*.36,-r*.7,reach*.26,-r*.48,reach,0,reach*.42,r*.43,reach*.49,r*.57,0,r]);
    g.fillStyle=grad;g.fill();
   }
   g.globalCompositeOperation='lighter';glow(g,12,0,60,37,col);
   g.restore();phase+=.93;
  }
 }
 function detail(g,type,p){
  const beat=.5+.5*sin(p);
  if(riders[type])exhaust(g,riders[type][3],riders[type][4],p);
  else if(vehicle[type])motor(g,type,p);
  else if(type==='stag'){
   for(const x of [248,344])glow(g,x,235,32+beat*21,17,1);
   for(const [x,y,t] of [[80,132,p],[521,121,p+2],[453,160,p+1],[206,174,p+3]]){
    glow(g,x,y,31+23*sin(t),23+14*sin(t),x<300?0:3);
   }
   // One visible breath per stride. The vapour expands as it clears the nose.
   g.save();g.globalCompositeOperation='screen';
   for(const d of [-1,1])for(let i=0;i<3;i++){
    const t=(p/TAU+i/3)%1;
    g.globalAlpha=.37*(1-t)*beat;
    glow(g,296+d*(15+t*83),276+36*t-27*t*t,25+74*t,16+61*t,3);
   }
   g.restore();
  }else if(type==='midge'){
   glow(g,141,218,70,44,5);
   const pulse=beat**4;
   glow(g,27,267,7+62*pulse,5+29*pulse,1);
   glow(g,182,278,67-60*pulse,35-30*pulse,1);
  }else if(type==='gull'){
   glow(g,76,180,19+beat*21,9,0);
  }else if(type==='pigeon'){
   glow(g,108,130,48,20,5);glow(g,59,151,21,15,5);
  }else if(type==='cone'){
   glow(g,34,12,30+beat*36,17+beat*20,1);
   g.save();g.globalCompositeOperation='source-atop';
   const x=215-260*(p/TAU),grad=g.createLinearGradient(x,0,x+62,0);
   grad.addColorStop(0,'#ffffff00');grad.addColorStop(.5,'#fffee7ad');grad.addColorStop(1,'#ffffff00');
   g.fillStyle=grad;g.fillRect(0,14,235,303);g.restore();
  }else if(type==='trolley'){
   glow(g,128+8*sin(p-.2),11,24+beat*22,16,1);glow(g,225,146,31,18,3);
   // The dragging caster throws sparks instead of a jetpack trail.
   g.save();g.globalCompositeOperation='lighter';
   const axle=257-10*sin(p+1);
   glow(g,axle,303,15+14*beat,11,1);
   for(let i=0;i<4;i++){
    const t=(p/TAU*2+i*.25)%1,x=axle+t*(43+10*i),y=302-(33+i*11)*t+47*t*t;
    g.globalAlpha=1-t;g.strokeStyle=i%2?'#ffe69d':'#ffb447';g.lineWidth=4;
    g.beginPath();g.moveTo(x,y);g.lineTo(x+11,y-4+8*t);g.stroke();
   }
   g.restore();
  }
 }
 function pose(r,frame){
  const {type,src,w,h,body,limbs,scale}=r,p=frame*TAU/r.frames;
  const factor=mob[type][0]*scale/w;
  const drive=vehicle[type];
  const widthScale=drive ? 1.4 : type==='stag' ? 1.12 : 1.76;
  const overscan=drive ? .2 : type==='midge' ? .67 : .41;
  const canvas=make(w*factor*widthScale,(h+w*overscan)*factor);
  const g=canvas.getContext('2d');
  g.imageSmoothingQuality='medium';
  g.translate(canvas.width/2,canvas.height/2);g.scale(factor,factor);g.translate(-w/2,-h/2);
  function articulate(j){
   g.save();g.translate(j.x,j.y);g.rotate(j.base+j.swing*sin(p+j.phase));g.translate(-j.x,-j.y);
   polygon(g,j.mask);g.clip();g.drawImage(src,0,0);g.restore();
  }
  for(const j of limbs)if(j.under)articulate(j);
  g.drawImage(body,0,0);
  for(const j of limbs)if(!j.under)articulate(j);
  // A deliberately narrow rim survives the dark city, the white pitch lights
  // and snow. Paint it once per cached cel without a per-enemy shadow blur.
  const mask=r.mask||(r.mask=make(canvas.width,canvas.height)),m=mask.getContext('2d');
  m.globalCompositeOperation='source-over';m.clearRect(0,0,mask.width,mask.height);
  m.drawImage(canvas,0,0);m.globalCompositeOperation='source-in';m.fillStyle='#cbf0ffdb';m.fillRect(0,0,mask.width,mask.height);
  g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='destination-over';
  g.drawImage(mask,0,-1);g.drawImage(mask,1,0);g.drawImage(mask,-1,0);
  if(type==='midge'||type==='pigeon'||type==='trolley'){
   g.globalAlpha=.47;g.drawImage(mask,0,-2);g.drawImage(mask,-2,-1);g.drawImage(mask,2,-1);g.globalAlpha=1;
  }
  m.fillStyle='#020817';m.fillRect(0,0,mask.width,mask.height);
  g.drawImage(mask,0,3);g.drawImage(mask,-2,1);g.drawImage(mask,2,1);
  g.restore();
  detail(g,type,p);
  r.poses[frame]=canvas;
  if(++r.count===r.frames){r.mask=null;r.body=null}
  return canvas;
 }
 return function drawMob(e,rot){
  const {type,x,y,w,age=0,index=0}=e;
  let r=rigs.get(type);
  if(r===undefined){
   r=rig(type);
   rigs.set(type,r);
  }
  if(!r)return false;
  if(type==='stag'&&age<1.55){
   c.save();c.setLineDash([14,10]);line(x,y,side?0:x,side?y:H,'#ff6f6eab',3);c.restore();
  }
  if(x<-w||x>W+w||y<-w||y>H+w)return true;
  const cycle=age*r.rate+index*.231+.052*hitMotion(e);
  const recoil=Math.exp(-13*(age-(e.shotPose??-99)));
  const f=Math.floor((cycle-Math.floor(cycle))*r.frames);
  const img=r.poses[f]||pose(r,f);
  const t=TAU*cycle,drive=vehicle[type],jet=riders[type];
  const bank=drive ? .016 : jet ? .075 : type==='cone' ? 0 : type==='stag' ? .05 : .076;
  const heave=drive?1.4:type==='stag'?5:2.5;
  c.save();c.translate(x,y-heave*cos(t*(drive?2:1)));c.rotate(rot+sin(t)*bank+recoil*(drive?.04:.14));
  c.drawImage(img,-img.width*.5,-img.height*.5);
  if(e.reload<.24&&e.d>50&&e.d<(side?W:H)*.89&&(drive||type==='midge'||type==='stag')){
   // Telegraph the existing volley by charging lamps, eyes or muzzles.
   const pts=drive?drive[1]:type==='midge'?[[27,267],[182,278]]:[[248,235],[344,235]];
   const size=w*r.scale/r.w;
   c.globalCompositeOperation='lighter';c.globalAlpha=clamp(0,1,1-e.reload/.24);
   for(const [a,b] of pts)light((a-r.w*.5)*size,(b-r.h*.5)*size,w*.24,5,w*.105);
  }
  c.restore();
  if(type==='midge'&&!reduced){
   c.save();c.globalAlpha=.71;
   for(let i=1;i<=3;i++){
    const orbit=age*7+i*TAU/3;
    c.drawImage(img,x+cos(orbit)*45-15,y+sin(orbit)*37-13,31,27);
   }
   c.restore();
  }
  return true;
 };
})();

// football.js
// The derby is a flight over the grounds. Every ball you shoot goes back
// towards goal. Referees, gloves and studs get separate movement and tells.
const derbyTypes=['football','refbot','boot','whistler','glove'];
const derbyNames=[
 [79,3.7,'Burst baw','Send it straight back into the net.'],
 [111,9,'VAR drone','Throws a yellow card in both directions.'],
 [99,5.2,'Studs up','Telegraphs its tackle with a red line.'],
 [91,6.1,'The whistle','Listen for a spreading fan of shots.'],
 [123,11,'Butterfingers','Dives across the six-yard box.']
];
derbyTypes.forEach((key,i)=>mob[key]=derbyNames[i]);
function derbyWave(){
 const j=cursor++,dir=j%2?1:-1,centre=clamp(335,W-335,p.x+dir*120);
 const send=(type,form,x,index,speed,delay)=>spawn(type,form,x,-58,speed,delay,index,dir);
 switch(j%6){
  case 0:case 3:
   for(let i=-2;i<=2;i++)send(i===0?'football':abs(i)===2?'boot':'football','wave',centre+i*148,i+2,286,abs(i)*.17);
   break;
  case 1:
   for(let i=0;i<3;i++)send(i===1?'whistler':'refbot','hold',330+i*390,i,266,i*.15);
   break;
  case 2:
   for(let i=0;i<4;i++)send(i===1?'glove':'football','cross',dir>0?180:1260,i,312,i*.24);
   break;
  case 4:
   send('boot','hunter',p.x,0,279,0);
   for(let i of [-1,1])send('glove','wave',centre+i*280,i+1,260,.19);
   break;
  default:
   for(let i=0;i<5;i++)send(i%2?'refbot':'football','split',i%2?90:1350,i,295,Math.floor(i/2)*.3);
 }
}
function derbyFire(e){
 if(e.type==='refbot'){
  for(const d of [-1,1]){
   enemyShot(e.x,e.y,Math.atan2(p.x-e.x,p.y-e.y)+d*.19,304,10);
   fire.at(-1).skin='card';
  }
 }else if(e.type==='whistler'){
  if(elapsed>(game.lastWhistle||0)+4){fx.play('referee',.22,1.16);game.lastWhistle=elapsed}
  volley(e.x,e.y,5,.29,272);
 }else if(e.type==='glove')volley(e.x,e.y,2,.27,305);
 else if(e.type==='boot'&&e.pattern!=='hunter'&&e.index%3===0)volley(e.x,e.y,1,0,280);
 e.flash=.5;e.reload=2.25;
}
function drawFootballEnemy(e,rot){
 const {type,x,y,w,age}=e;
 if(!derbyTypes.includes(type))return;
 c.save();
 c.translate(x,y);
 c.globalAlpha=.96;
 const z=age*6+e.index;
 const tint=type==='football'?3:type==='glove'?6:type==='boot'?5:0;
 c.globalCompositeOperation='lighter';c.globalAlpha=.49;
 light(0,0,w*.83,tint);c.globalAlpha=1;c.globalCompositeOperation='source-over';
 if(type==='football'){
  c.shadowColor='#041128';c.shadowBlur=reduced?0:5;
  sprite(type,0,0,w,age*5.3*e.dir);
 }else if(type==='glove'){
  const pic=scaled('glove',w),a=pic.width/2,b=pic.height/2;
  // Two cuffs pivot inward just before the keeper fires.
  for(const d of [-1,1]){
   c.save();c.translate(d*(.29*w+4+4*cos(z)),b*.7);
   c.rotate(d*(.09+.16*cos(z)));
   const left=d<0?0:a;
   c.drawImage(pic,left,0,a,2*b,left-a-d*.29*w,-1.7*b,a,2*b);
   c.restore();
  }
 }else if(type==='boot'){
  if(e.pattern==='hunter'&&age<1.55){
   c.save();c.setLineDash([16,8]);line(0,40,0,H-y,'#ff6a60cc',3);c.restore();
  }
  sprite(type,0,0,w,rot+.24*sin(z)+.6*e.flash);
  for(const d of [-1,1])line(d*12,-32,d*17,-52-8*cos(z),'#e5f8ffaa',2);
 }else if(type==='refbot'){
  for(const d of [-1,1])light(d<0?-18:13,39,12,3,20+sin(5*z)*8);
  sprite(type,0,0,w,rot+.11*sin(z));
  light(0,-w*.37,8+4*cos(z*2),5);
 }else{
  const q=(age*1.9)%1;
  c.globalAlpha=.7*(1-q);circle(0,0,w*(.34+.48*q),amber,false,3);c.globalAlpha=1;
  sprite(type,0,0,w,rot+.25*sin(z)+e.flash*.2);
 }
 c.restore();
}
function derbyGoal(e){
 const basket=game.derby;
 if(!basket||e.type!=='football'||e.y<0)return;
 basket.balls.push({x:e.x,y:e.y,t:0,curve:e.dir*rand(45,140)});
 if(clock>basket.kick){fx.play('leather',.53,rand(.91,1.12));basket.kick=clock+.17}
}
function crowdMoment(){
 const counts=game.derby;
 if(!counts)return;
 const i=++counts.goals;
 score+=250;
 if(i%3===0){
  score+=750;burst(720,143,25,6,1);
  note(720,186,'HAT-TRICK   +1,500',mint,true);
  if(clock>=counts.cheer){fx.play('roar',.31,1.07);counts.cheer=clock+4.5}
 }
}
function fanTick(dt){
 if(game.duel)return;
 const b=game.derby;
 if(b){
  for(const ball of b.balls)if((ball.t+=dt*1.74)>=1||bossDefeated&&game.gifts>=targetCount){
   ball.dead=true;
   const before=score;
   crowdMoment();
   // A ball can be in the air as the ship arrives. Bank it once on retry.
   if(boss&&!boss.dead&&game.bossPoint){
    game.bossPoint.score+=score-before;game.bossPoint.goals=b.goals;
   }
  }
  prune(b.balls);
  if(!boss&&elapsed>b.patterAt&&elapsed<bossAt-4&&radioLeft<.2&&(sceneAt-elapsed>3||sceneIndex>=4)){
   say('SANTA',cast.terrace[b.quip++%5],2.8,'',2);
   b.patterAt=elapsed+7.5;
  }
 }
 // A rare stand-wide roar. Nothing interrupts scripted dialogue.
 if(!boss&&elapsed>game.roarAt&&elapsed<bossAt-3&&radioLeft<.15&&clock>voiceCool){
  game.roarAt=Infinity;
  game.rally=1.6;
  fx.play('roar',.48);
  note(p.x,p.y-80,'FREEDOM!!!',cyan,true);
  burst(p.x,p.y,23,3,1.15);
 }
 game.rally=Math.max(0,(game.rally||0)-dt);
}
function derbyOverlay(){
 const b=game.derby;
 if(!b||boss&&!boss.dead||down||transition)return;
 const x=621,y=92;
 panel(x,y,198,52,'#061627e8',6);
 rect(x,y,7,52,'#4481fc');rect(x+190,y,7,47,'#29c779');
 textAt('GOALS   '+String(b.goals).padStart(2,'0'),720,109,20,white,'center',165,true);
 textAt('SHOOT THE BALL',720,131,14,amber,'center',178,true);
 rect(664,145,112,20,'#05162aa6');
 for(let i=0;i<=14;i++)line(664+i*8,145,664+i*8,165,'#f1ffff80',1);
 for(let i=0;i<=2;i++)line(664,150+i*7,776,150+i*7,'#f1ffff80',1);
 line(664,144,776,144,white,3);line(664,144,664,166,white,3);line(776,144,776,166,white,3);
 for(const a of b.balls){
  const t=a.t,arch=sin(Math.PI*t);
  const ax=a.x+(720-a.x)*t+a.curve*arch,ay=a.y+(142-a.y)*t;
  light(ax,ay,27,6);sprite('football',ax,ay,Math.round(43-20*t),t*13);
 }
}

// match.js
// Hampden five-a-side. Ball and player positions are in the same 1440 x 810
// units as the pitch art. The ball stays live off the boards between goals.
const football=(()=>{
 const L=173,R=1267,T=116,B=687,M=400,posts=50;
 const fixtures=[['Scotland','England'],['Rangers','Celtic'],['Celtic','Rangers']];
 const kits={
  Scotland:['#142e64','#ffffff','#fa4949','#77bdff'],
  England:['#f7fcff','#193152','#fafafa','#e2263f'],
  Rangers:['#1154ec','#ffffff','#182037','#f4445b'],
  Celtic:['#00a26d','#ffffff','#ffffff','#ffffff'],
  Keeper:['#ffbb1f','#503315','#ffc432','#322817'],
  AwayKeeper:['#ff4269','#2b1335','#ef2450','#ffbccb']
 };
 const span=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),sign=i=>1-2*i;
 let ft,anthem=null,fileURL='',label='',pickIssue=false;
 function unload(){
  if(anthem){anthem.onended=anthem.onerror=null;anthem.pause();anthem.removeAttribute('src');anthem.load()}
  if(fileURL)URL.revokeObjectURL(fileURL);
  anthem=null;fileURL=label='';pickIssue=false;
 }
 function selectFile(){
  const input=document.getElementById('anthemFile');
  input.onchange=()=>{
   const file=input.files?.[0];if(!file)return;
   unload();label=file.name;
   const a=anthem=new Audio();
   fileURL=URL.createObjectURL(file);
   a.onended=()=>{if(a===anthem&&singing())kickoff(0)};
   a.onerror=()=>{
    if(a!==anthem)return;
    unload();pickIssue=true;if(singing())kickoff(0);
   };
   a.src=fileURL;a.preload='auto';
  };
  input.value='';input.click();
 }
 function singing(){return mode==='pitch'&&ft?.phase==='anthem'}
 function sync(){
  if(!anthem)return;
  anthem.muted=!prefs.sound;anthem.volume=prefs.music/100;
  if(!singing()){anthem.pause();return}
  if(anthem.paused) {
   const el=anthem;
   el.play().catch(()=>{if(el===anthem&&singing()&&el.paused){pickIssue=true;kickoff(0)}});
  }
 }
 function fixture(i){
  ft={id:i,teams:fixtures[i],players:[],goals:[0,0],shots:[0,0],saves:[0,0],
   time:90,phase:i===0&&anthem&&!pickIssue&&prefs.sound&&prefs.music?'anthem':'live',after:0,
   cooldown:0,sprint:0,pass:0,tip:'',tipTime:0,arrow:0,ball:{},home:null,charge:1,rattle:0};
  formation(0);
  if(ft.phase==='anthem')anthem.currentTime=0;
  change('pitch');
  if(ft.phase==='live')kickoff(0);
 }
 function formation(side){
  ft.players=[];
  for(let team=0;team<2;team++){
   const d=sign(team);
   const spots=[[side===team?24:152,0],[221,-157],[239,157],[368,0],[521,0]];
   spots.forEach(([x,y],n)=>ft.players.push({team,n,x:720-d*x,y:M+y,dir:d,run:0,pace:0,
    face:team?Math.PI:0,dx:d,dy:0,stun:0,lunge:0,boot:0,number:[9,7,11,4,1][n],
    kit:n===4?(team?'AwayKeeper':'Keeper'):ft.teams[team]}));
  }
  ft.home=ft.players[0];
  ft.ball={x:720,y:M,vx:0,vy:0,spin:0,owner:ft.players[5*side],lock:.34,held:0,fly:0};
  ft.cooldown=ft.sprint=ft.pass=ft.rattle=0;ft.charge=1;
 }
 function caption(i,t=2.8){ft.tip=cast.terrace[i];ft.tipTime=t}
 function kickoff(side){
  ft.phase='live';formation(side);ft.arrow=2.2;
  if(anthem)anthem.pause();
  fx.update();fx.play('referee',.41);
  if(ft.time===90){caption(ft.id?0:5,3.5);fx.speech('v16')}
 }
 function pauseMatch(){if(mode==='pitch')change('pitchPause');else if(mode==='pitchPause')change('pitch')}
 function lobby(){change('football')}
 function controls(){
  let x=+(keys.KeyD||keys.ArrowRight||0)-(keys.KeyA||keys.ArrowLeft||0),
      y=+(keys.KeyS||keys.ArrowDown||0)-(keys.KeyW||keys.ArrowUp||0);
  if(pointer){x=(pointer.x-ft.home.x)/17;y=(pointer.y-ft.home.y)/17}
  if(aimX||aimY){x=aimX;y=aimY}
  const d=Math.max(1,Math.hypot(x,y));
  return [x/d,y/d];
 }
 function closest(team,target,except){
  let near=null,dist=Infinity;
  for(const a of ft.players)if(a.team===team&&a.n!==4&&a!==except){
   const d=span(a,target)+(a.stun>0?120:0);
   if(d<dist){dist=d;near=a}
  }
  return near;
 }
 function catchBall(a,lock=.23){
  const b=ft.ball;
  b.owner=a;b.vx=b.vy=0;b.lock=lock;b.held=0;b.fly=0;b.target=null;
  if(!a.team&&a.n!==4)ft.home=a;
 }
 function kick(a,x,y,speed,target=null){
  const b=ft.ball,dx=x-a.x,dy=y-a.y,v=Math.hypot(dx,dy)||1;
  b.x=clamp(L+1,R-1,a.x+dx*21/v);b.y=clamp(T+1,B-1,a.y+dy*21/v);
  b.vx=dx*speed/v;b.vy=dy*speed/v;b.owner=null;b.target=target;
  b.last=a;b.lock=.14;b.fly=0;a.boot=.21;a.face=Math.atan2(dy,dx);
  if(!target)ft.shots[a.team]++;
  else if(!a.team)ft.home=target;
  fx.play('leather',target?.37:.67,rand(.92,1.09));
 }
 function passTo(a,x,y){
  const clearance=a.n===4;
  const options=ft.players.filter(b=>a.team===b.team&&b.n!==4&&b!==a&&(!clearance||b.n!==3));
  const rating=b=>{
   const d=span(a,b)||1,projection=((b.x-a.x)*x+(b.y-a.y)*y)/d;
   return projection*290+Math.min(120,span(b,closest(1-a.team,b)))-abs(d-290)*.39;
  };
  const dest=options.sort((u,v)=>rating(v)-rating(u))[0];
  kick(a,dest.x,dest.y,clearance?823:713,dest);
 }
 function action(k){
  if(singing()){if(k!=='dash')kickoff(0);return}
  if(ft.phase!=='live')return;
  const a=ft.home,b=ft.ball,[x,y]=controls();
  if(k==='dash'){if(ft.charge>.27)ft.sprint=.54;return}
  if(k==='pass'){
   if(b.owner===a)passTo(a,x||(!y?1:0),y);
   else ft.home=closest(0,b,ft.home);
   return;
  }
  if(ft.cooldown>0||a.stun>0)return;
  if(!b.owner&&span(a,b)<39&&b.lock<=0)catchBall(a);
  if(b.owner===a){
   const aim=abs(y)>.22?Math.sign(y):ft.players[9].y>=M?-1:1;
   const miss=Math.max(0,940-a.x)*.085;
   kick(a,R+5,M+aim*39+rand(-miss,miss),913);
   ft.cooldown=.2;
  }else if(b.owner?.team!==0){
   const d=span(a,b)||1;
   a.dx=(b.x-a.x)/d;a.dy=(b.y-a.y)/d;
   a.lunge=.155;ft.cooldown=.73;
  }
 }
 function move(a,u,v,s,dt){
  const d=Math.hypot(u,v);
  a.pace=Math.min(1,d)*s/231;
  if(d>.05&&s>0){
   const q=s*dt/Math.max(1,d);
   a.x+=u*q;a.y+=v*q;
   a.run+=s*dt*.073;
   if(a.boot<=0)a.face=Math.atan2(v,u);
  }
  a.x=clamp(L+13,R-13,a.x);a.y=clamp(T+13,B-13,a.y);
 }
 function players(dt){
  const b=ft.ball,[x,y]=controls();
  const defenders=[closest(0,b),closest(1,b)];
  const run=(keys.ShiftLeft||keys.ShiftRight||ft.sprint>0||padMode&&pad.next)&&ft.charge>0;
  ft.charge=clamp(0,1,ft.charge+(run?-.46:.21)*dt);
  for(const a of ft.players){
   a.stun-=dt;a.boot-=dt;a.lunge-=dt;
   const d=a.dir,team=a.team,keeper=a.n===4,has=b.owner===a;
   if(a.stun>0){a.pace=0;continue}
   if(a===ft.home){
    if(a.lunge>0)move(a,a.dx,a.dy,460,dt);
    else move(a,x,y,(run?348:256)*(has?.91:1),dt);
    continue;
   }
   let tx,ty,s=team?183+12*prefs.level:187;
   if(keeper){
    const dist=abs(b.x-a.x);
    tx=720-d*(518+6*cos(clock*2));ty=clamp(M-41,M+41,M+(b.y-M)*.30);
    s=dist<200?122:162;
    if(has&&b.held>.56)passTo(a,d,(clock%2>1?1:-1)*.55);
   }else if(has){
    tx=team?L:R;ty=M+73*sin(clock*1.6);s=164+13*prefs.level;
    const range=abs(tx-a.x);
    if(range<297&&b.held>.22){
     const corner=ft.players[4].y>=M?-1:1;
     kick(a,tx,M+corner*36+rand(-16,16),725+prefs.level*54);
    }else if(b.held>.7&&span(a,defenders[0])<80&&ft.pass<0){
     passTo(a,-1,(a.y>M?-1:1)*.72);ft.pass=1.9;
    }
   }else if(b.target===a){
    tx=a.x;ty=a.y;
    if(span(b,a)<105){tx=b.x;ty=b.y}
   }else if(b.owner?.team!==team&&a===defenders[team]&&(!b.target||b.target.team!==team)){
    tx=b.x+.06*b.vx;ty=b.y+.06*b.vy;
   }else{
    const attack=b.owner?.team===team||b.target?.team===team;
    const lane=[0,-1,1,0][a.n];
    tx=720+d*(attack?[219,120,87,-195][a.n]:[65,-78,-103,-303][a.n])+(b.x-720)*.62;
    ty=M+lane*(attack?166:124)+(b.y-M)*.38+sin(clock*1.5+a.n*8)*27;
    tx=clamp(L+72,R-72,tx);
   }
   move(a,tx-a.x,ty-a.y,s,dt);
  }
  // Keep running players shoulder to shoulder, including down the boards.
  for(let i=0;i<10;i++)for(let j=0;j<i;j++){
   const a=ft.players[i],o=ft.players[j],r=span(a,o);
   if(r>=31||!r)continue;
   const f=(31-r)*.5/r,dx=(a.x-o.x)*f,dy=(a.y-o.y)*f;
   a.x+=dx;a.y+=dy;o.x-=dx;o.y-=dy;
  }
 }
 function goal(team){
  ft.goals[team]++;ft.phase='goal';ft.after=2.35;ft.scored=team;
  caption(team?7:6);fx.play('roar',.57,team?.96:1.06);
  fx.speech(team?'v18':['v15','v14','v17'][ft.goals[0]%3]);
 }
 function ball(dt){
  const b=ft.ball;
  b.lock-=dt;
  if(b.owner){
   const a=b.owner;b.held+=dt;
   b.x=clamp(L+2,R-2,a.x+24*cos(a.face));b.y=clamp(T+2,B-2,a.y+24*sin(a.face));
   b.spin+=dt*a.pace*12;
   if(b.lock>0||a.n===4)return;
   for(const v of ft.players){
    if(v.team===a.team||v.stun>0)continue;
    const near=span(b,v),strong=v.lunge>0||v.n===4;
    if(near<(strong?38:v===ft.home?19:15)||v.lunge>0&&span(a,v)<46){
     a.stun=strong?.42:.26;v.lunge=0;catchBall(v,.34);fx.play('leather',.23,1.15);break;
    }
   }
   return;
  }
  b.x+=b.vx*dt;b.y+=b.vy*dt;b.fly+=dt;b.spin+=b.vx*.023*dt;
  b.vx*=1-.63*dt;b.vy*=1-.63*dt;
  if(b.fly>.96)b.target=null;
  if(b.y<=T||b.y>=B){b.vy*=-.78;b.y=clamp(T+1,B-1,b.y)}
  if(b.x<=L||b.x>=R){
   const dy=abs(b.y-M);
   if(dy<posts-5){goal(b.x>720?0:1);return}
   if(dy<posts+9){ft.rattle=.29;caption(ft.id?2:11);fx.play('leather',.57,1.42)}
   b.vx*=-.76;b.x=clamp(L+1,R-1,b.x);b.target=null;
  }
  const speed=Math.hypot(b.vx,b.vy);
  for(const v of ft.players){
   if(v.stun>0||v===b.last&&b.lock>0)continue;
   if(b.last?.n===4&&b.fly<.22&&v!==b.target)continue;
   const keeper=v.n===4;
   if(span(b,v)>(keeper?22:v===b.target?31:speed>490?14:25))continue;
   if(keeper&&b.last?.team!==v.team&&speed>260){
    ft.saves[v.team]++;fx.play('leather',.36,.82);
    ft.tip=v.team?'What a save! Check his gloves for bloody magnets.':'I’m getting that keeper a bigger stocking.';
    ft.tipTime=1.85;
   }
   catchBall(v);return;
  }
 }
 function finish(){
  ft.phase='end';change('fulltime');fx.play('referee',.65,.88);
  ft.result=Math.sign(ft.goals[0]-ft.goals[1]);
  if(ft.result>0)fx.play('roar',.45);
  caption(ft.result===0?8:ft.result>0?9:10,999);
 }
 function step(dt){
  if(singing())return;
  clock+=dt;ft.tipTime-=dt;ft.arrow-=dt;
  if(ft.phase==='goal'){
   if((ft.after-=dt)<=0)kickoff(1-ft.scored);
   return;
  }
  if((ft.time-=dt)<=0){ft.time=0;finish();return}
  ft.sprint-=dt;ft.cooldown-=dt;ft.pass-=dt;ft.rattle-=dt;
  players(dt);ball(dt);
 }
 // Each footballer has two independently planted boots, a facing direction
 // and a follow-through. The cyan ring identifies the controlled player.
 function player(a){
  const [shirt,shorts,socks,trim]=kits[a.kit],sel=a===ft.home;
  const skin=['#df9868','#925137','#ffce99','#935a48','#c58460'][(a.n+3*a.team)%5];
  const head=['#2d1714','#1e1212','#a06333','#382520','#ebc683'][(a.n+a.team)%5];
  const keeper=a.n===4,ball=ft.ball.owner===a,phase=a.run;
  const stride=a.stun>0?0:Math.min(1,a.pace);
  const kick=Math.max(0,a.boot)/.21;
  c.save();c.translate(a.x,a.y);c.lineCap='round';
  c.save();c.scale(1,.7);circle(3,7,24,'#01130570');c.restore();
  if(sel){
   circle(0,0,27,'#00ecff3a');circle(0,0,26,navy,false,6);circle(0,0,26,cyan,false,3);
   const y=-36-2*sin(clock*6);
   c.beginPath();c.moveTo(-9,y-8);c.lineTo(0,y+3);c.lineTo(9,y-8);
   c.fillStyle=cyan;c.closePath();c.fill();
  }
  if(ball&&!sel)circle(0,0,23,amber,false,2.5);
  if(a.stun>0)c.rotate(-.5);
  c.rotate(a.face);
  for(const d of [-1,1]){
   const f=sin(phase)*stride*d,foot=-13+f*14+(d===1?(kick||+(a.lunge>0))*15:0);
   line(-2,6*d,foot,8*d,socks,8);
   line(-1,d*6,foot*.45,d*7,shorts,9);
   line(foot-2,8*d,foot+4,8*d,'#0f111e',7);
   line(foot+3,7*d,foot+5,7*d,trim,3);
   const hand=keeper?26:20,reach=keeper?10:4-13*f;
   line(0,d*9,reach,d*hand,'#102230',8);
   line(0,d*9,reach,d*hand,skin,6);
   circle(reach,hand*d,keeper?4:3,keeper?'#ffffed':skin);
   line(0,9*d,reach*.45,d*14,shirt,10);
   line(reach*.48-3,d*14,reach*.48+3,d*14,trim,2);
  }
  const shade=c.createLinearGradient(-10,0,9,0);
  shade.addColorStop(0,'#06101b');shade.addColorStop(.26,shirt);shade.addColorStop(1,shirt);
  line(-2,-7,-2,7,'#020c1e',20);line(-2,-7,-2,7,shade,17);
  line(-7,-8,-7,8,'#ffffff35',2);
  if(a.kit==='Celtic')for(const x of [-6,0,6])line(x,-11,x,11,trim,3.5);
  line(5,-9,5,9,trim,2);
  circle(7,0,8,'#251719');circle(9,0,7,skin);circle(13,0,3,skin);circle(6,0,7,head);
  circle(4,-2,5,'#ffffff1a');
  line(3,-4,6,-5,'#ffffff40',2.5);
  c.restore();
  if(!keeper)textAt(a.number+'',a.x,a.y+36,15,sel?cyan:white,'center',45,true,3);
 }
 function ground(){
  c.drawImage(art.hampdenPitch,0,0,W,H);
  if(!reduced)for(let i=0;i<29;i++){
   const x=(i*433.7)%W,y=i%2?35+i*1.7:780-i*2;
   const z=cos(clock*4+i*33.177);
   if(z>.84)light(x,y,(z-.84)*205,3);
  }
 }
 function pitch(){
  ground();
  for(const a of ft.players)player(a);
  const b=ft.ball;
  if(!b.owner){
   const q=Math.min(1,Math.hypot(b.vx,b.vy)/500);
   line(b.x,b.y,b.x-b.vx*.037,b.y-b.vy*.037,'#ffffff80',8*q+.01);
  }
  circle(b.x+3,b.y+5,12,'#000b1788');
  circle(b.x,b.y,12,'#ffed99');
  sprite('football',b.x,b.y,22,b.spin);
  if(ft.rattle>0)light(b.x,b.y,70,0);
  if(ft.arrow>0&&ft.phase==='live'){
   textAt('ATTACK',720,168,23,amber,'center',155,true,5);
   for(const x of [782,795]){line(x,159,x+9,168,amber,4);line(x,177,x+9,168,amber,4)}
  }
  panel(385,14,670,73,'#031226f7');
  const left=ft.teams[0];
  for(const i of [0,1]){
   rect(i?1043:385,14,10,59,kits[ft.teams[i]][0]);
   textAt(ft.teams[i].toUpperCase(),i?867:571,47,31,white,i?'left':'right',165);
   textAt(String(ft.goals[i]),i?827:613,47,39,amber,'center',58,true);
  }
  const sec=Math.ceil(ft.time);
  panel(653,25,134,46,'#163149',5);
  textAt(Math.floor(sec/60)+':'+('0'+sec%60).slice(-2),720,47,26,white,'center',120,true);
  panel(26,19,255,57,'#041423ee',8);
  textAt('HAMPDEN PARK',43,45,22,cyan,'left',230,true);
  if(mode!=='pitch')return;
  if(singing()){
   panel(290,615,860,130,'#031124f9');
   textAt('FLOWER OF SCOTLAND',334,658,35,white);
   textAt(label,334,702,19,ice,'left',448,true);
   button('KICK OFF',844,645,267,70,()=>kickoff(0),true);
  }else{
   const poss=b.owner===ft.home,help=padMode?['RT','A','RB']:touch?['','','']:['Z','X','SHIFT'];
   if(touch){
    const sx=stick?stick.x:101,sy=stick?stick.y:682;
    circle(sx,sy,67,'#031323a6');circle(sx,sy,64,ice,false,2);
    circle(sx+aimX*41,sy+aimY*41,24,cyan);
   }
   const x=touch?181:26;
   panel(x,709,700,82,'#031225ef',9);
   textAt(ft.tipTime>0?ft.tip:left+'    /    Attacking to the right',x+21,735,24,white,'left',652);
   textAt('SPRINT',x+21,770,16,cyan,'left',95,true);
   meter(x+111,766,160,6,ft.charge,cyan);
   textAt(touch?'DRAG TO MOVE':padMode?'LEFT STICK   /   MOVE':'WASD OR ARROWS    /    MOVE',x+673,767,17,ice,'right',380,true);
   const ctrls=[['dash','SPRINT',help[2]],['pass',poss?'PASS':'SWITCH',help[1]],['shoot',poss?'SHOOT':'TACKLE',help[0]]];
   ctrls.forEach(([key,s,k],i)=>{
    const bx=(touch?902:804)+i*(touch?171:204),bw=touch?163:193;
    const lit=region(bx,709,bw,82,()=>action(key));
    panel(bx,709,bw,82,lit?'#ffe5ad':i===2?amber:'#061427f2');
    textAt((k?k+'   ':'')+s,bx+bw/2,749,touch?26:21,lit||i===2?navy:white,'center',bw-14);
   });
   if(ft.phase==='goal'){
    const col=ft.scored?white:amber;
    panel(374,319,692,152,'#041326ee');rect(374,319,692,4,col);
    textAt('GOAL  /  '+ft.teams[ft.scored].toUpperCase(),720,371,55,col,'center',653);
    textAt(ft.goals.join('  –  '),720,433,42,white,'center',451,true);
   }
  }
  icon('sound',1323,48,mute);icon('pause',1391,48,pauseMatch);
 }
 function hub(){
  ground();rect(0,0,W,H,'#00091783');
  panel(146,82,1148,646,'#051325f7',24);rect(146,82,1148,4,amber);
  textAt('HAMPDEN PARK     /     24 DEC     /     FIVE-A-SIDE',203,142,21,cyan,'left',905,true);
  textAt('THE CHRISTMAS CUP',197,207,61,white);
  textAt('One match. Ninety seconds. The ref’s got a bus tae catch.',201,269,27,ice);
  sprite('football',1175,198,137,sin(clock)*.18);
  const labels=['SCOTLAND v ENGLAND','RANGERS v CELTIC','CELTIC v RANGERS'];
  for(let i=0;i<3;i++){
   const y=317+i*85;
   button(labels[i],202,y,510,73,()=>fixture(i),i===0);
   const cols=kits[fixtures[i][0]];
   if(i)rect(202,y,9,73,cols[0]);
  }
  textAt('YOU PLAY AS THE FIRST TEAM',770,333,23,amber,'left',453,true);
  const cards=touch?['Drag to move. Tap SHOOT or TACKLE.','PASS switches player when defending.','Tap SPRINT for a burst of pace.']:
    padMode?['Left stick to move. RT shoots or tackles.','A passes or switches player. RB sprints.','Aim high or low as you shoot.']:
    ['Arrows or WASD to move. Shift to sprint.','Z shoots or tackles. X passes or switches.','Aim up or down as you shoot.'];
  cards.forEach((s,i)=>textAt(s,770,381+33*i,24,white,'left',466));
  textAt('FLOWER OF SCOTLAND',770,504,18,cyan,'left',453,true);
  textAt(pickIssue?'Couldn’t play that file. Choose another.':label||'Add your own live audio for Scotland’s walkout.',770,537,21,ice,'left',472);
  button('DERBY FLIGHT',202,606,308,68,()=>start(8));
  button('BACK',527,606,185,68,home);
  button(label?'CHANGE AUDIO':'LOAD ANTHEM',770,606,label?264:467,68,selectFile);
  if(label)button('REMOVE',1049,606,188,68,unload);
  icon('sound',1323,48,mute);if(document.fullscreenEnabled)icon('full',1391,48,fullscreen);
 }
 function renderMatch(){
  if(mode==='football')return hub();
  pitch();
  if(mode==='pitch')return;
  const end=mode==='fulltime';
  rect(0,0,W,H,'#000a1688');
  panel(270,158,900,493,'#041224f5',20);rect(270,158,900,4,amber);
  textAt('HAMPDEN PARK    /    '+(end?'FULL TIME':'PAUSED'),720,216,22,cyan,'center',799,true);
  textAt(ft.teams[0]+'   '+ft.goals.join(' – ')+'   '+ft.teams[1],720,294,60,white,'center',811);
  for(let i=0;i<2;i++){
   const key=i?'saves':'shots',y=367+i*43;
   textAt(key.toUpperCase(),720,y,21,ice,'center',214,true);
   textAt(ft[key][0]+'',505,y,28,white,'center');
   textAt(ft[key][1]+'',935,y,28,white,'center');
  }
  textAt(end?ft.tip:'Attack the right goal. Aim up or down to pick a corner.',720,483,27,amber,'center',791);
  button(end?'REMATCH':'RESUME',326,546,287,67,end?()=>fixture(ft.id):pauseMatch,true);
  button('FIXTURES',631,546,235,67,lobby);
  button('HOME',884,546,230,67,home);
 }
 return {get state(){return ft},lobby,fixture,step,action,pause:pauseMatch,render:renderMatch,sync,singing};
})();

// scenery.js
// Each flight uses a fixed strip of game artwork in order of approach.
// Only camera coordinates move. The photograph collection lives in the album.
const flights=[
 ['roofs','strathMap'],['science','museum'],['hospital'],
 ['clyde','cluthaQuay'],['gardenMap','valley'],['festival'],
 ['pool'],['west','byresRow'],['stadia','ibroxMap','hampdenMap'],
 ['underground','tunnel'],['corners','enochMap'],['quay','midnight'],
 ['barras','gallowgateMap'],['carnival','hall'],['stations','streetMap','busMap'],
 ['crossing','firth'],['gigs','corners'],['clubs','subclub'],
 ['hayMap','capital'],['byresRow','storm'],...routes.slice(20).map(r=>{
  if(r.index===secretStage)return ['old95','savoy95'];
  return r.chapter===11||r.chapter>=15?[...new Set(r.icons)]:[r.sky];
 })
];
const waterfront=new Set([1,3,11,15]);
let terrain,levelArt=-1,skyLength,viewStart,travel,drift,quayside,beacons;
function makeQuay(){
 const a=make(770,176),g=a.getContext('2d');
 // Cast-iron parapet and passing lamps are in front of the river, well
 // below the player's collision lane. This plane follows the drop beacons.
 g.fillStyle='#041021';g.fillRect(0,139,770,37);
 for(let x=0;x<770;x+=35){
  g.fillStyle='#06111c';g.fillRect(x,102,6,40);
  g.fillStyle='#506780';g.fillRect(x,105,1,32);
 }
 for(const y of [98,124,137]){
  g.fillStyle='#060d18';g.fillRect(0,y,770,7);
  g.fillStyle=y===98?'#a8c3da':'#42617f';g.fillRect(0,y,770,2);
 }
 g.fillStyle='#051121';g.fillRect(105,37,8,113);g.fillRect(99,108,20,43);
 g.fillStyle='#567796';g.fillRect(105,33,2,73);
 g.fillStyle='#051121';g.beginPath();g.moveTo(94,17);g.lineTo(109,4);g.lineTo(124,17);g.lineTo(117,42);g.lineTo(101,42);g.fill();
 g.fillStyle='#ffce8b';g.fillRect(102,19,14,17);g.fillStyle='#fffbe1';g.fillRect(106,19,5,17);
 g.drawImage(lights[0],54,-28,110,110);
 for(let i=0;i<22;i++)g.drawImage(lights[[1,0,5,6][i%4]],i*35-1,93,11,11);
 return a;
}
function joinStreet(g,y){
 // An elevated railway connects block edges. A snow-capped girder
 // shields the junction, with two rails, ties and sodium lamps.
 const shadow=g.createLinearGradient(0,y-50,0,y+65);
 shadow.addColorStop(0,'#02081400');shadow.addColorStop(.55,'#020814d6');shadow.addColorStop(1,'#02081400');
 g.fillStyle=shadow;g.fillRect(0,y-50,W,115);
 for(const [off,h,col] of [[-24,48,'#06111e'],[-21,42,'#344560'],[-17,34,'#172233'],[-21,2,'#a5b6c2'],[19,2,'#798496']]){
  g.fillStyle=col;g.fillRect(0,y+off,W,h);
 }
 g.fillStyle='#354050';for(let j=0;j<W;j+=8)g.fillRect(j,y-11,4,22);
 g.fillStyle='#9399a2';for(const j of [-7,6])g.fillRect(0,y+j,W,1.4);
 for(let j=25;j<W;j+=135)g.drawImage(lights[0],j-19,y+2,38,38);
}
// Heights measured from the illustrated quays, kerbs and platforms.
// Preserve each building's proportions, adjusting the camera height only.
const baseLine={science:665,museum:564,clyde:571,cluthaQuay:599,west:667,byresRow:724,
 underground:706,tunnel:683,quay:552,midnight:611,carnival:655,hall:696,
 crossing:550,firth:547,clubs:729,subclub:686,storm:646,old95:649,savoy95:731};
function drawBlock(g,name,x,dim,baseline){
 const src=art[name];
 if(!side){g.drawImage(src,0,x,W,dim);return}
 const delta=baseline-(baseLine[name]||baseline);
 g.drawImage(src,x,delta,dim,H);
 if(!delta)return;
 // Extend only the very top of the sky or the bottom of the reflections.
 const y=delta>0?delta:H+delta;
 g.save();g.translate(x,y);g.scale(1,-1);
 g.drawImage(src,0,delta>0?0:-H,dim,H);g.restore();
}
function prepareLevel(){
 if(levelArt===stage)return;
 // Release the previous large backing stores before allocating a new panorama.
 if(terrain)terrain.width=1;
 for(const strip of nightStrips)strip.sheet.width=1;
 for(const panel of wallCache.values())panel.width=1;
 terrain=null;nightStrips=[];wallCache.clear();
 if(fresh()){prepareNight();levelArt=stage;return}
 const order=flights[stage],names=side?order:[...order].reverse();
 const edge=side?114:36;
 const {sheet,length,lengths}=buildStrip(names,edge);
 terrain=sheet;skyLength=length;
 const w=terrain.width,h=terrain.height,g=terrain.getContext('2d');
 // Find warm pools of light in the painted scene for tiny, geographically
 // fixed points of animation. Read back a thumbnail only at mission load.
 const thumb=make(w/16,h/16),tg=thumb.getContext('2d');
 tg.imageSmoothingQuality='high';tg.drawImage(terrain,0,0,thumb.width,thumb.height);
 const pixels=tg.getImageData(0,0,thumb.width,thumb.height).data;
 beacons=[];
 for(let i=0;i<pixels.length;i+=4){
  if(pixels[i]<174||pixels[i+1]<77||pixels[i+2]>pixels[i]*.85||((i*683)%127)>23)continue;
  const x=(i/4%thumb.width+.5)*w/thumb.width,y=(Math.floor(i/4/thumb.width)+.5)*h/thumb.height;
  beacons.push({x,y,id:i});
 }
 g.fillStyle=side?'#04112442':'#040f2065';g.fillRect(0,0,w,h);
 // Within one run reach the chosen skyline before the boss arrives.
 // A practice duel and a checkpoint spawn at exactly the same position.
 viewStart=side?Math.round((lengths[0]-W)/2):skyLength-Math.round((lengths.at(-1)+H)/2);
 travel=skyLength;
 if(side&&[1,11,13,15,17,19,secretStage].includes(stage))travel=skyLength-(lengths.at(-1)+lengths[0])/2+edge;
 if(!side&&names.length===1)travel*=2;
 if(!side&&[4,18].includes(stage))travel+=skyLength*.5;
 drift=travel/routes[stage].duration;
 if(!quayside)quayside=makeQuay();
 levelArt=stage;
}
function travelAt(t){
 if(t<=bossAt)return t*drift;
 // In a fight the pilot holds position relative to the target. Continue
 // to glide past the far shore instead of lapping it during the entrance.
 const u=t-bossAt;
 return travel+drift*(side?.29:.45)*(1-Math.exp(-u/8))*8;
}
const wrapScene=q=>(q%skyLength+skyLength)%skyLength;
function ground(){
 if(fresh())return nightGround();
 const distance=travelAt(elapsed);
 const shift=wrapScene(Math.floor(viewStart+(side?distance:-distance)));
 paintStrip(terrain,skyLength,shift);
 if(!reduced){
  c.save();c.globalCompositeOperation='lighter';
  for(const f of beacons){
   const x=side?wrapScene(f.x-shift+30)-30:f.x,y=side?f.y:wrapScene(f.y-shift+30)-30;
   if(x>W+30||y>H+30)continue;
   c.globalAlpha=.16+.12*sin(clock*2.5+f.id);
   light(x,y,15+(f.id%9),0);
  }
  c.restore();
 }
 if(stage===5)festivalTrain(shift);
 if(stage===15&&(!boss||!boss.age)&&bossAt-elapsed<12)approachBridge(720+(bossAt-elapsed)*127);
 if(waterfront.has(stage)||stage===5){
  const offset=Math.floor(world%quayside.width);
  for(let x=-offset;x<W;x+=quayside.width)c.drawImage(quayside,x,H-quayside.height);
 }
}

// Follow the illuminated left-hand loop in the 1988 painting. The lead
// carriage slows at the crown and the remaining cars follow the same rail.
function festivalTrain(shift){
 const lap=clock%6.7;
 if(lap>3.7)return;
 for(let j=0;j<6;j++){
  const t=(lap-j*.052)/3.42;
  if(t<0||t>1)continue;
  const a=Math.PI/2-(t+.057*sin(t*TAU))*TAU;
  const h=130+10*sin(a),y=266+141*sin(a);
  const x=wrapScene(560+h*cos(a)-shift+30)-30;
  c.save();c.translate(x,y);c.rotate(Math.atan2(-141*cos(a),h*sin(a)));
  c.globalAlpha=clamp(0,.93,Math.min(t,1-t)*22);
  rect(-9,-11,18,13,'#420c13');rect(-9,-8,18,7,'#be2e1e');
  rect(-8,-11,16,2,'#ffbe83');rect(-7,1,4,3,'#171322');rect(4,1,4,3,'#171322');
  light(6,-6,j?6:21,j?1:0);
  c.restore();
 }
}

function buildStrip(names,edge,draw=drawBlock){
 // Border matching happens once per mission. The camera never interpolates
 // between frames. Widths are integral so the two wrap blits meet exactly.

 const baseline=Math.round(names.reduce((n,k)=>n+(baseLine[k]||0),0)/names.length);
 const lengths=names.map(name=>{
  const src=art[name];
  return side?Math.max(W+edge,Math.round(src.width*H/src.height)):Math.round(src.height*W/src.width);
 });
 const skyLength=lengths.reduce((total,d)=>total+d-edge,0);
 const w=side?skyLength:W,h=side?H:skyLength;
 const terrain=make(w,h);const g=terrain.getContext('2d',{alpha:false});
 g.imageSmoothingQuality='high';
 let origin=0;
 for(let i=0;i<names.length;i++){
  const dim=lengths[i];
  draw(g,names[i],origin,dim,baseline);
  origin+=dim-edge;
 }
 origin=0;
 const tail=make(side?edge:W,side?H:edge),ctx=tail.getContext('2d');
 const ramp=ctx.createLinearGradient(0,0,side?edge:0,side?0:edge);
 ramp.addColorStop(0,'#000');ramp.addColorStop(1,'#0000');
 for(let i=0;i<names.length;i++){
  const prev=(i+names.length-1)%names.length;
  const dim=lengths[prev];
  ctx.globalCompositeOperation='source-over';ctx.imageSmoothingQuality='high';
  draw(ctx,names[prev],edge-dim,dim,baseline);
  ctx.globalCompositeOperation='destination-in';ctx.fillStyle=ramp;ctx.fillRect(0,0,tail.width,tail.height);
  g.drawImage(tail,side?origin:0,side?0:origin);
  if(stage===9){
   // Tiled station wall to tunnel, divided by a solid cast-iron pier.
   const at=origin+edge/2;
   g.fillStyle='#091117';g.fillRect(at-49,0,98,H);
   for(const dx of [-43,-29,28,41]){
    g.fillStyle='#263640';g.fillRect(at+dx,0,4,H);
    g.fillStyle='#7c7566';g.fillRect(at+dx,0,1,H);
    for(let y=0;y<H;y+=33){g.fillStyle='#a6a190';g.fillRect(at+dx-1,y,3,4)}
   }
   g.drawImage(lights[0],at-32,185,64,64);
  }
  if(!side&&!fresh()){
   joinStreet(g,origin+edge/2);
   if(i===0)joinStreet(g,skyLength+edge/2);
  }
  origin+=lengths[i]-edge;
 }
 return {sheet:terrain,length:skyLength,lengths};
}
function paintStrip(terrain,skyLength,shift){
 if(side){
  const a=Math.min(W,skyLength-shift);
  c.drawImage(terrain,shift,0,a,H,0,0,a,H);
  if(a<W)c.drawImage(terrain,0,0,W-a,H,a,0,W-a,H);
 }else{
  const a=Math.min(H,skyLength-shift);
  c.drawImage(terrain,0,shift,W,a,0,0,W,a);
  if(a<H)c.drawImage(terrain,0,0,W,H-a,0,a,W,H-a);
 }
}

// clyde.js
// Cross-section of the Clyde road tunnel. Each shaft integrates scattered light
// through the near and far halves of a conical volume. Only the two coloured
// light maps are generated at load time. They follow the fittings as we move.
let clydeBeams;
const clydeZone=t=>Math.min(4,Math.max(0,Math.floor(flightDistance(1,t)/(cruise[1]*bossAt/5))));
function shaftMap(rgb){
 const w=224,h=272,pic=make(w,h),g=pic.getContext('2d'),img=g.createImageData(w,h);
 for(let j=0;j<h;j++){
  const y=j/h,radius=.075+.907*y,attenuation=1/(.38+y*1.72);
  for(let i=0;i<w;i++){
   const x=(2*i+1)/w-1,s=x/radius;
   if(abs(s)>=1)continue;
   const depth=radius*Math.sqrt(1-s*s);
   let scatter=0;
   for(let k=0;k<10;k++){
    const z=(k+.5)/5-1;
    const distance=s*s+(1-s*s)*z*z;
    // Soft collimator edge and a slight ribbed-glass pattern in the rays.
    const falloff=(1-distance)**1.6;
    const density=1+.14*cos(21*s+z)+.075*sin(47*s+z*1.7);
    scatter+=falloff*density;
   }
   const a=(j*w+i)*4;
   img.data[a]=rgb[0];img.data[a+1]=rgb[1];img.data[a+2]=rgb[2];
   img.data[a+3]=Math.round(60*scatter*depth*attenuation*attenuation*(1-.4*y));
  }
 }
 g.putImageData(img,0,0);return pic;
}
function tunnelLights(d,preview=false){
 const travel=Math.floor(d),gap=472;
 if(!clydeBeams)clydeBeams=[shaftMap([255,185,93]),shaftMap([107,209,255])];
 rect(0,0,W,H,'#020d2491');
 // Signs are bolted to the tiles at evenly spaced intervals.
 const pitch=cruise[1]*routes[21].duration/10;
 for(let i=Math.floor(travel/pitch);i*pitch<travel+W+130;i++){
  const x=Math.round((i+.5)*pitch-travel);
  const zone=Math.min(4,i>>1);
  panel(x-137,299,274,67,'#e1f4e4',5);rect(x-133,303,266,59,'#05624f');
  textAt(routes[21].locations[zone].toUpperCase(),x-22,331,20,white,'center',192,true);
  line(x+88,331,x+117,331,white,5);
  for(const s of [-1,1])line(x+104,331+s*13,x+117,331,white,5);
 }
 for(let n=Math.floor((travel-435)/gap);n*gap<travel+W+335;n++){
  const x=n*gap+165-travel,y=128,cool=+(n%3===1),lamp=cool?3:0;
  const skew=n%2?.16:-.115,foot=x+524*skew;
  if(x< -365||x>W+365)continue;
  for(const off of [-34,34])line(x+off,0,x+off,y,'#080f18',6);
  panel(x-55,y-21,110,22,'#03091a',6);rect(x-46,y-16,92,4,'#455259');
  c.save();c.globalCompositeOperation='lighter';
  c.globalAlpha=(reduced||reducedAction) ? .58 : .95;
  c.save();c.translate(x,y);c.transform(1,0,skew,1,0,0);
  c.drawImage(clydeBeams[cool],-240,0,480,532);c.restore();
  light(x,y,169,lamp,102);light(foot,663,194,lamp,21);
  c.globalAlpha*=.44;light(foot,726,59,lamp,115);
  // Flecks of mist only show up where they catch the lamp.
  if(!preview&&!reduced&&!reducedAction){
   for(let m=0;m<29;m++){
    const height=30+((m*131+n*59+elapsed*19)%486+486)%486;
    const dx=sin(n*17+m*63.47+elapsed*.27)*(.18*height+9);
    circle(x+height*skew+dx,y+height,m%4===0?1.8:1,cool?'#bdf4ff':'#ffe2a6');
   }
  }
  c.restore();rect(x-40,y-5,80,9,cool?'#b8efff':'#ffe9bc');
  rect(x-35,y-3,70,4,white);
 }
 // Guard lights in a nearer plane pass faster than the wall.
 for(let x=-Math.floor(d*1.46%184);x<W+42;x+=184){
  rect(x,H-55,114,6,'#e5eff89c');light(x,H-45,31,1,15);rect(x-7,H-48,14,6,'#ff6937');
 }
}
function tunnelHeadlamps(){
 c.save();c.globalCompositeOperation='lighter';
 for(const e of enemies){
  if(e.dead||e.delay>0||!['nova','bus','fare'].includes(e.type))continue;
  const x=e.x-e.w*.42,y=e.y+e.h*.21;
  c.save();c.translate(x,y);c.rotate(Math.PI*.48);c.globalAlpha=e.warn?.68:.39;
  c.drawImage(clydeBeams[e.warn?0:1],-80,0,160,385);light(0,0,42,e.warn?0:3);
  c.restore();
 }
 c.restore();
}

// Capture the same light pass for the album before the menu clears the field.
let clydePhoto;
function tunnelPreview(){
 if(clydePhoto)return clydePhoto;
 clydePhoto=make(W,H);
 c.save();c.drawImage(art.clydeSide,0,0,W,H);
 tunnelLights(0,true);c.restore();
 clydePhoto.getContext('2d').drawImage(field,0,0,W,H);
 return clydePhoto;
}

// motion.js
// World units per simulation second. The boss approach eases down to a
// cruising speed, so practice and checkpoint restarts share the same view.
const cruise=[108,306,132,177,149,112,202,275,134,219,173,123,164,101,188,112,151,160];
let nightStrips=[];
function flightDistance(n,t){
 const u=Math.max(0,t-bossAt);
 if(n===11&&u>0)return cruise[n]*(bossAt+u*.04+2.4*(1-Math.exp(-u*.4)));
 return cruise[n]*(t-.42*(u-1+Math.exp(-u)));
}
function fitScenery(g,key,x,len){
 const img=art[key];
 if(!side){g.drawImage(img,0,x,W,len);return}
 const h=Math.ceil(len*img.height/img.width);
 g.drawImage(img,x,Math.round((H-h)*.5),len,h);
}
function prepareNight(){
 const n=routes[stage].chapter;
 if(n===18){
  cruise[n]=W*(muralStops.length-1)/(routes[stage].duration-2);
  return;
 }
 const panels=n===6?[['map6'],['map21']]:
  n===11||n>=16?[flights[stage]]:
  n===9?[routes[stage].icons]:
  n===15?routes[stage].icons.map(key=>[key]):
  [[side?routes[stage].sky:'map'+n]];
 nightStrips=panels.map(names=>buildStrip(names,side?148:86,fitScenery));
 // Centre the last town landmark for the final drop, or City Chambers during the boss entrance.
 if(n===11||n>=16){
  const s=nightStrips[0];
  cruise[n]=(s.length-(s.lengths[0]+s.lengths.at(-1))/2+148)/(routes[stage].duration+(n===11?1.3:-2.4));
 }
 if(!quayside)quayside=makeQuay();
}
function flyStrip(i,d){
 const {sheet,length,lengths}=nightStrips[i];
 const start=side?(lengths[0]-W)/2:(length-H)/2;
 const shift=Math.floor(start+(side?d:-d));
 paintStrip(sheet,length,(shift%length+length)%length);
}
// Select the landmark that will be centred as the delivery reaches Santa.
function villageBlock(t,chapter=9){
 const strip=nightStrips[0];
 let x=(flightDistance(chapter,t)+strip.lengths[0]/2)%strip.length;
 for(let i=0;i<strip.lengths.length;i++){
  x-=strip.lengths[i]-148;
  if(x<0)return i;
 }
 return 0;
}
function nightFlight(n){
 const t=elapsed,d=flightDistance(n,t);
 if(n===18){paintStreet(d);return}
 let index=0,offset=0;
 if(n===6)index=+(t>=13&&t<34);
 if(n===15){
  index=game.duel?4:castleIndex();
  // Let the castle pass the middle of the frame during its delivery.
  offset=cruise[n]*(t<bossAt?index*11+5:bossAt);
 }
 const last=game.view;
 if(!last||last.index!==index||last.offset!==offset){
  game.view={index,offset,at:t,prev:last&&{index:last.index,offset:last.offset}};
 }
 const {at,prev}=game.view;
 if(prev&&t-at<.85){
  flyStrip(prev.index,d-prev.offset);
  c.save();c.globalAlpha=.5-.5*cos(Math.PI*(t-at)/.85);
  flyStrip(index,d-offset);c.restore();
 }else flyStrip(index,d-offset);
 if(n===1){tunnelLights(d);return}
 rect(0,0,W,H,side?'#03112642':'#03112656');
 if(side)nearScenery(n,d);
 else if(!reduced&&n===7){
  const x=585;
  for(let y=(d%267)-267;y<H+28;y+=267){
   for(const u of [x,W-x])light(u,y,25,3,48);
  }
 }
}
function nearScenery(n,d){
 // Keep the Leisuredrome entrance and its Marathon Man unobstructed.
 if(n===17||n===11)return;
 // Pass close to the parapet on the waterfront and the village road.
 if([0,2,8,9,16].includes(n)){
  const y=n===9?H-115:H-151;
  for(let x=-Math.floor(d*2.27%quayside.width);x<W;x+=quayside.width)
   c.drawImage(quayside,x,y);
 }else if(n===13||n===15||n===5){
  // Two staggered rows of snow-lined conifers below the playable lane.
  for(let row=0;row<2;row++){
   const gap=row?98:76,period=gap*21;
   for(let j=0;j<21;j++){
    const x=((j*gap+31*row-d*(row?2.8:1.87))%period+period)%period-50;
    const h=27+((j*79+row*29)%97);
    if(x>W+46||x< -46||j%7===2)continue;
    for(let k=0;k<4;k++){
     const y=H-h*(1-k*.19),r=h*(.13+.066*k);
     c.beginPath();c.moveTo(x,y);c.lineTo(x-r,y+h*.43);c.lineTo(x+r,y+h*.43);
     c.fillStyle=row?'#05101cf5':'#102337dd';c.fill();
     line(x,y,x-r,y+h*.43,'#accae266',1.6);
    }
   }
  }
 }else{
  for(let x=-Math.floor(d*2.45%238);x<W;x+=238){
   const y=H-67;
   if(n===12){line(x,y,x+150,y,'#67edff9c',3);light(x,y,43,3,9)}
   else{rect(x,y,9,70,'#0a1220');light(x+4,y,26,0);circle(x+4,y,5,'#ffedba')}
  }
 }
}

// hud.js
const navy='#06111d',white='#f6faf9',ice='#a8c4d2',cyan='#79ecff',amber='#ffb442',red='#ff5345',mint='#72ffcc';
let buttons=[],focusIndex=0,hover=null,navMode=false,touch=coarse.matches,padMode=false,returnTo='home',logPage=0;
function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function panel(x,y,w,h,col,cut=13){
 c.fillStyle=col;c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y);c.lineTo(x+w,y+h-cut);
 c.lineTo(x+w-cut,y+h);c.lineTo(x,y+h);c.closePath();c.fill();
}
function textAt(s,x,y,size,color=white,align='left',max=1300,mono=false,stroke=0){
 c.font=(mono?'':'700 ')+size+'px '+(mono?'Mono,monospace':'Barlow,sans-serif');
 c.textAlign=align;c.textBaseline='middle';
 if(stroke){c.lineJoin='round';c.lineWidth=stroke;c.strokeStyle='#041120db';c.strokeText(s,x,y,max)}
 c.fillStyle=color;c.fillText(s,x,y,max);
}
function chip(s,x,y,col){
 const w=s.length*11+23;
 panel(x-w/2,y-14,w,28,navy,6);textAt(s,x,y,17,col,'center',w-5,true);
}
function region(x,y,w,h,fn){
 const b={x,y,w,h,fn};buttons.push(b);
 return navMode?focusIndex===buttons.length-1:within(hover,b);
}
function button(s,x,y,w,h,fn,primary=false){
 const over=region(x,y,w,h,fn),fill=over?'#ffde91':primary?amber:'#0a1929ec',fg=over||primary?navy:white;
 panel(x,y,w,h,over||primary?fill:'#6c818e99');
 panel(x+1,y+1,w-2,h-2,fill);
 rect(x,y,4,h,over?white:primary?'#ffe9a8':'#7f9eae');
 textAt(s,x+(primary?27:w/2),y+h/2-2,primary?32:24,fg,primary?'left':'center',w-(primary?90:20));
 if(primary){
  for(const off of [0,11]){
   line(x+w-56+off,y+h/2-11,x+w-46+off,y+h/2,navy,4);
   line(x+w-46+off,y+h/2,x+w-56+off,y+h/2+11,navy,4);
  }
 }
}
function icon(type,x,y,fn){
 const over=region(x-28,y-28,56,56,fn);
 const color=over?amber:white;
 panel(x-25,y-24,50,48,over?'#314253':'#06121ee8',9);
 if(type==='pause'){rect(x-9,y-12,6,24,color);rect(x+3,y-12,6,24,color)}
 if(type==='sound'){
  c.fillStyle=color;c.beginPath();c.moveTo(x-14,y-5);c.lineTo(x-8,y-5);c.lineTo(x-1,y-12);c.lineTo(x-1,y+12);c.lineTo(x-8,y+5);c.lineTo(x-14,y+5);c.fill();
  if(prefs.sound)for(let r of [7,13]){
   c.beginPath();c.arc(x-1,y,r,-.88,.88);c.lineWidth=2.6;c.strokeStyle=color;c.stroke();
  }else{line(x+4,y-5,x+13,y+5,red,3);line(x+4,y+5,x+13,y-5,red,3)}
 }
 if(type==='full')for(const i of [-1,1])for(const j of [-1,1]){
  line(x+i*11,y+j*10,x+i*11,y+j*3,color,3);
  line(x+i*12,y+j*10,x+i*4,y+j*10,color,3);
 }
}
function cover(){
 c.drawImage(art.cover,0,0,W,H);
 const g=c.createLinearGradient(0,0,745,0);
 g.addColorStop(0,'#000812ed');g.addColorStop(.53,'#000811a8');g.addColorStop(1,'#00071100');
 rect(0,0,W,H,g);weather(true);
}
function title(){
 cover();
 rect(84,118,50,3,amber);textAt('24 DEC   /   GLASGOW, SCOTLAND',151,118,18,white,'left',410,true);
 c.save();c.translate(65,229);c.transform(1,0,-.139,1,0,0);
 const silver=c.createLinearGradient(0,-75,0,78);
 silver.addColorStop(0,'#ffffff');silver.addColorStop(.47,'#e5e9ec');silver.addColorStop(.485,'#bcccd6');silver.addColorStop(1,'#f2ffff');
 textAt('SKYFIRE',0,4,183,'#122637','left',547);textAt('SKYFIRE',0,0,183,silver,'left',547);
 textAt('G L A S G O W   O V E R D R I V E',21,106,38,amber,'left',500);
 c.restore();
 textAt('Thirty-eight runs. One stolen Christmas.',83,406,33,white);
 textAt('And Santa’s had enough of this shite.',83,445,33,white);
 button('LAUNCH',84,508,582,74,()=>start(),true);
 button('MISSIONS',84,600,181,54,()=>{duelMenu=false;routePage=0;change('missions')});
 button('CONTROLS',278,600,182,54,()=>change('guide'));
 button('OPTIONS',84,669,181,54,()=>settings('home'));
 button('FIELD GUIDE',278,669,182,54,()=>openBook('home'));
 textAt('BEST  '+fmt(prefs.best),85,761,18,white,'left',207,true,3);
 textAt('V7.7   /   18+',454,761,17,amber,'right',184,true,3);
 button('RADIO   /   R',474,600,192,54,()=>fm.open());
 button('PHOTO ALBUM',474,669,192,54,()=>album('home'));
 icon('sound',1308,53,mute);
 if(document.fullscreenEnabled)icon('full',1372,53,fullscreen);
}
function meter(x,y,w,h,v,col){
 rect(x,y,w,h,'#233a4d');rect(x,y,w*clamp(0,1,v),h,col);
}
function status(){
 const active=boss&&!boss.dead;
 panel(18,15,369,68,'#040f1eea',14);
 textAt('ARMOUR',35,35,17,ice,'left',95,true);
 for(let i=0;i<maxHP();i++){
  const w=212/maxHP();
  rect(131+i*w,29,w-4,12,i<p.health?(p.health<=2?red:cyan):'#263b49');
 }
 const kit=kitStatus();
 textAt('MK '+p.level,35,62,20,p.bru?amber:white);
 textAt((p.weapon===10?gunRanks[(p.bru?5:p.level)-1]:arsenal[p.weapon]).toUpperCase(),131,62,20,p.weapon===8?red:amber,'left',232);
 if(kit)chip(kit,107,112,p.weapon===8?red:mint);
 if(!game.duel){
  panel(kit?215:18,94,144,36,'#071320ee',7);
  sprite('glass',kit?234:39,112,10);
  textAt('× '+game.empties+'   20p',kit?252:57,112,17,amber,'left',108,true);
 }
 region(18,15,369,68,()=>equip((p.weapon+1)%11));
 panel(431,15,578,68,'#040f1eea');
 textAt(stageName(),449,43,23,amber,'left',51,true);
 textAt((active?routes[stage].boss:bossDefeated&&game.gifts<targetCount?'FINISH DROPS':routes[stage].name).toUpperCase(),502,42,26,active?'#ff7363':white,'left',309);
 sprite('gift',856,44,31);textAt(game.duel?'DUEL':game.gifts>=targetCount?game.gifts+' DONE':game.gifts+' / '+targetCount,893,42,25,game.gifts>=targetCount?mint:white);
 meter(450,66,535,5,active?boss.hp/boss.max:elapsed/bossAt,active?red:amber);
 if(active)bossMeter(boss);
 panel(1056,15,231,68,'#040f1eea');
 textAt(fmt(score),1075,40,29,white,'left',151,true);
 textAt('×'+multiplier(),1263,40,24,amber,'right',64);
 textAt(combo>1?combo+' CHAIN':'SCORE',1075,66,14,ice,'left',120,true);
 meter(1175,64,90,3,chainTime/2.65,amber);
 icon('sound',1323,48,mute);icon('pause',1391,48,pause);
 if(game.derby&&!active&&!prefs.stats)derbyOverlay();
 else if(stage===lastStage&&!game.duel&&!active&&!prefs.stats)pubCard();
 else if(muralRun()&&jobDone()&&!prefs.stats)chip('SPRAY CANS   '+game.collected+'   •   +3s SHIELD PER CAN',720,113,mint);
 else if(game.job&&!prefs.stats)chip(objectiveName()+'   '+game.collected+' / 3   •   '+(jobDone()?'DONE':jobKinds[game.job]),720,113,jobDone()?mint:amber);
 else if(mode==='play'&&elapsed<4.3&&!prefs.stats)chip(touch?'HOLD FIRE   /   TAP GUN TO SWAP':padMode?'RT FIRE    A DROP    LB / RB SWAP':'Z FIRE    SPACE DROP    Q / E SWAP',720,114,amber);
 if(fresh()&&!game.duel&&elapsed<5.12)chip(brief[introKey()],720,castleRun()?205:173,white);
 if(!active&&game.stop&&!game.stop.dead)locationPanel(game.stop);
 if(stage===26&&!game.duel&&((elapsed<4.4)||(elapsed>=13&&elapsed<17.4))){
  const inside=elapsed>=13;
  c.save();c.globalAlpha=clamp(0,1,(inside?17.4-elapsed:4.4-elapsed)*2);
  if(p.x>1040&&p.y<355)c.globalAlpha*=.22;
  panel(1135,163,287,171,navy,8);
  photoCrop(art[inside?'night21':'night6'],1139,167,279,138);
  textAt(inside?'THE PRECINCT':'CENTRAL WAY',1279,318,16,amber,'center',260,true);
  c.restore();
 }
 if(prefs.stats)chip(fps+' FPS  /  '+field.width+' PX',W/2,112,cyan);
 const clickSound=(x,y,w,h,key,s,action)=>{
  const on=region(x,y,w,h,()=>bodily(action));
  panel(x,y,w,h,on?'#2e5167':'#06121eed',9);
  textAt((touch?'':key+'  ')+s,x+w/2,y+h/2-1,touch?21:19,(game[action]||0)>clock?amber:white,'center',w-13);
 };
 if(touch){
  clickSound(18,154,106,55,'','BURP','belch');clickSound(134,154,106,55,'','FART','fart');
 }else{
  clickSound(1030,686,108,44,padMode?'Y':'B','BURP','belch');clickSound(1146,686,108,44,padMode?'LT':'G','FART','fart');
  panel(1262,686,162,44,'#06121eed');
  textAt(padMode?'RT   FIRE':'Z   FIRE',1343,707,19,fireHeld()?amber:white,'center',148,true);
  panel(1030,738,394,55,'#04101fe8');
  textAt(padMode?'B   DASH':'SHIFT   DASH',1049,761,19,p.cd?ice:cyan,'left',131,true);
  meter(1049,781,128,3,1-p.cd/2.15,cyan);
  textAt('X   SLEDGEHAMMER  '+p.blasts,1202,763,17,p.blasts?amber:ice,'left',207,true);
 }
 incidentBanner();if(radioLeft>0&&!transition&&!down)radioPanel();
 fm.ticker();
 if(touch)touchPad();
 comicAside();
 if(transition||down){
  const msg=down?'SLEIGH DOWN':game.duel?'BOSS DOWN':stage===lastStage?'CHRISTMAS SAVED':'SECTOR CLEAR';
  panel(460,349,520,104,'#03101ce8');textAt(msg,720,397,54,down?red:amber,'center');
 }
}
function radioPanel(){
 const x=touch?228:18,w=touch?759:924,y=701;
 c.save();c.globalAlpha=Math.min(1,radioLeft*4);
 panel(x,y,w,93,'#040e1dee');rect(x,y,4,93,amber);
 if(boss&&radioIcon===boss.type)livePortrait(boss,x+56,y+46);
 else if(radioIcon)sprite(radioIcon,x+56,y+46,Math.min(82,Math.floor(78*art[radioIcon].width/art[radioIcon].height)));
 else{
  const face=radioSpeaker==='SANTA'?0:radioSpeaker==='BIG BAM'?1:radioSpeaker==='NED'?3:2;
  const r=art.radio,s=r.width/2;
  c.drawImage(r,face%2*s,Math.floor(face/2)*s,s,s,x+13,y+8,77,77);
 }
 textAt(radioSpeaker,x+109,y+23,17,amber,'left',w-133,true);
 textAt(dispatch,x+109,y+58,25,white,'left',w-134);
 c.restore();
}
const touchButtons=[['FIRE',1327,634,88,amber],['DROP',1137,645,71,mint],['DASH',1236,753,52,cyan],['X',1380,758,44,red]];
function touchPad(){
 const x=stick?stick.x:114,y=stick?stick.y:667;
 circle(x,y,81,'#06101c85');circle(x,y,81,'#aedbff85',false,2);
 circle(x+aimX*50,y+aimY*50,32,'#d7efffb8');
 for(const [key,u,v,r,color] of touchButtons){
  circle(u,v,r,key==='FIRE'&&fireHeld()?'#8c380ae8':'#06101ccf');circle(u,v,r-3,color,false,3);
  textAt(key==='X'?'X  '+p.blasts:key==='DASH'&&p.cd?p.cd.toFixed(1):key,u,v,26,color,'center');
 }
}
function modal(kicker,heading){
 cover();rect(0,0,W,H,'#020a15b8');
 panel(184,61,1072,688,'#040e1af5',31);
 rect(184,61,1072,4,amber);
 textAt(kicker,243,111,20,amber,'left',960,true);
 textAt(heading,240,172,54,white,'left',mode==='book'&&bookPage>=0?435:941);
 rect(241,221,950,1,'#334858');
}
function guide(){
 modal('NORTH POLE  /  SPECIAL DELIVERY','Flight controls');
 const rows=[
 ['FLY','WASD, arrows, left stick or drag. Get five deliveries and clear the route.'],
 ['Z  /  RT','Hold to fire. Drops 1, 3, 5 and 7 upgrade lasers. Left drag steers and fires.'],
 ['Q  E  /  LB  RB','1–9 and 0 select specials. L restores lasers. Tap the weapon name to cycle.'],
 ['SPACE  /  A','Hold near a beacon to deliver. Close fly-bys work too. Skim low to lift elves.'],
 ['SHIFT  /  B','Dash or ram. Evade marked attack lanes. P pauses the run.'],
 ['X','Sledgehammer clears incoming fire. Missing a stop? It’ll come round again.'],
 ['B  G  /  Y  LT','Burp or fart. Headphones advised. Especially if your gran’s in.'],
 ['R  /  SELECT','Radio Glasgow. N skips tracks. V tunes to the next loaded station.']
 ];
 rows.forEach(([a,b],i)=>{
  textAt(a,242,263+i*49,21,cyan);textAt(b,426,263+i*49,24,white,'left',765);
 });
 button('LAUNCH',240,642,305,65,()=>start(),true);
 button('FIELD GUIDE',565,642,235,65,()=>openBook('guide'));
 button('FOOTBALL',819,642,187,65,football.lobby);
 button('BACK',1024,642,168,65,home);
}
let duelMenu=false,routePage=0;
function missions(){
 const pool=duelMenu?routes.filter(r=>r.bossNo>=0&&(r.index!==futureStage||prefs.future)):routes.slice(0,lastStage+1);
 const pages=Math.ceil(pool.length/10);
 routePage=Math.min(routePage,pages-1);
 const startAt=routePage*10,page=pool.slice(startAt,startAt+10);
 const heading=['Christmas Eve','Last orders','Twelve days of carnage','The final stretch'][routePage];
 modal(duelMenu?'BOSS PRACTICE    /    NO HIGH SCORES':'CAMPAIGN    /    '+(startAt+1)+' – '+(startAt+page.length)+'     •     FIVE DROPS + ROUTE OBJECTIVE',duelMenu?'Boss fights':heading);
 page.forEach((r,i)=>{
  const y=240+i%5*72,x=236+Math.floor(i/5)*487;
  const over=region(x,y,471,66,()=>start(r.index,false,false,duelMenu));
  panel(x,y,471,66,over?'#285675':'#102537');
  const thumb=r.index===29?'wheatsheaf':r.chapter===10?'night20':r.sky;
  if(web)photoCrop(art['thumb_'+(duelMenu?r.id:thumb)],x+3,y+3,81,60);
  else if(duelMenu)sprite(r.id,x+44,y+32,Math.min(79,Math.round(59*art[r.id].width/art[r.id].height)));
  else photoCrop(art[r.index===29?'wheatsheaf':r.chapter===10?'night20':r.sky],x+3,y+3,81,60);
  textAt(r.index===futureStage?'88':String(r.index+1).padStart(2,'0'),x+96,y+20,17,amber,'left',35,true);
  textAt(r.name,x+131,y+18,23,white,'left',249);
  textAt(r.chapter===11?'Zombie pub crawl   /   City Eater':r.boss||r.title+'   /   '+r.objective,x+96,y+45,19,ice,'left',355);
  textAt(r.side?'SIDE':'TOP',x+450,y+19,15,mint,'right',77,true);
 });
 if(!duelMenu&&routePage===3){
  textAt('SECRET FLIGHTS',732,475,18,ice,'left',366,true);
  if(prefs.secret)button('GLASGOW 1995',723,495,471,52,()=>start(secretStage));
  else textAt('RETURN 10 EMPTIES   /   '+(prefs.returned||0)+' OF 10',731,521,18,amber,'left',450,true);
  if(prefs.future)button('GLASGOW 2088',723,559,471,52,()=>start(futureStage),true);
  else textAt('CLEAR RUN 38 TO UNLOCK 2088',731,585,18,amber,'left',450,true);
 }
 button('BACK',236,640,124,58,home);
 button('PREV',370,640,116,58,()=>{routePage=(routePage+pages-1)%pages;focusIndex=0});
 button('NEXT  '+(routePage+1)+'/'+pages,496,640,176,58,()=>{routePage=(routePage+1)%pages;focusIndex=0});
 button(duelMenu?'MISSIONS':'BOSS FIGHTS',682,640,191,58,()=>{duelMenu=!duelMenu;routePage=0;focusIndex=0});
 button('ALBUM',883,640,132,58,()=>album('missions'));
 button('RUN 31',1025,640,166,58,()=>{routePage=3;duelMenu=false;focusIndex=0});
}
function settings(from){returnTo=from;change('options')}
const difficulty=['CASUAL','ARCADE','BRUTAL'];
function options(){
 modal('FLIGHT SYSTEMS','Options');
 const rows=[
  ['DIFFICULTY',returnTo==='pause'?'SET BEFORE FLIGHT':difficulty[prefs.level],()=>{if(returnTo!=='pause')prefs.level=(prefs.level+1)%3}],
  ['RENDER SIZE',['ADAPTIVE','1080p','810p','540p'][prefs.quality],()=>{prefs.quality=(prefs.quality+1)%4;resize()}],
  ['SOUND',prefs.sound?'ON':'OFF',mute],
  ['GAME MUSIC',prefs.music?'ON':'OFF',()=>prefs.music=prefs.music?0:46],
  ['VOICE',prefs.voice?'ON':'OFF',()=>prefs.voice=!prefs.voice],
  ['SCREEN SHAKE',prefs.shake?'ON':'OFF',()=>prefs.shake=!prefs.shake],
  ['SHOW FPS',prefs.stats?'ON':'OFF',()=>prefs.stats=!prefs.stats],
  ['RADIO GLASGOW',fm.on()?'ON':'OPEN',()=>fm.open()]
 ];
 rows.forEach(([s,v,fn],i)=>{
  const y=237+i*47;
  const over=region(240,y,948,44,()=>{fn();save();fx.update()});
  panel(240,y,948,44,over?'#254563':'#102333',8);textAt(s,263,y+23,21);
  textAt(v,1160,y+23,19,amber,'right',304,true);
 });
 button('BACK',240,636,240,65,()=>change(returnTo),true);
}
function showLog(){returnTo=mode;logPage=0;change('log')}
function logView(){
 modal('COMMS  /  LAST TRANSMISSIONS','The patter');
 historyLog.slice(logPage*7,logPage*7+7).forEach((line,i)=>{
  if(!(i%2))panel(231,248+51*i,972,51,'#142339');
  textAt(line,246,272+51*i,22,white,'left',940);
 });
 button('BACK',240,640,245,65,()=>change(returnTo),true);
 if(logPage>0)button('NEWER',509,640,224,65,()=>{logPage--;focusIndex=0});
 if((logPage+1)*7<historyLog.length)button('OLDER',750,640,224,65,()=>{logPage++;focusIndex=0});
}
function paused(){
 modal('PAUSED   /   '+routes[stage].name.toUpperCase(),'Union tea break');
 textAt('Hold Z to fire. Space delivers. Shift dashes. X clears the screen.',242,290,31);
 textAt(game.job?brief[introKey()]:'Q / E swap guns. L restores lasers. B burps. G farts. P resumes.',242,348,27,ice,'left',950);
 button('RESUME',240,430,340,67,resume,true);
 button('THE PATTER',602,430,247,67,showLog);
 button('OPTIONS',870,430,238,67,()=>settings('pause'));
 button('RETRY',240,527,221,57,()=>start(stage,false,true));
 button('MAIN MENU',487,527,249,57,home);
 button('FIELD GUIDE',762,527,248,57,()=>openBook('pause'));
 button('RADIO GLASGOW',240,621,335,63,()=>fm.open());
 textAt('R   TUNE IN      N   NEXT TRACK      V   STATION',615,654,17,amber,'left',556,true);
}
function report(){
 const fail=mode==='lost',won=mode==='won',duel=game.duel;
 modal(stageName()+'   /   '+routes[stage].name.toUpperCase(),fail?'Sleigh’s knackered':won?'Glasgow saved. Pub?':routes[stage].title);
 textAt(fail?'“Anybody got a set of jump leads and a fucking miracle?”':won?'“Merry Christmas, ya filthy bams.”':endLines[introKey()]??'“I’ve had worse in July.”',244,269,29,white,'left',920);
 textAt(fmt(score),238,365,76,amber,'left',501,true);
 if(!duel){
  if(game.derby)textAt(game.derby.goals+' DERBY GOALS   /   '+Math.floor(game.derby.goals/3)+' HAT-TRICKS',243,502,20,mint,'left',436,true);
  panel(765,314,421,96,'#112c38');
  sprite('glass',802,362,22,-.14);
  textAt(game.empties+' EMPTIES  ×  20p',843,340,20,ice,'left',326,true);
  textAt(fail?'RETURN ON CLEAR':'£'+(game.refund/100).toFixed(2)+'   /   +'+game.bottleBonus+' PTS',842,378,27,mint,'left',321);
  if(!fail&&game.discovered&&!game.derby)textAt('GLASGOW 1995 UNLOCKED   /   CHECK MISSIONS',241,495,21,amber,'left',890,true);
 }
 const stats=duel?'Practice   /   '+routes[stage].boss+'   /   '+game.damage+' hits taken':won?runGifts+' gifts   /   '+runKills+' takedowns':game.gifts+' gifts   /   '+game.kills+' takedowns   /   '+game.best+' best chain   /   '+game.rescues+' rescues';
 textAt(stats,242,450,28,ice);
 textAt(fail?(game.bossPoint?'Restart at the boss with full armour.':'Restart the route with full armour.'):duel?'PRACTICE   /   Pick another boss or fly the full route.':stage===futureStage?'2088   /   BEST   '+fmt(prefs.best2088):secret()?'TAPE REWOUND    /    1995 BEST   '+fmt(prefs.classic):won?'TIME RIFT OPEN   /   GLASGOW 2088 UNLOCKED':'NEXT   /   '+routes[stage+1].name.toUpperCase()+(routes[stage+1].side?'   •   SIDE RUN':'   •   OVERHEAD'),242,551,23,mint);
 button(fail?'RETRY':duel?'BOSS FIGHTS':secret()?'REWIND':won?'GLASGOW 2088':'NEXT RUN',240,631,343,70,()=>fail?start(stage,false,true):duel?change('missions'):secret()?start(stage):won?start(futureStage):start(stage+1,true),true);
 button('THE PATTER',604,631,231,70,showLog);
 button('MAIN MENU',854,631,242,70,home);
}
function render(){
 buttons.length=0;
 c.setTransform(field.width/W,0,0,field.height/H,0,0);
 c.imageSmoothingEnabled=true;
 if(mode==='play'){scene();status();if(classicRun())crtScreen()}
 else if(['football','pitch','pitchPause','fulltime'].includes(mode))football.render();
 else if(mode==='tuner')fm.display();
 else if(mode==='album')albumView();
 else if(mode==='home')title();
 else if(mode==='guide')guide();
 else if(mode==='book')book();
 else if(mode==='missions')missions();
 else if(mode==='log')logView();
 else if(mode==='options')options();
 else if(mode==='pause')paused();
 else report();
}


function locationPanel(a){
 const w=287,x=W-w-18,y=96;
 c.save();
 c.globalAlpha=p.x>x-75&&p.y<218?.32:1;
 panel(x,y,w,59,'#05101ed9',10);
 rect(x,y,3,59,a.done?mint:amber);
 textAt(a.done?'SIGNED FOR':'DROP  '+String(stopNumber).padStart(2,'0'),x+16,y+15,14,a.done?mint:amber,'left',230,true);
 textAt(a.location,x+15,y+38,22,white,'left',w-31);c.restore();
}
let bookPage=0,bookReturn='home',played=-1;
const soundList=[...voiceLines.map((line,i)=>({stem:clipName(i+1),line})),...cast.nostalgia,...cast.bosses.flat().filter(a=>audioPack[a.stem]),...cast.routes,...cast.idents,...Object.values(cast.midnight).flat()];
const chapters=['Weapons','Chippy & off-licence','Rogues’ gallery',...Array.from({length:Math.ceil(soundList.length/10)},(_,i)=>i<2?'Santa on the radio':i===2?'Remember when…':i<=6?'Boss banter':i<=8?'Santa on shift':i<10?'Radio Glasgow':i<17?'Midnight radio':'Santa off duty'),'Derby trouble'];
function openBook(from){bookReturn=from;bookPage=0;played=-1;change('book')}
let previousChapter=0;
function replies(){
 modal('FIELD GUIDE    /    SANTA’S SOUNDBOARD','Ten new replies');
 const labels=['Squinty Bridge','Giant Stag','Forth Bridge','Edinburgh Tram','Scottish Weather'];
 for(let i=0;i<5;i++){
  const row=i+5,y=237+i*74;
  panel(238,y,238,68,'#102537',7);
  const id=bossRoutes[row].id;
  sprite(id,279,y+34,Math.min(69,Math.floor(57*art[id].width/art[id].height)));
  textAt(labels[i],320,y+34,20,white,'left',144);
  for(let j=0;j<2;j++){
   const clip=cast.bosses[row][1+2*j],x=488+j*356;
   const on=region(x,y,346,68,()=>{played=clip.stem;fx.speech(clip.stem)});
   const selected=played===clip.stem;
   panel(x,y,346,68,on?'#205670':'#102537',6);
   rect(x,y,3,68,selected?amber:cyan);
   const rows=[''];
   for(const word of clip.line.split(' ')){
    if(rows.at(-1).length+word.length>30)rows.push(word);
    else rows[rows.length-1]+=(rows.at(-1)?' ':'')+word;
   }
   rows.forEach((t,k)=>textAt(t,x+17,y+(rows.length===1?33:20)+k*26,21,selected?amber:white,'left',313));
  }
 }
 textAt(prefs.voice&&prefs.sound?'SELECT ANY REPLY TO PLAY':'VOICE MUTED IN OPTIONS',243,666,19,amber,'left',528,true);
 button('BACK TO GUIDE',836,637,345,61,()=>{bookPage=previousChapter;focusIndex=0;played=-1});
}
function book(){
 if(bookPage===-1)return replies();
 if(bookPage<=-2)return nightGallery();
 modal('FIELD GUIDE    /    '+(bookPage+1)+' OF '+chapters.length,chapters[bookPage]);
 const sportPage=bookPage===chapters.length-1;
 const speakers=bookPage>=3&&!sportPage,items=sportPage?derbyNames.map(a=>a[2]):bookPage===0?arsenal:bookPage===1?snackNames:bookPage===2?Object.keys(mob).filter(k=>!midnightTypes.includes(k)&&!derbyTypes.includes(k)).map(k=>mob[k]).map(a=>a[2]):soundList.slice((bookPage-3)*10,(bookPage-2)*10).map(a=>a.line);
 items.forEach((s,i)=>{
  const cols=bookPage===2?7:6;const x=236+Math.floor(i/cols)*486,y=236+i%cols*(cols===7?55:61);
  const key=sportPage?derbyTypes[i]:bookPage===1?snacks[i]:bookPage===2?Object.keys(mob)[i]:null;
  const demo=i+1+(bookPage-3)*10;
  const on=speakers&&region(x,y,470,56,()=>{played=demo;fx.speech(soundList[demo-1].stem)});
  panel(x,y,470,cols===7?53:56,on?'#205670':'#102537',7);
  if(key&&(sportPage||bookPage===2)){
   const w=mob[key][0],scale=Math.min(53/w,40*art[key].width/(art[key].height*w));
   c.save();c.translate(x+36,y+27);c.scale(scale,scale);
   foe({type:key,x:0,y:0,w,age:clock+2,index:i,dir:1,flash:0,bank:0,reload:1});c.restore();
  }else if(key)sprite(key,x+36,y+28,Math.min(54,Math.floor(48*art[key].width/art[key].height)));
  else textAt(speakers?String(demo).padStart(2,'0'):i===10?'L':String((i+1)%10),x+34,y+28,22,amber,'center',56,true);
  if(speakers){
   const lines=[];
   for(const word of s.split(' ')){
    if(!lines.length||lines[lines.length-1].length+word.length>39)lines.push(word);
    else lines[lines.length-1]+=' '+word;
   }
   lines.forEach((t,j)=>textAt(t,x+67,y+(lines.length>1?15:27)+j*23,20,played===demo?amber:white,'left',386));
  }else{
   textAt(s,x+73,y+15,21,white,'left',377);
   textAt((bookPage===0?weaponInfo[i]:bookPage===1?snackInfo[i]:mob[key][3]),x+73,y+39,17,ice,'left',384);
  }
 });
 if(sportPage)textAt('Shoot three footballs for a hat-trick bonus.',246,582,23,mint);
 if(speakers)textAt(prefs.voice&&prefs.sound?'SELECT TO PLAY':'VOICE MUTED',953,574,21,amber,'center',428,true);
 button('NEXT',238,637,220,61,()=>{bookPage=(bookPage+1)%chapters.length;focusIndex=0},true);
 button('PREVIOUS',475,637,215,61,()=>{bookPage=(bookPage+chapters.length-1)%chapters.length;focusIndex=0});
 button('SOUNDBOARD',705,637,244,61,()=>{bookPage=3;focusIndex=0});
 button('BACK',964,637,219,61,()=>change(bookReturn));
 button('7.0 CAST',693,134,152,62,()=>{previousChapter=bookPage;bookPage=-2;focusIndex=0});
 button('NEW VOICE',853,134,151,62,()=>{bookPage=19;focusIndex=0});
 button('REPLIES',1012,134,177,62,()=>{previousChapter=bookPage;bookPage=-1;focusIndex=0;played=-1});

}

// controls.js
let fireId=null,padFire=false;
const fireHeld=()=>!!(keys.KeyZ||keys.KeyJ||mouseId!==null||fireId!==null||padFire);
function pressFire(){if(mode==='play'&&!transition&&!down&&p.shot<=0&&fireHeld())salvo()}
let padDrop=false,pad={},stick=null,mouseId=null,dropId=null;
let fps=60,autoSize=1440,fpsFrom=0,frames=0,slow=0,menuAt=-1,ready=false;
const within=(a,b)=>a&&a.x>=b.x&&a.x<=b.x+b.w&&a.y>=b.y&&a.y<=b.y+b.h;
function resize(){
 if(!prefs.quality)autoSize=Math.min(autoSize,innerWidth<960?1152:1440);
 const width=[autoSize,1920,1440,960][prefs.quality]||1440;
 if(field.width!==width){field.width=width;field.height=width*9/16}
 reduced=width<=1152;menuAt=-1;
}
function resetInput(){
 keys={};padFire=false;fireId=null;pointer=mouseId=dropId=stick=null;aimX=aimY=0;padDrop=dropHeld=false;
}
function change(to){
 if(web&&['book','football','pitch','missions'].includes(to)){
  const keys=to==='football'||to==='pitch'?['football','hampdenPitch']:to==='missions'?routes.flatMap(r=>[r.id,r.index===29?'wheatsheaf':r.chapter===10?'night20':r.sky].filter(Boolean).map(k=>'thumb_'+k)):webLoader.shared;
  if(webLoader.gate(keys,'Loading '+to,()=>change(to)))return;
 }
 mode=to;resetInput();buttons.length=0;focusIndex=0;
 accumulator=0;hover=null;menuAt=-1;shake=wash=0;football.sync();fx.update();last=performance.now();
}
function home(){change('home')}
function pause(){if(mode==='play'&&!transition&&!down)change('pause')}
function resume(){change('play')}
function mute(){prefs.sound=!prefs.sound;save();football.sync();fx.setup()}
function fullscreen(){
 try{
  if(document.fullscreenElement)document.exitFullscreen()?.catch(()=>{});
  else document.documentElement.requestFullscreen?.()?.catch(()=>{});
 }catch{}
}
function back(){
 if(mode==='pitch'||mode==='pitchPause')football.pause();
 else if(mode==='fulltime')football.lobby();
 else if(mode==='play')pause();else if(mode==='pause')resume();
 else if(mode==='tuner')fm.close();
 else if(mode==='album')change(albumReturn);
 else if(mode==='book'&&bookPage<0){bookPage=previousChapter;focusIndex=0;menuAt=-1}
 else if(mode==='book')change(bookReturn);
 else if(mode==='options'||mode==='log')change(returnTo);else home();
}
function focusBy(n){
 navMode=true;
 if(buttons.length)focusIndex=(focusIndex+n+buttons.length)%buttons.length;
 menuAt=-1;
}
function activate(){buttons[focusIndex]?.fn();menuAt=-1}
window.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||!ready)return;
 const k=e.code;
 if(!/^(Digit[0-9]|Key[WASDXBFHPMZJQEGLRNV]|Arrow(Up|Left|Right|Down)|Escape|Tab|Space|Enter|ShiftLeft|ShiftRight)$/.test(k))return;
 e.preventDefault();if(e.repeat)return;
 fx.setup();keys[k]=true;
 if((mode==='pitch'||mode==='pitchPause')&&(k==='KeyP'||k==='Escape'))back();
 else if(mode==='pitch'){
  if(k==='KeyF')fullscreen();
  if(k==='KeyM')mute();
  if(['KeyZ','KeyJ','Enter','Space'].includes(k))football.action('shoot');
  if(k==='KeyX')football.action('pass');
 }
 else if(k==='KeyR')fm.open();
 else if(k==='KeyN'){if(!fm.selected()&&mode!=='tuner')fm.open();else fm.skip(1)}
 else if(k==='KeyV')fm.tune();
 else if(k==='KeyF')fullscreen();
 else if(k==='KeyM')mute();
 else if(k==='Escape'||k==='KeyP'&&(mode==='play'||mode==='pause'))back();
 else if(mode==='album'&&(k==='ArrowLeft'||k==='ArrowRight')){navMode=true;turnPhoto(k==='ArrowLeft'?-1:1)}
 else if(mode==='play'){
  if(k==='KeyX')bomb();
  if(k==='KeyB'||k==='KeyG')bodily(k==='KeyB'?'belch':'fart');
  if(k==='KeyZ'||k==='KeyJ')pressFire();
  if(k==='KeyL')equip(10);
  if(k==='KeyQ'||k==='KeyE')equip((p.weapon+(k==='KeyQ'?10:1))%11);
  if(k.startsWith('Digit'))equip((Number(k.slice(-1))+9)%10);
  if(k.startsWith('Shift'))roll();
  if(k==='Space')deliver();
 }else if(k==='Enter'||k==='Space')activate();
 else if(k==='KeyH'&&mode==='home')change('guide');
 else if(['Tab','KeyD','KeyS','ArrowDown','ArrowRight'].includes(k))focusBy(e.shiftKey?-1:1);
 else if(['KeyW','KeyA','ArrowUp','ArrowLeft'].includes(k))focusBy(-1);
});
window.addEventListener('keyup',e=>keys[e.code]=false);
function locationOf(e){
 const b=field.getBoundingClientRect();
 return {x:(e.clientX-b.left)*W/b.width,y:(e.clientY-b.top)*H/b.height};
}
function moveStick(a){
 const d=Math.max(54,Math.hypot(a.x-stick.x,a.y-stick.y));
 aimX=(a.x-stick.x)/d;aimY=(a.y-stick.y)/d;
}
field.addEventListener('pointerdown',e=>{
 if(!ready)return;
 e.preventDefault();fx.setup();navMode=false;padMode=false;
 const a=locationOf(e);touch=e.pointerType!=='mouse';
 field.setPointerCapture?.(e.pointerId);
 const b=buttons.find(btn=>within(a,btn));
 if(b){b.fn(a);menuAt=-1;return}
 if(mode==='pitch'){
  if(touch&&!stick){
   const fixed=Math.hypot(a.x-101,a.y-682)<82;
   stick={id:e.pointerId,x:fixed?101:a.x,y:fixed?682:a.y};moveStick(a);
  }else if(!touch){
   if(e.button===2)football.action('shoot');else{mouseId=e.pointerId;pointer=a}
  }
  return;
 }
 if(mode!=='play')return;
 if(touch){
  for(const [key,x,y,r] of touchButtons)if(Math.hypot(a.x-x,a.y-y)<r+6){
   if(key==='FIRE'){fireId=e.pointerId;pressFire()}
   if(key==='DROP'){dropId=e.pointerId;dropHeld=true;deliver()}
   if(key==='X')bomb();
   if(key==='DASH')roll();
   return;
  }
  if(!stick){
   const fixed=Math.hypot(a.x-114,a.y-667)<99;
   stick={id:e.pointerId,x:fixed?114:a.x,y:fixed?667:a.y};moveStick(a);
  }
 }else if(e.button===2)roll();else if(e.button===1)bomb();
 else{mouseId=e.pointerId;pointer=a;pressFire()}
});
field.addEventListener('pointermove',e=>{
 const a=locationOf(e);navMode=false;
 if(e.pointerType==='mouse'){
  hover=a;field.style.cursor=mode==='play'?'crosshair':buttons.some(b=>within(a,b))?'pointer':'default';
 }
 if(stick?.id===e.pointerId)moveStick(a);
 if(mouseId===e.pointerId)pointer=a;
});
function up(e){
 if(stick?.id===e.pointerId){stick=null;aimX=aimY=0}
 if(e.pointerId===dropId){dropHeld=false;dropId=null}
 if(e.pointerId===mouseId){pointer=null;mouseId=null}
 if(e.pointerId===fireId)fireId=null
}
for(const ev of ['pointerup','pointercancel','lostpointercapture'])field.addEventListener(ev,up);
field.addEventListener('pointerleave',()=>hover=null);
field.addEventListener('contextmenu',e=>e.preventDefault());
function pollPad(){
 let g;
 try{const list=navigator.getGamepads?.();if(list)for(let i=0;i<list.length;i++)if(list[i]?.connected!==false&&list[i]){g=list[i];break}}catch{}
 if(!g){if(padMode){aimX=aimY=0;padFire=padDrop=padMode=false;pad={}}return}
 const btn=i=>!!g.buttons[i]?.pressed;
 const axis=i=>abs(g.axes[i])>.17?g.axes[i]:0;
 const x=+btn(15)-btn(14)||axis(0),y=+btn(13)-btn(12)||axis(1);
 const now={a:btn(0),b:btn(1),hammer:btn(2),prev:btn(4),next:btn(5),shoot:btn(7),burp:btn(3),fart:btn(6),pause:btn(9),radio:btn(8),up:y<-.55||x<-.55,down:y>.55||x>.55};
 if(x||y||now.a||now.b||now.hammer||now.pause||now.shoot||now.burp||now.fart||now.next||now.prev){touch=false;padMode=true}
 if(mode==='pitch'){
  if(!stick){aimX=x;aimY=y}
  if(now.pause&&!pad.pause)football.pause();
  else if(now.shoot&&!pad.shoot)football.action('shoot');
  else if(now.a&&!pad.a)football.action('pass');
 }
 else if(now.radio&&!pad.radio){fx.setup();fm.open()}
 else if(now.pause&&!pad.pause){fx.setup();if(['play','pause','tuner','pitchPause'].includes(mode))back()}
 else if(mode==='play'){
  if(!stick){aimX=x;aimY=y}
  padDrop=now.a;padFire=now.shoot;
  if(now.prev&&!pad.prev)equip((p.weapon+10)%11);
  if(now.next&&!pad.next)equip((p.weapon+1)%11);
  if(now.shoot&&!pad.shoot)pressFire();
  if(now.burp&&!pad.burp)bodily('belch');
  if(now.fart&&!pad.fart)bodily('fart');
  if(now.a&&!pad.a)deliver();
  if(now.b&&!pad.b)roll();
  if(now.hammer&&!pad.hammer)bomb();
 }else{
  if(mode==='album'&&((now.prev&&!pad.prev)||(now.next&&!pad.next))){
   navMode=true;turnPhoto(now.next?1:-1);
  }else if(now.up&&!pad.up)focusBy(-1);
  if(now.down&&!pad.down)focusBy(1);
  if(now.a&&!pad.a){fx.setup();activate()}
  else if(now.b&&!pad.b)back();
 }
 pad=now;
}
function inactive(){resetInput();if(mode==='pitch')football.pause();else pause();fm.suspend();fx.suspend()}
window.addEventListener('blur',inactive);
window.addEventListener('resize',resize);
document.addEventListener('visibilitychange',()=>{if(document.hidden)inactive()});
function animate(now){
 if(!ready){last=now;requestAnimationFrame(animate);return}
 const dt=clamp(0,.067,(now-last)/1000);last=now;
 pollPad();
 if(mode==='play'||mode==='pitch'){
  accumulator+=dt;
  while(accumulator>=1/120&&(mode==='play'||mode==='pitch')){
   accumulator-=1/120;
   if(mode==='pitch')football.step(1/120);else step(1/120);
  }
  render();
  frames++;
  if(now-fpsFrom>=1000){
   fps=Math.round(1000*frames/(now-fpsFrom));frames=0;fpsFrom=now;
   slow=fps<52?slow+1:0;
   if(!prefs.quality&&slow>=2&&autoSize>960){autoSize=autoSize>1152?1152:960;resize();slow=0}
  }
 }else{
  fpsFrom=now;frames=0;
  if(!['pause','tuner','pitchPause'].includes(mode))clock+=dt;
  if(menuAt<0||now-menuAt>32){render();menuAt=now}
 }
 requestAnimationFrame(animate);
}
async function boot(){
 // Old Chromium headless builds can crash the renderer on @font-face.
 // Keep the native fallback in those versions and unsupported engines.
 const major=Number(navigator.userAgent?.match(/Chrom(?:e|ium)\/(\d+)/)?.[1]);
 if((!major||major>=140)&&typeof FontFace!=='undefined'){
  for(const [name,weight] of [['Barlow','700'],['Mono','400']]){
   document.fonts.add(new FontFace(name,(web?'url(':'url(data:font/ttf;base64,')+gameFonts[name]+')',{weight}));
  }
 }

 await Promise.all([document.fonts.load('700 23px Barlow').catch(()=>{}),document.fonts.load('16px Mono').catch(()=>{}),
  ...(web?[webLoader.image('cover').then(()=>webLoader.progress('Skyfire',1))]:Object.keys(artPack).filter(key=>!key.startsWith('loc_')).map(key=>new Promise((resolve,reject)=>{
   const pic=new Image();pic.onload=()=>{art[key]=pic;delete artPack[key];resolve()};
   pic.onerror=()=>reject(Error('Asset '+key));pic.src=artPack[key];
  })))]);
 zombiePortrait();resize();ready=true;fm.restore();document.getElementById('load').hidden=true;
 render();requestAnimationFrame(animate);
}
boot().catch(err=>{document.getElementById('load').textContent='Reload to retry • '+err.message});

})();
