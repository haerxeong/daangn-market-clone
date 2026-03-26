import { useState, useRef, useEffect } from 'react'

const DUMMY_COMMENTS = {
    1: [
        {
            id: 1,
            author: { name: 'Jin', location: '구산동', avatar: null },
            content: '미국에 살아서 한국어 서툴어도 친구 돼나요. 3개월동안 은평구에 있어요',
            timeAgo: '2시간 전',
            likes: 0,
            isFirst: true,
            replies: [
                {
                    id: 11,
                    author: { name: 'dndkdksn', location: '용두동', avatar: null },
                    content: '당연하죠! 연락주세요 ㅎㅎ',
                    timeAgo: '1시간 전',
                    likes: 1,
                },
                {
                    id: 12,
                    author: { name: 'Jin', location: '구산동', avatar: null },
                    content: '감사해요! DM 드릴게요',
                    timeAgo: '30분 전',
                    likes: 0,
                },
            ],
        },
        {
            id: 2,
            author: { name: '고양이집사', location: '화정동', avatar: null },
            content: '저도 낮에 시간 있어요! 커피 한 잔 어떠세요?',
            timeAgo: '1시간 전',
            likes: 2,
            isFirst: false,
            replies: [],
        },
        {
            id: 3,
            author: { name: '산책러버', location: '일산3동', avatar: null },
            content: '행주산성 쪽 산책로 추천드려요! 경치 진짜 좋아요',
            timeAgo: '45분 전',
            likes: 1,
            isFirst: false,
            replies: [],
        },
    ],
    2: [],
    3: [],
    4: [],
    5: [],
}

function Avatar({ name, size = 40 }) {
    return (
        <div style={{
            width: size, height: size, borderRadius: '50%',
            backgroundColor: '#3a3a3a',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
        }}>
            <svg width={size * 0.5} height={size * 0.5} viewBox="0 0 24 24" fill="#888">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" />
            </svg>
        </div>
    )
}

function LikeIcon({ size = 16 }) {
    return (
        <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3H14zM7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3" />
        </svg>
    )
}

function CommentItem({ comment, onReply, isReply = false }) {
    const [liked, setLiked] = useState(false)
    const [showReplies, setShowReplies] = useState(true)

    return (
        <div>
            <div style={{
                display: 'flex', gap: '10px',
                padding: isReply ? '12px 16px 12px 56px' : '14px 16px',
                borderBottom: '1px solid #242424',
            }}>
                <Avatar name={comment.author.name} size={isReply ? 32 : 38} />

                <div style={{ flex: 1, minWidth: 0 }}>
                    {/* 작성자 정보 */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px', flexWrap: 'wrap' }}>
                        <span style={{ color: '#f0f0f0', fontSize: '14px', fontWeight: '600' }}>
                            {comment.author.name}
                        </span>
                        {comment.isFirst && (
                            <span style={{
                                fontSize: '11px', fontWeight: '600',
                                backgroundColor: '#2a2a2a', color: '#aaa',
                                padding: '1px 7px', borderRadius: '4px',
                            }}>
                                첫 댓글
                            </span>
                        )}
                        <span style={{ color: '#666', fontSize: '12px' }}>
                            {comment.author.location} · {comment.timeAgo}
                        </span>
                        <button style={{ marginLeft: 'auto', background: 'none', border: 'none', color: '#666', cursor: 'pointer', padding: '2px' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                                <circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" />
                            </svg>
                        </button>
                    </div>

                    {/* 댓글 내용 */}
                    <p style={{ color: '#d0d0d0', fontSize: '14px', lineHeight: '1.6', margin: '0 0 8px' }}>
                        {comment.content}
                    </p>

                    {/* 액션 버튼 */}
                    <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                        <button
                            onClick={() => setLiked(l => !l)}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '4px',
                                background: 'none', border: 'none', cursor: 'pointer',
                                color: liked ? '#ff7043' : '#888', fontSize: '13px',
                                fontFamily: 'inherit', padding: 0,
                            }}
                        >
                            <LikeIcon size={14} />
                            <span>좋아요 {comment.likes + (liked ? 1 : 0) > 0 ? comment.likes + (liked ? 1 : 0) : ''}</span>
                        </button>

                        {!isReply && (
                            <button
                                onClick={() => onReply(comment.id, comment.author.name)}
                                style={{
                                    display: 'flex', alignItems: 'center', gap: '4px',
                                    background: 'none', border: 'none', cursor: 'pointer',
                                    color: '#888', fontSize: '13px',
                                    fontFamily: 'inherit', padding: 0,
                                }}
                            >
                                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                    <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2v10z" />
                                </svg>
                                <span>답글 {comment.replies?.length > 0 ? comment.replies.length : ''}</span>
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* 답글 목록 */}
            {!isReply && comment.replies?.length > 0 && (
                <div style={{ backgroundColor: '#1e1e1e' }}>
                    {comment.replies.map(reply => (
                        <CommentItem key={reply.id} comment={reply} onReply={onReply} isReply />
                    ))}
                </div>
            )}
        </div>
    )
}

export default function PostDetailPage({ post, onBack }) {
    const [liked, setLiked] = useState(false)
    const [saved, setSaved] = useState(false)
    const [commentText, setCommentText] = useState('')
    const [isComposing, setIsComposing] = useState(false)
    const [replyTarget, setReplyTarget] = useState(null) // { id, name }
    const [sortOrder, setSortOrder] = useState('등록순')
    const [comments, setComments] = useState(DUMMY_COMMENTS[post.id] || [])
    const inputRef = useRef(null)
    const bottomRef = useRef(null)

    const handleReply = (commentId, authorName) => {
        setReplyTarget({ id: commentId, name: authorName })
        setCommentText(`@${authorName} `)
        setTimeout(() => inputRef.current?.focus(), 50)
    }

    const cancelReply = () => {
        setReplyTarget(null)
        setCommentText('')
    }

    const sendComment = () => {
        const text = commentText.trim()
        if (!text) return

        if (replyTarget) {
            setComments(prev => prev.map(c =>
                c.id === replyTarget.id
                    ? {
                        ...c,
                        replies: [...(c.replies || []), {
                            id: Date.now(),
                            author: { name: '362112', location: '향동동' },
                            content: text,
                            timeAgo: '방금',
                            likes: 0,
                        }]
                    }
                    : c
            ))
            setReplyTarget(null)
        } else {
            setComments(prev => [...prev, {
                id: Date.now(),
                author: { name: '362112', location: '향동동' },
                content: text,
                timeAgo: '방금',
                likes: 0,
                isFirst: prev.length === 0,
                replies: [],
            }])
        }

        setCommentText('')
        setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: 'smooth' }), 80)
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !isComposing && !e.shiftKey) {
            e.preventDefault()
            sendComment()
        }
    }

    const totalComments = comments.reduce((acc, c) => acc + 1 + (c.replies?.length || 0), 0)

    return (
        <div style={{
            position: 'fixed', inset: 0, backgroundColor: '#1a1a1a',
            zIndex: 300, display: 'flex', flexDirection: 'column',
            maxWidth: '430px', margin: '0 auto',
            animation: 'slideInPost .28s cubic-bezier(.32,.72,0,1)',
        }}>
            <style>{`@keyframes slideInPost { from{opacity:0;transform:translateX(100%)} to{opacity:1;transform:translateX(0)} }`}</style>

            {/* ── 헤더 ── */}
            <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '10px 12px', borderBottom: '1px solid #2a2a2a', flexShrink: 0,
            }}>
                <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#f0f0f0', cursor: 'pointer', padding: '6px' }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </button>
                <div style={{ display: 'flex', gap: '4px' }}>
                    <button style={{ background: 'none', border: 'none', color: '#f0f0f0', cursor: 'pointer', padding: '6px' }}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" strokeLinecap="round" />
                            <line x1="11" y1="3" x2="13" y2="3" strokeLinecap="round" />
                            <line x1="11" y1="3" x2="11" y2="1" strokeLinecap="round" />
                            <line x1="13" y1="3" x2="13" y2="1" strokeLinecap="round" />
                        </svg>
                    </button>
                    <button style={{ background: 'none', border: 'none', color: '#f0f0f0', cursor: 'pointer', padding: '6px' }}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                            <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8M16 6l-4-4-4 4M12 2v13" />
                        </svg>
                    </button>
                    <button style={{ background: 'none', border: 'none', color: '#f0f0f0', cursor: 'pointer', padding: '6px' }}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                            <circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* ── 스크롤 영역 ── */}
            <div style={{ flex: 1, overflowY: 'auto', paddingBottom: '72px' }}>

                {/* 본문 */}
                <div style={{ padding: '16px 16px 20px', borderBottom: '1px solid #2a2a2a' }}>

                    {/* 카테고리 태그 */}
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '14px', flexWrap: 'wrap' }}>
                        <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: '5px',
                            backgroundColor: '#2a2a2a', color: '#bbb',
                            fontSize: '13px', padding: '4px 10px', borderRadius: '14px',
                        }}>
                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="3" y="3" width="18" height="18" rx="2" /><line x1="9" y1="9" x2="15" y2="9" /><line x1="9" y1="15" x2="12" y2="15" />
                            </svg>
                            취미 &gt;
                        </span>
                        <span style={{
                            display: 'inline-flex', alignItems: 'center', gap: '5px',
                            backgroundColor: '#c0392b', color: '#ffcdd2',
                            fontSize: '13px', fontWeight: '600', padding: '4px 10px', borderRadius: '14px',
                        }}>
                            🔥 인기글 &gt;
                        </span>
                    </div>

                    {/* 작성자 */}
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '16px' }}>
                        <Avatar name={post.title} size={44} />
                        <div>
                            <p style={{ color: '#f0f0f0', fontSize: '15px', fontWeight: '600', margin: '0 0 2px' }}>
                                {post.location ? `${post.location}주민` : 'dndkdksn'}
                            </p>
                            <p style={{ color: '#888', fontSize: '12px', margin: 0 }}>
                                {post.location} 인증 1회 · {post.timeAgo}
                            </p>
                        </div>
                    </div>

                    {/* 제목 */}
                    <h1 style={{ color: '#f0f0f0', fontSize: '20px', fontWeight: '700', lineHeight: '1.35', margin: '0 0 14px' }}>
                        {post.title}
                    </h1>

                    {/* 본문 내용 */}
                    <p style={{ color: '#d0d0d0', fontSize: '15px', lineHeight: '1.8', margin: '0 0 20px', whiteSpace: 'pre-line' }}>
                        {post.content}
                        {'\n\n낮에 시간 되시는분들 계시면 산책이나 커피한잔해요!'}
                    </p>

                    {/* 추천 태그 */}
                    <div style={{ marginBottom: '16px' }}>
                        <p style={{ color: '#888', fontSize: '13px', margin: '0 0 8px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                            추천 태그
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                                <circle cx="12" cy="12" r="9" /><line x1="12" y1="8" x2="12" y2="12" /><circle cx="12" cy="16" r="0.5" fill="currentColor" />
                            </svg>
                        </p>
                        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                            {['#산책', '#커피'].map(tag => (
                                <span key={tag} style={{ color: '#4a9eff', fontSize: '14px', cursor: 'pointer' }}>{tag}</span>
                            ))}
                        </div>
                    </div>

                    {/* 조회수 */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#666', fontSize: '13px', marginBottom: '16px' }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" /><circle cx="12" cy="12" r="3" />
                        </svg>
                        {post.views}명이 봤어요
                    </div>

                    {/* 공감 / 저장 버튼 */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <button
                            onClick={() => setLiked(l => !l)}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '6px',
                                backgroundColor: liked ? '#ff7043' : '#2a2a2a',
                                color: liked ? 'white' : '#ccc',
                                border: 'none', borderRadius: '20px',
                                padding: '10px 18px', fontSize: '14px', fontWeight: '600',
                                cursor: 'pointer', fontFamily: 'inherit', transition: 'all .15s',
                            }}
                        >
                            <LikeIcon size={15} />
                            공감하기 {post.likes ? post.likes + (liked ? 1 : 0) : (liked ? 1 : '')}
                        </button>

                        <button
                            onClick={() => setSaved(s => !s)}
                            style={{
                                backgroundColor: saved ? '#333' : '#2a2a2a',
                                color: saved ? '#ff7043' : '#ccc',
                                border: 'none', borderRadius: '20px',
                                padding: '10px 18px', fontSize: '14px', fontWeight: '600',
                                cursor: 'pointer', fontFamily: 'inherit', transition: 'all .15s',
                            }}
                        >
                            저장 {saved ? '✓' : ''}
                        </button>
                    </div>
                </div>

                {/* 댓글 섹션 */}
                <div>
                    {/* 댓글 헤더 */}
                    <div style={{
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        padding: '14px 16px', borderBottom: '1px solid #2a2a2a',
                    }}>
                        <span style={{ color: '#f0f0f0', fontSize: '15px', fontWeight: '600' }}>
                            댓글 {totalComments}
                        </span>
                        <div style={{ display: 'flex', gap: '4px' }}>
                            {['등록순', '최신순'].map(order => (
                                <button
                                    key={order}
                                    onClick={() => setSortOrder(order)}
                                    style={{
                                        background: 'none', border: 'none', cursor: 'pointer',
                                        color: sortOrder === order ? '#f0f0f0' : '#888',
                                        fontSize: '13px', fontWeight: sortOrder === order ? '600' : '400',
                                        fontFamily: 'inherit', padding: '4px 6px',
                                    }}
                                >
                                    {order}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* 댓글 목록 */}
                    {comments.length === 0 ? (
                        <div style={{ padding: '40px 16px', textAlign: 'center', color: '#666', fontSize: '14px' }}>
                            첫 번째 댓글을 남겨보세요!
                        </div>
                    ) : (
                        comments.map(comment => (
                            <CommentItem
                                key={comment.id}
                                comment={comment}
                                onReply={handleReply}
                            />
                        ))
                    )}
                </div>

                <div ref={bottomRef} />
            </div>

            {/* ── 댓글 입력창 ── */}
            <div style={{
                borderTop: '1px solid #2a2a2a',
                backgroundColor: '#1a1a1a',
                flexShrink: 0,
            }}>
                {/* 답글 대상 표시 */}
                {replyTarget && (
                    <div style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '8px 16px',
                        backgroundColor: '#222',
                        borderBottom: '1px solid #2a2a2a',
                    }}>
                        <span style={{ color: '#aaa', fontSize: '12px' }}>
                            <span style={{ color: '#ff7043' }}>@{replyTarget.name}</span>에게 답글 작성 중
                        </span>
                        <button onClick={cancelReply} style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: '18px', lineHeight: 1 }}>×</button>
                    </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px' }}>
                    {/* 이미지 / 위치 버튼 */}
                    <button style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', padding: '4px', display: 'flex' }}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" stroke="none" /><path d="M21 15l-5-5L5 21" strokeLinecap="round" />
                        </svg>
                    </button>
                    <button style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', padding: '4px', display: 'flex' }}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                        </svg>
                    </button>

                    {/* 입력 필드 */}
                    <div style={{
                        flex: 1,
                        display: 'flex', alignItems: 'center',
                        backgroundColor: '#2a2a2a',
                        borderRadius: '22px', padding: '0 14px', gap: '8px',
                    }}>
                        <input
                            ref={inputRef}
                            value={commentText}
                            onChange={e => setCommentText(e.target.value)}
                            onKeyDown={handleKeyDown}
                            onCompositionStart={() => setIsComposing(true)}
                            onCompositionEnd={() => setIsComposing(false)}
                            placeholder="댓글을 입력해주세요."
                            style={{
                                flex: 1, background: 'none', border: 'none', outline: 'none',
                                color: '#f0f0f0', fontSize: '14px', padding: '11px 0',
                                fontFamily: 'inherit',
                            }}
                        />
                        <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '18px', flexShrink: 0 }}>
                            🙂
                        </button>
                    </div>

                    {/* 전송 버튼 */}
                    <button
                        onClick={sendComment}
                        style={{
                            width: '38px', height: '38px', borderRadius: '50%',
                            backgroundColor: commentText.trim() ? '#ff7043' : '#2a2a2a',
                            border: 'none', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            flexShrink: 0, transition: 'background .15s',
                        }}
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round">
                            <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    )
}