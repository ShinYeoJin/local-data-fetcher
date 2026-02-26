const express = require('express');
const fs = require('fs');
const app = express();

app.get('/data', (req, res) => {
  try {
    const data = fs.readFileSync('./data.txt', 'utf-8');
    res.send(data);
  } catch (err) {
    console.error(err);
    res.status(500).send('파일 읽기 실패');
  }
});

app.listen(7777, () => {
  console.log('회사 PC 역할 서버 실행 (포트 7777)');
});