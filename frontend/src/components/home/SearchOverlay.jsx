function BackIcon() {
    return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
                d="M15 6L9 12L15 18"
                stroke="white"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

function CameraIcon() {
    return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
                d="M4 7.5A2.5 2.5 0 0 1 6.5 5h1.2a1 1 0 0 0 .8-.4l.5-.7A2 2 0 0 1 10.6 3h2.8a2 2 0 0 1 1.6.9l.5.7a1 1 0 0 0 .8.4h1.2A2.5 2.5 0 0 1 20 7.5v9A2.5 2.5 0 0 1 17.5 19h-11A2.5 2.5 0 0 1 4 16.5v-9Z"
                stroke="#d1d5db"
                strokeWidth="1.8"
            />
            <circle cx="12" cy="12" r="3.2" stroke="#d1d5db" strokeWidth="1.8" />
        </svg>
    )
}

function ClockIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9" stroke="#9ca3af" strokeWidth="1.8" />
            <path
                d="M12 7v5l3 2"
                stroke="#9ca3af"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

function CloseXIcon() {
    return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path
                d="M6 6l12 12M18 6L6 18"
                stroke="#9ca3af"
                strokeWidth="2"
                strokeLinecap="round"
            />
        </svg>
    )
}

const categories = [
    { icon: '🧑‍🔧', label: '알바' },
    { icon: '🏠', label: '부동산' },
    { icon: '🚙', label: '중고차' },
    { icon: '🧡', label: '모임' },
    { icon: '🌅', label: '동네' },
    { icon: '☰', label: '전체' },
]

const recentKeywords = [
    '데크',
    '스케이트보드',
    '보드',
    '더뮤지엄비지터',
    '더콜디스트모먼트',
    '프렌치오브',
    '에듀플레이어 cd',
    '에듀플레이어',
    'Cd player',
    '이우가마카라스',
    '필통',
    '에디파이어',
]

export default function SearchOverlay({ onClose }) {
    return (
        <div className="fixed inset-0 z-[200] bg-[#0c1018] text-white">
            <div className="mx-auto min-h-screen w-full max-w-[430px] overflow-y-auto bg-[#0c1018]">
                <div className="px-4 pb-8 pt-6">
                    <div className="mb-5 flex items-center gap-3">
                        <button onClick={onClose} className="shrink-0">
                            <BackIcon />
                        </button>

                        <div className="flex flex-1 items-center rounded-[18px] bg-[#171d29] px-5 py-4">
                            <span className="text-[17px] text-[#7d8593]">향동동 근처에서 검색</span>
                            <div className="ml-auto">
                                <CameraIcon />
                            </div>
                        </div>

                        <button
                            onClick={onClose}
                            className="shrink-0 text-[18px] font-medium text-white"
                        >
                            닫기
                        </button>
                    </div>

                    <div className="mb-9 flex gap-5 overflow-x-auto">
                        {categories.map((item) => (
                            <div key={item.label} className="flex min-w-[68px] flex-col items-center gap-3">
                                <div className="flex h-[58px] w-[58px] items-center justify-center rounded-[20px] bg-[#151b27] text-[28px]">
                                    {item.icon}
                                </div>
                                <span className="text-[16px] text-white">{item.label}</span>
                            </div>
                        ))}
                    </div>

                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-[18px] font-bold text-white">당근 소식</h2>
                        <button className="text-[17px] text-[#b0b5c0]">더보기</button>
                    </div>

                    <div className="mb-12 flex items-center gap-3 rounded-[16px] bg-[#151b27] px-4 py-5">
                        <span className="text-[26px]">🎪</span>
                        <span className="text-[17px] text-white">놓치면 아쉬운 동네 행사</span>
                    </div>

                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-[18px] font-bold text-white">최근 검색</h2>
                        <button className="text-[17px] text-[#b0b5c0]">전체 삭제</button>
                    </div>

                    <div className="flex flex-col">
                        {recentKeywords.map((keyword) => (
                            <div
                                key={keyword}
                                className="flex items-center gap-4 py-5"
                            >
                                <ClockIcon />
                                <span className="flex-1 text-[18px] text-white">{keyword}</span>
                                <button>
                                    <CloseXIcon />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}