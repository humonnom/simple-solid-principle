// ✅ LSP 적용: 모든 함수가 { city, temp, condition } 객체를 반환합니다.

function getSeoulWeather() {
    return { city: '서울', temp: 3, condition: '맑음' };
}

function getBusanWeather() {
    return { city: '부산', temp: 8, condition: '흐림' };
}

function getJejuWeather() {
    return { city: '제주', temp: 10, condition: '맑음' };
}

function getIncheonWeather() {
    return { city: '인천', temp: 2, condition: '눈' };
}

// ✨ 반환값 형태가 동일하므로 호출하는 코드가 깔끔해짐
const weatherFunctions = [getSeoulWeather, getBusanWeather, getJejuWeather, getIncheonWeather];

for (const getWeather of weatherFunctions) {
    const result = getWeather();
    console.log(`${result.city}: ${result.temp}도, ${result.condition}`);
}
