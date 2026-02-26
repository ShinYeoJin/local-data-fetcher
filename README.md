📝 README — 포트 테스트 & 실시간 데이터 수집

프로젝트 개요
이 프로젝트는 로컬 환경에서 회사 서버 역할을 하는 포트 테스트와 txt 파일 기반 데이터 수집/누적을 실습하는 용도.

주요 목적:
서버 포트 열기 및 데이터 제공 확인
txt 파일 데이터를 다른 서버로 가져오기
데이터를 파싱하여 JSON으로 누적 저장
실시간 계측 시뮬레이션 구조 이해
⚠️ 실제 회사 서버 적용 전 테스트용 구조임.

폴더 구조
port-test/
│
├─ companyServer.js   # 회사 PC 역할 서버 (txt 데이터 제공)
├─ mainServer.js      # 우리 서버 역할 (JSON 제공)
├─ fetchData.js       # txt → JSON 변환 및 누적
├─ data.txt           # 테스트용 데이터 파일
├─ latestData.json    # 수집 후 누적 데이터 저장
├─ package.json
└─ node_modules/

설치
Node.js 설치 (v18 이상 권장)

프로젝트 폴더 이동
cd /Users/ATIV1/Desktop/port-test

의존성 설치
npm install express axios

실행
1️⃣ 회사 서버 실행
node companyServer.js
브라우저: http://localhost:7777/data
data.txt 내용이 출력되면 성공

2️⃣ 데이터 수집 (fetchData.js)
node fetchData.js
data.txt에서 데이터를 읽어 JSON으로 변환 후 latestData.json에 저장
터미널 로그 예시:
✅ [2/26/2026, 11:50:00 PM] 데이터 수집 완료, 누적 개수: 4

3️⃣ 우리 서버 실행 (mainServer.js)
node mainServer.js
브라우저: http://localhost:3000/fetch
latestData.json 배열 전체가 JSON 형태로 표시됨

4️⃣ 반복/자동 수집 (cron 예시)
테스트용 2분 단위 반복 실행:
*/2 * * * * /usr/local/bin/node /Users/ATIV1/Desktop/port-test/fetchData.js >> /Users/ATIV1/Desktop/port-test/fetch.log 2>&1
fetch.log에 실행 기록 저장
자동 실행 시 /fetch에서 항상 최신 누적 데이터 확인 가능

데이터 형식
data.txt 한 세트 예시:
temperature:25
humidity:60
status:normal

latestData.json 출력 예시:
[
  {"temperature":"25","humidity":"60","status":"normal","_time":"2026-02-26T14:40:12.266Z"},
  {"temperature":"30","humidity":"70","status":"normal","_time":"2026-02-26T14:42:12.266Z"}
]
_time 필드: 데이터 수집 시각

테스트 결과 확인
1. data.txt에 새로운 세트 추가
2. node fetchData.js 실행 → 터미널 로그 확인
3. latestData.json 확인 → 배열 누적
4. http://localhost:3000/fetch 확인 → 브라우저에서 JSON 배열 확인

학습 포인트
1. 포트 개념 이해 (서버 포트 7777, 3000)
2. 서버-클라이언트 구조 이해
3. txt 파일 → JSON 파싱 및 누적 저장
4. 반복/자동 수집 시뮬레이션
5. timestamp로 수집 시간 추적 가능