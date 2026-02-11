// ❌ SRP 위반: 검증 + API 호출 + UI 업데이트를 한 함수에서 처리

async function handleUserRegistration(userData) {
    if (!userData.email.includes('@')) {
        alert('유효한 이메일을 입력하세요');
        return;
    }

    const response = await fetch('/api/register', {
        method: 'POST',
        body: JSON.stringify(userData)
    });

    document.getElementById('message').textContent = '회원가입 완료!';
    setTimeout(() => {
        window.location.href = '/login';
    }, 2000);
}