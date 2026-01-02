package com.zman.store.Zman_Store.repository;
import com.zman.store.Zman_Store.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {

    /**
     * Récupère un utilisateur par son email (utile pour login/auth)
     */
    Optional<User> findByEmail(String email);
}