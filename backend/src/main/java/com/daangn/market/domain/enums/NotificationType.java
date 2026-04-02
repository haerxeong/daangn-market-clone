package com.daangn.market.domain.enums;

public enum NotificationType {

  // 채팅 관련
  CHAT_MESSAGE("채팅 메시지 도착"),

  // 관심 / 좋아요
  LIKE("관심 상품 등록"),

  // 가격 관련
  PRICE_DROP("가격 인하"),

  // 거래 관련
  TRANSACTION_COMPLETED("거래 완료"),
  TRANSACTION_REQUEST("거래 요청"),

  // 시스템
  SYSTEM("시스템 알림");

  private final String description;

  NotificationType(String description) {
    this.description = description;
  }

  public String getDescription() {
    return description;
  }
}