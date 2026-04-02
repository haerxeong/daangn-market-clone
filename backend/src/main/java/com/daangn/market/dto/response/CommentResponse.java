package com.daangn.market.dto.response;

import com.daangn.market.domain.Comment;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Getter
public class CommentResponse {

  private final Long              id;
  private final String            content;
  private final Integer           likeCount;
  private final Boolean           deleted;
  private final AuthorInfo        author;
  private final List<CommentResponse> replies;
  private final LocalDateTime     createdAt;

  public CommentResponse(Comment c) {
    this.id        = c.getId();
    this.content   = c.getDeleted() ? "삭제된 댓글입니다." : c.getContent();
    this.likeCount = c.getLikeCount();
    this.deleted   = c.getDeleted();
    this.author    = c.getDeleted() ? null
        : new AuthorInfo(c.getUser().getId(),
            c.getUser().getUsername(),
            c.getUser().getProfileImage());
    this.replies   = c.getChildren().stream()
        .map(CommentResponse::new)
        .collect(Collectors.toList());
    this.createdAt = c.getCreatedAt();
  }

  @Getter
  public static class AuthorInfo {
    private final Long   id;
    private final String username;
    private final String profileImage;

    public AuthorInfo(Long id, String username, String profileImage) {
      this.id           = id;
      this.username     = username;
      this.profileImage = profileImage;
    }
  }
}