---
name: std-transactions-locks
description: >-
  Review 1C writes and concurrency (транзакции, блокировки, проведение).
disable-model-invocation: true
---

# Transactions

Platform writes already open a transaction. Pair explicit begin and commit or rollback in one method. Nested scopes are not independent. An exception prevents commit even if caught. Roll back before further database access, including reference presentation. Keep transactions short. Batch large loads.

For exceptions, examples or detailed review see:

- [ИТС #std783, BSL template, lock practices, batching and checklist](transactions.md)
