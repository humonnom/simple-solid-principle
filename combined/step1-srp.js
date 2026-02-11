// ✅ Step 1: SRP 해결 — 각 책임을 별도의 함수로 분리하고, 필요한 인자만 전달

function getDiscount(type, total) {
    if (type === 'coupon') {
        return total - 1000;
    } else if (type === 'stamp') {
        return `${total * 0.9}`;
    } else if (type === 'membership') {
        return { amount: total * 0.85 };
    }
}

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

    // ⚠️ OCP 위반: 메뉴 타입이 추가되면 여기를 수정해야 함
    for (const item of items) {
        if (item.type === 'coffee') {
            total += item.price;
        } else if (item.type === 'tea') {
            total += item.price * 0.9;
        } else if (item.type === 'smoothie') {
            total += item.price + 500;
        }
    }

    // ⚠️ OCP 위반: 할인 타입이 추가되면 여기를 수정해야 함
    const discount = getDiscount(discountType, total);
    if (typeof discount === 'number') {
        total = discount;
    } else if (typeof discount === 'string') {
        total = Number(discount);
    } else if (typeof discount === 'object') {
        total = discount.amount;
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
