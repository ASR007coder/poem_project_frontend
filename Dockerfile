# Use an official Nginx image. 'alpine' is a tiny, fast version.
FROM nginx:alpine

# Copy all your local files (index.html, app.js, styles.css) ...
# ... into the folder that Nginx serves files from inside the container.
COPY . /usr/share/nginx/html

# Tell Docker that this container listens on port 80
EXPOSE 80