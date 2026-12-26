# OutlandersGuia — Security Specification (Phase 0)

## 1. Data Invariants
- Every document in `/guides/{guideId}` MUST carry `authorId == request.auth.uid`, valid enum fields (`role`, `element`, `difficulty`, `status`), bounded string/array lengths, and server-verified `createdAt` / `updatedAt` timestamps (`request.time`).
- Public `list` and `get` reads on `/guides` strictly return `status == 'published'` guides (or guides owned by `request.auth.uid`).
- Only the guide owner (`existing().authorId == request.auth.uid`) can edit build contents, archive, or delete their guide.
- Every document in `/guideLikes/{likeId}` uses deterministic composite ID `{guideId}_{userId}` and can only be created/deleted atomically alongside a `±1` update to `likesCount` on the parent `/guides/{guideId}` via `getAfter` / `existsAfter`.
- `/users/{userId}` stores zero PII (no email, phone, or address) and is strictly readable/writable by its owner (`request.auth.uid == userId`).

## 2. Dirty Dozen Attack Payloads (All Must Fail with PERMISSION_DENIED)
1. **Identity Spoofing on Guide Create**: `{ "authorId": "other_user_uid", ... }`
2. **Shadow Field Injection**: Guide create with extra field `{ "isFeatured": true }`
3. **Oversized Title Poisoning**: `{ "title": "AAAA...(>90 chars)" }`
4. **Invalid Document ID Poisoning**: Guide path `/guides/bad$id!space`
5. **Client-Forged Timestamp**: `{ "createdAt": "2020-01-01T00:00:00Z" }`
6. **Non-Owner Guide Edit**: Authenticated User B attempting to modify User A's `summary`
7. **Author Immutable Field Tamper**: Owner trying to change `authorId` or `createdAt` on update
8. **Fake Likes Inflation**: Updating `likesCount: 9999` without a corresponding atomic `guideLikes` creation
9. **Archived Guide Scraping**: Unauthenticated user trying to read a guide with `status == 'archived'`
10. **Array Flood Attack**: Guide with `rotationSteps` containing 25 elements (cap is 10)
11. **Like Spoofing**: Creating `/guideLikes/guide1_otherUid` while authenticated as `userA`
12. **PII / Profile Cross-Read**: User B attempting to read `/users/userA`
