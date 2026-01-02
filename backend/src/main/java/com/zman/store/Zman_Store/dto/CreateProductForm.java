package com.zman.store.Zman_Store.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.springframework.web.multipart.MultipartFile;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CreateProductForm {
    @NotBlank(message = "'name' is required")
    private String name;

    @NotNull(message = "'price' is required")
    private Double price;

    @NotBlank(message = "'category' is required")
    private String category;

    private String description;

    @NotBlank(message = "'city' is required")
    private Integer cityId;

    private MultipartFile file;
}
