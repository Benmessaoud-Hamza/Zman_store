package com.zman.store.Zman_Store.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Builder;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CreateProductDto {

    @NotBlank(message = "Le nom du produit est obligatoire")
    private String name;

    @NotNull(message = "Le prix est obligatoire")
    private Double price;

    @NotBlank(message = "La catégorie est obligatoire")
    private String category;

    private String description;

    private String imageUrl;

    @NotBlank(message = "La ville est obligatoire")
    private Integer cityId;
}
