package com.daangn.market.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;

@Getter
public class ProductRequest {

  @NotBlank(message = "제목을 입력해주세요")
  private String title;

  @NotBlank(message = "상품 설명을 입력해주세요")
  private String description;

  @NotNull(message = "가격을 입력해주세요")
  @Min(value = 0, message = "가격은 0원 이상이어야 합니다")
  private Integer price;

  private String category;
  private String location;
  private String tradeLocation;
  private String imageUrl;
}