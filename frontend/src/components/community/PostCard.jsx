import { catColors } from '../../utils/constants'
import { ChatBubble, MoreVert, ThumbUp } from '../icons/Icons'

export default function PostCard({ post }) {
    return (
        <div style={{ padding: '16px', borderBottom: '1px solid #2a2a2a', cursor: 'pointer' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                <div style={{ flex: 1 }}>
          <span
              style={{
                  display: 'inline-block',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  fontSize: '11px',
                  fontWeight: '600',
                  backgroundColor: '#2a2a2a',
                  color: catColors[post.category] || '#aaa',
                  marginBottom: '8px',
              }}
          >
            {post.category}
          </span>

                    <h3 style={{ color: '#f0f0f0', fontSize: '15px', fontWeight: '600' }}>{post.title}</h3>

                    {post.content && (
                        <p
                            style={{
                                color: '#aaa',
                                fontSize: '13px',
                                marginTop: '4px',
                                overflow: 'hidden',
                                textOverflow: 'ellipsis',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {post.content}
                        </p>
                    )}
                </div>

                <button style={{ background: 'none', border: 'none', color: '#666', cursor: 'pointer', marginLeft: '8px' }}>
                    <MoreVert />
                </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '10px' }}>
        <span style={{ color: '#666', fontSize: '12px' }}>
          {post.location} · {post.timeAgo} · 조회 {post.views}
        </span>

                <div style={{ display: 'flex', gap: '10px', color: '#888', fontSize: '12px' }}>
                    {post.likes > 0 && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
              <ThumbUp size={13} /> {post.likes}
            </span>
                    )}
                    {post.comments > 0 && (
                        <span style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
              <ChatBubble size={13} /> {post.comments}
            </span>
                    )}
                </div>
            </div>
        </div>
    )
}