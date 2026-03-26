import { PlusIcon } from '../icons/Icons'

export default function FAB({ label = '글쓰기' }) {
    return (
        <button
            style={{
                position: 'fixed',
                bottom: '80px',
                right: 'calc(50% - 215px + 16px)',
                backgroundColor: '#ff7043',
                color: 'white',
                border: 'none',
                borderRadius: '28px',
                padding: '14px 20px',
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                fontSize: '15px',
                fontWeight: '700',
                cursor: 'pointer',
                boxShadow: '0 4px 20px rgba(255,112,67,0.5)',
                zIndex: 90,
            }}
        >
            <PlusIcon />
            {label}
        </button>
    )
}