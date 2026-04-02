package com.daangn.market.repository;

import com.daangn.market.domain.Product;
import com.daangn.market.domain.enums.ProductStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {

  Page<Product> findByStatus(ProductStatus status, Pageable pageable);

  Page<Product> findByStatusAndCategory(ProductStatus status, String category, Pageable pageable);

  Page<Product> findByStatusAndTitleContaining(ProductStatus status, String keyword, Pageable pageable);

  Page<Product> findBySeller_Id(Long sellerId, Pageable pageable);
}