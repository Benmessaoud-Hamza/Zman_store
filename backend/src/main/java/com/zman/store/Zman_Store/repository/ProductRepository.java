package com.zman.store.Zman_Store.repository;

import com.zman.store.Zman_Store.entity.Product;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface ProductRepository extends JpaRepository<Product, UUID>, JpaSpecificationExecutor<Product> {
    // Récupère tous les produits pour un user donné
    List<Product> findByUserId(UUID userId);

    // Exemple avec tri par date décroissante
    List<Product> findByUserIdOrderByCreatedAtDesc(UUID userId);
}
