// Windows + libuv 1.49 경로 stat이 dev=0을 돌려주는 문제 우회: 핸들 fstat의 볼륨 번호로 채운다.
// ponytail: 드라이브 루트 단위 캐시라 마운트 폴더(junction으로 다른 볼륨)는 틀릴 수 있다. Node/libuv 수정 후 삭제.
const fs = require('fs');
const path = require('path');
const { syncBuiltinESMExports } = require('module');

if (process.platform === 'win32') {
    const cache = new Map();
    const volumeDev = (p, bigint) => {
        const root = path.parse(path.resolve(String(p))).root.toLowerCase();
        if (!cache.has(root)) {
            let fd;
            for (const target of [p, root]) {
                try {
                    fd = fs.openSync(target, 'r');
                    cache.set(root, fs.fstatSync(fd, { bigint: true }).dev);
                    break;
                } catch {
                } finally {
                    if (fd !== undefined)
                        fs.closeSync(fd);
                    fd = undefined;
                }
            }
        }
        const dev = cache.get(root);
        if (dev === undefined)
            return undefined;
        return bigint ? dev : Number(dev);
    };
    const fix = (st, p, opts) => {
        if (st && (st.dev === 0 || st.dev === 0n)) {
            const dev = volumeDev(p, typeof st.dev === 'bigint');
            if (dev !== undefined)
                st.dev = dev;
        }
        return st;
    };
    for (const name of ['lstatSync', 'statSync']) {
        const orig = fs[name];
        fs[name] = function (p, opts) {
            return fix(orig.call(this, p, opts), p, opts);
        };
    }
    for (const name of ['lstat', 'stat']) {
        const orig = fs.promises[name];
        fs.promises[name] = async function (p, opts) {
            return fix(await orig.call(this, p, opts), p, opts);
        };
        const origCb = fs[name];
        fs[name] = function (p, opts, cb) {
            if (typeof opts === 'function')
                [opts, cb] = [undefined, opts];
            return origCb.call(this, p, opts, (err, st) => cb(err, err ? st : fix(st, p, opts)));
        };
    }
    syncBuiltinESMExports();
}
