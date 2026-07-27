# Static portfolio -> nginx (alpine)
FROM nginx:1.27-alpine

# Nginx konfiguratsiyasini almashtiramiz
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Sayt fayllarini nusxalaymiz
COPY index.html /usr/share/nginx/html/
COPY css/ /usr/share/nginx/html/css/
COPY js/ /usr/share/nginx/html/js/
COPY assets/ /usr/share/nginx/html/assets/

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
