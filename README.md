# 목회 코파일럿 스튜디오

목회코파일럿 스튜디오 사이트

기존 목회 코파일럿 스튜디오를 첫 화면으로 사용하는 Code&Word Lab의 Cloudflare Workers 프로젝트입니다. 첫 화면과 이미지, 바로가기 설치 기능은 `public/`에 들어 있습니다. 설교 준비 프롬프트는 `/sermon/`, 콘텐츠 스튜디오는 `/content/`, 에이전트 스튜디오는 `/agents/`에서 열립니다.

## Cloudflare Workers에 첫 배포

1. 새 GitHub 저장소의 루트에 `wrangler.jsonc`, `README.md`, `public/`을 올립니다.
2. Cloudflare 대시보드의 **Workers & Pages → Create application**에서 **GitHub**를 선택하고 준비한 저장소를 연결합니다.
3. Worker 이름을 `ministry-copilot`으로 설정합니다. 루트 디렉터리는 저장소의 루트로 두고, 별도의 빌드 명령은 비워 둡니다. 배포 명령은 `npx wrangler deploy`입니다.
4. 배포가 끝나면 `workers.dev` 주소에서 첫 화면, 도구 링크, 바탕화면 바로가기 안내를 확인합니다.
5. 최종 주소가 `codenword.net`이라면 해당 도메인이 같은 Cloudflare 계정에 활성화되어 있는지 확인합니다. Worker의 **Settings → Domains & Routes → Add → Custom Domain**에서 도메인을 연결합니다. 해당 주소에 이미 운용 중인 사이트가 있으면 연결 전에 현재 설정을 확인합니다.

`wrangler.jsonc`의 빌드 명령이 `studios/content`의 원본으로 콘텐츠 스튜디오를 만들고, `public/agents/`의 에이전트 스튜디오와 함께 `.deploy/`에 배치합니다. 에이전트 도구는 `public/agents/`에서, 콘텐츠 화면과 편집기는 `studios/content/`에서 수정합니다. 배포 파일만 로컬에서 확인하려면 `npx wrangler deploy --dry-run`을 사용합니다.

설교 준비 도구의 화면과 프롬프트는 `studios/sermon/`에 있습니다. 기존 공개 배포본의 브라우저 코드를 가져왔으며, GitHub에 저장된 코드로 `public/sermon/assets/editor.js`를 빌드합니다.

GitHub에 연결하지 않고 배포하려면 로그인한 터미널에서 압축을 푼 프로젝트 루트로 이동한 뒤 `npx wrangler deploy`를 실행합니다. 로컬에서 화면을 확인할 때는 `npx wrangler dev`를 실행합니다.

## 새 목회 도구 추가

`public/index.html`의 `<section class="portals">` 안에서 기존 카드 하나를 복제합니다. 링크 주소, 분류, 제목, 설명을 바꾸고 설명의 `id`와 카드의 `aria-describedby`에 같은 고유값을 지정합니다. 카드는 데스크톱에서 한 줄에 최대 세 개, 좁은 화면에서는 한 줄에 하나씩 배치됩니다. 같은 도메인에서 독립 페이지를 제공하려면 `public/도구이름/index.html`을 추가하고 카드 링크를 `/도구이름/`으로 지정합니다.

GitHub 자동 배포가 연결된 뒤에는 배포 브랜치에 반영한 변경 사항이 Cloudflare에 배포됩니다.
