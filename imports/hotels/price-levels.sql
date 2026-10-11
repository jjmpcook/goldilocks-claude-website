-- Set $ price levels on hotels already in Supabase (run once, after the price_level migration).
-- Standard room per night, USD: 1 <400, 2 400–700, 3 700–1,200, 4 1,200–2,000, 5 2,000+.

update public.hotels set price_level = 3 where slug = '45-park-lane' and destination_slug = 'london';  -- $$$ 45 Park Lane
update public.hotels set price_level = 3 where slug = 'broadwick-soho' and destination_slug = 'london';  -- $$$ Broadwick Soho
update public.hotels set price_level = 3 where slug = 'browns-hotel' and destination_slug = 'london';  -- $$$ Brown's Hotel
update public.hotels set price_level = 3 where slug = 'charlotte-street-hotel' and destination_slug = 'london';  -- $$$ Charlotte Street Hotel
update public.hotels set price_level = 4 where slug = 'claridges' and destination_slug = 'london';  -- $$$$ Claridge's
update public.hotels set price_level = 2 where slug = 'flemings-mayfair' and destination_slug = 'london';  -- $$ Flemings Mayfair
update public.hotels set price_level = 3 where slug = 'ham-yard-hotel' and destination_slug = 'london';  -- $$$ Ham Yard Hotel
update public.hotels set price_level = 3 where slug = 'haymarket-hotel' and destination_slug = 'london';  -- $$$ Haymarket Hotel
update public.hotels set price_level = 3 where slug = 'hotel-cafe-royal' and destination_slug = 'london';  -- $$$ Hotel Café Royal
update public.hotels set price_level = 2 where slug = 'kimpton-fitzroy-london' and destination_slug = 'london';  -- $$ Kimpton Fitzroy London
update public.hotels set price_level = 3 where slug = 'pan-pacific-london' and destination_slug = 'london';  -- $$$ Pan Pacific London
update public.hotels set price_level = 4 where slug = 'raffles-london-at-the-owo' and destination_slug = 'london';  -- $$$$ Raffles London at The OWO
update public.hotels set price_level = 3 where slug = 'rosewood-london' and destination_slug = 'london';  -- $$$ Rosewood London
update public.hotels set price_level = 2 where slug = 'st-ermins-hotel-autograph-collection' and destination_slug = 'london';  -- $$ St. Ermin's Hotel, Autograph Collection
update public.hotels set price_level = 2 where slug = 'st-pancras-london-autograph-collection' and destination_slug = 'london';  -- $$ St. Pancras London, Autograph Collection
update public.hotels set price_level = 3 where slug = 'the-berkeley' and destination_slug = 'london';  -- $$$ The Berkeley
update public.hotels set price_level = 3 where slug = 'the-carlton-tower-jumeirah' and destination_slug = 'london';  -- $$$ The Carlton Tower Jumeirah
update public.hotels set price_level = 4 where slug = 'the-chancery-rosewood' and destination_slug = 'london';  -- $$$$ The Chancery Rosewood
update public.hotels set price_level = 2 where slug = 'the-kensington-hotel-doyle-collection' and destination_slug = 'london';  -- $$ The Kensington Hotel (Doyle Collection)
update public.hotels set price_level = 2 where slug = 'the-marylebone-hotel' and destination_slug = 'london';  -- $$ The Marylebone Hotel
update public.hotels set price_level = 3 where slug = 'the-milestone-hotel-and-residences' and destination_slug = 'london';  -- $$$ The Milestone Hotel and Residences
update public.hotels set price_level = 3 where slug = 'the-savoy' and destination_slug = 'london';  -- $$$ The Savoy
update public.hotels set price_level = 3 where slug = 'the-soho-hotel' and destination_slug = 'london';  -- $$$ The Soho Hotel
update public.hotels set price_level = 2 where slug = 'the-westin-london-city' and destination_slug = 'london';  -- $$ The Westin London City
update public.hotels set price_level = 3 where slug = 'equinox-hotel-new-york' and destination_slug = 'new-york';  -- $$$ Equinox Hotel New York
update public.hotels set price_level = 1 where slug = 'hotel-riu-plaza-manhattan-times-square' and destination_slug = 'new-york';  -- $ Hotel Riu Plaza Manhattan Times Square
update public.hotels set price_level = 1 where slug = 'the-shelburne-sonesta-new-york' and destination_slug = 'new-york';  -- $ The Shelburne Sonesta New York
update public.hotels set price_level = 2 where slug = 'the-wall-street-hotel-new-york-city' and destination_slug = 'new-york';  -- $$ The Wall Street Hotel New York City
update public.hotels set price_level = 1 where slug = '1-75-paris-la-treve' and destination_slug = 'paris';  -- $ 1.75 Paris La Trêve
update public.hotels set price_level = 2 where slug = 'hotel-odeon-saint-germain' and destination_slug = 'paris';  -- $$ Hôtel Odéon Saint-Germain
update public.hotels set price_level = 1 where slug = 'hotel-square-louvois' and destination_slug = 'paris';  -- $ Hôtel Square Louvois
update public.hotels set price_level = 3 where slug = 'maison-delano-paris' and destination_slug = 'paris';  -- $$$ Maison Delano Paris
update public.hotels set price_level = 3 where slug = 'pavillon-de-la-reine' and destination_slug = 'paris';  -- $$$ Pavillon de la Reine
update public.hotels set price_level = 2 where slug = 'residence-charles-floquet' and destination_slug = 'paris';  -- $$ Résidence Charles Floquet
update public.hotels set price_level = 1 where slug = 'daiwa-roynet-hotel-ginza-premier' and destination_slug = 'tokyo';  -- $ Daiwa Roynet Hotel Ginza PREMIER
update public.hotels set price_level = 1 where slug = 'fav-tokyo-ryogoku' and destination_slug = 'tokyo';  -- $ fav TOKYO RYOGOKU
update public.hotels set price_level = 2 where slug = 'hotel-chinzanso-tokyo' and destination_slug = 'tokyo';  -- $$ Hotel Chinzanso Tokyo
update public.hotels set price_level = 1 where slug = 'hotel-metropolitan-tokyo-ikebukuro' and destination_slug = 'tokyo';  -- $ Hotel Metropolitan Tokyo Ikebukuro
update public.hotels set price_level = 3 where slug = 'mandarin-oriental-tokyo' and destination_slug = 'tokyo';  -- $$$ Mandarin Oriental Tokyo
update public.hotels set price_level = 1 where slug = 'mimaru-suites-tokyo-asakusa' and destination_slug = 'tokyo';  -- $ MIMARU SUITES Tokyo Asakusa
update public.hotels set price_level = 1 where slug = 'mimaru-suites-tokyo-nihombashi' and destination_slug = 'tokyo';  -- $ MIMARU SUITES Tokyo Nihombashi
update public.hotels set price_level = 1 where slug = 'mimaru-tokyo-akasaka' and destination_slug = 'tokyo';  -- $ MIMARU Tokyo Akasaka
update public.hotels set price_level = 1 where slug = 'mimaru-tokyo-asakusa-station' and destination_slug = 'tokyo';  -- $ MIMARU Tokyo Asakusa Station
update public.hotels set price_level = 1 where slug = 'mimaru-tokyo-ginza-east' and destination_slug = 'tokyo';  -- $ MIMARU Tokyo Ginza East
update public.hotels set price_level = 1 where slug = 'mimaru-tokyo-hatchobori' and destination_slug = 'tokyo';  -- $ MIMARU Tokyo Hatchobori
update public.hotels set price_level = 1 where slug = 'mimaru-tokyo-ikebukuro' and destination_slug = 'tokyo';  -- $ MIMARU Tokyo Ikebukuro
update public.hotels set price_level = 1 where slug = 'mimaru-tokyo-kinshicho' and destination_slug = 'tokyo';  -- $ MIMARU Tokyo Kinshicho
update public.hotels set price_level = 1 where slug = 'mimaru-tokyo-nihombashi-suitengumae' and destination_slug = 'tokyo';  -- $ MIMARU Tokyo Nihombashi Suitengumae
update public.hotels set price_level = 1 where slug = 'mimaru-tokyo-shinjuku-west' and destination_slug = 'tokyo';  -- $ MIMARU Tokyo Shinjuku West
update public.hotels set price_level = 1 where slug = 'mimaru-tokyo-station-east' and destination_slug = 'tokyo';  -- $ MIMARU Tokyo Station East
update public.hotels set price_level = 1 where slug = 'mimaru-tokyo-ueno-east' and destination_slug = 'tokyo';  -- $ MIMARU Tokyo Ueno East
update public.hotels set price_level = 1 where slug = 'mimaru-tokyo-ueno-north' and destination_slug = 'tokyo';  -- $ MIMARU Tokyo Ueno North
update public.hotels set price_level = 1 where slug = 'mimaru-tokyo-ueno-okachimachi' and destination_slug = 'tokyo';  -- $ MIMARU Tokyo Ueno Okachimachi
update public.hotels set price_level = 1 where slug = 'omo5-tokyo-gotanda-by-hoshino-resorts' and destination_slug = 'tokyo';  -- $ OMO5 Tokyo Gotanda by Hoshino Resorts
update public.hotels set price_level = 1 where slug = 'the-centurion-hotel-classic-akasaka' and destination_slug = 'tokyo';  -- $ The Centurion Hotel Classic Akasaka
update public.hotels set price_level = 2 where slug = '1-hotel-san-francisco' and destination_slug = 'san-francisco';  -- $$ 1 Hotel San Francisco
