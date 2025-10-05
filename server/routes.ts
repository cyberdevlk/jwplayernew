import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // API route for video download with streaming support
  app.get("/api/download", async (req, res) => {
    const videoUrl = req.query.url as string;
    
    if (!videoUrl) {
      return res.status(400).json({ error: "Video URL is required" });
    }

    try {
      const decodedUrl = decodeURIComponent(videoUrl);
      
      // Set headers for download
      const filename = decodedUrl.split('/').pop() || 'video.mp4';
      res.setHeader('Content-Type', 'video/mp4');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Cache-Control', 'public, max-age=31536000');
      
      // Handle range requests for seeking
      const range = req.headers.range;
      
      const response = await fetch(decodedUrl, {
        method: 'GET',
        headers: range ? { 'Range': range } : {}
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch video: ${response.status} ${response.statusText}`);
      }

      // Set appropriate status code for range requests
      if (range && response.status === 206) {
        res.status(206);
      }

      // Forward relevant headers
      if (response.headers.get('content-range')) {
        res.setHeader('Content-Range', response.headers.get('content-range')!);
      }
      
      if (response.headers.get('content-length')) {
        res.setHeader('Content-Length', response.headers.get('content-length')!);
      }

      // Stream the response
      if (response.body) {
        const reader = response.body.getReader();
        
        const pump: any = () => {
          return reader.read().then(({ done, value }) => {
            if (done) {
              res.end();
              return;
            }
            res.write(Buffer.from(value));
            return pump();
          });
        };

        return pump().catch((err: any) => {
          console.error('Streaming error:', err);
          if (!res.headersSent) {
            res.status(500).json({ error: 'Streaming failed' });
          }
        });
      }

    } catch (error) {
      console.error('Download error:', error);
      if (!res.headersSent) {
        res.status(500).json({ 
          error: error instanceof Error ? error.message : 'Failed to download video' 
        });
      }
    }
  });

  // API route for video streaming with range request support
  app.get("/api/proxy", async (req, res) => {
    const videoUrl = req.query.url as string;
    
    if (!videoUrl) {
      return res.status(400).json({ error: "Video URL is required" });
    }

    try {
      const decodedUrl = decodeURIComponent(videoUrl);
      const range = req.headers.range;
      
      const response = await fetch(decodedUrl, {
        method: 'GET',
        headers: range ? { 'Range': range } : {}
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch video: ${response.status} ${response.statusText}`);
      }

      // Set CORS headers
      res.setHeader('Access-Control-Allow-Origin', '*');
      res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
      res.setHeader('Access-Control-Allow-Headers', 'Range, Content-Type');

      // Handle range requests
      if (range && response.status === 206) {
        res.status(206);
      }

      // Set headers
      res.setHeader('Content-Type', 'video/mp4');
      res.setHeader('Accept-Ranges', 'bytes');
      res.setHeader('Cache-Control', 'public, max-age=31536000');

      if (response.headers.get('content-range')) {
        res.setHeader('Content-Range', response.headers.get('content-range')!);
      }
      
      if (response.headers.get('content-length')) {
        res.setHeader('Content-Length', response.headers.get('content-length')!);
      }

      // Stream the response
      if (response.body) {
        const reader = response.body.getReader();
        
        const pump: any = () => {
          return reader.read().then(({ done, value }) => {
            if (done) {
              res.end();
              return;
            }
            res.write(Buffer.from(value));
            return pump();
          });
        };

        return pump().catch((err: any) => {
          console.error('Proxy streaming error:', err);
          if (!res.headersSent) {
            res.status(500).json({ error: 'Streaming failed' });
          }
        });
      }

    } catch (error) {
      console.error('Proxy error:', error);
      if (!res.headersSent) {
        res.status(500).json({ 
          error: error instanceof Error ? error.message : 'Failed to proxy video' 
        });
      }
    }
  });

  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "JW Player 8 Video Streaming Server" });
  });

  const httpServer = createServer(app);
  return httpServer;
}
