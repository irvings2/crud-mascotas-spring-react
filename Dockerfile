# Paso 1: Usar una imagen base de Java (JDK 17 o 21 según tu proyecto)
FROM eclipse-temurin:25-jdk-alpine

# Paso 2: Definir el directorio de trabajo dentro del contenedor
WORKDIR /app

# Paso 3: Copiar el archivo JAR generado al contenedor
# Asegúrate de que el nombre coincida con el de tu carpeta target
COPY target/*.jar demo_docker-0.0.1-SNAPSHOT.jar

# Paso 4: Exponer el puerto 8080
EXPOSE 8080

# Paso 5: Comando para ejecutar la aplicación
ENTRYPOINT ["java", "-jar", "demo_docker-0.0.1-SNAPSHOT.jar"]