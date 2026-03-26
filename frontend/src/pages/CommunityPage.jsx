import { useEffect, useState } from 'react'
import { getPosts } from '../apis/mockApi'
import Chip from '../components/common/Chip'
import FAB from '../components/common/FAB'
import Hdr from '../components/common/Hdr'
import IconBtn from '../components/common/IconBtn'
import { BellIcon, MenuIcon, SearchIcon } from '../components/icons/Icons'
import PostCard from '../components/community/PostCard'
import PostDetailPage from '../pages/PostDetailPage'          // ← 추가
import { comFilters } from '../utils/constants'

export default function CommunityPage() {
    const [tab, setTab] = useState('동네생활')
    const [filter, setFilter] = useState('추천 ∨')
    const [posts, setPosts] = useState([])
    const [selectedPost, setSelectedPost] = useState(null)   // ← 추가
    const tabs = ['동네생활', '모임', '카페', '아파트']

    useEffect(() => {
        getPosts().then(setPosts)
    }, [])

    return (
        <>
            <div className="page-enter">
                <Hdr
                    right={
                        <>
                            <IconBtn><SearchIcon /></IconBtn>
                            <IconBtn badge><BellIcon /></IconBtn>
                            <IconBtn><MenuIcon /></IconBtn>
                        </>
                    }
                >
                    <h1 style={{ color: '#f0f0f0', fontSize: '20px', fontWeight: '700' }}>커뮤니티</h1>
                </Hdr>

                <div style={{ display: 'flex', borderBottom: '1px solid #2a2a2a', padding: '0 16px' }}>
                    {tabs.map((item) => (
                        <button
                            key={item}
                            onClick={() => setTab(item)}
                            style={{
                                padding: '12px 14px 10px',
                                background: 'none',
                                border: 'none',
                                cursor: 'pointer',
                                fontSize: '15px',
                                fontWeight: tab === item ? '700' : '400',
                                color: tab === item ? '#f0f0f0' : '#888',
                                borderBottom: tab === item ? '2px solid #f0f0f0' : '2px solid transparent',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '4px',
                                fontFamily: 'inherit',
                            }}
                        >
                            {item}
                            {item === '아파트' && (
                                <span style={{
                                    width: '6px', height: '6px', borderRadius: '50%',
                                    backgroundColor: '#ff7043', display: 'inline-block',
                                }} />
                            )}
                        </button>
                    ))}
                </div>

                <div style={{ display: 'flex', gap: '8px', padding: '12px 16px', overflowX: 'auto', borderBottom: '1px solid #2a2a2a' }}>
                    {comFilters.map((item) => (
                        <Chip
                            key={item}
                            label={item}
                            active={filter === item}
                            onClick={() => setFilter(item)}
                        />
                    ))}
                </div>

                {posts.map((post) => (
                    <PostCard
                        key={post.id}
                        post={post}
                        onClick={() => setSelectedPost(post)}  // ← 추가
                    />
                ))}

                <FAB />
            </div>

            {/* 글 상세 오버레이 */}
            {selectedPost && (
                <PostDetailPage
                    post={selectedPost}
                    onBack={() => setSelectedPost(null)}
                />
            )}
        </>
    )
}