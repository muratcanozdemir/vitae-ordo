/* Insect vocabulary and insects, in the same shape as data.js.
   Edit here; run `node tools/check.js insects` afterwards.
   An id also used in data.js is the same creature: it shares the photo. */
const INSECT_GROUPS = [
  ["form", "What shape is it?", {dome:"Round dome", beetle:"Hard oval", butterfly:"Big flat wings", waist:"Tiny waist", fly:"Big-eyed flyer", hopper:"Jumping legs", long:"Long and thin", shield:"Flat shield", grub:"Soft and wormy"}],
  ["colour", "What colour is it?", {black:"Black", brown:"Brown", red:"Red", orange:"Orange", yellow:"Yellow", green:"Green", blue:"Blue", white:"White"}],
  ["mark", "What pattern does it have?", {stripes:"Stripes", spots:"Spots", shiny:"Shiny", fuzzy:"Fuzzy"}],
  ["wings", "What are its wings like?", {clear:"See-through", colour:"Colourful", cover:"Hard covers", none:"No wings"}],
  ["size", "How big?", {speck:"Like a crumb", small:"Like a fingernail", medium:"Like a thumb", big:"Like your hand"}],
  ["home", "Where do you find it?", {house:"In the house", garden:"Garden", farm:"Farm field", forest:"Forest", meadow:"Meadow", water:"Near water", desert:"Desert", animals:"On people and animals"}],
  ["food", "What does it eat?", {nectar:"Nectar", leaves:"Leaves", sap:"Plant juice", wood:"Wood", seeds:"Seeds and nuts", bugs:"Bugs", blood:"Blood", scraps:"Leftovers", cloth:"Cloth and paper", dung:"Dung"}],
  ["move", "How does it move?", {fly:"Flies", hop:"Jumps", run:"Runs fast", walk:"Crawls", swim:"Swims or skates", dig:"Digs"}],
  ["power", "Any superpowers?", {toxic:"Do not touch", glow:"Glows", sound:"Sings", team:"Lives in a team", change:"Changes body as it grows", hide:"Camouflage", night:"Out at night", stink:"Stinks", strong:"Super strong", silk:"Makes silk"}],
  ["extra", "Anything special?", {feelers:"Very long feelers", jaws:"Big jaws or pincers", horn:"Horn", snout:"Long nose or beak", tongue:"Curly tongue", tail:"Tail"}]
];

/* [id, name, Wikipedia title, "tags"] — tags are group.tag */
const INSECTS = [
["bee","Honey bee","Western honey bee","form.waist colour.yellow colour.brown mark.stripes mark.fuzzy wings.clear size.small home.garden home.meadow food.nectar move.fly power.toxic power.team power.change extra.tongue"],
["bumblebee","Bumblebee","Bombus terrestris","form.waist colour.black colour.yellow mark.stripes mark.fuzzy wings.clear size.small size.medium home.garden home.meadow food.nectar move.fly power.toxic power.team power.change"],
["wasp","Wasp","Vespula germanica","form.waist colour.yellow colour.black mark.stripes wings.clear size.small home.garden home.meadow food.bugs food.nectar move.fly power.toxic power.team power.change"],
["hornet","Hornet","European hornet","form.waist colour.brown colour.yellow colour.black mark.stripes wings.clear size.medium home.forest food.bugs move.fly power.toxic power.team power.strong"],
["ant","Ant","Ant","form.waist colour.black colour.brown wings.none size.speck size.small home.garden home.forest home.house food.scraps food.seeds move.walk move.dig power.team power.strong power.change extra.jaws"],

["butterfly","Butterfly","Aglais io","form.butterfly colour.red colour.brown mark.spots wings.colour size.medium home.garden home.meadow home.forest food.nectar move.fly power.change power.hide extra.tongue colour.orange colour.yellow colour.blue colour.white mark.stripes"],
["moth","Moth","Luna moth","form.butterfly colour.green colour.white wings.colour size.big home.forest move.fly power.night power.change power.hide extra.tail colour.brown home.house home.garden food.cloth"],
["silkworm","Silkworm","Bombyx mori","form.grub colour.white size.medium home.farm food.leaves move.walk power.change power.silk extra.horn"],
["caterpillar","Caterpillar","Caterpillar","form.grub form.long colour.green mark.stripes wings.none size.medium home.garden home.forest food.leaves move.walk power.change power.hide"],

["ladybug","Ladybug","Coccinellidae","form.dome colour.red colour.black mark.spots mark.shiny wings.cover size.small home.garden home.meadow food.bugs move.fly move.walk power.change"],
["beetle","Beetle","Cetonia aurata","form.beetle colour.green mark.shiny wings.cover size.small size.medium home.garden home.meadow food.nectar move.fly move.walk power.change colour.black colour.brown"],
["scarab","Sacred scarab","Scarabaeus sacer","form.beetle colour.black wings.cover size.medium home.desert food.dung move.walk move.dig power.strong power.change"],
["stagbeetle","Stag beetle","Lucanus cervus","form.beetle colour.brown colour.black wings.cover size.big home.forest food.sap move.fly move.walk power.strong power.change extra.jaws"],
["divingbeetle","Diving beetle","Dytiscus marginalis","form.beetle colour.black colour.green mark.shiny wings.cover size.medium home.water food.bugs move.swim move.fly power.change extra.jaws"],
["weevil","Nut weevil","Curculio nucum","form.beetle colour.brown mark.fuzzy wings.cover size.speck size.small home.forest home.garden food.seeds move.walk power.change extra.snout"],
["firefly","Firefly","Firefly","form.beetle form.long colour.brown colour.black wings.cover size.small home.meadow home.forest home.water move.fly power.glow power.night power.change"],


["grasshopper","Grasshopper","Grasshopper","form.hopper colour.green colour.brown wings.clear size.medium home.meadow food.leaves move.hop move.fly power.sound power.hide"],
["cricket","Field cricket","Gryllus campestris","form.hopper colour.black colour.brown mark.shiny wings.cover size.medium home.meadow home.farm food.leaves food.scraps move.hop move.dig power.sound power.night extra.feelers extra.tail"],

["fly","Housefly","Housefly","form.fly colour.black colour.brown wings.clear size.small home.house home.farm food.scraps food.dung move.fly power.change"],
["mosquito","Mosquito","Culex pipiens","form.fly form.long colour.brown mark.stripes wings.clear size.small home.water home.house food.blood food.nectar move.fly power.sound power.night power.toxic extra.snout"],

["dragonfly","Dragonfly","Dragonfly","form.long colour.blue colour.green colour.red mark.shiny wings.clear size.big home.water food.bugs move.fly power.change power.strong extra.jaws"],
["mayfly","Mayfly","Mayfly","form.long colour.yellow colour.brown wings.clear size.small home.water move.fly power.team power.change extra.tail"],
["lacewing","Green lacewing","Chrysoperla carnea","form.long colour.green wings.clear size.small home.garden food.bugs food.nectar move.fly power.night power.change extra.feelers"],
["antlion","Antlion","Myrmeleon formicarius","form.grub colour.brown mark.fuzzy wings.none size.small home.desert home.forest food.bugs move.dig power.hide power.change extra.jaws"],
["mantis","Praying mantis","European mantis","form.long colour.green colour.brown wings.cover size.big home.meadow home.garden food.bugs move.walk power.hide power.strong extra.jaws"],
["stickinsect","Stick insect","Carausius morosus","form.long colour.brown colour.green wings.none size.big home.forest food.leaves move.walk power.hide power.night extra.feelers"],
["earwig","Earwig","Forficula auricularia","form.long colour.brown mark.shiny wings.cover size.small home.garden home.house food.leaves food.scraps move.run power.night extra.jaws extra.tail"],
["silverfish","Silverfish","Silverfish","form.long colour.white mark.shiny wings.none size.small home.house food.cloth food.scraps move.run power.night extra.feelers extra.tail"],
["cockroach","Cockroach","American cockroach","form.shield colour.brown mark.shiny wings.cover size.big home.house food.scraps move.run power.night power.strong extra.feelers"],
["termite","Termite","Termite","form.grub colour.white colour.yellow wings.none size.speck size.small home.forest home.house home.desert food.wood move.walk move.dig power.team power.change extra.jaws"],

["cicada","Cicada","Cicada","form.fly colour.black colour.green wings.clear size.big home.forest food.sap move.fly power.sound power.change"],
["aphid","Aphid","Aphid","form.dome colour.green wings.none size.speck home.garden home.farm food.sap move.walk power.team extra.feelers extra.snout"],
["stinkbug","Stink bug","Brown marmorated stink bug","form.shield colour.brown mark.spots wings.cover size.small home.house home.farm food.sap move.walk move.fly power.stink extra.snout colour.green home.garden"],
["waterstrider","Water strider","Gerridae","form.long colour.brown colour.black wings.none size.small home.water food.bugs move.swim extra.snout"],
["bedbug","Bed bug","Cimex lectularius","form.shield colour.brown colour.red wings.none size.speck home.house home.animals food.blood move.walk power.night power.stink power.toxic"],
["flea","Flea","Flea","form.hopper colour.brown mark.shiny wings.none size.speck home.animals home.house food.blood move.hop power.strong power.toxic"],
["louse","Head louse","Head louse","form.grub colour.brown colour.white wings.none size.speck home.animals food.blood move.walk power.team extra.jaws"],
["leafinsect","Leaf insect","Phylliidae","form.shield colour.green wings.cover size.big home.forest food.leaves move.walk power.hide power.change"],
["treehopper","Thorn bug","Umbonia crassicornis","form.hopper colour.green colour.yellow colour.red mark.stripes size.speck size.small home.forest home.garden food.sap move.hop power.hide power.team extra.horn"],
["lanternfly","Lanternfly","Lycorma delicatula","form.hopper form.butterfly colour.red colour.white mark.spots wings.colour size.medium home.forest home.farm food.sap move.hop move.fly power.change extra.snout"],
["caddisfly","Caddisfly","Caddisfly","form.fly colour.brown wings.clear size.small home.water move.fly power.silk power.night power.change extra.feelers"],
["scorpionfly","Scorpion fly","Panorpa communis","form.long colour.yellow colour.black mark.spots wings.clear size.small home.forest home.garden food.bugs move.fly power.change extra.snout extra.tail"],
["waterboatman","Backswimmer","Notonecta glauca","form.beetle colour.brown colour.black wings.cover size.small home.water food.bugs move.swim move.fly power.toxic extra.snout"],
["waterbug","Giant water bug","Belostomatidae","form.shield colour.brown wings.cover size.big home.water food.bugs food.blood move.swim power.toxic power.strong extra.jaws extra.snout"],
["assassinbug","Assassin bug","Platymeris biguttatus","form.long colour.black colour.white mark.spots wings.cover size.medium home.desert home.forest food.bugs move.walk power.toxic extra.snout"],
["springtail","Springtail","Springtail","form.grub colour.white colour.blue wings.none size.speck home.garden home.forest home.water food.scraps move.hop power.team extra.tail extra.feelers"],
["stonefly","Stonefly","Plecoptera","form.long colour.brown wings.clear size.medium home.water food.leaves move.walk move.fly power.change extra.tail extra.feelers"],
["snakefly","Snakefly","Snakefly","form.long colour.black colour.brown wings.clear size.small home.forest food.bugs move.fly power.change extra.tail"]
];
if (typeof module !== "undefined") module.exports = { INSECT_GROUPS, INSECTS };
