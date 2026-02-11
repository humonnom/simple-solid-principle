// 🎯 연습: 단계별로 리팩토링
// 📦 상황: 카페 주문 시스템
// 고객이 메뉴를 주문하면 가격을 계산하고, 영수증을 출력하고, 알림을 보냅니다.

// [order 인자의 타입]
// order = {
//   customer: { name, phone, email, address },
//   items: [{ name, type, price }],
//   discountType: 'coupon' | 'stamp' | 'membership'
// }

function getDiscount(type, total) {
    if (type === 'coupon') {
        return total - 1000;
    } else if (type === 'stamp') {
        return `${total * 0.9}`;
    } else if (type === 'membership') {
        return { amount: total * 0.85 };
    }
}

function handleCafeOrder(order) {

    // 1)
    if (!order.customer.name) {
        alert('고객 이름을 입력하세요');
        return;
    }
    if (order.items.length === 0) {
        alert('메뉴를 선택하세요');
        return;
    }

    // 2)
    let total = 0;
    for (const item of order.items) {
        if (item.type === 'coffee') {
            total += item.price;
        } else if (item.type === 'tea') {
            total += item.price * 0.9;       // 차는 10% 할인
        } else if (item.type === 'smoothie') {
            total += item.price + 500;       // 스무디는 500원 추가
        }
    }

    // 3)
    const discount = getDiscount(order.discountType, total);

    if (typeof discount === 'number') {
        total = discount;
    } else if (typeof discount === 'string') {
        total = Number(discount);
    } else if (typeof discount === 'object') {
        total = discount.amount;
    }

    // 4)
    console.log('===== 영수증 =====');
    console.log(`고객: ${order.customer.name}`);
    console.log(`전화: ${order.customer.phone}`);
    console.log(`이메일: ${order.customer.email}`);
    console.log(`주소: ${order.customer.address}`);
    for (const item of order.items) {
        console.log(`  - ${item.name}: ${item.price}원`);
    }
    console.log(`합계: ${total}원`);

    // 5)
    console.log(`📧 ${order.customer.email}로 주문 확인 메일 발송`);
    console.log(`📱 ${order.customer.phone}로 SMS 발송`);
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
