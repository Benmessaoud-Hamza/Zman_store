package com.zman.store.Zman_Store.service;

import com.zman.store.Zman_Store.dto.CreateProductDto;
import com.zman.store.Zman_Store.dto.UpdateProductDto;
import com.zman.store.Zman_Store.entity.Product;
import com.zman.store.Zman_Store.entity.User;
import com.zman.store.Zman_Store.repository.ProductRepository;
import com.zman.store.Zman_Store.repository.UserRepository;
import com.zman.store.Zman_Store.specification.ProductSpecification;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;


@Service
public class ProductService {

    @Autowired
    private ProductRepository productRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private FileStorageService fileStorageService;

    /**
     * Crée un produit lié à un utilisateur
     */
    public Product createProduct(CreateProductDto dto, UUID userId, MultipartFile file) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Product product = new Product();
        product.setName(dto.getName());
        product.setPrice(dto.getPrice());
        product.setCategory(dto.getCategory());
        product.setDescription(dto.getDescription());
        product.setCityId(dto.getCityId());

        // Stocker le fichier si fourni
        if (file != null && !file.isEmpty()) {
            String contentType = file.getContentType();
            if (contentType == null || !contentType.startsWith("image/")) {
                throw new RuntimeException("Only image files are allowed");
            }

            String fileName = fileStorageService.storeFile(file);
            product.setImageUrl(fileName); // juste le nom
        }

        product.setCreatedAt(LocalDateTime.now());
        product.setUpdatedAt(LocalDateTime.now());
        product.setUser(user);

        return productRepository.save(product);
    }

    /**
     * Récupère tous les produits
     */
    public List<Product> getPublicProducts(
            String name,
            String category,
            Double minPrice,
            Double maxPrice,
            Integer cityId,
            String sortBy
    ) {

        Specification<Product> spec = Specification
                .where(ProductSpecification.nameContains(name))
                .and(ProductSpecification.categoryEquals(category))
                .and(ProductSpecification.cityEquals(cityId))
                .and(ProductSpecification.priceGreaterThanOrEqual(minPrice))
                .and(ProductSpecification.priceLessThanOrEqual(maxPrice));

        Sort sort = getSort(sortBy);

        return productRepository.findAll(spec, sort);
    }

    /**
     * Récupère un produit par ID
     */
    public Product getProductById(UUID id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found"));
    }

    /**
     * Met à jour un produit existant
     */
    public Product updateProduct(UUID productId, UpdateProductDto dto, MultipartFile file) {
        Product product = productRepository.findById(productId)
                .orElseThrow(() -> new RuntimeException("Product not found"));

        // Mettre à jour les champs si fournis
        if (dto.getName() != null) product.setName(dto.getName());
        if (dto.getPrice() != null) product.setPrice(dto.getPrice());
        if (dto.getCategory() != null) product.setCategory(dto.getCategory());
        if (dto.getDescription() != null) product.setDescription(dto.getDescription());
        if (dto.getCityId() != null) product.setCityId(dto.getCityId());

        // Gérer le fichier : supprimer ancien et stocker le nouveau
    // Gérer le fichier : supprimer ancien et stocker le nouveau
        if (file != null && !file.isEmpty()) {

            // Vérifier que le fichier est bien une image
            String contentType = file.getContentType();
            if (contentType == null || !contentType.startsWith("image/")) {
                throw new RuntimeException("Only image files are allowed");
            }

            // Supprimer l'ancienne image si elle existe
            if (product.getImageUrl() != null && !product.getImageUrl().isEmpty()) {
                fileStorageService.deleteFile(product.getImageUrl());
            }

            // Stocker le nouveau fichier
            String newFileName = fileStorageService.storeFile(file);
            product.setImageUrl(newFileName);
        }


        product.setUpdatedAt(LocalDateTime.now());

        return productRepository.save(product);
    }


    /**
     * Supprime un produit
     */
    public void deleteProduct(UUID id) {
        Product product = getProductById(id);
        fileStorageService.deleteFile(product.getImageUrl());
        productRepository.delete(product);
    }

    /**
     * Récupère tous les produits d'un utilisateur
     */
    public List<Product> getProductsByUser(UUID userId, String name) {
        Specification<Product> spec = Specification
                .where(ProductSpecification.belongsToUser(userId))
                .and(ProductSpecification.nameContains(name));

        Sort sort = Sort.by(Sort.Direction.DESC, "createdAt"); // default

        return productRepository.findAll(spec, sort);
    }

    public List<Product> getAllProductsSortedByDateDesc() {
        return productRepository.findAll(Sort.by(Sort.Direction.DESC, "createdAt"));
    }


    private Sort getSort(String sortBy) {
        if (sortBy == null) {
            return Sort.by(Sort.Direction.DESC, "createdAt"); // default newest
        }

        return switch (sortBy) {
            case "oldest" -> Sort.by(Sort.Direction.ASC, "createdAt");
            case "price_asc" -> Sort.by(Sort.Direction.ASC, "price");
            case "price_desc" -> Sort.by(Sort.Direction.DESC, "price");
            case "name_asc" -> Sort.by(Sort.Direction.ASC, "name");
            case "newest" -> Sort.by(Sort.Direction.DESC, "createdAt");
            default -> Sort.by(Sort.Direction.DESC, "createdAt");
        };
    }

}
