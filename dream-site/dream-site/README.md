# i love you n me
정적 사이트. 빌드나 서버 코드 불필요.

1. ZIP 압축 해제 후 모든 파일을 GitHub 저장소 루트에 업로드.
2. GitHub Pages: Settings > Pages > Deploy from a branch > main / root. 또는 Cloudflare Pages에서 저장소 연결, 프레임워크 None, 빌드 명령 비움, 출력 디렉터리 저장소 루트.
3. assets 폴더에 사진/음악을 넣고 EDIT에서 assets/banner.jpg 같은 경로를 입력.
4. EDIT 저장은 현재 브라우저에만 반영. JSON 내보내기로 받은 config.json을 저장소의 기존 파일과 교체하고 커밋하면 방문자에게도 반영됨. 이전 로컬 설정이 남으면 사이트 데이터 삭제 후 확인.
5. 로컬 미리보기: 폴더에서 python -m http.server 8000 실행 후 브라우저에서 localhost:8000 접속. 파일을 직접 열면 config.json 로딩이 제한될 수 있음.

공개 사이트이므로 비공개 정보나 권한 없는 이미지/음원을 넣지 마세요. EDIT는 관리자 인증 기능이 아니며 방문자의 로컬 변경은 공개 사이트를 바꾸지 않습니다. 날짜 및 콘텐츠는 예시입니다.
