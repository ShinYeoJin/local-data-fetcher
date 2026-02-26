const express = require('express');
const fs = require('fs');
const app = express();

app.get('/fetch', (req, res) => {
  let data = [];
  if (fs.existsSync('./latestData.json')) {
    try {
      data = JSON.parse(fs.readFileSync('./latestData.json', 'utf-8'));
    } catch (err) {
      console.warn('⚠ latestData.json 파싱 실패, 빈 배열 반환');
      data = [];
    }
  }
  res.json(data); // 누적 데이터 전체 반환
});

app.listen(3000, () => {
  console.log('우리 서버 실행 (포트 3000)');
});