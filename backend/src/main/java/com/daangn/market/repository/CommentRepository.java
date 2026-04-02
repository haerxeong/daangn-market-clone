package com.daangn.market.repository;

import com.daangn.market.domain.Comment;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CommentRepository extends JpaRepository<Comment, Long> {

  // 게시글의 최상위 댓글 목록 (대댓글 제외)
  List<Comment> findByPost_IdAndParentIsNullOrderByCreatedAtAsc(Long postId);
}