// The words of the book: facts, relatives, how to see it, sources. The pictures are in pages/.
// veil = colour of the shade behind the text, glow = colour of the needle, alt = what the picture shows.
const ATLAS = {
  wind: {
    about: 'wind',
    alt: 'A single oak on a hill of ripe wheat under broken cloud. Grass and branches bend with the wind.', veil: [46, 28, 8], glow: '#ffd27a',
    facts: [['408 km/h', 'The strongest gust on record outside a tornado: Barrow Island, Australia, 10 April 1996.'], ['1.2 kg', 'The weight of one cubic metre of air at sea level. Wind is heavier than it looks.'], ['1906', 'When the scale was extended from ships and waves to trees, smoke and roofs.']],
    kin: [['Breeze', 'Force 2 to 6. It has five names, from light to strong.'], ['Gust', 'A burst of a few seconds, faster than the wind around it.'], ['Squall', 'A sudden strong wind that lasts for minutes, often with a shower.'], ['Gale', 'Force 8 and 9, when walking against it becomes work.'], ['Sea breeze', 'By day land warms faster than water, so cool air blows in from the sea.'], ['Foehn', 'Air that has left its rain on one side of a mountain comes down the other side warm and dry.']],
    see: 'Compare a flag near the ground with the smoke of a tall chimney. The wind is nearly always stronger higher up.',
    src: [['Met Office: The Beaufort scale', 'https://www.metoffice.gov.uk/research/library-and-archive/archive-hidden-treasures/beaufort-scale'], ['Hong Kong Observatory: Beaufort wind scale', 'https://www.hko.gov.hk/en/education/weather/meteorology-basics/00112-beaufort-wind-scale.html'], ['WMO: Weather records', 'https://public.wmo.int/sites/default/files/2025-07/Table_Records_25Jul2025.pdf']]
  },
  dew: {
    about: 'dew and frost',
    alt: 'A spider’s web hung with dewdrops in front of a soft sunrise. When it gets colder the drops turn into needles of frost.', veil: [22, 24, 16], glow: '#ffe2c4',
    facts: [['0.5 mm', 'About as much water as a night of dew can leave. Most nights leave far less.'], ['Clear and still', 'The nights that make dew. Clouds send heat back down, and wind keeps mixing in warmer air.'], ['100 %', 'The humidity right at the surface when dew begins, even if the air at head height is drier.']],
    kin: [['Hoar frost', 'Feathers and needles of ice, grown straight from vapour.', 'hoar'], ['Rime', 'Fog droplets below 0 °C that freeze on contact, white and rough, growing into the wind.', 'rime'], ['Ground frost', 'The grass is below 0 °C while the air at head height may not be.'], ['Window frost', 'Ice ferns on a cold pane. Scratches and dust decide where they grow.'], ['Guttation', 'Drops at the tips of grass that look like dew but were pushed out by the plant itself.']],
    see: 'After a clear, windless night go out just after sunrise and look at a spider’s web against the light.',
    src: [['Met Office: Dew', 'https://www.metoffice.gov.uk/learning/temperature/dew'], ['Met Office: How does frost form?', 'https://metoffice.gov.uk/binaries/content/assets/metofficegovuk/pdf/business/sectors/how-does-frost-form.pdf'], ['International Cloud Atlas: Hydrometeors', 'https://cloudatlas.wmo.int/en/hydrometeors.html']]
  },
  fog: {
    about: 'fog',
    alt: 'Spruces standing in morning fog. The far ones are almost gone.', veil: [40, 33, 28], glow: '#fff0d2',
    facts: [['0.01 mm', 'The width of a typical fog droplet. A hundred side by side make one millimetre.'], ['1 litre', 'About all the water in enough fog to fill an Olympic swimming pool.'], ['200 days', 'The Grand Banks off Newfoundland have more foggy days than this in a year.']],
    kin: [['Mist', 'The same droplets, thinner. You can see for more than one kilometre.', 'mist'], ['Haze', 'Not water but tiny dry particles: dust, salt or smoke.', 'haze'], ['Sea fog', 'Warm, damp air drifting over cold water.'], ['Inversion', 'Cold air fills a valley, warm air lies on top like a lid, and the fog cannot leave.'], ['Freezing fog', 'Droplets below 0 °C, still liquid, that turn to ice on whatever they touch.'], ['Smog', 'Fog mixed with smoke, or exhaust gases cooked by sunlight.']],
    see: 'On a clear autumn evening watch the lowest field you know. Fog forms in the hollow before it forms on the hill.',
    src: [['International Cloud Atlas: Fog and mist', 'https://cloudatlas.wmo.int/en/fog-compared-with-mist.html'], ['NASA Earthdata: Fog', 'https://www.earthdata.nasa.gov/topics/atmosphere/weather-events/fog'], ['Met Office: Mist, fog and haze', 'https://www.metoffice.gov.uk/blog/2025/whats-the-difference-between-mist-fog-and-haze']]
  },
  rain: {
    about: 'rain',
    alt: 'Raindrops hitting a lake at dusk, slowed down until crowns and jets of water stand still.', veil: [26, 16, 40], glow: '#ffcf9a',
    facts: [['1,825 mm', 'The most rain ever measured in 24 hours: Foc-Foc on La Réunion, January 1966.'], ['1 litre', 'One millimetre of rain on one square metre.'], ['A bun', 'The true shape of a large raindrop: flat below, rounded on top.']],
    kin: [['Drizzle', 'Drops under half a millimetre, so light they seem to float.', 'drizzle'], ['Shower', 'Starts and stops suddenly, from a single tall cloud.'], ['Cloudburst', 'So much in so short a time that the ground cannot take it in.'], ['Virga', 'Rain that evaporates on the way down: grey curtains that end in mid-air.'], ['Flash flood', 'A dry valley can fill within minutes, even from a storm that broke far upstream.'], ['The smell of rain', 'Drops hitting dry soil throw tiny bubbles of scented oil into the air. The word for it is petrichor.']],
    see: 'Photograph rain at night, once without the flash and once with it. The streaks turn into drops.',
    src: [['NASA: The anatomy of a raindrop', 'https://gpm.nasa.gov/science/anatomy-of-a-raindrop'], ['USGS: Raindrop shape', 'https://www.usgs.gov/media/images/raindrop-shape-determined-drop-size-and-air-resistance'], ['WMO: Weather records', 'https://public.wmo.int/sites/default/files/2025-07/Table_Records_25Jul2025.pdf']]
  },
  rainbow: {
    about: 'rainbows',
    alt: 'A double rainbow over green fields and woods, under a dark shower.', veil: [16, 22, 12], glow: '#ffe08a',
    facts: [['51°', 'Where the second bow stands, nine degrees outside the first.'], ['Yours only', 'The person beside you sees a bow made by other drops.'], ['About AD 200', 'Alexander of Aphrodisias described the dark band between the bows. It still carries his name.']],
    kin: [['Double rainbow', 'Light that bounced twice inside the drop. Its colours run the other way round.'], ['Fog bow', 'A broad white arc. Fog droplets are too small to keep the colours apart.', 'fogbow'], ['Moonbow', 'The same arc by moonlight, usually too dim for the eye to find its colours.'], ['Glory', 'Small coloured rings around the shadow of your aeroplane on a cloud.', 'glory'], ['Full circle', 'From an aircraft nothing hides the lower half, and the bow closes into a ring.']],
    see: 'Stand with your back to a low sun while it rains in front of you. A garden hose does it too.',
    src: [['International Cloud Atlas: Primary rainbow', 'https://cloudatlas.wmo.int/en/primary-rainbow.html'], ['Atmospheric Optics: The second bow', 'https://atoptics.co.uk/rainbows/ord2form.htm']]
  },
  clouds: {
    about: 'clouds',
    alt: 'Between two storeys of cloud: cumulus tops below, ripples and streaks of ice above.', veil: [8, 18, 38], glow: '#e8f2ff',
    facts: [['10', 'Basic kinds of cloud, in three storeys: high, middle and low.'], ['0.5 g', 'The water in one cubic metre of a fair-weather cumulus.'], ['−50 °C', 'The usual temperature 10 km up. Clouds there are made of ice.']],
    kin: [['Cirrus, cirrocumulus, cirrostratus', 'High up: threads, ripples and veils of ice.'], ['Altocumulus, altostratus', 'In the middle: a flock of small cells, or a grey sheet with a pale sun behind it.'], ['Stratus, stratocumulus, cumulus', 'Low down: a grey lid, a quilt of rolls, and the heaps that children draw.'], ['Nimbostratus, cumulonimbus', 'The tall ones: one rains for hours, the other thunders.'], ['Lenticular cloud', 'A smooth lens that stands still over a mountain while the wind blows through it.'], ['Mammatus', 'Pouches hanging from the underside of a storm cloud.'], ['Breaking waves', 'Fast air sliding over slow air rolls a cloud up like surf. Named after Kelvin and Helmholtz.'], ['Contrail', 'A cloud made by an aircraft: water from its exhaust, frozen in cold air.'], ['Mother-of-pearl clouds', 'Ice clouds in the polar winter, 15 to 25 km up, still in sunlight after dusk.']],
    see: 'Hold your hand out toward a layer of small clouds. If your little finger covers one, it is cirrocumulus. Up to three fingers: altocumulus. More: stratocumulus.',
    src: [['International Cloud Atlas', 'https://cloudatlas.wmo.int/'], ['USGS: How much does a cloud weigh?', 'https://www.usgs.gov/water-science-school/science/how-much-does-a-cloud-weigh'], ['Royal Meteorological Society: Cloud names', 'https://www.rmets.org/metmatters/cloud-names-and-cloud-classifications']]
  },
  heat: {
    about: 'heat',
    alt: 'A desert road with telegraph poles. A lorry, the poles and the cliffs are mirrored in water that is not there.', veil: [58, 34, 18], glow: '#ffb27a',
    facts: [['56.7 °C', 'The highest air temperature on record: Furnace Creek, California, 10 July 1913. Some researchers doubt it.'], ['Half a degree', 'Light has to skim the road at less than about this angle. That is why the water always lies far ahead.'], ['Real light', 'A mirage is not a trick of the mind. You can photograph it.']],
    kin: [['Heatwave', 'Days and nights in a row far hotter than is normal for the place.'], ['Drought', 'Missing water rather than heat, sometimes for years.'], ['Fata Morgana', 'Cold air under warm air bends light the other way and stacks distant coasts into towers.', 'mirage'], ['Shimmer', 'Pockets of warm and cool air passing in front of the distance.'], ['Dust devil', 'A small whirl that rises from hot ground under a clear sky.', 'dustdevil']],
    see: 'Crouch down. The lower your eyes, the closer the false water comes.',
    src: [['Hong Kong Observatory: Mirage', 'https://www.weather.gov.hk/en/Observatorys-Blog/104520/Mirage'], ['International Cloud Atlas: Mirage', 'https://cloudatlas.wmo.int/en/mirage.html'], ['WMO: Weather records', 'https://public.wmo.int/sites/default/files/2025-07/Table_Records_25Jul2025.pdf']]
  },
  dust: {
    about: 'dust storms',
    alt: 'A wall of dust taller than a mountain rolling toward a small desert town with palms.', veil: [54, 32, 12], glow: '#ffc98a',
    facts: [['182 million tonnes', 'The dust that wind carries west out of the Sahara in an average year.'], ['28 million tonnes', 'How much of it falls on the Amazon, where its phosphorus feeds the forest.'], ['Chad', 'Where much of that dust begins: the bed of a vanished lake, the Bodélé Depression.']],
    kin: [['Sandstorm', 'Sand is heavier than dust. Most of it skips along within half a metre of the ground.'], ['Blowing dust', 'Dust lifted by an ordinary strong wind, without a wall.', 'blowingdust'], ['Calima', 'Saharan dust over the Canary Islands. The air turns yellow and dry for days.'], ['Blood rain', 'Rain that falls through desert dust and leaves red-brown spots on cars and windows.']],
    see: 'In southern Europe a milky sky and an ochre film on the cars mean that the air has come from the Sahara.',
    src: [['NASA: Saharan dust feeds the Amazon', 'https://www.nasa.gov/missions/calipso/nasa-satellite-reveals-how-much-saharan-dust-feeds-amazons-plants'], ['Royal Meteorological Society: Haboob', 'https://rmets.org/metmatters/haboob-sandstorm-or-dust-storm'], ['US National Weather Service: Dust storm safety', 'https://weather.gov/safety/wind-dust-storm']]
  },
  storm: {
    about: 'thunderstorms',
    alt: 'A thundercloud with a wide flat anvil, lit orange by the last sun and flickering inside, above a dark lake.', veil: [42, 12, 14], glow: '#ffb48a',
    facts: [['16 million', 'Thunderstorms on Earth in a year.'], ['−60 °C', 'Roughly the temperature at the top of a tall storm, even in summer.'], ['30 to 60 min', 'The life of a single storm cell. Long storms are chains of new cells.']],
    kin: [['Anvil', 'The flat top, where the cloud can rise no further and spreads out.'], ['Shelf cloud', 'A low wedge of cloud along the front edge of the cold air that rushes out of the storm.'], ['Supercell', 'A storm whose rising air rotates. It can live for hours and makes most of the strongest tornadoes.'], ['Downburst', 'Cold air that drops out of a storm, hits the ground and spreads with the force of a tornado.'], ['Squall line', 'Storms standing side by side, sometimes for hundreds of kilometres.']],
    see: 'On a warm afternoon look for a cloud like a cauliflower that grows while you watch. When its top turns smooth and fibrous it has become ice, and lightning is near.',
    src: [['NOAA severe storms laboratory: Thunderstorms', 'https://www.nssl.noaa.gov/education/svrwx101/thunderstorms/'], ['NOAA severe storms laboratory: Types of storm', 'https://www.nssl.noaa.gov/education/svrwx101/thunderstorms/types']]
  },
  lightning: {
    about: 'lightning',
    alt: 'A lightning bolt striking the sea at night beside a lighthouse.', veil: [6, 10, 24], glow: '#cfe0ff',
    facts: [['829 km', 'The longest flash on record, from Texas to near Kansas City, in October 2017.'], ['2 to 3 cm', 'The width of the channel. It looks thicker because it is so bright.'], ['30 minutes', 'How long to stay indoors after the last thunder.']],
    kin: [['Thunder', 'The shock wave of air heated faster than it can move aside.', 'thunder'], ['Sheet lightning', 'Ordinary lightning hidden by a cloud, which lights up as a whole.'], ['St Elmo’s fire', 'A blue glow at the tips of masts and wings in a strong electric field.', 'stelmo'], ['Sprites', 'Red flashes 50 to 90 km up, above big storms. First photographed in 1989, by accident.'], ['Ball lightning', 'Reported for centuries, hardly ever measured, still unexplained.'], ['Volcanic lightning', 'Ash grains rubbing together charge the plume of an eruption.']],
    see: 'Watch from inside a house or a closed car, never from under a tree. Count the seconds until the thunder.',
    src: [['WMO: The longest flash', 'https://wmo.int/media/news/wmo-certifies-megaflash-lightning-record-usa'], ['US National Weather Service: Thunder', 'https://www.weather.gov/safety/lightning-science-thunder'], ['Met Office: Thunder and lightning', 'https://weather.metoffice.gov.uk/learn-about/weather/types-of-weather/thunder-and-lightning']]
  },
  hail: {
    about: 'hail',
    alt: 'A hailstone cut in half and lit through polarising filters: rings of ice crystals in stained-glass colours.', veil: [8, 8, 18], glow: '#d8ccff',
    facts: [['103 km/h', 'The rising air it takes to keep a golf ball of ice in the sky.'], ['5 mm', 'Hail starts at this size. Smaller grains of ice have names of their own.'], ['Not an onion', 'The rings do not count trips up and down. They record the warmth and moisture the stone met on its way.']],
    kin: [['Graupel', 'Also called soft hail or snow pellets: white crumbly balls, a snowflake buried under frozen droplets.', 'snowpellets'], ['Small hail', 'Snow pellets wrapped in a thin shell of ice, halfway to a hailstone.', 'smallhail'], ['Ice pellets', 'Clear frozen raindrops that bounce. In North America they are called sleet.', 'icepellets'], ['Snow grains', 'White specks under one millimetre, the frozen cousin of drizzle.', 'snowgrains']],
    see: 'Press a hailstone against a warm pan until half of it has melted, then hold the flat side against the light and look for the rings.',
    src: [['NOAA: Hail', 'https://noaa.gov/node/10785'], ['NOAA severe storms laboratory: Hail', 'https://nssl.noaa.gov/education/svrwx101/hail'], ['US National Weather Service: The Vivian hailstone', 'https://www.weather.gov/abr/vivianhailstone']]
  },
  tornado: {
    about: 'tornadoes',
    alt: 'A tornado crossing wheat fields behind a farm with a red barn, under a dark green sky.', veil: [28, 28, 14], glow: '#e9edcf',
    facts: [['1,200', 'Tornadoes in the United States in an average year, more than anywhere else.'], ['5 minutes', 'About as long as an average one lasts.'], ['484 km/h', 'Wind measured by radar above Oklahoma on 3 May 1999, give or take 32.']],
    kin: [['Funnel cloud', 'The spinning cone before it reaches the ground. Often it never does.'], ['Waterspout', 'The same over water, usually weaker.', 'spout'], ['Landspout', 'Spins up from the ground under a growing cloud, without a rotating storm.'], ['Gustnado', 'A brief whirl of dust on the edge of a storm’s cold outflow, not joined to the cloud.'], ['Fire whirl', 'A column of flame, spun by the air the fire itself draws in.']],
    see: 'If a tornado seems to stand still, it may be coming straight at you. Go to the lowest floor, into a small room without windows.',
    src: [['US National Weather Service: The EF scale', 'https://www.weather.gov/oun/efscale'], ['NOAA: Tornado questions', 'https://www.noaa.gov/tornado-faq'], ['US National Weather Service: 3 May 1999', 'https://www.weather.gov/oun/events-19990503']]
  },
  winds: {
    about: 'the great winds',
    alt: 'The Earth seen from space with bright trails that follow the wind over oceans and continents.', veil: [4, 8, 18], glow: '#bfe0ff',
    note: 'The trails follow a simplified model of the average winds of each month, not measured data.',
    facts: [['442 km/h', 'The jet stream can blow even faster than this, 6 to 13 km above the ground.'], ['1,670 km/h', 'How fast the ground at the equator travels east. Near the poles it hardly moves. That difference bends the winds.'], ['30°', 'The latitude where air that rose at the equator sinks again. Most of the great deserts lie near it.']],
    kin: [['Jet stream', 'A narrow river of fast air at the height of airliners.'], ['Trade winds', 'Steady easterlies on both sides of the equator. Sailing ships crossed oceans on them.'], ['Monsoon', 'A wind that changes direction with the season.'], ['Doldrums', 'The calm, stormy belt where the trade winds of both halves meet.'], ['Front', 'The line where warm air meets cold air and has to climb over it.'], ['Polar vortex', 'A whirl of very cold air high above each pole in winter.']],
    see: 'Long streaks of cirrus racing across a calm day often mark the jet stream far above you.',
    src: [['NOAA JetStream: The jet stream', 'https://www.noaa.gov/jetstream/global/jet-stream'], ['NASA: Monsoon season in India', 'https://gpm.nasa.gov/applications/summer-monsoon-season-ends-india']]
  },
  hurricane: {
    about: 'hurricanes',
    alt: 'A hurricane seen from orbit: white spiral bands around a clear dark eye, over a blue ocean.', veil: [8, 20, 46], glow: '#eaf4ff',
    facts: [['2,220 km', 'The width of Typhoon Tip in October 1979, the largest on record.'], ['119 km/h', 'The steady wind at which a tropical storm becomes a hurricane.'], ['June to November', 'The Atlantic season. Storms can form outside it.']],
    kin: [['Typhoon', 'The name in the north-west Pacific.'], ['Cyclone', 'The name in the Indian Ocean and the South Pacific.'], ['Eyewall', 'The ring of cloud around the eye, with the strongest wind and rain.'], ['Storm surge', 'The sea pushed onto the land by the wind. It is often the deadliest part.'], ['Medicane', 'A small storm of a similar kind that sometimes forms over the Mediterranean.']],
    see: 'Satellite pictures of every storm are public and renewed every few minutes. Look for the moment when the eye opens.',
    src: [['NOAA: How do hurricanes form?', 'https://oceanservice.noaa.gov/facts/how-hurricanes-form.html'], ['NOAA: Why warm water?', 'https://www.aoml.noaa.gov/hrd/tcfaq/A16.html'], ['Guinness World Records: Largest tropical cyclone', 'https://www.guinnessworldrecords.com/world-records/largest-tropical-cyclone']]
  },
  sunset: {
    about: 'sunsets',
    alt: 'The sun setting into the sea under rippled clouds, with a path of light on the water and a small sailing boat.', veil: [52, 24, 12], glow: '#ffd9a0',
    facts: [['Already gone', 'When the sun seems to touch the horizon it has really set. Bent light is showing it to you.'], ['2 minutes', 'How long the disc takes to sink at the equator. The nearer the poles, the longer.'], ['Blue elsewhere', 'The light you are missing is somebody else’s midday sky.']],
    kin: [['Crepuscular rays', 'Shafts of light between the shadows of clouds. They are parallel, and only seem to fan out.'], ['Belt of Venus', 'The pink band opposite the sunset, above the blue-grey shadow of the Earth.'], ['Green flash', 'For a second or two the last edge of the sun turns green.'], ['Blue hour', 'After sunset, ozone high in the air colours the light deep blue.'], ['Alpenglow', 'Mountains that still glow red when the sun has left the valley.']],
    see: 'Turn your back on it. In the east the shadow of the Earth is rising under a band of pink.',
    src: [['San Diego State University: Green flashes explained', 'https://aty.sdsu.edu/explain/explain.html'], ['International Cloud Atlas: Light in the sky', 'https://cloudatlas.wmo.int/en/photometeors.html']]
  },
  snow: {
    about: 'snow',
    alt: 'A single six-armed snow crystal growing in mid-air in front of a lilac sky.', veil: [38, 26, 62], glow: '#eef2ff',
    facts: [['5,000', 'Snow crystals photographed by Wilson Bentley, a farmer in Vermont, starting on 15 January 1885.'], ['10 to 1', 'About ten centimetres of fresh snow melt into one of water.'], ['Hundreds', 'Of crystals can make up one large flake. They hook together on the way down.']],
    kin: [['Diamond dust', 'Tiny ice crystals that form in clear, very cold air and glitter as they drift.', 'diamonddust'], ['Wet snow', 'Flakes that have begun to melt. In Britain snow mixed with rain is called sleet.'], ['Thundersnow', 'A thunderstorm that snows. The snow swallows most of the thunder.'], ['Avalanche', 'A slope whose layers of snow no longer hold on to each other.'], ['Snow rollers', 'Hollow cylinders of snow, rolled up by the wind.']],
    see: 'Catch flakes on a dark glove that has been outside for a while, and look at them through a magnifying glass.',
    src: [['Kenneth Libbrecht: Snow crystals', 'https://arxiv.org/abs/1910.09067'], ['Smithsonian Archives: Wilson A. Bentley', 'https://siarchives.si.edu/node/34179']]
  },
  blizzard: {
    about: 'blizzards',
    alt: 'A log cabin with lit windows, snowy spruces and street lamps in blowing snow at night. A cat sits in the window.', veil: [18, 20, 40], glow: '#ffd9a0',
    facts: [['−23 °C', 'What −10 °C feels like on bare skin in a wind of 60 km/h.'], ['90 % air', 'What fresh snow is made of. That is why it swallows sound and keeps the ground warm.'], ['No new snow', 'If the wind lifts only old snow, it is called a ground blizzard.']],
    kin: [['Whiteout', 'White below, white above, no shadows and no horizon.'], ['Drifting snow', 'Loose snow moving below eye level.', 'blowing'], ['Snowdrift', 'Behind a wall or a fence the wind slows down and drops its load.'], ['Snow squall', 'A short, violent burst of snow that can close a road in minutes.'], ['Lake-effect snow', 'Cold air crosses warmer water, fills with vapour and unloads it on the far shore.'], ['Cornice', 'A lip of snow the wind builds out over the edge of a ridge.']],
    see: 'If snow traps your car, stay with it. Run the engine for about ten minutes an hour and keep the exhaust clear of snow.',
    src: [['US National Weather Service: Snow safety', 'https://www.weather.gov/safety/winter-snow'], ['US National Weather Service: What is a blizzard?', 'https://forecast.weather.gov/glossary.php?word=BLIZZARD']]
  },
  icestorm: {
    about: 'ice storms',
    alt: 'A twig with red berries, every part of it cased in clear ice with small icicles.', veil: [46, 30, 34], glow: '#ffd8c0',
    facts: [['100 mm', 'The freezing rain that fell on parts of Quebec and Ontario from 4 to 10 January 1998.'], ['4 million', 'More people than this lost their electricity in that storm.'], ['1,000', 'More steel towers than this went down under the ice.']],
    kin: [['Freezing rain', 'Colder than 0 °C and still liquid, until it touches something.', 'freezingrain'], ['Freezing drizzle', 'The same with finer drops. It can coat a road unnoticed.', 'freezingdrizzle'], ['Black ice', 'The same clear film on asphalt. Nothing about it is black but the road.'], ['Icicles', 'Water that runs down and freezes before it can let go.']],
    see: 'When it rains just below 0 °C, look at twigs, railings and car aerials. Thin things ice over before the road does.',
    src: [['The Canadian Encyclopedia: Ice storm 1998', 'https://www.thecanadianencyclopedia.ca/en/article/ice-storm-1998'], ['US National Weather Service: Measuring ice', 'https://www.weather.gov/jkl/measure_icing'], ['International Cloud Atlas: Hydrometeors', 'https://cloudatlas.wmo.int/en/hydrometeors.html']]
  },
  halo: {
    about: 'halos',
    alt: 'A ring of light around the sun with two bright false suns, above a snowfield where a person shades their eyes.', veil: [14, 30, 62], glow: '#fff1c4',
    facts: [['100 days', 'In a year, about, with a ring around the sun somewhere over Europe. Rainbows are rarer.'], ['46°', 'A second, much fainter ring can appear at this distance. Few people ever notice it.'], ['Rain on the way', 'That thin cloud is often the front edge of a warm front, so a halo can announce rain or snow.']],
    kin: [['Upside-down rainbow', 'The circumzenithal arc: a bright smile of colour high overhead, only while the sun is lower than 32°.'], ['Light pillar', 'Flat crystals mirror a street lamp or a low sun as a column of light.'], ['Corona', 'Small coloured rings close around the moon or sun, made by water droplets.', 'corona'], ['Moon halo', 'The same 22° ring at night.', 'lunarhalo'], ['Iridescence', 'Mother-of-pearl colours in thin clouds near the sun.']],
    see: 'Hide the sun behind a post or a roof and never look straight at it. Stretch out your arm and spread your fingers: from thumb to little finger is about 20°, nearly the radius of the ring.',
    src: [['Royal Meteorological Society: Haloes and sun dogs', 'https://www.rmets.org/metmatters/haloes-and-sun-dogs'], ['Atmospheric Optics: How often halos appear', 'https://www.atoptics.co.uk/halo/common.htm'], ['International Cloud Atlas: Circumzenithal arc', 'https://cloudatlas.wmo.int/en/circumzenithal-arc.html']]
  },
  aurora: {
    about: 'the aurora',
    alt: 'Green and violet curtains of aurora over snowy mountains, mirrored in a dark lake.', veil: [4, 14, 26], glow: '#a9ffd6',
    facts: [['100 to 200 km', 'The height of the green light. The red hangs above it.'], ['15 hours', 'The fastest storms from the sun need about this long to reach us. Most take one to three days.'], ['Two at once', 'When the north lights up, so does the south. Few people live there to see it.']],
    kin: [['Southern lights', 'The same ring around the South Pole: aurora australis.'], ['STEVE', 'A thin mauve ribbon beside the aurora, named by amateur photographers in Alberta in 2016.'], ['Airglow', 'The night air glows faintly everywhere, all the time, as it gives back what sunlight did to it by day.'], ['Noctilucent clouds', 'Ice clouds some 80 km up that shine electric blue on summer nights.']],
    see: 'Go north between September and March, away from street lamps, and give your eyes twenty minutes. A phone camera sees the colours sooner than you do.',
    src: [['NASA: Auroras', 'https://science.nasa.gov/sun/auroras'], ['NOAA: Tips for viewing the aurora', 'https://www.spaceweather.gov/content/tips-viewing-aurora'], ['NOAA: Storms from the sun', 'https://www.spaceweather.gov/phenomena/coronal-mass-ejections'], ['NASA: The storm of May 2024', 'https://science.nasa.gov/solar-system/solar-physics/how-nasa-tracked-the-most-intense-solar-storm-in-decades/']]
  }
};

// The signs. Those marked with a dot in SIGN_OWN are ordinary map signs or our own; all others follow the
// tables of the World Meteorological Organization's International Cloud Atlas.
// 48 x 48, drawn with a round pen. A leading "f" fills the shape.
const SIGN = {
  wind: ['M7 38L41 38M41 38L37 38M10 38L4 24M17 38L11 24M24 38L20.500 30', 'f M41 34.500a3.500 3.500 0 1 1 0 7a3.500 3.500 0 1 1 0-7'],
  dew: ['M7 35L41 27', 'f M13 33.600a11 11 0 0 1 21.500-5z'],
  hoar: ['M8 33L40 25M8 33L6 25M40 25L38 17'],
  rime: ['M10 12L24 37L38 12'],
  fog: ['M8 15H40M8 24H40M8 33H40'],
  mist: ['M8 19H40M8 29H40'],
  haze: ['M24 24C19 15 8 15 8 24S19 33 24 24S40 15 40 24S29 33 24 24'],
  rain: ['f M24 16a8 8 0 1 1 0 16a8 8 0 1 1 0-16'],
  drizzle: ['f M24 13a7 7 0 0 1 7 7.500C31 28 26 33 19 36C22 32.500 23.500 30 23.700 27A7 7 0 0 1 24 13'],
  rainbow: ['M7 34A17 17 0 0 1 41 34'],
  fogbow: ['M7 32A17 17 0 0 1 41 32M7 39H41'],
  glory: ['M24 8a13 13 0 1 1 0 26a13 13 0 1 1 0-26M24 14.500a6.500 6.500 0 1 1 0 13a6.500 6.500 0 1 1 0-13M24 34V41M19 41H29'],
  clouds: ['M8 33H40M12 33A12 12 0 0 1 36 33'],
  mirage: ['M6 17C16 34 32 34 42 17M6 31C16 14 32 14 42 31'],
  dustdevil: ['M16 11C27 7 37 13 29 17C20 21 12 17 20 14C31 11 37 20 28 24C21 27 14 24 21 21C29 19 33 27 27 30C22 32 18 30 22 28C27 27 28 33 24 39'],
  dust: ['M30 16C27 10 17 11 18 17.500C19 23.500 30 23.500 30 30.500C30 37.500 20 38 17.500 32M8 24H39M33 18L39.500 24L33 30'],
  blowingdust: ['M28 17C25.500 11 16 12 17 18C18 23.500 28 24 28 30.500C28 37 18.500 37.500 16 32M36 38V11M31.500 16L36 10.500L40.500 16'],
  storm: ['M12 38V11H34M34 11L22 23L33 25L24 38M24 31V38.500H31'],
  lightning: ['M31 8L15 25H32L18 40M18 32V40.500H26.500'],
  thunder: ['M10 12H38M24 12V38'],
  stelmo: ['M15 9L29 20L17 25L33 39M33 30V39.500H23.500'],
  hail: ['f M24 10L40 37H8Z'],
  smallhail: ['M24 11L39 36.500H9Z'],
  icepellets: ['M24 11L39 36.500H9Z', 'f M24 24.500a3.600 3.600 0 1 1 0 7.200a3.600 3.600 0 1 1 0-7.200'],
  snowgrains: ['M24 11L38 36H10Z M6 28H42'],
  snowpellets: ['M24 24L36 42H12Z M24 5V19M18 8.500L30 15.500M30 8.500L18 15.500'],
  spout: ['M15 9C23 18 23 30 15 39M33 9C25 18 25 30 33 39'],
  winds: ['M7 15C16 9 24 21 33 15M29 10.500L35.500 14L31 20M13 33C22 27 30 39 39 33M35 28.500L41.500 32L37 38'],
  hurricane: ['M24 15.500a8.500 8.500 0 1 1 0 17a8.500 8.500 0 1 1 0-17M15.500 24C15.500 15 22 9 33 8M32.500 24C32.500 33 26 39 15 40'],
  sunset: ['M5 33H43M13 33A11 11 0 0 1 35 33M24 8V16M20 12.500L24 16.500L28 12.500M9 17L12.500 20.500M39 17L35.500 20.500'],
  snow: ['M24 8V40M10.150 16L37.850 32M37.850 16L10.150 32'],
  diamonddust: ['M7 24H41M15 16L7 24L15 32M33 16L41 24L33 32'],
  blowing: ['M7 24H40M33.500 17.500L40.500 24L33.500 30.500M24 40V8M17.500 14.500L24 7.500L30.500 14.500'],
  glaze: ['M7 27C7 17 19 16 24 24S41 31 41 21'],
  freezingrain: ['M5 27C5 15 19 15 24 24S43 33 43 21', 'f M14 22.500a4 4 0 1 1 0 8a4 4 0 1 1 0-8'],
  freezingdrizzle: ['M5 26C5 14 19 14 24 24S43 34 43 22', 'f M14 20.500a4 4 0 0 1 4 4.300C18 29 15 32 11 33.700C13 31.700 13.800 30.200 13.900 28.500A4 4 0 0 1 14 20.500'],
  halo: ['M24 9a15 15 0 1 1 0 30a15 15 0 1 1 0-30M24 9V39M9 24H39'],
  corona: ['M24 9a15 15 0 1 1 0 30a15 15 0 1 1 0-30M24 9V39'],
  lunarhalo: ['M20 8A16 16 0 0 1 20 40ZM20 24H36M28 11V37'],
  aurora: ['M12 34A12 12 0 0 1 36 34M7 34H41M24 14V22M10 18L14.500 24M38 18L33.500 24']
};
const SIGN_OWN = ['wind', 'clouds', 'winds', 'hurricane', 'sunset'];
const signSVG = (k, cls = 'sign') => `<svg class="${cls}" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${(SIGN[k] || []).map(d => d.startsWith('f ') ? `<path class="solid" d="${d.slice(2)}"/>` : `<path d="${d}"/>`).join('')}</svg>`;
