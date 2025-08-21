import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Heart, Play, Search, ArrowLeft, ExternalLink, Clock, Filter, Music } from "lucide-react"
import Link from "next/link"

export default function MoodsPage() {
  // Sample mood playlist data - 40 different moods
  const moodPlaylists = [
    {
      id: 1,
      title: "Angry",
      description: "High-energy tracks to let the rage out",
      songCount: 36,
      duration: "2h 12m",
      spotifyUrl: "https://open.spotify.com/playlist/6vdoZ23oK2ofB5j2J7zXam?si=690fc12392f04df6",
    },
    {
      id: 2,
      title: "Beats",
      description: "Hard-hitting beats to keep you moving",
      songCount: 42,
      duration: "2h 38m",
      spotifyUrl: "https://open.spotify.com/playlist/1kCod6QWJZ1OAGahobS8N7?si=5bd0540cbd15438d",
    },
    {
      id: 3,
      title: "BreakUP",
      description: "Songs to get you through a tough heartbreak",
      songCount: 40,
      duration: "2h 33m",
      spotifyUrl: "https://open.spotify.com/playlist/7L62JkYoC0ntB7DPCjY106?si=252dffd4322644ac",
    },
    {
      id: 4,
      title: "Cant Move On",
      description: "When it’s just too hard to let go of the past",
      songCount: 38,
      duration: "2h 28m",
      spotifyUrl: "https://open.spotify.com/playlist/6vAuE6CAoTB4tvS5t3BgHY?si=fbaaa125d6234a03",
    },
    {
      id: 5,
      title: "Couple Dance",
      description: "Romantic dance vibes with your partner",
      songCount: 30,
      duration: "1h 56m",
      spotifyUrl: "https://open.spotify.com/playlist/65bjZemSBkjj9QIjAzL5uP?si=384f72b1f0944e96",
    },
    {
      id: 6,
      title: "Destiny",
      description: "Songs that feel like some things are meant to be",
      songCount: 34,
      duration: "2h 05m",
      spotifyUrl: "https://open.spotify.com/playlist/6gnh5P7ZSzKPS261emy2kI?si=e6984df0dca841b7",
    },
    {
      id: 7,
      title: "Do Better",
      description: "For those moments when you know you deserve more",
      songCount: 29,
      duration: "1h 47m",
      spotifyUrl: "https://open.spotify.com/playlist/4GOohCSOqBQOnsAHdDjCtd?si=cd354551ee0d4df5",
    },
    {
      id: 8,
      title: "Everyone wants you",
      description: "Tracks for when he/she is the one for others too",
      songCount: 27,
      duration: "1h 42m",
      spotifyUrl: "https://open.spotify.com/playlist/1jUECyQGKgAblLpYc2Zzeb?si=9fe98ca0efcc4ddc",
    },
    {
      id: 9,
      title: "Happy Romantic",
      description: "Lighthearted love songs for smiling through romance",
      songCount: 39,
      duration: "2h 21m",
      spotifyUrl: "https://open.spotify.com/playlist/6TU57P5JyqZXkhALnr4Txc?si=e23efa36ba174851",
    },
    {
      id: 10,
      title: "Horny",
      description: "Steamy Romantic tracks to set the mood right. ",
      songCount: 33,
      duration: "1h 58m",
      spotifyUrl: "https://open.spotify.com/playlist/6qmRW9qugyl5fNsRHBKwQf?si=fb71c63ab6674438",
    },
    {
      id: 11,
      title: "I am better with u",
      description: "Sweet tunes about being stronger together",
      songCount: 31,
      duration: "2h 02m",
      spotifyUrl: "https://open.spotify.com/playlist/7CvJ3d3thra9UGieQnlgDx?si=6f148de2c4a04377",
    },
    {
      id: 12,
      title: "IDC FU",
      description: "Zero f***s given energy. Im gonna do what i wanna do",
      songCount: 35,
      duration: "2h 09m",
      spotifyUrl: "https://open.spotify.com/playlist/32JWhOv9exBr1rSQHH17gq?si=69cc6b2c6fa747e8",
    },
    {
      id: 13,
      title: "I like U",
      description: "Flirty tracks for your fresh crush vibes",
      songCount: 28,
      duration: "1h 44m",
      spotifyUrl: "https://open.spotify.com/playlist/4ohxpXUY7oOTFulYP99Pri?si=e813f82d76ff46ec",
    },
    {
      id: 14,
      title: "I lose control around you",
      description: "Songs about irresistible uncontrollable emotions",
      songCount: 30,
      duration: "1h 55m",
      spotifyUrl: "https://open.spotify.com/playlist/5n7fTDOdNXNFhoJQA1ppw0?si=63d81ba8ff644306",
    },
    {
      id: 15,
      title: "I'm done",
      description: "When you’ve had enough and are moving on",
      songCount: 32,
      duration: "2h 00m",
      spotifyUrl: "https://open.spotify.com/playlist/6O9mFS3rDTvpUtiZfyLa9P?si=9e56cfdcbe074ab7",
    },
    {
      id: 16,
      title: "I'm gonna do what I want",
      description: "Independent, carefree anthems bout doing what you wanna do",
      songCount: 34,
      duration: "2h 06m",
      spotifyUrl: "https://open.spotify.com/playlist/30eoEzVCFfLyLg5wwdrvzR?si=bcce82baf9ea45f2",
    },
    {
      id: 17,
      title: "I moved on",
      description: "When you have moved on but your ex really hasnt",
      songCount: 28,
      duration: "1h 48m",
      spotifyUrl: "https://open.spotify.com/playlist/6Iq8SPrlLLfShYXm13HpvD?si=0f27160110b74c92",
    },
    {
      id: 18,
      title: "I thought we were okay",
      description: "When things didn’t turn out as expected",
      songCount: 31,
      duration: "1h 53m",
      spotifyUrl: "https://open.spotify.com/playlist/7x1TOjlRPdXFn3IxagCtBh?si=67390759270944a7",
    },
    {
      id: 19,
      title: "It's gonna be okay",
      description: "Comforting tracks for the rough & hard times",
      songCount: 37,
      duration: "2h 19m",
      spotifyUrl: "https://open.spotify.com/playlist/7xk80Bfby61FRbw9R8sB8a?si=ef3ef89838e24f34",
    },
    {
      id: 20,
      title: "Let you go",
      description: "Moving on and letting the past fade away",
      songCount: 33,
      duration: "2h 04m",
      spotifyUrl: "https://open.spotify.com/playlist/5uupI7IyWVQfsLxa3jaAn1?si=69e476ccbe734f15",
    },
    {
      id: 21,
      title: "Lonely",
      description: "Songs for when you’re all on your own",
      songCount: 40,
      duration: "2h 29m",
      spotifyUrl: "https://open.spotify.com/playlist/5iHdpGXm4Rd1TaVymjzvxQ?si=357225eb65264caf",
    },
    {
      id: 22,
      title: "Love Songs",
      description: "Timeless tracks about love and romance  ",
      songCount: 55,
      duration: "3h 22m",
      spotifyUrl: "https://open.spotify.com/playlist/37lEMaXkpGHabA71VBmFsH?si=341686d25b8c421d",
    },
    {
      id: 23,
      title: "Love yourself",
      description: "Empowering self-love and body-positivity anthems",
      songCount: 29,
      duration: "1h 46m",
      spotifyUrl: "https://open.spotify.com/playlist/5e3iaLtmtTB56uDvJZQMBf?si=bf1faf475a884f48",
    },
    {
      id: 24,
      title: "Might never see u again",
      description: "Bittersweet tracks about fleeting moments",
      songCount: 27,
      duration: "1h 43m",
      spotifyUrl: "https://open.spotify.com/playlist/3TdvROilQBFrihklkMr75H?si=40ee1d3c10e740e2",
    },
    {
      id: 29,
      title: "Sad Extreme",
      description: "For the lowest of lows",
      songCount: 36,
      duration: "2h 18m",
      spotifyUrl: "https://open.spotify.com/playlist/5yrf0qW1QVza8yeTpvdIQd?si=4c9cb6830c3f41bb",
    },
    {
      id: 26,
      title: "Post Breakup Angry",
      description: "Rebellious and raw breakup energy",
      songCount: 35,
      duration: "2h 10m",
      spotifyUrl: "https://open.spotify.com/playlist/6jbXcLEsoZHEsreBSL45vZ?si=7cbaefc3e3ca43d3",
    },
    {
      id: 27,
      title: "Regret",
      description: "When the past still haunts you",
      songCount: 31,
      duration: "1h 56m",
      spotifyUrl: "https://open.spotify.com/playlist/7L8eXWuVKTUAmzAXARRASA?si=d14a9b9e5c4c4851",
    },
    {
      id: 28,
      title: "Sad but Loud",
      description: "Crying but with volume cranked up",
      songCount: 33,
      duration: "2h 07m",
      spotifyUrl: "https://open.spotify.com/playlist/7Cngq5eIfJ06r6RhpWOn9J?si=d4db155c53ed4082",
    },
    {
      id: 25,
      title: "More Than Friends",
      description: "When friendship grows into something more",
      songCount: 32,
      duration: "1h 58m",
      spotifyUrl: "https://open.spotify.com/playlist/0joEJnRvLhaVbXIDwlLtRF?si=f1e98e225c4144fe",
    },
    {
      id: 30,
      title: "Slightly horny",
      description: "Cheeky, playful tunes with a flirty touch",
      songCount: 25,
      duration: "1h 32m",
      spotifyUrl: "https://open.spotify.com/playlist/1fTv1oa8gCrK7n3bIq2zmV?si=b280a6b02914486c",
    },
    {
      id: 31,
      title: "Toxic Love",
      description: "Songs about passion with a dark twist",
      songCount: 28,
      duration: "1h 50m",
      spotifyUrl: "https://open.spotify.com/playlist/0C9Gweluibsdt80ifAYiJc?si=d1bb6de1a5ff4aaf",
    },
    {
      id: 32,
      title: "Upbeat love",
      description: "Feel-good love anthems",
      songCount: 34,
      duration: "2h 02m",
      spotifyUrl: "https://open.spotify.com/playlist/1JVKv1U5hyVtgrLSyaRLwg?si=b321942e0bd945b6",
    },
    {
      id: 33,
      title: "U were there for me",
      description: "Heartfelt tracks about gratitude in love",
      songCount: 26,
      duration: "1h 41m",
      spotifyUrl: "https://open.spotify.com/playlist/0Js74TJhenGj2In5uaTmEZ?si=60447e3e02464e7a",
    },
    {
      id: 34,
      title: "You look ♥",
      description: "Songs admiring beauty and presence",
      songCount: 27,
      duration: "1h 39m",
      spotifyUrl: "https://open.spotify.com/playlist/7IwFwXLV7CllC85UjWbVpu?si=a5935c3546ed4937",
    },
    {
      id: 35,
      title: "Young Love",
      description: "Innocent, carefree teenage love songs",
      songCount: 38,
      duration: "2h 16m",
      spotifyUrl: "https://open.spotify.com/playlist/1gKJWkEE6CiaDKcoFYzTsJ?si=ad40c1a5beb94a49",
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
                <Heart className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-serif font-bold text-foreground">Mood Playlists</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search moods..."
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
            <h2 className="text-4xl font-serif font-bold text-foreground mb-4">Music for Every Mood</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              40 carefully curated playlists to match your emotions, activities, and moments. From energizing workouts
              to peaceful study sessions, find the perfect soundtrack for your life.
            </p>
          </div>

          {/* Stats */}

          {/* Filters */}
        </div>
      </section>

      {/* Mood Playlists Grid */}
      <section className="py-8 px-4">
        <div className="container mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {moodPlaylists.map((playlist) => (
              <Card
                key={playlist.id}
                className="bg-card border-border hover:border-primary transition-all duration-300 group "
              >
                <CardHeader className="pb-4">
                  {/* <div className="relative">
                    <img
                      src={playlist.image || "/placeholder.svg"}
                      alt={`${playlist.title} mood playlist`}
                      className="w-full h-40 object-cover rounded-lg mb-4"
                    />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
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
                    </div>
                    {playlist.isPopular && (
                      <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground">Popular</Badge>
                    )}
                  </div> */}
                </CardHeader>
                <CardContent>
                  <div className="mb-3 -mt-8">
                    <h3 className="text-lg font-serif font-bold text-foreground mb-1">{playlist.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{playlist.description}</p>
                  </div>

                  {/* Playlist Info */}
                  {/* <div className="flex items-center gap-4 mb-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Music className="h-4 w-4" />
                      {playlist.songCount}
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {playlist.duration}
                    </div>
                  </div> */}

                  {/* Tags */}
                  {/* <div className="mb-4 space-y-2">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="border-primary/50 text-primary text-xs">
                        {playlist.category}
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`text-xs ${
                          playlist.energy === "High"
                            ? "border-red-500/50 text-red-400"
                            : playlist.energy === "Medium"
                              ? "border-yellow-500/50 text-yellow-400"
                              : "border-blue-500/50 text-blue-400"
                        }`}
                      >
                        {playlist.energy} Energy
                      </Badge>
                    </div>
                    <Badge variant="outline" className="border-secondary/50 text-secondary text-xs">
                      {playlist.timeOfDay}
                    </Badge>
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

          {/* Load More Button */}
          <div className="text-center mt-12">
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary bg-transparent"
            >
              More Moods coming soon
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-card">
        <div className="container mx-auto text-center">
          <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Can't Find the Right Mood?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            I'm always creating new mood playlists! Submit a request describing the vibe you're looking for and I'll
            consider creating a custom playlist just for that feeling.
          </p>
          <Button size="lg" className="bg-primary hover:bg-secondary text-primary-foreground">
            Request a Mood Playlist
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
