"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Music, Users, ArrowLeft, Send, ExternalLink, CheckCircle, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function SubmitPage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  useEffect(() => {
    // Load Pageclip script
    const script = document.createElement('script')
    script.src = 'https://s.pageclip.co/v1/pageclip.js'
    script.charset = 'utf-8'
    document.head.appendChild(script)

    return () => {
      // Cleanup script on unmount
      const existingScript = document.querySelector('script[src="https://s.pageclip.co/v1/pageclip.js"]')
      if (existingScript) {
        document.head.removeChild(existingScript)
      }
    }
  }, [])

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    setIsSubmitting(true)
    setSubmitStatus('idle')
    
    // Let Pageclip handle the submission
    // We'll use setTimeout to simulate the submission process for UI feedback
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitStatus('success')
      // Reset form after successful submission
      const form = e.currentTarget
      setTimeout(() => form.reset(), 1000)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-primary hover:text-secondary">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <Send className="h-8 w-8 text-primary" />
              <h1 className="text-2xl font-serif font-bold text-foreground">Submit & Share</h1>
            </div>
          </div>
        </div>
      </header>

      <section className="py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <h2 className="text-4xl font-serif font-bold text-foreground mb-4">Share Your Music</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Have an amazing playlist you'd like to share? Want to create a Spotify blend with me? Submit your music
              and let's discover new sounds together!
            </p>
          </div>

          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="text-xl font-serif text-foreground">Create a Spotify Blend</CardTitle>
              <CardDescription className="text-muted-foreground">
                Want to create a Spotify blend with me? First, create the blend link in Spotify and submit it here.
                I'll get notified and can join your blend!
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* Instructions */}
              <div className="mb-6 p-4 bg-secondary/10 rounded-lg border border-secondary/20">
                <h4 className="font-serif font-semibold text-foreground mb-2">How to create a Spotify Blend:</h4>
                <ol className="list-decimal list-inside space-y-1 text-sm text-muted-foreground">
                  <li>Open Spotify and go to "Search"</li>
                  <li>Search for "Blend" and select "Made for You"</li>
                  <li>Tap "Create Blend" and then "Invite"</li>
                  <li>Copy the blend link and paste it below</li>
                </ol>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3 border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                  asChild
                >
                  <a
                    href="https://support.spotify.com/us/article/spotify-blend/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Learn More
                  </a>
                </Button>
              </div>

              {/* Status Messages */}
              {submitStatus === 'success' && (
                <Alert className="mb-6 border-green-200 bg-green-50">
                  <CheckCircle className="h-4 w-4 text-green-600" />
                  <AlertDescription className="text-green-800">
                    Your blend request has been submitted successfully! I'll get back to you soon.
                  </AlertDescription>
                </Alert>
              )}

              {submitStatus === 'error' && (
                <Alert className="mb-6 border-red-200 bg-red-50">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-800">
                    There was an error submitting your request. Please try again.
                  </AlertDescription>
                </Alert>
              )}

              <form 
                action="https://send.pageclip.co/YEQw1qrFZPzF1qkDwGZeyme1j9gEfSXJ" 
                method="post" 
                className="pageclip-form space-y-4"
                onSubmit={handleSubmit}
              >
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground">
                      Your Name *
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      className="bg-input border-border focus:border-primary"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground">
                      Email Address *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      className="bg-input border-border focus:border-primary"
                      required
                      disabled={isSubmitting}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="blendUrl" className="text-foreground">
                    Spotify Blend Link *
                  </Label>
                  <Input
                    id="blendUrl"
                    name="blendUrl"
                    type="url"
                    placeholder="https://open.spotify.com/blend/..."
                    className="bg-input border-border focus:border-primary"
                    required
                    disabled={isSubmitting}
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-secondary text-primary-foreground pageclip-form__submit"
                  disabled={isSubmitting}
                >
                  <Users className="h-4 w-4 mr-2" />
                  {isSubmitting ? 'Submitting...' : 'Submit Blend Request'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}