/*
 =====================================================================
  [서버 10 · store.mjs] 게시글 저장소 — JSON 파일에 읽고 쓰기
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, 서버를 실행해 완성 기준과 비교하세요.
  📌 요구사항
    ① class PostStore — constructor(file) : 파일 경로 · posts 배열 · nextId
    ② async load()  : 파일이 있으면 읽어서 { nextId, posts } 복원, 없으면(ENOENT) 빈 상태로 시작
    ③ async save()  : 폴더가 없으면 만들고, 임시 파일에 쓴 뒤 rename 으로 교체 (저장 중 종료돼도 원본이 깨지지 않게)
    ④ list({ q, page, limit }) · get(id) · async create(data) · async update(id, changes) · async remove(id)
       create · update · remove 는 바꾼 뒤 await this.save()
 =====================================================================
*/
import { readFile, writeFile, mkdir, rename } from 'node:fs/promises';
import { dirname } from 'node:path';

export class PostStore {
    // TODO 1 : constructor(file) { this.file = file; this.posts = []; this.nextId = 1; }
    // ✏️ 여기에 작성

    // TODO 2 : async load() — try { const data = JSON.parse(await readFile(this.file, 'utf8')); this.posts = data.posts ?? []; this.nextId = data.nextId ?? 1; }
    //                        catch (err) { if (err.code !== 'ENOENT') throw err; }   ← 파일이 없으면 빈 상태로 시작
    // ✏️ 여기에 작성

    // TODO 3 : async save() — await mkdir(dirname(this.file), { recursive: true });
    //                        const tmp = this.file + '.tmp';
    //                        await writeFile(tmp, JSON.stringify({ nextId: this.nextId, posts: this.posts }, null, 2));
    //                        await rename(tmp, this.file);
    // ✏️ 여기에 작성

    // TODO 4 : list({ q = '', page = 1, limit = 10 }) — 서버 09 의 목록 처리와 같음 → { total, page, limit, items }
    //          get(id) — return this.posts.find(p => p.id === id) ?? null;
    // ✏️ 여기에 작성

    // TODO 5 : async create({ title, name, text }) — post 만들어 push → await this.save() → return post
    //          async update(id, changes)          — { ...기존, ...changes, updatedAt } 로 교체 → save → return updated
    //          async remove(id)                   — filter 로 제거 → save
    // ✏️ 여기에 작성

}
