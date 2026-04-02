package com.daangn.market.repository;

import com.daangn.market.domain.PostLike;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface PostLikeRepository extends JpaRepository<PostLike, Long> {
  Optional<PostLike> findByUser_IdAndPost_Id(Long userId, Long postId);
  boolean existsByUser_IdAndPost_Id(Long userId, Long postId);
}