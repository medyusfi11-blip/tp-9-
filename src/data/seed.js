
export const seedClubs = [
  { id: 1, name: "Manchester City", abbr: "MCI", country: "Angleterre", city: "Manchester", leagueId: 1, logo: "", logo_url: "https://upload.wikimedia.org/wikipedia/en/e/eb/Manchester_City_FC_badge.svg" },
  { id: 2, name: "Arsenal", abbr: "ARS", country: "Angleterre", city: "Londres", leagueId: 1, logo: "", logo_url: "https://upload.wikimedia.org/wikipedia/en/5/53/Arsenal_FC.svg" },
  { id: 3, name: "Real Madrid", abbr: "RMA", country: "Espagne", city: "Madrid", leagueId: 2, logo: "", logo_url: "https://upload.wikimedia.org/wikipedia/en/5/56/Real_Madrid_CF.svg" },
  { id: 4, name: "FC Barcelona", abbr: "BAR", country: "Espagne", city: "Barcelone", leagueId: 2, logo: "", logo_url: "https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg" },
  { id: 5, name: "Wydad AC", abbr: "WAC", country: "Maroc", city: "Casablanca", leagueId: 3, logo: "", logo_url: "https://upload.wikimedia.org/wikipedia/en/2/2e/Wydad_AC_logo.svg" },
  { id: 6, name: "Raja CA", abbr: "RCA", country: "Maroc", city: "Casablanca", leagueId: 3, logo: "", logo_url: "https://upload.wikimedia.org/wikipedia/en/7/7e/Raja_Casablanca_logo.svg" },
  { id: 7, name: "AC Milan", abbr: "MIL", country: "Italie", city: "Milan", leagueId: 4, logo: "", logo_url: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Logo_of_AC_Milan.svg" },
];

export const seedPlayers = [
  { id: 1, name: "Erling Haaland", position: "Attaquant", clubId: 1, age: 25, number: 9, country: "Norvège", photo: "", photo_url: "https://icdn.benchwarmers.ie/wp-content/uploads/2022/10/Erling-Haaland.jpeg" },
  { id: 2, name: "Phil Foden", position: "Milieu", clubId: 1, age: 25, number: 47, country: "Angleterre", photo: "", photo_url: "https://ichef.bbci.co.uk/ace/standard/3840/cpsprodpb/677a/live/1269cde0-14fd-11ef-b7c1-e9e492956c10.jpg" },
  { id: 3, name: "Bukayo Saka", position: "Attaquant", clubId: 2, age: 24, number: 7, country: "Angleterre", photo: "", photo_url: "https://www.nowarsenal.com/wp-content/uploads/2024/04/dl.beatsnoop.com-3000-jZFhXDxqrP-ezgif.com-jpg-to-webp-converter-scaled.webp" },
  { id: 4, name: "Jude Bellingham", position: "Milieu", clubId: 3, age: 22, number: 5, country: "Angleterre", photo: "", photo_url: "https://assets.goal.com/images/v3/bltc0733215c113d559/GOAL+-+Blank+WEB+-+Facebook+-+2024-07-01T145708.864.jpg?auto=webp&format=pjpg&width=3840&quality=60" },
  { id: 5, name: "Lamine Yamal", position: "Attaquant", clubId: 4, age: 18, number: 19, country: "Espagne", photo: "", photo_url: "https://vstatic.vietnam.vn/vietnam/resource/IMAGE/2026/01/04/1767511807784_lamine-yamal-1117.jpeg" },
  { id: 6, name: "Yahia Attiyat Allah", position: "Défenseur", clubId: 5, age: 31, number: 25, country: "Maroc", photo: "", photo_url: "https://media.gettyimages.com/id/1441710697/photo/yahya-attiat-allah-of-morocco-poses-during-the-official-fifa-world-cup-qatar-2022-portrait.jpg?s=612x612&w=gi&k=20&c=c_gElwmwQR_T3_hK3w3nuchi8Y4Bi8pC8faZIx0CBao=" },
  { id: 7, name: "Rafael Leão", position: "Attaquant", clubId: 7, age: 26, number: 10, country: "Portugal", photo: "", photo_url: "https://wallpapers.com/images/hd/rafael-leao-a-c-milan-forward-action-4vsjicvwxhscgwrp.jpg" },
];

export const seedMatches = [
  { id: 1, leagueId: 1, homeClubId: 1, awayClubId: 2, date: "2026-01-10", time: "20:00", homeScore: 2, awayScore: 1, status: "Terminé", duration: 90, scorers: [] },
  { id: 2, leagueId: 2, homeClubId: 3, awayClubId: 4, date: "2026-01-15", time: "21:00", homeScore: 2, awayScore: 2, status: "Terminé", duration: 90, scorers: [] },
  { id: 3, leagueId: 3, homeClubId: 5, awayClubId: 6, date: "2026-11-22", time: "19:00", homeScore: null, awayScore: null, status: "À venir", duration: 0, scorers: [] },
  { id: 4, leagueId: 4, homeClubId: 7, awayClubId: 3, date: "2026-11-25", time: "20:45", homeScore: null, awayScore: null, status: "À venir", duration: 0, scorers: [] },
  { id: 5, leagueId: 1, homeClubId: 2, awayClubId: 1, date: "2026-11-28", time: "17:30", homeScore: null, awayScore: null, status: "À venir", duration: 0, scorers: [] },
];
