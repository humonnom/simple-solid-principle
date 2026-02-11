// ✅ OCP 적용: 기존 코드를 수정하지 않고 새로운 할인 유형을 추가할 수 있습니다.

// 할인 전략을 객체로 관리
const discountStrategies = {
    percent: (price) => price * 0.1,
    fixed: () => 1000,
    vip: (price) => price * 0.2,

    // ✨ 새로운 할인 추가 — 기존 코드를 전혀 건드리지 않음!
    student: (price) => price * 0.15,
    firstBuy: (price) => price * 0.25
};

// 기존 함수는 수정할 필요 없음
function calculateDiscount(price, discountType) {
    const strategy = discountStrategies[discountType];
    if (strategy) {
        return strategy(price);
    }
    return 0;
}

const price = 30000;

console.log('정률 할인:', calculateDiscount(price, 'percent'));    // 3000
console.log('정액 할인:', calculateDiscount(price, 'fixed'));      // 1000
console.log('VIP 할인:', calculateDiscount(price, 'vip'));        // 6000
console.log('학생 할인:', calculateDiscount(price, 'student'));    // 4500
console.log('첫 구매 할인:', calculateDiscount(price, 'firstBuy')); // 7500
