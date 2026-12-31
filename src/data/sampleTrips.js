const trip = (key, title, place, country, startDate, endDate, category, rating, story) => ({
  id: key, title, place, country, startDate, endDate, category, rating, story,
  coverImage: `/images/${key}/${key}.jpg`,
  gallery: [`/images/${key}/${key}-1.jpg`, `/images/${key}/${key}-2.jpg`, `/images/${key}/${key}-3.jpg`],
})

export const sampleTrips = [
  trip('taj-mahal', 'Sunrise at the Taj Mahal', 'Agra', 'India', '2026-11-14', '2026-11-16', 'Heritage', 5,
    'We watched the white marble mausoleum, built by Shah Jahan for Mumtaz Mahal, glow in the morning light.'),
  trip('jammu-kashmir', 'Spring in Kashmir', 'Srinagar', 'India', '2026-04-06', '2026-04-11', 'Mountains', 5,
    'We took a shikara ride on Dal Lake, walked through the tulip garden and saw snow in Gulmarg.'),
  trip('munnar', 'Misty Mornings in Munnar', 'Munnar', 'India', '2026-10-16', '2026-10-19', 'Mountains', 5,
    'We walked through green tea gardens and visited Eravikulam National Park to see the Nilgiri tahr.'),
  trip('goa', 'Beach Days in Goa', 'Goa', 'India', '2026-01-08', '2026-01-12', 'Beach', 4,
    'We relaxed on Palolem beach, ate fresh seafood and explored the old churches.'),
  trip('mumbai', 'Days in Mumbai', 'Mumbai', 'India', '2026-02-20', '2026-02-23', 'City', 4,
    'We saw the Gateway of India and ended each evening on Marine Drive.'),
  trip('rishikesh', 'Rafting in Rishikesh', 'Rishikesh', 'India', '2025-11-05', '2025-11-08', 'Adventure', 4,
    'We went rafting on the Ganga, crossed the hanging bridge and sat by a campfire.'),
    trip('ooty', 'Ooty', 'Ooty', 'India', '2026-05-01', '2026-05-03', 'Mountains', 4,
    'We rode the toy train through the hills and walked around Ooty Lake.'),
  trip('hampi', 'Stones of Hampi', 'Hampi', 'India', '2025-12-12', '2025-12-15', 'Heritage', 5,
    'We explored old temples and watched the sunset over the giant boulders.'),
]
