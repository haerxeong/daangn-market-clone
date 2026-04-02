package com.daangn.market.dto.response;

import com.daangn.market.domain.Post;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class PostResponse {

  private final Long          id;
  private final String        category;
  private final String        title;
  private final String        content;
  private final String        location;
  private final Integer       viewCount;
  private final Integer       likeCount;
  private final Integer       commentCount;
  private final AuthorInfo    author;
  private final LocalDateTime createdAt;
  private final LocalDateTime updatedAt;

  public PostResponse(Post p) {
    this.id           = p.getId();
    this.category     = p.getCategory();
    this.title        = p.getTitle();
    this.content      = p.getContent();
    this.location     = p.getLocation();
    this.viewCount    = p.getViewCount();
    this.likeCount    = p.getLikeCount();
    this.commentCount = p.getCommentCount();
    this.author       = new AuthorInfo(p.getUser().getId(),
        p.getUser().getUsername(),
        p.getUser().getProfileImage());
    this.createdAt    = p.getCreatedAt();
    this.updatedAt    = p.getUpdatedAt();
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