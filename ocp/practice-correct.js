// ✅ OCP 적용: 기존 코드를 수정하지 않고 새로운 알림 수단을 추가할 수 있습니다.

// 알림 전략을 객체로 관리
const notifiers = {
    email: (message) => console.log(`📧 이메일 발송: ${message}`),
    sms: (message) => console.log(`📱 SMS 발송: ${message}`),
    kakao: (message) => console.log(`💬 카카오톡 발송: ${message}`),

    // ✨ 새로운 알림 수단 추가 — 기존 코드를 전혀 건드리지 않음!
    push: (message) => console.log(`🔔 앱 푸시 발송: ${message}`),
    slack: (message) => console.log(`💼 슬랙 발송: ${message}`)
};

// 기존 함수는 수정할 필요 없음
function sendNotification(type, message) {
    const notify = notifiers[type];
    if (notify) {
        notify(message);
    } else {
        console.log(`알 수 없는 알림 유형: ${type}`);
    }
}

sendNotification('email', '주문이 완료되었습니다.');
sendNotification('sms', '주문이 완료되었습니다.');
sendNotification('kakao', '주문이 완료되었습니다.');
sendNotification('push', '주문이 완료되었습니다.');
sendNotification('slack', '주문이 완료되었습니다.');
