import { navTabs } from '../utils/constants'
import {
    ChatIcon,
    CommunityIcon,
    HomeIcon,
    MapIcon,
    ProfileIcon,
} from '../components/icons/Icons'

const iconMap = {
    HomeIcon,
    CommunityIcon,
    MapIcon,
    ChatIcon,
    ProfileIcon,
}

export default function BottomNav({ active, setActive }) {
    return (
        <nav
            style={{
                position: 'fixed',
                bottom: 0,
                left: '50%',
                transform: 'translateX(-50%)',
                width: '100%',
                maxWidth: '430px',
                backgroundColor: '#1a1a1a',
                borderTop: '1px solid #2a2a2a',
                display: 'flex',
                zIndex: 100,
            }}
        >
            {navTabs.map(({ id, label, iconName }) => {
                const Icon = iconMap[iconName]
                const on = active === id

                return (
                    <button
                        key={id}
                        onClick={() => setActive(id)}
                        style={{
                            flex: 1,
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            gap: '3px',
                            padding: '10px 0',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: on ? '#ff7043' : '#888',
                            fontSize: '10px',
                            fontWeight: on ? '600' : '400',
                            position: 'relative',
                        }}
                    >
                        <div style={{ position: 'relative' }}>
                            <Icon filled={on} />
                            {id === 'chat' && (
                                <span
                                    style={{
                                        position: 'absolute',
                                        top: '-4px',
                                        right: '-8px',
                                        backgroundColor: '#ff7043',
                                        color: 'white',
                                        borderRadius: '10px',
                                        fontSize: '10px',
                                        fontWeight: '700',
                                        padding: '1px 5px',
                                    }}
                                >
                  2
                </span>
                            )}
                        </div>
                        <span>{label}</span>
                    </button>
                )
            })}
        </nav>
    )
}