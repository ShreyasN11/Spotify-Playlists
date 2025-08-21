export interface PlaylistData {
  id: string
  title: string
  category: "artist" | "mood" | "mix"
  songCount: number
  duration: string // e.g., "2h 15m"
  spotifyUrl: string
  description?: string
  artist?: string
  mood?: string
  mixType?: string
}

// Sample data structure - replace with actual Excel sheet integration
export const samplePlaylists: PlaylistData[] = [
  {
    id: "1",
    title: "The Weeknd Essentials",
    category: "artist",
    songCount: 45,
    duration: "2h 45m",
    spotifyUrl: "https://open.spotify.com/playlist/example1",
    artist: "The Weeknd",
  },
  {
    id: "2",
    title: "Late Night Vibes",
    category: "mood",
    songCount: 32,
    duration: "1h 58m",
    spotifyUrl: "https://open.spotify.com/playlist/example2",
    mood: "Chill",
  },
  {
    id: "3",
    title: "Drake x Future Mix",
    category: "mix",
    songCount: 28,
    duration: "1h 42m",
    spotifyUrl: "https://open.spotify.com/playlist/example3",
    mixType: "Artist Collaboration",
  },
]

// Function to fetch data from Excel sheet (placeholder)
export async function fetchPlaylistsFromExcel(): Promise<PlaylistData[]> {
  // TODO: Implement actual Excel sheet integration
  // This could use Google Sheets API, Microsoft Graph API, or similar
  return samplePlaylists
}
