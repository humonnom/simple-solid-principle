// ❌ OCP 위반: 새로운 할인 유형이 추가될 때마다 함수 내부를 수정해야 합니다.

// 📦 상황: 쇼핑몰에서 다양한 할인 정책을 적용해야 합니다.
// - 일반 할인: 상품 가격의 10%를 할인 (예: 전체 상품 세일)
// - 정액 할인: 무조건 1,000원 할인 (예: 쿠폰)
// - VIP 할인: 상품 가격의 20%를 할인 (예: 등급별 혜택)
//
// 🚨 문제: 만약 "학생 할인", "첫 구매 할인" 등 새로운 할인이 추가되면?
//    → 이 함수를 직접 열어서 else if를 추가해야 합니다.
//    → 기존 코드를 건드리면 이미 잘 동작하던 할인 로직에 버그가 생길 수 있습니다.

function calculateDiscount(price, discountType) {
    if (discountType === 'percent') {
        return price * 0.1;
    } else if (discountType === 'fixed') {
        return 1000;
    } else if (discountType === 'vip') {
        return price * 0.2;
    }
    // 새 할인 유형이 생길 때마다 여기에 else if를 계속 추가해야 함...

    return 0;
}

const price = 30000;

console.log('정률 할인:', calculateDiscount(price, 'percent'));   // 3000
console.log('정액 할인:', calculateDiscount(price, 'fixed'));     // 1000
console.log('VIP 할인:', calculateDiscount(price, 'vip'));        // 6000
