# Security Specification — SPANISH TIME

## 1. Data Invariants
- Every `/users/{userId}` document belongs exclusively to `request.auth.uid == userId` with a verified Google email (`request.auth.token.email_verified == true`).
- No user can read, list, create, update, or delete another user's `/users/{userId}` or `/users/{userId}/avatar/current` document.
- `uid`, `email`, and `createdAt` are immutable after creation; `createdAt` and `updatedAt` must strictly equal `request.time`.
- All strings have explicit length caps, all integers have non-negative upper bounds, all arrays (`completedLessonIds <= 100`, `favoriteVerbIds <= 300`) are bounded, and `skillBreakdown` strictly contains only the 4 numeric keys `grammar`, `vocabulary`, `pronunciation`, `peninsularIdioms` in `[0, 100]`.
- `/users/{userId}/avatar/current` verifies parent `/users/{userId}` exists and is owned by `request.auth.uid`, isolating base64 image data from frequent XP/streak writes.
- Blanket reads and `allow list` on `/users` and `/users/{userId}/avatar` are strictly denied (`false`).

## 2. Dirty Dozen Payloads (Must All Return PERMISSION_DENIED)
1. **Unauthenticated read/write**: Reading or writing `/users/abc` with `request.auth == null`.
2. **Cross-user read**: User `alice` calling `get` on `/users/bob`.
3. **Collection scraping**: User `alice` calling `list` on `/users`.
4. **UID spoofing on create**: User `alice` writing `/users/alice` with `{ uid: "bob", ... }`.
5. **Shadow/ghost field injection**: Creating `/users/alice` with extra `{ isAdmin: true }`.
6. **Unverified email write**: Signed-in user with `email_verified: false` attempting `create` or `update`.
7. **Immortal field mutation**: Updating `createdAt`, `uid`, or `email` on `/users/alice`.
8. **Client timestamp forgery**: Sending a fake past/future `updatedAt` instead of `request.time`.
9. **Value poisoning**: Setting `displayName` to a 500-char string, `level` to `"Z9"`, or `accuracyRate` to `150`.
10. **Array DoS**: Sending `completedLessonIds` with 101+ items or non-string first element.
11. **Avatar poisoning**: Writing `/users/alice/avatar/current` with a `javascript:` URL or >45KB payload.
12. **Orphaned avatar write**: Writing `/users/alice/avatar/current` when parent `/users/alice` does not exist.

## 3. Red Team Audit Summary
- **Shadow Update Test**: Blocked by `keys().hasOnly(...)` on create and `diff().affectedKeys().hasOnly(...)` on every action branch of update.
- **Email Spoofing Test**: No email-based admin privilege exists; all writes require `request.auth.token.email_verified == true` and strict UID ownership.
- **PII Blanket Test**: `/users/{userId}` allows `get` strictly when `isOwner(userId)` and `allow list: if false`.
- **Query Trust Test**: No `allow list` rules exist anywhere in the ruleset.
- **Value Poisoning Test**: `isValidUserProfile(incoming())` and `isValidUserAvatar(incoming())` wrap the entire `create` and `update` logic.
- **Resource Exhaustion Test**: Evaluation order strictly enforces auth -> static validation (`isValidId`, `isValid*`) -> relational `get()`/`exists()`.
