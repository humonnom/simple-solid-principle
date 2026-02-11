// ✅ SRP 적용: 각 함수가 하나의 책임만 가집니다.

// 1) 장바구니 검증
function validateCart(cart) {
    if (cart.length === 0) {
        alert('장바구니가 비어있습니다!');
        return false;
    }

    for (const item of cart) {
        if (item.quantity <= 0) {
            alert(`${item.name}: 수량은 1개 이상이어야 합니다.`);
            return false;
        }
    }

    return true;
}

// 2) 총 금액 계산 (할인 포함)
function calculateTotal(cart) {
    let total = 0;
    for (const item of cart) {
        total += item.price * item.quantity;
    }

    if (total >= 50000) {
        total *= 0.9;
    }

    return total;
}

// 3) 화면에 주문 내역 표시
function renderOrder(cart, total) {
    const orderList = document.getElementById('order-list');
    orderList.innerHTML = '';
    for (const item of cart) {
        const li = document.createElement('li');
        li.textContent = `${item.name} x ${item.quantity} = ${item.price * item.quantity}원`;
        orderList.appendChild(li);
    }
    document.getElementById('total').textContent = `합계: ${total}원`;
}

// 4) 콘솔에 로그 남기기
function logOrder(user, total) {
    console.log(`[${new Date().toISOString()}] ${user.name}님 주문 완료 - 총액: ${total}원`);
}

// 각 함수를 조합해서 사용
function handleOrder(cart, user) {
    if (!validateCart(cart)) return;

    const total = calculateTotal(cart);
    renderOrder(cart, total);
    logOrder(user, total);
}