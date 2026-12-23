# docker run으로 Redis를 띄우면 앱이 못 붙는다

## 증상
`docker ps`에 Redis 컨테이너가 `Up` 상태로 보이는데도, 앱(`REDIS_ENABLED=true`)이 `127.0.0.1:<REDIS_PORT>`에 연결하지 못한다.

## 원인
`docker run redis:7.4-alpine`처럼 이미지만 지정해서 직접 띄우면 포트 매핑(`-p`)·비밀번호(`--requirepass`)·영속성 옵션이 전혀 안 들어간다. 이 값들은 전부 `infra/redis/docker-compose.yml`과 `infra/redis/.env`(`REDIS_PORT`, `REDIS_PASSWORD`)에 정의돼 있어, `docker run`으로는 재현되지 않는다.

`docker port <컨테이너>`가 빈 결과를 돌려주면(포트 매핑이 아예 없음) 이 문제다.

## 해결
Redis는 항상 `infra/redis`에서 compose로 띄운다.
```
cd infra/redis
docker compose up -d
```
이미 `redis-local`이라는 이름의 컨테이너가 존재하면(한 번 만든 뒤 멈춘 상태) 새로 만들 필요 없이 재시작만 하면 된다.
```
docker start redis-local
```

`docker run`으로 잘못 띄운 포트매핑 없는 컨테이너는 그냥 지운다(`docker rm -f <컨테이너ID>`) — 이름이 Docker가 임의로 붙인 것(`competent_shannon` 등)이면 compose로 안 띄운 것이라는 신호다.

## 다른 프로젝트에도 해당
`infra/`의 다른 서비스(mysql, mongodb, qdrant 등)도 같은 구조 — 호스트 포트/비밀번호/볼륨이 각 서비스 디렉토리의 `docker-compose.yml`+`.env`에 있고, `docker run`으로 직접 띄우면 이 설정들이 빠진다. 포트 충돌 방지를 위해 호스트 포트를 서비스 기본값과 다르게 매핑해둔 경우가 많으니(예: Redis는 6379 대신 6380) 항상 해당 `.env`를 먼저 확인한다.
