# ---------- Build stage ----------
FROM maven:3.9-eclipse-temurin-25 AS build

WORKDIR /app

# 1️⃣ Copier uniquement le pom.xml et télécharger les dépendances
COPY pom.xml ./
RUN mvn dependency:go-offline -B

# 2️⃣ Copier le code source
COPY src ./src

# 3️⃣ Compiler le projet et packager le jar
RUN mvn clean package -DskipTests -B

# ---------- Runtime stage ----------
FROM eclipse-temurin:25-jdk-noble AS runtime

WORKDIR /app

# Copier le répertoire uploads dans l'image runtime
COPY uploads /app/uploads

# Copier le jar depuis l'étape build
COPY --from=build /app/target/*.jar app.jar

# Exposer le port Spring Boot
EXPOSE 8080

# Lancer l'application
ENTRYPOINT ["java", "-jar", "app.jar"]
