import { useEffect, useState } from 'react'
import { getProducts } from '../apis/mockApi'
import Chip from '../components/common/Chip'
import FAB from '../components/common/FAB'
import Hdr from '../components/common/Hdr'
import IconBtn from '../components/common/IconBtn'
import { BellIcon, MenuIcon, PinIcon, SearchIcon } from '../components/icons/Icons'
import ProductCard from '../components/home/ProductCard'
import { cats } from '../utils/constants'
import SearchPage from '../pages/SearchPage'
import NotificationPage from '../pages/NotificationPage'
import AllServicesPage from '../pages/AllServicesPage'
import ProductDetailPage from '../pages/ProductDetailPage'

export default function HomePage() {
    const [selected, setSelected] = useState('전체')
    const [products, setProducts] = useState([])
    const [overlay, setOverlay] = useState(null)
    const [selectedProduct, setSelectedProduct] = useState(null)

    useEffect(() => {
        getProducts().then(setProducts)
    }, [])

    const filtered = selected === '전체'
        ? products
        : products.filter((product) => product.category === selected)

    return (
        <>
            <div className="page-enter">
                <Hdr
                    right={
                        <>
                            <IconBtn onClick={() => setOverlay('search')}><SearchIcon /></IconBtn>
                            <IconBtn badge onClick={() => setOverlay('notification')}><BellIcon /></IconBtn>
                            <IconBtn onClick={() => setOverlay('menu')}><MenuIcon /></IconBtn>
                        </>
                    }
                >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <PinIcon size={18} />
                        <span style={{ color: '#f0f0f0', fontSize: '18px', fontWeight: '700' }}>향동동</span>
                        <span style={{ color: '#888', fontSize: '16px' }}>일산3동</span>
                    </div>
                </Hdr>

                <div style={{ display: 'flex', gap: '8px', padding: '12px 16px', overflowX: 'auto', borderBottom: '1px solid #2a2a2a' }}>
                    {cats.map((cat) => (
                        <Chip key={cat} label={cat} active={selected === cat} onClick={() => setSelected(cat)} />
                    ))}
                </div>

                {filtered.map((product) => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onClick={() => setSelectedProduct(product)}  // ← 추가
                    />
                ))}

                <FAB />
            </div>

            {overlay === 'search'       && <SearchPage       onClose={() => setOverlay(null)} />}
            {overlay === 'notification' && <NotificationPage onBack={() => setOverlay(null)} />}
            {overlay === 'menu'         && <AllServicesPage  onBack={() => setOverlay(null)} />}

            {selectedProduct && (
                <ProductDetailPage
                    product={selectedProduct}
                    onBack={() => setSelectedProduct(null)}
                />
            )}
        </>
    )
}