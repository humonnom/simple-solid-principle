// ❌ LSP 위반: 같은 역할의 함수인데 return 값의 형태가 제각각입니다.
// 🎯 연습: 모든 함수가 동일한 형태의 값을 반환하도록 고쳐보세요!

// 📦 상황: 날씨 앱에서 여러 도시의 날씨 정보를 가져옵니다.
// 각 함수는 도시의 날씨를 반환해야 합니다.

function getSeoulWeather() {
    return { city: '서울', temp: 3, condition: '맑음' };
}

function getBusanWeather() {
    return '부산: 8도, 흐림';
}

function getJejuWeather() {
    return 10;
}

function getIncheonWeather() {
    console.log('인천: 2도, 눈');
}

// 날씨를 표시하는 코드
const weatherFunctions = [getSeoulWeather, getBusanWeather, getJejuWeather, getIncheonWeather];

for (const getWeather of weatherFunctions) {
    const result = getWeather();

    if (typeof result === 'object' && result.city) {
        console.log(`${result.city}: ${result.temp}도, ${result.condition}`);
    } else if (typeof result === 'string') {
        console.log(result);
    } else if (typeof result === 'number') {
        console.log(`제주: ${result}도`);
    } else {
        console.log('날씨 정보 없음');
    }
}
