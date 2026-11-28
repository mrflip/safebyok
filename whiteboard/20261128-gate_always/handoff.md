# gate_always: handoff, 2026-11-28 (second)

A workshop (`/workshop`): the Coach and the agent decide by consensus, and workers build each round, each on a model
chosen for its task. The Coach is catching up on the thread's reports, so a ruling here may answer an earlier report
than the latest work: read each ruling beside what it quotes.

## Where things stand

* **The stack, bottom first:** #949 (1 commit), #950 (4 commits by code area, with #951's `ante` to `prior` and
  `bankRows` to `bankRecords` renames moved in), #951 (1 commit), #952 (this thread, draft, branch
  `claude/zen-tesla-jvdtuk`, carries `ci`).
* **#950's first three commits are red on purpose**: only its tip builds. CI is green on that tip.
* **The pre-squash tips** are `6f2859b` (#949), `549c208` (#950) and `5d25b04` (#951). No tag for them is pushed.
* **#950's and #951's bodies** still describe the split as it was before the renames moved; their titles are corrected.
* **#952** is reviewed (`thread-reviewer`, opus, medium: nothing significant), style-checked (`style-reviewer`, sonnet),
  and green in CI at `fa7b9a5`; the restore after it is green under `pnpm justify`. It stays a draft: the Coach takes it out.
* **#952's body is out of date**: it describes the first round only.

## What #952 has, in the order built

1. The bank always has its gate from sign-in on (`VaultMinder.ensureRootCars()`), modelling the shell until one is stored.
2. A hunt-and-correct over `packages/safebyok`'s comments, doc blocks and test titles, and a Goofus pass over `bank.ts`
   and `gate.ts`.
3. `need_user`, a refusal kind of its own (safebyok-big's list gains it), thrown by `needUser()`.
4. `bank.life` and `BankLife` removed; `Bank.makeThing` dispatches to each class's `make`; `bank.stats()` demands no live roots.
5. Callers pass the gate whole and the callee picks its six `GateLife` fields; `gate.life` and the nested `ProvableGate`
   are gone. No ctx byte moved.
6. A gate reaches no device: its gatings get `provingDevice` and `demandEnabled` through the bank's friend, and the bank
   builds every lease.
7. The bank trusts its stage: one throwing accessor for the VaultMinder, `connect` and `signin` decide once what to
   start, and `areRootsLive` is the VaultMinder's, with the bank forwarding.
8. Unread public members of `Bank` and `Gate` were removed (`7e180f9`), then restored on the Coach's ruling (`2aff118`).

## Rulings, the Coach's, 2026-11-28

* **Squash #949 as it is; move #951's mechanical renames into #950; squash each, #950 by code area.** Done.
* **A bank always has a gate, whatever its stage: at times the gate models the shell.** Done, from sign-in on.
* **No gate when there is no user** ("I don't feel strongly about it"). No stand-in gate is built.
* **`need_user` only where it is honest:** "if a natural condition check is clearly due to the absence of a user, that will
  be a better refusal name than the second order consequence of it... But I don't want code with more branching, or
  claiming a reason which is a guess. For react, same thing: use it when it is an honest tailwind for debugging." React
  is unchanged: its no-user check has two causes.
* **VOCABULARY forbids unlock as the name of an object, not as a noun:** "code-wise it's an action, with adjectivally
  unlock events." And "Leave react react-y": `const unlock = bank.useUnlock()` stands.
* **"Report but never hold on to a refusal over writing clean code."** And: "back compat is strictly out of bounds: not
  necessary, not wanted. There's been no public release."
* **`bank.life` is removed, "as other unneeded code is too".** Done.
* **`Bank.makeThing` "should look at the modelkind and dispatch to the right make function, which actually knows what to
  validate".** Done. That `begun` is parsed twice, once to read the modelkind: "Yes good".
* **`bank.stats` "should not look for trouble it doesn't need, unless that's a side effect of a shared precondition
  check".** Done.
* **Callers pass the gate and the callee picks** ("Go for it"). The places that use the six fields "can slice down if
  needed; chances are decent they don't need to: consistency checks only insist on overlapping fields being equal." One
  stays sliced: a proving's stored copy, compared by `===` between two provings.
* **The bank hands the gating's friend what it needs of the device; `gate.device` goes** ("That sounds right"). Done.
* **The bank trusts its stage** ("Perfectly put"): "The bank learns what it has at its lifecycle verbs, once. Code that
  runs inside a stage trusts that stage." The test: "if the false branch can be reached only by a mis-built bank, or by a
  stage the caller cannot be in, delete the check." Without `as` casts: "Throwing accessors or stub mimics help." It does
  not remove a branch whose two answers are both normal, a public entrypoint's one guard, or validation of what storage or
  a host hands in. Kept on purpose: `#followStored`'s `areRootsLive` guard, since a gate's tombstone keeps its lifepath.
* **`areRootsLive` is the VaultMinder's, and the bank forwards** ("Go ahead on your proposals"). Done.
* **"Keep the Bank fields. Gate should duck type as its record."** And of the gate's forwarders to its bank: "Keep the gate
  ones for the moment -- some of the ones on that list look like things other methods should be calling on this not
  bank." This replaces the earlier go-ahead to remove them, which had been built.
* **TODO: rename `VoidSentinel` to `EmptyThing`.** Recorded in `TODO.md`, not built.

## Restored

* **The members `7e180f9` removed are back** (`2aff118`): the bank's `banktok`, `tryStats()`, `tellBadNews()`,
  `leaseLoggable`, `endCause`, `isUnlockWanted`, `isSoftlocked` and `leaseEndsAt`; the gate's `seal`, `unseal`, `lock`,
  `ensureUnlocked`, `dismissUnlock` and its status getters, each a one-line forward to the bank's. Their tests are back,
  and the test helper `TH.readSoftlocked` is gone. `bank.vaultMinder` (nullable) stays removed: it went under the stage
  rule, not as unread.

## Open, awaiting the Coach

1. **Which of the gate's forwarders should other code call on the gate, not the bank?** The Coach's remark above. Today
   every caller of `seal`, `unseal`, `lock` and `ensureUnlocked` uses the bank's.
2. **`scope` on `Thing`.** The Coach asked why it is not there. It is declared abstract on `Thing` because of the class's
   `ScopeT` type parameter; `Gate` and `Box` each implement it as the same line, `ThingChecks.thingScope.parse(this)`. The
   agent's lean, firm: make it concrete on `Thing` and drop `ScopeT`.
3. **`Box.make`'s and `Gate.make`'s bank-scope check** is a separate `Validator.demandConsistent(StampChecks.bankScope
   .parse(seen), bank.scope, { kind: 'record_conflict' })` after the argument parse. The agent's lean, moderate: one
   `StampChecks.bankScope.parseConsistent(seen, bank.scope, { kind: 'record_conflict' })`.
4. **Why does the bank keep a set of vaults?** VOCABULARY says a vault is "One per bank"; one production call fills the
   set. The agent's lean, moderate: the device, which makes the one vault, connects and disconnects it; `#vaults`,
   `hostVault` and `HostedVault` go.
5. **The birth still reaches the device directly** (`BirthGating` reads `device.demandEnabled`, `device.bank`,
   `device.scope`). The agent's lean: through its friend, as the other gatings go.
6. **`device.vaultTSQ`'s second check** claims `disabled` for a state only a mis-built device reaches. Lean: delete it.
7. **`device.signin()`'s catch asks `bank.areRootsLive`**, which refuses `need_user` if `VaultMinder.make` threw, so
   `signin` can reject though its doc says it never does. Lean: show the refusal without asking.
8. **`replacePassphrase` judges strength twice**, once before the key derivation and once inside `buildNovel`. Lean: keep,
   with a `//` saying the early refusal saves the derivation, if that is its reason.
9. **Two multi-clause test titles** (`thing-car.test.ts` "has when its Thing's last news was read: ...";
   `bank.test.ts` "refuse 'bank_locked' while the bank is locked, and its device's end cause ...") want splitting.
10. **No one has checked that each rewritten doc block reads as plain English**: the documentarian's job.

## For whoever picks this up

* Worker worktrees are under `.claude/worktrees/`; their local branches (`hunt-obvious`, `goofus-pass`, `need-user`,
  `round-two`, `gate-ducks`, `trust-the-stage`, `style-pass`) are all picked onto the branch already.
* The reviewer's four commits use the prefixes `safebyok:` and `changeset:`, which PROCESS.md's table does not have.
* A draft's CI runs only on a push made after the `ci` label; #952 has it.
