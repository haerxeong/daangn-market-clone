package com.daangn.market.controller;

import com.daangn.market.domain.User;
import com.daangn.market.domain.enums.ProductStatus;
import com.daangn.market.dto.request.ProductRequest;
import com.daangn.market.dto.response.ApiResponse;
import com.daangn.market.dto.response.ProductResponse;
import com.daangn.market.service.ProductService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@Tag(name = "상품", description = "상품 CRUD + 관심 API")
@RestController
@RequestMapping("/api/products")
@RequiredArgsConstructor
public class ProductController {

  private final ProductService productService;

  /* ── 목록 조회 ── */
  @Operation(summary = "상품 목록 조회", description = "카테고리 필터 / 키워드 검색 / 페이징 지원")
  @GetMapping
  public ApiResponse<Page<ProductResponse>> getProducts(
      @Parameter(description = "카테고리") @RequestParam(required = false) String category,
      @Parameter(description = "검색어")   @RequestParam(required = false) String keyword,
      @RequestParam(defaultValue = "0")  int page,
      @RequestParam(defaultValue = "20") int size
  ) {
    return ApiResponse.ok(productService.getProducts(category, keyword, page, size));
  }

  /* ── 상세 조회 ── */
  @Operation(summary = "상품 상세 조회", description = "조회 시 viewCount 자동 +1")
  @GetMapping("/{id}")
  public ApiResponse<ProductResponse> getProduct(@PathVariable Long id) {
    return ApiResponse.ok(productService.getProduct(id));
  }

  /* ── 등록 ── */
  @Operation(summary = "상품 등록")
  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public ApiResponse<ProductResponse> createProduct(
      @RequestBody @Valid ProductRequest req,
      @AuthenticationPrincipal User user
  ) {
    return ApiResponse.ok("상품이 등록되었습니다", productService.createProduct(req, user));
  }

  /* ── 수정 ── */
  @Operation(summary = "상품 수정")
  @PutMapping("/{id}")
  public ApiResponse<ProductResponse> updateProduct(
      @PathVariable Long id,
      @RequestBody @Valid ProductRequest req,
      @AuthenticationPrincipal User user
  ) {
    return ApiResponse.ok("상품이 수정되었습니다", productService.updateProduct(id, req, user));
  }

  /* ── 상태 변경 ── */
  @Operation(summary = "판매 상태 변경", description = "SALE | RESERVED | SOLD")
  @PatchMapping("/{id}/status")
  public ApiResponse<ProductResponse> updateStatus(
      @PathVariable Long id,
      @RequestParam ProductStatus status,
      @AuthenticationPrincipal User user
  ) {
    return ApiResponse.ok("상태가 변경되었습니다", productService.updateStatus(id, status, user));
  }

  /* ── 삭제 ── */
  @Operation(summary = "상품 삭제")
  @DeleteMapping("/{id}")
  public ApiResponse<Void> deleteProduct(
      @PathVariable Long id,
      @AuthenticationPrincipal User user
  ) {
    productService.deleteProduct(id, user);
    return ApiResponse.ok("상품이 삭제되었습니다", null);
  }

  /* ── 관심 등록 ── */
  @Operation(summary = "관심 등록")
  @PostMapping("/{id}/like")
  @ResponseStatus(HttpStatus.CREATED)
  public ApiResponse<Void> like(
      @PathVariable Long id,
      @AuthenticationPrincipal User user
  ) {
    productService.like(id, user);
    return ApiResponse.ok("관심 상품에 추가되었습니다", null);
  }

  /* ── 관심 취소 ── */
  @Operation(summary = "관심 취소")
  @DeleteMapping("/{id}/like")
  public ApiResponse<Void> unlike(
      @PathVariable Long id,
      @AuthenticationPrincipal User user
  ) {
    productService.unlike(id, user);
    return ApiResponse.ok("관심이 취소되었습니다", null);
  }

  /* ── 내 관심 목록 ── */
  @Operation(summary = "내 관심 상품 목록")
  @GetMapping("/liked")
  public ApiResponse<Page<ProductResponse>> getLikedProducts(
      @AuthenticationPrincipal User user,
      @RequestParam(defaultValue = "0")  int page,
      @RequestParam(defaultValue = "20") int size
  ) {
    return ApiResponse.ok(productService.getLikedProducts(user, page, size));
  }
}