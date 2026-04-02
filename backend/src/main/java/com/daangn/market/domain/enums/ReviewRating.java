package com.daangn.market.domain.enums;

public enum ReviewRating {

  GOOD("좋아요"),
  NORMAL("보통이에요"),
  BAD("별로예요");

  private final String description;

  ReviewRating(String description) {
    this.description = description;
  }

  public String getDescription() {
    return description;
  }
}