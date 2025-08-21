import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Shuffle, Play, Search, ArrowLeft, ExternalLink, Clock, Filter, Music, Users } from "lucide-react"
import Link from "next/link"

export default function MixesPage() {
  // Sample mix playlist data
  const mixPlaylists = [
    {
      id: 1,
      title: "Names in Title",
      description: "Collection of songs with names in the title",
      songCount: 28,
      duration: "1h 45m",
      spotifyUrl: "https://open.spotify.com/playlist/79cp4twwdK4TLaxCDq5oP9?si=2b777dcee10c46eb",
    },
  ]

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
                <Shuffle className="h-8 w-8 text-primary" />
                <h1 className="text-2xl font-serif font-bold text-foreground">Mix Playlists</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search mixes..."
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
            <h2 className="text-4xl font-serif font-bold text-foreground mb-4">Creative Musical Combinations</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover unique artist collaborations, genre-blending experiments, and creative musical fusions. These
              playlists showcase the magic that happens when different sounds come together.
            </p>
          </div>

          {/* Stats */}
          {/* <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="bg-card border-border text-center">
              <CardContent className="p-4">
                <h3 className="text-2xl font-serif font-bold text-primary">{mixPlaylists.length}</h3>
                <p className="text-sm text-muted-foreground">Mix Playlists</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border text-center">
              <CardContent className="p-4">
                <h3 className="text-2xl font-serif font-bold text-primary">
                  {mixPlaylists.reduce((acc, playlist) => acc + playlist.songCount, 0)}
                </h3>
                <p className="text-sm text-muted-foreground">Total Songs</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border text-center">
              <CardContent className="p-4">
                <h3 className="text-2xl font-serif font-bold text-primary">
                  {mixPlaylists.filter((p) => p.isPopular).length}
                </h3>
                <p className="text-sm text-muted-foreground">Popular Mixes</p>
              </CardContent>
            </Card>
            <Card className="bg-card border-border text-center">
              <CardContent className="p-4">
                <h3 className="text-2xl font-serif font-bold text-primary">15+</h3>
                <p className="text-sm text-muted-foreground">Genres Mixed</p>
              </CardContent>
            </Card>
          </div> */}

          {/* Filters */}
          {/* <div className="flex flex-wrap gap-4 mb-8 p-4 bg-card rounded-lg border border-border">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">Filter by:</span>
            </div>
            <Select defaultValue="All">
              <SelectTrigger className="w-40 bg-input border-border">
                <SelectValue placeholder="Mix Type" />
              </SelectTrigger>
              <SelectContent>
                {mixTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select defaultValue="All">
              <SelectTrigger className="w-48 bg-input border-border">
                <SelectValue placeholder="Collaboration Type" />
              </SelectTrigger>
              <SelectContent>
                {collaborationTypes.map((type) => (
                  <SelectItem key={type} value={type}>
                    {type}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div> */}
        </div>
      </section>

      {/* Mix Playlists Grid */}
      <section className="py-8 px-4">
        <div className="container mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {mixPlaylists.map((playlist) => (
              <Card
                key={playlist.id}
                className="bg-card border-border hover:border-primary transition-all duration-300 group"
              >
                {/* <CardHeader className="pb-4">
                  <div className="relative">
                    <img
                      src={playlist.image || "/placeholder.svg"}
                      alt={`${playlist.title} mix playlist`}
                      className="w-full h-48 object-cover rounded-lg mb-4"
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
                  </div>
                </CardHeader> */}
                <CardContent>
                  <div className="mb-3">
                    <h3 className="text-xl font-serif font-bold text-foreground mb-1">{playlist.title}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{playlist.description}</p>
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

                  {/* Mix Type and Collaboration Type */}
                  {/* <div className="mb-3 space-y-2">
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="outline" className="border-primary/50 text-primary text-xs">
                        {playlist.mixType}
                      </Badge>
                      <Badge variant="outline" className="border-secondary/50 text-secondary text-xs">
                        {playlist.collaborationType}
                      </Badge>
                    </div>
                  </div> */}

                  {/* Featured Artists */}
                  {/* <div className="mb-3">
                    <p className="text-xs text-muted-foreground mb-2">Featured Artists:</p>
                    <div className="flex flex-wrap gap-1">
                      {playlist.artists.map((artist) => (
                        <Badge key={artist} variant="outline" className="border-border text-foreground text-xs">
                          {artist}
                        </Badge>
                      ))}
                    </div>
                  </div> */}

                  {/* Genres */}
                  {/* <div className="mb-4">
                    <p className="text-xs text-muted-foreground mb-2">Genres:</p>
                    <div className="flex flex-wrap gap-2">
                      {playlist.genres.map((genre) => (
                        <Badge key={genre} variant="outline" className="border-primary/30 text-primary/80 text-xs">
                          {genre}
                        </Badge>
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

          {/* Load More Button */}
          <div className="text-center mt-12">
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary bg-transparent"
            >
              More Mixes Coming Soon
            </Button>
          </div>
        </div>
      </section>

      {/* Mix Categories */}
      {/* <section className="py-16 px-4 bg-card">
        <div className="container mx-auto">
          <h3 className="text-2xl font-serif font-bold text-center text-foreground mb-8">Mix Categories</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-background border-border hover:border-primary transition-colors">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <Users className="h-6 w-6 text-primary" />
                  <h4 className="text-lg font-serif font-semibold text-foreground">Artist Collaborations</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Direct collaborations between artists, featuring their joint tracks and complementary styles.
                </p>
              </CardHeader>
            </Card>
            <Card className="bg-background border-border hover:border-primary transition-colors">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <Shuffle className="h-6 w-6 text-primary" />
                  <h4 className="text-lg font-serif font-semibold text-foreground">Genre Blends</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Creative fusions of different musical genres, creating unique soundscapes and experiences.
                </p>
              </CardHeader>
            </Card>
            <Card className="bg-background border-border hover:border-primary transition-colors">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <Music className="h-6 w-6 text-primary" />
                  <h4 className="text-lg font-serif font-semibold text-foreground">Producer Mixes</h4>
                </div>
                <p className="text-sm text-muted-foreground">
                  Showcasing the work of specific producers and their collaborations with various artists.
                </p>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section> */}

      {/* Call to Action */}
      <section className="py-16 px-4">
        <div className="container mx-auto text-center">
          <h3 className="text-2xl font-serif font-bold text-foreground mb-4">Have a Mix Idea?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            I love creating unique musical combinations! If you have an idea for an artist collaboration or genre blend
            that would make an amazing playlist, let me know.
          </p>
          <Button size="lg" className="bg-primary hover:bg-secondary text-primary-foreground">
            Suggest a Mix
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
