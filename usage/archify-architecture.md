# archify로 프로젝트 아키텍처 다이어그램 만들기 (요청문)

다른 프로젝트에서 Claude Code에 그대로 붙여 넣는다. `[예: ...]` 부분만 그 프로젝트에 맞게 바꾼다.

```
/archify 이 저장소의 시스템 아키텍처 다이어그램을 코드 근거로 만들어줘.

[범위]
- 프로세스: [예: API 서버, 워커, 관리 서버] — 각 엔트리 파일을 근거로
- 저장소: [예: MySQL, Redis] — 연결을 만드는 코드를 근거로
- 외부 호출자: [예: 게임 서버, 운영자 브라우저]
- 위에 없는 것도 코드에서 실제 런타임 연결이 확인되면 넣고, CLI 같은 보조 도구는 카드에만 적어줘
- 각 연결에는 무엇을 하는지 짧은 라벨을 붙여줘 (예: "순위 반영·조회", "감사 로그")
- 카드 2~3개로 핵심 설계 포인트를 요약해줘

[폴더 규칙]
- 작업 폴더: .archify/architecture-system-<YYYYMMDD-HHMMSS>/ 에 candidate.json, architecture.html, 영수증을 둔다
- .gitignore에 .archify/ 가 없으면 추가한다
- 완성본: docs/diagrams/architecture.html (작업 폴더 html의 바이트 복사)
  docs/diagrams/architecture.json (candidate에서 meta.output만 docs/diagrams/architecture.html로 바꾼 것)
- meta.repository에 origin URL과 현재 HEAD 커밋(40자리)을 넣는다

[형식]
- 한글 라벨, meta.locale "ko", quality_profile "showcase"
- 이미지(PNG/SVG) 내보내기는 하지 않는다. HTML과 문서 링크만 둔다

[실행 환경: Windows]
- finalize는 저장소 루트에서 이렇게 실행한다 (shim 경로는 C:/ 형식, /c/ 형식은 실패):
  NODE_OPTIONS="--require C:/Users/Administrator/.claude/tools/win-stat-dev-shim.cjs" node C:/Users/Administrator/.claude/skills/archify/bin/archify.mjs finalize architecture <candidate.json> <out.html> --repo-root . --quality showcase --json

[마무리]
- 링크는 아직 넣지 말것
- 커밋·푸시는 내가 지시할 때만 한다
```

전역 CLAUDE.md에 shim 줄을 넣었다면 `[실행 환경: Windows]` 부분은 빼도 된다. shim이 왜 필요한지는 [archify finalize가 Windows에서 실패](../troubleshooting/archify-windows-shim.md)를 본다.
