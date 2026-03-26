const products = [
    {
        id: 1,
        title: '미스치프 후드 집업',
        price: 165000,
        location: '응암제1동',
        distance: '2.9km',
        timeAgo: '2시간 전',
        likes: 1,
        chats: 0,
        image: 'https://mischief.co.kr/web/product/extra/small/202603/52e62a82a93e1b4b2606a1e6b0e8c7cb.jpg',
        category: '아우터',
    },
    {
        id: 2,
        title: '플립 스케이트보드 판매합니다.',
        price: 108000,
        location: '망원동',
        distance: '4.6km',
        timeAgo: '6일 전',
        likes: 9,
        chats: 1,
        image: 'https://images.unsplash.com/photo-1547447134-cd3f5c716030?w=200&h=200&fit=crop',
        category: '스포츠/레저',
    },
    {
        id: 3,
        title: 'LP 음반 모음',
        price: 1,
        location: '역촌동',
        distance: '2.4km',
        timeAgo: '12시간 전',
        likes: 3,
        chats: 0,
        image: 'https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=200&h=200&fit=crop',
        category: '음반/악기',
    },
    {
        id: 4,
        title: '소니 턴테이블 PS-Q3A',
        price: 150000,
        location: '역촌동',
        distance: '1.9km',
        timeAgo: '12시간 전',
        likes: 0,
        chats: 0,
        image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=200&h=200&fit=crop',
        category: '가전제품',
    },
    {
        id: 5,
        title: '아이폰 15 프로 256GB 블랙 티타늄',
        price: 1200000,
        location: '향동동',
        distance: '0.5km',
        timeAgo: '30분 전',
        likes: 12,
        chats: 5,
        image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=200&h=200&fit=crop',
        category: '디지털기기',
    },
    {
        id: 6,
        title: '나이키 에어포스 270 블랙 280mm',
        price: 45000,
        location: '일산3동',
        distance: '3.2km',
        timeAgo: '1일 전',
        likes: 7,
        chats: 2,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200&h=200&fit=crop',
        category: '신발',
    },
]

const posts = [
    { id: 1, category: '일반', title: '🚨 종량제봉투 수급 관련 🚨', content: '은평구청 블로그 내용입니다....', location: '신사동', timeAgo: '3시간 전', views: 310, likes: 4, comments: 3 },
    { id: 2, category: '일반', title: '향동동 근처 친구구해요', content: '전 33살 남자구요 전 취미는 게임 애니보기 가...', location: '향동동', timeAgo: '15시간 전', views: 48 },
    { id: 3, category: '생활/편의', title: '종량제 봉투', content: '종량제 봉투 어디서 알아봐야 할까요?', location: '역촌동', timeAgo: '7시간 전', views: 585, comments: 5 },
    { id: 4, category: '일반', title: '일반 종량제봉투 ㅠㅠ', content: '지금 마트랑 편의점 아무곳도 일반 종량제봉투 안 파는데 혹...', location: '신사동', timeAgo: '23시간 전', views: 783 },
    { id: 5, category: '맛집/음식', title: '향동동 최고의 삼겹살 집 발견!!', content: '오늘 우연히 갔다가 너무 맛있어서 공유해요 ㅎㅎ', location: '향동동', timeAgo: '2일 전', views: 1240, likes: 23, comments: 18 },
]

const chats = [
    { id: 1, name: 'yuxi', loc: '여의도동', time: '1달 전', msg: '362112님, 거래 잘 하셨나요? 거래한 이웃에게 따뜻한...', img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=80&h=80&fit=crop', avatar: null },
    { id: 2, name: '간장', loc: '개봉동', time: '2달 전', msg: '스티커를 보냈어요.', img: 'https://images.unsplash.com/photo-1594938298603-c8148c4b7c72?w=80&h=80&fit=crop', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop' },
    { id: 3, name: '고영희', loc: '연희동', time: '3달 전', msg: '스티커를 보냈어요.', img: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=80&h=80&fit=crop', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=40&h=40&fit=crop' },
    { id: 4, name: '스터', loc: '자양제4동', time: '3달 전', msg: '362112님, 거래 잘 하셨나요? 거래한 이웃에게 따뜻한...', img: 'https://images.unsplash.com/photo-1516257984-b1b4d707412e?w=80&h=80&fit=crop', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop' },
    { id: 5, name: '밍밍', loc: '상암동', time: '3달 전', msg: '오늘 시간 어려우실까요..🥺', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=80&h=80&fit=crop', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=40&h=40&fit=crop' },
]

export const getProducts = () => Promise.resolve(products)
export const getPosts = () => Promise.resolve(posts)
export const getChats = () => Promise.resolve(chats)