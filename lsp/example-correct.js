// ✅ LSP 적용: 모든 결제 함수가 동일한 형태의 값을 반환합니다.

// 모든 결제 함수는 { success, message } 객체를 반환
function payWithCard(amount) {
    console.log(`카드 결제: ${amount}원`);
    return { success: true, message: '카드 결제 완료' };
}

function payWithCash(amount) {
    console.log(`현금 결제: ${amount}원`);
    return { success: true, message: '현금 결제 완료' };
}

function payWithKakaoPay(amount) {
    console.log(`카카오페이 결제: ${amount}원`);
    return { success: true, message: '카카오페이 결제 완료' };
}

function payWithNaverPay(amount) {
    console.log(`네이버페이 결제: ${amount}원`);
    return { success: true, message: '네이버페이 결제 완료' };
}

// ✨ 반환값 형태가 동일하므로 호출하는 코드가 깔끔해짐
const methods = [payWithCard, payWithCash, payWithKakaoPay, payWithNaverPay];

for (const pay of methods) {
    const result = pay(10000);
    console.log('결과:', result.message);  // 타입 확인 없이 바로 사용 가능!
    console.log('---');
}
