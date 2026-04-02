package com.daangn.market.domain.enums;

public enum MessageType {

  TEXT("텍스트 메시지"),
  IMAGE("이미지"),
  SYSTEM("시스템 메시지");

  private final String description;

  MessageType(String description) {
    this.description = description;
  }

  public String getDescription() {
    return description;
  }
}