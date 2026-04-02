package com.daangn.market.domain.enums;

public enum ProductStatus {

  SALE("판매중"),
  RESERVED("예약중"),
  SOLD_OUT("판매완료"),
  HIDDEN("숨김");

  private final String description;

  ProductStatus(String description) {
    this.description = description;
  }

  public String getDescription() {
    return description;
  }
}