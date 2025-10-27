# Vercel 배포 및 서버 연결

Render에서 깃허브 레포의todo 서버파일 연동하고

부트에러 확인(db가 연결 안되있기 때문 Aiven에서 연결해주자)

# Aiven

에서 mysql로 크리에이트 서비스해서 MYSQL_HOST, MYSQL_PORT, MYSQL_PASSWORD, MYSQL_CA_PEM 제공받은후

내 todo서버코드 .env에 넣어준다(ca_pem 파일도)

워크벤치에서 테이블 생성(todo서버코드의 변수id, title, completed에 맞춰)
<img width="972" height="413" alt="image" src="https://github.com/user-attachments/assets/cd952b78-c8d8-401b-b62b-dcaef941bdcd" />

렌더에서 연결한 프로젝트 도메인화면 접속 /api/todos 입력하면 데이터 조회 

# Vercel
todos 클라이언트 .env에 render에서 발급받은 서버url 복붙

도매인 접속(내 컴의 서버를 npm run dev한 상태라면 데이터 정상조회) 화면 조회
