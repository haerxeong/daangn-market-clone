package com.daangn.market.exception;

import lombok.Getter;
import org.springframework.http.HttpStatus;

@Getter
public enum ErrorCode {

  // 공통
  INVALID_INPUT(HttpStatus.BAD_REQUEST,       "입력값이 올바르지 않습니다"),
  UNAUTHORIZED(HttpStatus.UNAUTHORIZED,        "인증이 필요합니다"),
  FORBIDDEN(HttpStatus.FORBIDDEN,              "접근 권한이 없습니다"),

  // 회원
  USER_NOT_FOUND(HttpStatus.NOT_FOUND,         "사용자를 찾을 수 없습니다"),
  EMAIL_DUPLICATED(HttpStatus.CONFLICT,        "이미 사용 중인 이메일입니다"),
  USERNAME_DUPLICATED(HttpStatus.CONFLICT,     "이미 사용 중인 닉네임입니다"),
  INVALID_PASSWORD(HttpStatus.UNAUTHORIZED,    "비밀번호가 올바르지 않습니다"),

  // 상품
  PRODUCT_NOT_FOUND(HttpStatus.NOT_FOUND,      "상품을 찾을 수 없습니다"),
  NOT_PRODUCT_OWNER(HttpStatus.FORBIDDEN,      "상품 수정/삭제 권한이 없습니다"),

  // 관심
  LIKE_ALREADY_EXISTS(HttpStatus.CONFLICT,     "이미 관심 등록된 상품입니다"),
  LIKE_NOT_FOUND(HttpStatus.NOT_FOUND,         "관심 등록 내역이 없습니다"),

  // 커뮤니티
  POST_NOT_FOUND(HttpStatus.NOT_FOUND,         "게시글을 찾을 수 없습니다"),
  NOT_POST_OWNER(HttpStatus.FORBIDDEN,         "게시글 수정/삭제 권한이 없습니다"),
  COMMENT_NOT_FOUND(HttpStatus.NOT_FOUND,      "댓글을 찾을 수 없습니다"),
  NOT_COMMENT_OWNER(HttpStatus.FORBIDDEN,      "댓글 수정/삭제 권한이 없습니다"),

  // 채팅
  CHAT_ROOM_NOT_FOUND(HttpStatus.NOT_FOUND,    "채팅방을 찾을 수 없습니다"),
  CHAT_ROOM_ALREADY_EXISTS(HttpStatus.CONFLICT,"이미 존재하는 채팅방입니다"),
  NOT_CHAT_MEMBER(HttpStatus.FORBIDDEN,        "채팅방 접근 권한이 없습니다"),
  CANNOT_CHAT_SELF(HttpStatus.BAD_REQUEST,     "자신의 상품에는 채팅을 시작할 수 없습니다");

  private final HttpStatus status;
  private final String     message;

  ErrorCode(HttpStatus status, String message) {
    this.status  = status;
    this.message = message;
  }
}