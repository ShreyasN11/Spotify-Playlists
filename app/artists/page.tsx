import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Music, Users, Play, Search, ArrowLeft, ExternalLink, Clock } from "lucide-react"
import Link from "next/link"

export default function ArtistsPage() {
  // Sample artist playlist data
  const artistPlaylists = [
    {
      id: 1,
      artist: "Anne Marie",
      songCount: 38,
      duration: "2h 21m",
      spotifyUrl: "https://open.spotify.com/playlist/5UP1eZJzufg31dX52UWws2?si=dc3e42fdc571441c",
    },
    {
      id: 2,
      artist: "One Direction",
      songCount: 52,
      duration: "3h 05m",
      spotifyUrl: "https://open.spotify.com/playlist/5NHFTcB01TxvVLc30TzWaH?si=93628ad13ac94fc2",
    },
    {
      id: 3,
      artist: "Why Dont We",
      songCount: 44,
      duration: "2h 47m",
      spotifyUrl: "https://open.spotify.com/playlist/2wn51ZFGDrJYONJ5sWdKhN?si=1bc7f030ceca4df3",
    },
    {
      id: 4,
      artist: "5 Seconds of Summer",
      songCount: 50,
      duration: "3h 12m",
      spotifyUrl: "https://open.spotify.com/playlist/5DktJ9CeIvXz4Nz8Ukmrt0?si=34d4f455fda7489c",
    },
    {
      id: 5,
      artist: "NOTD",
      songCount: 35,
      duration: "2h 14m",
      spotifyUrl: "https://open.spotify.com/playlist/6GeBMD3zuOQ2wVPUp6FhEF?si=5dd7f2e4ae554c8b",
    },
    {
      id: 6,
      artist: "Chainsmokers",
      songCount: 46,
      duration: "2h 56m",
      spotifyUrl: "https://open.spotify.com/playlist/66nzuU9f800jBw0pTuVWnv?si=a6233120aaf9421e",
    },
    {
      id: 7,
      artist: "Henry Moodie",
      songCount: 28,
      duration: "1h 43m",
      spotifyUrl: "https://open.spotify.com/playlist/3Qe4v8m5CyrLBkIznI92w0?si=1d5e23a9488b49bf",
    },
    {
      id: 8,
      artist: "Justin Bieber",
      songCount: 55,
      duration: "3h 18m",
      spotifyUrl: "https://open.spotify.com/playlist/3IlsExf3dEBirwYHdM9y8t?si=a791c3a74c1945ce",
    },
    {
      id: 9,
      artist: "Selena Gomez",
      songCount: 48,
      duration: "3h 02m",
      spotifyUrl: "https://open.spotify.com/playlist/3hpJwwOHeonDMje88DRoBF?si=6f35069e77724352",
    },
    {
      id: 10,
      artist: "New Hope Club",
      songCount: 30,
      duration: "1h 58m",
      spotifyUrl: "https://open.spotify.com/playlist/4r03SKjauKnHHpaDX9ZivF?si=60f79df258334dde",
    },
    {
      id: 11,
      artist: "In Real Life",
      songCount: 25,
      duration: "1h 34m",
      spotifyUrl: "https://open.spotify.com/playlist/7z5t7rrnshMlvkDcuZKP1e?si=176aea650e11499c",
    },
    {
      id: 12,
      artist: "Johnny Orlando",
      songCount: 34,
      duration: "2h 10m",
      spotifyUrl: "https://open.spotify.com/playlist/19umNnCd7BXkJJYJDpzoBD?si=0c41291b38414fb3",
    },
    {
      id: 13,
      artist: "Astrid S",
      songCount: 27,
      duration: "1h 48m",
      spotifyUrl: "https://open.spotify.com/playlist/0cKgJuNMcWo4G1jgblFMGa?si=b2a91e5c6c9d40a7",
    },
    {
      id: 14,
      artist: "Dua Lipa",
      songCount: 40,
      duration: "2h 35m",
      spotifyUrl: "https://open.spotify.com/playlist/6PGExGhreBdypFeHkpXL4V?si=85d1a5d28eb44d0c",
    },
    {
      id: 15,
      artist: "Lauv",
      songCount: 42,
      duration: "2h 44m",
      spotifyUrl: "https://open.spotify.com/playlist/5PrBLoCtBJPNK0Y5YUm9zc?si=fe710966492f451d",
    },
    {
      id: 16,
      artist: "David Guetta",
      songCount: 53,
      duration: "3h 22m",
      spotifyUrl: "https://open.spotify.com/playlist/1VUCr6zpmAs5fmnizzqF44?si=8a1721fc189444ab",
    },
    {
      id: 17,
      artist: "Halsey",
      songCount: 39,
      duration: "2h 30m",
      spotifyUrl: "https://open.spotify.com/playlist/5GM1wXAfJW0CNDJrMEGhLg?si=d95fe6764b894c43",
    },
    {
      id: 18,
      artist: "PrettyMuch",
      songCount: 31,
      duration: "2h 01m",
      spotifyUrl: "https://open.spotify.com/playlist/4EsVLJwA1Uo06M8fW1B09l?si=4ececb4e62f445e6",
    },
    {
      id: 19,
      artist: "Troye Sivan",
      songCount: 37,
      duration: "2h 25m",
      spotifyUrl: "https://open.spotify.com/playlist/7LCnB8ksGpOeSzrsIKW7Sb?si=d61b856f2ea44148",
    },
    {
      id: 20,
      artist: "Alan Walker",
      songCount: 49,
      duration: "3h 07m",
      spotifyUrl: "https://open.spotify.com/playlist/57USsx2CNUNNod1wIctsvc?si=797b74d200184f47",
    },
    {
      id: 21,
      artist: "Ed Sheeran",
      songCount: 60,
      duration: "3h 41m",
      spotifyUrl: "https://open.spotify.com/playlist/1qLF2Z4HRhS9ZGybHRPBhw?si=5b22427673c64c5b",
    },
    {
      id: 22,
      artist: "HRVY",
      songCount: 33,
      duration: "2h 04m",
      spotifyUrl: "https://open.spotify.com/playlist/3chwEmmmNX63Yb5jJNvPbR?si=b268ec1c6658407a",
    },
    {
      id: 23,
      artist: "Clean Bandit",
      songCount: 45,
      duration: "2h 50m",
      spotifyUrl: "https://open.spotify.com/playlist/5TWAFXSCCmVGRlmSaWPYPu?si=4d630d769d2748b0",
    },
    {
      id: 24,
      artist: "Fly By Midnight",
      songCount: 26,
      duration: "1h 40m",
      spotifyUrl: "https://open.spotify.com/playlist/46C9usPu2VTF5py5XBVL7J?si=e9f7a819ca6844b9",
    },
    {
      id: 25,
      artist: "Walk Off The Earth",
      songCount: 36,
      duration: "2h 20m",
      spotifyUrl: "https://open.spotify.com/playlist/6mVYTJtPUiKxADurKG7U4F?si=7a1b051db42943ef",
    },
    {
      id: 26,
      artist: "Salem Ilese",
      songCount: 29,
      duration: "1h 49m",
      spotifyUrl: "https://open.spotify.com/playlist/5eW6Lw7hC0UGhEIX3y6zzb?si=b531b9e1b763434e",
    },
    {
      id: 27,
      artist: "Corbyn Besson",
      songCount: 18,
      duration: "1h 09m",
      spotifyUrl: "https://open.spotify.com/playlist/33xWd6wj2gbS5nAdw2SUGb?si=399d02504d5746f6",
    },
    {
      id: 28,
      artist: "Sabrina Carpenter",
      songCount: 41,
      duration: "2h 36m",
      spotifyUrl: "https://open.spotify.com/playlist/4vYqzJokJGr5OLumDIlnm2?si=d9f62333c2e442d0",
    },
    {
      id: 29,
      artist: "Forever in your mind",
      songCount: 22,
      duration: "1h 21m",
      spotifyUrl: "https://open.spotify.com/playlist/2LuMH2fKQSYkCfyzvI6sz4?si=bda4859e84c246f3",
    },
    {
      id: 30,
      artist: "Jonas Blue",
      songCount: 35,
      duration: "2h 13m",
      spotifyUrl: "https://open.spotify.com/playlist/345TbaTUKqWaajGnFks4pW?si=3d646c2db1a947e2",
    },
    {
      id: 31,
      artist: "Hailee Steinfeld",
      songCount: 27,
      duration: "1h 45m",
      spotifyUrl: "https://open.spotify.com/playlist/0UviEpRXWJDxX0RU4V5yUz?si=d8cbf73c98ed4969",
    },
    {
      id: 32,
      artist: "Marshmello",
      songCount: 46,
      duration: "2h 55m",
      spotifyUrl: "https://open.spotify.com/playlist/3HGb4UbmKFbkNPJvbkMRNy?si=094d52784bef4e8a",
    },
    {
      id: 33,
      artist: "Jack & Jack",
      songCount: 23,
      duration: "1h 28m",
      spotifyUrl: "https://open.spotify.com/playlist/7lpnZZN4NwCCIKN8mDaueI?si=5a2e113b30904b54",
    },
    {
      id: 34,
      artist: "Demi Lovato",
      songCount: 48,
      duration: "3h 00m",
      spotifyUrl: "https://open.spotify.com/playlist/1yyTPn49nsCgdsHhMASCsx?si=d903a799d50f43fd",
    },
    {
      id: 35,
      artist: "LANY",
      songCount: 39,
      duration: "2h 33m",
      spotifyUrl: "https://open.spotify.com/playlist/example36",
    },
    {
      id: 36,
      artist: "The Vamps",
      songCount: 42,
      duration: "2h 42m",
      spotifyUrl: "https://open.spotify.com/playlist/6Sai6Q4TnFepKA6FjnoFOx?si=6c5ef180651a414b",
    },
    {
      id: 37,
      artist: "Emblem3",
      songCount: 24,
      duration: "1h 31m",
      spotifyUrl: "https://open.spotify.com/playlist/19wtrxWgGz7aA9S7LuYylz?si=a84de320d2a74950",
    },
    {
      id: 38,
      artist: "Charlie Puth",
      songCount: 50,
      duration: "3h 14m",
      spotifyUrl: "https://open.spotify.com/playlist/4BvXM6I0iPX8hPrSByaJAO?si=e09e505e8fbb4a29",
    },
    {
      id: 39,
      artist: "Maroon 5",
      songCount: 55,
      duration: "3h 29m",
      spotifyUrl: "https://open.spotify.com/playlist/6xdDDiSjeCPeJ8evoQt1nQ?si=bef3e5a0d48a471e",
    },
    {
      id: 40,
      artist: "Taylor Swift",
      songCount: 65,
      duration: "4h 10m",
      spotifyUrl: "https://open.spotify.com/playlist/example41",
    },
    {
      id: 41,
      artist: "Elijah Woods",
      songCount: 21,
      duration: "1h 17m",
      spotifyUrl: "https://open.spotify.com/playlist/6WDm8IEATrH28vArNgVepL?si=3aee406863f24f93",
    },
    {
      id: 42,
      artist: "MKTO",
      songCount: 20,
      duration: "1h 15m",
      spotifyUrl: "https://open.spotify.com/playlist/example43",
    },
    {
      id: 43,
      artist: "Hot Chelle Rae",
      songCount: 19,
      duration: "1h 12m",
      spotifyUrl: "https://open.spotify.com/playlist/5FGI6CfPREtIwnCqYMCXmW?si=3f279b5ecc9740de",
    },
    {
      id: 44,
      artist: "Loote",
      songCount: 22,
      duration: "1h 20m",
      spotifyUrl: "https://open.spotify.com/playlist/6uWaO4lfMJM09Qwx8aw6Ey?si=2d84378d6eae48af",
    },
    {
      id: 45,
      artist: "Roadtrip",
      songCount: 26,
      duration: "1h 39m",
      spotifyUrl: "https://open.spotify.com/playlist/3cvy4bjnrF9uXlSxwFcXwP?si=5507c8c0e6104b61",
    },
    {
      id: 46,
      artist: "AJ Mitchell",
      songCount: 28,
      duration: "1h 44m",
      spotifyUrl: "https://open.spotify.com/playlist/2VsbdUXd5VIBtGd0LjFyue?si=97788b60056b4cd1",
    },
    {
      id: 47,
      artist: "Alexander Stewart",
      songCount: 25,
      duration: "1h 33m",
      spotifyUrl: "https://open.spotify.com/playlist/4kXAAcbOeOO7pGg6k4FvF0?si=3bd3b01fdd1c4831",
    },
    {
      id: 48,
      artist: "Jamie Miller",
      songCount: 30,
      duration: "1h 52m",
      spotifyUrl: "https://open.spotify.com/playlist/2qyFzXAgG7YImF5vdILQYx?si=c276ff91d61e4bda",
    },
    {
      id: 49,
      artist: "Mokita",
      songCount: 19,
      duration: "1h 11m",
      spotifyUrl: "https://open.spotify.com/playlist/example50",
    },
    {
      id: 50,
      artist: "Sean Paul",
      songCount: 47,
      duration: "3h 01m",
      spotifyUrl: "https://open.spotify.com/playlist/5jkeRtHib9jRvzyXqxltNe?si=3e4dbc85985549d9",
    },
    {
      id: 51,
      artist: "Rixton / Push Baby",
      songCount: 23,
      duration: "1h 27m",
      spotifyUrl: "https://open.spotify.com/playlist/4IgYaqD94CidMbzBGb6WzZ?si=b2a062bac30c455c",
    },
    {
      id: 52,
      artist: "The Tide",
      songCount: 21,
      duration: "1h 18m",
      spotifyUrl: "https://open.spotify.com/playlist/59bWrB9UdyvQuF9EpVW7wo?si=51af5e0ab2bc42f3",
    },
    {
      id: 53,
      artist: "Vaultboy",
      songCount: 18,
      duration: "1h 07m",
      spotifyUrl: "https://open.spotify.com/playlist/example54",
    },
    {
      id: 54,
      artist: "The Band Camino",
      songCount: 35,
      duration: "2h 19m",
      spotifyUrl: "https://open.spotify.com/playlist/example55",
    },
    {
      id: 55,
      artist: "Chase Atlantic",
      songCount: 40,
      duration: "2h 31m",
      spotifyUrl: "https://open.spotify.com/playlist/66xYH4e9GHRKlscQk78JNe?si=b95820e0dc434a23",
    },
  ];
  

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-primary hover:text-secondary">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Home
                </Button>
              </Link>
              <div className="flex items-center gap-3">
                <Users className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-serif font-bold text-foreground">Artist Playlists</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search artists..."
                  className="pl-10 w-64 bg-input border-border focus:border-primary"
                />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-12 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-serif font-bold text-foreground mb-4">Featured Artist Playlists</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Curated collections of my favorite songs from the artists I love most. Each playlist captures the essence
              and evolution of their musical journey.
            </p>
          </div>

          {/* Stats */}
          {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
            <Card className="bg-card border-border text-center">
              <CardContent className="p-4">
                <h3 className="text-2xl font-serif font-bold text-primary">{artistPlaylists.length}</h3>
                <p className="text-sm text-muted-foreground">Artists Featured</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border text-center">
              <CardContent className="p-4">
                <h3 className="text-2xl font-serif font-bold text-primary">
                  {artistPlaylists.reduce((acc, playlist) => acc + playlist.songCount, 0)}
                </h3>
                <p className="text-sm text-muted-foreground">Total Songs</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border text-center">
              <CardContent className="p-4">
                <h3 className="text-2xl font-serif font-bold text-primary">
                  {artistPlaylists.filter((p) => p.isPopular).length}
                </h3>
                <p className="text-sm text-muted-foreground">Popular Playlists</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border text-center">
              <CardContent className="p-4">
                <h3 className="text-2xl font-serif font-bold text-primary">15+</h3>
                <p className="text-sm text-muted-foreground">Genres Covered</p>
              </CardContent>
            </Card>
          </div> */}
        </div>
      </section>

      {/* Artist Playlists Grid */}
      <section className="py-4 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {artistPlaylists.map((playlist) => (
              <Card
                key={playlist.id}
                className="bg-card border-border hover:border-secondary transition-all duration-300 group"
              >
                <CardHeader className="-m-3">
                  <div className="relative">
                    {/* <img
                      src={playlist.image || "/placeholder.svg"}
                      alt={`${playlist.artist} playlist cover`}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    /> */}
                    {/* <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
                      <div className="flex gap-2">
                        <Button size="sm" className="bg-primary hover:bg-secondary text-primary-foreground">
                          <Play className="h-4 w-4 mr-2" />
                          Preview
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-white text-white hover:bg-white hover:text-black bg-transparent"
                          asChild
                        >
                          <a href={playlist.spotifyUrl} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                      </div>
                    </div> */}
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="mb-3">
                    <h3 className="text-xl font-serif font-bold text-foreground mb-1">{playlist.artist}</h3>
                    {/* <h4 className="text-lg text-muted-foreground mb-2">{playlist.title}</h4>
                    <p className="text-sm text-muted-foreground mb-3">{playlist.description}</p> */}
                  </div>

                  {/* Playlist Info */}
                  {/* <div className="flex items-center gap-4 mb-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Music className="h-4 w-4" />
                      {playlist.songCount} songs
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {playlist.duration}
                    </div>
                  </div> */}

                  {/* Genres */}
                  {/* <div className="mb-3">
                    <div className="flex flex-wrap gap-2">
                      {playlist.genres.map((genre) => (
                        <Badge key={genre} variant="outline" className="border-primary/50 text-primary text-xs">
                          {genre}
                        </Badge>
                      ))}
                    </div>
                  </div> */}

                  {/* Top Songs */}
                  {/* <div className="mb-4">
                    <p className="text-xs text-muted-foreground mb-2">Top tracks:</p>
                    <div className="space-y-1">
                      {playlist.topSongs.slice(0, 3).map((song, index) => (
                        <p key={song} className="text-sm text-foreground">
                          {index + 1}. {song}
                        </p>
                      ))}
                    </div>
                  </div> */}

                  {/* Action Button */}
                  <Button className="w-full bg-primary hover:bg-secondary text-primary-foreground" asChild>
                    <a href={playlist.spotifyUrl} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="h-4 w-4 mr-2" />
                      Open in Spotify
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto text-center">
          <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Don't See Your Favorite Artist?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            I'm always adding new artist playlists! Submit a request and I'll consider creating a curated playlist for
            your favorite artist.
          </p>
          <Button size="lg" className="bg-primary hover:bg-secondary text-primary-foreground">
            Request an Artist Playlist
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container mx-auto text-center">
          <p className="text-muted-foreground">Made with love for music • Share your playlists and create blends</p>
        </div>
      </footer>
    </div>
  )
}
