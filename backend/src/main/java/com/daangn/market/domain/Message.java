package com.daangn.market.domain;

import com.daangn.market.domain.enums.MessageType;
import jakarta.persistence.*;
import lombok.*;
import org.springframework.data.annotation.CreatedDate;
import org.springframework.data.jpa.domain.support.AuditingEntityListener;

import java.time.LocalDateTime;

@Entity
@Table(name = "messages")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
@EntityListeners(AuditingEntityListener.class)
public class Message {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Long id;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "room_id", nullable = false)
  private ChatRoom chatRoom;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "sender_id", nullable = false)
  private User sender;

  @Column(nullable = false, columnDefinition = "TEXT")
  private String content;

  @Enumerated(EnumType.STRING)
  @Column(nullable = false, length = 20)
  private MessageType type = MessageType.TEXT;

  @Column(nullable = false)
  private Boolean isRead = false;

  @CreatedDate
  private LocalDateTime createdAt;

  @Builder
  public Message(ChatRoom chatRoom, User sender, String content, MessageType type) {
    this.chatRoom = chatRoom;
    this.sender = sender;
    this.content = content;
    this.type = type != null ? type : MessageType.TEXT;
  }

  public void read() { this.isRead = true; }
}