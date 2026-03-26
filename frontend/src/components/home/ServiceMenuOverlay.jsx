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

const serviceSections = [
    {
        title: '동네 거래',
        items: [
            { icon: '🛍️', label: '중고거래' },
            { icon: '🧑‍🔧', label: '알바' },
            { icon: '🏠', label: '부동산' },
            { icon: '🚙', label: '중고차' },
            { icon: '🛒', label: '스토어' },
            { icon: '🛍️', label: '포장주문' },
        ],
    },
    {
        title: '동네 서비스',
        items: [{ icon: '👕', label: '세탁 수거' }],
    },
    {
        title: '동네 이야기',
        items: [
            { icon: '🧡', label: '모임' },
            { icon: '☕', label: '온라인 카페' },
            { icon: '🟦', label: '동네생활' },
            { icon: '🏢', label: '아파트' },
            { icon: '🎥', label: '스토리' },
            { icon: '🟧', label: '한 입 뉴스' },
        ],
    },
    {
        title: '비즈니스',
        items: [
            { icon: '🏪', label: '비즈프로필' },
            { icon: '📣', label: '광고' },
            { icon: '🛋️', label: '사장님 라운지' },
        ],
    },
    {
        title: '금융/혜택',
        items: [
            { icon: '💰', label: '당근페이' },
            { icon: '💎', label: '혜택' },
        ],
    },
]

function ServiceItem({ icon, label }) {
    return (
        <button className="flex items-center gap-4 py-4 text-left">
            <div className="flex h-12 w-12 items-center justify-center text-[30px]">
                {icon}
            </div>
            <span className="text-[18px] text-white">{label}</span>
        </button>
    )
}

export default function ServiceMenuOverlay({ onClose }) {
    return (
        <div className="fixed inset-0 z-[200] bg-[#0c1018] text-white">
            <div className="mx-auto min-h-screen w-full max-w-[430px] overflow-y-auto bg-[#0c1018]">
                <div className="px-4 pb-12 pt-6">
                    <div className="relative mb-8 flex items-center">
                        <button onClick={onClose}>
                            <BackIcon />
                        </button>

                        <h1 className="absolute left-1/2 -translate-x-1/2 text-[22px] font-bold">
                            전체 서비스
                        </h1>
                    </div>

                    <div className="space-y-10">
                        {serviceSections.map((section) => (
                            <div key={section.title}>
                                <h2 className="mb-4 text-[18px] font-bold text-white">
                                    {section.title}
                                </h2>

                                <div className="grid grid-cols-2 gap-x-10 gap-y-2">
                                    {section.items.map((item) => (
                                        <ServiceItem
                                            key={item.label}
                                            icon={item.icon}
                                            label={item.label}
                                        />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}