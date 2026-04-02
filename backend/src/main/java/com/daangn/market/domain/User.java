package com.daangn.market.domain;

import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "users")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@EntityListeners(AuditingEntityListener.class)
public class User {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @Column(nullable = false, unique = true, length = 50)
  private String username;

  @Column(nullable = false, unique = true, length = 100)
  private String email;

  @Column(nullable = false)
  private String password;

  @Column(length = 100)
  private String location;

  @Column(length = 100)
  private String locationDetail;

  @Column(nullable = false)
  private Double temperature = 36.5;

  @Column(length = 255)
  private String profileImage;

  @CreatedDate
  private LocalDateTime createdAt;

  // 연관관계
  @OneToMany(mappedBy = "seller", cascade = CascadeType.ALL, orphanRemoval = true)
  private List<Product> products = new ArrayList<>();

  @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
  private List<Like> likes = new ArrayList<>();

  @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
  private List<Post> posts = new ArrayList<>();

  @OneToMany(mappedBy = "user", cascade = CascadeType.ALL, orphanRemoval = true)
  private List<Notification> notifications = new ArrayList<>();

  @Builder
  public User(String username, String email, String password,
      String location, String locationDetail) {
    this.username = username;
    this.email = email;
    this.password = password;
    this.location = location;
    this.locationDetail = locationDetail;
  }

  public void updateProfile(String username, String location, String profileImage) {
    if (username != null)     this.username = username;
    if (location != null)     this.location = location;
    if (profileImage != null) this.profileImage = profileImage;
  }

  public void updateTemperature(double delta) {
    this.temperature = Math.max(0, Math.min(99.9, this.temperature + delta));
  }
}