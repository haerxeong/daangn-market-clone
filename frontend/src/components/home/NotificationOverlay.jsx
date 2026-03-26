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

function TrashIcon() {
    return (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
            <path
                d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"
                stroke="white"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

function SettingIcon() {
    return (
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
            <path
                d="M12 8.5A3.5 3.5 0 1 0 12 15.5A3.5 3.5 0 1 0 12 8.5Z"
                stroke="white"
                strokeWidth="1.8"
            />
            <path
                d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.02.02a2 2 0 1 1-2.83 2.83l-.02-.02a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.56V21a2 2 0 1 1-4 0v-.03a1.7 1.7 0 0 0-1.03-1.56 1.7 1.7 0 0 0-1.87.34l-.02.02a2 2 0 1 1-2.83-2.83l.02-.02A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.57-1.03H3a2 2 0 1 1 0-4h.03A1.7 1.7 0 0 0 4.6 8a1.7 1.7 0 0 0-.34-1.87l-.02-.02a2 2 0 1 1 2.83-2.83l.02.02A1.7 1.7 0 0 0 8.96 3a1.7 1.7 0 0 0 1.03-1.56V1.4a2 2 0 1 1 4 0v.03A1.7 1.7 0 0 0 15.04 3a1.7 1.7 0 0 0 1.87-.34l.02-.02a2 2 0 1 1 2.83 2.83l-.02.02A1.7 1.7 0 0 0 19.4 8a1.7 1.7 0 0 0 1.57 1.03H21a2 2 0 1 1 0 4h-.03A1.7 1.7 0 0 0 19.4 15Z"
                stroke="white"
                strokeWidth="1.6"
            />
        </svg>
    )
}

function MoreIcon() {
    return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="#b8b8c2">
            <circle cx="12" cy="5" r="1.7" />
            <circle cx="12" cy="12" r="1.7" />
            <circle cx="12" cy="19" r="1.7" />
        </svg>
    )
}

const notifications = [
    {
        type: '조회 물품 할인',
        time: '21시간 전',
        title: '최근 본 "스케이트보드"의 가격이 10,000원에서 7,000원으로 떨어졌어요',
        highlight: '가격 내림 3,000원 ↓',
        extra: '3건 더보기',
        image:
            'https://images.unsplash.com/photo-1547447134-cd3f5c716030?w=200&h=200&fit=crop',
        icon: '↓',
    },
    {
        type: '추천 컨텐츠',
        time: '5일 전',
        title:
            '362112님을 위한 (2,890,000원) 제네렉 8330A 1조+GLM포함 풀박스+스탠드(9개월 사용)',
        image:
            'https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop',
        icon: '👍',
    },
    {
        type: '동네지도 이벤트',
        time: '10일 전',
        title: '지금 배스킨라빈스 선착순 할인 시작!',
        icon: '📍',
    },
    {
        type: '관심 물품 할인',
        time: '18일 전',
        title:
            '찐찌감튀님이 "디키즈 874" 가격을 29,000원에서 28,000원으로 할인했어요.',
        highlight: '가격 내림 1,000원 ↓',
        image:
            'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=200&h=200&fit=crop',
        icon: '🧡',
    },
    {
        type: '관심 물품',
        time: '19일 전',
        title:
            '"회색 동물 인형 필통" 에 구매하고 싶은 가격을 제안해 보세요. 판매자가 동의하면 바로 채팅이 와요.',
        icon: '🧡',
    },
]

function NotificationCard({ item }) {
    return (
        <div className="border-b border-[#4a2d1f] bg-[#3a261d] px-4 py-7">
            <div className="mb-4 flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#5c4338] bg-[#33231b] text-[24px] text-[#ff7a1a]">
                    {item.icon}
                </div>

                <div className="flex-1">
                    <div className="mb-4 flex items-start justify-between gap-3">
                        <span className="text-[15px] text-[#b9b6be]">{item.type}</span>

                        <div className="flex items-center gap-3">
                            <span className="text-[15px] text-[#b9b6be]">{item.time}</span>
                            <MoreIcon />
                        </div>
                    </div>

                    <div className="flex gap-4">
                        <div className="flex-1">
                            <p className="whitespace-pre-line text-[18px] leading-[1.45] text-white">
                                {item.title}
                            </p>

                            {item.highlight && (
                                <p className="mt-4 text-[18px] font-bold text-[#ff6d00]">
                                    {item.highlight}
                                </p>
                            )}

                            {item.extra && (
                                <p className="mt-3 text-[18px] font-bold text-[#ff6d00]">
                                    {item.extra}
                                </p>
                            )}
                        </div>

                        {item.image && (
                            <img
                                src={item.image}
                                alt={item.type}
                                className="h-[84px] w-[84px] rounded-[14px] object-cover"
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function NotificationOverlay({ onClose }) {
    return (
        <div className="fixed inset-0 z-[200] bg-[#0c1018] text-white">
            <div className="mx-auto min-h-screen w-full max-w-[430px] overflow-y-auto bg-[#0c1018]">
                <div className="px-4 pt-6">
                    <div className="relative mb-6 flex items-center justify-between">
                        <button onClick={onClose}>
                            <BackIcon />
                        </button>

                        <h1 className="absolute left-1/2 -translate-x-1/2 text-[22px] font-bold">
                            알림
                        </h1>

                        <div className="flex items-center gap-4">
                            <button>
                                <TrashIcon />
                            </button>
                            <button>
                                <SettingIcon />
                            </button>
                        </div>
                    </div>

                    <div className="mb-0 flex">
                        <button className="flex-1 border-b-[4px] border-white pb-4 text-[18px] font-bold text-white">
                            활동
                        </button>
                        <button className="flex-1 border-b-[4px] border-transparent pb-4 text-[18px] font-bold text-[#9da3af]">
                            새 글
                        </button>
                    </div>
                </div>

                <div className="pb-10">
                    {notifications.slice(0, 3).map((item, idx) => (
                        <NotificationCard key={idx} item={item} />
                    ))}

                    <div className="bg-[#0c1018] px-4 py-6">
                        <div className="flex items-center justify-between rounded-[20px] bg-[#2a313f] px-5 py-6">
                            <div className="flex items-center gap-4">
                                <span className="text-[24px]">📢</span>
                                <span className="text-[17px] text-white">
                  알림함 개선을 위해 의견을 들려주세요
                </span>
                            </div>
                            <span className="text-[30px] text-[#d1d5db]">›</span>
                        </div>
                    </div>

                    {notifications.slice(3).map((item, idx) => (
                        <NotificationCard key={idx} item={item} />
                    ))}
                </div>
            </div>
        </div>
    )
}