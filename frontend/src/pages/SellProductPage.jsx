import { useState } from 'react'

export default function SellProductPage({ onClose }) {
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [priceMode, setPriceMode] = useState('sell')   // 'sell' | 'free'
    const [price, setPrice] = useState('')
    const [allowOffer, setAllowOffer] = useState(true)
    const [tradeLocation, setTradeLocation] = useState('향동고등학교 앞')
    const [samePost, setSamePost] = useState(false)
    const [imageCount] = useState(0)

    const isValid = title.trim().length >= 2

    const handleSubmit = () => {
        if (!isValid) return
        alert('상품이 등록되었습니다!')
        onClose()
    }

    return (
        <div style={{
            position: 'fixed', inset: 0,
            backgroundColor: '#1a1a1a',
            zIndex: 500,
            display: 'flex', flexDirection: 'column',
            maxWidth: '430px', margin: '0 auto',
            animation: 'slideUpFull .28s cubic-bezier(.32,.72,0,1)',
        }}>
            <style>{`@keyframes slideUpFull { from{opacity:0;transform:translateY(100%)} to{opacity:1;transform:translateY(0)} }`}</style>

            {/* ── 헤더 ── */}
            <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '14px 16px',
                borderBottom: '1px solid #2a2a2a',
                flexShrink: 0,
            }}>
                <button
                    onClick={onClose}
                    style={{ background: 'none', border: 'none', color: '#f0f0f0', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center' }}
                >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                        <path d="M18 6L6 18M6 6l12 12" />
                    </svg>
                </button>

                <h1 style={{ color: '#f0f0f0', fontSize: '17px', fontWeight: '700', margin: 0 }}>내 물건 팔기</h1>

                <button style={{ background: 'none', border: 'none', color: '#888', cursor: 'pointer', fontSize: '14px', fontFamily: 'inherit' }}>
                    임시저장
                </button>
            </div>

            {/* ── 스크롤 본문 ── */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '20px 16px 100px' }}>

                {/* 이미지 업로드 */}
                <div style={{ marginBottom: '24px' }}>
                    <button style={{
                        width: '80px', height: '80px', borderRadius: '10px',
                        border: '1.5px solid #3a3a3a',
                        backgroundColor: '#252525',
                        display: 'flex', flexDirection: 'column',
                        alignItems: 'center', justifyContent: 'center',
                        gap: '4px', cursor: 'pointer',
                    }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="1.8">
                            <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2v11z" />
                            <circle cx="12" cy="13" r="4" />
                        </svg>
                        <span style={{ color: '#888', fontSize: '12px' }}>{imageCount}/10</span>
                    </button>
                </div>

                {/* 제목 */}
                <div style={{ marginBottom: '20px' }}>
                    <Label>제목</Label>
                    <input
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        placeholder="제목을 입력해주세요."
                        maxLength={100}
                        style={inputStyle}
                    />
                </div>

                {/* 자세한 설명 */}
                <div style={{ marginBottom: '16px' }}>
                    <Label>자세한 설명</Label>
                    <textarea
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        placeholder={`향동동에 올릴 게시글 내용을 작성해 주세요. (판매 금지 물품은 게시가 제한될 수 있어요.)\n\n신뢰할 수 있는 거래를 위해 자세히 적어주세요. 과학기술정보통신부, 한국 인터넷진흥원과 함께 해요.`}
                        rows={6}
                        style={{ ...inputStyle, resize: 'none', lineHeight: '1.6' }}
                    />
                </div>

                {/* 자주 쓰는 문구 */}
                <div style={{ marginBottom: '28px' }}>
                    <button style={{
                        backgroundColor: '#2a2a2a',
                        border: 'none', borderRadius: '8px',
                        padding: '8px 14px',
                        color: '#ccc', fontSize: '13px',
                        cursor: 'pointer', fontFamily: 'inherit',
                    }}>
                        자주 쓰는 문구
                    </button>
                </div>

                {/* 가격 */}
                <div style={{ marginBottom: '20px' }}>
                    <Label>가격</Label>

                    {/* 판매하기 / 나눔하기 탭 */}
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                        {[
                            { id: 'sell', label: '판매하기' },
                            { id: 'free', label: '나눔하기' },
                        ].map(({ id, label }) => (
                            <button
                                key={id}
                                onClick={() => setPriceMode(id)}
                                style={{
                                    padding: '8px 18px',
                                    borderRadius: '20px',
                                    border: '1.5px solid',
                                    borderColor: priceMode === id ? '#f0f0f0' : '#3a3a3a',
                                    backgroundColor: priceMode === id ? '#f0f0f0' : 'transparent',
                                    color: priceMode === id ? '#111' : '#888',
                                    fontSize: '14px', fontWeight: priceMode === id ? '600' : '400',
                                    cursor: 'pointer', fontFamily: 'inherit',
                                    transition: 'all .15s',
                                }}
                            >
                                {label}
                            </button>
                        ))}
                    </div>

                    {/* 가격 입력 */}
                    {priceMode === 'sell' && (
                        <div style={{ position: 'relative' }}>
                            <span style={{
                                position: 'absolute', left: '16px', top: '50%',
                                transform: 'translateY(-50%)',
                                color: '#888', fontSize: '15px',
                            }}>₩</span>
                            <input
                                value={price}
                                onChange={e => {
                                    const v = e.target.value.replace(/[^0-9]/g, '')
                                    setPrice(v ? Number(v).toLocaleString() : '')
                                }}
                                placeholder="가격을 입력해주세요."
                                inputMode="numeric"
                                style={{ ...inputStyle, paddingLeft: '32px', paddingRight: '40px' }}
                            />
                            <button style={{
                                position: 'absolute', right: '14px', top: '50%',
                                transform: 'translateY(-50%)',
                                background: 'none', border: 'none',
                                color: '#888', cursor: 'pointer', padding: 0,
                            }}>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M9 18l6-6-6-6" />
                                </svg>
                            </button>
                        </div>
                    )}

                    {/* 가격 제안 받기 */}
                    {priceMode === 'sell' && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '12px' }}>
                            <button
                                onClick={() => setAllowOffer(o => !o)}
                                style={{
                                    width: '22px', height: '22px',
                                    borderRadius: '4px',
                                    border: 'none',
                                    backgroundColor: allowOffer ? '#ff7043' : '#3a3a3a',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    cursor: 'pointer', flexShrink: 0, transition: 'background .15s',
                                }}
                            >
                                {allowOffer && (
                                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round">
                                        <path d="M20 6L9 17l-5-5" />
                                    </svg>
                                )}
                            </button>
                            <span style={{ color: '#d0d0d0', fontSize: '14px' }}>가격 제안 받기</span>
                        </div>
                    )}
                </div>

                <Divider />

                {/* 거래 정보 */}
                <div style={{ marginBottom: '20px' }}>
                    <Label>거래 정보</Label>

                    {/* 거래 희망 장소 */}
                    <div style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '14px 16px',
                        border: '1px solid #3a3a3a', borderRadius: '10px',
                        backgroundColor: '#252525',
                        marginBottom: '14px',
                    }}>
                        <span style={{ color: '#f0f0f0', fontSize: '15px', fontWeight: '500' }}>거래 희망 장소</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: '#aaa', fontSize: '14px' }}>{tradeLocation}</span>
                            <button
                                onClick={() => setTradeLocation('')}
                                style={{
                                    width: '20px', height: '20px', borderRadius: '50%',
                                    backgroundColor: '#555', border: 'none',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    cursor: 'pointer', flexShrink: 0,
                                }}
                            >
                                <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                                    <path d="M18 6L6 18M6 6l12 12" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    {/* 보여줄 동네 선택 */}
                    <button style={{
                        background: 'none', border: 'none',
                        color: '#888', fontSize: '14px',
                        cursor: 'pointer', fontFamily: 'inherit',
                        display: 'flex', alignItems: 'center', gap: '4px',
                        padding: 0,
                    }}>
                        보여줄 동네 선택
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M9 18l6-6-6-6" />
                        </svg>
                    </button>
                </div>

                <Divider />

                {/* 일산3동에 같은 글 올리기 토글 */}
                <div style={{ paddingTop: '4px' }}>
                    <div style={{
                        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        padding: '14px 0', marginBottom: '10px',
                    }}>
                        <span style={{ color: '#888', fontSize: '15px' }}>일산3동에 같은 글 올리기</span>
                        <button
                            onClick={() => setSamePost(s => !s)}
                            style={{
                                width: '46px', height: '26px',
                                borderRadius: '13px',
                                backgroundColor: samePost ? '#ff7043' : '#3a3a3a',
                                border: 'none', cursor: 'pointer',
                                position: 'relative', transition: 'background .2s',
                            }}
                        >
                            <div style={{
                                position: 'absolute',
                                top: '3px',
                                left: samePost ? '23px' : '3px',
                                width: '20px', height: '20px',
                                borderRadius: '50%',
                                backgroundColor: 'white',
                                transition: 'left .2s',
                            }} />
                        </button>
                    </div>

                    {/* 경고 메시지 */}
                    <div style={{
                        backgroundColor: '#252525',
                        borderRadius: '10px',
                        padding: '12px 14px',
                        display: 'flex', gap: '10px', alignItems: 'flex-start',
                    }}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#888" strokeWidth="2" style={{ flexShrink: 0, marginTop: '1px' }}>
                            <circle cx="12" cy="12" r="10" />
                            <line x1="12" y1="8" x2="12" y2="12" />
                            <circle cx="12" cy="16" r="0.5" fill="#888" />
                        </svg>
                        <p style={{ color: '#888', fontSize: '13px', lineHeight: '1.5', margin: 0 }}>
                            일산3동에서 동네인증이 필요해요. 지금은 글을 작성중인 향동동에만 글을 올릴 수 있어요.
                        </p>
                    </div>
                </div>
            </div>

            {/* ── 하단 작성 완료 버튼 ── */}
            <div style={{
                padding: '12px 16px',
                borderTop: '1px solid #2a2a2a',
                backgroundColor: '#1a1a1a',
                flexShrink: 0,
            }}>
                <button
                    onClick={handleSubmit}
                    disabled={!isValid}
                    style={{
                        width: '100%',
                        padding: '16px',
                        borderRadius: '12px',
                        border: 'none',
                        backgroundColor: isValid ? '#ff7043' : '#3a3a3a',
                        color: isValid ? 'white' : '#666',
                        fontSize: '16px', fontWeight: '700',
                        cursor: isValid ? 'pointer' : 'not-allowed',
                        fontFamily: 'inherit',
                        transition: 'all .15s',
                    }}
                >
                    작성 완료
                </button>
            </div>
        </div>
    )
}

/* ── 공통 서브 컴포넌트 ── */
function Label({ children }) {
    return (
        <p style={{
            color: '#f0f0f0', fontSize: '15px', fontWeight: '600',
            margin: '0 0 10px',
        }}>
            {children}
        </p>
    )
}

function Divider() {
    return <div style={{ height: '1px', backgroundColor: '#2a2a2a', margin: '20px 0' }} />
}

const inputStyle = {
    width: '100%',
    backgroundColor: '#252525',
    border: '1px solid #3a3a3a',
    borderRadius: '10px',
    padding: '13px 16px',
    color: '#f0f0f0',
    fontSize: '15px',
    outline: 'none',
    fontFamily: 'inherit',
    boxSizing: 'border-box',
}