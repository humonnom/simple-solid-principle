// ❌ SRP 위반: 하나의 함수가 너무 많은 일을 하고 있습니다.
// 🎯 연습: 각 책임을 별도의 함수로 분리해보세요!

function handleOrder(cart, user) {
    // 1) 장바구니 검증
    if (cart.length === 0) {
        alert('장바구니가 비어있습니다!');
        return;
    }

    for (const item of cart) {
        if (item.quantity <= 0) {
            alert(`${item.name}: 수량은 1개 이상이어야 합니다.`);
            return;
        }
    }

    // 2) 총 금액 계산 (할인 포함)
    let total = 0;
    for (const item of cart) {
        total += item.price * item.quantity;
    }

    if (total >= 50000) {
        total *= 0.9; // 5만원 이상이면 10% 할인
    }

    // 3) 화면에 주문 내역 표시
    const orderList = document.getElementById('order-list');
    orderList.innerHTML = '';
    for (const item of cart) {
        const li = document.createElement('li');
        li.textContent = `${item.name} x ${item.quantity} = ${item.price * item.quantity}원`;
        orderList.appendChild(li);
    }
    document.getElementById('total').textContent = `합계: ${total}원`;

    // 4) 콘솔에 로그 남기기
    console.log(`[${new Date().toISOString()}] ${user.name}님 주문 완료 - 총액: ${total}원`);
}