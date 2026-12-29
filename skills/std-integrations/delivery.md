## 5. Security

- Credentials, tokens, API keys — only via **write-protected configuration constants** or the БСП "Безопасное хранение паролей" subsystem. Hardcoding is forbidden (`std-security`).
- Validate the token/session before each request; implement token refresh centrally.

## 6. Idempotency and retries

- Mutating requests must be idempotent on the 1C side: store the operation key in an information register and check status before resending.
- Retry policy: bounded number of attempts with exponential backoff. Infinite retry loops are forbidden.

## 7. Testing

- Verify the contract first manually (Postman, curl) on a test endpoint, then capture expected responses as examples in comments / documentation.
- For unit-level checks of parsing/serialization, write a minimal handler that does not depend on the network.

## 8. Documentation

For every new integration module record at the top (or in the metadata-object card): the external system, the contract (URL, method, format), the authentication scheme, the required roles, and a link to the requirements document.

Local out-of-1C prototyping (curl, Postman, ad-hoc scripts) is acceptable for contract debugging only. Production code stays in BSL — Python or other languages do not enter the repository.
