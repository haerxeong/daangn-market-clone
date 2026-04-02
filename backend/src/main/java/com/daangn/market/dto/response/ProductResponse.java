package com.daangn.market.dto.response;

import com.daangn.market.domain.Product;
import com.daangn.market.domain.enums.ProductStatus;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class ProductResponse {

  private final Long          id;
  private final String        title;
  private final String        description;
  private final Integer       price;
  private final String        category;
  private final String        location;
  private final String        tradeLocation;
  private final String        imageUrl;
  private final ProductStatus status;
  private final Integer       viewCount;
  private final Integer       likeCount;
  private final Integer       chatCount;
  private final SellerInfo    seller;
  private final LocalDateTime createdAt;
  private final LocalDateTime updatedAt;

  // 목록 조회용 — isLiked 없음
  public ProductResponse(Product p) {
    this.id            = p.getId();
    this.title         = p.getTitle();
    this.description   = p.getDescription();
    this.price         = p.getPrice();
    this.category      = p.getCategory();
    this.location      = p.getLocation();
    this.tradeLocation = p.getTradeLocation();
    this.imageUrl      = p.getImageUrl();
    this.status        = p.getStatus();
    this.viewCount     = p.getViewCount();
    this.likeCount     = p.getLikeCount();
    this.chatCount     = p.getChatCount();
    this.seller        = new SellerInfo(p.getSeller().getId(),
        p.getSeller().getUsername(),
        p.getSeller().getTemperature(),
        p.getSeller().getProfileImage());
    this.createdAt     = p.getCreatedAt();
    this.updatedAt     = p.getUpdatedAt();
  }

  @Getter
  public static class SellerInfo {
    private final Long   id;
    private final String username;
    private final Double temperature;
    private final String profileImage;

    public SellerInfo(Long id, String username, Double temperature, String profileImage) {
      this.id           = id;
      this.username     = username;
      this.temperature  = temperature;
      this.profileImage = profileImage;
    }
  }
}