package com.zman.store.Zman_Store.specification;

import com.zman.store.Zman_Store.common.TextNormalizer;
import com.zman.store.Zman_Store.entity.Product;
import org.springframework.data.jpa.domain.Specification;

import java.util.UUID;

public class ProductSpecification {


    public static Specification<Product> belongsToUser(UUID userId) {
        return (root, query, cb) ->
                cb.equal(root.get("user").get("id"), userId);
    }

    public static Specification<Product> nameContains(String name) {
        return (root, query, cb) -> {
            if (name == null || name.isBlank()) {
                return null;
            }

            String normalized = TextNormalizer.normalize(name);

            return cb.like(
                    root.get("nameNormalized"),
                    "%" + normalized + "%"
            );
        };
    }

    public static Specification<Product> categoryEquals(String category) {
        return (root, query, cb) ->
                category == null ? null :
                        cb.equal(root.get("category"), category);
    }

    public static Specification<Product> cityEquals(Integer cityId) {
        return (root, query, cb) ->
                cityId == null ? null :
                        cb.equal(root.get("cityId"), cityId);
    }

    public static Specification<Product> priceGreaterThanOrEqual(Double minPrice) {
        return (root, query, cb) ->
                minPrice == null ? null :
                        cb.greaterThanOrEqualTo(root.get("price"), minPrice);
    }

    public static Specification<Product> priceLessThanOrEqual(Double maxPrice) {
        return (root, query, cb) ->
                maxPrice == null ? null :
                        cb.lessThanOrEqualTo(root.get("price"), maxPrice);
    }
}
