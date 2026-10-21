# Wave 2 review

93 hotel files across 10 new regions, built from "goldilocks_hotels_sent_to_chat" and "Goldilocks hotels and rooms standardized" on 2026-10-20. All import as hidden drafts.

Run `supabase/migrations/20261020090000_wave_2_destinations.sql` in the Supabase SQL Editor before the first import: the importer needs each region to exist.

What every file still needs from you: a hotel photo and a room photo, and a read of the room wording. Room details come from the research sheets and have not been re-checked against each hotel site, so `lastVerifiedAt` is empty. Price levels are left empty for you to set from Fora.

Because the importer saves the destination name as the hotel's city, each file's `neighborhood` carries the real town and area (e.g. "Gora, Hakone").

## Needs your decision before publishing

- **abrAsus house Fuji** (Kyoto & Beyond Tokyo): Private villa rental. Your call whether it fits the list.
- **Gion Elite Terrace** (Kyoto & Beyond Tokyo): Serviced townhouse rental. Your call whether it fits the list.
- **Hotel June West LA** (California): Boutique hotel in Los Angeles (not coastal like the rest of the region). Your call whether it fits the list.
- **Kira Kira, Niseko** (Kyoto & Beyond Tokyo): Private ski chalet. Your call whether it fits the list.
- **KOI Chalet, Niseko** (Kyoto & Beyond Tokyo): Private ski chalet. Your call whether it fits the list.
- **Minn Gion** (Kyoto & Beyond Tokyo): Aparthotel. Your call whether it fits the list.
- **Minn Kiyomizu Gojo** (Kyoto & Beyond Tokyo): Aparthotel. Your call whether it fits the list.
- **Petit Palace Boquería Garden** (Spain): Four-star city hotel apartment. Your call whether it fits the list.
- **Silver Dream by H2 Life, Niseko** (Kyoto & Beyond Tokyo): Private ski chalet. Your call whether it fits the list.
- **Stanford Inn by the Sea** (California): Independent inn: check star level. Your call whether it fits the list.
- **The One Villa Crete** (Greece): Private villa rental. Your call whether it fits the list.
- **El Palace** (Spain): the family option is two Junior Suites plus a Single Room; I couldn't confirm they connect, so it's marked unknown and will stay hidden until confirmed.
- **The Hotel Seiryu Kyoto Kiyomizu**: the Executive Twin is listed for 5 with two double beds. Confirm how the 5th guest sleeps.
- **Amanzoe** and **Amangiri** (poster hotels): Aman doesn't publish a maximum for its villas. I listed the Three- and Four-Bedroom Villas at Amanzoe and the Four-Bedroom Mesa Home at Amangiri at two guests per bedroom. Confirm through Fora.
- **The Royal Hawaiian** (poster hotel): confirmed. The Queen Ka'ahumanu Suite sleeps 6 (hotel site).
- **Mexico poster hotel**: Grand Velas Riviera Maya (chosen Oct 20). Its Zen Grand Presidential Nature View Suite sleeps 6. Hacienda de San Antonio was dropped: one extra child per suite and no mention of connecting suites, so no setup for 5.

- **Silver Dream by H2 Life, Niseko**: kept as a draft until you confirm you can book a commissionable rate. Its file has a `keepDraft` note, so the import never publishes it; delete that line when you are ready.

## Held back (not built)

- **LYRA by NOZO**: Not open yet (completion expected December 2026).
- **Dormy Inn Premium Osaka Kitahama Hot Springs**: Budget business hotel, not 4 or 5 star.
- **Hilton Tokyo Bay**: In Urayasu next to Tokyo Disney: belongs on the Tokyo page, not this region.
- **InterContinental Yokohama Grand**: Yokohama is a Tokyo day trip: better on the Tokyo page.
- **Mendocino Grove**: Glamping, not a 4- or 5-star hotel.
- **The Nest Glamping**: Glamping, not a 4- or 5-star hotel.
- **Libbear Barton**: Holiday cottages, not a hotel.
- **Restaries at Paradise Farm**: Holiday cottages, not a hotel.
- **SeaSpace**: Self-catering apartments, not a 4- or 5-star hotel.
- **The Lodge at Jackson Hole**: Three-star hotel.
- **Placemakr Salt Lake City Downtown, Apartments by Hilton**: Apartment-style, three-star, in a city rather than ranch country.
- About 50 more confirmed hotels sit in places with only one or two listings (Dubai, Da Nang, the Maldives and others) and stay on hold, as the plan says. Three places now have three each and could become regions later: Austria (Habachklause, Forsthofgut, Krallerhof), Morocco (El Fenn and both Royal Mansours) and Bali (AYANA, Capella Ubud, Amandari).

## Kyoto & Beyond Tokyo (22)

### abrAsus house Fuji
`abrasus-house-fuji.json` · Narusawa, Yamanashi · https://abrasushouse.jp/
- Entire Villa (two bedrooms): sleeps 6; 4 semi-double beds in one bedroom and 2 in the other (single unit)
  - Research note: Entire villa (2 bedrooms, one group per day): Private whole-villa rental (one group/day) with Mt Fuji views from every room, sauna, dual bathtubs, dog-friendly. 687 m2 site incl. walled garden. Not a full-service hotel (no on-site restaurant/staff services).

### Aman Kyoto
`aman-kyoto.json` · Takagamine, Kyoto · https://www.aman.com/resorts/aman-kyoto
- Takagamine Pavilion: sleeps 6; two king bedrooms and a tatami room (single unit)
- Washigamine Pavilion: sleeps 6; two king bedrooms and a tatami room (single unit)
  - Research note: Takagamine Pavilion: 6 persons max (including children of all ages);
  - Research note: Washigamine Pavilion: 6 persons max (including children of all ages);

### Amanemu
`amanemu.json` · Shima, Mie · https://www.aman.com/resorts/amanemu
- Two-Bedroom Mori Villa: sleeps 6; King and Twin beds (single unit)
- Two-Bedroom Sora Villa: sleeps 6; King and Twin beds (single unit)
- Two-Bedroom Tsuki Villa: sleeps 6; King and Twin beds (single unit)

### FAV LUX Hidatakayama
`fav-lux-hidatakayama.json` · Takayama, Gifu · https://www.fav-lux.com/hotel/hidatakayama/
- Deluxe Family Suite: sleeps 6; 2 Queen + 1 Sofa Bed (single unit)
- Executive Bunk Suite: sleeps 6; 2 Double + 1 Bunk (single unit)
- Premium Japanese-Style Suite: sleeps 5; 2 Twin + 3 Futon (single unit)

### Fuji Speedway Hotel - The Unbound Collection by Hyatt
`fuji-speedway-hotel-the-unbound-collection-by-hyatt.json` · Oyama, Shizuoka · https://www.hyatt.com/unbound-collection/en-US/tyozu-fuji-speedway-hotel
- Villa with Private Garage: sleeps 5; 2 twin beds, plus extra bedding for up to 5 guests (single unit)
  - Research note: Villa (private garage): Villa is the largest unit (5 guests). Deluxe, Deluxe Corner and Grand Prix Suites take 4. Mt Fuji and racetrack views, motorsport museum. Hyatt official page not confirmed (the URL tried redirected to another hotel).

### Gion Elite Terrace
`gion-elite-terrace.json` · Gion, Kyoto · no official link found yet
- Deluxe Suite with Sauna: sleeps 5; 2 Queen beds + sofa bed (single unit)
  - Research note: Deluxe Suite with Sauna: Aparthotel with private saunas in some rooms; garden view. Family Twin Room and Japanese Modern Twin (futons) sleep 4. Breakfast available for JPY 2,100 per adult.

### Gora Kadan Fuji
`gora-kadan-fuji.json` · Oyama, Shizuoka · https://www.gorakadan.com/fuji/
- Garden Suite with Open Air Big Stone Bath “mine”: sleeps 6; 2 twin + futons (tatami) (single unit)
- Garden Suite with Open Air Big Stone Bath “roku”: sleeps 6; futons (tatami) (single unit)
- Villa Suite “hare”: sleeps 6; futons (tatami) (single unit)
- Roof Top Suite “hana”: sleeps 5; 2 twin + futons (tatami) (single unit)
- Roof Top Suite “kei”: sleeps 5; 2 twin + futons (tatami) (single unit)
- Villa Suite “ame”: sleeps 5; 2 twin + futons (tatami) (single unit)
- Villa Suite “yuki”: sleeps 5; futons (tatami) (single unit)
  - Research note: Garden Suite with Open Air Big Stone Bath “mine”: Occupancy up to 6; open-air bath + steam sauna.
  - Research note: Garden Suite with Open Air Big Stone Bath “roku”: Occupancy up to 6; open-air bath + indoor bath.
  - Research note: Roof Top Suite “hana”: Occupancy up to 5; may connect with Roof Top Suite “Kaze”.

### Gora Kadan Hakone
`gora-kadan-hakone.json` · Gora, Hakone · https://www.gorakadan.com/hakone/
- Annex Kakou: sleeps 6; 2 twin + futons (tatami) (single unit)
- Bettei Suite Akatsuki: sleeps 6; 2 twin + futons (tatami) (single unit)
- Bettei Suite Shinonome: sleeps 6; 2 twin + futons (tatami) (single unit)
- Kadan Suite with Jacuzzi & Steam Sauna: sleeps 5; futons (tatami) (single unit)
- Kadan Suite with Open-air Bath Aoi: sleeps 5; futons (tatami) (single unit)
- Kadan Suite with Panoramic Wooden Bath Ajisai / Rindo: sleeps 5; futons (tatami) (single unit)
  - Research note: Annex Kakou: Guests 1-6; Open-air big stone bath + steam sauna.
  - Research note: Bettei Suite Akatsuki: Guests 1-6; Open-air big stone bath + steam sauna.
  - Research note: Bettei Suite Shinonome: Guests 1-6; Room areas listed by space (m²). Panoramic stone bath, sauna. 4K Smart TV.

### Hoshino Resorts KAI Tsugaru
`hoshino-resorts-kai-tsugaru.json` · Owani, Aomori · https://hoshinoresorts.com/ja/hotels/kaitsugaru/
- Japanese-style Room FA5: sleeps 5; Bed details not published; confirm with the hotel (single unit)

### Hoshino Resorts RISONARE Yatsugatake
`hoshino-resorts-risonare-yatsugatake.json` · Hokuto, Yamanashi · https://hoshinoresorts.com/en/hotels/risonareyatsugatake/
- Two-Bedroom Suite: sleeps 5; 2 twin beds, plus extra bedding for up to 5 guests (single unit)
  - Research note: Suite, 2 Bedrooms: Very family-focused resort: indoor wave pool, kids' play facilities. Residence Terrace/Maisonette (753 sq ft) sleep 4. Breakfast extra (JPY 2,800 adult / 1,960 child).

### Iizukatei
`iizukatei.json` · Nakagawa-machi, Tochigi · no official link found yet
- Private residence (Shintaku): sleeps 5; 2 bedrooms with semi-double beds (single unit)
  - Research note: Private residence (Shintaku): Restored 200-year-old farmhouse. Each of 5 residences sleeps 4–5. Private hot-spring baths. Official website not confirmed.

### Kira Kira, Niseko
`kira-kira-niseko.json` · Hirafu, Niseko · https://www.samuraisnow.com/node/1842
- Five-Bedroom Penthouse: sleeps 10; Bedroom 1 King; Bedroom 2 King or 2 singles; Bedroom 3 Queen; Bedroom 4 King; Bedroom 5 Queen (single unit)
  - Research note: 5 Bedroom Penthouse: Assumed to be Kira Kira in Niseko Hirafu (matches the shuttle and drying room). Two-level penthouse with rooftop jacuzzi, laundry, home theater, private ski-lift shuttle and a 7-min walk to Ace Family lifts. Also has 1-,

### KOI Chalet, Niseko
`koi-chalet-niseko.json` · Niseko, Hokkaido · https://www.samuraisnow.com/node/5255126
- Four-Bedroom Chalet: sleeps 10; 4 bedrooms, each with a king bed and its own bathroom; up to 2 extra futons (single unit)
  - Research note: 4-bedroom chalet (whole house): Private chalet rental, not a full-service hotel, managed by SamuraiSnow. It has a family onsen bath, free door-to-door ski shuttle, baby cot and high chair, washer/dryer and a ski room. It is 4 min to Niseko Village lift

### Marufukuro
`marufukuro.json` · Kyoto · no official link found yet
- Adjoining Superior Twin and Standard Twin: sleeps 5; 2 twin beds in each room, plus an extra single bed on request (adjoining)
  - Research note: Adjoining superior twin/Standard Twin: We have "adjoining rooms" available, which allow you to move between adjacent rooms without going out into the hallway by simply closing the door in front of them. If you reserve both a standard twin and a superior twin 

### Minn Gion
`minn-gion.json` · Gion, Kyoto · no official link found yet
- Premium Apartment: sleeps 5; 2 bedrooms (single unit)
  - Research note: Premium Apartment: Aparthotel with 9 units, 1 min from Gion Shirakawa. Two-bedroom apartments (52-62 m2) sleep 5. Midscale.

### Minn Kiyomizu Gojo
`minn-kiyomizu-gojo.json` · Kiyomizu-Gojo, Kyoto · no official link found yet
- Premium Suite: sleeps 5; 2 Twin beds, 1 twin sofa bed, 2 twin futons (single unit)
  - Research note: Premium Suite: Apartment hotel with contactless check-in and no full-service amenities. Address: 4-432-6 Gojohashihigashi, Higashiyama-ku. Moderate 4-bed Japanese-style unit sleeps 4.

### Shishi-Iwa House Karuizawa
`shishi-iwa-house-karuizawa.json` · Karuizawa, Nagano · http://www.shishiiwahouse.jp/
- SSH No.01 VILLA: sleeps 7; Bed details not published; confirm with the hotel (single unit)
  - Research note: SSH No.01 VILLA: Booked as an entire villa: three or four rooms over two levels share a simple kitchen and private garden entrance; interior door opens into the Grand Room.

### Silver Dream by H2 Life, Niseko
`silver-dream-by-h2-life-niseko.json` · Hirafu, Niseko · https://www.h2life.com/
- Silver Dream Five-Bedroom Residence: sleeps 12; 5 bedrooms; bed mix to confirm (single unit)
  - Research note: Silver Dream (5-bedroom Luxury Collection residence): H2 Life is a Niseko serviced-accommodation/chalet manager, not a single hotel. Largest options: Silver Dream (5BR, 12 guests), Gustav's Hideaway (4BR, 12 guests, Lower Hirafu), Yukihyo (5BR, 11 guests, Soga). Personalize

### Six Senses Kyoto
`six-senses-kyoto.json` · Higashiyama, Kyoto · https://www.sixsenses.com/kyoto
- Three Bedroom Penthouse Suite: sleeps 6; two king bedrooms and a 2 twin bedroom each with an ensuite bathroom (single unit)
- Two Bedroom Suite: sleeps 6; 1 King Bed, connecting 2 doubles, baby cot on request (connecting)
  - Research note: Three Bedroom Penthouse Suite: Secluded on the top floor of the hotel and featuring artwork that blends Japanese folklore with soothing modern Kyoto design, the penthouse suite is an oasis of calm. The Three Bedroom Penthouse Suite features two king b

### Tachibana Shikitei
`tachibana-shikitei.json` · Kaga, Ishikawa · no official link found yet
- Japanese-Western Room with Open-Air Bath: sleeps 5; 2 Twin beds + 3 futons (single unit)
  - Research note: Japanese-Western Room with Open-Air Bath: Several room types sleep 5 (max); none sleep 6+. Private open-air thermal baths on terraces; dining included plans typical of ryokan.

### The Hotel Seiryu Kyoto Kiyomizu
`the-hotel-seiryu-kyoto-kiyomizu.json` · Higashiyama, Kyoto · https://www.seiryukiyomizu.com/en/
- Executive Twin: sleeps 5; 2 double beds (single unit)
  - Research note: Executive Twin: Panoramic Terrace Twin (654 sq ft) also sleeps 5; Panoramic Suite is 1,475 sq ft, 1 king, sleeps 5. Room details from Expedia listing.

### YuYu Hakone
`yuyu-hakone.json` · Hakone · no official link found yet
- Family Room (Japanese-style): sleeps 6; 6 single futons on tatami, plus living area (single unit)
  - Research note: Family Room (Japanese-style): Matched to 'YuYu Hakone - Private Open Air Onsen Usage Guaranteed' at Motohakone 159-22 (most likely match). Private outdoor onsen, playground, pet-friendly. Traditional room sleeps 4. Small ryokan, not full-service luxu

## The Italian Countryside (17)

### Aethos Sardinia
`aethos-sardinia.json` · Cannigione, Sardinia · https://aethos.com/destination-stay/sardinia
- Three-Bedroom Aethos Signature Pool Suite: sleeps 6; 3 bedrooms (King primary) (single unit)
  - Research note: Three-Bedroom Aethos Signature Pool Suite: Largest unit, private pool, sea views. Alt: Two-Bedroom Aethos Pool Suite (115 m², sleeps 4). Formerly Villa del Golfo. 6 restaurants, outdoor pool.

### Aman Rosa Alpina
`aman-rosa-alpina.json` · San Cassiano, South Tyrol · https://www.aman.com/hotels/aman-rosa-alpina
- Aman Suite: sleeps 6; 2 bedrooms, each with King bed and en-suite (single unit)
  - Research note: Aman Suite: Factsheet lists Zeno Suite (145 m2, 1-2 bedrooms) as sleeping up to 8 and Rosa Alpina Suite (1-2 bedrooms) up to 4. Children's playroom with climbing wall.

### Borgo Egnazia
`borgo-egnazia.json` · Savelletri di Fasano, Puglia · https://www.borgoegnazia.com/
- Casa (private villa), 3 bedrooms: sleeps 6; 3 ensuite double or twin bedrooms over 3 floors (single unit)
  - Research note: Casa (private villa), 3 bedrooms: 27 villas sleep 6+, private walled garden with pool, 2 living rooms; 4 adjoining villas can form a supervilla. Casettas (1-2 bed townhouses) also suit families. Kids clubs 6 mo-16 yrs.

### Castiglion del Bosco, A Rosewood Hotel
`castiglion-del-bosco-a-rosewood-hotel.json` · Montalcino, Tuscany · https://www.rosewoodhotels.com/en/castiglion-del-bosco
- Villa Gauggiole: sleeps 8; Main house with master bedroom, double bedroom and twin bedroom, plus separate guest house and pool house (single unit)
  - Research note: Villa Gauggiole: Hotel suites max 3 guests; 10 private villas (2-6 bedrooms) sleep 5-8 with private pools. Villa Alba (2BR, 225 m2) and Villa Oliviera (3BR, 417 m2) sleep 6. Seasonal property. Rates on request.

### Chalet Al Foss Alp Resort
`chalet-al-foss-alp-resort.json` · Vermiglio, Trentino · https://www.hotelchaletalfoss.it/en/
- Alpine Lodge: sleeps 6; Two bedrooms (bed types not published) (single unit)
  - Research note: Alpine Lodge: 45 m², 2 bedrooms, 2 bathrooms (4–6 guests). Only 3 units.

### COMO Castello Del Nero
`como-castello-del-nero.json` · Tavarnelle Val di Pesa, Tuscany · https://www.comohotels.com/italy/como-castello-del-nero
- Villa San Luigi: sleeps 12; 5 en-suite bedrooms across three buildings (single unit)
  - Research note: Villa San Luigi: Sleeps up to 10 adults + 2 children; private 16m pool, in-villa chef breakfast; floor plan PDF on site. Alt: Podere San Filippo 1-3 bedroom self-catering apartments; interconnecting castle suites.

### Feuerstein Nature Family Resort
`feuerstein-nature-family-resort.json` · Pflersch, South Tyrol · https://www.feuerstein.info/en/
- Chalet Bergkristall: sleeps 6; Master bedroom with double bed; separate children's room with 2 bunk beds (single unit)
  - Research note: Chalet Bergkristall: Family resort for families only. Larger units: Family Suite Saphir (105 m², from EUR 570 pp) and Penthouse Suite Azurit (105 m², from EUR 555 pp); their configurations were not checked. Family Room Quarzit (40 m²) sleeps

### Gardena Grödnerhof Hotel & Spa
`gardena-grodnerhof-hotel-spa.json` · Ortisei, South Tyrol · https://www.gardena.it/en
- Chalet Garden Suite: sleeps 6; 2 bedrooms with king or twin beds, plus a sofa bed (single unit)
  - Research note: Chalet Garden Suite: Chalet suites (Alpe/Panorama/Attico, 75-100 m², from USD 1,383) also have 2 bedrooms and sleep 6, reached by a heated underground passage. Superior I (47 m², 2 bedrooms) sleeps 5. Relais & Châteaux member with spa and in

### Hotel Cala di Volpe, a Luxury Collection Hotel, Costa Smeralda
`hotel-cala-di-volpe-a-luxury-collection-hotel-costa-smeralda.json` · Porto Cervo, Sardinia · https://www.marriott.com/en-us/hotels/olbcl-hotel-cala-di-volpe-a-luxury-collection-hotel-costa-smeralda/overview/
- Suite, Multiple Beds, Bay View (Harrods Suite): sleeps 6; 3 King beds (single unit)
  - Research note: Suite, Multiple Beds, Bay View (Harrods Suite): Interpreted as the hotel (Albo had no category). Free kids club, children's pool, connecting rooms on request. Expedia lists suite size 323 sq ft, which looks wrong.

### Il Borro
`il-borro.json` · Loro Ciuffenna, Tuscany · https://www.ilborro.it/
- Family Suite, 3 Bedrooms (Countryside): sleeps 6; 3 King beds (single unit)
  - Research note: Family Suite, 3 Bedrooms (Countryside): Relais & Châteaux. Villas: Luxury Villa 4BR (3,767 sq ft, sleeps 8), Traditional Villa 5BR (sleeps 10), Il Borro villa 10BR (sleeps 20, kitchen). 2BR Family Suites sleep 4.

### Il Bottaccio, Relais & Châteaux
`il-bottaccio-relais-chateaux.json` · Montignoso, Tuscany · https://www.relaischateaux.com/us/hotel/il-bottaccio/
- Prestige Suite: sleeps 5; 2 King beds (single unit)
  - Research note: Prestige Suite: Small luxury hotel in 16th-c. olive mill. Prestige Suite is only room for 5; Luxury Suite (91 m², 4 guests, from $862) and Presidential Suite (105 m², 4 guests) are alternatives. Indoor pool, hammam spa, cooking classes.

### Il Falconiere Relais & Spa
`il-falconiere-relais-spa.json` · Cortona, Tuscany · https://relaischateaux.com/us/hotel/relais-il-falconiere-spa
- Winery Master Suite: sleeps 6; King bed, plus extra sleeping space for up to 6 (single unit)
  - Research note: Winery Master Suite: Relais & Châteaux lists family suites, connecting rooms, multi-bedroom villas, babysitting and kids' activities. Suite and Prestige Suite sleep 4.

### Il Salviatino
`il-salviatino.json` · Florence, Tuscany · https://salviatino.com/luxury-suites-in-florence-hotel-salviatino/grand-family-suite/
- Grand Family Suite: sleeps 6; King bed, plus extra beds for children (single unit)
  - Research note: Grand Family Suite: Designed for families of up 6 members, our Grand Family Suite combines a Junior Suite that inter-leading into a Deluxe Room, for a spacious and inviting retreat. With two bedrooms, separate living areas, and two elegant 

### SAN SONNEA Family Dolomites
`san-sonnea-family-dolomites.json` · Lüsen, South Tyrol · https://www.sansonnea.com/family-dolomites/en
- Luxury Mountain Villa: sleeps 10; 2 bedrooms + 1 additional sleeping area, sleeps up to 10 (single unit)
  - Research note: Luxury Mountain Villa: Rebranded from Sonnwies to SAN SONNEA. Villa has a private infinity pool and a panoramic sauna. Other large units: Garden Suite Family and Farm Chalet Auralpina (both 120 m², sleep 6, 2 bathrooms). Forest Master Villa ha

### Verdura Resort, a Rocco Forte Hotel
`verdura-resort-a-rocco-forte-hotel.json` · Sciacca, Sicily · https://www.roccofortehotels.com/hotels-and-resorts/verdura-resort/
- Family Suite: sleeps 6; Primary bedroom 1 King; children's bedroom 1 King (can be twinned); 2 additional guests possible (single unit)
  - Research note: Family Suite: 2-bedroom, 2-bath suite with living room, private garden, two terraces. Alternatives: Three-Bedroom Pool Suite (156 m²/1,679 sq ft) for bigger families; Junior Family Suite (max 4); Rocco Forte Private Villas on estate. 

### VIESCA Suites & Villas - Il Borro Toscana
`viesca-suites-villas-il-borro-toscana.json` · Reggello, Tuscany · no official link found yet
- Luxury Villa (Gelso): sleeps 14; 7 King beds (single unit)
  - Research note: Luxury Villa (Gelso): Many family options: Family Suite/Cottage 3BR sleeps 6, villas 5BR sleep 10, Acciaioli 6BR sleeps 12; villas have kitchens. Identified as Viesca (Il Borro collection).

### Wellness & Spa Resort Quellenhof
`wellness-spa-resort-quellenhof.json` · St. Martin in Passeier, South Tyrol · https://www.quellenhof.it/en/
- Garden-Suite deluxe: sleeps 6; Double bed + sofa bed in lounge; children's room with 2 singles (single unit)
  - Research note: Garden-Suite deluxe: 75 m² incl. loggia. Address: Via Passiria 47. Also Garden-Suite (Hotel Park) from €605.

## English & Scottish Countryside (8)

### Another Place, The Lake
`another-place-the-lake.json` · Ullswater, Lake District · https://another.place/the-lake/
- Family Suite: sleeps 5; 1 king bed and 1 twin room (single unit)
  - Research note: Family Suite (Best): Very family-oriented lakeside hotel with family suites, cottages (sleep 4), shepherd huts and treehouse (sleeps 5). Indoor pool, outdoor activities.

### Cottage Orné
`cottage-orne.json` · Pelynt, Cornwall · https://www.cottageorne.com/
- Manor House - West Wing (4 bedrooms): sleeps 8; 4 bedrooms (single unit)
  - Research note: Manor House - West Wing (4 bedrooms): Self-catering hamlet with pool, saunas, tennis. Full Manor House: 7BR sleeps 14 from GBP 900 (super-kings/twins, bunk room, 2 kitchens, 2 hot tubs). 3BR Farmhouse/Tinner's sleep 6 from GBP 295.

### Coworth Park
`coworth-park.json` · Ascot, Berkshire · https://www.dorchestercollection.com/ascot/coworth-park
- The Dower House; Farmer’s Cottage Suite with connecting-suite option: sleeps 6; The Dower House is a private multi-bedroom house (connecting)
  - Research note: The Dower House; Farmer’s Cottage Suite with connecting-suite option: Family Time includes two rooms or a two-bedroom suite but does not promise connecting rooms

### Estelle Manor
`estelle-manor.json` · Eynsham, Oxfordshire (Cotswolds edge) · https://estellemanor.com
- The Farriers (5-bedroom house): sleeps 13; 5 bedrooms with emperor king beds (single unit)
  - Research note: The Farriers (5-bedroom house): Also Hollyhock (3 suites, 6 adults + 3 children, from £2,700) and Bluebell House (6 bed, 12 + 3 children, playroom). Children 5-12 £50/night incl. breakfast; under 4 free.

### Four Seasons Hotel Hampshire
`four-seasons-hotel-hampshire.json` · Dogmersfield, Hampshire · https://www.fourseasons.com/hampshire/
- Royal Suite: sleeps 5; 2 king beds (2 bedrooms) + 1 sofabed; 2 cribs on request (single unit)
  - Research note: Royal Suite: Max 5 guests incl. up to 4 children. 2 full marble baths + powder room, private terrace. Smaller family option: Mildmay Suite (1,453 sq ft, 1 king + 2 doubles, sleeps 4). Rate on request.
  - Research note: Royal Suite: Max 5 guests incl. up to 4 children. 2 full marble baths + powder room, private terrace. Smaller family option: Mildmay Suite (1,453 sq ft, 1 king + 2 doubles, sleeps 4). Rate on request.

### The Alfriston
`the-alfriston.json` · Alfriston, East Sussex · https://thealfriston.com/
- The Cottage: sleeps 6; 1 double + 2 twin (single unit)
- Coach House: sleeps 6; Bed details not published; confirm with the hotel (single unit)
  - Research note: The Cottage: Formerly Deans Place Hotel. Also Cottage Family and Family Double rooms (Double + 2 singles, sleep 4). Outdoor pool and gardens.
  - Research note: Coach House: Formerly Deans Place Hotel. Also Cottage Family and Family Double rooms (Double + 2 singles, sleep 4). Outdoor pool and gardens.

### The Fife Arms
`the-fife-arms.json` · Braemar, Aberdeenshire · https://thefifearms.com
- Majestic Family Suite: sleeps 8; Two connecting suites, each with its own bathroom; bed details not published (connecting)
  - Research note: Majestic Family Suite (Royal + Victoriana suites combined): 4 family suite combinations (Majestic, Scottish Heritage, Discovery, Nature & Poetry), approx. 60 m2, sleep 4-8, dog-friendly. Bed details not published.

### The Mitre, Hampton Court
`the-mitre-hampton-court.json` · Hampton Court, Surrey · https://themitre.onejourney.travel/rooms/FAMILY
- Family Room: sleeps 5; 1 King bed + 1 twin bunk bed (single unit)
  - Research note: Family Room: Small Luxury Hotels of the World member (slh.com/hotels/the-mitre-hampton-court). Family Room is the only 5-sleeper; suites (Catherine Parr 431 sq ft, King Henry 484 sq ft) sleep 3. Official site not confirmed.

## Spain (9)

### Cotton House Hotel
`cotton-house-hotel.json` · Barcelona, Catalunya · https://www.marriott.com/en-us/hotels/bcnak-cotton-house-hotel-autograph-collection/overview/
- Vichy Suite: sleeps 6; 1 King Bed, 2 sofabeds (single unit)

### El Palace
`el-palace.json` · Barcelona, Catalunya · https://www.hotelpalacebarcelona.com/
- Two Junior Suites and a Single Room: sleeps 7; King or twin beds and a sofa bed in each Junior Suite, plus a single room (unknown)
  - Research note: Spacious: Travelling as a group has never been as comfortable as in our Family Suite. Three separate bedrooms are connected by a central hallway, ensuring you and your loved ones stay together, on the same floor, in the same suite

### Four Seasons Resort Mallorca at Formentor
`four-seasons-resort-mallorca-at-formentor.json` · Pollença, Balearic Islands · https://www.fourseasons.com/mallorca/
- Three-Bedroom Royal Suite: sleeps 6; 2 kings + 1 double; extra bed or crib on request (single unit)
  - Research note: Three-Bedroom Royal Suite: 6 adults or 2 adults + 4 children. 2 full baths + powder room, terrace with jetted tub, sea views. 2-bedroom suites (sleep 5) incl. Garden-View with plunge pool.
  - Research note: Three-Bedroom Royal Suite: 6 adults or 2 adults + 4 children. 2 full baths + powder room, terrace with jetted tub, sea views. 2-bedroom suites (sleep 5) incl. Garden-View with plunge pool.

### Hacienda del Mar, Meliá Collection
`hacienda-del-mar-melia-collection.json` · Estepona, Andalusia · no official link found yet
- Two-Bedroom Grand Suite: sleeps 8; Bed details not published; confirm with the hotel (single unit)
  - Research note: Two-Bedroom Grand Suite: Identified as Estepona property (not Hacienda del Mar Los Cabos). Sleeps 6-8. Penthouse Duplex (4,962 sq ft) sleeps up to 8; Family Suite sleeps 3; connecting rooms for up to 6. Family pool, complimentary water park acce

### Hacienda Na Xamena, Ibiza
`hacienda-na-xamena-ibiza.json` · Sant Miquel de Balansat, Balearic Islands · https://www.hotelhacienda-ibiza.com/
- Suite, Sea View (Na Xamena): sleeps 5; 1 King + 2 Twin (single unit)
  - Research note: Suite, Sea View (Na Xamena): Family Suite Sea View (646 sq ft, 1 King + 2 Twin, max 5) and Presidential Suite (893 sq ft, 2 Kings, max 5) also sleep 5. Seasonal.

### Marbella Club Hotel, Golf Resort & Spa
`marbella-club-hotel-golf-resort-spa.json` · Marbella, Andalusia · https://www.marbellaclub.com/
- Three Bedroom Villa with Kitchen and Pool: sleeps 6; 2 king bedrooms + 1 twin bedroom; up to 2 extra beds/cots for children (single unit)
  - Research note: Three Bedroom Villa with Kitchen and Pool: Max 6 adults or 4 adults + 2 children; heated private pool; 3 ensuite baths. Kids' club on site.

### Petit Palace Boquería Garden
`petit-palace-boqueria-garden.json` · Barcelona, Catalunya · https://www.petitpalace.com/en/petit-palace-boqueria-garden/
- Apartment: sleeps 6; 1 Double Bed, 4 singles (single unit)
  - Research note: Apartment: Duplex apartment for up to six people. With an innovative and sophisticated design, including wooden floors. This flat is equipped with laptop-size safe, WiFi, telephone, shower, hairdryer, minibar... Includes MIFI servi

### Sir Victor Hotel
`sir-victor-hotel.json` · Barcelona, Cataluña · https://www.sirhotels.com/en/victor/
- Family Room: sleeps 6; 1 King Bed bedroom, 2 twin br, sofabed (single unit)

### The One
`the-one.json` · Barcelona, Catalunya · https://www.hotelstheone.com/en/barcelona-hotels/the-one-barcelona
- Family Grand Room: sleeps 10; 2 king bedrooms, 2 sofabeds (single unit)
- Family Room: sleeps 7; 2 Twin Beds, 1 King (single unit)
  - Research note: Family Grand Room: Combine the spaciousness and brightness of the Junior Suite Corner with the exclusivity of the Suite Barcelona. Enjoy all the space you and your family need for an unbeatable stay in the heart of Barcelona.
  - Research note: Family Room: Our elegant and comfortable Cosy and Deluxe Barcelona rooms (26-29m²) are the perfect choice for those traveling with children. Offering practicality, tranquility, and plenty of natural light, these connecting rooms prov

## Greece (7)

### Amanzoe
`amanzoe.json` · Porto Heli, Peloponnese · https://www.aman.com/resorts/amanzoe
- Three-Bedroom Villa: sleeps 6; Three bedrooms; bed mix to confirm with Aman (single unit)
- Four-Bedroom Villa: sleeps 8; Four bedrooms; bed mix to confirm with Aman (single unit)

### Eliamos Villas Hotel & Spa
`eliamos-villas-hotel-spa.json` · Spartia, Kefalonia · no official link found yet
- Eliamos Three Bedroom Villa: sleeps 7; 3 King beds + 1 single bed (single unit)
  - Research note: Eliamos Three Bedroom Villa: Relais & Chateaux; 3-bedroom sea-view villa with private pool sleeps 7. Thalassa Two Bedroom Villa sleeps 5 (2 King + single). Continental breakfast included.

### Four Seasons Astir Palace Hotel Athens
`four-seasons-astir-palace-hotel-athens.json` · Vouliagmeni, Athens Riviera · https://www.fourseasons.com/athens/
- Arion Royal Suite: sleeps 6; 2 King + 2 rollaway beds (single unit)
- Arion Panoramic Sea-View Suite: sleeps 6; 2 king beds and a sofa bed (single unit)
  - Research note: Arion Royal Suite: Max 4 adults or 4 adults + 2 children. Also Arion Panoramic Sea-View Suite (150 m2, 2 Kings + sofa bed, same occupancy). No charge for kids 18 and under in parents' room. 3 beaches.
  - Research note: Arion Royal Suite: Ideal for family vacations or business gatherings, this regal two-bedroom suite embraces the outdoors with its own private garden and private pool overlooking the Aegean.

### Lesante Cape Resort & Villas
`lesante-cape-resort-villas.json` · Akrotiri, Zakynthos, Ionian Islands · https://www.lesantecollection.gr/hotels/lesante-cape
- The Edge Six Bedroom Sea Front Private Residence: sleeps 12; 4 bedrooms with King beds + 2 bedrooms with twin beds (single unit)
  - Research note: The Edge Six Bedroom Sea Front Private Residence: 360 m² indoor + 90 m² outdoor, private heated infinity pool, 6 baths. Also several 3-bedroom pool villas (Cape 3-bed is 400 m²) and Family Pool Suites (two connecting Signature suites, up to 6). Free kids' club ages 4-11

### One&Only Aesthesis
`one-only-aesthesis.json` · Glyfada, Athens Riviera · https://www.oneandonlyresorts.com/aesthesis
- Four-Bedroom Villa: sleeps 8; 4 bedrooms (bed details not listed) (single unit)
  - Research note: Four-Bedroom Villa: Villas: Three-Bedroom (6 guests, from 241 m²), Four-Bedroom (8 guests, from 294 m²), Villa One (5 guests). Villas have a private pool and beach access. Also has Family Bungalows with pool and Family Rooms. The room URL i

### Sani Club
`sani-club.json` · Sani, Halkidiki · https://www.sani-resort.com/
- Two Bedroom Bungalow Suite Beach Front with Private Pool: sleeps 6; Two bedrooms plus living room with dining corner (single unit)
  - Research note: Two Bedroom Bungalow Suite Beach Front with Private Pool: Two-bedroom bungalow suites (100-120 m2, some with heated private pool) sleep 6, two bathrooms; Family Suite Grand Balcony = two interconnecting junior suites, 80 m2, sleeps 6. Sizes per Olympic Holidays. Sani Resort kno

### The One Villa Crete
`the-one-villa-crete.json` · Apokoronas, Crete · https://www.theonevilla.gr/the-one-villa-crete
- Entire villa: sleeps 15; Q, Q, Q, K, kids bedroom 2 doubles, 2 singles (single unit)
  - Research note: Entire villa: Private whole-home vacation rental (not a hotel): listings advertise 3 pools, jacuzzi, outdoor cinema, tennis court, 3 min to beach. 5 Bedrooms- Q, Q, Q, K, kids bedroom 2 doubles, 2 singles. No hotel services confirmed.

## California (5)

### Carmel Valley Ranch, The Unbound Collection by Hyatt
`carmel-valley-ranch-the-unbound-collection-by-hyatt.json` · Carmel, California · https://www.hyatt.com/unbound-collection/en-US/sjcjc-carmel-valley-ranch
- Carmel Two Bedroom Family Suite: sleeps 6; 1 California king (primary) + 2 queens (second bedroom) + sleeper sofa in living room (single unit)
  - Research note: Carmel Two Bedroom Family Suite: All-suite resort. Corner suite with terrace fire pit, 3 fireplaces. Alternatives: Live Oak 2BR Suite (1 king + 1 queen), Carmel King 2BR Suite (2 kings + sleeper, 1,200 sq ft), Connecting Ranch Double (1,600 sq ft total)

### Hotel June West LA
`hotel-june-west-la.json` · Los Angeles, California · https://www.thehoteljune.com/west-los-angeles/
- Two Bedroom Studio: sleeps 6; 1 King in one bedroom + 2 Queens in second sleeping area (single unit)
  - Research note: Two Bedroom Studio: Best fit for 6. Alternatives: Apartment Suite (599 sq ft, King + sofa bed, sleeps 4); Double Queen rooms sleep 4. Design Hotels member, near LAX.

### Pendry Newport Beach
`pendry-newport-beach.json` · Newport Beach, California · https://www.pendry.com/newport-beach/
- Newport Residential Two Bedroom King Suite: sleeps 6; 2 King beds + sofa bed + 1 rollaway (single unit)
  - Research note: Newport Residential Two Bedroom King Suite: Also has Balboa, Island (2 Queens), Lido, and Pendry two-bedroom suites. Rates are shown only once you pick dates.

### Stanford Inn by the Sea
`stanford-inn-by-the-sea.json` · Mendocino, California · https://stanfordinn.com/
- 2-Bedroom & 2-Bath Expanded Forest Suite: sleeps 6; King bed in bedroom + queen sofa bed in living room (combined Forest 2-Room Suite + King Executive Suite) (connecting)
  - Research note: 2-Bedroom & 2-Bath Expanded Forest Suite: Listed item is the inn's canoe/bike rental (Catch a Canoe & Bicycles, Too!); mapped to the host Stanford Inn. Combined suites bookable by phone only (800-331-8884). Eco-resort, not full-service luxury.

### The Ranch at Laguna Beach
`the-ranch-at-laguna-beach.json` · Laguna Beach, California · https://www.ranchlb.com/
- The Treehouse (two-bedroom): sleeps 6; Bedroom 1: King; Bedroom 2: Queen + sofa bed; plus living room queen sofa bed (single unit)
  - Research note: The Treehouse (two-bedroom): 3 baths, gourmet kitchen, dedicated Ranch Hand. Alt: Cottage Two-Bedroom Suite (1,125 sq ft, King + Queen + queen sofa bed); connecting Canyon Rooms. 9-hole golf with junior tees, beach access.

## The Caribbean (9)

### Aurora Anguilla Resort & Golf Club
`aurora-anguilla-resort-golf-club.json` · Rendezvous Bay, Anguilla · https://www.auroraanguilla.com/
- Five-Bedroom Merrywing Beachfront Villa: sleeps 10; 3 King, 2 Double (single unit)
  - Research note: Five-Bedroom Merrywing Beachfront Villa: All villas have private pools plus concierge, housekeeping and catering. Other options: Estates (6 bedrooms, 4 King + 2 Double, 6,300 sq ft, sleeps 12), Five-Bedroom Garden Villa (3,700 sq ft, sleeps 10), Three-Bedroom B

### Eden Rock - St Barths
`eden-rock-st-barths.json` · St-Jean, St Barths · https://www.oetkerhotels.com/hotels/eden-rock-st-barths/
- Villa Rockstar: sleeps 12; King beds; bedroom count to confirm with the hotel (single unit)
  - Research note: Villa Rockstar: Beachfront villa on St Jean beach for up to 12 (6 adults + 6 children), with a 20m pool, spa, and butler and chef available 24/7. Smaller options: Villa Nina (6 guests, 500 m²), Beach House Frangipani (6 guests, 469 m²),

### Hyatt Regency Grand Reserve Puerto Rico
`hyatt-regency-grand-reserve-puerto-rico.json` · Río Grande, Puerto Rico · https://www.hyatt.com/hyatt-regency/en-US/sjugr-hyatt-regency-grand-reserve-puerto-rico
- Deluxe Villa (2 Queen Beds): sleeps 6; 2 Double beds + 1 Double sofa bed (single unit)
  - Research note: Deluxe Villa (2 Queen Beds): Alternative: Premier Villa (1 bedroom, King + Queen sofa bed, sleeps 4, 1,075 sq ft). Playground and children's pool; no kids club listed. Bigger multi-bedroom options not confirmed.

### Hyatt Ziva Cap Cana
`hyatt-ziva-cap-cana.json` · Cap Cana, Dominican Republic · https://www.hyatt.com/hyatt-ziva/en-US/pujiz-hyatt-ziva-cap-cana
- Resort View Junior Suite: sleeps 5; King or 2 Queens, plus queen sleeper sofa (single unit)
  - Research note: Resort View Junior Suite: All-inclusive family resort. Junior suites are about 600 sq ft and sleep up to 5. Ocean View One-Bedroom Master Suite (1,238 sq ft) and Grand Master Suite (1,345 sq ft) have a King + queen sleeper and sleep 4, with butle

### Kimpton Seafire Resort + Spa
`kimpton-seafire-resort-spa.json` · Seven Mile Beach, Grand Cayman · https://www.seafireresortandspa.com/
- 2 Bedroom Family Suite Ocean View: sleeps 10; 1 King, 2 Queens, 1 bunk bed (single unit)
  - Research note: 2 Bedroom Family Suite Ocean View: Hotel site lists max occupancy as 10. Other options: 2-Bedroom Suite Oceanfront (2,372 sq ft, sleeps 6), 2-Bedroom Beach House (2,600 sq ft, sleeps 6), Presidential Suite (3 bedrooms, 3 Kings, 4,220 sq ft). Residences at

### Sugar Beach, A Viceroy Resort
`sugar-beach-a-viceroy-resort.json` · Soufrière, St Lucia · https://www.viceroyhotelsandresorts.com/sugar-beach
- Four Bedroom Beachfront Collection: sleeps 8; 4 bedrooms (single unit)
  - Research note: Four Bedroom Beachfront Collection: Also Four Bedroom Residence (3,300 sq ft, 8 guests) and Three Bedroom Residence (2,080 sq ft, 6 guests, 3 baths, plunge pool, full kitchen, butler).

### Tamarind Hills Resort and Villas, an SLH Hotel
`tamarind-hills-resort-and-villas-an-slh-hotel.json` · Ffryes Beach, Antigua · https://www.tamarindhillsresort.com/
- Ocean Blue Three Bedroom Villa: sleeps 6; 3 bedrooms, each with a King bed and en-suite bath (single unit)
  - Research note: Ocean Blue Three Bedroom Villa: Private infinity pool, 3.5 baths, ocean views. Other 3BR villas (e.g., Beachcomber) and 2BR Oasis villa also offered. Official site not confirmed; data from villa agent.

### The Cove at Atlantis
`the-cove-at-atlantis.json` · Paradise Island, Bahamas · https://www.atlantisbahamas.com/
- Sapphire Suite, 2 Bedrooms (The Cove): sleeps 6; 1 King + 2 Queen beds (single unit)
  - Research note: Sapphire Suite, 2 Bedrooms (The Cove): Multi-tower resort (Royal, Cove, Reef, Coral). I used The Cove because its two-bedroom suite fits families best. The Reef has residence-style suites with kitchens. Aquaventure water park and kids club.

### The Palms Turks and Caicos
`the-palms-turks-and-caicos.json` · Grace Bay, Providenciales · https://www.thepalmstc.com/
- Three Bedroom Oceanfront Suite: sleeps 8; 3 King beds (single unit)
  - Research note: Three Bedroom Oceanfront Suite: Three-bedroom suites in Ocean View, Oceanfront, Deluxe and Penthouse versions. Free kids club (ages 4-12), children's pool. Official site could not be fetched.

## Mountain West & Ranches (7)

### Amangiri
`amangiri.json` · Canyon Point, Utah · https://www.aman.com/resorts/amangiri
- Four-Bedroom Mesa Home: sleeps 8; King and twin beds across four bedrooms (single unit)

### Brasada Ranch
`brasada-ranch.json` · Powell Butte, Oregon · https://www.brasada.com/
- Four Bedroom Cabin with Hot Tub: sleeps 8; 4 King beds (one per bedroom) (single unit)
  - Research note: Four Bedroom Cabin with Hot Tub: Also 3-Bedroom Cabin (3 Kings, sleeps 6, 1,708 sq ft) and 2-Bedroom Cabin (1,388 sq ft). Cabins have kitchens; Ranch House rooms are adults-only. Hotels.com starting rate seen USD 207/night (smallest room, not this cabin

### C Lazy U Ranch
`c-lazy-u-ranch.json` · Granby, Colorado · https://www.clazyu.com
- Evergreen Lodge: sleeps 12; 4 bedrooms (single unit)
  - Research note: Evergreen Lodge: All-inclusive dude ranch. Evergreen Lodge sleeps 8-12 (4 bedrooms, 4 baths). Midnight Trail Lodge sleeps 4-11 (5 bedrooms, 3.5 baths, 3,600 sq ft). Hill cabin sleeps 5-8 (3 bedrooms). Rates vary by season and party size.

### Camp Sarika by Amangiri
`camp-sarika-by-amangiri.json` · Canyon Point, Utah · https://www.aman.com/resorts/amangiri/camp-sarika
- Two-Bedroom Tented Pavilion: sleeps 5; Bedroom 1: 1 King, Bedroom 2: 1 King (single unit)

### Enchantment Resort
`enchantment-resort.json` · Sedona, Arizona · https://www.enchantmentresort.com
- Hacienda Two Bedroom Suite: sleeps 10; 2 bedrooms with king/queens plus multiple Murphy beds (single unit)
  - Research note: Hacienda Two Bedroom Suite: Strong for large families. Casita Two Bedroom sleeps 8; Hacienda One Bedroom sleeps 8. Kitchens in suites. Kids' programs available.

### Magee Homestead at Brush Creek Ranch
`magee-homestead-at-brush-creek-ranch.json` · Saratoga, Wyoming · https://www.brushcreekranch.com/magee-homestead
- TZ Cabin: sleeps 8; Several bedrooms; bed mix to confirm with the ranch (single unit)
  - Research note: TZ (multi-bedroom cabin): Occupancy comes from the official page title ('Standard Occ 6, Max Occ 8'). Bedroom and bed details not verified. All-inclusive; the whole ranch can be booked as a buyout. The Lodge & Spa 'Homestead' unit next door sleep

### The Ranch at Rock Creek
`the-ranch-at-rock-creek.json` · Philipsburg, Montana · https://www.theranchatrockcreek.com/
- Sara Jane's Cottage: sleeps 10; Four or more bedrooms; bed mix to confirm with the ranch (single unit)
  - Research note: Sara Jane's Cottage: All-inclusive guest ranch. Large homes include Bear House (4+ bedrooms, 6-10 guests, 247 m²), Moose House (3 bedrooms, 9 guests, 231 m²) and Ponderosa (3 en-suites, 6-8 guests). Stables has bunk beds and sleeps 6. Family

## Hawaii (5)

### Aulani, A Disney Resort & Spa
`aulani-a-disney-resort-spa.json` · Kapolei, Hawaii · https://www.disneyaulani.com/
- 2-Bedroom Villa (DVC): sleeps 9; King (master), 2 queens (guest room), sleeper sofa + sleeper chair in living room (single unit)
  - Research note: 2-Bedroom Villa (DVC): Garden or ocean view. 2 full baths. Washer/dryer. Bed configuration is the standard DVC 2BR layout; confirm with Disney.

### Four Seasons Resort Hualalai
`four-seasons-resort-hualalai.json` · Kailua-Kona, Hawaii · https://www.fourseasons.com/hualalai/
- Makaloa Villa: sleeps 12; Downstairs primary: King. Upstairs: King primary + bedroom with 2 Queens. Optional 4th bedroom with 2 Queens and optional 5th bedroom with King. Crib available (single unit)
  - Research note: Makaloa Villa: Up to 5 bedrooms, max 12 incl. up to 5 children 14 and under. Private pool, spa and plunge pool. Alternatives: Hawaii Loa Presidential Villa (4BR, 10 guests, 5,253 sq ft) and Ho'onanea Villa (3BR, 7 guests). Standard roo

### Grand Hyatt Kauai Resort & Spa
`grand-hyatt-kauai-resort-spa.json` · Koloa, Hawaii · https://www.hyatt.com/grand-hyatt/en-US/kauai-grand-hyatt-kauai-resort-and-spa
- Royal Suite: sleeps 6; 1 King + Queen sleeper sofa + trundle (single unit)
  - Research note: Royal Suite: Hyatt says the Royal Suite sleeps 6; Expedia lists 5. Alii Suite comes in a 2-bedroom version (up to 2,980 sq ft) and can connect. Connecting King + 2-Queen rooms give 1,000 sq ft. Pools, Camp Hyatt kids' club, luau.

### Kona Village, A Rosewood Resort
`kona-village-a-rosewood-resort.json` · Kailua-Kona, Hawaii · https://www.rosewoodhotels.com/en/kona-village
- Beach Front Two Bedroom Kauhale: sleeps 6; 1 King, 2 Queens (single unit)
  - Research note: Beach Front Two Bedroom Kauhale: 2 full baths plus a half bath. For larger groups there are four-bedroom suites (Ocean Front Maheawalu Kauhale with plunge pool and hot tub, Ohana Pool Four Bedroom with private pool); their occupancy and size were not co

### The Royal Hawaiian, a Luxury Collection Resort
`the-royal-hawaiian.json` · Waikiki, Oahu · https://www.royal-hawaiian.com/
- Queen Ka'ahumanu Suite: sleeps 6; 1 king bed and 2 double beds, plus a rollaway on request (single unit)

## Mexico (4)

### Conrad Tulum Riviera Maya
`conrad-tulum-riviera-maya.json` · Tulum, Quintana Roo · https://www.hilton.com/en/hotels/cuncici-conrad-tulum-riviera-maya/
- Ceiba Family Suite - 2 Bedrooms: sleeps 6; 1 King + 2 Double beds (single unit)
  - Research note: Ceiba Family Suite - 2 Bedrooms: Two-bedroom family suite sleeps 6. Double Queen rooms (505 sq ft, sleep 4) also available. 5 pools, 11 restaurants, spa.

### Cuixmala
`cuixmala.json` · La Huerta, Jalisco · https://cuixmala.com/
- Casa Orquidea (3-bedroom): sleeps 6; 3 bedrooms, 3 bathrooms, living room (single unit)
  - Research note: Casa Orquidea (3-bedroom): Casa Bugambilia (349 m², 3BR, sleeps 6) is the alternative. 2BR casitas sleep 4. Three private villas are also offered. 44 keys. Horseback riding, beach and eco-reserve.

### Grand Velas Riviera Maya
`grand-velas-riviera-maya.json` · Playa del Carmen, Quintana Roo · https://rivieramaya.grandvelas.com
- Zen Grand Presidential Nature View Suite (2 bedrooms): sleeps 6; Master: 1 King; guest bedroom: 2 Queens (single unit)
  - Research note: Zen Grand Presidential Nature View Suite (2 bedrooms): All-inclusive. Max 6 adults or 4 adults + 2 minors; 2 bedrooms each with terrace plunge pool. Also Zen Grand Two-Bedroom Family Suite. Floorplan PDFs exist on milestone assets.

### Jungala Hotel at VidantaWorld Riviera Maya
`jungala-hotel-at-vidantaworld-riviera-maya.json` · Playa del Carmen, Quintana Roo · no official link found yet
- One-Bedroom Suite: sleeps 5; 1 King + 1 Queen sofa bed + 1 single sofa bed (single unit)
  - Research note: One-Bedroom Suite: 52-room hotel next to Jungala Aqua Experience water park (package available). Larger suites may exist but were not confirmed.
