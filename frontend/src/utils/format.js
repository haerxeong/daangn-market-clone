export const formatPrice = (price) => {
    return price === 1 ? '1원' : `${price.toLocaleString('ko-KR')}원`
}