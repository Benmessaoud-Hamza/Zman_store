package com.zman.store.Zman_Store.config;

import com.zman.store.Zman_Store.entity.Product;
import com.zman.store.Zman_Store.entity.User;
import com.zman.store.Zman_Store.repository.ProductRepository;
import com.zman.store.Zman_Store.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {

        User user1 = null;
        User user2 = null;

        // Vérifie si la table utilisateurs est vide
        if (userRepository.count() == 0) {

            // Création d'utilisateurs par défaut
            user1 = User.builder()
                    .fullname("Alice Admin")
                    .email("admin@gmail.com")
                    .phone("0600000001")
                    .role("admin")
                    .password(passwordEncoder.encode("123456"))
                    .build();

            user2 = User.builder()
                    .fullname("BENMESSAOUD Hamza")
                    .email("hamza@gmail.com")
                    .phone("0600000002")
                    .role("user")
                    .password(passwordEncoder.encode("123456"))
                    .build();

            User user3 = User.builder()
                    .fullname("Imane Bouaziz")
                    .email("imane@gmail.com")
                    .phone("0600000003")
                    .role("user")
                    .password(passwordEncoder.encode("123456"))
                    .build();

            // Sauvegarde et récupère les objets persistés
            user1 = userRepository.save(user1);
            user2 = userRepository.save(user2);
            user3 = userRepository.save(user3);

            System.out.println("Données par défaut insérées !");
        } else {
            // Si les utilisateurs existent déjà, on récupère les utilisateurs pour les assigner aux produits
            user1 = userRepository.findByEmail("admin@gmail.com").orElse(null);
            user2 = userRepository.findByEmail("hamza@gmail.com").orElse(null);
            user3 = userRepository.findByEmail("imane@gmail.com").orElse(null);

        }

        // Vérifie si la table produits est vide
        if (productRepository.count() == 0 && user1 != null && user2 != null && user3 != null) {

            Product product1 = Product.builder()
                    .name("Diamond Necklace")
                    .price(19.99)
                    .category("JEWELRIES")
                    .description("Elegant diamond necklace, perfect for special occasions.")
                    .cityId(253)
                    .imageUrl("product1.jpg")
                    .createdAt(LocalDateTime.now())
                    .updatedAt(LocalDateTime.now())
                    .user(user3)
                    .build();

            Product product2 = Product.builder()
                    .name("Rare Gold Coin")
                    .price(49.99)
                    .category("COINS")
                    .description("Vintage gold coin from the 19th century, highly collectible.")
                    .imageUrl("product2.jpg")
                    .cityId(273)
                    .createdAt(LocalDateTime.now())
                    .updatedAt(LocalDateTime.now())
                    .user(user2)
                    .build();



            productRepository.save(product1);
            productRepository.save(product2);

            System.out.println("Produits par défaut insérés !");
        }
    }
}
