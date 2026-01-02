package com.zman.store.Zman_Store.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.UUID;

@Service
public class FileStorageService {

    @Value("${app.upload.dir}")
    private String uploadDir;

    /**
     * Stocke l'image et retourne son nom de fichier
     */
    public String storeFile(MultipartFile file) {
        // Récupérer l'extension du fichier
        String originalFileName = StringUtils.cleanPath(file.getOriginalFilename());
        String extension = "";

        int dotIndex = originalFileName.lastIndexOf('.');
        if (dotIndex > 0) {
            extension = originalFileName.substring(dotIndex); // inclut le '.'
        }

        // Générer un nom unique
        String fileName = UUID.randomUUID().toString() + extension;

        try {
            if (fileName.contains("..")) {
                throw new RuntimeException("Nom de fichier invalide: " + fileName);
            }

            Path targetLocation = Paths.get(uploadDir).toAbsolutePath().normalize();
            Files.createDirectories(targetLocation);

            Path destination = targetLocation.resolve(fileName);
            Files.copy(file.getInputStream(), destination, StandardCopyOption.REPLACE_EXISTING);

            return fileName;
        } catch (IOException ex) {
            throw new RuntimeException("Impossible de stocker le fichier " + fileName, ex);
        }
    }


    /**
     * Retourne le chemin absolu du fichier
     */
    public Path getFilePath(String fileName) {
        System.out.println("getFilePath "+ fileName);
        String path = Paths.get(uploadDir).toAbsolutePath().toString();
        System.out.println("Directory "+ path);

        return Paths.get(uploadDir).toAbsolutePath().resolve(fileName).normalize();
    }

    /**
     * Supprime un fichier du stockage
     */
    public void deleteFile(String fileName) {
        if (fileName == null || fileName.isEmpty()) return;

        try {
            Path filePath = getFilePath(fileName); // récupère le chemin absolu
            if (Files.exists(filePath)) {
                Files.delete(filePath);
                System.out.println("File deleted: " + filePath);
            } else {
                System.out.println("File not found: " + filePath);
            }
        } catch (IOException e) {
            throw new RuntimeException("Failed to delete file: " + fileName, e);
        }
    }

}
