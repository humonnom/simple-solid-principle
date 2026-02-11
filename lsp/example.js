// ❌ LSP 위반: 같은 역할의 함수인데 return 값의 형태가 제각각입니다.

// 📦 상황: 쇼핑몰에서 다양한 결제 수단을 지원합니다.
// 각 결제 함수는 결제를 처리하고 결과를 반환해야 합니다.
// 하지만 함수마다 반환하는 값의 형태가 다릅니다...
//
// 🚨 문제: 결제 함수를 호출하는 쪽에서는 "결과가 어떤 형태로 올지" 매번 확인해야 합니다.
//    → 새로운 결제 수단을 추가할 때마다 호출하는 코드도 함께 수정해야 합니다.

function payWithCard(amount) {
    console.log(`카드 결제: ${amount}원`);
    return { success: true, message: '카드 결제 완료' };
}

function payWithCash(amount) {
    console.log(`현금 결제: ${amount}원`);
    return '현금 결제 완료';
}

function payWithKakaoPay(amount) {
    console.log(`카카오페이 결제: ${amount}원`);
    return true;
}

function payWithNaverPay(amount) {
    console.log(`네이버페이 결제: ${amount}원`);
}

// 결제 함수를 사용하는 코드
const methods = [payWithCard, payWithCash, payWithKakaoPay, payWithNaverPay];

for (const pay of methods) {
    const result = pay(10000);

    if (typeof result === 'object' && result.success) {
        console.log('결과:', result.message);
    } else if (typeof result === 'string') {
        console.log('결과:', result);
    } else if (typeof result === 'boolean') {
        console.log('결과:', result ? '성공' : '실패');
    } else {
        console.log('결과: 알 수 없음');
    }
}
