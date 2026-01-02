# Utilise l'image officielle PostgreSQL 16
FROM postgres:16

# Copier les scripts d'initialisation
COPY initdb/ /docker-entrypoint-initdb.d/

# Port exposé
EXPOSE 5432
