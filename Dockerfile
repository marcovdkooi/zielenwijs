FROM nginx:alpine

COPY index.html logo.html styles.css script.js /usr/share/nginx/html/
COPY images/ /usr/share/nginx/html/images/

EXPOSE 80
