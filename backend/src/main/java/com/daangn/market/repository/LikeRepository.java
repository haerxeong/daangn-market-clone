package com.daangn.market.repository;

import com.daangn.market.domain.Like;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface LikeRepository extends JpaRepository<Like, Long> {
  Optional<Like> findByUser_IdAndProduct_Id(Long userId, Long productId);
  boolean existsByUser_IdAndProduct_Id(Long userId, Long productId);
  Page<Like> findByUser_Id(Long userId, Pageable pageable);
}