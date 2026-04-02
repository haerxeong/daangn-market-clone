package com.daangn.market.domain;

import com.daangn.market.domain.enums.ProductStatus;
import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.annotation.LastModifiedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "products")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@EntityListeners(AuditingEntityListener.class)
public class Product {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "user_id", nullable = false)
  private User seller;

  @Column(nullable = false, length = 100)
  private String title;

  @Column(nullable = false, columnDefinition = "TEXT")
  private String description;

  @Column(nullable = false)
  private Integer price;

  @Column(length = 50)
  private String category;

  @Column(length = 100)
  private String location;

  @Column(length = 100)
  private String tradeLocation;

  @Column(columnDefinition = "TEXT")
  private String imageUrl;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false, length = 20)
  private ProductStatus status = ProductStatus.SALE;

  @Column(nullable = false)
  private Integer viewCount = 0;

  @Column(nullable = false)
  private Integer likeCount = 0;

  @Column(nullable = false)
  private Integer chatCount = 0;

  @CreatedDate
  private LocalDateTime createdAt;

  @LastModifiedDate
  private LocalDateTime updatedAt;

  // 연관관계
  @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
  private List<Like> likes = new ArrayList<>();

  @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
  private List<ChatRoom> chatRooms = new ArrayList<>();

  @OneToMany(mappedBy = "product", cascade = CascadeType.ALL, orphanRemoval = true)
  private List<Review> reviews = new ArrayList<>();

  @Builder
  public Product(User seller, String title, String description, Integer price,
      String category, String location, String tradeLocation, String imageUrl) {
    this.seller = seller;
    this.title = title;
    this.description = description;
    this.price = price;
    this.category = category;
    this.location = location;
    this.tradeLocation = tradeLocation;
    this.imageUrl = imageUrl;
  }

  public void update(String title, String description, Integer price,
      String category, String tradeLocation, String imageUrl) {
    if (title != null)         this.title = title;
    if (description != null)   this.description = description;
    if (price != null)         this.price = price;
    if (category != null)      this.category = category;
    if (tradeLocation != null) this.tradeLocation = tradeLocation;
    if (imageUrl != null)      this.imageUrl = imageUrl;
  }

  public void updateStatus(ProductStatus status)  { this.status = status; }
  public void increaseViewCount()                 { this.viewCount++; }
  public void increaseLikeCount()                 { this.likeCount++; }
  public void decreaseLikeCount()                 { this.likeCount = Math.max(0, this.likeCount - 1); }
  public void increaseChatCount()                 { this.chatCount++; }
}