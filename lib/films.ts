export type Genre =
  | 'Drama'
  | 'Comedy'
  | 'Thriller'
  | 'Crime'
  | 'Romance'
  | 'Horror'
  | 'Science Fiction'
  | 'Fantasy'
  | 'Animation'
  | 'Documentary'
  | 'War'

export type Film = {
  slug: string
  title: string
  originalTitle?: string
  year: number
  country: string
  director: string
  genre: Genre
  runtime: number
  note: string
}

export const GENRE_CODES: Record<Genre, string> = {
  Drama: 'DRA',
  Comedy: 'COM',
  Thriller: 'THR',
  Crime: 'CRI',
  Romance: 'ROM',
  Horror: 'HOR',
  'Science Fiction': 'SCI',
  Fantasy: 'FAN',
  Animation: 'ANI',
  Documentary: 'DOC',
  War: 'WAR',
}

export const COUNTRY_CODES: Record<string, string> = {
  Algeria: 'DZA',
  Argentina: 'ARG',
  Australia: 'AUS',
  Brazil: 'BRA',
  Canada: 'CAN',
  Denmark: 'DNK',
  Egypt: 'EGY',
  France: 'FRA',
  Germany: 'DEU',
  'Hong Kong': 'HKG',
  India: 'IND',
  Iran: 'IRN',
  Italy: 'ITA',
  Japan: 'JPN',
  Lebanon: 'LBN',
  Mauritania: 'MRT',
  Mexico: 'MEX',
  'New Zealand': 'NZL',
  Poland: 'POL',
  'Saudi Arabia': 'SAU',
  Senegal: 'SEN',
  'South Korea': 'KOR',
  'Soviet Union': 'SUN',
  Spain: 'ESP',
  Sweden: 'SWE',
  Taiwan: 'TWN',
  'United Kingdom': 'GBR',
  'United States': 'USA',
}

const entries: Omit<Film, 'slug'>[] = [
  { title: 'Tokyo Story', originalTitle: '東京物語', year: 1953, country: 'Japan', director: 'Yasujirō Ozu', genre: 'Drama', runtime: 136, note: 'An elderly couple visit their grown children in Tokyo and find them too busy to notice.' },
  { title: 'Rashomon', originalTitle: '羅生門', year: 1950, country: 'Japan', director: 'Akira Kurosawa', genre: 'Crime', runtime: 88, note: 'One killing in a forest, told four ways by four witnesses who cannot agree.' },
  { title: 'Spirited Away', originalTitle: '千と千尋の神隠し', year: 2001, country: 'Japan', director: 'Hayao Miyazaki', genre: 'Animation', runtime: 125, note: 'A girl takes a job in a bathhouse for spirits to free her parents from a spell.' },
  { title: 'Grave of the Fireflies', originalTitle: '火垂るの墓', year: 1988, country: 'Japan', director: 'Isao Takahata', genre: 'Animation', runtime: 89, note: 'Two siblings try to survive on their own in the final months of the war in Kobe.' },
  { title: 'Akira', year: 1988, country: 'Japan', director: 'Katsuhiro Otomo', genre: 'Science Fiction', runtime: 124, note: 'A biker gang in Neo-Tokyo collides with a secret government project.' },
  { title: 'Ringu', originalTitle: 'リング', year: 1998, country: 'Japan', director: 'Hideo Nakata', genre: 'Horror', runtime: 96, note: 'A reporter watches a cursed videotape and has seven days to understand it.' },
  { title: 'Shall We Dance?', originalTitle: 'Shall we ダンス?', year: 1996, country: 'Japan', director: 'Masayuki Suo', genre: 'Comedy', runtime: 136, note: 'A tired accountant secretly signs up for ballroom lessons.' },
  { title: 'Parasite', originalTitle: '기생충', year: 2019, country: 'South Korea', director: 'Bong Joon-ho', genre: 'Thriller', runtime: 132, note: 'A poor family works its way, one job at a time, into a wealthy household.' },
  { title: 'Memories of Murder', originalTitle: '살인의 추억', year: 2003, country: 'South Korea', director: 'Bong Joon-ho', genre: 'Crime', runtime: 132, note: 'Two rural detectives chase a serial killer with nothing but instinct.' },
  { title: 'Oldboy', originalTitle: '올드보이', year: 2003, country: 'South Korea', director: 'Park Chan-wook', genre: 'Thriller', runtime: 120, note: 'Released after fifteen years in a locked room, a man has five days to learn why.' },
  { title: 'Train to Busan', originalTitle: '부산행', year: 2016, country: 'South Korea', director: 'Yeon Sang-ho', genre: 'Horror', runtime: 118, note: 'A father and daughter board a high-speed train as an outbreak spreads.' },
  { title: 'In the Mood for Love', originalTitle: '花樣年華', year: 2000, country: 'Hong Kong', director: 'Wong Kar-wai', genre: 'Romance', runtime: 98, note: 'Two neighbours discover their spouses are having an affair, and grow close.' },
  { title: 'Chungking Express', originalTitle: '重慶森林', year: 1994, country: 'Hong Kong', director: 'Wong Kar-wai', genre: 'Romance', runtime: 102, note: 'Two lovesick policemen, one snack bar, and a lot of tinned pineapple.' },
  { title: 'A Brighter Summer Day', originalTitle: '牯嶺街少年殺人事件', year: 1991, country: 'Taiwan', director: 'Edward Yang', genre: 'Drama', runtime: 237, note: 'Teenage gangs and first love in early-1960s Taipei.' },
  { title: 'Yi Yi', originalTitle: '一一', year: 2000, country: 'Taiwan', director: 'Edward Yang', genre: 'Drama', runtime: 173, note: 'A year in the life of a Taipei family, from a wedding to a funeral.' },
  { title: 'Pather Panchali', originalTitle: 'পথের পাঁচালী', year: 1955, country: 'India', director: 'Satyajit Ray', genre: 'Drama', runtime: 125, note: 'A boy grows up in a poor Bengali village.' },
  { title: 'The Lunchbox', year: 2013, country: 'India', director: 'Ritesh Batra', genre: 'Romance', runtime: 104, note: 'A misdelivered lunch in Mumbai starts a correspondence between strangers.' },
  { title: 'A Separation', originalTitle: 'جدایی نادر از سیمین', year: 2011, country: 'Iran', director: 'Asghar Farhadi', genre: 'Drama', runtime: 123, note: 'A couple\u2019s divorce sets off a moral chain reaction in Tehran.' },
  { title: 'Close-Up', originalTitle: 'کلوزآپ', year: 1990, country: 'Iran', director: 'Abbas Kiarostami', genre: 'Documentary', runtime: 98, note: 'A real man who posed as a famous director re-enacts his own story.' },
  { title: 'The 400 Blows', originalTitle: 'Les Quatre Cents Coups', year: 1959, country: 'France', director: 'François Truffaut', genre: 'Drama', runtime: 99, note: 'A misunderstood Paris boy drifts from school to petty crime.' },
  { title: 'Cléo from 5 to 7', originalTitle: 'Cléo de 5 à 7', year: 1962, country: 'France', director: 'Agnès Varda', genre: 'Drama', runtime: 90, note: 'A singer wanders Paris for two hours while she waits for test results.' },
  { title: 'Playtime', year: 1967, country: 'France', director: 'Jacques Tati', genre: 'Comedy', runtime: 124, note: 'Monsieur Hulot gets lost in a glass-and-steel Paris.' },
  { title: 'La Jetée', year: 1962, country: 'France', director: 'Chris Marker', genre: 'Science Fiction', runtime: 28, note: 'A time-travel story told almost entirely in still photographs.' },
  { title: 'La Haine', year: 1995, country: 'France', director: 'Mathieu Kassovitz', genre: 'Crime', runtime: 98, note: 'Three friends from the banlieue, the day after a riot.' },
  { title: 'Amélie', originalTitle: 'Le Fabuleux Destin d\u2019Amélie Poulain', year: 2001, country: 'France', director: 'Jean-Pierre Jeunet', genre: 'Comedy', runtime: 122, note: 'A shy Montmartre waitress quietly rearranges other people\u2019s lives.' },
  { title: 'The Gleaners and I', originalTitle: 'Les Glaneurs et la Glaneuse', year: 2000, country: 'France', director: 'Agnès Varda', genre: 'Documentary', runtime: 82, note: 'Varda follows people who live from what others leave behind.' },
  { title: 'Persepolis', year: 2007, country: 'France', director: 'Marjane Satrapi, Vincent Paronnaud', genre: 'Animation', runtime: 96, note: 'A girl comes of age through the Iranian Revolution and exile.' },
  { title: 'Bicycle Thieves', originalTitle: 'Ladri di biciclette', year: 1948, country: 'Italy', director: 'Vittorio De Sica', genre: 'Drama', runtime: 89, note: 'A father and son search postwar Rome for a stolen bicycle.' },
  { title: '8½', year: 1963, country: 'Italy', director: 'Federico Fellini', genre: 'Drama', runtime: 138, note: 'A director with nothing to say retreats into memory and fantasy.' },
  { title: 'Suspiria', year: 1977, country: 'Italy', director: 'Dario Argento', genre: 'Horror', runtime: 99, note: 'An American student arrives at a German ballet academy with a secret.' },
  { title: 'Cinema Paradiso', originalTitle: 'Nuovo Cinema Paradiso', year: 1988, country: 'Italy', director: 'Giuseppe Tornatore', genre: 'Drama', runtime: 155, note: 'A filmmaker remembers the projectionist who raised him in a Sicilian cinema.' },
  { title: 'The Battle of Algiers', originalTitle: 'La battaglia di Algeri', year: 1966, country: 'Algeria', director: 'Gillo Pontecorvo', genre: 'War', runtime: 121, note: 'The Algerian struggle for independence, staged like newsreel.' },
  { title: 'All About My Mother', originalTitle: 'Todo sobre mi madre', year: 1999, country: 'Spain', director: 'Pedro Almodóvar', genre: 'Drama', runtime: 101, note: 'A grieving nurse travels to Barcelona to find her son\u2019s father.' },
  { title: 'The Spirit of the Beehive', originalTitle: 'El espíritu de la colmena', year: 1973, country: 'Spain', director: 'Víctor Erice', genre: 'Drama', runtime: 97, note: 'After seeing Frankenstein, a young girl searches the countryside for its spirit.' },
  { title: 'Pan\u2019s Labyrinth', originalTitle: 'El laberinto del fauno', year: 2006, country: 'Mexico', director: 'Guillermo del Toro', genre: 'Fantasy', runtime: 118, note: 'In 1944 Spain, a girl escapes her stepfather into an underground kingdom.' },
  { title: 'Roma', year: 2018, country: 'Mexico', director: 'Alfonso Cuarón', genre: 'Drama', runtime: 135, note: 'A year with a live-in housekeeper in 1970s Mexico City.' },
  { title: 'Amores Perros', year: 2000, country: 'Mexico', director: 'Alejandro G. Iñárritu', genre: 'Thriller', runtime: 154, note: 'One car crash connects three lives in Mexico City.' },
  { title: 'City of God', originalTitle: 'Cidade de Deus', year: 2002, country: 'Brazil', director: 'Fernando Meirelles', genre: 'Crime', runtime: 130, note: 'A boy with a camera grows up in a Rio favela run by gangs.' },
  { title: 'Central Station', originalTitle: 'Central do Brasil', year: 1998, country: 'Brazil', director: 'Walter Salles', genre: 'Drama', runtime: 113, note: 'A letter-writer at a Rio station takes an orphaned boy to find his father.' },
  { title: 'The Secret in Their Eyes', originalTitle: 'El secreto de sus ojos', year: 2009, country: 'Argentina', director: 'Juan José Campanella', genre: 'Thriller', runtime: 129, note: 'A retired investigator writes a novel about a case he never closed.' },
  { title: 'Wild Tales', originalTitle: 'Relatos salvajes', year: 2014, country: 'Argentina', director: 'Damián Szifron', genre: 'Comedy', runtime: 122, note: 'Six short stories about people who finally snap.' },
  { title: 'Metropolis', year: 1927, country: 'Germany', director: 'Fritz Lang', genre: 'Science Fiction', runtime: 153, note: 'A city of towers above, workers below, and a machine-woman between.' },
  { title: 'Wings of Desire', originalTitle: 'Der Himmel über Berlin', year: 1987, country: 'Germany', director: 'Wim Wenders', genre: 'Fantasy', runtime: 128, note: 'An angel watching over divided Berlin wants to become human.' },
  { title: 'Das Boot', year: 1981, country: 'Germany', director: 'Wolfgang Petersen', genre: 'War', runtime: 149, note: 'Life inside a U-boat on patrol in the Atlantic.' },
  { title: 'Run Lola Run', originalTitle: 'Lola rennt', year: 1998, country: 'Germany', director: 'Tom Tykwer', genre: 'Thriller', runtime: 81, note: 'Twenty minutes to find 100,000 marks, run three times.' },
  { title: 'The Lives of Others', originalTitle: 'Das Leben der Anderen', year: 2006, country: 'Germany', director: 'Florian Henckel von Donnersmarck', genre: 'Thriller', runtime: 137, note: 'A Stasi officer bugging a playwright\u2019s flat begins to take sides.' },
  { title: 'The Seventh Seal', originalTitle: 'Det sjunde inseglet', year: 1957, country: 'Sweden', director: 'Ingmar Bergman', genre: 'Drama', runtime: 96, note: 'A knight back from the Crusades plays chess with Death.' },
  { title: 'Let the Right One In', originalTitle: 'Låt den rätte komma in', year: 2008, country: 'Sweden', director: 'Tomas Alfredson', genre: 'Horror', runtime: 115, note: 'A bullied boy befriends the strange girl who has moved in next door.' },
  { title: 'Another Round', originalTitle: 'Druk', year: 2020, country: 'Denmark', director: 'Thomas Vinterberg', genre: 'Comedy', runtime: 117, note: 'Four teachers test a theory about drinking a little every day.' },
  { title: 'Ida', year: 2013, country: 'Poland', director: 'Paweł Pawlikowski', genre: 'Drama', runtime: 82, note: 'A novice nun learns her family\u2019s history before taking her vows.' },
  { title: 'Cold War', originalTitle: 'Zimna wojna', year: 2018, country: 'Poland', director: 'Paweł Pawlikowski', genre: 'Romance', runtime: 88, note: 'A musician and a singer love each other across the Iron Curtain.' },
  { title: 'Man with a Movie Camera', originalTitle: 'Человек с киноаппаратом', year: 1929, country: 'Soviet Union', director: 'Dziga Vertov', genre: 'Documentary', runtime: 68, note: 'A day in Soviet city life, with no actors and no story.' },
  { title: 'Stalker', originalTitle: 'Сталкер', year: 1979, country: 'Soviet Union', director: 'Andrei Tarkovsky', genre: 'Science Fiction', runtime: 161, note: 'A guide leads two men into the Zone, toward a room that grants wishes.' },
  { title: 'Come and See', originalTitle: 'Иди и смотри', year: 1985, country: 'Soviet Union', director: 'Elem Klimov', genre: 'War', runtime: 142, note: 'A Belarusian boy joins the partisans and sees what war does.' },
  { title: 'Black Girl', originalTitle: 'La Noire de…', year: 1966, country: 'Senegal', director: 'Ousmane Sembène', genre: 'Drama', runtime: 65, note: 'A young woman from Dakar takes a job with a French family in Antibes.' },
  { title: 'Atlantics', originalTitle: 'Atlantique', year: 2019, country: 'Senegal', director: 'Mati Diop', genre: 'Romance', runtime: 106, note: 'After her lover leaves by sea, strange things start happening in Dakar.' },
  { title: 'Timbuktu', year: 2014, country: 'Mauritania', director: 'Abderrahmane Sissako', genre: 'Drama', runtime: 97, note: 'A cattle herder\u2019s family under jihadist occupation in Mali.' },
  { title: 'Cairo Station', originalTitle: 'باب الحديد', year: 1958, country: 'Egypt', director: 'Youssef Chahine', genre: 'Drama', runtime: 77, note: 'A newspaper seller at Cairo\u2019s main station becomes obsessed with a vendor.' },
  { title: 'Capernaum', originalTitle: 'كفرناحوم', year: 2018, country: 'Lebanon', director: 'Nadine Labaki', genre: 'Drama', runtime: 126, note: 'A twelve-year-old in Beirut sues his parents for giving him life.' },
  { title: 'Wadjda', originalTitle: 'وجدة', year: 2012, country: 'Saudi Arabia', director: 'Haifaa al-Mansour', genre: 'Drama', runtime: 98, note: 'A girl in Riyadh saves up to buy the green bicycle she is not allowed to ride.' },
  { title: 'The Third Man', year: 1949, country: 'United Kingdom', director: 'Carol Reed', genre: 'Thriller', runtime: 104, note: 'A pulp writer looks for his dead friend in occupied Vienna.' },
  { title: 'Brief Encounter', year: 1945, country: 'United Kingdom', director: 'David Lean', genre: 'Romance', runtime: 86, note: 'Two married strangers meet in a railway tea room every Thursday.' },
  { title: 'Kes', year: 1969, country: 'United Kingdom', director: 'Ken Loach', genre: 'Drama', runtime: 110, note: 'A Yorkshire schoolboy trains a kestrel he took from a nest.' },
  { title: 'The Apartment', year: 1960, country: 'United States', director: 'Billy Wilder', genre: 'Comedy', runtime: 125, note: 'An insurance clerk lends his flat to his bosses for their affairs.' },
  { title: 'Chinatown', year: 1974, country: 'United States', director: 'Roman Polanski', genre: 'Crime', runtime: 130, note: 'A private eye in 1930s Los Angeles follows the water.' },
  { title: 'Hoop Dreams', year: 1994, country: 'United States', director: 'Steve James', genre: 'Documentary', runtime: 170, note: 'Two Chicago teenagers chase basketball careers over five years.' },
  { title: 'Before Sunrise', year: 1995, country: 'United States', director: 'Richard Linklater', genre: 'Romance', runtime: 101, note: 'Two strangers get off a train in Vienna and talk until morning.' },
  { title: 'Moonlight', year: 2016, country: 'United States', director: 'Barry Jenkins', genre: 'Drama', runtime: 111, note: 'One man\u2019s life in Miami, told in three chapters.' },
  { title: 'Get Out', year: 2017, country: 'United States', director: 'Jordan Peele', genre: 'Horror', runtime: 104, note: 'A weekend visit to his girlfriend\u2019s parents goes wrong in slow motion.' },
  { title: 'Incendies', year: 2010, country: 'Canada', director: 'Denis Villeneuve', genre: 'Drama', runtime: 131, note: 'Twins follow their mother\u2019s last wishes to the Middle East.' },
  { title: 'Picnic at Hanging Rock', year: 1975, country: 'Australia', director: 'Peter Weir', genre: 'Drama', runtime: 115, note: 'Three schoolgirls vanish on a Valentine\u2019s Day outing in 1900.' },
  { title: 'Whale Rider', year: 2002, country: 'New Zealand', director: 'Niki Caro', genre: 'Drama', runtime: 101, note: 'A Māori girl believes she is meant to lead her people.' },
]

function slugify(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/½/g, '-half')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export const FILMS: Film[] = entries.map((film) => ({
  ...film,
  slug: `${slugify(film.title)}-${film.year}`,
}))
