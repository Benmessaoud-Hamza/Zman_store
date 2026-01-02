package com.zman.store.Zman_Store.entity;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import com.zman.store.Zman_Store.common.TextNormalizer;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(
        name = "PRODUCT",
        indexes = {
                @Index(
                        name = "idx_product_name_normalized",
                        columnList = "name_normalized"
                )
        }
)
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Product {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String nameNormalized;

    @Column(nullable = false)
    private Double price;

    @Column(nullable = false)
    private String category;

    @Column(nullable = false)
    private Integer cityId;

    @Column(length = 1000)
    private String description;

    private String imageUrl;

    @Column(nullable = false)
    private LocalDateTime createdAt;

    @Column(nullable = false)
    private LocalDateTime updatedAt;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    @JsonManagedReference
    private User user;

    @PrePersist
    @PreUpdate
    public void onSave() {
        this.nameNormalized = TextNormalizer.normalize(this.name);
        this.updatedAt = LocalDateTime.now();

        if (this.createdAt == null) {
            this.createdAt = LocalDateTime.now();
        }
    }

}
