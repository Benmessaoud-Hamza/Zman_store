package com.zman.store.Zman_Store.controller;

import com.zman.store.Zman_Store.dto.CreateProductDto;
import com.zman.store.Zman_Store.dto.CreateProductForm;
import com.zman.store.Zman_Store.dto.UpdateProductDto;
import com.zman.store.Zman_Store.dto.UserDtoLight;
import com.zman.store.Zman_Store.entity.Product;
import com.zman.store.Zman_Store.entity.User;
import com.zman.store.Zman_Store.service.ProductService;
import com.zman.store.Zman_Store.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/products")
public class ProductController {

    @Autowired
    private ProductService productService;

    @Autowired
    private UserService userService;

    @PostMapping(consumes = { "multipart/form-data" })
    public Product create(@ModelAttribute CreateProductForm form) {
        System.out.println("create: ==============================");
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        UUID userId = (UUID) auth.getPrincipal(); // selon ton JWT principal
        System.out.println("name:"+form.getName());
        System.out.println("category"+form.getCategory());
        CreateProductDto dto = new CreateProductDto();
        dto.setName(form.getName());
        dto.setPrice(form.getPrice());
        dto.setCategory(form.getCategory());
        dto.setDescription(form.getDescription());
        dto.setCityId(form.getCityId());
        return productService.createProduct(dto, userId, form.getFile());
    }

    @PutMapping("/{id}")
    public Product update(@PathVariable UUID id, @ModelAttribute UpdateProductDto dto,
                          @RequestParam(value = "file", required = false) MultipartFile file) {
        return productService.updateProduct(id, dto,file);
    }

    /**
     * Route publique
     */
    @GetMapping("/public")
    public ResponseEntity<List<Product>> getAllProductsPublic(
            @RequestParam(required = false) String name,
            @RequestParam(required = false) String category,
            @RequestParam(required = false) Double minPrice,
            @RequestParam(required = false) Double maxPrice,
            @RequestParam(required = false) Integer cityId,
            @RequestParam(required = false) String sortBy
    ) {
        List<Product> products = productService.getPublicProducts(
                name, category, minPrice, maxPrice, cityId,sortBy
        );
        return ResponseEntity.ok(products);
    }

    @GetMapping("/self")
    public List<Product> getByUser( @RequestParam(required = false) String name) {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        UUID userId = (UUID) auth.getPrincipal(); // seulement si tu as mis un UUID comme principal

        System.out.println("getByUser JWT Subject: " + userId.toString());
        return productService.getProductsByUser(userId,name);
    }

    @GetMapping("/{id}")
    public Product get(@PathVariable UUID id) {
        return productService.getProductById(id);
    }

    @GetMapping("/{id}/user")
    public UserDtoLight getUser(@PathVariable UUID id) {
        Product product= productService.getProductById(id);
        User user= product.getUser();
        UserDtoLight dtoLight= new UserDtoLight();
        dtoLight.setFullName(user.getFullname());
        dtoLight.setPhone(user.getPhone());
        return dtoLight;
    }


    @DeleteMapping("/{id}")
    public void delete(@PathVariable UUID id) {
        productService.deleteProduct(id);
    }
}