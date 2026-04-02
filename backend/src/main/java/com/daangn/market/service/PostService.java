package com.daangn.market.service;

import com.daangn.market.domain.Comment;
import com.daangn.market.domain.Post;
import com.daangn.market.domain.PostLike;
import com.daangn.market.domain.User;
import com.daangn.market.dto.request.CommentRequest;
import com.daangn.market.dto.request.PostRequest;
import com.daangn.market.dto.response.CommentResponse;
import com.daangn.market.dto.response.PostResponse;
import com.daangn.market.exception.CustomException;
import com.daangn.market.exception.ErrorCode;
import com.daangn.market.repository.CommentRepository;
import com.daangn.market.repository.PostLikeRepository;
import com.daangn.market.repository.PostRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class PostService {

  private final PostRepository postRepository;
  private final CommentRepository commentRepository;
  private final PostLikeRepository postLikeRepository;

  /* ── 게시글 목록 ── */
  public Page<PostResponse> getPosts(String category, int page, int size) {
    Pageable pageable = PageRequest.of(page, size,
        Sort.by("createdAt").descending());

    Page<Post> posts = (category != null && !category.isBlank())
        ? postRepository.findByCategory(category, pageable)
        : postRepository.findAll(pageable);

    return posts.map(PostResponse::new);
  }

  /* ── 게시글 상세 (조회수 +1) ── */
  @Transactional
  public PostResponse getPost(Long id) {
    Post post = findPostOrThrow(id);
    post.increaseViewCount();
    return new PostResponse(post);
  }

  /* ── 게시글 작성 ── */
  @Transactional
  public PostResponse createPost(PostRequest req, User user) {
    Post post = Post.builder()
        .user(user)
        .category(req.getCategory())
        .title(req.getTitle())
        .content(req.getContent())
        .location(req.getLocation() != null ? req.getLocation() : user.getLocation())
        .build();

    return new PostResponse(postRepository.save(post));
  }

  /* ── 게시글 수정 ── */
  @Transactional
  public PostResponse updatePost(Long id, PostRequest req, User user) {
    Post post = findPostOrThrow(id);
    validatePostOwner(post, user);
    post.update(req.getTitle(), req.getContent(), req.getCategory());
    return new PostResponse(post);
  }

  /* ── 게시글 삭제 ── */
  @Transactional
  public void deletePost(Long id, User user) {
    Post post = findPostOrThrow(id);
    validatePostOwner(post, user);
    postRepository.delete(post);
  }

  /* ── 게시글 공감 ── */
  @Transactional
  public void likePost(Long postId, User user) {
    if (postLikeRepository.existsByUser_IdAndPost_Id(user.getId(), postId)) {
      // 이미 공감 → 취소 (토글)
      PostLike postLike = postLikeRepository
          .findByUser_IdAndPost_Id(user.getId(), postId)
          .orElseThrow();
      findPostOrThrow(postId).decreaseLikeCount();
      postLikeRepository.delete(postLike);
    } else {
      Post post = findPostOrThrow(postId);
      postLikeRepository.save(PostLike.builder().user(user).post(post).build());
      post.increaseLikeCount();
    }
  }

  /* ── 댓글 목록 ── */
  public List<CommentResponse> getComments(Long postId) {
    findPostOrThrow(postId); // 존재 확인
    return commentRepository
        .findByPost_IdAndParentIsNullOrderByCreatedAtAsc(postId)
        .stream()
        .map(CommentResponse::new)
        .collect(Collectors.toList());
  }

  /* ── 댓글 작성 ── */
  @Transactional
  public CommentResponse createComment(Long postId, CommentRequest req, User user) {
    Post post = findPostOrThrow(postId);

    Comment parent = null;
    if (req.getParentId() != null) {
      parent = commentRepository.findById(req.getParentId())
          .orElseThrow(() -> new CustomException(ErrorCode.COMMENT_NOT_FOUND));
    }

    Comment comment = Comment.builder()
        .post(post)
        .user(user)
        .parent(parent)
        .content(req.getContent())
        .build();

    post.increaseCommentCount();
    return new CommentResponse(commentRepository.save(comment));
  }

  /* ── 댓글 수정 ── */
  @Transactional
  public CommentResponse updateComment(Long commentId, CommentRequest req, User user) {
    Comment comment = findCommentOrThrow(commentId);
    validateCommentOwner(comment, user);
    comment.updateContent(req.getContent());
    return new CommentResponse(comment);
  }

  /* ── 댓글 삭제 (soft delete) ── */
  @Transactional
  public void deleteComment(Long commentId, User user) {
    Comment comment = findCommentOrThrow(commentId);
    validateCommentOwner(comment, user);
    comment.delete();                                    // content → "삭제된 댓글입니다."
    comment.getPost().decreaseCommentCount();
  }

  /* ── private helpers ── */
  private Post findPostOrThrow(Long id) {
    return postRepository.findById(id)
        .orElseThrow(() -> new CustomException(ErrorCode.POST_NOT_FOUND));
  }

  private Comment findCommentOrThrow(Long id) {
    return commentRepository.findById(id)
        .orElseThrow(() -> new CustomException(ErrorCode.COMMENT_NOT_FOUND));
  }

  private void validatePostOwner(Post post, User user) {
    if (!post.getUser().getId().equals(user.getId())) {
      throw new CustomException(ErrorCode.NOT_POST_OWNER);
    }
  }

  private void validateCommentOwner(Comment comment, User user) {
    if (!comment.getUser().getId().equals(user.getId())) {
      throw new CustomException(ErrorCode.NOT_COMMENT_OWNER);
    }
  }
}