package com.daangn.market.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;

@Getter
public class PostRequest {

  @NotBlank(message = "카테고리를 선택해주세요")
  private String category;

  @NotBlank(message = "제목을 입력해주세요")
  private String title;

  @NotBlank(message = "내용을 입력해주세요")
  private String content;

  private String location;
}