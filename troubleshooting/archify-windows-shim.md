# archify finalize가 Windows에서 실패 (lstat dev=0)

## 증상
archify `finalize`/`validate`가 `finalize-receipt-changed-during-inspection` 또는 `output/target-changed`로 실패한다.

## 원인
경로 기준 `fs.lstat/stat`이 `dev=0`을 돌려준다(핸들 `fstat`은 정상). archify는 쓰기 전후 두 값을 비교하므로 파일이 바뀐 것으로 판단한다.

확인한 환경 (2026-10-30): Windows 11 Pro 26300, Node v22.15.0, libuv 1.49.2

## 해결
[tools/win-stat-dev-shim.cjs](../tools/win-stat-dev-shim.cjs)를 `C:\Users\Administrator\.claude\tools\`에 두고, archify를 실행할 때만 붙인다.

```
NODE_OPTIONS="--require C:/Users/Administrator/.claude/tools/win-stat-dev-shim.cjs" node C:/Users/Administrator/.claude/skills/archify/bin/archify.mjs finalize ...
```

- 경로는 `C:/` 형식으로 쓴다. Git Bash의 `/c/...` 형식은 Node가 찾지 못한다.
- NODE_OPTIONS를 전역으로 걸지 않는다. 테스트와 서버까지 영향을 받는다.

## 전역 CLAUDE.md 등록
Claude가 어느 프로젝트에서든 shim을 붙여 실행하도록 전역 CLAUDE.md에 줄을 넣는다. 넣을 줄은 [usage/claude-global.md](../usage/claude-global.md)에 있다.

새 PC나 다른 계정으로 옮길 때는 shim 파일도 `C:\Users\<계정>\.claude\tools\`에 복사한다.

프로젝트에서 아키텍처 다이어그램을 만드는 요청문은 [usage/archify-architecture.md](../usage/archify-architecture.md)에 있다.

## 지워도 되는 조건
아래 결과가 0이 아니면 Node나 Windows 업데이트로 고쳐진 것이다. 그때는 shim과 전역 CLAUDE.md의 해당 줄을 지운다.
```
node -e "console.log(require('fs').lstatSync('package.json').dev)"
```
