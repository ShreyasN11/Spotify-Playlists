import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Music, Users, Heart, Shuffle, Play, TrendingUp, Github, Twitter, Instagram, Mail } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Music className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-serif font-bold text-foreground">My Spotify Playlists</h1>
            </div>
            <div className="flex items-center gap-3">
              <Button className="bg-primary hover:bg-secondary text-primary-foreground" asChild>
                <Link href="/submit">Create Blend</Link>
              </Button>
              {/* <Button
                className="bg-primary hover:bg-secondary text-primary-foreground"
                asChild
              >
                <Link href="/submit">Submit Playlist</Link>
              </Button> */}
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-16 px-4 h-screen mx-auto flex items-center justify-center" >
        <div className="container mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6">Discover Amazing Playlists</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Explore curated collections of my favorite artists, mood-based playlists, and unique mixes. Share your own
            playlists and create Spotify blends with me!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-secondary text-primary-foreground" asChild>
             <Link href="#playlist-section">
              <Play className="h-5 w-5 mr-2" />
              Explore Playlists
            </Link>
              
            </Button>
            <Button
              size="lg"
              className="bg-primary hover:bg-secondary text-primary-foreground"
              asChild
            >
              <Link href="/submit">
                <Shuffle className="h-5 w-5 mr-2" />
                Create Blend
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Playlist Categories */}
      <section className="py-16 px-4 h-screen bg-card mx-auto flex items-center justify-center" id="playlist-section">
        <div className="container mx-auto">
          <h3 className="text-3xl font-serif font-bold text-center text-foreground mb-12">Playlist Collections</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Artist Playlists */}
            <Card className="bg-background border-border hover:border-secondary transition-colors group">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <Users className="h-8 w-8 text-primary group-hover:text-secondary transition-colors" />
                  <CardTitle className="text-xl font-serif text-foreground">Artist Playlists</CardTitle>
                </div>
                <CardDescription className="text-muted-foreground">
                  Curated collections featuring my favorite songs from top artists
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <p className="text-sm text-muted-foreground">25+ Featured Artists</p>
                </div>
                <Button className="w-full bg-primary hover:bg-secondary text-primary-foreground" asChild>
                  <Link href="/artists">
                    <Users className="h-4 w-4 mr-2" />
                    Browse Artists
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Mood Playlists */}
            <Card className="bg-background border-border hover:border-secondary transition-colors group">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <Heart className="h-8 w-8 text-primary group-hover:text-secondary transition-colors" />
                  <CardTitle className="text-xl font-serif text-foreground">Mood Playlists</CardTitle>
                </div>
                <CardDescription className="text-muted-foreground">
                  40 different mood-based playlists for every feeling and occasion
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <p className="text-sm text-muted-foreground">40 Different Moods</p>
                </div>
                <Button className="w-full bg-primary hover:bg-secondary text-primary-foreground" asChild>
                  <Link href="/moods">
                    <Heart className="h-4 w-4 mr-2" />
                    Explore Moods
                  </Link>
                </Button>
              </CardContent>
            </Card>

            {/* Mix Playlists */}
            <Card className="bg-background border-border hover:border-secondary transition-colors group">
              <CardHeader>
                <div className="flex items-center gap-3 mb-4">
                  <Shuffle className="h-8 w-8 text-primary group-hover:text-secondary transition-colors" />
                  <CardTitle className="text-xl font-serif text-foreground">Mix Playlists</CardTitle>
                </div>
                <CardDescription className="text-muted-foreground">
                  Unique artist collaborations and creative musical combinations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <p className="text-sm text-muted-foreground">15+ Unique Mixes</p>
                </div>
                <Button className="w-full bg-primary hover:bg-secondary text-primary-foreground" asChild>
                  <Link href="/mixes">
                    <Shuffle className="h-4 w-4 mr-2" />
                    Check Mixes
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <TrendingUp className="h-8 w-8 text-primary mx-auto mb-4" />
              <h4 className="text-2xl font-serif font-bold text-foreground">150+</h4>
              <p className="text-muted-foreground">Total Playlists</p>
            </div>
            <div>
              <Users className="h-8 w-8 text-primary mx-auto mb-4" />
              <h4 className="text-2xl font-bold text-foreground">25+</h4>
              <p className="text-muted-foreground">Featured Artists</p>
            </div>
            <div>
              <Heart className="h-8 w-8 text-primary mx-auto mb-4" />
              <h4 className="text-2xl font-serif font-bold text-foreground">40</h4>
              <p className="text-muted-foreground">Mood Categories</p>
            </div>
            <div>
              <Shuffle className="h-8 w-8 text-primary mx-auto mb-4" />
              <h4 className="text-2xl font-serif font-bold text-foreground">15+</h4>
              <p className="text-muted-foreground">Unique Mixes</p>
            </div>
          </div>
        </div>
      </section> */}

      <footer className="py-16 px-4 border-t border-border bg-card">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-3 gap-12">
            {/* About Me */}
            <div>
              <h4 className="text-lg font-serif font-bold text-foreground mb-4">About Me</h4>
              <p className="text-muted-foreground mb-4">
                Music enthusiast and playlist curator sharing my favorite tracks across genres and moods. I love
                discovering new artists and creating the perfect soundtrack for every moment.
              </p>
              <p className="text-sm text-muted-foreground">
                Have a playlist to share or want to create a blend? I'd love to discover new music with you!
              </p>
            </div>

            {/* Quick Links */}
            <div className="ml-8">
              <h4 className="text-lg font-serif font-bold text-foreground mb-4 ">Quick Links</h4>
              <div className="space-y-2">
                <Link href="/artists" className="block text-muted-foreground hover:text-primary transition-colors">
                  Artist Playlists
                </Link>
                <Link href="/moods" className="block text-muted-foreground hover:text-primary transition-colors">
                  Mood Playlists
                </Link>
                <Link href="/mixes" className="block text-muted-foreground hover:text-primary transition-colors">
                  Mix Playlists
                </Link>
                <Link href="/submit" className="block text-muted-foreground hover:text-primary transition-colors">
                  Submit & Share
                </Link>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="text-lg font-serif font-bold text-foreground mb-4">Connect With Me</h4>
              <div className="flex gap-4 mb-4">
                <a
                  href="https://github.com/ShreyasN11"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Github className="h-6 w-6" />
                </a>
                <a
                  href="mailto:smnaik1109@gmail.com"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  <Mail className="h-6 w-6" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center">
            <p className="text-muted-foreground">
              My Spotify Playlists • Made with love for music • Share your playlists and create blends
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
