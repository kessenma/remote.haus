# remote.haus

Personal landing page for Kyle Essenmacher. A static [Astro](https://astro.build) site served by nginx.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # writes dist/
```

Docker: `docker build -t remote-haus . && docker run --rm -p 8080:80 remote-haus`

Deployed with Coolify; a push to `main` redeploys the site.
