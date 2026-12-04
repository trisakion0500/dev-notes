# 전역 CLAUDE.md에 넣을 줄

`C:\Users\Administrator\.claude\CLAUDE.md`는 모든 프로젝트의 Claude가 처음에 읽는다. 새 PC나 계정을 세팅할 때 아래 줄을 넣는다.

```
- archify finalize는 NODE_OPTIONS="--require C:/Users/Administrator/.claude/tools/win-stat-dev-shim.cjs"를 붙여 실행한다(경로는 C:/ 형식, /c/ 형식은 실패).
- 도구나 개발 환경 오류가 나면 먼저 `C:\workspace\dev-notes\troubleshooting\`에 같은 문제가 있는지 확인한다. 새로 해결한 문제는 그 저장소에 문서로 추가하자고 제안한다.
```

| 줄 | 이유 | 지워도 되는 조건 |
|---|---|---|
| archify shim | [archify finalize가 Windows에서 실패](../troubleshooting/archify-windows-shim.md) | 그 문서의 "지워도 되는 조건" |
| dev-notes 확인 | 해결한 문제를 프로젝트가 바뀌어도 다시 찾게 한다 | — |

다른 PC나 계정에서는 경로(`C:/Users/Administrator`, `C:\workspace\dev-notes`)를 그 환경에 맞게 고친다.
