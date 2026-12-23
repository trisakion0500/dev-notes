# dev-notes

프로젝트에 묶이지 않는 개발 환경 트러블슈팅과 도구 원본을 모은다.

- 문서 하나에 문제 하나를 적는다: 증상, 원인, 해결, 확인한 환경, 지워도 되는 조건
- `tools/`의 파일은 원본이다. 실제로 쓰는 위치(예: `~/.claude/tools/`)에 복사해서 쓴다.
- 비밀번호, API 키, `.env` 내용은 적지 않는다.

## 트러블슈팅
- [archify finalize가 Windows에서 실패 (lstat dev=0)](troubleshooting/archify-windows-shim.md)
- [docker run으로 Redis를 띄우면 앱이 못 붙는다](troubleshooting/redis-docker-run-vs-compose.md)

## 사용법
- [archify로 프로젝트 아키텍처 다이어그램 만들기 (요청문)](usage/archify-architecture.md)
- [전역 CLAUDE.md에 넣을 줄](usage/claude-global.md)
