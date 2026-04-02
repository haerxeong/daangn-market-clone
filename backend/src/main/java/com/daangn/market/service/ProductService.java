package com.daangn.market.service;

import com.daangn.market.domain.Like;
import com.daangn.market.domain.Product;
import com.daangn.market.domain.User;
import com.daangn.market.domain.enums.ProductStatus;
import com.daangn.market.dto.request.ProductRequest;
import com.daangn.market.dto.response.ProductResponse;
import com.daangn.market.exception.CustomException;
import com.daangn.market.exception.ErrorCode;
import com.daangn.market.repository.LikeRepository;
import com.daangn.market.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class ProductService {

  private final ProductRepository productRepository;
  private final LikeRepository likeRepository;

  /* ── 목록 조회 ── */
  public Page<ProductResponse> getProducts(String category, String keyword,
      int page, int size) {
    Pageable pageable = PageRequest.of(page, size,
        Sort.by("createdAt").descending());

    Page<Product> products;

    if (keyword != null && !keyword.isBlank()) {
      products = productRepository
          .findByStatusAndTitleContaining(ProductStatus.SALE, keyword, pageable);
    } else if (category != null && !category.isBlank()) {
      products = productRepository
          .findByStatusAndCategory(ProductStatus.SALE, category, pageable);
    } else {
      products = productRepository
          .findByStatus(ProductStatus.SALE, pageable);
    }

    return products.map(ProductResponse::new);
  }

  /* ── 상세 조회 (조회수 +1) ── */
  @Transactional
  public ProductResponse getProduct(Long id) {
    Product product = findOrThrow(id);
    product.increaseViewCount();
    return new ProductResponse(product);
  }

  /* ── 등록 ── */
  @Transactional
  public ProductResponse createProduct(ProductRequest req, User seller) {
    Product product = Product.builder()
        .seller(seller)
        .title(req.getTitle())
        .description(req.getDescription())
        .price(req.getPrice())
        .category(req.getCategory())
        .location(req.getLocation())
        .tradeLocation(req.getTradeLocation())
        .imageUrl(req.getImageUrl())
        .build();

    return new ProductResponse(productRepository.save(product));
  }

  /* ── 수정 ── */
  @Transactional
  public ProductResponse updateProduct(Long id, ProductRequest req, User user) {
    Product product = findOrThrow(id);
    validateOwner(product, user);

    product.update(req.getTitle(), req.getDescription(), req.getPrice(),
        req.getCategory(), req.getTradeLocation(), req.getImageUrl());

    return new ProductResponse(product);
  }

  /* ── 상태 변경 ── */
  @Transactional
  public ProductResponse updateStatus(Long id, ProductStatus status, User user) {
    Product product = findOrThrow(id);
    validateOwner(product, user);
    product.updateStatus(status);
    return new ProductResponse(product);
  }

  /* ── 삭제 ── */
  @Transactional
  public void deleteProduct(Long id, User user) {
    Product product = findOrThrow(id);
    validateOwner(product, user);
    productRepository.delete(product);
  }

  /* ── 관심 등록 ── */
  @Transactional
  public void like(Long productId, User user) {
    if (likeRepository.existsByUser_IdAndProduct_Id(user.getId(), productId)) {
      throw new CustomException(ErrorCode.LIKE_ALREADY_EXISTS);
    }
    Product product = findOrThrow(productId);
    likeRepository.save(Like.builder().user(user).product(product).build());
    product.increaseLikeCount();
  }

  /* ── 관심 취소 ── */
  @Transactional
  public void unlike(Long productId, User user) {
    Like like = likeRepository
        .findByUser_IdAndProduct_Id(user.getId(), productId)
        .orElseThrow(() -> new CustomException(ErrorCode.LIKE_NOT_FOUND));

    findOrThrow(productId).decreaseLikeCount();
    likeRepository.delete(like);
  }

  /* ── 내 관심 목록 ── */
  public Page<ProductResponse> getLikedProducts(User user, int page, int size) {
    Pageable pageable = PageRequest.of(page, size,
        Sort.by("createdAt").descending());
    return likeRepository.findByUser_Id(user.getId(), pageable)
        .map(like -> new ProductResponse(like.getProduct()));
  }

  /* ── private helpers ── */
  private Product findOrThrow(Long id) {
    return productRepository.findById(id)
        .orElseThrow(() -> new CustomException(ErrorCode.PRODUCT_NOT_FOUND));
  }

  private void validateOwner(Product product, User user) {
    if (!product.getSeller().getId().equals(user.getId())) {
      throw new CustomException(ErrorCode.NOT_PRODUCT_OWNER);
    }
  }
}