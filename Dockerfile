# The site is plain files with no build step, so the image is Caddy serving them on port 3000.
#   docker build -t quirq-orbit .
#   docker run --rm -p 127.0.0.1:8080:3000 quirq-orbit
FROM caddy:2.11.9
COPY deploy/Caddyfile /etc/caddy/Caddyfile
COPY index.html /srv/
COPY css /srv/css
COPY js /srv/js
COPY assets /srv/assets
# The XO globe opens the XO site, which lives here.
COPY products /srv/products
EXPOSE 3000
