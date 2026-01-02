package com.zman.store.Zman_Store.dto;

import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;
import lombok.Builder;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateProductDto {

    private String name;
    private Double price;
    private String category;
    private String description;
    private String imageUrl;
    private Integer cityId;
}