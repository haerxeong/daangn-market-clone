package com.daangn.market.domain;

import com.daangn.market.domain.enums.NotificationType;
import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Table(name = "notifications")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@EntityListeners(AuditingEntityListener.class)
public class Notification {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "user_id", nullable = false)
  private User user;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false, length = 30)
  private NotificationType type;

  @Column(nullable = false, length = 100)
  private String title;

  @Column(nullable = false, columnDefinition = "TEXT")
  private String message;

  // 알림 대상 리소스 ID (상품 ID, 게시글 ID 등)
  private Long refId;

  @Column(nullable = false)
  private Boolean isRead = false;

  @CreatedDate
  private LocalDateTime createdAt;

  @Builder
  public Notification(User user, NotificationType type,
      String title, String message, Long refId) {
    this.user = user;
    this.type = type;
    this.title = title;
    this.message = message;
    this.refId = refId;
  }

  public void read() { this.isRead = true; }
}