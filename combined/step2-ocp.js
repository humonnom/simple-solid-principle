// ✅ Step 2: OCP 해결 — if/else를 전략 객체로 교체
// ⚠️ 아직 남은 문제: LSP 위반(할인 전략 함수들의 반환값이 제각각)

// 메뉴별 가격 계산 전략
const priceStrategies = {
    coffee: (price) => price,
    tea: (price) => price * 0.9,
    smoothie: (price) => price + 500,
};

// ⚠️ LSP 위반: 같은 역할의 함수인데 반환값 형태가 제각각
const discountStrategies = {
    coupon: (total) => total - 1000,                    // 숫자 반환
    stamp: (total) => `${total * 0.9}`,                 // 문자열 반환
    membership: (total) => ({ amount: total * 0.85 }),   // 객체 반환
};

function validateOrder(name, items) {
    if (!name) {
        alert('고객 이름을 입력하세요');
        return false;
    }
    if (items.length === 0) {
        alert('메뉴를 선택하세요');
        return false;
    }
    return true;
}

function calculateTotal(items, discountType) {
    let total = 0;

    for (const item of items) {
        const calcPrice = priceStrategies[item.type];
        total += calcPrice ? calcPrice(item.price) : item.price;
    }

    // ⚠️ LSP 위반: 반환값 타입을 매번 확인해야 함
    const applyDiscount = discountStrategies[discountType];
    if (applyDiscount) {
        const discount = applyDiscount(total);
        if (typeof discount === 'number') {
            total = discount;
        } else if (typeof discount === 'string') {
            total = Number(discount);
        } else if (typeof discount === 'object') {
            total = discount.amount;
        }
    }

    return total;
}

function printReceipt(name, items, total) {
    console.log('===== 영수증 =====');
    console.log(`고객: ${name}`);
    for (const item of items) {
        console.log(`  - ${item.name}: ${item.price}원`);
    }
    console.log(`합계: ${total}원`);
}

function sendNotification(email, phone) {
    console.log(`📧 ${email}로 주문 확인 메일 발송`);
    console.log(`📱 ${phone}로 SMS 발송`);
}

function handleCafeOrder(order) {
    const { name, phone, email } = order.customer;
    const { items, discountType } = order;

    if (!validateOrder(name, items)) return;

    const total = calculateTotal(items, discountType);
    printReceipt(name, items, total);
    sendNotification(email, phone);
}

// 테스트
const order = {
    customer: { name: '김철수', phone: '010-1234-5678', email: 'kim@test.com', address: '서울시 강남구' },
    items: [
        { name: '아메리카노', type: 'coffee', price: 4500 },
        { name: '녹차', type: 'tea', price: 4000 },
        { name: '망고스무디', type: 'smoothie', price: 5500 },
    ],
    discountType: 'stamp',
};

handleCafeOrder(order);
