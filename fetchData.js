const axios = require('axios');
const fs = require('fs');

async function fetchAndParseData() {
  try {
    const response = await axios.get('http://localhost:7777/data'); 
    const rawData = response.data;

    const lines = rawData.split('\n');
    const newEntries = [];
    let parsed = {};

    lines.forEach(line => {
      const [key, value] = line.split(':');
      if (key && value !== undefined) {
        parsed[key.trim()] = value.trim();

        if (key.trim() === 'status') {
          parsed._time = new Date().toISOString(); 
          newEntries.push({ ...parsed });
          parsed = {};
        }
      }
    });

    // 이전 데이터는 무시, 새로 덮어쓰기
    fs.writeFileSync('./latestData.json', JSON.stringify(newEntries, null, 2));

    const now = new Date().toLocaleString();
    console.log(`✅ [${now}] 데이터 수집 완료, 누적 개수: ${newEntries.length}`);
  } catch (err) {
    const now = new Date().toLocaleString();
    console.error(`❌ [${now}] 데이터 가져오기 실패:`, err.message);
  }
}

fetchAndParseData();