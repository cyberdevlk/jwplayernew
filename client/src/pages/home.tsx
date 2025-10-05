import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Play, Download, ExternalLink } from "lucide-react";
import { Link } from "wouter";

export default function Home() {
  const exampleVideos = [
    {
      name: "Big Buck Bunny (720p)",
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    },
    {
      name: "Elephant Dream",
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
    },
    {
      name: "For Bigger Blazes",
      url: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    },
  ];

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold text-foreground">
            JW Player 8 Video Streaming
          </CardTitle>
          <p className="text-muted-foreground mt-2">
            Ultra-fast video streaming with JW Player 8 integration
          </p>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-6 border border-border rounded-lg bg-card">
              <div className="flex items-center gap-3 mb-3">
                <Play className="w-6 h-6 text-primary" />
                <h3 className="text-lg font-semibold">Play Video</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Stream videos directly in the browser with optimized playback
              </p>
              <div className="bg-muted p-3 rounded text-sm font-mono">
                /Play/&lt;video-url&gt;
              </div>
            </div>
            
            <div className="p-6 border border-border rounded-lg bg-card">
              <div className="flex items-center gap-3 mb-3">
                <Download className="w-6 h-6 text-primary" />
                <h3 className="text-lg font-semibold">Download Video</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Direct download with streaming support and range requests
              </p>
              <div className="bg-muted p-3 rounded text-sm font-mono">
                /Down/&lt;video-url&gt;
              </div>
            </div>
          </div>

          <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
            <h4 className="font-semibold text-primary mb-2">Features:</h4>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• JW Player 8 with custom red theme</li>
              <li>• 10-second forward/backward controls</li>
              <li>• Fullscreen support with keyboard shortcuts</li>
              <li>• HTTP range request support for seeking</li>
              <li>• Optimized for Cloudflare R2 URLs</li>
              <li>• Mobile responsive design</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-semibold text-foreground">Try Example Videos:</h4>
            <div className="space-y-2">
              {exampleVideos.map((video, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors">
                  <span className="text-sm font-medium text-foreground">{video.name}</span>
                  <div className="flex gap-2">
                    <Link 
                      href={`/Play/${encodeURIComponent(video.url)}`}
                      className="px-3 py-1 bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors flex items-center gap-1 text-sm"
                      data-testid={`button-play-${index}`}
                    >
                      <Play className="w-3 h-3" />
                      Play
                    </Link>
                    <Link 
                      href={`/Down/${encodeURIComponent(video.url)}`}
                      className="px-3 py-1 bg-secondary text-secondary-foreground rounded hover:bg-secondary/90 transition-colors flex items-center gap-1 text-sm"
                      data-testid={`button-download-${index}`}
                    >
                      <Download className="w-3 h-3" />
                      Download
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground">
              Example URL format: <span className="font-mono">/Play/https://example.com/video.mp4</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
