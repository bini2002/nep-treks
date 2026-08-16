-- =============================================================================
-- Nepal Treks Himalayan — demo seed data
-- =============================================================================
-- Run this AFTER schema.sql. Safe to re-run: it clears existing demo rows
-- from these tables first (in FK-safe order) before reinserting.
--
-- Images use Picsum Photos (https://picsum.photos) with fixed seeds, which
-- are stable placeholder photos — NOT real Himalayan photography. Trekker
-- and staff photos use Pravatar (https://pravatar.cc) placeholder avatars.
-- Swap both for licensed photography before launching to production; see
-- SETUP_GUIDE.md.
-- =============================================================================

truncate table public.bookings, public.messages, public.testimonials,
  public.team_members, public.packages, public.destinations restart identity cascade;

-- -----------------------------------------------------------------------------
-- destinations
-- -----------------------------------------------------------------------------
insert into public.destinations (slug, name, region, description, highlights, difficulty, best_season, max_altitude, duration_days, images) values

('everest-base-camp', 'Everest Base Camp', 'Khumbu',
 'The classic trek to the foot of the worlds highest mountain, through Sherpa villages, pine forests, and glacial moraine, with a side summit of Kala Patthar for the best close-range view of Everest itself.',
 array['Stand at Everest Base Camp, 5,364m', 'Sunrise over Everest from Kala Patthar', 'Sherpa culture in Namche Bazaar and Tengboche monastery', 'Suspension bridges over the Dudh Kosi gorge'],
 'Challenging', 'Mar-May, Sep-Nov', 5364, 14,
 array['https://picsum.photos/seed/everest-base-camp-1/1200/800','https://picsum.photos/seed/everest-base-camp-2/1200/800','https://picsum.photos/seed/everest-base-camp-3/1200/800']),

('annapurna-circuit', 'Annapurna Circuit', 'Annapurna',
 'A complete circuit around the Annapurna massif, crossing the dramatic Thorong La pass and descending through the dry Mustang valley to the hot springs of Tatopani and the viewpoint of Poon Hill.',
 array['Cross Thorong La at 5,416m', 'Landscape shift from subtropical valleys to high desert', 'Muktinath temple, sacred to Hindus and Buddhists', 'Natural hot springs at Tatopani'],
 'Challenging', 'Mar-May, Oct-Nov', 5416, 16,
 array['https://picsum.photos/seed/annapurna-circuit-1/1200/800','https://picsum.photos/seed/annapurna-circuit-2/1200/800','https://picsum.photos/seed/annapurna-circuit-3/1200/800']),

('langtang-valley', 'Langtang Valley', 'Langtang',
 'A quieter alternative to the Everest and Annapurna routes, following the Langtang Khola through rhododendron forest to yak pastures and a Buddhist gompa beneath the Langtang Lirung massif.',
 array['Kyanjin Gompa and its cheese factory', 'Panoramic ridge walk to Kyanjin Ri', 'Fewer crowds than Everest or Annapurna', 'Tamang and Sherpa village culture'],
 'Moderate', 'Mar-May, Sep-Nov', 4984, 10,
 array['https://picsum.photos/seed/langtang-valley-1/1200/800','https://picsum.photos/seed/langtang-valley-2/1200/800','https://picsum.photos/seed/langtang-valley-3/1200/800']),

('gokyo-lakes', 'Gokyo Lakes', 'Khumbu',
 'A high alternative to the standard Everest trail, climbing past a chain of turquoise glacial lakes to Gokyo Ri, whose summit view takes in four of the worlds six highest peaks.',
 array['Turquoise Gokyo Lakes at 4,700-5,000m', 'Views of Everest, Lhotse, Makalu and Cho Oyu from Gokyo Ri', 'Cross the Ngozumpa Glacier, Nepals largest', 'Quieter trails than the main Base Camp route'],
 'Challenging', 'Mar-May, Sep-Nov', 5357, 13,
 array['https://picsum.photos/seed/gokyo-lakes-1/1200/800','https://picsum.photos/seed/gokyo-lakes-2/1200/800','https://picsum.photos/seed/gokyo-lakes-3/1200/800']),

('manaslu-circuit', 'Manaslu Circuit', 'Manaslu',
 'A remote, restricted-area circuit around the worlds eighth highest peak, following the Budhi Gandaki gorge to the high Larkya La pass, with none of the crowds of the more famous circuits.',
 array['Larkya La crossing at 5,106m', 'Restricted-area trekking permit, limited daily numbers', 'Close-up views of Manaslu from Samagaon', 'Tibetan-influenced villages near the Nubri valley'],
 'Strenuous', 'Mar-May, Sep-Nov', 5106, 15,
 array['https://picsum.photos/seed/manaslu-circuit-1/1200/800','https://picsum.photos/seed/manaslu-circuit-2/1200/800','https://picsum.photos/seed/manaslu-circuit-3/1200/800']),

('upper-mustang', 'Upper Mustang', 'Mustang',
 'A trek into a former Tibetan kingdom sealed to outsiders until 1992, crossing a high-altitude desert of eroded cliffs and cave dwellings to the walled city of Lo Manthang.',
 array['The walled city and royal palace of Lo Manthang', 'Sky caves and centuries-old monasteries', 'Rain-shadow desert landscape unlike anywhere else in Nepal', 'Restricted-area permit keeps visitor numbers low'],
 'Moderate', 'Jun-Sep (rain-shadow, trekkable in monsoon)', 3840, 12,
 array['https://picsum.photos/seed/upper-mustang-1/1200/800','https://picsum.photos/seed/upper-mustang-2/1200/800','https://picsum.photos/seed/upper-mustang-3/1200/800']),

('annapurna-base-camp', 'Annapurna Base Camp', 'Annapurna',
 'A shorter, spectacular trek into the Annapurna Sanctuary, a natural amphitheatre of 7,000 and 8,000m peaks, through Gurung villages, bamboo forest, and rhododendron groves.',
 array['Wake inside the Annapurna Sanctuary at 4,130m', 'Sunrise over Machhapuchhre (Fishtail) and Annapurna I', 'Hot springs at Jhinu Danda on the way out', 'Gurung village culture in Chhomrong and Ghandruk'],
 'Moderate', 'Mar-May, Oct-Nov', 4130, 9,
 array['https://picsum.photos/seed/annapurna-base-camp-1/1200/800','https://picsum.photos/seed/annapurna-base-camp-2/1200/800','https://picsum.photos/seed/annapurna-base-camp-3/1200/800']),

('kanchenjunga', 'Kanchenjunga', 'Kanchenjunga',
 'A long, remote expedition-style trek to the base of the worlds third highest mountain, through some of Nepals most biodiverse forest and least-visited high valleys.',
 array['North Base Camp views from Pang Pema, 5,143m', 'One of the least-visited treks in Nepal', 'Rich forest biodiversity in the lower valleys', 'Genuine expedition-style camping trek'],
 'Strenuous', 'Apr-May, Oct-Nov', 5143, 20,
 array['https://picsum.photos/seed/kanchenjunga-1/1200/800','https://picsum.photos/seed/kanchenjunga-2/1200/800','https://picsum.photos/seed/kanchenjunga-3/1200/800']),

('rara-lake', 'Rara Lake', 'Karnali',
 'A trek to Nepals largest lake, deep in the remote far-western Karnali region, through blue pine forest largely untouched by mass tourism.',
 array['Nepals largest lake, ringed by pine forest', 'One of the least-visited regions in Nepal', 'Rara National Park wildlife, including Himalayan black bear', 'Short flights replace long approach walks'],
 'Moderate', 'Apr-Jun, Sep-Oct', 3050, 8,
 array['https://picsum.photos/seed/rara-lake-1/1200/800','https://picsum.photos/seed/rara-lake-2/1200/800','https://picsum.photos/seed/rara-lake-3/1200/800']),

('poon-hill', 'Poon Hill', 'Annapurna',
 'A short, accessible trek to a famous sunrise viewpoint over the Annapurna and Dhaulagiri ranges, ideal for first-time trekkers or anyone short on time.',
 array['360-degree sunrise over Annapurna, Dhaulagiri and Machhapuchhre', 'Rhododendron forest, spectacular in spring bloom', 'Stone-stepped trail through Gurung and Magar villages', 'Achievable in under a week'],
 'Easy', 'Year-round (best Oct-Mar)', 3210, 5,
 array['https://picsum.photos/seed/poon-hill-1/1200/800','https://picsum.photos/seed/poon-hill-2/1200/800','https://picsum.photos/seed/poon-hill-3/1200/800']);

-- -----------------------------------------------------------------------------
-- packages
-- -----------------------------------------------------------------------------
insert into public.packages (slug, destination_id, title, description, price, duration_days, difficulty, group_size, itinerary, inclusions, exclusions, images) values

('everest-base-camp-14-days',
 (select id from public.destinations where slug = 'everest-base-camp'),
 'Everest Base Camp Trek - 14 Days',
 'Our flagship departure to Everest Base Camp, with a built-in acclimatisation schedule, a Kala Patthar sunrise, and two nights of buffer in case of Lukla flight delays.',
 1450.00, 14, 'Challenging', '2-12 people',
 '[
   {"day":1,"title":"Arrive Kathmandu","description":"Meet your guide, gear check, and trek briefing at our Thamel office.","altitude":1400},
   {"day":2,"title":"Fly to Lukla, trek to Phakding","description":"Short scenic flight to the Lukla airstrip, then an easy first afternoon along the Dudh Kosi river.","altitude":2610,"distance_km":8},
   {"day":3,"title":"Phakding to Namche Bazaar","description":"Cross the Hillary Suspension Bridge and climb steadily into the Sherpa capital of the Khumbu.","altitude":3440,"distance_km":11},
   {"day":4,"title":"Acclimatisation day in Namche","description":"Short acclimatisation hike to the Everest View Hotel for a first glimpse of Everest itself.","altitude":3440,"distance_km":4},
   {"day":5,"title":"Namche to Tengboche","description":"Ridge walk with wide Himalayan views to Tengboche, home to the Khumbus most famous monastery.","altitude":3860,"distance_km":10},
   {"day":6,"title":"Tengboche to Dingboche","description":"Descend through rhododendron forest, then climb into the drier, high-altitude Imja valley.","altitude":4410,"distance_km":11},
   {"day":7,"title":"Acclimatisation day in Dingboche","description":"Optional climb of Nangkartshang Peak for panoramic acclimatisation views.","altitude":4410,"distance_km":5},
   {"day":8,"title":"Dingboche to Lobuche","description":"Walk past the Everest climbers memorials at Thukla before the final approach to Lobuche.","altitude":4940,"distance_km":8},
   {"day":9,"title":"Lobuche to Everest Base Camp via Gorak Shep","description":"The long-awaited walk across the Khumbu Glacier moraine to Base Camp, returning to sleep at Gorak Shep.","altitude":5364,"distance_km":13},
   {"day":10,"title":"Kala Patthar sunrise, descend to Pheriche","description":"Pre-dawn climb of Kala Patthar for the best close-range view of Everest, then a long descent.","altitude":5545,"distance_km":16},
   {"day":11,"title":"Pheriche to Namche Bazaar","description":"Retrace the trail back down through Tengboche to Namche.","altitude":3440,"distance_km":16},
   {"day":12,"title":"Namche to Lukla","description":"Final trekking day back down the valley to Lukla.","altitude":2860,"distance_km":19},
   {"day":13,"title":"Fly to Kathmandu","description":"Morning flight back to Kathmandu; afternoon free, with a group celebration dinner.","altitude":1400},
   {"day":14,"title":"Departure","description":"Transfer to Tribhuvan International Airport for your onward flight.","altitude":1400}
 ]',
 array['Airport transfers','Kathmandu-Lukla-Kathmandu flights','All teahouse accommodation on trek','Licensed English-speaking guide and porter (1 porter per 2 trekkers)','Sagarmatha National Park permit and TIMS card','Three meals a day while trekking'],
 array['Nepal entry visa','International flights','Travel and rescue insurance','Personal trekking gear','Alcoholic drinks, showers, and Wi-Fi on trek','Tips for guide and porters'],
 array['https://picsum.photos/seed/everest-base-camp-pkg-1/1200/800','https://picsum.photos/seed/everest-base-camp-pkg-2/1200/800']),

('gokyo-lakes-13-days',
 (select id from public.destinations where slug = 'gokyo-lakes'),
 'Gokyo Lakes Trek - 13 Days',
 'A quieter route up the Khumbu valley to the turquoise Gokyo Lakes, climbing Gokyo Ri for a view that takes in Everest, Lhotse, Makalu and Cho Oyu in a single frame.',
 1750.00, 13, 'Strenuous', '2-10 people',
 '[
   {"day":1,"title":"Fly to Lukla, trek to Phakding","description":"Scenic mountain flight into Lukla, then a gentle walk to Phakding.","altitude":2610,"distance_km":8},
   {"day":2,"title":"Phakding to Namche Bazaar","description":"Climb into the Sherpa capital of the Khumbu region.","altitude":3440,"distance_km":11},
   {"day":3,"title":"Acclimatisation day in Namche","description":"Rest day with an optional short hike above town.","altitude":3440,"distance_km":4},
   {"day":4,"title":"Namche to Dole","description":"Leave the main Base Camp trail and climb the quieter Gokyo valley.","altitude":4200,"distance_km":12},
   {"day":5,"title":"Dole to Machhermo","description":"A shorter day to aid acclimatisation, with wide valley views.","altitude":4470,"distance_km":7},
   {"day":6,"title":"Machhermo to Gokyo","description":"Follow the Ngozumpa Glacier, Nepals largest, up to the first Gokyo Lake.","altitude":4790,"distance_km":7},
   {"day":7,"title":"Acclimatisation, hike to Gokyo Ri","description":"Climb Gokyo Ri for sunrise views of four 8,000m peaks at once.","altitude":5357,"distance_km":5},
   {"day":8,"title":"Gokyo to Dole","description":"Retrace the trail down the valley.","altitude":4200,"distance_km":14},
   {"day":9,"title":"Dole to Namche Bazaar","description":"Descend back to Namche.","altitude":3440,"distance_km":12},
   {"day":10,"title":"Namche to Lukla","description":"Final trekking day back to the Lukla airstrip.","altitude":2860,"distance_km":19},
   {"day":11,"title":"Fly to Kathmandu","description":"Morning flight back to the capital.","altitude":1400},
   {"day":12,"title":"Kathmandu free day","description":"Buffer day for flight delays, or sightseeing in Kathmandu.","altitude":1400},
   {"day":13,"title":"Departure","description":"Transfer to the airport for your onward flight.","altitude":1400}
 ]',
 array['Airport transfers','Kathmandu-Lukla-Kathmandu flights','All teahouse accommodation on trek','Licensed English-speaking guide and porter','Sagarmatha National Park permit and TIMS card','Three meals a day while trekking'],
 array['Nepal entry visa','International flights','Travel and rescue insurance','Personal trekking gear','Alcoholic drinks, showers, and Wi-Fi on trek','Tips for guide and porters'],
 array['https://picsum.photos/seed/gokyo-lakes-pkg-1/1200/800','https://picsum.photos/seed/gokyo-lakes-pkg-2/1200/800']),

('annapurna-circuit-classic-16-days',
 (select id from public.destinations where slug = 'annapurna-circuit'),
 'Annapurna Circuit Classic - 16 Days',
 'The full circuit around the Annapurna massif, from subtropical villages to the high desert of Mustang, crossing the dramatic Thorong La pass.',
 1250.00, 16, 'Challenging', '2-14 people',
 '[
   {"day":1,"title":"Drive to Chamje","description":"Road transfer from Kathmandu via Besisahar into the Marsyangdi valley.","altitude":1410},
   {"day":2,"title":"Chamje to Dharapani","description":"Follow the river deeper into the gorge.","altitude":1960,"distance_km":15},
   {"day":3,"title":"Dharapani to Chame","description":"The valley opens up, with first views of Annapurna II.","altitude":2710,"distance_km":15},
   {"day":4,"title":"Chame to Pisang","description":"Walk beneath the Paungda Danda rock face into the drier upper valley.","altitude":3200,"distance_km":16},
   {"day":5,"title":"Pisang to Manang","description":"Take the scenic upper route via Ghyaru and Ngawal for the best mountain views.","altitude":3540,"distance_km":17},
   {"day":6,"title":"Acclimatisation day in Manang","description":"Optional hike to the Ice Lake viewpoint above town.","altitude":3540,"distance_km":6},
   {"day":7,"title":"Manang to Yak Kharka","description":"A short, steady climb to begin the approach to Thorong La.","altitude":4020,"distance_km":11},
   {"day":8,"title":"Yak Kharka to Thorong Phedi","description":"Climb to high camp ahead of the pass crossing.","altitude":4600,"distance_km":8},
   {"day":9,"title":"Cross Thorong La to Muktinath","description":"A long, early-start day over the 5,416m pass, descending to the sacred site of Muktinath.","altitude":5416,"distance_km":17},
   {"day":10,"title":"Muktinath to Marpha","description":"Descend into the apple-growing village of Marpha in the Mustang valley.","altitude":2670,"distance_km":16},
   {"day":11,"title":"Marpha to Kalopani","description":"Walk beneath the towering Dhaulagiri massif.","altitude":2530,"distance_km":13},
   {"day":12,"title":"Kalopani to Tatopani","description":"Descend to the natural hot springs at Tatopani for a well-earned soak.","altitude":1190,"distance_km":18},
   {"day":13,"title":"Tatopani to Ghorepani","description":"A long climb back up through forest to Ghorepani village.","altitude":2860,"distance_km":13},
   {"day":14,"title":"Poon Hill sunrise, drive to Pokhara","description":"Pre-dawn climb of Poon Hill, then descend to Nayapul for the drive to Pokhara.","altitude":3210,"distance_km":13},
   {"day":15,"title":"Pokhara leisure day","description":"Free day by Phewa Lake; optional paragliding or boating.","altitude":827},
   {"day":16,"title":"Drive to Kathmandu, departure","description":"Return drive or flight to Kathmandu for your onward journey.","altitude":1400}
 ]',
 array['Airport and city transfers','All teahouse accommodation on trek','Licensed English-speaking guide and porter','Annapurna Conservation Area permit and TIMS card','Three meals a day while trekking','One night hotel in Pokhara'],
 array['Nepal entry visa','International flights','Travel and rescue insurance','Personal trekking gear','Alcoholic drinks, showers, and Wi-Fi on trek','Tips for guide and porters'],
 array['https://picsum.photos/seed/annapurna-circuit-pkg-1/1200/800','https://picsum.photos/seed/annapurna-circuit-pkg-2/1200/800']),

('annapurna-base-camp-9-days',
 (select id from public.destinations where slug = 'annapurna-base-camp'),
 'Annapurna Base Camp Trek - 9 Days',
 'A spectacular week-and-a-half into the Annapurna Sanctuary, waking up surrounded by 7,000 and 8,000m peaks before descending to hot springs on the way out.',
 890.00, 9, 'Moderate', '2-14 people',
 '[
   {"day":1,"title":"Drive to Nayapul, trek to Tikhedhunga","description":"Road transfer from Pokhara, then a short first afternoon of trekking.","altitude":1540},
   {"day":2,"title":"Tikhedhunga to Ghorepani","description":"A steep, steady climb of stone steps through rhododendron forest.","altitude":2860,"distance_km":10},
   {"day":3,"title":"Poon Hill sunrise, on to Tadapani","description":"Pre-dawn Poon Hill viewpoint, then a ridge walk to Tadapani.","altitude":3210,"distance_km":11},
   {"day":4,"title":"Tadapani to Chhomrong","description":"Descend and re-climb into the gateway village of the Sanctuary.","altitude":2170,"distance_km":10},
   {"day":5,"title":"Chhomrong to Deurali","description":"Follow the Modi Khola gorge deeper into the Sanctuary.","altitude":3230,"distance_km":15},
   {"day":6,"title":"Deurali to Annapurna Base Camp","description":"Climb through Machhapuchhre Base Camp into the amphitheatre of peaks at ABC.","altitude":4130,"distance_km":8},
   {"day":7,"title":"Sunrise at ABC, descend to Bamboo","description":"Watch dawn light hit Annapurna I, then descend through the day.","altitude":2310,"distance_km":17},
   {"day":8,"title":"Bamboo to Jhinu Danda, drive to Pokhara","description":"Soak in the Jhinu Danda hot springs before the drive back to Pokhara.","altitude":827},
   {"day":9,"title":"Drive to Kathmandu, departure","description":"Return to Kathmandu for your onward journey.","altitude":1400}
 ]',
 array['Airport and city transfers','All teahouse accommodation on trek','Licensed English-speaking guide and porter','Annapurna Conservation Area permit and TIMS card','Three meals a day while trekking'],
 array['Nepal entry visa','International flights','Travel and rescue insurance','Personal trekking gear','Alcoholic drinks, showers, and Wi-Fi on trek','Tips for guide and porters'],
 array['https://picsum.photos/seed/annapurna-base-camp-pkg-1/1200/800','https://picsum.photos/seed/annapurna-base-camp-pkg-2/1200/800']),

('poon-hill-sunrise-5-days',
 (select id from public.destinations where slug = 'poon-hill'),
 'Poon Hill Sunrise Trek - 5 Days',
 'A short, accessible teahouse trek to one of Nepals best sunrise viewpoints, ideal for a first Himalayan trip or a shorter holiday window.',
 450.00, 5, 'Easy', '2-16 people',
 '[
   {"day":1,"title":"Drive to Nayapul, trek to Tikhedhunga","description":"Road transfer from Pokhara, then an easy introductory walk.","altitude":1540},
   {"day":2,"title":"Tikhedhunga to Ghorepani","description":"Climb the famous stone-stepped trail through rhododendron forest.","altitude":2860,"distance_km":10},
   {"day":3,"title":"Poon Hill sunrise, on to Tadapani","description":"Pre-dawn climb for panoramic sunrise views, then walk on to Tadapani.","altitude":3210,"distance_km":11},
   {"day":4,"title":"Tadapani to Nayapul, drive to Pokhara","description":"Descend through forest back to the roadhead.","altitude":827,"distance_km":15},
   {"day":5,"title":"Drive to Kathmandu, departure","description":"Return to Kathmandu for your onward journey.","altitude":1400}
 ]',
 array['Airport and city transfers','All teahouse accommodation on trek','Licensed English-speaking guide','Annapurna Conservation Area permit and TIMS card','Three meals a day while trekking'],
 array['Nepal entry visa','International flights','Travel and rescue insurance','Personal trekking gear','Alcoholic drinks, showers, and Wi-Fi on trek','Tips for guide and porters'],
 array['https://picsum.photos/seed/poon-hill-pkg-1/1200/800','https://picsum.photos/seed/poon-hill-pkg-2/1200/800']),

('langtang-valley-10-days',
 (select id from public.destinations where slug = 'langtang-valley'),
 'Langtang Valley Trek - 10 Days',
 'A quieter Himalayan trek, closer to Kathmandu than Everest or Annapurna, climbing through forest and yak pasture to a monastery beneath the Langtang Lirung massif.',
 750.00, 10, 'Moderate', '2-14 people',
 '[
   {"day":1,"title":"Drive to Syabrubesi","description":"Scenic road journey north from Kathmandu.","altitude":1550},
   {"day":2,"title":"Syabrubesi to Lama Hotel","description":"Enter forest along the Langtang Khola.","altitude":2470,"distance_km":12},
   {"day":3,"title":"Lama Hotel to Langtang Village","description":"Climb out of the forest into open, wide valley scenery.","altitude":3430,"distance_km":12},
   {"day":4,"title":"Langtang Village to Kyanjin Gompa","description":"A short day to the valleys main monastery and cheese factory.","altitude":3870,"distance_km":8},
   {"day":5,"title":"Acclimatisation, hike to Kyanjin Ri","description":"Climb the ridge above Kyanjin Gompa for close-up views of Langtang Lirung.","altitude":4984,"distance_km":6},
   {"day":6,"title":"Kyanjin Gompa to Lama Hotel","description":"Descend back down the valley.","altitude":2470,"distance_km":19},
   {"day":7,"title":"Lama Hotel to Syabrubesi","description":"Final trekking day back to the roadhead.","altitude":1550,"distance_km":15},
   {"day":8,"title":"Drive to Kathmandu","description":"Return road journey to the capital.","altitude":1400},
   {"day":9,"title":"Kathmandu leisure day","description":"Free day for sightseeing in Kathmandu Valley.","altitude":1400},
   {"day":10,"title":"Departure","description":"Transfer to the airport for your onward flight.","altitude":1400}
 ]',
 array['Airport and city transfers','All teahouse accommodation on trek','Licensed English-speaking guide and porter','Langtang National Park permit and TIMS card','Three meals a day while trekking'],
 array['Nepal entry visa','International flights','Travel and rescue insurance','Personal trekking gear','Alcoholic drinks, showers, and Wi-Fi on trek','Tips for guide and porters'],
 array['https://picsum.photos/seed/langtang-valley-pkg-1/1200/800','https://picsum.photos/seed/langtang-valley-pkg-2/1200/800']),

('manaslu-circuit-15-days',
 (select id from public.destinations where slug = 'manaslu-circuit'),
 'Manaslu Circuit Trek - 15 Days',
 'A remote, restricted-area circuit around the worlds eighth highest peak, crossing the high Larkya La pass without the crowds of the more famous circuits.',
 1650.00, 15, 'Strenuous', '2-10 people',
 '[
   {"day":1,"title":"Drive to Soti Khola","description":"Long, scenic road journey to the start of the trail.","altitude":700},
   {"day":2,"title":"Soti Khola to Machha Khola","description":"Follow the Budhi Gandaki gorge upstream.","altitude":930,"distance_km":15},
   {"day":3,"title":"Machha Khola to Jagat","description":"Cross suspension bridges deeper into the gorge.","altitude":1340,"distance_km":20},
   {"day":4,"title":"Jagat to Deng","description":"Enter the restricted Manaslu Conservation Area.","altitude":1860,"distance_km":20},
   {"day":5,"title":"Deng to Namrung","description":"Tibetan-influenced villages begin to appear.","altitude":2630,"distance_km":19},
   {"day":6,"title":"Namrung to Lho","description":"First clear views of Manaslu itself.","altitude":3180,"distance_km":12},
   {"day":7,"title":"Lho to Samagaon","description":"A short day to the largest village in the upper valley.","altitude":3530,"distance_km":9},
   {"day":8,"title":"Acclimatisation day in Samagaon","description":"Optional hike toward Manaslu Base Camp for closer views.","altitude":3530,"distance_km":8},
   {"day":9,"title":"Samagaon to Samdo","description":"Climb toward the Tibetan border villages.","altitude":3860,"distance_km":6},
   {"day":10,"title":"Samdo to Dharamsala","description":"Short day to high camp ahead of the pass.","altitude":4460,"distance_km":8},
   {"day":11,"title":"Cross Larkya La to Bimthang","description":"A long, early-start crossing of the 5,106m pass.","altitude":5106,"distance_km":24},
   {"day":12,"title":"Bimthang to Tilje","description":"Descend into forest and rejoin the Annapurna region trails.","altitude":2300,"distance_km":18},
   {"day":13,"title":"Tilje to Dharapani, drive toward Kathmandu","description":"Final trekking day, then a road transfer begins.","altitude":1960},
   {"day":14,"title":"Drive to Kathmandu","description":"Continue the road journey back to the capital.","altitude":1400},
   {"day":15,"title":"Departure","description":"Transfer to the airport for your onward flight.","altitude":1400}
 ]',
 array['Airport and city transfers','All teahouse accommodation on trek','Licensed English-speaking guide and porter','Manaslu restricted-area permit and conservation fees','Three meals a day while trekking'],
 array['Nepal entry visa','International flights','Travel and rescue insurance','Personal trekking gear','Alcoholic drinks, showers, and Wi-Fi on trek','Tips for guide and porters'],
 array['https://picsum.photos/seed/manaslu-circuit-pkg-1/1200/800','https://picsum.photos/seed/manaslu-circuit-pkg-2/1200/800']),

('upper-mustang-12-days',
 (select id from public.destinations where slug = 'upper-mustang'),
 'Upper Mustang Trek - 12 Days',
 'A journey into a former Tibetan kingdom, walking a high desert of eroded cliffs and cave dwellings to the walled city of Lo Manthang.',
 1850.00, 12, 'Moderate', '2-10 people',
 '[
   {"day":1,"title":"Fly to Pokhara","description":"Short flight from Kathmandu to the lakeside city of Pokhara.","altitude":827},
   {"day":2,"title":"Fly to Jomsom, trek to Kagbeni","description":"Mountain flight into the Mustang valley, then an easy first walk.","altitude":2800,"distance_km":10},
   {"day":3,"title":"Kagbeni to Chele","description":"Enter the restricted Upper Mustang region proper.","altitude":3050,"distance_km":15},
   {"day":4,"title":"Chele to Syangboche","description":"Cross high passes through eroded desert canyons.","altitude":3800,"distance_km":18},
   {"day":5,"title":"Syangboche to Ghami","description":"Walk past chortens and one of the longest mani walls in Nepal.","altitude":3520,"distance_km":17},
   {"day":6,"title":"Ghami to Charang","description":"Visit the red monastery and old dzong at Charang.","altitude":3560,"distance_km":15},
   {"day":7,"title":"Charang to Lo Manthang","description":"Arrive at the walled former capital of the Mustang kingdom.","altitude":3840,"distance_km":19},
   {"day":8,"title":"Explore Lo Manthang","description":"Full day visiting the royal palace, monasteries, and city walls.","altitude":3840,"distance_km":8},
   {"day":9,"title":"Lo Manthang to Drakmar","description":"Return south via a different route, past red cliffs.","altitude":3820,"distance_km":20},
   {"day":10,"title":"Drakmar to Chhusang","description":"Descend back toward the Kali Gandaki gorge.","altitude":2980,"distance_km":24},
   {"day":11,"title":"Chhusang to Jomsom, fly to Pokhara","description":"Final walk out, then an afternoon flight back to Pokhara.","altitude":2720},
   {"day":12,"title":"Fly to Kathmandu, departure","description":"Return flight to the capital for your onward journey.","altitude":1400}
 ]',
 array['Airport and city transfers','Domestic flights per itinerary','All teahouse accommodation on trek','Licensed English-speaking guide and porter','Upper Mustang restricted-area permit','Three meals a day while trekking'],
 array['Nepal entry visa','International flights','Travel and rescue insurance','Personal trekking gear','Alcoholic drinks, showers, and Wi-Fi on trek','Tips for guide and porters'],
 array['https://picsum.photos/seed/upper-mustang-pkg-1/1200/800','https://picsum.photos/seed/upper-mustang-pkg-2/1200/800']),

('kanchenjunga-base-camp-20-days',
 (select id from public.destinations where slug = 'kanchenjunga'),
 'Kanchenjunga Base Camp Trek - 20 Days',
 'A long, remote expedition-style trek to the base of the worlds third highest mountain, for experienced trekkers looking for genuine wilderness.',
 2450.00, 20, 'Strenuous', '2-8 people',
 '[
   {"day":1,"title":"Fly to Bhadrapur, drive to Taplejung","description":"Domestic flight to the far east of Nepal, then a mountain road transfer.","altitude":1820},
   {"day":2,"title":"Taplejung to Mitlung","description":"Begin walking along the Tamor river.","altitude":921,"distance_km":14},
   {"day":3,"title":"Mitlung to Chirwa","description":"Continue upriver through terraced farmland.","altitude":1270,"distance_km":16},
   {"day":4,"title":"Chirwa to Sekathum","description":"Enter deeper forest as the valley narrows.","altitude":1660,"distance_km":17},
   {"day":5,"title":"Sekathum to Amjilassa","description":"A steep climb marks the start of the high country.","altitude":2510,"distance_km":10},
   {"day":6,"title":"Amjilassa to Gyabla","description":"Walk through rhododendron and pine forest.","altitude":2730,"distance_km":12},
   {"day":7,"title":"Gyabla to Ghunsa","description":"Arrive at the main Sherpa village of the valley.","altitude":3595,"distance_km":14},
   {"day":8,"title":"Acclimatisation day in Ghunsa","description":"Rest day with a short local walk.","altitude":3595,"distance_km":5},
   {"day":9,"title":"Ghunsa to Khambachen","description":"Open views begin as the trees thin out.","altitude":4050,"distance_km":11},
   {"day":10,"title":"Acclimatisation day in Khambachen","description":"Second rest day ahead of the highest camps.","altitude":4050,"distance_km":6},
   {"day":11,"title":"Khambachen to Lhonak","description":"Cross glacial moraine toward the high valley.","altitude":4780,"distance_km":11},
   {"day":12,"title":"Lhonak to Pang Pema and back","description":"Reach Kanchenjunga North Base Camp before returning to Lhonak.","altitude":5143,"distance_km":14},
   {"day":13,"title":"Lhonak to Ghunsa","description":"Long descent retracing the approach route.","altitude":3595,"distance_km":22},
   {"day":14,"title":"Ghunsa to Sekathum","description":"Continue the descent back down the valley.","altitude":1660,"distance_km":26},
   {"day":15,"title":"Sekathum to Chirwa","description":"Retrace the lower trail.","altitude":1270,"distance_km":17},
   {"day":16,"title":"Chirwa to Mitlung","description":"Continue back down the Tamor valley.","altitude":921,"distance_km":16},
   {"day":17,"title":"Mitlung to Taplejung","description":"Final trekking day back to the roadhead.","altitude":1820,"distance_km":14},
   {"day":18,"title":"Drive to Bhadrapur, fly to Kathmandu","description":"Return road and air transfer to the capital.","altitude":1400},
   {"day":19,"title":"Kathmandu rest day","description":"Free day to recover before departure.","altitude":1400},
   {"day":20,"title":"Departure","description":"Transfer to the airport for your onward flight.","altitude":1400}
 ]',
 array['Airport and city transfers','Domestic flights per itinerary','All camping/teahouse accommodation on trek','Licensed English-speaking guide, cook, and porter team','Kanchenjunga restricted-area permit','Three meals a day while trekking'],
 array['Nepal entry visa','International flights','Travel and rescue insurance','Personal trekking gear','Alcoholic drinks, showers, and Wi-Fi on trek','Tips for guide and porters'],
 array['https://picsum.photos/seed/kanchenjunga-pkg-1/1200/800','https://picsum.photos/seed/kanchenjunga-pkg-2/1200/800']),

('rara-lake-8-days',
 (select id from public.destinations where slug = 'rara-lake'),
 'Rara Lake Trek - 8 Days',
 'A trek to Nepals largest lake in the remote far-western Karnali region, through blue pine forest that sees a fraction of the visitors of central Nepal.',
 980.00, 8, 'Moderate', '2-10 people',
 '[
   {"day":1,"title":"Fly to Nepalgunj","description":"Domestic flight to the Terai lowlands near the Indian border.","altitude":150},
   {"day":2,"title":"Fly to Talcha, trek to Murma","description":"Short mountain flight, then a first afternoon of walking.","altitude":2985,"distance_km":6},
   {"day":3,"title":"Murma to Rara Lake shore","description":"Descend to the lakeshore itself.","altitude":2990,"distance_km":10},
   {"day":4,"title":"Explore Rara Lake","description":"Full day exploring the shoreline and a viewpoint above the lake.","altitude":3050,"distance_km":8},
   {"day":5,"title":"Rara Lake to Pina","description":"Begin the return journey through forest.","altitude":2440,"distance_km":15},
   {"day":6,"title":"Pina to Talcha airstrip","description":"Final trekking day back to the airstrip.","altitude":2540,"distance_km":12},
   {"day":7,"title":"Fly to Nepalgunj, on to Kathmandu","description":"Two short flights back to the capital.","altitude":1400},
   {"day":8,"title":"Departure","description":"Transfer to the airport for your onward flight.","altitude":1400}
 ]',
 array['Airport and city transfers','Domestic flights per itinerary','All teahouse/camping accommodation on trek','Licensed English-speaking guide and porter','Rara National Park permit','Three meals a day while trekking'],
 array['Nepal entry visa','International flights','Travel and rescue insurance','Personal trekking gear','Alcoholic drinks, showers, and Wi-Fi on trek','Tips for guide and porters'],
 array['https://picsum.photos/seed/rara-lake-pkg-1/1200/800','https://picsum.photos/seed/rara-lake-pkg-2/1200/800']);

-- -----------------------------------------------------------------------------
-- testimonials
-- -----------------------------------------------------------------------------
insert into public.testimonials (name, photo_url, rating, content, trek_name) values
('Sarah Mitchell', 'https://i.pravatar.cc/150?img=5', 5, 'Our guide Dawa read the mountain and our group perfectly - he adjusted the pace on tough days and made sure everyone reached Base Camp safely. The whole trip felt genuinely well organised, not just profitable for the company.', 'Everest Base Camp Trek'),
('James Okonkwo', 'https://i.pravatar.cc/150?img=12', 5, 'Sixteen days is a long time to trust a company, and Nepal Treks Himalayan earned it. Every teahouse booking was confirmed ahead, the porters were treated well, and Thorong La went exactly to plan.', 'Annapurna Circuit Classic'),
('Priya Sharma', 'https://i.pravatar.cc/150?img=32', 5, 'Perfect trip for a first Himalayan trek. Five days was enough to feel a real sense of achievement without needing months of training, and the Poon Hill sunrise lived up to every photo I had seen.', 'Poon Hill Sunrise Trek'),
('Tom Bergstrom', 'https://i.pravatar.cc/150?img=15', 4, 'Langtang was quieter and more personal than I expected after reading about the busier routes. Lost a half day to weather at Kyanjin Gompa, but the team handled the schedule change smoothly.', 'Langtang Valley Trek'),
('Elena Vasquez', 'https://i.pravatar.cc/150?img=45', 5, 'Gokyo Ri at sunrise, with Everest, Lhotse, Makalu and Cho Oyu all lined up, is a view I think about often. Smaller group than the main Base Camp trail, which suited us far better.', 'Gokyo Lakes Trek'),
('Michael Chen', 'https://i.pravatar.cc/150?img=33', 5, 'Manaslu felt like the Annapurna Circuit must have felt twenty years ago - remote villages, no crowds, and a genuinely hard pass crossing at Larkya La that our guide navigated with total confidence.', 'Manaslu Circuit Trek'),
('Aisha Rahman', 'https://i.pravatar.cc/150?img=26', 5, 'Lo Manthang was unlike anywhere else I have travelled - a walled desert city that still feels like stepping into old Tibet. Our guide grew up near Jomsom and clearly loved sharing the region.', 'Upper Mustang Trek'),
('David Kowalski', 'https://i.pravatar.cc/150?img=51', 4, 'Annapurna Base Camp in nine days was the right length for our group with limited leave. Waking up inside the Sanctuary surrounded by peaks is worth every step of the climb in.', 'Annapurna Base Camp Trek'),
('Yuki Tanaka', 'https://i.pravatar.cc/150?img=48', 5, 'Twenty days in Kanchenjunga and we saw perhaps a dozen other trekkers the entire trip. This is expedition-style trekking done properly, with a cook team that kept morale high through the long days.', 'Kanchenjunga Base Camp Trek'),
('Lars Andersen', 'https://i.pravatar.cc/150?img=60', 5, 'Rara Lake barely features in most Nepal guidebooks, which is exactly why we went. The flights in and out saved days of walking, and the lake itself was completely still and empty at dawn.', 'Rara Lake Trek');

-- -----------------------------------------------------------------------------
-- team_members
-- -----------------------------------------------------------------------------
insert into public.team_members (name, role, photo_url, bio) values
('Pemba Sherpa', 'Founder & Lead Guide', 'https://i.pravatar.cc/300?img=13', 'Born in Khumjung in the Khumbu region, Pemba has summited Everest twice and has led treks across Nepal for over twenty years. He founded the company in 2010 with two fellow guides.'),
('Anita Gurung', 'Operations Manager', 'https://i.pravatar.cc/300?img=47', 'Anita runs the Kathmandu office day to day, from permit paperwork to teahouse bookings, and is usually the first person a trekker speaks to before departure.'),
('Dawa Tenzing Sherpa', 'Senior Trekking Guide, IFMGA', 'https://i.pravatar.cc/300?img=14', 'One of a small number of IFMGA-certified guides in Nepal, Dawa specialises in the high passes of the Everest and Manaslu regions.'),
('Kumar Tamang', 'Trekking Guide', 'https://i.pravatar.cc/300?img=52', 'Kumar grew up in the Langtang valley and leads most of our Langtang and Annapurna departures, with a particular focus on responsible trekking practice.'),
('Sunita Rai', 'Logistics Coordinator', 'https://i.pravatar.cc/300?img=44', 'Sunita coordinates flights, permits, and porter teams for every departure, and manages our restricted-area permit applications for Upper Mustang and Kanchenjunga.'),
('Mingma Sherpa', 'Sirdar & Porter Team Lead', 'https://i.pravatar.cc/300?img=17', 'Mingma leads our porter teams on every major departure and has walked the Everest Base Camp trail more times than he can count.');

-- -----------------------------------------------------------------------------
-- sample bookings (for the admin dashboard to display)
-- -----------------------------------------------------------------------------
insert into public.bookings (package_id, full_name, email, phone, travelers_count, trek_date, message, status) values
((select id from public.packages where slug = 'everest-base-camp-14-days'),
 'Rachel Kim', 'rachel.kim@example.com', '+1 415 555 0139', 2, current_date + interval '75 days',
 'We would like a private departure if possible, and one of us is vegetarian.', 'pending'),

((select id from public.packages where slug = 'annapurna-circuit-classic-16-days'),
 'Marco Rossi', 'marco.rossi@example.com', '+39 340 555 0182', 4, current_date + interval '110 days',
 'Group of four friends, all with previous trekking experience above 4,000m.', 'confirmed'),

((select id from public.packages where slug = 'poon-hill-sunrise-5-days'),
 'Grace Adeyemi', 'grace.a@example.com', '+44 7700 900123', 1, current_date + interval '40 days',
 null, 'pending'),

((select id from public.packages where slug = 'upper-mustang-12-days'),
 'Henrik Larsson', 'henrik.l@example.com', '+46 70 555 0198', 2, current_date + interval '200 days',
 'Interested in extending with a few extra days in Lo Manthang if possible.', 'pending'),

((select id from public.packages where slug = 'manaslu-circuit-15-days'),
 'Chloe Dubois', 'chloe.dubois@example.com', '+33 6 55 01 02 03', 3, current_date - interval '20 days',
 'Booked for last season, trek completed successfully.', 'cancelled');

-- -----------------------------------------------------------------------------
-- sample messages (for the admin dashboard to display)
-- -----------------------------------------------------------------------------
insert into public.messages (name, email, subject, message, is_read) values
('Oliver Bennett', 'oliver.b@example.com', 'Question about Everest Base Camp altitude sickness',
 'Hi, I have a question about how the itinerary handles acclimatisation. I have never trekked above 4,000m before and want to understand the buffer days built into the schedule.', false),
('Fatima Al-Sayed', 'fatima.alsayed@example.com', 'Custom itinerary for a group of 8',
 'We are a group of eight colleagues looking to do a private Annapurna Base Camp departure in November. Could you put together a quote for a private guide and porter team?', false),
('Ben Whitfield', 'ben.whitfield@example.com', 'Solo female traveler safety on Langtang',
 'My partner is considering the Langtang Valley trek solo and wanted to ask about typical group sizes and whether a solo trekker would be paired with others on the trail.', true),
('Nadia Petrova', 'nadia.petrova@example.com', 'Gear rental in Kathmandu',
 'Is it possible to rent a down jacket and sleeping bag when we arrive in Kathmandu, or should we bring our own from home?', true);
