// ❌ OCP 위반: 새로운 알림 수단이 추가될 때마다 함수 내부를 수정해야 합니다.
// 🎯 연습: 기존 코드를 수정하지 않고 새로운 알림 수단을 추가할 수 있도록 고쳐보세요!

// 📦 상황: 쇼핑몰에서 주문이 완료되면 고객에게 알림을 보냅니다.
// - 현재: 이메일, SMS, 카카오톡 알림을 지원합니다.
// - 문제: "앱 푸시", "슬랙 알림"를 추가해야 합니다. 이렇게 추가되는 기능이 있을때마다, 함수를 직접 수정하지 않으려면 어떻게 리팩토링 해야 할까요?

function sendNotification(type, message) {
    if (type === 'email') {
        console.log(`📧 이메일 발송: ${message}`);
    } else if (type === 'sms') {
        console.log(`📱 SMS 발송: ${message}`);
    } else if (type === 'kakao') {
        console.log(`💬 카카오톡 발송: ${message}`);
    }
    // 새 알림 수단이 생길 때마다 여기에 else if를 계속 추가해야 함...
}

sendNotification('email', '주문이 완료되었습니다.');
sendNotification('sms', '주문이 완료되었습니다.');
sendNotification('kakao', '주문이 완료되었습니다.');
