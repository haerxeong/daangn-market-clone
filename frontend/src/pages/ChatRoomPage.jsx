import { useState, useRef, useEffect } from 'react'

// 채팅방별 더미 메시지 데이터
const DUMMY_MESSAGES = {
    1: [
        { id: 1, from: 'other', text: '서울 서대문구 홍제내로 32 1, 2층\nhttps://naver.me/xPpXASbb', time: '오후 2:11', isLink: true },
        { id: 2, from: 'other', text: '할리스 홍제천점 입니다:)', time: '오후 2:12' },
        { id: 3, from: 'me', text: '넵 좋습니다!!', time: '오후 2:15' },
        { id: 4, from: 'other', text: '할리스 앞에서 뵙겠습니다 ㅎ', time: '오후 2:15' },
        { id: 5, from: 'me', text: '넵 이따뵐게요~~', time: '오후 2:16', heart: 1 },
        { id: 6, from: 'me', text: '저 지금 할리스 문쪽에 있습니다!', time: '오후 5:55' },
        { id: 7, from: 'other', text: '넵! 저도 빨리 가겠습니당!', time: '오후 5:56', heart: 1 },
    ],
    2: [
        { id: 1, from: 'other', text: '안녕하세요! 아직 판매중인가요?', time: '오후 1:00' },
        { id: 2, from: 'me', text: '네 판매중입니다!', time: '오후 1:05' },
        { id: 3, from: 'other', text: '스티커를 보냈어요.', time: '오후 1:10', isSticker: true },
    ],
    3: [
        { id: 1, from: 'other', text: '혹시 직거래 가능하신가요?', time: '오후 3:00' },
        { id: 2, from: 'me', text: '네 가능합니다', time: '오후 3:05' },
        { id: 3, from: 'other', text: '스티커를 보냈어요.', time: '오후 3:10', isSticker: true },
    ],
    4: [
        { id: 1, from: 'me', text: '안녕하세요 혹시 네고 가능한가요?', time: '오전 11:00' },
        { id: 2, from: 'other', text: '362112님, 거래 잘 하셨나요? 거래한 이웃에게 따뜻한 후기를 남겨보세요!', time: '오전 11:30', isSystem: true },
    ],
    5: [
        { id: 1, from: 'other', text: '오늘 시간 어려우실까요..🥺', time: '오후 4:00' },
        { id: 2, from: 'me', text: '죄송해요 오늘은 좀 어렵고 내일은 어떠세요?', time: '오후 4:10' },
    ],
}

export default function ChatRoomPage({ chat, onBack }) {
    const [input, setInput] = useState('')
    const [messages, setMessages] = useState(DUMMY_MESSAGES[chat.id] || [])
    const [isComposing, setIsComposing] = useState(false)
    const bottomRef = useRef(null)
    const inputRef = useRef(null)

    // 최초 렌더링 시 스크롤 맨 아래로
    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'instant' })
    }, [])

    const sendMessage = () => {
        const text = input.trim()
        if (!text) return

        const newMsg = {
            id: Date.now(),
            from: 'me',
            text,
            time: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
        }
        setMessages(prev => [...prev, newMsg])
        setInput('')

        // 전송 후 스크롤 맨 아래로
        setTimeout(() => {
            bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
        }, 50)
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !isComposing && !e.shiftKey) {
            e.preventDefault()
            sendMessage()
        }
    }

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: '#1a1a1a',
            zIndex: 300,
            display: 'flex',
            flexDirection: 'column',
            maxWidth: '430px',
            margin: '0 auto',
            animation: 'slideInRoom .28s cubic-bezier(.32,.72,0,1)',
        }}>
            <style>{`
                @keyframes slideInRoom {
                    from { opacity:0; transform:translateX(100%); }
                    to   { opacity:1; transform:translateX(0); }
                }
            `}</style>

            {/* ── 헤더 ── */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                padding: '10px 12px',
                borderBottom: '1px solid #2a2a2a',
                gap: '4px',
                flexShrink: 0,
            }}>
                <button onClick={onBack} style={{ background: 'none', border: 'none', color: '#f0f0f0', cursor: 'pointer', padding: '6px', display: 'flex' }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                        <path d="M15 18l-6-6 6-6" />
                    </svg>
                </button>

                {/* 이름 + 매너온도 + 응답속도 */}
                <div style={{ flex: 1, textAlign: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                        <span style={{ color: '#f0f0f0', fontSize: '16px', fontWeight: '700' }}>{chat.name}</span>
                        <span style={{
                            backgroundColor: '#ff7043',
                            color: 'white',
                            fontSize: '12px',
                            fontWeight: '700',
                            padding: '2px 8px',
                            borderRadius: '10px',
                        }}>55°C</span>
                    </div>
                    <p style={{ color: '#888', fontSize: '12px', margin: 0 }}>보통 10분 이내 응답</p>
                </div>

                {/* 우측 아이콘 */}
                <div style={{ display: 'flex', gap: '4px' }}>
                    <button style={{ background: 'none', border: 'none', color: '#f0f0f0', cursor: 'pointer', padding: '6px', display: 'flex' }}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                            <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8 19.79 19.79 0 01.22 1.18 2 2 0 012.22 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.09a16 16 0 006 6l.56-.56a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92z" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                    </button>
                    <button style={{ background: 'none', border: 'none', color: '#f0f0f0', cursor: 'pointer', padding: '6px', display: 'flex' }}>
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                            <circle cx="12" cy="5" r="1.5" /><circle cx="12" cy="12" r="1.5" /><circle cx="12" cy="19" r="1.5" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* ── 상품 배너 ── */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '12px 16px',
                borderBottom: '1px solid #2a2a2a',
                flexShrink: 0,
            }}>
                <img
                    src={chat.img}
                    alt="상품"
                    style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover', flexShrink: 0 }}
                    onError={e => e.target.style.display = 'none'}
                />
                <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ color: '#888', fontSize: '12px', margin: '0 0 2px' }}>거래완료</p>
                    <p style={{ color: '#f0f0f0', fontSize: '14px', fontWeight: '600', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        다이슨 에어스트레이트 (케이스 포함)
                    </p>
                    <p style={{ color: '#f0f0f0', fontSize: '14px', fontWeight: '700', margin: '2px 0 0' }}>
                        305,000원 <span style={{ color: '#888', fontWeight: '400', fontSize: '13px' }}>(가격제안불가)</span>
                    </p>
                </div>
            </div>

            {/* ── 후기 버튼 ── */}
            <div style={{ padding: '10px 16px', borderBottom: '1px solid #2a2a2a', flexShrink: 0 }}>
                <button style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    backgroundColor: '#2a2a2a',
                    border: 'none',
                    borderRadius: '8px',
                    padding: '9px 14px',
                    color: '#e0e0e0',
                    fontSize: '13px',
                    fontWeight: '600',
                    cursor: 'pointer',
                    fontFamily: 'inherit',
                }}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z" />
                    </svg>
                    보낸 후기 보기
                </button>
            </div>

            {/* ── 메시지 목록 ── */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px' }}>
                {messages.map((msg, i) => {
                    const isMe = msg.from === 'me'
                    const showAvatar = !isMe && (i === 0 || messages[i - 1]?.from === 'me')

                    return (
                        <div key={msg.id} style={{ marginBottom: '8px' }}>
                            {/* 상대방 아바타 */}
                            {!isMe && (
                                <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
                                    <div style={{ width: '36px', flexShrink: 0 }}>
                                        {showAvatar && (
                                            <div style={{
                                                width: '36px', height: '36px', borderRadius: '50%',
                                                backgroundColor: '#3a3a3a',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            }}>
                                                <svg width="18" height="18" viewBox="0 0 24 24" fill="#888">
                                                    <circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.582-7 8-7s8 3 8 7" />
                                                </svg>
                                            </div>
                                        )}
                                    </div>

                                    <div style={{ maxWidth: '70%' }}>
                                        {/* 링크 미리보기 */}
                                        {msg.isLink ? (
                                            <div style={{
                                                backgroundColor: '#2a2a2a', borderRadius: '12px 12px 12px 2px',
                                                overflow: 'hidden',
                                            }}>
                                                <div style={{ padding: '10px 14px', borderBottom: '1px solid #3a3a3a' }}>
                                                    <p style={{ color: '#d0d0d0', fontSize: '14px', lineHeight: '1.5', margin: 0, whiteSpace: 'pre-line' }}>{msg.text}</p>
                                                </div>
                                                {/* 네이버 지도 미리보기 */}
                                                <div style={{
                                                    backgroundColor: 'white', padding: '24px',
                                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                }}>
                                                    <div style={{ textAlign: 'center' }}>
                                                        <div style={{
                                                            width: '60px', height: '72px', margin: '0 auto 6px',
                                                            background: 'linear-gradient(to bottom, #4CAF50, #2196F3)',
                                                            clipPath: 'ellipse(50% 40% at 50% 35%)',
                                                            position: 'relative',
                                                        }}>
                                                            <div style={{
                                                                position: 'absolute', top: '30%', left: '50%', transform: 'translate(-50%,-50%)',
                                                                width: '28px', height: '28px', borderRadius: '50%',
                                                                background: 'linear-gradient(135deg, #1565C0, #1976D2)',
                                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                                                color: 'white', fontSize: '14px', fontWeight: '900',
                                                            }}>N</div>
                                                        </div>
                                                        <p style={{ color: '#888', fontSize: '11px', margin: 0 }}>https://naver.me/xPpXASbb</p>
                                                    </div>
                                                </div>
                                                <div style={{ padding: '8px 14px' }}>
                                                    <p style={{ color: '#888', fontSize: '12px', margin: 0 }}>https://naver.me/xPpXASbb</p>
                                                </div>
                                            </div>
                                        ) : msg.isSticker ? (
                                            <div style={{ fontSize: '40px', padding: '4px' }}>🧡</div>
                                        ) : msg.isSystem ? (
                                            <div style={{
                                                backgroundColor: '#252525', borderRadius: '12px',
                                                padding: '12px 14px',
                                                border: '1px solid #3a3a3a',
                                            }}>
                                                <p style={{ color: '#aaa', fontSize: '13px', lineHeight: '1.5', margin: 0 }}>{msg.text}</p>
                                            </div>
                                        ) : (
                                            <div style={{
                                                backgroundColor: '#2a2a2a',
                                                borderRadius: '12px 12px 12px 2px',
                                                padding: '10px 14px',
                                            }}>
                                                <p style={{ color: '#e0e0e0', fontSize: '15px', lineHeight: '1.5', margin: 0 }}>{msg.text}</p>
                                            </div>
                                        )}

                                        <p style={{ color: '#666', fontSize: '11px', margin: '4px 0 0 4px' }}>{msg.time}</p>

                                        {/* 하트 이모지 반응 */}
                                        {msg.heart && (
                                            <div style={{
                                                display: 'inline-flex', alignItems: 'center', gap: '3px',
                                                backgroundColor: '#2a2a2a', borderRadius: '10px',
                                                padding: '3px 8px', marginTop: '4px',
                                                fontSize: '13px',
                                            }}>
                                                🧡 <span style={{ color: '#aaa', fontSize: '12px' }}>{msg.heart}</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* 내 메시지 */}
                            {isMe && (
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                                    <div style={{
                                        backgroundColor: '#ff7043',
                                        borderRadius: '12px 12px 2px 12px',
                                        padding: '10px 14px',
                                        maxWidth: '70%',
                                    }}>
                                        <p style={{ color: 'white', fontSize: '15px', lineHeight: '1.5', margin: 0 }}>{msg.text}</p>
                                    </div>
                                    <p style={{ color: '#666', fontSize: '11px', margin: 0 }}>{msg.time}</p>
                                    {msg.heart && (
                                        <div style={{
                                            display: 'inline-flex', alignItems: 'center', gap: '3px',
                                            backgroundColor: '#2a2a2a', borderRadius: '10px',
                                            padding: '3px 8px', fontSize: '13px',
                                        }}>
                                            🧡 <span style={{ color: '#aaa', fontSize: '12px' }}>{msg.heart}</span>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    )
                })}
                <div ref={bottomRef} />
            </div>

            {/* ── 입력창 ── */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '10px 12px',
                borderTop: '1px solid #2a2a2a',
                flexShrink: 0,
                backgroundColor: '#1a1a1a',
            }}>
                {/* + 버튼 */}
                <button style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', padding: '4px', flexShrink: 0, display: 'flex' }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <circle cx="12" cy="12" r="10" /><path d="M12 8v8M8 12h8" />
                    </svg>
                </button>

                {/* 텍스트 입력 */}
                <div style={{
                    flex: 1,
                    display: 'flex',
                    alignItems: 'center',
                    backgroundColor: '#2a2a2a',
                    borderRadius: '22px',
                    padding: '0 14px',
                    gap: '8px',
                }}>
                    <input
                        ref={inputRef}
                        value={input}
                        onChange={e => setInput(e.target.value)}
                        onKeyDown={handleKeyDown}
                        onCompositionStart={() => setIsComposing(true)}
                        onCompositionEnd={() => setIsComposing(false)}
                        placeholder="메시지 보내기"
                        style={{
                            flex: 1,
                            background: 'none',
                            border: 'none',
                            outline: 'none',
                            color: '#f0f0f0',
                            fontSize: '15px',
                            padding: '11px 0',
                            fontFamily: 'inherit',
                        }}
                    />
                    {/* 이모지 버튼 */}
                    <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px', padding: '2px', flexShrink: 0, position: 'relative' }}>
                        🙂
                        <span style={{
                            position: 'absolute', top: '-2px', right: '-2px',
                            width: '7px', height: '7px', borderRadius: '50%',
                            backgroundColor: '#ff7043', border: '1.5px solid #2a2a2a',
                        }} />
                    </button>
                </div>

                {/* 전송 버튼 */}
                <button
                    onClick={sendMessage}
                    style={{
                        width: '38px', height: '38px', borderRadius: '50%',
                        backgroundColor: input.trim() ? '#ff7043' : '#2a2a2a',
                        border: 'none', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        flexShrink: 0, transition: 'background 0.15s',
                    }}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round">
                        <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" />
                    </svg>
                </button>
            </div>
        </div>
    )
}