package com.daangn.market.domain;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "posts")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@EntityListeners(AuditingEntityListener.class)
public class Post {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "user_id", nullable = false)
  private User user;

  @Column(nullable = false, length = 50)
  private String category;

  @Column(nullable = false, length = 100)
  private String title;

  @Column(nullable = false, columnDefinition = "TEXT")
  private String content;

  @Column(length = 100)
  private String location;

  @Column(nullable = false)
  private Integer viewCount = 0;

  @Column(nullable = false)
  private Integer likeCount = 0;

  @Column(nullable = false)
  private Integer commentCount = 0;

  @CreatedDate
  private LocalDateTime createdAt;

  @LastModifiedDate
  private LocalDateTime updatedAt;

  // 연관관계
  @OneToMany(mappedBy = "post", cascade = CascadeType.ALL, orphanRemoval = true)
  private List<Comment> comments = new ArrayList<>();

  @OneToMany(mappedBy = "post", cascade = CascadeType.ALL, orphanRemoval = true)
  private List<PostLike> postLikes = new ArrayList<>();

  @Builder
  public Post(User user, String category, String title, String content, String location) {
    this.user = user;
    this.category = category;
    this.title = title;
    this.content = content;
    this.location = location;
  }

  public void update(String title, String content, String category) {
    if (title != null)    this.title = title;
    if (content != null)  this.content = content;
    if (category != null) this.category = category;
  }

  public void increaseViewCount()    { this.viewCount++; }
  public void increaseLikeCount()    { this.likeCount++; }
  public void decreaseLikeCount()    { this.likeCount = Math.max(0, this.likeCount - 1); }
  public void increaseCommentCount() { this.commentCount++; }
  public void decreaseCommentCount() { this.commentCount = Math.max(0, this.commentCount - 1); }
}