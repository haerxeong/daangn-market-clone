package com.daangn.market.controller;

import com.daangn.market.domain.User;
import com.daangn.market.dto.request.CommentRequest;
import com.daangn.market.dto.request.PostRequest;
import com.daangn.market.dto.response.ApiResponse;
import com.daangn.market.dto.response.CommentResponse;
import com.daangn.market.dto.response.PostResponse;
import com.daangn.market.service.PostService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Tag(name = "커뮤니티", description = "동네생활 게시글 + 댓글 API")
@RestController
@RequestMapping("/api/posts")
@RequiredArgsConstructor
public class PostController {

  private final PostService postService;

  /* ── 게시글 목록 ── */
  @Operation(summary = "게시글 목록 조회", description = "카테고리 필터 + 페이징")
  @GetMapping
  public ApiResponse<Page<PostResponse>> getPosts(
      @RequestParam(required = false) String category,
      @RequestParam(defaultValue = "0")  int page,
      @RequestParam(defaultValue = "20") int size
  ) {
    return ApiResponse.ok(postService.getPosts(category, page, size));
  }

  /* ── 게시글 상세 ── */
  @Operation(summary = "게시글 상세 조회", description = "조회 시 viewCount 자동 +1")
  @GetMapping("/{id}")
  public ApiResponse<PostResponse> getPost(@PathVariable Long id) {
    return ApiResponse.ok(postService.getPost(id));
  }

  /* ── 게시글 작성 ── */
  @Operation(summary = "게시글 작성")
  @PostMapping
  @ResponseStatus(HttpStatus.CREATED)
  public ApiResponse<PostResponse> createPost(
      @RequestBody @Valid PostRequest req,
      @AuthenticationPrincipal User user
  ) {
    return ApiResponse.ok("게시글이 작성되었습니다", postService.createPost(req, user));
  }

  /* ── 게시글 수정 ── */
  @Operation(summary = "게시글 수정")
  @PutMapping("/{id}")
  public ApiResponse<PostResponse> updatePost(
      @PathVariable Long id,
      @RequestBody @Valid PostRequest req,
      @AuthenticationPrincipal User user
  ) {
    return ApiResponse.ok("게시글이 수정되었습니다", postService.updatePost(id, req, user));
  }

  /* ── 게시글 삭제 ── */
  @Operation(summary = "게시글 삭제")
  @DeleteMapping("/{id}")
  public ApiResponse<Void> deletePost(
      @PathVariable Long id,
      @AuthenticationPrincipal User user
  ) {
    postService.deletePost(id, user);
    return ApiResponse.ok("게시글이 삭제되었습니다", null);
  }

  /* ── 게시글 공감 (토글) ── */
  @Operation(summary = "게시글 공감 / 취소 (토글)")
  @PostMapping("/{id}/like")
  public ApiResponse<Void> likePost(
      @PathVariable Long id,
      @AuthenticationPrincipal User user
  ) {
    postService.likePost(id, user);
    return ApiResponse.ok("공감 처리가 완료되었습니다", null);
  }

  /* ── 댓글 목록 ── */
  @Operation(summary = "댓글 목록 조회", description = "대댓글 포함해서 트리 구조로 반환")
  @GetMapping("/{id}/comments")
  public ApiResponse<List<CommentResponse>> getComments(@PathVariable Long id) {
    return ApiResponse.ok(postService.getComments(id));
  }

  /* ── 댓글 작성 ── */
  @Operation(summary = "댓글 / 대댓글 작성", description = "parentId 없으면 댓글, 있으면 대댓글")
  @PostMapping("/{id}/comments")
  @ResponseStatus(HttpStatus.CREATED)
  public ApiResponse<CommentResponse> createComment(
      @PathVariable Long id,
      @RequestBody @Valid CommentRequest req,
      @AuthenticationPrincipal User user
  ) {
    return ApiResponse.ok("댓글이 작성되었습니다", postService.createComment(id, req, user));
  }

  /* ── 댓글 수정 ── */
  @Operation(summary = "댓글 수정")
  @PutMapping("/comments/{commentId}")
  public ApiResponse<CommentResponse> updateComment(
      @PathVariable Long commentId,
      @RequestBody @Valid CommentRequest req,
      @AuthenticationPrincipal User user
  ) {
    return ApiResponse.ok("댓글이 수정되었습니다",
        postService.updateComment(commentId, req, user));
  }

  /* ── 댓글 삭제 (soft delete) ── */
  @Operation(summary = "댓글 삭제", description = "실제 삭제 없이 '삭제된 댓글입니다' 로 변경")
  @DeleteMapping("/comments/{commentId}")
  public ApiResponse<Void> deleteComment(
      @PathVariable Long commentId,
      @AuthenticationPrincipal User user
  ) {
    postService.deleteComment(commentId, user);
    return ApiResponse.ok("댓글이 삭제되었습니다", null);
  }
}