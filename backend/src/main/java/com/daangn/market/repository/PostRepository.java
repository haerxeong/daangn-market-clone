package com.daangn.market.repository;

import com.daangn.market.domain.Post;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PostRepository extends JpaRepository<Post, Long> {
  Page<Post> findByCategory(String category, Pageable pageable);
  Page<Post> findByUser_Id(Long userId, Pageable pageable);
}