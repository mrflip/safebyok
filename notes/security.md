# Security: decisions to look at

Describe decisions here that, in your judgement, could merit closer security review, or could
interact with later decisions to create a security issue. Do not justify why they are, or are not,
concerning; do not predict what might heighten concerns. Instead, in a sentence or so, brief a
security expert who knows what questions to ask.

**Adding an entry.** The agent that made the decision hands it to a `sonnet` subagent with this
file's path, the caution in a sentence or two, the date, and the PR or branch, and commits what
the subagent wrote. The subagent searches the entries for the same mechanism (`rg -n` for its
names), reading only the ones it finds. Where one already says it, the subagent adds an amendment
line after that entry (below). Otherwise it writes a new dated entry at the top of *Of Interest*.
Either way it keeps the voice above, rewrites no entry, and returns the lines it added.

**Amending an entry.** No entry is ever rewritten: its words stay as written. An entry that later
work changes gets a line added directly after it, `amended YYYY-MM-DD (thread): what is now true`,
for example `amended 2026-10-21 (b_simplify): …`, so a reader sees what it said and what it says now
in one place.

**A one-time rename (2026-10-18; extended 2026-10-18, 2026-10-19).** With the Coach's approval, the entries
below had their retired words changed to the reform's cast in one mechanical pass (VOCABULARY.md;
the retired names are in `notes/old_vocabulary.md`), so that a search for a current name finds
the entries that discuss it. Only names moved. A second pass, on the Coach's word "use the modern
terms everywhere; security.md is not history, it's a current advisory for a security reviewer",
finished it: the box's "note" and "public bag" became the sidecar wherever an entry describes
today's box, "erase" of a vault or box became retire, "way in" became wayin, and the
"window" of a lease became the lease. Where an entry once said the vault checks a box's note
(a floor, the host's validators), it now says the sidecar is never checked by the vault, which is
what the code does; the sidecar entry says why. Left as they were: the literal format tags and
stored-key strings that describe what an older version wrote (`safebyok-vault-v2`,
`safebyok-unlock-v1`, `unlock^`), each now marked as an older version's where it could be read as
today's, and the entries that narrate the renaming itself. Old records are not read, and no
entry here promises that they will be. Four statements that `putBox()` retried were corrected,
each marked "amended 2026-10-18". A third pass, 2026-10-19 (the rename pass), moved the names again:
lockbox became box, in stored names too; the store verbs became get, put and del on every layer; retire
became delete; and `VaultError.kind` became `refusalkind`. A fourth, 2026-10-19 (put_wayin): `changePassphrase` and
`addPasskey` became `putWayin`, and the strength test became the strength checker, with the sentences
the renames falsified amended in place, each marked. This leaves the rule above as it was: from here on, an entry is
added or folded into through the subagent, and no other entry changes.

**Names (2026-10-21).** The stored field `vault_id` became `vault_tok` and `unlock_epoch` became `gate_epoch` (`notes/old_vocabulary.md` lists the retired names); the dated entries below keep the names they were written with.

## Of Interest

* 2026-11-28 (new core, branch claude/zen-tesla-jvdtuk, commits after `1fd4541`): **In `packages/safebyok`, a gate no longer reaches its device (`gate.device` is removed), and every ctx-binding function takes the gate whole and picks the six `GateLife` fields itself.** The bank builds every lease (`leaseByProving`); `Proving.buildLease(device, bank, cited, followed)` takes the device whose `leaseMillis` the lease lasts, and `LeaseBank` has no `device`. Through `BankGateFriend` the bank hands a gate's gatings `provingDevice` (`keyDeriver`, `strengthChecker`, `ensureDevicetok`) and its own `demandEnabled`.
  Unchanged: no expected byte string in `tests/models/ctx-bytes.test.ts` changed.
  `PassphraseProving.buildNovel`, `PasskeyProving.buildNovel`, `Lease.make(record, { bank, gate })` and `wayinCtxOf(gate, header)` accept a `Gate`, its record or its stamp, and pick exactly `userid`, `banklabel`, `labelpath`, `lifepath`, `born_at` and `banktok` with `GateChecks.life` / `StampChecks.gateLife` before anything is bound, so a wider input adds nothing to a ctx. `gate.life` is removed; `ProvableGate` is flat (life fields plus `wayins`).
  Removed as nothing bound them: `bank.life`, `BankLife`, `BankChecks.life`, `StampChecks.bankLife`.
  The bank trusts its stage: its VaultMinder is read through one throwing accessor (`need_user` before sign-in), `connect` and `signin` decide once what to start, and `bank.areRootsLive` forwards to the new `VaultMinder.areRootsLive`, which refuses `need_user` before sign-in where it answered false. `#followStored` still returns unless both roots are live, so a stored lease is never attached under a gate's tombstone (a tombstone keeps its life's lifepath, which `#canUnlock` alone would match). `need_user` is a refusal kind of its own (safebyok-big's list gains it), thrown only where a check's sole cause is that nobody is signed in.
  `Box.make` now refuses `record_conflict` for a record of another bank's scope, as `Gate.make` does; `bank.makeThing` only dispatches by modelkind. `bank.stats()` demands no live roots and answers for a bank not yet born.
  Removed as unread: the gate's forwarders to its bank (`seal`, `unseal`, `lock`, `ensureUnlocked`, the status getters) and the bank's `banktok`, `tryStats`, `tellBadNews`, `leaseLoggable`; seal and unseal are reached only through the bank, under its attached lease.

* 2026-11-28 (new core, commit "vault: a bank always has its gate from sign-in on"): **In `packages/safebyok`, from sign-in on a `Bank` always holds a `Gate` and a root box Thing (from `VaultMinder.ensureRootCars()`), each modelling the shell, the never-stored void sentinel, until a record is received. The bank's own null checks and its private `#demandGateLive` are removed.**
  Unchanged: a seal or unseal needs an attached lease (`#demandLease`); a lease is made only by `Lease.make` given `gate.life`; `gate.life`, `gate.stamp` and the wayins refuse `absent_thing` over the shell or a tombstone (`Thing.demandLive`); `demandRootsLive` still refuses unless both roots are live.
  Loosened: `bank.rootBox` no longer demands a live gate first, and answers a live root box record (ciphertext and visible fields only) whatever the gate's record. `bank.life` over a gate tombstone answers the life that ended, and over the shell refuses `bad_record` at its lifeseq check instead of `absent_thing`. Before sign-in, `bank.gate`, `bank.banktok`, `demandRootsLive` and `stats` refuse `absent_vault`.
  The stage `'unborn'` is now read from the gate's car having been read (`agekind` not `vacant`) and its record not live.
  amended 2026-11-28 (new core, commits after `1fd4541`): `bank.life` no longer exists, so its tombstone and shell answers above are gone; `gate.life` is removed too, and a lease is made by `Lease.make(record, { bank, gate })`, which picks the six `GateLife` fields from the gate whole. The bank's `banktok` is removed, and `bank.stats()` demands no live roots.

* 2026-11-27 (bank_fold thread 12, one_stamp): **In `packages/safebyok`, each AES-GCM ctx now lists one stamp, and the bank's stamp (`BankStamp`), which every ctx listed first, is gone; the bank's life is bound through `banktok`, a stored field of every Thing, bound into every stamp.** The Coach: "there's no reason to double-count properties that are forced to be equal".
  Unchanged: the primitives, `Crypto.cipherCtx(stamp, purpose, header?)` and its construction, the purposes, the HKDF info (the wayin's whole ctx), the wrap helpers, and every key's usages and extractability. Each ctx lists one stamp where it listed two (the bank's, then the Thing's or lease's).
  Banktok (formerly the gate's `lifetok`): a stored field of every Thing, minted at each birth of a bank and kept by every write of that life; a box copies its gate's banktok at each seal. No datastore compares a box's banktok with its gate's yet, and nothing hides boxes of an older life.
  A box's stamp and a gate's stamp (`shapes/shapes-stamps.ts`): `modelkind, userid, banklabel, labelpath, banktok, fmt, am, lifepath, revtok, revseq, born_at, written_at`. `label` and `lifeseq` are left off, being the last segments of `labelpath` and `lifepath`. A box's sidecar and sealed whisper, and a gate's wayins, auth, sigs and meta, are not in it.
  A wayin's stamp (`wayinCtxOf`, `models/wayin.ts`): `modelkind: 'wayin'`, its gate's `userid`, `banklabel`, `labelpath`, `lifepath` and `born_at`, `banktok`, and its own `label`; its ctx is `[wayinStamp, purpose, header-without-label]`. The gate's revision is not in it, so a gate verb rewraps no other wayin.
  A lease's stamp (`Proving.buildLease`, `models/proving.ts`): `modelkind: 'lease', userid, banklabel, banktok, gate_labelpath, gate_lifepath, gate_born_at, gate_revtok, fmt, born_at, proved_at, wayinkind`. The lease's own `revseq` and `revtok` are off it because a softlock (`Lease.makeNextRecord`) writes the next revision keeping the wrapped bankKey. `gate_revtok` is bound, so a lease is tied to the gate revision it was granted under. The lease record's scope is `{ modelkind: 'lease', userid, banklabel, labelpath }`; the deviceDB files it kind first, and IndexedDB's lease database version moved to `002-001-001`.
  Notice: Postgres's `tell_thing` carries a `bank` part, the gate's `banktok`, `labelpath`, `lifepath`, `revseq` and `revtok`, never its wayins; a notice of 8000 bytes or more drops the Thing and the bank part, as the size fallback always did. The watch reads only the banktok.
  Format: `ThingFormat`, and `LeaseFormat` bound into every lease stamp, moved to `'a010502'`. Before 1.0.0 a record of the old format fails validation and reads as absent or corrupt; nothing migrates it.
  Evidence: `packages/safebyok/tests/models/ctx-bytes.test.ts` pins each ctx's bytes and each stamp's field list, shows each field of each stamp unbinds, and shows that a box, a wayin and a lease of one life open nothing under the next life's stamps (a rebirth by `Bank.birth` over the tombstones of both roots).

* 2026-11-27 (bank_fold sprint, thread 8 thing_kind, branch `20261127-thing_kind`, carried onto PR #949): **In `packages/safebyok`, `GateStamp` and `BoxStamp` now carry `modelkind`, so each wayin's wrapped bankKey is bound to its gate's kind and each box's sealed whisper to the box's kind. Every Thing's record states its `modelkind`, and the core reads a kind only from where it is stated, never from a labelpath. The banklabel `box` is allowed again, which supersedes the 2026-11-26 bank_fold entry below that says it refuses `bad_record`.**
  Stamps: `modelkind` is `'gate'` in a gate's stamp and `'box'` in a box's; `BankStamp` is unchanged. No construction changed: `wayinCtxOf`, `Crypto.cipherCtx` (safebyok-big, untouched) and the lease's ctx fields (`LeaseStamp`, `LeaseFormat`) are as they were, and `cipherCtx` serializes the two stamps as before, one field longer each. `ThingFormat` stays `'a010501'` because bumping it would change `LeaseFormat`, which the lease's ctx binds. A lease record has no `modelkind`.
  Kinds: a Thing's kind is read from its record, the ask, or the table it is kept in, never from its labelpath. Each kind has one labelpath rule: a gate's labelpath equals its banklabel; a box's is `box` or `box/<label>`. Each store keeps its kinds apart: Postgres and Convex a table per kind, with a CHECK or a literal fixing `modelkind` to the table's kind; memory a map per kind; IndexedDB a key range per kind. A gate and a box at the same scope never meet.
  Banklabel `box`: such a bank's gate and its root box both sit at labelpath `box`, each in its own kind's table.
  amended 2026-11-27 (bank_fold thread 12, one_stamp): the sentence that `BankStamp` is unchanged no longer holds: there is none, and each ctx lists one stamp. A gate's and a box's stamp now also carry `banktok`, and drop `label` and `lifeseq`. `ThingFormat` is `'a010502'`, and `LeaseFormat` with it, where this said it stays `'a010501'`; a lease record now carries `modelkind: 'lease'`.

* 2026-11-26 (bank_fold, branch `claude/bank-table-refactor-fr1ycq`, PR #949): **In `packages/safebyok`, the banklabel `box` refuses `bad_record`.**
  A labelpath's kind is read from its first segment (`Labelpath.modelkindOf`), and that bank's gate would sit at its root box's labelpath.

* 2026-11-26 (graphql_manifest, thread of sprint `vault_manifest`, branch `20261126-graphql_manifest`): **In the new package `packages/safebyok-graphql`, the browser's `GraphQLVaultDB` (`src/graphql-vault-db.ts`) no longer extends `AdapterVaultDB` and no longer checks that an answer's act fits the Things the answer carries; it is a pipe that checks each ask, sends it and answers what the server's vaultDB answered. This supersedes, for the new package, the 2026-11-25 (graphql_vault) entry's browser-side checking of what a server sends.**
  Still checked in the browser, of each answer (`src/shapes/shapes-wire.ts`, `WireChecks` and the `check*At` functions): its form; a good answer of the verb's acts, with `val` and `dbhas` as that act has them, or any refused one; each record by its scope and citation alone (`SeenChecks.seenCited`); stats by `VaultStatsChecks`. And where its Things sit: a get's or write's Thing at the ask's scope; a listing's parent there and each child (listed or incompatible) one label under it; birth and world roots each at their own labelpath; a refusal's root a root of the bank; each tracked root at its labelpath; a watched Thing in the watch's bank. Each failure refuses `storage_issue`.
  No longer checked in the browser: that the act fits the Things the answer carries (a `gotlive` whose `val` is a tombstone, or a refused write whose act disagrees with its `dbhas`; the old classifier's `crossed*` checks are gone from the core), and each record's body (wayins, sealed whisper) by its kind's check. A record's body is checked where a Thing takes it: the VaultMinder's Things check each record they receive. The answer's act and the body of its records are the server's word, which is the host's own `AdapterVaultDB` over the real datastore, where each row is checked and the act derived (`#the-host-is-not-our-threat-model`).
  Unchanged: a refusal crosses only as `crossedErrOf` allows (`refusalkind`, message and allowlisted `meta`; never the cause, ask or rows); `vaultResolvers` checks each ask, and `getUserId` per request and per watch notice; a network error's cause carries only the error's name, HTTP status and code. Records an answer or a notice carries are deeply frozen before they are handed over (`frozenAnswerOf` and `noticeOf`, from `safebyok/storage`).
  amended 2026-11-27 (bank_fold thread 12, one_stamp): the answer to a birth or a get of the bank carries both roots, as `val`, or as `dbhas` where a birth is refused; the check of a refusal's root ("a refusal's root a root of the bank") now holds each of the two roots to its own scope in the ask's bank (`checkRootsAt`, `src/shapes/shapes-wire.ts`), where it held the one root that refused. Each GraphQL operation is one vaultDB verb given its ask as one typed input, and answers the verb's answer less its ask, with a refusal reduced to what `crossedErrOf` lets cross (`src/vault-schema.ts`, `src/vault-resolvers.ts`, `src/graphql-vault-db.ts`); a refused birth is answered from that one request, and the client makes no other. Birth and world roots are held to their scopes, `modelkind`, `userid`, `banklabel` and `labelpath`, not to labelpaths alone.

* 2026-11-26 (sprint vault_manifest thread 10 (sprint_tidy), branch `20261126-sprint_tidy`): **In `packages/safebyok-postgres`, the setup SQL (`VaultFunctionsSql`, `src/vault-functions.ts`) revokes EXECUTE from PUBLIC on only six of its functions; the read functions and the pure helpers keep Postgres's default grant to PUBLIC. This is what the 2026-11-15 (vaultdb_battery) entry's "only their owner may call them" means today.**
  Revoked from PUBLIC, so callable by their owner alone: `write_bank`, `write_gate`, `write_box`, `birth_roots`, `tell_thing` and `thing_record` (each `safebyok_a010501_r000_<stem>`). Not revoked, so callable by any role that can connect: the read functions `world` and `root_box` (STABLE, reading the bank, gate and box tables), and the pure IMMUTABLE helpers `tracked`, `base32_of_bigint`, `bigint_of_base32`, `lifeseq_ok`, `lifepath_kept`, `presence_of`, `revtok_cmp_of`, `write_tags_of`, `written_tags_of`, `birth_tags_of`, the three `*_refusal`, `policy_verdict_of`, `policies_of` and `policies_met`.
  None is `SECURITY DEFINER` and none sets a `search_path`, so `world` and `root_box` run with the privileges of the role that calls them, and the tables' row-level security (on, with no policy) decides which rows that role reaches. The package grants nothing and creates no role or policy (README, *privileges*).
  amended 2026-11-27 (bank_fold thread 12, one_stamp): the setup SQL's functions and tables are named under `TableVersion` `'a010502'`, as `safebyok_a010502_r000_<stem>`; the grants described above are unchanged.

* 2026-11-26 (policy_tags, thread 9 of sprint `vault_manifest`, branch `20261126-policy_tags`): **In the new core, `packages/safebyok`, a datastore no longer hands back a storage policy's refusal as a message string; it names the refusal by a tag, and safebyok makes the error's message from its own table. This supersedes the act_tables entry above, which said a verdict's message must be one of `PolicyPhrases`.**
  Verdict: `{ ok: true } | { ok: false, refusaltag }`, the `refusaltag` a key of `PolicyPhrases` (`src/phrases.ts`), such as `'PasskeyStored'`. The manifest check (`ManifestChecks.policyVerdict`, `src/shapes/shapes-manifest.ts`) is `.strict()` and refuses `storage_issue` for a refusaltag that is not one of those keys, or for any other field on the verdict.
  Message: made by `PhraseForRefusaltag` through `Throwers.taggedRefusal` (`src/refusals/throwers.ts`, `src/storage/manifest-acts.ts`), so no text a datastore returns (Postgres's SQL, Convex, IndexedDB) reaches an error message the host sees or logs. What a host sees is unchanged: the same refusal kind (`gate_issue`) and message.
  Where: `src/storage/policies.ts`, `src/storage/manifest-tags.ts`, and the policy functions in `packages/safebyok-postgres/src/vault-functions.ts`, which now return the tag.

* 2026-11-26 (act_tables, thread 8 of sprint `vault_manifest`, branch `20261126-act_tables`): **In the new core, `packages/safebyok`, a write's act is looked up in tables (`src/storage/manifest-acts.ts`: `RevisionGrid`, `MatchActs`, `StaleActs`, `GetActs`, `ListActs`) rather than derived by an if-tree, and a policied write's refusal is built by one function, `Throwers.taggedRefusal` (`src/refusals/throwers.ts`); a datastore's report of a write is now held against the ask in two more ways.**
  Acts: checked once against the old if-tree over every combination of its inputs, and no answer changed.
  Refusals: `taggedRefusal` takes a refusaltag, and the refusal kind and phrase come from lookup tables. The error carries what the old throwers' carried: `loggableAskOf(ask)` (which leaves out sealed material), the act, and the stored row as `dbhas` (sealed). No new material enters an error object.
  Broken-state checks, both refusing `storage_issue`: a storage policy's verdict message must be one of `PolicyPhrases`, so a datastore can no longer put free text into a refusal's message; and in the three-way check (`src/storage/three-way.ts`, `demandTagsOfWritten`) a written write's tags must equal `ManifestTags.writtenTagsOf(ask)`, the tags of the write the ask lets through, so a datastore that wrote while reporting a birth, a judged lifetok or a verdict for another policy is refused, not answered as `replaced`.

* 2026-11-26 (manifest_rest, sprint `vault_manifest`, branch `20261126-manifest_rest`): **In the new core, `packages/safebyok`, a vaultDB's listing, bank birth, get of the world and stats now answer from a datastore's manifest, as get and write already did; the datastore hands back each row raw, and `AdapterVaultDB` is where each row is checked and what the datastore reports is held against the ask.**
  `AdapterVaultDB` checks every row the datastore hands back once, by its kind, then checks the ask, the manifest and the answer three ways (`src/storage/three-way.ts`: `demandListConsistency`, `demandBirthConsistency`, `demandWorldConsistency`, `demandStatsConsistency`). The datastore's contract is written in `notes/vault-adapter-contract.md`.
  Address: each row is checked against the address it was read at (`userid`, `banklabel`, `labelpath`), including every listed child and every root of a birth or world, and every row in `tracked`; a row at another address refuses `storage_issue`. A listed child must also sit exactly one label under the listing's parent. So a datastore that hands back a row of another user's or another bank's records cannot have it answered as this bank's.
  Damaged rows: a listed child that fails its kind's checks is answered among `damaged_rows` (its scope only, no content), never as a record.
  Banktok: a manifest with no `banktok` refuses `storage_issue`. A `banktok` that is no lifetok reads as the void lifetok, which is news and never grants anything.
* 2026-11-26 (adapter_port thread G, branch `20261126-postgres_listen`): **In the new package `packages/safebyok-postgres`, `makePostgresListen(client)` (`src/postgres-listen.ts`) builds `LISTEN <channel>` and `UNLISTEN <channel>` by string interpolation, since Postgres takes no parameter for a channel; the channel is `thingsChannelOf(userid)`, `safebyok_things_` plus the userid, and a userid may hold capitals, quotes and other punctuation.**
  Each channel is quoted as an identifier by the host's own client's `escapeIdentifier` (node-postgres's: doubles each double quote, wraps the whole in double quotes), never by code of ours. The client is checked only for having `query`, `escapeIdentifier` and `on` functions, so a client whose `escapeIdentifier` is wrong would let a userid inject SQL on the listening connection. The package accepts that: the host is not our threat model (`#the-host-is-not-our-threat-model`), and the host builds each userid from its own sign-in check. A test LISTENs on a channel whose userid holds a double quote.
  The listening connection carries no secret: a notification carries only the sealed Things and wrapped keys the tables hold. A failed LISTEN or UNLISTEN rejects with the driver's error, which `PostgresVaultDB` turns into a refusal whose cause keeps only the message and code (`refusalOf`, `causeOf`), so a driver error's attached fields do not leak.
  amended 2026-11-26 (bank_fold, branch `claude/bank-table-refactor-fr1ycq`, PR #949): the gate's row is what every vaultDB step reads for the banktok, and Postgres's notice (`tell_thing`) now carries the banktok alone, where it carried the bank's row.
  amended 2026-11-27 (bank_fold thread 12, one_stamp): the notice (`tell_thing`) carries a `bank` part again: the gate's `banktok`, `labelpath`, `lifepath`, `revseq` and `revtok`, never its wayins, beside the Thing; a notice of 8000 bytes or more drops the Thing and the bank part. The watch reads only the `banktok`.
* 2026-11-25 (graphql_vault, branch `20261125-graphql_vault`): **In the new package `packages/safebyok-graphql` (the old one is `safebyok-graphql-big`), a refusal crosses from the server's vaultDB to the browser as an allowlist of fields, and a failed fetch in the browser carries a sanitized cause; a request reaches only the bank of the user `getUserId` says is signed in.**
  Server to browser: `vaultResolvers` (`src/vault-resolvers.ts`) applies `crossedErrOf(err)` (`packages/safebyok/src/shapes/shapes-crossed.ts`, exported from `safebyok/storage`) to every answer and every watch notice. It sends the refusal's `refusalkind` and `message` and a `meta` of `oplabel`, `act`, `capacity`, `fieldnames` and `labelpaths` alone: never the refusal's `cause`, its ask, or the rows it names, so a database driver's error text (a connection string, a password) stays on the server. The browser's check of an arriving refusal (`CrossedChecks.err`) is `.strict()`, so a server that sends any other field is refused as `storage_issue`. Test: `tests/vault-resolvers.test.ts`, "err allowlisted", where a refused connection whose message holds `hunter2` never crosses.
  Browser: `GraphQLVaultDB` (`src/graphql-vault-db.ts`, throwers in `src/refusals/throwers.ts`) gives a failed fetch as `storage_unavailable` whose cause carries only the error's name, the HTTP status and an all-caps error code such as `ECONNREFUSED`, never the error's message or the response body. A GraphQL error becomes `unexpected_error` with no cause, so a server's error text never reaches the browser's refusal. Test: `tests/graphql-vault-db.test.ts`, sanitized network cause.
  Identity: a request reaches only the bank of the user `getUserId(context)` says is signed in; any other is answered `identity_revoked` without calling the vaultDB. A watch checks `getUserId` again at each notice and ends with `identity_revoked` once the session is gone. What `getUserId` returns, and that it is stable per user, is the host's.
  Stored: what the server and its database hold is what any vaultDB holds, ciphertext and the few unencrypted fields a Thing is found by.

* 2026-11-25 (convex_vault, branch `20261125-convex_vault`): **In the new package `packages/safebyok-convex` (it replaces `safebyok-convex-big`), the host's Convex functions are public, so any signed-in caller can call them directly with arguments of its own choosing; each is gated on the caller's identity and the component checks every ask itself.**
  Identity: every function `SafebyokVaultComponent.api({ getUserId })` builds (`src/server.ts`, `checkCaller`) refuses `identity_revoked` unless the host's `getUserId(ctx)` returns a truthy id equal to the `userid` the call's ask or scope names. An ask with no lawful `userid` refuses `identity_revoked` as well, not `bad_record`, so nothing is said about an ask until the caller is shown to be its user. What `getUserId` returns, and that it is stable per user, is the host's.
  Server-side checks: the component (`src/component/things.ts`) checks each write or birth ask with the core's own `checkedWriteAsk` and `checkedBirthBankAsk` (exported from `safebyok/storage`), and decides whether to write with the core's own `Classifier`, in one Convex mutation (one serializable transaction), so a write lands only over the Thing it cites. The component's table schema (`src/component/schema.ts`) holds each Thing as `v.any()`, so no Convex validator checks a stored Thing: only the core's checker and classifier do. The client classifies the fetched state again (`src/convex-vault-db.ts`) and refuses `unexpected_error` where its act and the component's write disagree.
  Errors: any error from the Convex client other than a recognized refusal becomes `storage_unavailable` through the core's `storageFailed`, which names the call (`oplabel`) and the thrown error's `name` and quotes none of Convex's message, since on a dev deployment that message may quote the call's arguments (ciphertext and labels). A `ConvexError` whose `data` is not a recognized refusal is treated the same. Only two refusal kinds cross the wire as `ConvexError` data (`src/refusals.ts`): `identity_revoked`, and `bad_record` carrying the checker's message.
  Stored: one component table, `things`, indexed by `userid`, `banklabel`, `labelpath`, holding only what the core writes, ciphertext and the unencrypted fields, as any backend would (G4).
  amended 2026-11-25 (convex_vault, commit `2bcb6707d`; the Coach's ruling): the Errors paragraph above no longer holds. An error from the Convex client other than a recognized refusal, or a host's own `ConvexError` whose `data` is not one, now refuses `storage_issue` through the core's `storageCallRefused(oplabel, thrown)` (`refusalOf`, `src/convex-vault-db.ts`), not `storage_unavailable` through `storageFailed`. The message names the call and says a retry is unlikely to help, and quotes nothing of Convex's error. The thrown error is kept as the refusal's `cause`, through big's `sanitizeForeignError`. In production Convex has already reduced a function's error to "Server Error" and a request ID before it reaches the client, so the cause carries nothing of the call. On a dev deployment the cause's message may quote the call's arguments: what this client sent (labels, ciphertext, a host's sidecar keys), never a cleartext whisper or a key. It reaches a log only if the host logs the cause. A test asserts the message quotes nothing of the error and the cause is the thrown error (`tests/convex-vault-db.test.ts`, "quote nothing of a failed call's error in the refusal's message").

* 2026-11-25 (world_off, thread 29 `world_off` of the feed_sorter line, branch `20261125-world_off`, PR [#895](https://github.com/mrflip/safebyok/pull/895); recorded with the valedictory thread, branch `20261125-valedictory`): **In the new core, `packages/safebyok`, a vaultDB's answer (`GoodAnswer` and `BadAnswer`, `src/shapes/shapes-answers.ts`) no longer carries a `world` field holding the bank's three roots (the bank, its main gate and its root box).**
  A good answer carries `{ ok, ask, act, banktok, tracked, read_tc, val }`, and a bad answer `dbhas` and `err` in place of `val`. The three roots reach a device by the get of the world, `tryGetWorld` (a VaultMinder's `tryGetWorldOnce`), and by `tracked`, which says for each root whether it is still at the revision the ask tracks. Fewer records travel on every answer; a device learns the roots only from the verb that asks for them or from a tracked root's own record. No key, cleartext or cryptography changed.
* 2026-11-25 (one_watch, lease_shelf thread 7 `one_watch`, branch `20261125-one_watch`): **In the new core, `packages/safebyok`, `OneWatchVaultDB` (`src/storage/one-watch-vault-db.ts`, exported from `safebyok/browser`) wraps any vaultDB so that one tab per origin and bank runs the wrapped `watch`, and re-posts each notice to every other tab of the origin over a BroadcastChannel.**
  Each tab's `watch` asks for a Web Lock (`navigator.locks.request`) named `safebyok:watch:["<userid>","<banklabel>"]`; the holder runs the wrapped watch and `postMessage`s each notice on a BroadcastChannel of the same name; the other tabs hear it and pass it to their own watch's handler.
  What crosses the channel is the VaultEvent exactly as the wrapped watch delivered it: the Thing's record as stored (the whisper is ciphertext; the sidecar and scope fields are readable, as to any reader of the vaultDB), its scope, `read_tc`, `banktok` and ageranks. The watch never carries a key, cleartext or lease material, so none crosses. The channel is same-origin only, the boundary of the IndexedDB device database and of the lease bell (`IdbDeviceDB` rings a same-origin BroadcastChannel with lease scopes).
  Entry check: a receiving tab passes on only a message that passes `SeenChecks.itemEvent` (scope, modelkind, liveness, record and `read_tc` consistent), deeply frozen; anything else posted on the channel (another version of the app, a stray post) is dropped silently, as the device database's bell drops a rung that is not a lease scope. The minder then checks each record again as it always does. Any script of the origin can post to the channel, so a tab acts on a post that passes `itemEvent` without it having come from the vaultDB.
  Errors from the wrapped watch reach only the holder's `onBadNews`; they are not posted. No new cryptography, and no change to what is stored.

* 2026-11-25 (lease_shared, lease_shelf thread 1b `lease_shared`, branch `20261125-lease_shared`; the Coach's ruling on an unlock across a lock, 2026-11-25): **In the new core, `packages/safebyok`, the lease is persisted in the device database and shared by every tab of the origin: a reload, or another tab, takes up the stored lease and comes up unlocked without asking the user.**
  `Device.make` takes a `deviceDB`; `browserOpts()` from `safebyok/browser` hands an `IdbDeviceDB` (IndexedDB), and without one a device keeps its lease in a `MemoryDeviceDB` of its own, gone with the page. Each lease the world attaches by a grant (an unlock or a birth), a renewal or a softlock is stowed as its lease record: the non-extractable leaseKey as a `CryptoKey` handle (structured clone), the bankKey wrapped under it, `ends_at` and the gate revision it cites (`src/models/world.ts`, section `[Following the stored lease]`; `src/models/lease.ts`, `stow` and `nextEndingAt`). The record, with the leaseKey handle, passes through `World` and the deviceDB, not only `Lease` (G9). The deviceDB files the record by its gate, at the record's own scope (`LeaseScope`: its bank's `userid` and `banklabel`, and the labelpath `lease/<gate label>`), not by the bank's scope alone.
  What ends the lease in every tab: `lock()`, the janitor's best-effort autolock past `ends_at` (which calls it), and a lease found damaged (its bankKey will not unwrap, so its gate locks) each stow the lease's keyless tombstone (the next odd life), and every listening tab follows it by dropping its lease. The keys leave IndexedDB only when a stow writes over them (G4, and thread 1a's drift entry above). A disconnect (a React provider unmounting) and `device.disable()` each drop the lease in that tab alone and stow nothing, so the record stays on disk; the Coach confirmed this, 2026-11-25.
  Take-up: a tab takes up a stored record only where it is newer than its own (by life, then revision), live, not past its `ends_at` by the device's clock, and of the main gate's life; the bank's stamp must match or `Lease.make` refuses `damaged_lease`. `ends_at` is unauthenticated on disk (the wrap binds only the lease's stamp, as the thread 1d entry above records), so a party that can write the deviceDB can extend a lease, and setting the device's clock back extends a stored lease's life likewise. The deviceDB, like the host, is inside G4's trust boundary.
  Softlock across tabs: a tab that hears a gate revision newer than the one the lease cites writes the lease's next revision with `ends_at = min(ends_at, now + softlockMillis)`, the same keys, so the next promptable action asks for the passphrase and the lease otherwise ends soon. A record taken up that cites an older gate revision is softlocked the same way. A grant after a lock follows the stored tombstone and starts the next life; an unlock whose proof began before a lock in another tab still unlocks, and every tab takes it up.
  Refusals: a refused stow or peek is told to the host's `onBadNews` as `storage_unavailable`, carrying only the thrown error's `name` (G8), and the tab keeps its in-memory lease.
  amended 2026-11-28 (fold_comments, branch `20261127-fold_comments`, commit `817df6974`): `Lease.make` no longer takes the bank's stamp, a view of the bank or a pinned copy of the gate's life. `Lease.make(record, { bank, gateLife })` is handed the bank itself and the life of the gate it is used under, and refuses `damaged_lease` where `Validator.demandConsistent(gateLifeOf(record), gateLife, …)` finds the record's `userid`, `banklabel`, `banktok`, `gate_labelpath`, `gate_lifepath` or `gate_born_at` differing from it; `BankLeaseView`, `Bank#leaseBankOf` and the gate friend's `leaseBankOf` are gone. The life is the cited revision's in `Proving.buildLease`, the lease's own record's gate fields in `Lease.nextEndingAt`, and the bank's live gate Thing's life in `Bank#attachOrDropLease`, where the bank follows a lease record read from the deviceDB; only that third comparison is against something not true by construction. `Proving.buildLease` no longer compares the view's pinned life with the proving's life, which duplicated its comparison of the cited revision with the proving's life, and the lease's `banktok` comes from the cited revision. `Bank#canUnlock` compares only `gate_labelpath` and `gate_lifepath` of a stowed record; no test stows a record that passes it and differs in `banktok` or `gate_born_at`. The Coach, 2026-11-28: "make the simpliifcations you suggested to eliminate the useless slices of gate." and "the lease should be able to use parseConsistent or demandConsisten".

* 2026-11-25 (lease_thing, lease_shelf thread 1d `lease_thing`, branch `20261125-lease_thing`): **In the new core, `packages/safebyok`, the lease a deviceDB stores is now a Thing-shaped `LeaseRecord` (`src/shapes/shapes-stamps.ts`), and `ends_at` and the record's revision fields are unauthenticated in the device database: the bankKey's wrap binds none of them.**
  A live record (`am: 'a'`, even life) holds the lease stamp, the non-extractable `lease_key` handle, `bank_key_lease_wrapped`, `ends_at` and `gate_revseq`, with the Thing fields `lifeseq`, `lifepath`, `revseq`, `revtok`, `written_at`, `labelpath` (`lease/<gate label>`) and `label`; a keyless tombstone (`am: 'x'`, odd life) replaces it on a lock. The wrap of the bankKey under the leaseKey (`Proving.buildLease`, unwrapped in `Lease.#bankKey`; `src/models/proving.ts`, `src/models/lease.ts`) still binds only the bank's stamp and the lease's `LeaseStamp` (`fmt`, `userid`, `banklabel`, `bank_lifeseq`, `bank_born_at`, `bank_lifetok`, `gate_labelpath`, `gate_lifeseq`, `gate_revtok`, `born_at`, `proved_at`, `wayinkind`), and none of `lifeseq`, `revseq`, `revtok`, `written_at`, `ends_at` or `gate_revseq`. This is deliberate: `Lease.makeNextRecord(live, { ends_at })` writes the next revision with a lowered `ends_at` (a softlock, written by a later thread) keeping the same keys and wrap, as no proof is at hand to wrap the bankKey again. `tests/models/ctx-bytes.test.ts` checks the wrap's ctx byte for byte; `tests/models/lease.test.ts` checks that a record revised in `ends_at` alone still unseals.
  Whoever can write the device database can raise `ends_at` or reorder revisions, and nothing cryptographic refuses it; the lease's end is enforced by the core's janitor and softlock reading `ends_at`. Whoever can read the device database already holds the `lease_key` handle and can unwrap the bankKey with it (G4, 2026-11-25 device_db entry below). `LeaseGate` now also gives `leaseMillis`, and `buildLease` sets `ends_at = min(proved_at + leaseMillis, FarFuture)`.
  amended 2026-11-27 (bank_fold thread 12, one_stamp): the wrap of the bankKey under the leaseKey binds one stamp, the lease's, and no bank stamp. Its fields are now `modelkind: 'lease', userid, banklabel, banktok, gate_labelpath, gate_lifepath, gate_born_at, gate_revtok, fmt, born_at, proved_at, wayinkind`; the `bank_lifeseq`, `bank_born_at`, `bank_lifetok` and `gate_lifeseq` fields are gone. The record's scope is `{ modelkind: 'lease', userid, banklabel, labelpath }`, filed kind first, and `LeaseFormat` is `'a010502'`. The record's own revision fields are still not bound.
* 2026-11-25 (probe, branch `20261125-probe`): **In the new core, `packages/safebyok`, `Vault.probe(asked)` (`src/models/vault.ts`, section `[Probing]`) seals a box with a fixed, publicly known whisper, `{ note: 'Shhh, this is a whisper' }`, at the labelpath `box/safebyok_probe` (`ProbeLabelpath`, `src/shapes/shapes-vault-probe.ts`), so until its delete the storage layer holds a ciphertext of known plaintext under a fresh box key, wrapped under the bank's keys.**
  The probe stores the box, gets it back from storage, unseals it, compares the whisper, then deletes the box, which leaves a tombstone. Both rows go through the existing sealers (AES-GCM). A host may pass its own whisper in `asked`, and that whisper is sealed, stored and deleted the same way. The probe checks that the bank is unlocked before any I/O and refuses `bank_locked`; it never prompts for an unlock.
  Its report (`ProbeReport`) holds only the labelpath, a `whisperMatched` boolean and per-step timings in milliseconds: no whisper, cleartext or record. A failed step rejects with a refusal whose cause is the step's own refusal, as made by `refusalOfThrown`, which carries no cleartext.

* 2026-11-25 (softlock, lease_shelf thread 1c, branch `20261125-softlock`; the Coach's ruling, 2026-11-25): **In the new core, `packages/safebyok`, autolock is best effort, not a deadline: a lease ends `leaseMillis` after its `proved_at` (`autolockMinutes`, default 14 days), and the bank is locked at the world's first janitor tick after that, which may be later.**
  The janitor is a recurring timer, every `janitorMinutes` (default 10), that runs while the device is connected and signed in. The bank so stays unlocked, and its lease usable, for up to one janitor period past the lease's end, and longer where the browser throttles or suspends timers in a background tab. A host that needs a firmer bound shortens `janitorMinutes`. A lock is the intent to ask the user again at the next promptable action, not an alarm.
  Softlock: from `softlockMinutes` (default 10, capped at a twentieth of the lease, zero if under a minute) before the lease ends, `ensureUnlocked` asks the user to unlock again though the bank still shows unlocked, and that unlock renews the lease. Seals and unseals in that window still work under the lease.
  A stale gate is re-read: where this tab last read the bank's gate more than `gateStaleMinutes` ago (default 720), the janitor re-reads the gate, bank and root box from the vaultDB, bypassing the local cache, so a gate change made elsewhere is seen within about that time.
  A seal under way at a lock finishes; an unseal under way returns no cleartext. `Lease.seal` no longer checks, after encrypting, that the lease is still live: a seal that had already begun when the lease was evicted (a lock) or its device ended returns its ciphertext, which holds nothing secret, and the bankKey copy it unwrapped for that call is dropped as before. A seal not yet begun refuses. `Lease.unseal` checks after deciphering and refuses, so no cleartext comes out of a locked lease.
  amended 2026-11-25 (janitor, thread 8 of lease_shelf, branch `20261125-janitor`): in the new core, `packages/safebyok`, the janitor now runs from sign-in until `device.disable()`, whether or not the device is connected, and is never started on a device already disabled. Each tick locks the world once its lease has passed its end (`#lockPastLeaseEnd`), so a lease unlocked while disconnected (a gate's `unlock` works while disconnected) is autolocked too, where before it never was. Autolock is still a best-effort time: a lease past its end still seals and unseals until the next tick, a `janitorMinutes` period late or more while the page sleeps, and meanwhile `isSoftlocked` holds, so `ensureUnlocked` asks the user first.

* 2026-11-25 (lease_shelf, thread 1a `device_db` of lease_shelf, branch `20261125-device_db`): **In the new core, `packages/safebyok`, the deviceDB (`src/storage/device-db.ts`, `idb-device-db.ts`, `memory-device-db.ts`) persists the leaseKey (non-extractable) and the bankKey wrapped under it in this origin's IndexedDB, protected by the browser profile, and deletes them only by a later stow over them. A tombstone holds no keys.**
  The deviceDB keeps one lease row per bank, through `peekLease`, `stowLease` and `listen`; there is no forget verb. A live row (even life) holds the leaseKey as a `CryptoKey` handle, kept by structured clone and never as bytes, and `bank_key_lease_wrapped`. A lock stows a keyless tombstone (odd life) over it. A stow writes only a row newer by (life, revision), or any row over a damaged one. The IndexedDB database is named `safebyok[-<dbName>]:lease-v001-001-001`. This drifts from G4 of `notes/guarantees-big.md`, recorded in `notes/guarantees-drift.md`.

* 2026-11-25 (makes_validate, thread 31 `makes_validate` of the feed_sorter line, branch `20261125-makes_validate`): **In the new core, `packages/safebyok`, `PassphraseProving.make(parts, opts)` and `PasskeyProving.make(parts, opts)` (`src/models/proving.ts`) now check their parts and options at entry, before a proving is constructed, where before they constructed a proving from whatever they were handed; their only callers, `buildNovel` and `buildStored`, had checked what they derived the parts from.**
  Checked: `bankStamp` and `gateStamp` by the bank's and gate's stamp checks; `header` strictly by its own kind's wayin-header check (an unknown field refuses); `stored` must be a `Wayin` instance or null; `opts` is strict, and its `wayinKey` must be a `CryptoKey` that is non-extractable, AES-GCM, 256-bit, with usages exactly `wrapKey` and `unwrapKey` (`isWayinKey`, `src/shapes/shapes-gateish.ts`). The parts object is strict too.
  Not checked: that the wayinKey is the one derived for this wayin (no property of a CryptoKey shows it, and a leaseKey has the same properties and passes), and that a stored wayin agrees with the header (a mismatch makes the wrap's ctx differ, so the unwrap fails as a wrong passphrase or passkey).
  A refused make throws `bad_record`; its message names the failing fields in the package's phrases, never repeats a value it was handed (no key, cleartext, wrapped key, salt or token), and carries no cause. `tests/models/proving.test.ts` (the `PassphraseProving.make(parts, opts)` and `PasskeyProving.make(parts, opts)` blocks) confirms this for every refusal case. No cryptography changed: no key use, derivation, order of operations, or anything a proving does after it is made, and every input the builders pass is accepted as before.
  amended 2026-11-25 (valedictory): `Not checked: ... that a stored wayin agrees with the header` no longer holds. `PassphraseProving.make(parts, opts)` and `PasskeyProving.make(parts, opts)` (`src/models/proving.ts`, the checks `Checks.passphraseMakeArgs` and `Checks.passkeyMakeArgs`, with the predicate `isStoredOfHeader`; commit `f9811a4a5`) refuse, as `bad_record`, parts whose `stored` wayin is not null and whose header (the wayin's record less its `bank_key_wayin_wrapped`, as `Wayin.toJSON()` answers it) is not deep-equal to the proving's `header`, and so is of the other kind or carries another salt, key deriver label, credential id or PRF salt. Before, such a mismatch failed later, at unwrap, and read as `wrong_passphrase` or `wrong_passkey`. The refusal quotes nothing it was handed: `tests/models/proving.test.ts` (the `MakeRefusalCases` rows "a stored wayin of the other kind" and "a stored wayin of its kind with another header") checks that no leaf of 16 characters or more of what it was handed, and not the test passphrase, appears in the error's text, and that it has no cause. Neither builder (`buildNovel`, `buildStored`) hands a mismatched pair, so nothing that passed before is refused. No cryptography changed: no key, ctx, wrap or derivation.

* 2026-11-24 (whole_records, thread 24 `whole_records` of the feed_sorter line, branch `20261124-whole_records`; PR not yet opened): **In the new core, `packages/safebyok`, a list's answer (`tryListThings`, through the shared classifier `classifyListThings` in `src/storage/thing-classifier.ts`, which the memory, IndexedDB-lean and Postgres vaultDBs all use) now carries every tombstone it reads whole, in `parentage` and `deltas`, where before it carried each tombstone sparse: its Thing fields alone, without a body.**
  A listing so carries, for each deleted box, the tombstone's body: `sidecar: {}` and `whisper_sealed`, which seals the tombstone's fixed secrets (an empty whisper) under the same sealing as any box revision (`World.seal`, lease `seal` with the sealer's `tombstoneSecrets`, `src/models/lease.ts`). Only a live box is still carried sparse, without `sidecar` and `whisper_sealed`. The backend stores these rows already, and a get of the tombstone already answered it whole; what changes is that the path from vaultDB to device carries one more ciphertext per deleted box in a listing, whose cleartext is fixed and known (the empty whisper) and which a get already reached. No cleartext secret and no key moves. See the 2026-11-15 (box_seal) entry for the tombstone's seal.

* 2026-11-24 (core_switch, branch `20261124-core_switch`, commit fe247c94c): **In the new core, `packages/safebyok` (not `safebyok-big`), `Device.make` takes an option `queryClient`, the host's own TanStack `QueryClient`, or makes one itself, and at sign-in the device makes a `VaultTSQ` (`src/minding/vault-tsq.ts`) over it, which keeps the signed-in user's box records in that client under the bank's key (`[userid, banklabel, ...]`).**
  What the client holds is box records as stored: sealed whispers (`whisper_sealed`, ciphertext), the sidecar and the Thing fields, never a cleartext, a key or the lease. A host's other queries share that client, so the host's own code, its devtools, and any persistence or sync plugin it has set on that client can read these records, and write to or evict them, as they do its other queries; the core does not mask or copy them on the way in. Before this commit the box cache was always a QueryClient the core made for itself, and `device.vaultTsqClient` (the `VaultMinder`'s) is still that; the new getter `device.tsqClient` is the option's client, or the one the device made. The `persisters` option is not wired to this client in this commit (the minders' clients are what `Minder.persist` saves), so a host that persists it does so with its own code. Questions for the reviewer: what a host-side persister of that whole client writes to disk or a server, and that an evicted or overwritten record is read back as stored and checked as any other (a box's seal authenticates all but its sidecar).

* 2026-11-23 (gating_attempt, branch `20261123-gating_attempt`): **In `packages/safebyok-react-lean`, `SubmitButton` (`src/parts/submit-button.tsx`) is disabled in a server render until React hydrates it, so that neither a click nor implicit submission (Enter in a field) submits a kit form before hydration.**
  Found with `react-dom/server` in tests: a kit form that submits from an `onSubmit` handler (`UnlockForm`, `method="post"`), rendered on the server, could be submitted by the browser before hydration, posting its passphrase field in the request body to the page's URL. A kit form whose `action` is a function (create-vault, replace-passphrase, add-passkey, revoke-passkey) does not leave the page: React's server render gives it `action="javascript:throw …"` and an inline script that cancels the submit and queues the `FormData` on `document.$$reactFormReplay`, which React replays into the action once hydrated (observed in jsdom). The replayed `FormData` loses its secret fields in the gating's constructor as any other.
  The button reads hydration through `useSyncExternalStore` with a server snapshot of false; the HTML spec skips implicit submission of a form whose default button is disabled. `method="post"` stays on `UnlockForm` as the fallback, keeping the passphrase out of the URL should anything else submit it. Not covered: a host's own `form.requestSubmit()` or own button. Tested in `tests/parts/submit-button.test.tsx` and `tests/kit/unlock-form.test.tsx`, with a server render and a hydration.
  amended 2026-11-23 (gating_attempt): "observed in jsdom" overstates the replay of a form Action submitted before hydration. It was seen once in a throwaway probe; no test in the repository runs it. The one test that touches it (`demos/safebyok-demo-dojo/tests/components/practice/PostMethodCard.test.tsx`) asserts only that a server render of a form Action contains the `$$reactFormReplay` script, never that React replays a held submit into the action.
  amended 2026-11-23 (gating_attempt): `SubmitButton` is not disabled in a server render, and behaves as it did before this thread. The guard is `UnlockForm`'s alone (and so `UnlockDialog`'s): it passes `disabled={! isHydrated}` to its own `SubmitButton`, `isHydrated` coming from the kit-private hook `useIsHydrated` (`packages/safebyok-react-lean/src/kit/use-is-hydrated.ts`, `useSyncExternalStore` with a server snapshot of false), because `UnlockForm` submits from an `onSubmit` handler while the kit's form Actions (create-vault, replace-passphrase, add-passkey, revoke-passkey) are held and replayed by React once hydrated. `method="post"` stays on `UnlockForm` as the fallback. A host's own form that submits from a handler is not guarded by the library. `PasskeyUnlockButton`'s form (`src/kit/passkey-forms.tsx`) also submits from a handler and is not guarded; it holds a button and no field, so a submit before hydration carries no secret. `tests/parts/submit-button.test.tsx` no longer tests hydration; `tests/kit/unlock-form.test.tsx` does.

* 2026-11-23 (dojo_backdoor, [#861](https://github.com/mrflip/safebyok/pull/861), branch `20261123-dojo_backdoor`): **In the new core, `packages/safebyok`, `Device#tasteCaches()` (`src/models/device.ts`, built on `Minder#tasteQueries()` in `src/minding/minder.ts`), handed on as `SOK.tasteCaches()` by `safebyok-react-lean`'s giver, answers what a device's two minders cache, including the `BankMinder`'s roots (bank, main gate, root box), with every string at a field named `ciphertext_b64`, at any depth, cut to a "taste": its first 8 base64url characters and its full length.**
  Each answer is a query's key and TanStack state with a deep copy of its record or listing, cut inside the core before it is returned. The cut covers the gate's `wayins.main/passkey0.bank_key_wayin_wrapped` and the box's `whisper_sealed.key_wrapped` and `whisper_sealed.ciphered`; IVs (`cipher_iv_b64`), salts, tokens, labels and sidecars appear whole. Only queries under the minder's own key prefix are read, so a host's own queries in the shared boxes' QueryClient are not included. No lease, cleartext, or anything a gating or proving holds is returned, and nothing before sign-in. It is meant for experimentation (the dojo demo), not production apps.
  A wayin's wrap is `crypto.subtle.wrapKey('raw', ...)` of 32 random bytes under AES-GCM (48 bytes, the 16-byte tag last); 8 characters are the first 6 bytes of CTR-mode ciphertext over random plaintext, which every candidate key fits alike, and GCM authenticates only through the tag, which a taste never includes. A whisper's ciphertext has a predictable JSON prefix, but its key is a random 256-bit boxKey, not a passphrase-derived one. This rests on the wrap's plaintext being raw random key bytes and the taste staying short of the tag: a structured wrap (JWK, with a known prefix) or a longer taste would make a taste a check for an offline passphrase guess. The cut is by fieldname, so a future encrypted field not named `ciphertext_b64` would pass through whole. See the 2026-11-22 (provider_owns) and (bank_minder) entries for the roots' cache this reads.
  amended 2026-11-23 (dojo_backdoor): `tasteCaches()` now also answers `lease`: `{ active: false }` while none is granted, otherwise the lease's stamp (`fmt`, `userid`, `banklabel`, `bank_lifeseq`, `bank_born_at`, `bank_lifetok`, `gate_labelpath`, `gate_lifeseq`, `gate_revtok`, `born_at`, `proved_at`, `wayinkind`) with `active: true` and `ends_at`. It comes through a new getter, `Gate#leaseStamp` (the attached lease's stamp, or null while locked), so the gate still hands out no lease object; the leaseKey and the bankKey wrapped under it are not returned, not even as a taste. The stamp includes `bank_lifetok` whole, a token, as the bank record above already shows it.
  amended 2026-11-23 (dojo_backdoor, sprint 20261123-dojo, thread 3, [#861](https://github.com/mrflip/safebyok/pull/861)): `tasteCaches()` and `leaseStamp` are replaced by `device.maskedView()` (`packages/safebyok/src/models/device.ts`, built on `Minder#maskedEntries()` in `src/minding/minder.ts`) and, in `safebyok-react-lean`, the giver's `maskedView()`. It hands a devtool a copy of the device's bank TSQ (the `BankMinder`'s TanStack Query cache: the bank, its main gate and its root box) and its vault TSQ (the `VaultMinder`'s: boxes and their listings), with every `ciphertext_b64` field, at any depth, replaced by its **last** 3 characters and its length, as `…xyz(64)`. Everything else, IVs included, is shown whole. It is for experimenting (the dojo demo's Inspect tab) and says its answer may change without notice; before `signIn` it answers a frozen empty view.
  The cut moved from the first 8 characters to the last 3 because a review found that two first-8 tastes of one main wayin's wrapped bankKey, one from before a passphrase replace and one from after, XOR to keystream alone: a replace rewraps the same bankKey, so the two prefixes (48 bits) are a check an offline guess at the passphrases can be run against. That is narrower than a break. A wrapped bankKey is made to be safe to store on the backend, each wrap having its own never-reused IV and each passphrase its own salt, so nothing leaks from it without guessing the passphrase, and each guess costs a key-deriver run. What the review found is that a masked view, meant to show less than the whole wrap, showed through two prefixes as much as the whole wrap does for checking a guess. The entry above states the first-8 taste as safe; that statement stands corrected by this one.
  AES-GCM appends a 16-byte tag, and the ciphertexts are base64url without padding, so the last 3 characters (18 bits) are always the ciphertext's own and lie inside the tag. The tag depends on the whole ciphertext and so on the key it wraps; with the bankKey unknown, each masked ciphertext is 18 bits of a function of 256 unknown bits and checks no guess at the passphrase on its own. This reasoning is the workshop's own, by an agent, and wants a cryptographer's confirmation before the call is used outside the dojo.
  The lease is shown only by its `loggable` (`lease.loggable`, a frozen object of `userid`, `banklabel`, `labelpath`, `wayinkind`, `born_at`, `proved_at`, `gate_labelpath`, `gate_lifeseq`, `gate_revtok`, `bank_lifeseq`, `bank_lifetok`, `isEvicted`) and when it ends; the gate's `leaseLoggable` getter replaces `leaseStamp`. No key material leaves, and the gate still hands out no lease object. `bank_lifetok` and `gate_revtok` are UUIDs stored in plaintext in every record, not credentials.
  Kept: through `maskedView()` and the giver, a host reaches neither the bank TSQ itself, nor a whole wrapped bankKey, nor the lease object or its key material, nor a cleartext, nor anything a gating or proving holds. Not a new reach, but stated: `device.bankMinder` is a public getter that predates this thread (it refuses `absent_vault` until `signIn`), so a host holding the Device itself can reach the `BankMinder` and its whole main gate; the React giver never hands out the Device. `device.queryClient`, also public, is the vault TSQ's client and holds sealed boxes, no roots.
  amended 2026-11-23 (dojo_backdoor): a review of the rework tested the reasoning for showing a ciphertext's end with WebCrypto, and found it holds within two limits that the lines above leave unstated. Under a guessed wrapping key, the three shown characters (18 bits of the AES-GCM tag) are an affine function of the 256 unknown bits of the bankKey, because GHASH is linear in the ciphertext, so one masked wrap checks no guess, and neither do up to 14 masked wraps of one bankKey taken together. First limit: from the 15th masked wrap of one bankKey (15 passphrase replaces, each one's masked view captured by the same observer), the equations outnumber the unknowns, and a guess at all those passphrases at once becomes checkable, at 14 bits and 18 more for each further wrap; a passphrase used again among them makes that one guess. Second limit: whoever already holds the bankKey can check a guess at a passphrase against a single masked wrap, at about 18 bits; a mask of the start had the same exposure. A correction to the amendment above: two masks of a wrap's start, one from either side of a passphrase replace, check a guess at both passphrases together (or at one, where the other is known or was used again), which is less than the whole wrap does, since the whole wrap checks a guess at its one passphrase alone. The backend holds every whole wrap regardless; the mask is unchanged; the reasoning is still the workshop's own and still wants a cryptographer's confirmation before the call is used outside the dojo.
  amended 2026-11-23 (dojo_backdoor, second rework, [#861](https://github.com/mrflip/safebyok/pull/861)): the masked view's lease, the lease's loggable, also shows `fmt` and `bank_born_at` (stamp fields stored in plaintext in every record), and shows `gate_revtok` and `bank_lifetok` cut short by `maskUuid` to their first 10 and last 2 characters, where before it showed them whole. `lease.toJSON()`, and so `JSON.stringify(lease)`, now answers that loggable instead of the lease's stamp, so it shows less: no whole token. `device.queryClient` is renamed `device.vaultTsqClient` and reaches what it reached before. Nothing else the view or the giver discloses changed.
  amended 2026-11-23 (dojo_backdoor): the Coach ruled that the mask shows the last 2 characters of a ciphertext, not 3 ("you mentioned last 3 chars was safe, do 2 anyway"). `MaskedChars` in `packages/safebyok/src/minding/minder.ts` is now 2, and a masked ciphertext reads `…yz(64)`. The two limits recorded above for 3 characters keep their form, with new numbers. Two base64url characters are 12 bits of the wrap's GCM tag. By the same counting the earlier entry used (the bits shown across the wraps of one bankKey, against the bankKey's 256 bits), up to 21 masked wraps of one bankKey check no guess at a passphrase (21 × 12 = 252 bits, under 256); from the 22nd, a guess at all those wraps' passphrases at once can be checked. Whoever already holds the bankKey can still check a guess at a passphrase against one masked wrap, now with 12 bits where there were 18. The new numbers are arithmetic on the earlier entry's reasoning, not a new measurement. As before, the reasoning is the workshop's own and wants a cryptographer's confirmation before the call is used outside the dojo; the masked view remains "for experimentation, not to be installed in a real app" (the Coach).
  amended 2026-11-24 (inspectable, branch `20261124-inspectable`): a move in the new core, `packages/safebyok`, with no change to what is masked. `maskedOf`, `MaskedChars = 2`, `CiphertextFieldname = 'ciphertext_b64'` and the comment on why the end of a ciphertext and not its start is shown moved unchanged from `src/minding/masked-rows.ts` to `src/helpers/mask-ciphertexts.ts`; `maskedRowsOf` and `maskedRecordRowOf` are gone. `device.maskedView()` is now `device.inspectable()`, which composes three reports, each the last member of its class: `VaultTSQ.inspectable()` (`src/minding/vault-tsq.ts`: each query under the bank's key, its record or listing passed through `maskedOf`), `Thing.inspectable()` (`src/models/thing.ts`: the record the Thing models, passed through `maskedOf`; the device shows the bank's, the main gate's and the root box's) and `World.inspectable()` (`src/models/world.ts`: of the lease only its loggable and `ends_at`, or `{ active: false }`). The React giver's `maskedView()` and the `MaskedView` shape are unchanged. What leaves is as before: every `ciphertext_b64` cut to its last 2 characters and its length, and of the lease only its loggable (`device.inspectable()` is tested in `tests/models/device.test.ts`). This supersedes the paths and names `masked-rows.ts`, `maskedRowsOf` and `device.maskedView()` where the entries named below give them: this entry's own lines above, the 2026-11-22 (persist, thread 6 of core_first) entry's amendments of 2026-11-24 (minders_out) and (local_roots), and the 2026-11-21 (gate_holds, thread 1 of gate_super) entry's amendment of 2026-11-24 (world_facade).

* 2026-11-22 (persist, thread 6 of core_first, branch `20261122-persist`): **In the new core, `packages/safebyok`, a Device given `persisters: { roots, boxes }` (each a TanStack Query `Persister`) restores its two QueryClients from them at `hello()` and saves each whole client to its persister at every cache change, so the roots' client leaves the bank, main gate and root box records of every user and bank the device has seen in whatever storage the host's persister writes to.**
  The wiring is in `src/models/device.ts`, TanStack's own restore and subscribe in `Minder.persist` (`src/minding/minder.ts`), the plug in `src/storage/persister.ts`. Persisting everything and keeping it is the intended policy. The main gate's record carries each wayin's `bank_key_wayin_wrapped` (the bankKey wrapped under a passphrase- or passkey-derived key) and the wayin headers (salts, a passkey's credential id and PRF salt): ciphertext and parameters the bankDB stores anyway, now also at rest on the device. Someone who reads the device's storage can attempt an offline passphrase guess against them, as someone who reads the bankDB can; the device's storage gains no secret the bankDB lacks. The boxes' client holds sealed box records (ciphertext) and the listings of box labelpaths.
  No cleartext, naked or unwrapped key, or CryptoKey handle is saved: only the minders write into these clients, and they write only stored records as the vaultDB answered them. No mutation is saved, paused or not (`shouldDehydrateMutation: () => false`), because a mutation's variables may hold a form's cleartexts (a whisper being put, a passphrase for a gating). Two side facts: an item's last refusal (a `VaultError`, whose message carries no secret by G8) is saved with its state; and anything a host caches in the device's own QueryClient under its own keys is saved too, since the whole client is persisted.
  Snapshots have no expiry (`maxAge: Infinity`) and are discarded only when saved under another stored format (`buster` is `ThingFormat`). A restore that fails is reported to the host's `onBadNews` and that cache starts empty. This drifts from G3 of `notes/guarantees-big.md` (in safebyok-big the device held the bankKey only as `bank_key_lease_wrapped`); the drift is in `notes/guarantees-drift.md`, under *Drifted*, 2026-11-22.
  amended 2026-11-24 (minders_out, feed_sorter thread 17, branch `20261124-minders_out`): the two minder caches this entry describes are gone. `BankMinder` and `VaultMinder` (`src/minding/bank-minder.ts`, `vault-minder.ts`, `minder.ts`) are deleted; each kept a QueryClient of its own that the host's `roots` and `boxes` persisters restored into and saved from. One private `PersistScaffold` (`src/minding/persist-scaffold.ts`), made by `Device` at `signin` for the signed-in bank and never handed to a host, replaces them. It holds what the minders' clients held, as the vaultDB stores it: each root's (bank, main gate, root box) and each box's newest whole record or tombstone, so sealed whispers and the main gate's wayins with their wrapped bankKeys as stored; never a cleartext, a key or a lease (lease labelpaths are filtered out). The host's `roots` persister saves the three roots' records and its `boxes` persister the boxes' records, through TanStack's `persistQueryClientRestore` and `persistQueryClientSubscribe`, so the same ciphertext and wayin parameters reach the host's storage as before. The scaffold's dehydrate filter takes only its own keys, so no listing, no mutation (`shouldDehydrateMutation` is false) and no query of a host's is saved; the sentence above that a host's own queries in the device's QueryClient are saved too no longer holds. The snapshot's `buster` is now `${ThingFormat}/scaffold`, so a snapshot the old minders saved is removed at restore and the bank starts as if nothing was kept. `device.maskedView().bankTSQ` now reads the roots' rows from the scaffold's client, masked as before (`maskedRowsOf`: the last 2 characters and the length of each `ciphertext_b64`). The scaffold stands until the LocalBridge thread, which restores the Things itself and removes the file.
  amended 2026-11-24 (local_roots, branch `20261124-local_roots`, [#888](https://github.com/mrflip/safebyok/pull/888)): the `persisters` option, `PersistScaffold` (`src/minding/persist-scaffold.ts`), the core's `Persister` and `MemoryPersister` (`src/storage/persister.ts`) and safebyok-idb-lean's `IdbPersister` are deleted. Between page loads a device now keeps only the signed-in bank's three roots (bank, main gate, root box) as the vaultDB stores them, in the storage a host passes as `Device.make`'s new `rootShelf` option (an object with Web Storage's `getItem`, `setItem`, `removeItem`; `localStorage` in a browser, where the persister's IndexedDB was before). One key per bank, `safebyok:roots:<banklabel>:<userid>`, its value `JSON.stringify(["roots-<format>", bank, gate, rootBox])` (`src/minding/root-shelf.ts`; `Device`'s `#receiveShelved` and `#listenShelf` in `src/models/device.ts`). Nothing else is kept: no box, no listing, no lease, no mutation, and no cleartext or key (no naked bankKey, no CryptoKey handle). The value is written whenever the VaultMinder tells of a root and all three are live, and removed when they are not; it is read synchronously at sign-in, each record checked by the VaultMinder's `receive` as any record is, a damaged one told to `onBadNews` while the rest still land; a value that does not parse, or of another version, is removed. `localStorage` is readable by any script on the origin, as IndexedDB was, and the value is synchronous plain text: a devtool or an extension reading `localStorage` sees the main gate's wayins in full, each wrapped bankKey and header (the passphrase's salt, a passkey's credential id and PRF salt), which an offline guess at a passphrase is checked against; the same material the vaultDB stores and the persister's IndexedDB record held. A throw from the host's storage (quota, a private window) is told to the device's `onBadNews` as `storage_unavailable` and breaks nothing. `device.maskedView().bankTSQ` now shows the roots from the world's Things, masked as before.
  amended 2026-11-24 (whole_records, thread 24 `whole_records` of the feed_sorter line, branch `20261124-whole_records`; PR not yet opened): the root shelf's check, `shelvedRoot` in `packages/safebyok/src/models/device.ts` over what `localStorage` returns, now accepts only a whole bank, gate or box record, where it accepted any record's Thing fields. A shelf entry that is not whole fails the check and reads as absent.
  amended 2026-11-25 (get_world, branch `20261124-get_world`; PR not yet opened): beside each of the three roots the root shelf (`packages/safebyok/src/minding/root-shelf.ts`, used by `src/models/world.ts`) now also keeps that root's `read_tc`, a UUID version 7 time code of when the record was read from the vaultDB (the read time of the last record its Thing took as news). It is a timestamp, not secret material, and shows only when this device last read that root. The shelved value's version string is now `roots-tc-<ThingFormat>`, so a value written before this change reads as nothing kept and is removed. A restored root used to be stamped as read at page load; it now carries its real read time, so storage confirming the same revision in a later 65.536-second time chunk is news.

* 2026-11-22 (device_early, [#846](https://github.com/mrflip/safebyok/pull/846)): **In the new core, `packages/safebyok`, `device.signIn(userid)` (`src/models/device.ts`) brings the user's bank up from the bank, main gate and root box already in the device's `BankMinder` cache, where one is cached, before the vaultDB confirms them.**
  An unlock then runs against that cached gate's wayins, so it works with the vaultDB unreachable, and a passphrase replaced on another device still unlocks what this device cached until the fetched gate lands. No unlock is possible before a userid is signed in. Nothing yet restores the cache across a page load (a later thread will restore it from the device's database), so for now the path runs only where the `BankMinder` already holds the world.
  amended 2026-11-22 (device_early, [#846](https://github.com/mrflip/safebyok/pull/846)): the Gate object never takes up a gate fetched after the cached one, so on a device brought up on a cached gate, a passphrase replaced on another device does not stop the old passphrase from unlocking until the page reloads, not only until the fetched gate lands. A later thread that keeps instance properties in sync with the world by subscription would end this; it is not built.
  amended 2026-11-22 (persist, thread 6 of core_first): with a Device's `persisters`, the roots' client is restored at `hello()`, so the cached-gate path also runs after a page load, on the gate as last saved, until the vaultDB answers; see the 2026-11-22 (persist) entry at the top of *Of Interest*.

* 2026-11-22 (provider_owns, [#837](https://github.com/mrflip/safebyok/pull/837), branch `20261122-provider_owns`; found by #837's review): **In `packages/safebyok-react-lean`, a host can reach the provider's QueryClient, in which the core's minder caches everything it holds for the bank, including the main gate's record with each wayin's wrapped bankKey (`bank_key_wayin_wrapped`).**
  The handles are `Knock.queryClient()` on the giver's non-hook object and `BoxQueries.client`, reached through `useQueryOptions()` (`src/giver/react-giver.tsx`); they exist so a host can run our query options in our cache, as `useQuery(boxQuery(lp), client)`. That client holds the gate's record, the bank's record, the soons, the listing and the boxes (whispers sealed). A host can read and write all of it, and TanStack's devtools pointed at it show it. It holds no whisper cleartext, no passphrase and no unwrapped key, and the review found none newly retained by React or TanStack.
  Before #837 no export of the React layer reached the wrapped bankKey; our own hooks still leave it out of a gate's `data`, under a host's `select` too (`gateShownOf`). The host's own vaultDB has always had the same stored record, so this discloses nothing to the host that its backend lacks; it now sits one call away in the page, and in devtools. The stated threat model is not an in-page attacker but an agent or person filing a bug report with what devtools or a log shows.
  Not built: the gate and bank records are to move to a small standalone QueryClient that no host handle reaches (the Coach's direction; planned in the core_first sprint's BankMinder). Until then the handle stands as built. Reported to the Coach on 2026-11-22, with no ruling yet on whether the handle should be withheld until that client exists; #837 left draft with this open.
  amended 2026-11-22 (bank_minder, sprint core_first, branch `20261122-bank_minder`, [#844](https://github.com/mrflip/safebyok/pull/844)): the bank, its main gate and its root box are cached only in a `BankMinder` (`packages/safebyok/src/minding/bank-minder.ts`), one per user and bank, which a device makes at construction with its own scope. Its TanStack QueryClient is its own, or one shared only among the BankMinders of other banks; it is never the host's and never the client handed to the host's React `QueryClientProvider`, which `VaultMinder.makeClient()` makes. The `VaultMinder` caches boxes only and no longer forwards the roots; the `BankMinder` hears changes to its roots through its own vaultDB watch and lands the bank and main gate that every vaultDB answer's `world` carries. The React `useGate` hook (`packages/safebyok-react-lean/src/giver/react-giver.tsx`) reads `bankMinder.worldAt()?.gate` and keeps only the gate as the giver shows it (`GateShown`: each wayin's header, never its `bank_key_wayin_wrapped`) through `useSyncExternalStore`. So no wrapped bankKey sits in the host's client, the provider's client or the rendered tree; `packages/safebyok-react-lean/tests/giver/react-giver.test.tsx`, "holds no wrapped bankKey or passphrase in the host's cache, the giver's, or the rendered tree", searches all three. What remains: the `BankMinder`'s own items still hold the whole gate, wrapped bankKeys included (ciphertext, wrapped under passphrase- or passkey-derived keys), in memory until the `BankMinder`'s own `goodbye`, which nothing calls yet, as the device held its gate before. It is reachable through `device.bankMinder`, which the giver does not hand the host.
  amended 2026-11-22 (persist, thread 6 of core_first): with a Device's `persisters`, the roots' client is also saved to the host's persister storage, so the `BankMinder`'s roots, wrapped bankKeys included, are at rest on the device between page loads and not only in memory; see the 2026-11-22 (persist) entry at the top of *Of Interest*.

* 2026-11-22 (bank_minder, thread 2 of core_first, branch `20261122-bank_minder`): **In the new core, `packages/safebyok`, a `BankMinder` (`src/minding/bank-minder.ts`), one per user and bank, caches the bank's three roots (the bank record, the main gate record and the root box record) as ordinary items in a TanStack Query cache of its own, and only its own `goodbye`, which nothing calls yet, empties them: a `VaultMinder`'s `goodbye`, a bank's sweep and a device's vacate leave them in memory.**
  The main gate record carries each wayin's `bank_key_wayin_wrapped`, the bankKey wrapped under a passphrase- or passkey-derived key, which is ciphertext the bankDB stores anyway. Before this, the main gate was an item in the per-bank minder's cache, which `goodbye` emptied; that minder is now the `VaultMinder` (a sibling subclass of the same `Minder` base class) and caches boxes only. No naked bankKey, and no handle to one, is cached (G3 in `notes/guarantees-big.md` is kept in substance; the drift is in `notes/guarantees-drift.md`). How long the ciphertext stays after a sweep is left to the unbuilt "ends" work (vacate, delete, goodbye).
  A device makes the `BankMinder` at construction with its own scope, in a QueryClient of its own (or one shared only among the BankMinders of other banks), never the client handed to the host's `QueryClientProvider`; so the main gate's record is not in the provider's client. `bankMinder.worldAt()` reads the three items synchronously and nothing keeps a copy. The `BankMinder` hears changes to its roots through its own vaultDB watch and lands the bank and main gate that every vaultDB answer's `world` carries, with the same get, write, watch and landing code as the `VaultMinder`; the `VaultMinder` does not forward roots to it. The React `useGate` hook reads `worldAt()?.gate` and keeps only the wayin headers (no wrapped bankKey) through `useSyncExternalStore`.
  amended 2026-11-22 (persist, thread 6 of core_first): with a Device's `persisters`, the roots' client is also saved to the host's persister storage, so the `BankMinder`'s roots, wrapped bankKeys included, are at rest on the device between page loads and not only in memory until `goodbye`; see the 2026-11-22 (persist) entry at the top of *Of Interest*.

* 2026-11-22 (idb_lean, branch `20261122-idb_lean`): **In the new private package `packages/safebyok-idb-lean`, `IdbVaultDB` (`src/idb-vault-db.ts`) keeps the new core's Thing records in the browser's IndexedDB, and `IdbMinderBridge` (`src/idb-minder-bridge.ts`) copies into it each record a `ThingMinder` caches.**
  `IdbVaultDB` has its own database, `safebyok[-<dbName>]:vault-v001-001-001`, with one object store, `things`, each Thing keyed `[userid, banklabel, labelpath]`. It stores the Thing records as any vaultDB holds them: the sealed records (each secret part a `*_sealed` field, ciphered under a part key wrapped under the bankKey) and their unencrypted fields (scope, revision, life, sidecar). No cleartext, key or passphrase is written.
  The bridge listens to a `ThingMinder`'s cache feed and writes each whole record or tombstone that lands in an item through `IdbVaultDB.overwriteThing(record)`. `overwriteThing` checks the record with its kind's record check, refusing what fails, cites no revision, and overwrites whatever is stored. The minder caches only records the vaultDB answered or notified, which are sealed, so IndexedDB holds a copy of the ground truth's sealed records and nothing unsealed. The bridge never writes a shell, a sparse record or a listing, and never deletes.
  The bridge's failures, a refused overwrite or anything its listener throws, go to its own `onBadNews` callback (a no-op by default) as a `VaultError` made by `storageRefusalOf`; IndexedDB's own error rides as the refusal's `cause`, which carries no record content. Two tabs' bridges over one database may interleave and leave an older revision in IndexedDB; that is a row in `notes/wontfix.md`.

* 2026-11-21 (gate_holds, thread 1 of gate_super, branch `20261121-gate_holds`, [#815](https://github.com/mrflip/safebyok/pull/815)): **In the new core, `packages/safebyok` (not `safebyok-big`), the lease is granted to the bank's `Gate`, not the `Bank`: `models/gate.ts` keeps the one `Lease` in the private `#lease`, and no getter, field, spread or JSON yields it.**
  `Lease.make(record, { gate })` takes a `LeaseGate` (`Pick<Gate, 'bankStamp' | 'lock' | 'isEnabled' | 'demandEnabled'>`, `src/shapes/shapes-gateish.ts`) where it took a `LeaseBank`. The lease reads `gate.bankStamp` where it read `bank.stamp`, so every ctx it builds binds the bank's stamp first, byte for byte as before (`tests/models/ctx-bytes.test.ts` passes unchanged). A bankKey that will not unwrap locks the gate, which tells its bank, and evicts the lease, as it locked the bank before.
  G9 holds in substance: no public `Device`, `Bank` or `Gate` method accepts a Proving. The form verbs' makers are on `Gate` (`gate.unlockGating(…)` and siblings, static `Gate.birthGating`), each handing the cleartexts unread to a gating in `models/gating.ts` with a friend of the gate's private `#unlockByProving` and `#putGate`. The birth's friend (`BirthGatingFriend`) is `{ unlockByProving(gate, proving) }`, minted inside `Gate.birthGating`, and reaches the private `#unlockByProving` of the gates the birth makes. The gating classes are still exported as types only.
  `gate.seal(sealer, donor, publicProps, secretProps)` and `gate.unseal(sealer, record)` are public: they demand the gate enabled and unlocked, then call the lease. They give a caller no power `bank.sealBox` and `bank.unsealBox` did not already give, and the ctx binds the bank's stamp either way. `Bank` keeps its own-box check and its asks, and its box verbs seal through the gate.
  The birth (`birthBank`, `models/gating.ts`) makes a `Gate` from the new record, unlocks it by the passphrase's proving, seals the root box under that gate's lease, stores, then makes the `Bank` from the records stored and unlocks that bank's own gate by the same proving. The birth's gate is swept (its lease evicted) in a `finally`, whatever the outcome. The root box is sealed under a lease before the vaultDB is reached, as before, and a refused birth leaves no lease attached anywhere.
  A `Gate` no longer freezes itself, since its props are set again when a gate change lands (`#adopt`). The fields fixed for its life (userid, banklabel, labelpath, label, lifepath, lifeseq, born_at) stay non-configurable and read-only; only fmt, revtok, revseq, written_at and am may be redefined, by the class's protected `adoptRecord`, and none can be assigned from outside.
  amended 2026-11-21 (bank_whole, branch `20261121-bank_whole`): the birth (`birthBank`, `models/gating.ts`) now makes exactly one `Gate`, unlocks it once by the passphrase's proving (so it derives the passphrase key once, not twice), seals the root box under its lease, stores the bank with `vaultDB.tryBirthBank`, and hands that same unlocked gate to `Bank.make(record, { device, vaultDB, gate })`, where it becomes the bank's main gate. It is no longer swept in a `finally` after a second gate is unlocked for the stored bank. Where the birth throws at any step after the gate is made (the proving refuses, the vaultDB refuses or answers another's bank, `Bank.make` refuses the stored answer, or `attachBank` throws), a `catch` sweeps the gate, so its lease drops its keys, and rethrows: no unlocked gate outlives a failed birth, and no bank holds it. `Bank.make` checks the gate's `bankStamp` against the record's stamp (`record_conflict`) and refuses a root box that is not live; it does not check the gate's device or vaultDB, nor that the gate is unswept. A device's hello (`Device.#bringUp`) makes the gate from the stored gate record first and then the bank with it, locked, as before. Nothing stored changes, nor what a lease or wayin binds.
  amended 2026-11-24 (world_facade, branch `20261124-world_facade`): the lease's holder changed from the gate to the device's `World` (`models/world.ts`, one per `Device`, reached as `device.world`): it is kept in the private `World.#lease`, and no getter, method, snapshot, error, log line or spread yields it; `Gate.#lease` is gone. `world.leaseLoggable` and `device.maskedView()` show what the gate's `leaseLoggable` showed (the loggable, tokens masked, and when it ends). The gate still builds the lease (`proving.buildLease`, unchanged) and hands it to the world through `WorldGateFriend` (`src/shapes/shapes-gateish.ts`: `leaseGateOf(bankStamp)`, `renewal()`, which returns only the current lease's `born_at`, and `attachLease(lease)`), which `world.makeGate` gives the gate and the gate keeps in a private field. `LeaseGate` is now an interface the world supplies once per lease (`WorldLeaseGate`), its bank stamp frozen when that lease is built, the same stamp the gate pinned; `lease.ts` and `proving.ts` are unchanged and every ctx binds the same bytes (`tests/models/ctx-bytes.test.ts` passes unchanged). A birth (`birthBank`, `models/gating.ts`) receives its new lease from the gate through `BirthGatingFriend.leaseByProving`, seals the root box directly under it, and hands it to the world only together with its bank (`attachBank(bank, lease)`); on any refusal it evicts the lease, leaving the world, and any lease it already held, as it was. That makes the birth's local, never returned or stored, one new place a `Lease` object is in scope. Every `Gate` and `Bank` made on one device now shares that device's one lease: a second `Bank` or `Gate` over the same device is locked and unlocked with the device's bank, and `gate.sweep()` ends the whole world, the bank with it, where it ended that gate alone.
  amended 2026-11-24 (world_stages, branch `20261124-world_stages`): in the new core, a gate's wayins (the wrapped bankKeys an unlock proves against) and the bank stamp a lease binds (the first part of every ctx under the lease) are read from the records the world's `SortedVaultDB` keeps, the bank and main gate Things per labelpath (`models/world.ts`, `gate.ts`, `gating.ts`, `device.ts`). They are the same vaultDB's records the `BankMinder`'s cache held answers of, so no new source of trust is added. A birth no longer makes a gate object before its record: `birthBank` builds its lease directly against the bank stamp and gate revision it mints, holds it in a local while it seals the root box and stores the bank (never in an error, log, snapshot or spread), evicts it on any refusal, and hands it to the world only after checking that the stored bank is the one it minted, else `gate_made_elsewhere`. The stage a host sees in the snapshot (`signed_out`, `starting`, `failed`, `unborn`, `locked`, `unlocked`, `swept`) is derived from whether the bank, main gate and root box Things are live and from whether the world holds a lease; the snapshot carries no secret material, and the lease stays private to the world. `lease.ts` and `proving.ts` are untouched, so no construction changed.

* 2026-11-21 (react_life 13, branch `20261121-giver_device`): **In `packages/safebyok-react-lean` (the React binding over the new core), `Knock.useGate()` puts the bank's main gate into the host application's own QueryClient, and the bridge (`src/giver/react-bridge.ts`) copies each gate record the core's minder hears of into it too; every wayin is replaced by its header, the record without `bank_key_wayin_wrapped`, so the host's cache and the rendered tree never hold a wrapped bankKey.**
  Both paths go through `gateShownOf` (`src/giver/giver-defaults.ts`). What the cache does hold: the gate's Thing fields (scope, revision, timestamps, `auth`, `sigs`, `meta`) and, per wayin, wayinkind, wayinlabel, `device_tok`, `registered_at`, and for the passphrase wayin `key_deriver_label` and `salt_b64`, for a passkey wayin its credential id and PRF salt. These sit beside the ciphertext on the backend and are needed to unlock, but are now reachable from the host's JS and its devtools. `tests/giver/react-giver.test.tsx` and `tests/giver/react-bridge.test.tsx` search the QueryClient and React's tree for the stored ciphertext of every wrapped bankKey, and fail when the header stripping is removed. This replaces `usePasskeyHeader`, which showed the passkey wayin's header from the device's snapshot; the header now also carries its wayinlabel.
  amended 2026-11-22 (provider_owns, [#837](https://github.com/mrflip/safebyok/pull/837)): the gate is no longer cached in the host application's QueryClient but in the provider's own, where the minder caches it as the record with each wayin's wrapped bankKey; a host reaches that client by `Knock.queryClient()` and `BoxQueries.client`, as the 2026-11-22 (provider_owns) entry at the top of *Of Interest* says. `Knock.useGate()` still shows only the wayins' headers.

* 2026-11-21 (react_life, thread 9, [#805](https://github.com/mrflip/safebyok/pull/805), branch `20261121-react_life`): **In `packages/safebyok-react-lean`, `Knock.useDraft(labelpath)` (`giver/use-draft.ts`) shows a box's whisper in an unnamed `<input type="password">` by writing its text into the input's DOM value through a ref, so the cleartext lives in the DOM and not in React state, props, a TanStack cache or a FormData.**
  On focus the hook unseals the box inside `withWhisper` and sets the input's value; `put` reads the typed text back from the DOM and merges it into the whisper inside `withWhisper`, then seals and writes. React state holds only the sealed record, the sidecar, the field names, the shown field and the last error. The input has no `name`, so no form submission carries it.
  On a lock, fields not typed into are emptied; a field the user has typed into keeps its unsaved text in the DOM value until discard or a save, on purpose, so a lock does not drop the user's typing. If the input of a field typed into has left the page, `put` refuses `bad_record` before writing, and does not write the field empty.

* 2026-11-21 (react_life, thread 11 giver_surface; ruled on [#803](https://github.com/mrflip/safebyok/pull/803)'s review, branch `20261121-react_life`): **The Knock-Knock demo (`demos/safebyok-demo-knockknock`) stores a mask of the user's API key, such as `sk-ant-…cdef`, in the box's sidecar, which the storage layer and backend read in plaintext; the whisper itself stays sealed.**
  The first characters (`sk-ant-`) are a public prefix; the last four are characters of the secret, shown on purpose so the user can tell which key they typed or whether it was rotated. Thread 11 adds a tuneable mask helper in `safebyok-react-lean`, one schedule for every caller, defaulting to the first 7 and last 4 characters; Knock-Knock and envman both use it, so a host that raises the amounts shows the backend more of the key. The sidecar is never checked by the vault. The mask in `safebyok-big` (`helpers/mask.ts`, entries of 2026-11-18 and 2026-10-15) is a separate helper with its own schedule.
  amended 2026-11-21 (react_life, thread 11, later the same day): the mask stored in the sidecar carries no secret characters, and the default of the first 7 and last 4 characters no longer holds: the demos call the mask helper with `tail: 0`, so only the key's public prefix (`sk-ant-…`) reaches the storage layer and backend in plaintext. While the bank is unlocked, the app shows a reveal with `tail: 4`, computed live from the unsealed whisper inside `withLockableWhisper(labelpath, callback, { ifLocked })` (thread 12): the callback runs when unlocked, and `ifLocked` runs when locked and renders the stored `tail: 0` mask from the sidecar. The live reveal is never stored.
  amended 2026-11-21 (react_life, thread 12, [#808](https://github.com/mrflip/safebyok/pull/808)): in the two private demos (Knock-Knock and envman), the locked screen shows the sidecar's `mask(val, { tail: 0 })`, which carries no characters of the secret beyond the mask helper's default head of two or three characters on long values (none on values of 12 characters or fewer). The unlocked screen shows a live `mask(val, { tail: 4 })` computed by `Knock.withLockableWhisper` from the unsealed whisper, which the host holds in its React Query cache, keyed on the lock state and the box's revtok, with `gcTime: 0`, so that on a lock the unlocked entry leaves the cache and the DOM; both demos' App tests assert the last four characters are in neither once locked, and the sprint's secret-search tests find the full value in no cache, state or DOM on this path. Known and accepted for now: on a value of 12 characters or fewer, `tail: 4` shows four of its characters (all of a 4-character value) while unlocked, which departs from the mask helper's own schedule (none on short text); a length gate awaits the Coach's ruling. Also, envman clears an unsaved draft on a lock through `Knock.useStageChange`, whose callback runs after commit, so one locked render may still show the draft's text; the kit and `useDraft` do not clear typed text on a lock.
  amended 2026-11-21 (react_life, thread 14, [#810](https://github.com/mrflip/safebyok/pull/810)): the live `tail: 4` mask is no longer held in any React Query query or React state, so the thread 12 sentence that the host holds it in its React Query cache with `gcTime: 0` no longer holds. A new part in `safebyok-react-lean`, `WhisperMask`, writes it straight into one page element: an effect, re-run when the stage or the box's revtok changes, empties the element and writes what `withLockableWhisper` resolves (unlocked: `mask(field, { tail })` of the unsealed whisper; locked: the sidecar's stored `tail: 0` mask through `ifLocked`). Both demos use it; envman shows the mask as text beside the value's input rather than as its placeholder. Its tests search for the key, the live mask and the tail as strings and find none once locked. Known and written as a row in `notes/wontfix.md`: if an unseal is still running when the bank locks, its late answer can leave the tail in the page until the next stage change or save.
  amended 2026-11-21 (react_life, thread 15, #811): the thread 14 sentence that an unlocked answer still in flight when the bank locks can land after the stored mask, and leave the live `tail: 4` mask in the page until the next stage change, no longer holds, and its row in `notes/wontfix.md` is removed. The effect in `WhisperMask` that asks for the mask keeps React's stale-result flag (`let isCurrent = true`, set false in its cleanup), and an answer that lands after the next stage, box revision or prop change is dropped: never written to the element, nor passed to `onError`. The live mask still lives only in that one page element, never in React state, a query cache, a query key, an error, a log or FormData.

* 2026-11-20 (life_cascade, review rework, [#788](https://github.com/mrflip/safebyok/pull/788)): **In the new core, `packages/safebyok`, `device.lock()` now locks every `Bank` made on the device (the set `#madeBanks` in `models/device.ts`), not only the last one, so an earlier unlocked bank no longer keeps its lease after the user locks the device; this supersedes the entry from earlier today that says `device.lock()` locks only the last bank made.**

* 2026-11-20 (life_cascade, review rework, [#788](https://github.com/mrflip/safebyok/pull/788)): **In the new core, `packages/safebyok`, `device.sweep()` now sweeps every `Bank` made on the device, not only the last one, so an earlier unlocked bank no longer keeps its lease (leaseKey) and every bank refuses `disabled` after the device's sweep; `device.lock()` still locks only the last bank made.** The device (`models/device.ts`) keeps each bank passed to `cheatHoldBank` in `#madeBanks` until `cheatDropBank`; making a bank sweeps nothing. This supersedes the earlier entry from this thread (`device.sweep()` no longer ends the device) where it says a bank made earlier stays enabled after `device.sweep()`.
  amended 2026-11-20 (life_cascade): the clause "`device.lock()` still locks only the last bank made" is superseded: `device.lock()` locks every `Bank` made on the device, as `device.sweep()` sweeps them (commit 45cd54d6a).

* 2026-11-20 (life_cascade, branch `20261120-life_cascade`): **In the new core, `packages/safebyok` (not `safebyok-big`), `bank.sweep()` shuts the bank synchronously before it sweeps the vaults made on it, and each vault's sweep empties its TanStack cache, so no sealed box record stays cached in the tab for that bank.**
  The private `#end` (`models/bank.ts`) first sets the end cause, sweeps and drops the lease (the lease evicts its leaseKey), rejects every call waiting in `ensureUnlocked` with the end cause, and tells the bank's subscribers once. Only then does it sweep each `Vault` registered through `bank.hostVault` (`Vault.make` does that): the vault's ThingMinder stops its vaultDB watch and empties its cache (`goodbye`). Then the bank drops its vaults, its subscribers, and its device's hold on it (`device.cheatDropBank`).
  What a swept bank and vault keep: the bank keeps its sealed main gate and root box records and its reference to the host's vaultDB; the vault and minder keep their references to the bank and vaultDB. None holds cleartext or key material; every verb refuses `disabled` (the minder's, `minderNotStarted`).

* 2026-11-20 (life_cascade, branch `20261120-life_cascade`): **In the new core, `packages/safebyok`, `device.sweep()` no longer ends the device, and a bank made earlier on the same device than the one it holds is not reached by it.**
  `device.sweep()` (`models/device.ts`) sweeps the bank the device holds; the device stays usable and shows `PendingBank`. A bank made later on it starts locked, with no lease until it is unlocked. A bank made earlier on the same device (reachable only by calling `Bank.make` twice on one device, scaffolding that is temporary) stays enabled after `device.sweep()`: its lease seals and unseals until it expires or that bank is locked or swept. Before this change such a bank refused every call once its device was swept, though its lease still kept its leaseKey. `notes/guarantees-drift.md` records it as an amendment to the leaseKey access-chain entry.

* 2026-11-20 (cloak, thread 21 of sprint vault_snapper): **In the new core, `packages/safebyok`, and `safebyok-react`'s giver, a form's cleartexts travel to the form mutations inside a `Cloak`, which hides them from serialization and walks, zeroes the host's PRF bytes at adoption, and is vacated when the mutation settles.**
  `cloak({ ...cleartexts })` (`src/helpers/cloak.ts`, exported from the core's entry) takes `passphraseClear`, `passkeyClear`, `nextPassphraseClear` and `nextPasskeyClear` into JS private (`#`) fields, read through getters; a passkey answer's getter hands out a fresh copy of its PRF bytes at each read. `toJSON()`, `toString()` and the `Symbol.for('nodejs.util.inspect.custom')` method return `'[cloaked]'`, and the object has no own enumerable property, so a spread or an object walk sees nothing. Its entry check refuses a non-object and an unknown field, leaves the values to each verb's own checks, and replaces a throwing host getter with a refusal that keeps nothing of the throw.
  G2 at adoption: a passkey answer's PRF bytes are copied into the cloak and the host's `prfBytes` buffer is zeroed, so the cloak holds the only copy. This is the one place the core mutates an object the host gave it. A malformed answer (`prfBytes` not a `Uint8Array`) is kept as given and not zeroed, for the verb to refuse; if `cloak()` itself refuses, nothing is adopted and the host's bytes are not zeroed.
  `cloak.vacate()` zeroes the cloak's own PRF bytes and drops its passphrase strings (a JS string cannot be zeroed; dropping the reference is all there is). The giver's five form mutations take a `Cloak` as their React Query variables, build the verb's cleartexts from its getters at each attempt (each attempt gets a fresh PRF copy, which the core's gating zeroes in its `finally`, as before), and vacate the cloak in `onSettled`, after the last retry. The giver no longer forces `retry: false`: a host's retry policy applies and a retry re-reads the cloak; the docs tell a host not to retry a `condition` refusal, which would only derive keys again from the same wrong passphrase.
  Residual: the cloak holds a live PRF copy and the passphrase for the whole mutation, all its retries included, longer than one attempt. A host's own `onSettled` in a form mutation's options replaces the giver's vacate (the `BankGiver` doc block tells the host to vacate there). The cloak object stays in React Query's mutation cache until collected, vacated and redacted. A host that reads the cloak's getters, or keeps the cleartexts it passed to `cloak()`, holds its own copies of them.
  Terminology: in the new core, zeroing and dropping an attempt's cleartexts is now `vacateCleartexts` and `vacateAnswerAt` (`models/gating.ts`), where it was `spendCleartexts`; behaviour is unchanged, and older entries that say "spend" are left as written. Tests: `packages/safebyok/tests/helpers/cloak.test.ts` (getters and copies, the host's bytes zeroed at adoption, vacate zeroing the cloak's own bytes and emptying each getter, redaction through JSON, `String()` and inspect, no own keys, an unknown field refused quoting nothing); `packages/safebyok-react/tests/giver/react-giver.test.tsx` (vacated on success and on refusal; a retry gets the cleartexts whole); `packages/safebyok-react/tests/giver/knock-knock.test.tsx` (the passphrase is in neither the React tree nor React Query's mutation cache, including while the unlock is in flight).
  amended 2026-11-20 (cloak, 3080c2e2f): form mutations never retry: `retry: false` is set again, fixed by a #no-slop-crossings comment; a host's retry policy no longer applies.
  amended 2026-11-21 (gating_instance): the cloak is gone (`cloak()`, `Cloak` and `src/helpers/cloak.ts` are removed), folded into a gating instance, `Gating` in `packages/safebyok/src/models/gating.ts`, with one subclass per form verb (`BirthGating`, `UnlockGating`, `ReplacePassphraseGating`, `AddPasskeyGating`, `RevokePasskeyGating`). The host makes it with a bank's maker (`Bank.birthGating(device, cleartexts)`, `bank.unlockGating(cleartexts)`, `bank.replacePassphraseGating`, `bank.addPasskeyGating`, `bank.revokePasskeyGating`) and hands it to the form mutation, which attempts it and vacates it. `safebyok-react`'s giver no longer reads cleartexts out of anything (`cleartextsOf` is removed): each form mutation's `mutationFn` is `gating.attempt()` and its `onSettled` is `gating.vacate()`. The statements above that the form mutations take a `Cloak`, build the verb's cleartexts from its getters at each attempt, and that the entry-check, adoption and vacate behaviours belong to `cloak()` now read as follows for the gating:
  The gating keeps the cleartexts in private (`#`) fields; `toJSON()`, `String()` and Node's inspect show `'[gating]'`, and a spread copies nothing. At construction it adopts the cleartexts: each passkey answer's PRF bytes are copied into the gating and the host's are zeroed, before the fields are checked, so a refused construction zeroes them too. Construction checks only that the object has no unknown field; the values are checked at `attempt()`. A host getter that throws while the cleartexts are read at construction is replaced by an `unexpected_error` refusal carrying nothing of it.
  `attempt()` runs the verb's body and vacates the gating in a `finally` (zeroing its own PRF byte copies, dropping its passphrases). A gating is single-use: a second `attempt()`, or one after `vacate()`, refuses `gating_concluded`. The gating classes are exported from the entry points as types only, so the published surface has no constructor a host could hand a friend of its own (the friend receives provings).
  Residual, amended 2026-11-21 (gating_instance): the gating's getters (`passphraseCleartext`, `passkeyCleartext`, `nextPassphraseCleartext`, `nextPasskeyCleartext`) are gone, and with them the fresh unzeroed copy of a passkey answer's PRF bytes; the cleartexts leave a gating only to its verb's body, and are zeroed at the attempt's end or at `vacate()`.
  amended 2026-11-21 (birth_verb, react_life thread 16): a bank is born through `device.birthGating(cleartexts)` (`packages/safebyok/src/models/device.ts`), which makes the gating with `Bank.birthGating(device, cleartexts, attachBank)` (`models/bank.ts`) and keeps the bank the attempt births; `device.adoptBornBank` is gone. The gating is unchanged: the passkey answer's PRF bytes are zeroed when the gating is made, and the gating's own copy when its attempt ends. New: `device.birthGating` makes the gating first and only then, at the stage `'starting'` (before the device's `hello` answers), vacates the gating and refuses `disabled`, so that early refusal zeroes the passkey answer like any gating does when it is made. `Bank.birthGating`'s `attachBank` is optional (left out, the bank it births is held by no device) and, when present, is checked as a function at the entry point. A refusal made before a gating exists leaves the host's passkey answer the host's to zero, as the react giver's makers already leave it when they refuse before reaching a bank: `Bank.birth(device, cleartexts)` handed a non-Device refuses `bad_record`, and so does `Bank.birthGating` handed a non-function `attachBank`. `Bank.birthGating` handed a non-Device still zeroes the answer (the gating is made, then refuses `bad_record`). The refusal's message is a fixed phrase; nothing secret enters an error, log or stored record. `notes/guarantees-drift.md` records the G2 amendment.
  amended 2026-11-21 (new_passphrase): when the cleartexts' field check refuses as the gating is made (`adoptedCleartextsOf`), the gating's own copies of the passkey answers are now zeroed too, where before only the host's bytes were, and the copies were dropped unzeroed.
  amended 2026-11-23 (gating_attempt, branch `20261123-gating_attempt`): the new core's form verbs (`device.gatingBirthAttempt`, `gate.gatingUnlockAttempt`, `gatingReplacePassphraseAttempt`, `gatingAddPasskeyAttempt`, `gatingRevokePasskeyAttempt`) and every gating maker (such as `gate.unlockGating`) accept a caller's `FormData` and delete its `passphrase`, `nextPassphrase` and `confirmation` fields synchronously, inside the gating's construction and before any await (`takeSecretFields`, `packages/safebyok/src/models/gating.ts`), whether or not the verb uses them and even when the gating then refuses. This is a second case, beside zeroing a passkey answer's PRF bytes, of the library mutating an object the caller gave it; it is there because React keeps an action's `FormData` as the form's status (`useFormStatus().data`). Fields of other names are left in place.
  amended 2026-11-23 (gating_attempt): a plain object handed instead ("dna") uses form fieldnames (`passphrase`, `passkeyAnswer`, `nextPassphrase`, `nextPasskeyAnswer`; `confirmation` and any unknown field accepted and ignored) and is never mutated, except that passkey answers' PRF bytes are still zeroed as before. A per-verb check (`GatingChecks`, `packages/safebyok/src/shapes/shapes-gateish.ts`) only renames these into the gating's `…Cleartext` names and judges no value; it runs inside the same try that replaces a non-VaultError throw (a host getter) with a refusal carrying nothing of it. An object naming any field ending `Cleartext` is read in the old names, unchanged, so the old verbs keep their bag; a key-name test chooses between the two namings.
  amended 2026-11-23 (gating_attempt): in `safebyok-react-lean`, each form hook's `attempt(params)` makes the gating synchronously (taking the secret fields out of the `FormData`) and hands TanStack's mutation only the gating as its variable, never the form, since TanStack shows a mutation's variables to every mutation-cache subscriber as it goes pending. A refusal resolves the call rather than rejecting. Where the giver cannot make the gating at the stage shown (no bank, `absent_vault`), it refuses before the core's maker runs, so a `FormData` handed at the wrong stage keeps its secret fields, and React keeps them in `useFormStatus().data`; recorded, not fixed. `keepTextIfRefused`, a form's `onReset` handler, cancels React's reset of an uncontrolled form after a refused attempt, so a typed passphrase stays in the input (DOM) after a refusal, by the host's choice.
  amended 2026-11-23 (gating_attempt, branch `20261123-gating_attempt`): fewer entrypoints take cleartext. Removed, as nothing in `src/`, the demos or e2e called them: `Gate.tryUnlock`, `tryReplacePassphrase`, `tryAddPasskey` and `tryRevokePasskey` (`packages/safebyok/src/models/gate.ts`); `Bank.tryBirth` (`models/bank.ts`); and, in `packages/safebyok-react-lean/src/giver/react-giver.tsx`, the giver's `birthGating`, `unlockGating`, `replacePassphraseGating`, `addPasskeyGating` and `revokePasskeyGating`, the five form-verb `…MutationOptions`, and each form hook's `gating` member. A passphrase or passkey answer now enters only through the form verbs (`device.gatingBirthAttempt`, `gate.gatingUnlockAttempt` and siblings), the gating makers (`device.birthGating`, `gate.unlockGating` and siblings, which stay), and each React form hook's `attempt`. Each still takes the secret fields out of a handed `FormData` in the gating's constructor, before any await. Still standing, out of this change's scope: `gate.unlock({…})` and its siblings, `popField`, and the makers' `isInCleartextNames` bridge.
  amended 2026-11-23 (gating_attempt): `CreateVaultForm` and `ReplacePassphraseForm` (`safebyok-react-lean` kit) now use the hook's `keepTextIfRefused`, so what was typed (passphrase, new passphrase, confirmation) stays in their inputs after a refused attempt; a stored attempt empties the form. The text stays only in the DOM inputs the user typed it into, never in React state, a query's data, a mutation's variables, an error or a log; the tests assert it with `TH.expectTextUnheld`.
  amended 2026-11-23 (gating_attempt): the "fewer entrypoints" line above leaves out `Bank.birth(device, cleartexts)` (`packages/safebyok/src/models/bank.ts`), which also remains as a way in: it takes a passphrase in a plain `BirthCleartexts` object. The form verbs, the makers and each hook's `attempt` are not the only entrypoints that take cleartext.
  amended 2026-11-24 (late_rulings): the case recorded above as "recorded, not fixed" is fixed: the giver's gate form verbs (`useUnlock`, `useReplacePassphrase`, `useAddPasskey`, `useRevokePasskey` and their plain `gating…Attempt` calls) now clear a host's cleartexts at a stage with no bank (`signed_out`, `starting`, `unborn`, `failed`), where `demandBank()` used to throw before any gating was made. A new method, `World.vacateUnlessAttemptable(handed)` (`packages/safebyok/src/models/world.ts`), does nothing where the world is enabled and its bank, main gate and root box are live; otherwise it clears `handed` and never throws. It clears by the gating's own code (`vacateHanded`, `packages/safebyok/src/models/gating.ts`, under `// == [Adopting and vacating]`): `adoptedCleartextsOf` with a new dna check, `GatingChecks.anyGating` (`packages/safebyok/src/shapes/shapes-gateish.ts`), which reads every form verb's fieldnames (`passphrase`, `passkeyAnswer`, `nextPassphrase`, `nextPasskeyAnswer`) and so needs no verb. A `FormData` loses its secret fields; each passkey answer's host PRF bytes are zeroed as adopted, and the gating's copies are zeroed after. A refusal while adopting (a non-object, a malformed field) is swallowed, since adoption has cleared what it took in before refusing; the stage's own refusal follows. Each of the four verbs' makers in `packages/safebyok-react-lean/src/giver/react-giver.tsx` calls it first, on the provider's device whether or not signed in, before its unchanged `demandBank().gate.…Gating(params)` line, which still throws the same refusal kind and message as before at each stage. No cryptographic code changed. Remaining gap, recorded, not fixed: with no provider mounted at all there is no device or world, so a form verb called then clears nothing and refuses `absent_vault` as before. Tested in `packages/safebyok-react-lean/tests/giver/react-giver.test.tsx` ("a form verb at the main gate, refused for want of a bank": each verb, hook and plain call, at `starting` and `failed`, and unlock at `signed_out`) and `packages/safebyok/tests/models/world.test.ts` ("world.vacateUnlessAttemptable(handed)").
  amended 2026-11-24 (local_roots): `World.vacateUnlessAttemptable` is deleted, and the gap recorded above as "recorded, not fixed" is closed. Each of the four gate form verb makers in `packages/safebyok-react-lean/src/giver/react-giver.tsx` (`unlockGatingOf`, `replacePassphraseGatingOf`, `addPasskeyGatingOf`, `revokePasskeyGatingOf`) now calls `demandBankOrVacate(params)`, a giver function beside `demandBank`: it calls `demandBank()` and, where that throws, clears what the verb was handed with `vacateHanded(params)` (unchanged; `packages/safebyok/src/models/gating.ts`, now exported from the core `safebyok`) and rethrows the same refusal. The decision to clear and the refusal are therefore one test (`demandBank`'s: nobody signed in, no provider mounted, or the device has no bank), where two predicates had to agree before. With no provider mounted `demandBank()` throws `absent_vault`, so what the verb was handed is now cleared. Every refusal's kind and message is unchanged at every stage; where a bank is present (locked, unlocked, after a sweep) nothing is cleared up front, and the gating the verb makes takes in what it is handed, as before the late_rulings change. No cryptographic code changed. Tested in `packages/safebyok-react-lean/tests/giver/react-giver.test.tsx` ("a form verb at the main gate, refused for want of a bank", with a case for each verb's plain call with no provider mounted) and `packages/safebyok/tests/models/gating.test.ts` ("vacateHanded(handed)"); the `world.test.ts` cases are gone. The birth form verb is covered too: `useBirth`'s maker and the plain `gatingBirthAttempt` in the same file now call `demandDeviceOrVacate(params)`, a giver function beside `demandDevice`, which, where `demandDevice()` throws (nobody signed in, or no provider mounted), clears what the verb was handed with `vacateHanded(params)` and rethrows the same `absent_vault` refusal; before, `demandDevice()` threw before `birthGating`, so a birth form's `passphrase` and `confirmation` fields and a passkey answer's PRF bytes were left as handed. Tested in `packages/safebyok-react-lean/tests/giver/react-giver.test.tsx` ("the birth form verb, refused for want of a signed-in device": hook and plain call while signed out, plain call with no provider mounted).

* 2026-11-20 (giver_forms, thread 18 of sprint vault_snapper, branch `20261120-giver_forms`): **In `packages/safebyok-react` (`src/giver/react-giver.ts`), each of the bank's form verbs (birth, unlock, replacePassphrase, addPasskey, revokePasskey) is offered as a TanStack Query mutation (`…MutationOptions()` and a thin hook such as `useUnlock()`), and React Query keeps a mutation's variables, by reference, in its mutation cache (visible in its devtools) until the mutation is garbage-collected.**
  The variables are the object the host hands to `mutate`: the user's cleartexts, a passphrase (a JS string, which cannot be zeroed) and/or a passkey's PRF answer. Each mutation's `mutationFn` first takes the cleartext fields out of that object (`takeCleartexts` copies them to a fresh object, then deletes each from the host's object with `Reflect.deleteProperty`) and hands only the copy to the core verb, so the cached variables are left an empty object. The core verb zeroes the PRF bytes whatever the outcome, as before; the passphrase string is dropped by reference only.
  The form mutations run with `networkMode: 'always'`, so a mutation is never paused while offline holding the cleartexts (an unlock needs no network). The live strength meter (`useStrengthVerdict`) keeps only the verdict in React state, never the passphrase.
  Residual: the host's own copies (a controlled input's state, a `FormData` it did not clear) are the host's; the giver's doc `@example` takes the field out of the `FormData`. `tests/giver/react-giver.test.tsx` asserts the handed object is emptied and the mutation cache's variables are `{}`; `tests/giver/knock-knock.test.tsx` asserts the passphrase is in no Device snapshot, no React tree state and no React Query entry. The knock_knock entry's requirement that a shipped giver action delete the field applies to these mutations as `takeCleartexts`.
  amended 2026-11-20 (giver_forms): the giver no longer empties the host's object (`takeCleartexts` is removed), so the statements above that each mutation's `mutationFn` takes the cleartext fields out of the handed object, that the cached variables are left an empty object, and that the tests assert the handed object is emptied and the cached variables are `{}`, no longer hold. React Query's mutation cache holds the cleartexts the host handed to `mutate`, by reference, until the mutation is garbage-collected, as the host's own React Query settings (`gcTime`) decide. The form mutations keep `retry: false` and `networkMode: 'always'`.
  amended 2026-11-20 (cloak, thread 21): the form mutations now take a `Cloak` as their variables, not the host's plain object, so the cached variables are the redacted, vacated cloak (see the entry at the top), and the giver no longer forces `retry: false`; `networkMode: 'always'` is kept.

* 2026-11-20 (form_verbs, thread 17 of sprint vault_snapper): **In the new core, `packages/safebyok` (not `safebyok-big`), the gating machinery is removed, and the host no longer supplies a dialog that is handed the passphrase.**
  Gone: the `Gating` class, the Device's one open gating (`device.openGating`, `DeviceSnapshot.gating`), the host dialog option `requestCleartext` and its guard `guardRequestCleartext` (`Device.make` now refuses `requestCleartext` as an unknown option), the Bank's `launch…Prompt` verbs, prompts joining an open gating, and the `tryAttempt…` and `attempt…` re-entry points. The 2026-11-20 entries on knock_knock (the `bank.attemptUnlock` call of its unlock action), snapshots (the device snapshot's open-gating fields) and bank_gatings (the re-entry points, and prompts joining a gating) describe what is now gone, as does the with_whisper entry's amendment on `attemptUnlock` waiting for another gating. Their statements about the code they name, other than these, are unchanged.
  A cleartext now enters only through the Bank's form verbs, in the entry that follows. The earlier route, a host function the core called to ask for cleartext and that could hold it across attempts, no longer exists.

* 2026-11-20 (form_verbs, thread 17 of sprint vault_snapper): **In the new core, `packages/safebyok`, the Bank's form verbs take cleartexts directly, hand them unread to an attempt function in `models/gating.ts`, and no public method accepts a proving.**
  Each is a pair, `foo` throwing and `tryFoo` resolving an Outcome by wrapping `foo`: `Bank.birth(device, cleartexts)`, `bank.unlock`, `bank.replacePassphrase`, `bank.addPasskey`, `bank.revokePasskey`. The verb passes the cleartexts, unread, to its attempt function, which checks them, builds and spends the provings, and reaches the bank's private `#putGate`, `#unlockByProving` and `#birthByProving` through a friend object. G9 holds in substance: a proving is built and used inside the attempt and never crosses a public signature (`notes/guarantees-drift.md` records it). The sanitized-refusal property of the bank_gatings entry holds of these verbs as it did of the re-entry points: no passphrase or PRF bytes in a refusal's message, JSON or cause.

* 2026-11-20 (form_verbs, thread 17 of sprint vault_snapper): **In the new core, `packages/safebyok`, `replacePassphrase` and `revokePasskey` accept a proof by the current passphrase or by the passkey, where `safebyok-big` required the current passphrase to replace a passphrase.**
  The proof is `{ passphraseClear }` or `{ passkeyClear }`. So a passkey alone can replace a forgotten passphrase, and a passkey can prove its own revocation. `addPasskey` is proved by the passphrase only. Every gate change, once written, unlocks the bank under a lease citing the gate revision it wrote, built from the proving made against the gate before the change: a lease proved by a just-revoked passkey, or by the old passphrase, cites the new gate revision.

* 2026-11-20 (form_verbs, thread 17 of sprint vault_snapper): **In the new core, `packages/safebyok`, a refused form verb changes nothing and never unlocks; a gate change writes the gate before it unlocks, and a `stale_write` throws before any unlock.**
  The gate is written citing the gate it was proved against. A `stale_write` (the gate changed elsewhere) throws with no unlock, because the proof was made against a gate already superseded, perhaps with a way in just revoked. The bank does not adopt the stored gate from that refusal.
  `revokePasskey` on a gate with no passkey proves, unlocks, and writes nothing.

* 2026-11-20 (form_verbs, thread 17 of sprint vault_snapper): **In the new core, `packages/safebyok`, the form verbs run cheap checks before any key derivation, and the host's strength checker hears a replaced passphrase twice.**
  The order: the cleartexts' shape, then `same_passphrase` (only when the proof is the passphrase), then the strength check (`weak_passphrase`), all before any derivation; the current way in is proved before anything is derived from the next passphrase. The Device offers one public strength check, `device.judgeStrength(passphrase)`, which a host's live meter calls; the verbs ask the same checker. `PassphraseProving.buildNovel` still judges strength too, so on a passphrase replacement the host's checker hears the new passphrase twice.

* 2026-11-20 (form_verbs, thread 17 of sprint vault_snapper): **In the new core, `packages/safebyok`, every form-verb attempt zeroes the PRF bytes of each passkey answer it is handed, whatever the outcome (G2 tightened).**
  The proof's `passkeyClear` and a new passkey's `nextPasskeyClear` are zeroed in a `finally`, including on a refusal at the shape check and on a swept bank. In `safebyok-big` a correctable refusal left them un-zeroed for a retry; that exception is gone here (`notes/guarantees-drift.md` records it). The bank_gatings entry's statement that the cleartexts are spent whatever the outcome now holds of every attempt.

* 2026-11-20 (form_verbs, thread 17 of sprint vault_snapper): **In the new core, `packages/safebyok`, `bank.ensureUnlocked()` asks no one: on a locked bank it sets a flag in the snapshot and awaits one shared wait.**
  The bank snapshot gains `unlockWanted`, set while a caller waits. Every caller shares the one wait; any unlock or gate change resolves it, `bank.dismissUnlock()` rejects it `dismissed`, and the bank's sweep (or its device's) rejects it synchronously with the end cause. `vault.withWhisper` waits this way; the with_whisper entry's statement that `ensureUnlocked()` prompts the user is superseded. The snapshot carries no cleartext.

* 2026-11-20 (knock_knock, thread 9 of sprint vault_snapper, PR #776): **In `packages/safebyok-react`, React 19 keeps the FormData a form action receives after the action ends, so a passphrase field left in it lingers in React's tree; the knock-knock unlock action deletes the field from the FormData before its first await.**
  React holds that FormData in the form's pending status and in the action's queued update. The unlock action (`tests/giver/knock-knock.test.tsx`; the helper `takeText` in `tests/test-helpers/knock-knock-world.ts`) deletes the passphrase field, then hands the text to `bank.attemptUnlock`. The tests search the Device's snapshots, React's fiber tree and the query and mutation caches for the passphrase (`holdsText`), and fail with the delete removed (checked by hand in review).
  Residual: a second submit before React re-renders the disabled button queues another FormData holding the passphrase until the first attempt ends. `holdsText` cannot see closures, private fields, symbol keys, byte buffers or the heap, so the tests say nothing of those.
  Any unlock action the giver ships later must delete the field the same way, and its docs tell hosts to. The core (`packages/safebyok`) is unchanged.
  amended 2026-11-23 (gating_attempt): the new core's form verbs and gating makers now delete the `passphrase`, `nextPassphrase` and `confirmation` fields of a `FormData` themselves, so a host's action no longer owes that delete; see the amendments at the end of the 2026-11-20 (cloak) entry.

* 2026-11-20 (with_whisper, branch `20261120-with_whisper`): **In the new core, `packages/safebyok` (not `safebyok-big`), `vault.withWhisper(labelpath, fn)` (`models/vault.ts`) hands the host an unsealed box (whisper, sidecar, record fields) inside `fn`, and its return value is whatever `fn` returns.**
  It waits on `bank.ensureUnlocked()` (which prompts the user if the bank is locked), gets the box's newest revision through the vault's minder, whose cache holds only sealed records, and unseals it with `bank.unsealBox`, the bank's private lease; the Vault holds none. It returns nothing of the unsealed box itself, caches nothing of it, logs nothing, and puts nothing of it in a snapshot or an error; the box is a local that goes out of scope when the call settles. Nothing is zeroed: the existing unseal path zeroes nothing, and JS strings cannot be zeroed.
  What `fn` throws is rethrown as it came, never wrapped. The refusals `withWhisper` makes itself (`absent_box`, `bad_record` for an `fn` that is not a function, the unlock's own) are thrown before any unseal, so none carries the whisper. A host that returns the whisper from `fn`, or keeps it in a closure, holds it; the doc block tells the host to keep the whisper inside `fn`. Tests (`tests/models/vault.test.ts`, "vault.withWhisper(labelpath, fn)") check that no trace of the whisper is in the minder's cache or listing, or in the bank's or device's snapshot, afterwards, and that `fn`'s throw is the same object.
  amended 2026-11-20 (with_whisper): `bank.attemptUnlock(cleartexts)` (`models/bank.ts`), finding a gating of another kind (a passphrase or passkey change) open on its bank, waits for that gating to conclude, however it ends. If the bank is then unlocked, it resolves its ok outcome without using or checking `cleartexts`: an ok outcome there does not mean the cleartexts proved anything, only that the bank is unlocked. The cleartexts are spent all the same (a passkey answer's PRF bytes zeroed, G2). Otherwise it unlocks with them directly, as with no gating open. If the device is swept while it waits, it resolves `disabled` and derives no key. Ruled by the Coach, 2026-11-20 ("an unlock checks right after waiting and doesn't prompt"). `notes/wontfix.md` leaves a direct gate change, a lock or a sweep beside an open gating unspecified on purpose ("A direct gate change, a lock or a sweep beside an open gating").
  amended 2026-11-20 (soon_item, [#790](https://github.com/mrflip/safebyok/pull/790) rework 5): `withWhisper` no longer gets "the box's newest revision". It unseals the minder's item (the whole record it caches), never a newer sparse record (the soon), after `vault.forceTimelyUnlocked(labelpath)` waits for the bank to be unlocked while it gets the box from storage (fetching it when the minder has heard of a newer revision), then checks in one synchronous step what the minder holds. `fn` may therefore be handed a revision older than one the device has heard of, within the same life of the box: another device replaced the API key, this device heard of that revision only sparse (a list or notice), and storage answered the get with the older revision (a lagging replica); `fn` gets the older whisper for that call, and nothing retries. It refuses `stale_read` where the newest revision heard of is of a newer life than the item (the box was deleted and stored again elsewhere) or no record of the box arrived, `absent_box` where the item is a tombstone or the shell (deleted, or never stored), and `bank_locked` where the bank is locked again by the moment of the unseal. A deletion heard of is always respected; only a same-life revision may be behind. Nothing of the unsealed box is kept, and what `fn` throws propagates unchanged. Agreed with the Coach.
  amended 2026-11-21 (soon_item, [#790](https://github.com/mrflip/safebyok/pull/790), ruled by the Coach): the clause above that `withWhisper` works after `vault.forceTimelyUnlocked(labelpath)` is superseded: `withWhisper` no longer goes through `forceTimelyUnlocked`. It runs the bank's unlock and a get of the box at the same time, waits for both, and rethrows only a refused unlock; a refused get rejects nothing by itself. At the last moment it reads the box's item and soon together; where nothing is cached and its get was refused it rethrows that refusal; otherwise it refuses `stale_read` where it holds no whole record of the newest life heard of, and `absent_box` for a tombstone or the shell, then unseals the item, never a sparse record. It does not check the lock again: a lock that lands after the unlock is refused by the unseal itself. `vault.forceTimelyUnlocked`, a separate verb, rejects with the unlock's refusal, else the get's refusal unchanged, else `stale_read` or `absent_box`. Nothing secret is involved in these refusals.
  amended 2026-11-21 (react_life, thread 15, branch `20261121-stage_not_wait`): the core gains `Vault.withUnlockedWhisper(labelpath, fn)`, which demands the lease and refuses `bank_locked` on a locked bank, never waiting for an unlock and never asking the user to unlock; `withWhisper` is now `await bank.ensureUnlocked()` and then `withUnlockedWhisper`, so it gets the box only after the unlock lands, where before the get ran alongside the wait. In `safebyok-react-lean`, `withLockableWhisper` at an unlocked bank unseals through `withUnlockedWhisper`, so a lock landing mid-call now rejects the call with a `bank_locked` refusal carrying no whisper, where before it waited on the `unlock` gating and showed the unlock form. No verb in `safebyok-react-lean` awaits the device's bring-up (`hello`) any longer: each reads the bank's stage and refuses `absent_vault` unless it is locked or unlocked.

* 2026-11-20 (snapshots, branch `20261120-snapshots`; amended 2026-11-20 (with_whisper, branch `20261120-with_whisper`)): **In the new core, `packages/safebyok` (not `safebyok-big`), `bank.getSnapshot()` and `device.getSnapshot()` hand the host frozen snapshots that carry no refusal of an attempt, the bank's `endCause` is the bank's own end-cause VaultError, the object `bank.endCause` returns, and `device.sweep()` now sweeps the bank's lease.**
  Each `#makeSnapshot` (`models/bank.ts`, `models/device.ts`) is for `useSyncExternalStore`. The bank's carries `stage`, `isLocked`, `isEnded`, `endCause`, `leaseEndsAt` (epoch ms) and `lastErr` (always null for now); the device's carries its bank's snapshot and the open gating's `gatingkind`, `gatingseq` and `isAttempting`. None holds a cleartext, key or sealed field. The gating keeps no refusal: no `lastRefusal` reaches the snapshot, so no `cause`, `meta` or hidden rows of an attempt's refusal reach the host's render tree. `endCause` is null until the bank ends, then the VaultError itself (the bank's own `disabled` refusal from `bank.sweep()`, or its device's from `device.sweep()`), the object the host can already read through `bank.endCause` and that `demandEnabled()` throws; it carries no cause from cleartext. A test checks that a wrong attempt's passphrase cleartext is absent from `JSON.stringify(device.getSnapshot())`.
  amended 2026-11-20 (with_whisper): the entry said before that the headline was "snapshots whose open gating's `lastRefusal` is cut down to `{ refusalkind, family, message }`", that the device snapshot's `gating` carried `lastRefusal`, built by `refusalSnapshotOf` (`models/device.ts`) so that no `cause`, `meta` or hidden rows reached the host's render tree (the Gating kept the full VaultError privately as `gating.lastRefusal`, and the refusal's `message` was the one free-text field that crossed), and that the bank snapshot's `endCause` was a string. It says now that `lastRefusal` is removed from the snapshot until v1 (the Coach), and that `endCause` holds the bank's end-cause VaultError, the same object `bank.endCause` returns: a kind and a fixed phrase, no cause or meta.
  A subscriber that throws is caught and handed to the device's `onBadNews` (as `unexpected_error` when it is not a VaultError), never rethrown into the verb that notified it.
  `device.sweep()` cascades to the bank made on it, through the `cheatHoldBank` stand-in (the last Bank made only), and sweeps that bank's lease: a device sweep now drops the unlocked lease, and the keys in memory, where before it dismissed the gating and the bank was refused. A Bank made earlier on the same device is not swept.

* 2026-11-20 (bank_gatings, branch `20261120-bank_gatings`): **In the new core, `packages/safebyok` (not `safebyok-big`), the Bank has four public re-entry points that take cleartexts, `attemptUnlock`, `attemptReplacePassphrase`, `attemptAddPasskey` and `attemptRevokePasskey`; they work with no gating open, so a cleartext now enters outside a gating's attempt.**
  In `models/bank.ts` (section `[Re-entry points]`) each takes what a form collected (a passphrase from FormData, a passkey answer) and hands it to the bank's open gating of its kind through `gating.attempt`, unchanged. With none open, it runs the same attempt function once through `attemptWithoutGating` (`models/gating.ts`), which refuses a disabled bank before the attempt runs and zeroes a passkey answer's PRF bytes (`spendCleartexts`) whatever the outcome, since no next attempt waits for them. No cleartext is kept past the call, and no proving leaves the attempt: the private `#unlockBankWith`, `#replacePassphraseWith` and the like build the friends (G9) the prompts built inline before. Each resolves an Outcome rather than throwing, so a refusal does not carry the cleartext in a stack.
  A prompt on a bank whose gating is open now joins it, awaiting its `whenConcluded`, where it refused `already_asking`: an unlock prompt joins any gating open on its own bank (each born-bank gating ends with the bank unlocked), and a gate-change prompt joins only one of its own kind. A birth gating (bank null) or another bank's gating is never joined. One user attempt resumes every waiter, and a dismiss rejects every waiter `dismissed`. The host's `requestCleartext` is still called once per gating.
  `device.lock()` locks the one bank the device holds, which each Bank constructor hands it through `cheatHoldBank`, a stand-in; the last Bank made wins. A Bank made later on the same device replaces the held one, so an earlier Bank object of the same scope is not locked by `device.lock()`.
  amended 2026-11-20 (vault_try, sprint vault_snapper, thread 12): the four re-entry points that resolved an Outcome are now `tryAttemptUnlock`, `tryAttemptReplacePassphrase`, `tryAttemptAddPasskey` and `tryAttemptRevokePasskey` (`models/bank.ts`), still answering an Outcome, a refusal (misuse included) being the bad outcome. Each has a throwing twin under the old name (`attemptUnlock` and the rest), `Outcome.valOf(await this.tryAttempt…(cleartexts))`, which rejects with the refusal the try form answers. Neither form reads the cleartexts: both hand them unread to the open gating or to `attemptWithoutGating` (`models/gating.ts`), so where a passphrase or PRF bytes go is unchanged. Where an entry above or below says `attemptUnlock` (or another of the four) resolves an outcome, it means the `tryAttempt` form.
  amended 2026-11-20 (vault_try, sprint vault_snapper, thread 12): the throwing twins (`attemptUnlock` and the rest) throw the same sanitized `VaultError` their `tryAttempt` forms answer, so the refusal's no-cleartext property holds of both: no passphrase or whisper in its message, JSON or cause. `tests/models/bank-prompts.test.ts` shows it of the try form ("resolves a refusal quoting nothing of what a throwing getter threw", on `tryAttemptUnlock`); the twins' tests there check only the refusal kinds.

* 2026-11-19 (minder_damage, branch `20261119-minder_damage`): **In the new core, `packages/safebyok` (not `safebyok-big`), the `ThingMinder` (`minding/thing-minder.ts`) checks every record the vaultDB delivers against its bank's scope before caching it, and tells the bank's `tellBadNews` of the damaged children a `list` leaves out; `safebyok-big`'s `RefusalMeta` gains `labelpaths`.**
  A record delivered by a watch notice, a write's answer or a get's answer must match the minder's bank scope (userid, banklabel); a get's must also match the labelpath asked for. Any other refuses `unexpected_error` and is cached nowhere, so a vaultDB adapter that leaks another user's or bank's record cannot get it into this bank's cache. A notice's refusal is caught by the minder's own handler and told to `tellBadNews` (a vaultDB need not catch what its notice handler throws); a write's rejects `tryWrite`, a get's rejects the get. `bestCarOf` (`minding/thing-car.ts`) refuses `unexpected_error` for two cars of different Things, where it answered the delivered car, as a tripwire behind those checks. `tryAt`'s and `tryWrite`'s local catches wrap only cache code, and answer a thrown non-refusal as `unexpected_error` (`Throwers.unexpectedError`), not as a storage refusal.
  `ThingMinder.list` tells `tellBadNews` one `damaged_row` refusal for the children it found stored damaged and left out. Its `meta` carries the list ask (loggable form) and `labelpaths`, the labelpath of each damaged child, a new optional `labelpaths?: readonly string[]` on `RefusalMeta` (`packages/safebyok-big/src/refusals/errors.ts`). Labelpaths are names; no stored field's value, sealed or otherwise, rides in the refusal.

* 2026-11-19 (pg_refusals, branch `20261119-pg_refusals`): **In the adapter packages `packages/safebyok-postgres` and `packages/safebyok-graphql`, a refusal built from a driver error keeps only the error's sanitized message and a `code` of capitals and digits, and a watch that ends tells the host with such a refusal.**
  In `postgres-bank-db.ts` (section `[Refusals]`) the cause of a refusal is rebuilt from the driver error's sanitized message and its `code`, and the `code` is kept only where it matches `/^[0-9A-Z][0-9A-Z_]{0,39}$/` (a SQLSTATE such as 40001, or a Node system code such as ECONNRESET); before, any string `code` was copied, so a driver that put other text in `code` could carry it out through the refusal. The statement's parameters, which may hold a row, were and are never copied. `refusalOf` now picks `storage_unavailable` by an allowlist (SQLSTATE classes 08, 40, 53, 57 and 55P03, Node connection error codes, and pg 8's own lost-connection messages, matched exactly and never quoted onward beyond the sanitized message) and `unexpected_error` for all else; this changes which kind a host sees, not what the cause carries.
  Both `safebyok-postgres` adapters' watches now end, calling `onBadNews` with the refusal (built by the same `refusalOf`), when a notice's fetch fails for a reason a retry would not mend; a transient failure still drops the notice silently. In `safebyok-graphql`, `troubleOf` (`graphql-bank-db.ts`) still refuses a GraphQL error from the server as `unexpected_error` with no cause, so the server's text (which a variable-coercion error can make quote the record sent) does not reach the caller; only its message sentence changed. `bank-resolvers.ts`'s watch now forwards a bankDB watch's bad news to the subscriber as a crossed refusal, which sends `refusalkind`, message and `meta`, never the cause.

* 2026-11-18 (mask_schedule, branch `20261116-mask_schedule`): **In `safebyok-big`, `mask` (`packages/safebyok-big/src/helpers/mask.ts`, exported from `safebyok-big/utils`) now counts only the visible ASCII characters of its text's first line, and how much of them it shows follows a fixed schedule by their count; its result is public.**
  Everything but `!` to `~` is dropped before anything is shown (the earlier entry on `mask`, 2026-10-15, describes the retired rule, which normalized the text, stripped marks, controls, invisibles and spaces, and kept non-ASCII letters). The exported `MaskSchedule` gives, by count: 12 or fewer, no characters, padded with stars to 12; 13 to 20, the last 2, padded to 20; 21 to 32, 2 at the start and 3 at the end, 24 long; 33 or more, 3 at the start and 4 at the end, 24 long. At least 11 characters stay hidden in every row, and a text over 20 characters always comes out 24 long, so its length is hidden beyond "over 20", and a text of 12 or fewer gives away neither its characters nor its length. The retired rule showed 2 at the start and 4 at the end, at least 6 stars, at most 15 characters, and a short text's length showed. The options `head`, `tail`, `minLen` and `maxLen` override the row's fields, so a host can show more of a text than the schedule does.

* 2026-11-17 (option_record, branch `20261117-option_record`): **The refusal kind `bad_option` is merged into `bad_record`, in the new core and `safebyok-big` alike, so in `safebyok-convex` a refusal inside the component of an argument or option that fails its check now crosses to the client as a `ConvexError`.**
  `crossingOf` (`packages/safebyok-convex/src/component/banks.ts`) turns a refusal into a client-visible `ConvexError`, with the core's message, only for the kinds in `sentenceKindVals` (`packages/safebyok-convex/src/refusals.ts`), which has `bad_record`; as `bad_option` such a refusal reached the client as an ordinary thrown error. This widens what error text crosses the component's boundary: the text describes only the caller's own arguments, in the core's phrases, which never quote values, and a refusal of a stored record already crossed this way.

* 2026-11-17 (core_box, PR #715, branch `20261117-core_box`): **In the new core, `packages/safebyok` (not `safebyok-big`), a sealer's `decode` refuses without quoting the text it is handed, which holds the cleartext.**
  The text `decode` receives is the cleartext as cipher input (for a box, the whisper as JSON). `CoreBox.decode` (`models/core-box.ts`) refuses `damaged_whisper` for text that does not parse or check, through `Throwers.undecodedWhisper()`, whose message and `meta` carry none of the text; the `SyntaxError` `JSON.parse` throws, which can quote the text it failed on, is replaced and not kept as a cause. The `Sealer` interface's `decode` doc block (`models/sealers.ts`) requires the same of every sealer; nothing in the lease checks it (`Checks.sealer`, `models/lease.ts`, only duck-checks the members' presence).

* 2026-11-15 (vaultdb_battery, PR #707, branch `20261115-vaultdb_battery`; amended 2026-11-15 (vaultdb_battery)): **In the new core, `packages/safebyok-postgres` (not `safebyok-big`), `PostgresVaultDB` stores each Thing through a SQL write function that makes every check again in the writing statement, and takes its refusals from the verdicts of those functions; the store's code is one of the two security boundaries that count, the other and larger being `bank.unlock`.**
  `PostgresVaultDB` (`postgres-vault-db.ts`, not yet exported) writes a bank, gate or box through `safebyok_write_<kind>` (`vault-functions.ts`). Each function repeats every check the TypeScript classifier makes, in the WHERE of the statement that writes (an UPDATE, or an INSERT ... ON CONFLICT DO NOTHING over the shell), never in a SELECT before it: the adapter's TypeScript runs in the page beside any script there, so only code in the database holds against a script that calls the store directly, and only the writing statement sees the row it writes over (Postgres checks an UPDATE's WHERE again against the row a concurrent writer left). A gate's write function also checks the gate's storage policies (passkey rules).
  The write functions take no op flags (`ifAbsent`, `ifPresent`): the adapter decides whether to call them, and a flag only ever stops a write, so skipping it gains a script nothing the SQL checks would refuse. On a refusal they return verdict columns, `born_at_ok` (every kind) and `policies_ok` (the gate's storage policies: replace_passphrase, add_passkey, revoke_passkey). `doWriteThing` (`postgres-vault-db.ts`) maps a false verdict to `bad_record` (born_at) or `gate_issue` (a policy) and otherwise throws `storage_issue`; it never reclassifies a write the database refused.
  A write reads, of the row it replaces, only scope, revtok, revseq, am, lifepath and born_at, and the gate's `wayins` when it names a storage policy. Where those satisfy its preconditions, its record replaces the row whole, so a row damaged in any other field, a box included, is carried forward and overwritten, not refused; a get refuses the damaged row. A rule about one row alone is a CHECK on its table (`vault-tables.ts`), and the CHECKs do not catch every damaged shape. Which refusal answers when several apply is unspecified and may differ between stores. The memory store and Postgres both behave so (`VaultDB.tryWriteThing`, `storage/vault-db.ts`).
  A bank's birth writes its three roots in one statement, `safebyok_birth_roots`, with no BEGIN and no row lock. The bank's INSERT is `ON CONFLICT DO NOTHING`; the main gate and root box are inserted only from the bank row the same statement stored, with no ON CONFLICT, so a conflict on either fails the whole statement: the three roots are stored or none are. A birth that loses a race stores nothing, reads back, and answers the roots the first birth stored.
  The functions run with the caller's privileges, and only their owner may call them.
  amended 2026-11-26 (manifest_things, branch `20261126-manifest_things`): in `packages/safebyok` a vaultDB write no longer reads the row it overwrites, the ante row, through any check, and the core's classifier no longer throws the storage policies (replace_passphrase, add_passkey, revoke_passkey). The datastore compares raw fields of the ante row with the ask (the revision cited; `born_at` and the bank's `lifetok` left the same; the gate's policies judged over the ante gate's raw wayins) and decides by its own predicate whether to write (`isWritable`, `storage/memory-datastore.ts`; each adapter's own for the others). `AdapterVaultDB` derives the act again from the tags the datastore reports and refuses `storage_issue` where the datastore's write and that act disagree (`demandWriteConsistency`, `storage/three-way.ts`). Where the datastore writes, the ante row is not checked, so a write over an ante row that fails its kind's checks, whose cited revision, life and liveness match, whose `fmt` equals the proposed record's, and whose lifeseq follows per `lifeseq_ok`, succeeds.
  amended 2026-11-26 (postgres_manifest, branch `20261126-postgres_manifest`): the second paragraph above (no op flags; the adapter decides whether to write; verdict columns) no longer holds, and the stored functions are now `safebyok_a010501_r000_write_bank`, `_write_gate` and `_write_box` (`vault-functions.ts`), with the SQL, not `PostgresVaultDB`, deciding whether to write.
  Flags: the write functions now take the ask's `if_absent` and `if_present` and check them in the WHERE of the one statement that writes: `if_absent = 'add'` over no row; over a row, `if_present = 'repl'` over a live one and `if_absent = 'add'` over a tombstone. `PostgresVaultDB` (`postgres-vault-db.ts`, `vault-queries.ts`) no longer checks them in TypeScript (`mayWrite` is gone), hands each write over unjudged, and no longer runs the act tables again after a refusal. Every check of the ante row stays in that one UPDATE's WHERE, with no lock and no transaction block, so a concurrent writer's row is checked again.
  Policies: a gate write's storage policies are now judged wherever the ante gate is live (`policies_met(policies_of(...))` in the WHERE). Before, they were skipped when the write flipped liveness (`ante.am <> proposed.am`, a delete over a live gate). Delete asks carry no policies, so a validated ask sees no change. Each policy is a SQL function that returns why it refuses, or null (`replace_passphrase_refusal`, `add_passkey_refusal`, `revoke_passkey_refusal`, through `policy_verdict_of`), and its messages are filled in when the SQL is templated from `PolicyPhrases`, exported from `safebyok/storage`, the strings TypeScript's `GatePolicies` returns. The comparisons still fail closed where a JSON key is missing (`COALESCE(..., false)`, `IS DISTINCT FROM`).
  Manifest: the functions now return the write's tags, made in SQL to mirror `ManifestTags.writeTagsOf` (`write_tags_of`, `written_tags_of`, `birth_tags_of`), and the actual row. Where the write landed, the tags are constants its WHERE pinned; where it did not, they are made of the row read back. `AdapterVaultDB` makes the tags again from that actual row in TypeScript and refuses `storage_issue` where they disagree (`demandWriteConsistency`, `storage/three-way.ts`), as it does a write the SQL made where the act tables find none, or the reverse. The `unexpected_error` with the phrase `StoredNothing` is gone.
  Privileges: the write functions and `birth_roots` are still revoked from PUBLIC, callable by their owner only. The new helpers (`presence_of`, `revtok_cmp_of`, `write_tags_of`, `written_tags_of`, `birth_tags_of`, the three `*_refusal`, `policy_verdict_of`, `policies_of`, `policies_met`) are pure IMMUTABLE functions that read and write nothing, as `lifeseq_ok` is.
  amended 2026-11-27 (bank_fold thread 9 gate_end; ruled by the Coach): in `packages/safebyok` and its adapters, a birth over a bank's end writes its next life. A birth's two puts (the gate and the root box) each cite the root as the device found it, the shell or its tombstone, and each is judged by the ordinary write predicate; both are written or neither. Memory judges the pair with `isBirthWritable(puts, ante)`. In Postgres, `birth_roots` judges the root box's put in its snapshot and writes the gate as `write_gate` would, and the root box only beside it, raising so the statement fails whole where the root box's update no longer holds. The new gate record is a fresh live gate with freshly wrapped wayins; nothing of the tombstone, which has no wayins, is carried but its lifetok. A device holding a live gate refuses the birth before asking storage (`gate_made_elsewhere`). Nothing in `safebyok-big` changed.

* 2026-11-15 (box_birth, branch `20261115-box_birth`): **In the new core, `packages/safebyok` (not `safebyok-big`), a lease refuses every seal and unseal once it is evicted or its bank's device is swept, one under way included.**
  `lease.isEnabled` is false, and `lease.demandEnabled()` throws, once the lease is evicted (`bank_locked`) or its device is swept (the device's `disabled` refusal, the one error object `device.endCause`). `Lease.seal` and `Lease.unseal` check before the bankKey is unwrapped, and again after their last await before the sealed record or the cleartext is returned; a seal or unseal under way when the device is swept refuses with `disabled` and finishes nothing (`#sealText`, `#openSealed`, `#bankKey`, `models/lease.ts`). Between those two checks no other is made, so the call's crypto runs to its end before it refuses.

* 2026-11-15 (box_birth, branch `20261115-box_birth`): **In the new core, `packages/safebyok` (not `safebyok-big`), a row that is not a box, answered to `bank.tryGetBox`, goes only into the refusal's `rows`.**
  The bank refuses `storage_issue` (`otherThanBox`, `models/bank.ts`). The row, which may be a gate row with its wrapped bankKeys, is on the refusal's non-enumerable `rows` (read with `Errors.rowsOfRefusal`) and never in its message or `meta`; `meta.ask` is `loggableAskOf`'s.

* 2026-11-15 (box_birth, branch `20261115-box_birth`): **In the new core, `packages/safebyok` (not `safebyok-big`), `Gate.make` checks that a gate record is of its bank's scope, not of its bank's life.**
  A gate record of another lifeseq than its bank's is accepted (`Gate.make`, `models/gate.ts`; design-boxops guarantee 9: a birth answered `passed` does not check that the stored gate and root box are of the stored bank's life). A wayin of another gate life does not unwrap under this gate's stamp, which holds the gate's own lifeseq.

* 2026-11-15 (box_seal, branch `20261115-box_seal`): **In the new core, `packages/safebyok` (not `safebyok-big`), a box's tombstone, `am: 'x'`, carries a `whisper_sealed`, and `bank.unsealBox` checks it.**
  The seal is an empty whisper under a fresh key, bound to the bank's stamp and the tombstone's Thing fields (`TombstoneOf<BoxRecord>`, `models/sealers.ts`; `Bank.tombstoneBox`, `Bank.unsealBox`, `models/bank.ts`). Every record a device writes is now sealed.
  It catches a tombstone that storage made up, or wrote over a live box: checked, it refuses as damaged instead of reading as the user's delete. It does not catch storage removing a row, which reads as void, nor storage putting back an older revision that was genuine.
  It costs a key operation for every delete: a box is deleted only while the bank is unlocked. Checking a tombstone needs the bank unlocked too, and it counts only where something checks it: `bank.unsealBox` does, so a cache that unseals what it receives checks tombstones as well.
  The box's seal itself is described, amended 2026-11-15 (box_seal), in the entry of 2026-11-14 (lean_gate) below.

* 2026-11-14 (vault_db, branch `20261114-vault_db`): **In the new core, `packages/safebyok` (not `safebyok-big`), the vaultDB's verbs never throw, and what an answer or refusal carries of the ask is `loggableAskOf(ask)`.**
  `tryGetThing` and `tryWriteThing` return an answer or a refusal for every failure. Each throw lands in `AdapterVaultDB.answerForThrown` (`storage/adapter-vault-db.ts`), which has a try/catch of its own and a last-resort answer, `unexpected_error` with an empty ask.
  `loggableAskOf` (`storage/shapes-thing.ts`) keeps the scope, the flags, the policies and each record's meta (`revtok`, `revseq`, `am`, `lifeseq`, `lifepath`, `born_at`) and strips a gate's `wayins`, which hold the bankKey wrapped under each wayin, so no wrapped key travels in an error's meta or a log. An ask that will not parse logs as `{}`. A non-VaultError thrown by a store becomes `storage_unavailable` through big's `Outcome.storageRefusalOf`, which does not keep the foreign error's text.
  A Thing read back from storage is checked by its kind, strictly (an unknown field is damage, `damaged_row`), and against the scope asked for (another scope, or a non-object, is `storage_issue`), as big's bankDB does. The main gate is never stored as a tombstone (`MainGateDeleted`).
  Design, not yet built: the Postgres write functions repeat every adapter check. Behind GraphQL, Postgres or Convex the adapter's TypeScript runs on the device under the app's control, so only checks in the database hold against it (whiteboard `20261114-vault_db/design-vaultdb.md`).
  amended 2026-11-26 (bank_fold, branch `claude/bank-table-refactor-fr1ycq`, PR #949): the gate's record may now be a tombstone, and a gate's record requires `wayins`, so a deleted gate keeps each wayin's wrapped bankKey (`bank_key_wayin_wrapped`) in storage. Nothing in the new core writes a gate tombstone. Before the Coach.
  amended 2026-11-27 (bank_fold thread 9 gate_end; ruled by the Coach, who put it: "it is a tombstone -- am = x with an odd parity lifeseq -- or it is live -- even parity lifeseq and a wayin->'main' and ..."): the amendment above no longer holds. A gate record is one of two shapes: live (`am: 'a'`, an even lifeseq, `wayins.main` a wayin, `passkey0` a wayin or null) or a tombstone (`am: 'x'`, an odd lifeseq, `wayins: { main: null, passkey0: null }`). The core's check (`gateLive` and `gateGone` in `PerKindChecks`, `packages/safebyok/src/shapes/shapes-thing.ts`) and Postgres's CHECK on `safebyok_gate_things` (`packages/safebyok-postgres/src/vault-tables.ts`) refuse any other, and a stored row of another shape reads as `incompatible_row`. So no wrapped bankKey, salt or credential id survives a bank's end in storage. Nothing in the new core writes a gate tombstone yet. Since a tombstone's wayins are null, no loggable ask, refusal meta or notice of a gate tombstone can carry a wayin's fields.

* 2026-11-14 (lean_gate, branch `20261114-lean_gate`): **In the new core, `packages/safebyok` (not `safebyok-big`), a box's seal binds the bank's stamp and the box's sparse fields, and no vault stamp.**
  In `safebyok-big` a whisper's ctx bound the bank's stamp, the vault's stamp, then the box's sparse fields. The new core has no Vault: the ctx binds the bank's stamp, then what `BoxWhisper.stampsOf` returns, the box row's sparse fields (`models/sealers.ts`, `Lease.seal` in `models/lease.ts`).
  amended 2026-11-14 (lean_gate): the sealer's export was named `BoxWhisperSealer`; it is now `BoxWhisper`.
  Those fields include `vault_tok` and `bank_tok`, so the life of the box's container is still bound through them. A future `lifepath` field is to replace `vault_tok` and `box_tok`.
  amended 2026-11-15 (box_seal): this said the fields include `vault_tok` and `bank_tok`. A box no longer carries `bank_tok`, so a box of an earlier life of the bank is no longer refused by comparing scopes (`record_conflict`). While the bank's stamp still holds `bank_tok`, such a box refuses `damaged_whisper` at the unseal instead. A later thread brings back the refusal, through the box's lifepath root. This loosens a guarantee, for now.
  amended 2026-11-15 (box_bank): the refusal is back. `bank.sealBox`, `bank.tombstoneBox` and `bank.unsealBox` refuse `record_conflict` for a box whose lifepath does not start with the lifeseq of the bank's root box (`#demandBox`, `models/bank.ts`). It no longer loosens a guarantee.
  amended 2026-11-15 (box_bank): the bank's stamp, which every cipherCtx under the bank binds first (each wayin's wrap of the bankKey, each lease's wrap, each box's seal), is `{ userid, banklabel, lifeseq, born_at }`, where it was `{ user_id, banklabel, bank_tok, registered_at }`. The random `bank_tok` is gone: a bank's life is named by its lifeseq, a counter (in the lean core big's gate row is still used, and its `bank_tok` field holds the bank's lifeseq). `birthBank` reads nothing stored and mints lifeseq `0000000000` for every new bank, so two births of the same bank scope share a lifeseq; their ctxs still differ by `born_at` and the main gate's random `gate_tok`, and each life has its own fresh bankKey. The lease record's fmt became 7101; wayins and leases stored before fail as damaged.
  amended 2026-11-15 (box_seal): a box's whisper is sealed at `whisper_sealed` as `{ key_wrapped, ciphered, codectag, schematag }`: a fresh key ciphers the whisper and is wrapped under the bankKey. The wrap and the cipher are each bound through `Crypto.cipherCtx` (purposes `whisper_sealed.key_wrapped` and `whisper_sealed.ciphered`) to, in order, the bank's stamp, the box's Thing fields (`userid`, `banklabel`, `labelpath`, `label`, `fmt`, `revtok`, `revseq`, `am`, `lifeseq`, `lifepath`, `born_at`, `written_at`), then `codectag` (`json_v1`) and `schematag` (`whisper_v1`) as the ctx's visible header. Both tags are stored in the clear, and a change to either refuses the unseal, `damaged_whisper`. The sidecar stays outside the seal, in the clear and unauthenticated (`BoxWhisper`, `models/sealers.ts`; `Lease.seal`, `Lease.unseal`, `#ctxOf`, `models/lease.ts`; `Bank.sealBox`, `models/bank.ts`).
  amended 2026-11-15 (box_birth): a wayin's wrap of the bankKey is bound to the bank's stamp, `{ userid, banklabel, lifeseq, born_at }`, and the gate's stamp, `{ userid, banklabel, labelpath, lifeseq, born_at }` (`gateStamp`, `models/stamps.ts`; `wayinCtxOf`, `models/wayin.ts`). The random `gate_tok`, a token for the gate's life, is no longer in the ctx. Two gates of the same scope, lifeseq and `born_at` would share a stamp; their wayins still differ by a fresh salt (passphrase) or PRF salt (passkey), and each birth makes a fresh bankKey.
  amended 2026-11-15 (box_birth): a lease (fmt 7102) binds its wrap of the bankKey to the bank's stamp and to a lease stamp: `gatelabelpath` and `gate_lifeseq` naming its gate, `gate_revtok` (the gate revision it was granted under), `proved_at` and `wayinkind` (`leaseStamp`, `models/stamps.ts`; `Lease.#bankKey`, `models/lease.ts`). `gate_tok` is gone from the lease too; the 7101 sentence above no longer holds of the lease's stamp.
  amended 2026-11-17 (core_box, branch `20261117-core_box`): every seal's ctx is `Crypto.cipherCtx([bankStamp.parse(bank.stamp), sealer.stampOf(record)], purpose, tags)`. The bank's stamp is parsed again through the `bankStamp` checker, which strips extra fields, so a bank stamp padded with an extra field binds nothing extra; the same parse binds the lease's wrap of the bankKey, `[bankStamp.parse(bank.stamp), lease.stamp]`. A box's stamp is the `boxStamp` checker over the same fields as before: no box ctx byte moved, and a byte-literal test pins it. The lease stamp's field `gatelabelpath` is renamed `gate_labelpath`, which does move the lease's ctx bytes: a lease record written before refuses `bad_option` at `Lease.make` (an unknown field), and a bankKey wrapped under the old ctx does not unwrap (`damaged_lease`). The new core is pre-1.0 and private, so no lease written before is read.
  amended 2026-11-17 (core_box, branch `20261117-core_box`): a seal may be given `written_at` (default now). It is one of the box's Thing fields the seal's ctx binds, so a box whose `written_at` is changed afterward refuses `damaged_whisper` at the unseal. No ordering check is made on it: a device may seal any `written_at`.
  amended 2026-11-17 (core_box, branch `20261117-core_box`): a tombstone's `written_at` may be given (`publicProps.written_at`, or `bank.tombstoneBox(donorProps, { written_at })`), else the clock. It is part of the box stamp the seal binds, so a tombstone whose `written_at` was altered refuses the unseal, `damaged_whisper`. No ordering check is made on it.
  amended 2026-11-17 (core_box, branch `20261117-core_box`): no box or lease ctx byte moved in the seal-path change. The lease stamp's `gate_revtok` is checked by the same schema as before (`thingRecord.shape.revtok`), and the lease's gate revision type is renamed `GateRevisionedStamp`.
  amended 2026-11-22 (bank_lifetok, branch `20261122-bank_lifetok`, [#828](https://github.com/mrflip/safebyok/pull/828)): the bank's stamp (`BankStamp`, `StampChecks.bankStamp`, `shapes/shapes-stamps.ts`) now also holds `lifetok`, a random UUID (`Crypto.randomId()`) minted at the bank's birth in `Bank.mintStamps` and stored in the bank's Thing (`Bank.makeRecord` takes it from the stamp). `Crypto.cipherCtx` binds every field of the bank's stamp, so each wayin's wrapped bankKey, each box's seal (its wrapped part key and its ciphertext) and the lease's wrap of the bankKey (whose own stamp spreads the bank stamp's fields, so it binds the lifetok twice) are bound to that birth of the bank. A ciphertext of one birth does not unwrap or unseal under a later birth of the same userid and banklabel, even where storage was emptied and the bank born again at lifeseq `0000000000` with a colliding `born_at`. The lifetok is in storage, unencrypted and authenticated, and is not secret. Nothing yet checks that a later revision of the bank keeps its lifetok: it is not in the bank's scope or the gate's stamp. No new construction: the existing ctx gains one field. `tests/models/ctx-bytes.test.ts` pins the ctx bytes with the lifetok and shows a changed lifetok refuses the unseal of a box and the unwrap of a wayin or lease.
  amended 2026-11-22 (lease_wayin, branch `20261122-lease_wayin`): the header fields bound into a wayin's ctx are renamed in the new core, `wayinlabel` to `label` and `registered_at` to `born_at`; the header is still bound whole, so the ctx bytes change and nothing bound is added or dropped. The new core checks wayins with its own checks (`packages/safebyok/src/shapes/shapes-wayin.ts`), ported from `safebyok-big`'s with the same strictness; `safebyok-big` is unchanged. The lease's ctx, the wrap of its bankKey at `Crypto.cipherCtx([bankStamp, leaseStamp], 'bank_key_lease_wrapped')`, now also binds the lease's own `born_at` (that of the lease it renews, or its `proved_at` where it renews none), and the lease stamp carries its bank's stamp fields under `bank_` names (`bank_lifeseq`, `bank_born_at`, `bank_lifetok`); this replaces the sentence above that the lease stamp spreads the bank stamp's fields. The bank stamp itself is still bound alongside, and `Lease.make` still refuses `damaged_lease` a lease whose `bank_` fields disagree with its gate's bank stamp.
  amended 2026-11-24 (core_switch, branch `20261124-core_switch`, commit fe247c94c): `sealBox`, `trySealBox`, `unsealBox` and `tryUnsealBox` are no longer on `Bank` (`packages/safebyok/src/models/bank.ts`) but on `Vault` (`src/models/vault.ts`), reached as `device.vault`, so the entries above that say `bank.sealBox` or `bank.unsealBox` mean `vault.sealBox` and `vault.unsealBox` now. The construction is unchanged: each still demands the bank enabled, checks the box is the bank's own (its scope, and its lifepath's root against the bank's root box, refusing `record_conflict`), then calls `world.seal(BaseBox, ...)` or `world.unseal(BaseBox, box)`; `lease.ts` and `proving.ts` are untouched, and `tests/models/ctx-bytes.test.ts` passes with its expected bytes unchanged. `Bank` keeps no seal path of its own.
  amended 2026-11-25 (devicetok, lease_shelf thread 5, PR #910; the Coach's ruling, 2026-11-25): the wayin header field `device_tok` is renamed `devicetok` in the new core `packages/safebyok`. A wayin's wrap of the bankKey is bound through `cipherCtx([bankStamp, gateStamp], purpose, header)`, which encodes the whole header with its field names, so the bytes bound change by that name; the construction is unchanged. A stored wayin with `device_tok` fails the strict wayin record check (`bad_record`) before any unwrap, so an old gate reads as corrupt; pre-1.0, there is no migration. The devicetok is the host's `devicetok` option on `Device.make`, else one UUID the device database keeps for the whole device, made with `crypto.randomUUID()` at first use (`DeviceDB.ensureDevicetok`, `src/storage/device-db.ts`; IndexedDB under the key `devicetok` in the lease store), given to every bank and tab; `safebyok-big` made one per bank scope. It is not secret and is visible in storage: two users' banks built in one browser with one device database now record the same devicetok, which a storage reader could link. Where the device database refuses, the device tells `onBadNews` and records a fresh random token for that wayin.
  amended 2026-11-25 (devicetok, lease_shelf thread 5): the line above is no longer so: the new core's devicetok is one per bank scope, not one per device database. It is filed at `[userid, banklabel, 'devicetok']` in the deviceDB (`DeviceDB.ensureDevicetok(scope)`, `MemoryDeviceDB` and `IdbDeviceDB`, `packages/safebyok/src/storage/device-db.ts`), as `safebyok-big`'s `device_tok` was, so two users' banks in one browser no longer record the same devicetok and a storage reader cannot link them through it. It is never forgotten: `safebyok-big`'s vacate forgot its `device_tok`, and the new core has no vacate yet (`notes/guarantees-drift.md`). A host-given `devicetok` option (`DeviceOpts.devicetok`) is used as-is for every bank of that device, so a host that gives one shared or derived value links all of that host's users' banks through it; a host that gives one should make it at random, one per user.
  amended 2026-11-26 (bank_fold, branch `claude/bank-table-refactor-fr1ycq`, PR #949): the bank's stored presence is its gate's record, at labelpath = banklabel, and that record now carries `lifetok`; `BankStamp` and `GateStamp` are both read off that one record. The gate stamp's `labelpath` and the lease's `gate_labelpath`, bound in every ctx, are now the banklabel where they were the constant `gate`. No construction changed.
  amended 2026-11-27 (bank_fold thread 9 gate_end; the Coach: "the banktok should carry onto the tombstone and remain unchanged for the gate forever"): the sentence above that nothing yet checks a later revision keeps its lifetok no longer holds. The lifetok is minted only where no gate row is stored, and kept by every later write of the gate row: revisions, the tombstone, and a rebirth over the tombstone. Every datastore's write predicate (Memory's `isWritable`; Postgres's write functions) refuses a write of a gate that changes it, over a live gate or a tombstone, as `policied` with `Phrases.LifetokMoved`. The lifetok is not secret. Each ctx still binds the bank's stamp (`userid`, `banklabel`, `lifeseq`, `born_at`, `lifetok`) unchanged in shape; a rebirth's next life has a new lifeseq and `born_at`, so ciphertext of one life still does not open under another life's ctx. No construction or ctx input changed.
  amended 2026-11-27 (bank_fold thread 9 gate_end; the Coach: "I think I'm wrong about the banktok being constant: it should change with each ¿birth? with that, the box sees the tombstone, and is invisible on a new life."): the amendment above, that one lifetok is minted where no gate row is stored and kept across all the gate row's lives, no longer holds, nor does the earlier line that nothing of a gate's tombstone is carried into a rebirth but its lifetok. Each birth mints a fresh lifetok (`Bank.mintStamps`, `packages/safebyok/src/models/bank.ts`), a first birth and a rebirth over the gate's tombstone alike, and the bank's stamp carries it, so every ctx under the bank binds it. Within a life every write of the gate keeps it, the tombstone that ends the life included: a put or del over the live gate that changes it is refused, `policied` with `Phrases.LifetokMoved`. Over a tombstone, or where no gate row is stored, a write may carry any lifetok (the `lifetok_cmp` tag is `'moot'`), in `ManifestTags`, `MemoryDatastore.isWritable` and Postgres's write functions. A gate tombstone still keeps the lifetok of the life it ends and no wayin, and a device holding the tombstone uses its lifetok as its banktok. So a box sealed in one life does not open under the next life's ctx. The lifetok is not secret. No construction or ctx input changed.
  amended 2026-11-27 (bank_fold thread 12, one_stamp): the bank's stamp is no longer in any ctx. Each ctx lists one stamp: a box's seal is `[boxStamp, purpose, tags]` and a wayin's wrap is `[wayinStamp, purpose, header]`, where the lines above had the bank's stamp first, `{ userid, banklabel, lifeseq, born_at }`, later with `lifetok`. The bank's life is bound through `banktok` in each stamp, minted at each birth, so a box sealed in one life still does not open under the next life's stamps. The box's stamp is `modelkind, userid, banklabel, labelpath, banktok, fmt, am, lifepath, revtok, revseq, born_at, written_at`.

* 2026-11-14 (lean_gate, branch `20261114-lean_gate`): **In the new core, the lease takes a sealerkind string and can use only a sealer that `models/sealers.ts` defines.**
  A Sealer chooses the ctx purposes, the stamps, the codec (`encode`, `decode`) and the record fields; the lease only wraps a fresh key under the bankKey and ciphers (`Lease.seal`, `Lease.unseal`, `models/lease.ts`).
  The caller passes a sealerkind (today `'BoxWhisper'`), never a sealer. The lease checks it against `sealerkindVals` in `models/sealers.ts`, refusing `bad_option` otherwise, and picks `Sealers[sealerkind]` from that module (`import * as Sealers`; `sealerOf`, `models/lease.ts`); a sealer's export name is its sealerkind, and `sealerkindVals` or any other export of the module is refused as a kind, `bad_option`. A sealer from elsewhere would choose its own stamps and would see the cleartext in `encode` and `decode`; none can be handed in.
  amended 2026-11-14 (lean_gate): this said the lease took a sealer object and ran an `isSealer` identity check on every `seal` and `unseal`; `isSealer` no longer exists.
  amended 2026-11-14 (lean_gate): the lease picked `${sealerkind}Sealer` (the export was `BoxWhisperSealer`); it now picks `Sealers[sealerkind]`, the export being `BoxWhisper`.
  amended 2026-11-17 (core_box, branch `20261117-core_box`): the lease takes the sealer itself, `lease.seal(sealer, nextRevision, cleartexts)` and `lease.unseal(sealer, record)`, and no sealerkind or lookup in `models/sealers.ts` remains. The one sealer in the package is `CoreBox` (`models/core-box.ts`), a frozen class of statics. The lease duck-checks what it is handed for a `Sealer`'s members (`tags` with `codectag` and `schematag` strings, `purposes` with `key` and `cipher` strings, and the functions `stampsOf`, `encode`, `decode`, `sealedOf`, `recordOf`) and refuses `bad_option` otherwise (`Checks.sealer`, `models/lease.ts`); it does not compare against `CoreBox` by identity. Handing in another sealer gives a holder of a `Lease` nothing new: such a holder can already seal and unseal any box through `CoreBox` and get the cleartexts back. The bankKey stays non-extractable and wrapped under the leaseKey, is unwrapped per call and is handed to no sealer; a sealer sees the cleartexts, the record, and its own stamps and tags. The lease still binds the bank's stamp first in every ctx, takes both ciphertexts' purposes and tags from the sealer, zeroes the cleartext's bytes after each seal and unseal, and traps only the WebCrypto unwrap and decipher calls as `damaged_whisper`. What a sealer does choose is the stamps, purposes and tags the ctx binds after the bank's stamp, so a sealer built to bind less seals records that bind less; the duck check catches a missing member or a string where the old API took a kind, not a hostile sealer. No ctx byte changed: `CoreBox` binds what `BoxWhisper` and `BoxTombstone` bound, and the byte literals in `tests/models/ctx-bytes.test.ts` pass with only identifiers renamed.
  amended 2026-11-17 (core_box, branch `20261117-core_box`): `lease.seal(sealer, donor, publicProps, secretProps)` makes the next revision from a donor, any earlier record of that kind: a whole live box, sealed or unsealed, a tombstone, or the never-stored shell. The donor's fields pass two filters, in order, before they reach the new revision. First an approvelist, `sealer.donorPropsOf(donor)`, a zod parse that strips every field but the record's Thing fields and its body (for a box, the sidecar). Then a banlist the lease owns, `withoutSecrets(bag)` (exported from `safebyok/core`, built on es-toolkit's `omit`), which drops `whisper` and every field whose name ends `_sealed`, matched by pattern. The banlist runs even when a sealer's approvelist is faulty, so a leaky sealer cannot carry a cleartext whisper or an old sealed part into the new revision; a test pins this with a sealer whose `donorPropsOf` returns `whisper` and `notes_sealed`. The cleartexts sealed come only from `secretProps`, through `sealer.secretPropsOf`. A tombstone seals the sealer's fixed `tombstoneSecrets` (`{ whisper: {} }`), ignores any `secretProps`, and drops the sidecar. On the way out, `lease.unseal` returns `{ ...withoutSecrets(record), ...cleartexts }`, frozen: the record, after the sealer's strict parse of it, with the unsealed cleartexts laid over it; it returned the cleartexts alone before.
  amended 2026-11-17 (core_box, branch `20261117-core_box`): `Bank.sealBox(donor, publicProps, secretProps)` checks the donor is this bank's (its scope, and its lifepath under this bank's root box) before any crypto, refusing `record_conflict`; a malformed donor refuses `bad_option`.
  amended 2026-11-17 (core_box, branch `20261117-core_box`): the seal-path amendment above, `lease.seal(sealer, donor, publicProps, secretProps)`, is itself superseded. The call is now `lease.seal(sealer, donorProps, publicProps, secretProps)`, with `donorProps` a `Sealable<RecordT>`, and the Sealer interface's `tombstoneOf(donor, publicProps)` takes `publicProps`, so the member list in the 2026-11-17 amendment on the lease taking the sealer itself (above) no longer names the Sealer's members exactly.
  amended 2026-11-17 (core_box, branch `20261117-core_box`): "a leaky sealer cannot carry a cleartext whisper or an old sealed part into the new revision" is narrower than it read: a leaky `donorPropsOf` cannot. The lease's banlist, `withoutSecrets` (drops `whisper` and every `*_sealed` field), runs on what `donorPropsOf` returns, and a sealer's other members are not filtered by it. For `CoreBox`, the strict exit check covers the rest: `recordOf` parses the finished record with a strict box schema, so a revision carrying any field a box does not have refuses.
  amended 2026-11-17 (core_box, branch `20261117-core_box`): a tombstone's seal refuses `bad_option` when secret props are given (in the lease, for any sealer) and when a sidecar is given (in `CoreBox.tombstoneOf`). Nothing given is silently dropped, so a caller cannot believe a secret was sealed into a tombstone; the earlier sentence that a tombstone "ignores any `secretProps`, and drops the sidecar" no longer holds.
  amended 2026-11-17 (core_box, branch `20261117-core_box`): `lease.unseal` builds its answer from the record as the sealer checks a stored one, `sealer.recordOf(record, sealer.sealedOf(record))`, never from the caller's object, so the answer carries only checked fields. The earlier `{ ...withoutSecrets(record), ...cleartexts }` is no longer how it is built.
  amended 2026-11-20 (vault_writes, branch `20261119-vault_writes`): `Bank.sealBox` and `Bank.tombstoneBox` now resolve the write ask (`SealedBoxAsk`, `models/bank.ts`: a put ask for a live box, a del ask for a tombstone), not the bare sealed record. The ask's `cited`, the record it is written over, is `Thing.sparseOf(donorProps)`, which keeps only the donor's Thing fields. A host that passes an unsealed box as the donor, one carrying its cleartext `whisper`, therefore puts none of that whisper, and no sidecar, into the ask, so none reaches the vaultDB, a refusal's logged ask, or the wire; the sealed `record` carries the whisper only as `whisper_sealed`. `Vault.putBoxOnce` and `Vault.delBoxOnce` (`models/vault.ts`) hold no lease: they seal through these two verbs, under the bank's own private lease, which never leaves it (the bank must be unlocked and enabled, checked before anything is written; amended 2026-11-20 (with_whisper): the Vault was said to take the bank's lease), and write once through the ThingMinder's `tryWrite`; a refusal is thrown as the vaultDB answered it, and its ask is the loggable form. Tests: `tests/models/vault.test.ts` ("writes nothing of an unsealed box's whisper, cited or sealed") and `tests/models/bank.test.ts` ("cites an unsealed donor without its whisper").
  amended 2026-11-21 (gate_holds, branch `20261121-gate_holds`): "the bank's own private lease" is now the gate's: the one `Lease` is kept in the `Gate`'s `#lease` (`models/gate.ts`), and the box verbs of `Bank` seal and unseal through `gate.seal` and `gate.unseal`. See the 2026-11-21 gate_holds entry at the top.

* 2026-11-14 (lean_gate, branch `20261114-lean_gate`): **In the new core, `Proving.buildLease(bank, gate)` builds the lease whole, so the bankKey crosses no method boundary.**
  It unwraps the bankKey, wraps it under a fresh non-extractable leaseKey and passes the record to `Lease.make`, all in one method (`models/proving.ts`). `safebyok-big` had a separate `Lease.buildGranted(bank, bankKey, ...)` that received the naked bankKey.

* 2026-11-14 (lean_gate, branch `20261114-lean_gate`): **In the new core, `Bank.unlockByProving(proved, cited = bank.maingate)` is public and takes a Proving.**
  A Proving exists only inside a gating attempt: a Proving builder makes it from a cleartext, and it never leaves the attempt (`models/gating.ts`; `birthBank` stores the bank first, then unlocks, so a refused store leaves no lease). `Proving` is exported from the package as a type only (`src/index.ts`).
  amended 2026-11-19 (exports_tidy, branch `20261119-exports_tidy`, sprint 20261118-namespaces): `Proving`, `PassphraseProving` and `PasskeyProving` are exported as types only, from `safebyok/core` (`src/core.ts`) and so from `safebyok` (`src/index.ts` re-exports core); `safebyok/storage`, `safebyok/browser` and `safebyok/testing` export no Proving at all. A host can name them but never reach a class value from an entry.
  amended 2026-11-19 (exports_tidy, branch `20261119-exports_tidy`, sprint 20261118-namespaces): `Lease`, `Gate`, `Gating` and `Wayin` have been values on the entries since PR #748, and `Bank.unlockByProving` and `Proving.buildLease` are public methods, so a host holding a Proving value could unlock a bank outside any gating. Keeping the Proving values off the entries is what holds that line for now. Making those two methods non-public is a TODO.md entry, not done.
  amended 2026-11-19 (bank_gatings): `Bank.unlockByProving` and `Bank.birth` are no longer public: they are the private `#unlockByProving` and `static #birth` (`packages/safebyok/src/models/bank.ts`), so no public method of the new core takes a Proving (safebyok-big's G9, kept again in substance). Each bank prompt (`Bank.launchBirthBankPrompt(device)`, `bank.launchUnlockBankPrompt()`, `launchReplacePassphrasePrompt()`, `launchAddPasskeyPrompt()`, `launchRevokePasskeyPrompt()`) makes its gating and hands the attempt (`birthBank`, `unlockBank`, `replacePassphrase`, `addPasskey`, `revokePasskey`, module functions in `models/gating.ts`) a friend, a bag of closures over the bank's private verbs `#birth`, `#unlockByProving` and `#putGate`. A Proving leaves the attempt that built it only into those closures.
  amended 2026-11-19 (bank_gatings): the gate write `#putGate` is private too. It is not a security boundary (the host owns the vaultDB), but a public one would let a host revoke a passkey without proving the passphrase, so it stays private as a review boundary. On success it replaces the bank's main gate with the gate written, and the gate change's lease cites that gate.
  amended 2026-11-19 (bank_gatings): `Gating` is now exported as a type only from `safebyok/core` (`src/core.ts`), beside the Proving classes, so a host cannot open a gating the bank's prompts did not; `tests/index.test.ts` checks that no entry exports `Proving`, `PassphraseProving`, `PasskeyProving`, `NOVEL` or `Gating`. The exports_tidy amendment above, that `Bank.unlockByProving` and `Proving.buildLease` are public, no longer holds of `Bank.unlockByProving`; `Proving.buildLease` stays public on purpose, since holding a Proving already holds the power to unwrap the bankKey and `buildLease` adds nothing, and no entry reaches a Proving.
  amended 2026-11-19 (bank_gatings): `bank.sweep()` is new: it disables the bank for good and evicts its lease through the new `lease.sweep()`, which calls `lease.evict()`. `device.sweep()` does not reach its banks yet, because the device holds no handle to them (recorded in `notes/guarantees-drift.md`). `#attachLease` now checks that the bank is enabled after the lease is built, and if a sweep landed meanwhile it evicts the new lease and refuses `disabled`; the check used to come before the `await`.
  amended 2026-11-20 (snapshots, branch `20261120-snapshots`): `device.sweep()` now reaches the bank made on it, through `cheatHoldBank` (the last Bank made only), and sweeps its lease; see the 2026-11-20 snapshots entry.
  amended 2026-11-21 (gate_holds, branch `20261121-gate_holds`, [#815](https://github.com/mrflip/safebyok/pull/815)): the private `#unlockByProving` and `#putGate` are now the `Gate`'s (`packages/safebyok/src/models/gate.ts`), not the `Bank`'s, and the friends that reach them are made by the gate: `gate.unlockGating(…)` and its siblings, and static `Gate.birthGating`, each handing the cleartexts unread to a gating in `models/gating.ts`. No public `Device`, `Bank` or `Gate` method accepts a Proving, so G9 holds in substance as before. See the 2026-11-21 gate_holds entry at the top.

* 2026-11-13 (bank_docs, branch `20261112-bank_docs`, sprint bank_world): **A bank has one gate, `maingate`, and its wayins wrap the one bankKey that wraps every boxKey in every vault of the bank.**
  A bank is the signed-in user's vaults in one app, scoped by `{ user_id, banklabel }`. Its one gate, `main`, is one gate row in the bankDB (`GateRecord`, fmt 4001), holding the bank's wayins: `main`, the passphrase, and `passkey0`, a passkey if one was added.
  Each wayin stores the bank's one random bankKey wrapped under that wayin's wayinKey (`bank_key_wayin_wrapped`; the passphraseKey from Argon2id, or the passkeyKey from the passkey's PRF answer via HKDF-SHA256).
  The bankKey wraps every boxKey of every vault of the bank (`box_key_wrapped`), and each boxKey ciphers its box's whisper. A vault row (`VaultRecord`, fmt 6003) holds no gate, no wayins and nothing encrypted.
  Ciphertext binds stamps (AAD): a wayin's ctx binds the bank's stamp, the gate's stamp and the wayin's header (`wayinCtxOf`, `models/wayin.ts`); a box's `box_key_wrapped` and `whisper_ciphered` bind the bank's, the vault's and the box's stamps
  (`Lease.#ctxOf`, `models/lease.ts`); a lease's binds the bank's stamp and its own.
  A wayin change (`replacePassphrase`, `addPasskey`, `revokePasskey`, on `bank.maingate`) needs the current passphrase, is one conditional gate verb of the bankDB, wraps the same bankKey under the new wayin and does not rotate it: no box is resealed, and rotation is not built.
  Before this, each vault had its own gate, wayins and vaultKey (see the entries below that name a vaultKey, and the amendments on them).

* 2026-11-13 (bank_docs, branch `20261112-bank_docs`, sprint bank_world): **One unlock on a device opens every vault of the bank, and the lease is one per bank per device: the bankKey wrapped under a non-extractable `lease_key`.**
  An `unlock_bank` gating (the user's passphrase or passkey), or attaching the lease cached on the device, unlocks the Bank, and from then until the bank locks every box of every vault of that bank can be unsealed on that device.
  Before, each vault had its own gate and was unlocked on its own. A host that wants separately unlocked groups of secrets must use separate banks (separate `banklabel`s), each with its own passphrase. SECURITY.md says the same.
  The lease is one deviceDB row per bank scope (`LeaseRecord`, `user_id`, `banklabel`, fmt 7003), holding the bankKey as `bank_key_lease_wrapped` under the device's non-extractable WebCrypto `lease_key`, which never leaves the device,
  and citing the bank's stamp, `gatelabel`, `gate_tok` and `gate_revision_tok`. `bank.ensureUnlocked()` attaches the cached lease if it cites the bank life and the gate in hand, at its revision;
  a row citing another bank life, another gate life or another revision is never attached and is forgotten when read (`Lease.buildFromCache`, `models/lease.ts`), and the user is asked.
  `bank.lock()` drops the lease's keys and forgets the cached row; a failed forget is announced to the host as `lease_revoke_failed`, and the default lifecycle handler vacates the whole device (the Coach's ruling: nothing should then be trying to access it).
  Adopting a bank tombstone, or a bank row of another life, also drops the lease and forgets its row. `device.vacate()` (sign-out) forgets every cached lease of the bank scope and the device row.
  A wayin change grants the acting device a new lease citing the revision it wrote; another device is asked to prove again at its next `ensureUnlocked` once it holds the new gate row, and a lease already attached in a page is not tested against later gate revisions and stays until the bank locks.
  **Open ruling, owed by the Coach:** whether a wayin change (replace passphrase, add or revoke passkey) should keep making other devices prove again. This entry states today's behaviour only.

* 2026-11-13 (bank_docs, branch `20261112-bank_docs`, sprint bank_world): **Autolock: a lease lasts `leaseMillis` from its `proved_at`, and the core sets no timers.**
  The host's `autolockMinutes` (default 14 days; `Infinity` allowed) sets `leaseMillis`. `Lease.buildFromCache` does not load a row past it, and `ensureUnlocked` goes on to ask the user.
  `bank.autolock()` (`models/bank.ts`) reads the expiry of the bank's one cached lease row with `Lease.tryExpiresAt` (`models/lease.ts`) and calls `lock()` once it is past, which locks every vault with the bank; the host calls it after `device.ensureBank()` and on a timer of its own.
  It is best-effort, not a guarantee: a deviceDB refusal or a damaged row is told as bad news (`device.tellBadNews`, the host's `onBadNews`) and nothing locks. The lease reports its own expiry through a method the Bank does not see into;
  the ground truth is the live lease the bank holds, not the cache.

* 2026-11-13 (bank_docs, branch `20261112-bank_docs`, sprint bank_world): **Deleting a vault removes no wrapped key from storage; deleting the bank is the delete that does.**
  A vault row has no wayins, so `vault.del()` deletes an unlocked vault with no prompt, and the bankDB checks no proof for it (the bank must be unlocked; there is no `del_vault` gating). It leaves the vault's tombstone and deletes that life's box rows,
  with their wrapped boxKeys and ciphered whispers; no key is destroyed. Any copy of those box rows kept elsewhere (a backup, a replica, a log) can still be unsealed by whoever can unwrap the bankKey: anyone with a current wayin's cleartext,
  or a device holding an unexpired lease of the bank. Before, deleting a vault deleted its gate and the vaultKey wrapped there.
  `bank.delPrompt()`, a `del_bank` gating proved with the passphrase, locks the bank and deletes its row; the bankDB stores the tombstone under a new `bank_tok` and deletes every gate row, which holds the wrapped bankKey, and every vault and box row under the bank's scope,
  in the same step, and checks no proof (the passphrase is checked in the page, as `del_vault`'s was). `bank.del()` and `gate.del()` refuse `bad_option` (amended 2026-11-13 (sprint bank_world, thread 21): `bank.del()` no longer does; see below). SECURITY.md says the same.
  Where a write races the delete (a vault born in `safebyok-postgres` while its bank is deleted), or the delete runs out of one transaction's budget (Convex), a vault or box row may remain under the ended bank life. It holds no wrapped key, and nothing reads it once the bank row is a tombstone.
  `tidyGone` deletes it in both stores. In `safebyok-postgres` a `buildBank` over the tombstone (`safebyok_revise_bank`) also deletes every row under the scope; Convex's `buildBank` deletes none, so there only `tidyGone` does.
  The Coach ruled on 2026-11-12 that a row that stays is acceptable.
  Amended 2026-11-13 (sprint bank_world, thread 21, PR #692; the Coach, 2026-11-13): `bank.del()` deletes an unlocked bank, with its gate, vaults and boxes, through the bank listing (`BankListing.doTryDel`, `models/bank-listing.ts`; `Storable.del`, `demandDeletable`),
  with no prompt and no proof, and nothing locks the bank first. `bank.delPrompt()` (`models/bank.ts`) is the door that proves: a `del_bank` gating with the passphrase, then the lock, then the delete. `gate.del()` still refuses `bad_option`.
  When the bank's tombstone is delivered, the device drops the lease from memory, forgets the cached row, and drops every exposed whisper as the Boxes align (`Bank.adopt`). A page holding an unlocked Bank can delete it without the passphrase typed.
  The Coach accepted it: "the customer is not an adversary; delPrompt is the friendly door". `notes/guarantees-big.md` states it in its construction paragraph.
  Amended 2026-11-19 (tidy_damage): `tidyGone` in `safebyok-convex` and `safebyok-indexeddb` asks one helper in `safebyok-big`, `BX.endedLivesOf` (`shapes/shapes-bankdb.ts`), which rows are of ended lives, and it never reads a damaged row as ended. A bank row that fails its checks makes `tidyGone` refuse `damaged_row` and delete nothing; before, it read as no live bank and every vault, box and tally row under the bank was deleted. A vault row that fails its checks is kept, with every box row under its vaultlabel. On Convex the bank-wide `watchRows` query also refuses `damaged_row` on a damaged bank row, so one damaged bank row stops both `tidyGone` and the watch for that bank until it is repaired. The Convex component now hands the client `bad_scope`, with the core's sentence (which quotes no value), as it already did `bad_record`, and no longer lists `damaged_vault` or `storage_issue` among the kinds it sends. `safebyok-big`'s own memory adapter (`memory-bank-db.ts`) still reads a damaged bank row as no live bank in its `tidyGone`.

* 2026-11-13 (bank_docs, branch `20261112-bank_docs`, sprint bank_world) (the Coach, 2026-11-12): **Two boundaries hold the security: `isUnlocked` in the page, and the bastion side of the bankDB's backing store.**
  The bankKey is reachable in the page only through an attached `Lease` (`bank.isUnlocked`). The device-side bankDB code (`AdapterBankDB`, the classifier, an adapter's client) runs in the same page as any script or browser extension the page loads, and is not a boundary.
  The bastion side is the store's own code: `safebyok_put_gate` and the other stored functions in `safebyok-postgres`, the `putGate` mutation of the Convex component. Amended 2026-11-14 (gate_policies): from #692 (gate_verbs_plain, 2026-11-13) until this branch the bastion stored any next revision of the gate row, with no policy (its checks were thought unable to fail, true of the honest device, not of a script in the page calling the store directly); it now applies the one policy the ask names in `options.policies` (`replace_passphrase`, `add_passkey`, `revoke_passkey`; `helpers/policies.ts`, listed in `notes/storage-policies.md`) inside the database, over the rows fetched in the same step that stores the record, and answers a put a policy refuses `gate_issue`:
  the record keeps the stored `registered_at` and every wayin but its policy's own, `add_passkey` and `revoke_passkey` store only where `passkey0` is absent or present, and `replace_passphrase` demands that the ask's expected `main` wayin is the stored one (a caller can copy it, so it holds little now). It checks no proof, and no policy checks that a new wayin opens, so a caller holding the host's session can still replace `main` with a wayin that opens nothing or add a `passkey0` that opens nothing; neither does it check an unlock's, a `del_bank`'s or a `del_vault`'s.
  Nothing beyond those two boundaries was added by the move to one gate per bank.

* 2026-11-13 (bank_docs, branch `20261112-bank_docs`, sprint bank_world): **Records written by the per-vault design are not read; IndexedDB databases are named with a `safebyok` prefix.**
  Before 1.0.0 there is no migration: old vault rows with wayins, old leases and old IndexedDB databases fail safe, read as absent or damaged, or are never opened. IndexedDB databases are now named
  `safebyok:<store>-v...`, or `safebyok-<dbName>:<store>-v...` with a `dbName`, so the new code never opens an old database.

* 2026-11-11 (vaultdb_asks, package `safebyok`): **A vaultDB answer's `ask`, and a vaultDB refusal's `meta.ask`, never carry a record's payload.**
  Every vaultDB answer (`GoodAnswer`, `BadAnswer`, `storage/vault-db.ts`) and every vaultDB refusal's `meta` (`RefusalMeta`, `refusals/errors.ts`) carries `ask: LoggableAsk`, where they carried `req_params: ReqParams`
  (`ReqParams`, `reqParams`, `requestParams` and `reqParamsOf` no longer exist). `loggableAsk` (`shapes/shapes-storage.ts`) is where this is kept: an `objStrip` of optional fields, `op`, `applabel`, `user_id`, `vaultlabel`, `boxlabel`,
  `vault_tok`, `ifAbsent`, `ifPresent` and `gateVerb`, and `expected` and `record`, each cut by a nested stripping object to `revision_tok`, `revision_seq`, `am`, `vault_tok` and `box_tok`. A record's gate and wayins,
  `box_key_wrapped`, `whisper_ciphered` and sidecar are stripped, so they reach neither an answer nor a refusal through `ask`; what does carry them (`world`, `dbhas`) is as before.
  `AdapterVaultDB` makes the `ask` of each answer by `loggableAsk.parse` of the checked ask; a refusal made from a throw (`refusalOf`) uses `loggableAsk.safeParse` and carries `ask: {}` when that fails, since an ask
  that failed its check has no metadata to trust. Over GraphQL the answer's `ask` is the typed `SafebyokAsk` and `SafebyokAskRow` (`safebyok-graphql/src/vault-schema.ts`), where it was `SafebyokReqParams`; the
  browser client drops `__typename` on `ask`, `ask.expected` and `ask.record` (`askOf`), and the core's wire check is `crossedAsk` (`shapes/shapes-answers.ts`), which replaced `crossedReqParams`.

* 2026-11-11 (vaultdb_classifier, PR #639, package `safebyok`): **A box call's answer that carries the vault's row as its `world` can vacate the Vault of an ended life.**
  When the answer to a box get, put, del or listing, or a watch notice, carries the vault's row as its `world`, `Vault.receiveWorld` (`models/vault.ts`) hands that row to the bank's vault listing
  (`Listing.deliverRecord`, `models/listing.ts`; amended 2026-11-12 (vaultdb_asks): it was `Listing.receiveRow`), which treats it as it treats any vault row (`notes/deliver-contract.md`, row W2). A newer row of another life (another `vault_tok`: the vault was deleted,
  or deleted and made anew, on another device) vacates the Vault of the ended life at once, which disables and locks it and empties its box listing, and lists a new Vault in its place: one that reads as deleted
  for a tombstone, or a new locked vault for a live row. So an unlocked Vault of an ended life no longer stays unlocked until the vault listing next fetches its own row. The caller hears the answer's own
  refusal (`absent_vault` or `vault_reborn`); before, the Vault refused the row with `record_conflict` and stayed as it was. An older row is dropped; a newer row of the same life is adopted as before, and a
  `gate` changed elsewhere arrives with it. The choosing is the vault listing's existing selection (`VaultListing.fateOver`; amended 2026-11-12 (vaultdb_asks): `VaultListing.slotStepOf`, answering `'receive'`, `'keep'` or `'remake'`,
  and `Listing.deliver` now plans from the answer's act first and then carries the plan out); no state, lock, retry or guard was added.
  Where no vault row is stored at all, the answer's `world` is the sentinel row, which is older than any row held and is dropped silently; `notes/deliver-contract.md` (N2, W1) says that finding should be
  told to the host as bad news, and that is not built.

* 2026-11-11 (vaultdb_classifier, package `safebyok`): **A gate verb's tests are made over the vault row the adapter fetched in the step that stores the record.**
  `replacePassphrase`, `addPasskey` and `revokePasskey` are each a vault put that names its verb (`gateVerb` on the ask); the vaultDB no longer reads the vault row beforehand and tests the record against that earlier read.
  The verb's tests (the record keeps the stored `registered_at`, moves `gate_epoch` up by exactly one, and leaves the other wayin as stored; a passkey is added only where none is stored) are made by the classifier
  (`classifyStoredVault`, `storage/classifier.ts`; amended 2026-11-11 (vaultdb_asks): `classifyVault` when this was written) over the row the adapter fetched in the same atomic step that stores the record. A record that fails them is refused `gate_issue` and nothing is stored.
  In `safebyok-postgres` that step is two calls with no transaction: the vault row is fetched and classified, then `safebyok_revise_vault` stores the record only where the stored row still has the expected
  `revision_tok`, `am`, `vault_tok` and the `revision_seq` one below the record's, so the row the tests ran over is the row replaced, or nothing is stored.
  Every ask is checked in `AdapterVaultDB` before an adapter is called, and an adapter is handed the checked ask.
  Amended 2026-11-13 (bank_docs, sprint bank_world): the gate is one row per bank in the bankDB, not a part of a vault row, and a gate change is a `putGate` over the bank's one gate row, `maingate`; no vault row has a gate, and there is no `gate_epoch`. Amended 2026-11-14 (gate_policies): a gate change is one bankDB verb, `putGate`, whose ask names one policy in `options.policies`; from #692 (gate_verbs_plain, 2026-11-13) until this branch `putGate` had no policy and stored any next revision of the gate row, and `GateActOfForVerb` no longer exists. The policies are plain functions in `helpers/policies.ts`, listed in `notes/storage-policies.md`:
  the record keeps the stored `registered_at` and every wayin but its verb's own (`main` for `replace_passphrase`, `passkey0` for the passkey policies); `add_passkey` stores only where no `passkey0` is stored, and `revoke_passkey` only where one is; `replace_passphrase` also demands that the ask's expected `main` wayin is the stored one (a caller can copy it, so it holds little now).
  A put a policy refuses answers `gate_issue` and stores nothing; `AdapterBankDB.demandPolicies` applies them on the gate row fetched in the step that stores the record. In `safebyok-postgres` `safebyok_put_gate` holds the same policies as the conditions of the one statement that stores the record, so the step is one call, not two;
  Convex's `putGate` mutation applies them on the gate row it read in the same mutation. No policy checks that a new wayin opens, and the bastion checks no proof. The vaultDB of this entry is the bankDB, and the policies' tests are made over the gate row; see the 2026-11-13 entry on the gate.

* 2026-11-11 (vaultdb_classifier, package `safebyok-postgres`): **`safebyok-postgres` writes vault and box rows through stored functions its setup SQL creates, run as the calling role.**
  `VaultFunctionsSql` (`packages/safebyok-postgres/src/vault-functions.ts`, shipped as `vault-functions.sql`) creates six functions: `safebyok_record`, `safebyok_tell`, `safebyok_birth_vault`,
  `safebyok_revise_vault`, `safebyok_birth_box` and `safebyok_revise_box`. None is `SECURITY DEFINER`: each is `SECURITY INVOKER`, Postgres's default, so it runs with the privileges of the role
  that calls it, and the tables' row-level security (on, with no policy) still decides which rows that role reaches. None sets a `search_path`; each names its tables unqualified. The setup SQL ends with
  `REVOKE ALL ON FUNCTION ... FROM PUBLIC` for each of the six, since Postgres grants EXECUTE to PUBLIC by default and a hosted Postgres that serves functions over an HTTP data API
  (Supabase's) would otherwise offer them to its anonymous and authenticated roles; the role that owns them, the one the host's server connects as, keeps EXECUTE.
  The four write functions take the record to store and the row the caller expects, each as jsonb (`new_record`, `expected_row`), and the two box functions also take the cap on live boxes as an integer; they build no SQL from them: none of the six contains dynamic SQL (`EXECUTE`).
  The two birth functions take `expected_row` and read nothing of it. amended 2026-11-11 (vaultdb_classifier): `safebyok_revise_vault` and `safebyok_revise_box` test the life token of the stored row against the row expected
  (`vault_tok` for a vault, `box_tok` for a box), beside `revision_tok`, `am` and `revision_seq`. Before this, a vault record that cited the stored `revision_tok` under another `vault_tok` would have been stored,
  and the box rows of the vault's old life swept with it; now nothing is stored.
  amended 2026-11-11 (vaultdb_classifier): the caller no longer supplies a channel or a notice. Each write function calls `safebyok_tell(vault, box)` once it has stored a record, in the same transaction,
  and `safebyok_tell` builds the notice from the row just stored and sends it with `pg_notify` on the channel `safebyok_<user_id>`. A vault's notice carries the vault row; a box's carries the box row
  and, new in this amendment, its vault row, which includes the `gate` (wrapped keys and key-derivation parameters, no plaintext secret). A notice of 8000 bytes or more sheds the vault row first and then every row,
  leaving only the address, `at`. A notification is not protected by row-level security, and in Postgres `LISTEN` needs no privilege: any role able to connect to the database may listen on a user's channel
  and read what a notification carries (see the 2026-10-15 entry and the package README). That is only what the tables hold, ciphertext and wrapped keys. Before this amendment a vault's notification
  already carried the vault row and a box's already carried the box row; what is new is that the vault row also goes out with each box write.
  amended 2026-11-11 (vaultdb_classifier): `safebyok_revise_vault` and `safebyok_revise_box` store nothing over a stored row whose `fmt` differs from the record's, and the two box functions store nothing
  under a vault row whose `fmt` is not 6001. Otherwise the functions do not judge the content of the stored row: a put or del that cites the exact revision of a row garbled deeper than the table checks
  (next) reach would be stored over it. The core's classifier refuses such a row on every read.
  amended 2026-11-11 (vaultdb_classifier): the two tables in `vault-tables.sql` now have CHECK constraints. They hold `am` to 'a' or 'x'; a live row to having the columns a tombstone lacks (a vault's `gate`;
  a box's `sidecar`, `box_key_wrapped`, `whisper_ciphered`) and a tombstone to lacking them; and each `jsonb` field to its outline (the gate's `gate_epoch` a number, `passphrase_wayin` an object,
  `passkey_wayin` an object or null; each ciphered field an object with two strings). They do not judge `fmt`, and they do not look inside a wayin, so a row garbled deeper than the outline can still be stored.
  Every secret field the functions handle is ciphertext as stored; they log nothing and raise nothing that quotes a value.
  Amended 2026-11-13 (bank_docs, sprint bank_world): the setup SQL is `BankFunctionsSql` (`packages/safebyok-postgres/src/bank-functions.ts`, shipped as `bank-functions.sql`, over `bank-tables.sql`) and creates nine functions: `safebyok_record`, `safebyok_tell`,
  `safebyok_birth_bank`, `safebyok_revise_bank`, `safebyok_put_gate`, `safebyok_birth_vault`, `safebyok_revise_vault`, `safebyok_birth_box` and `safebyok_revise_box`. They run with the caller's privileges, and each is `REVOKE ALL ... FROM PUBLIC`.
  A notice carries the stored row and the row above it (a gate or vault row's bank row, a box row's vault row). A vault row holds no wayins, so a vault's notice, and a box's with its vault row, hold no wrapped key; a gate row's notice carries its wayins,
  the wrapped bankKey and the key-derivation parameters, to any role that can `LISTEN` on `safebyok_<user_id>`. The rows a `safebyok_revise_bank` or `safebyok_revise_vault` tombstone deletes with it are not told of.
  A gate, vault or box write reads the row above it without a lock (the 2026-11-13 entry on deleting a vault).

* 2026-11-10 (old_gaps, branch `20261109-old_gaps`): **Five possibilities whose pinning tests were deleted, on the Coach's ruling, as paranoia.**
  (1) A VaultDB that answers a rebirth with the buried record's `registered_at`, as a database default might keep it, is adopted quietly, and the box's `registered_at` follows it.
  (2) A crypto failure in `buildLease` during a gate change rejects, with the row stored and the vault on its new gate under the lease it held.
  (3) A tombstone crossing the making of a gate change's new lease refuses as the lease attaches, and leaves no row.
  (4) A tombstone crossing a birth's lease refuses as the lease attaches, and leaves no row.
  (5) A sweep crossing a birth's lease refuses at `demandAttachable`, with the row stored and no lease cached.

* 2026-11-10 (gate_mint, branch `20261110-gate_mint`): **The device, not the storage adapter, mints the revision of `replacePassphrase`, `addPasskey` and `revokePasskey`.**
  `VaultListing` builds the whole next `VaultRecord` (a new `revision_tok`, `revision_seq` one up, `written_at` from the device clock, `gate_epoch` one up, the wayin laid on)
  and sends it with `{ prior }`. `AdapterVaultDB` writes that record after checking only that it parses, its `revision_seq` is next after `prior`, the stored row is live in this life
  at `prior` with `registered_at` unchanged, `gate_epoch` is one up from stored, and only that verb's wayin moved. So a device can choose the `revision_tok` and `written_at`
  of a gate-moving write, as it already can for a put; storage no longer stamps them. Separately, `Listing.deliver` now refuses a good storage answer whose scope, life or
  revision differs from what was sent. A declined put and a `del` over a tombstone answer what storage has, and `deliver` pins only the scope; `revokePasskey` over a vault
  with no passkey answers the stored row and pins only the scope.
  Amended 2026-11-12 (vaultdb_asks): `Listing.deliver` now plans first, from the act alone (the `RowOfAct` table, `models/listing.ts`), and `#carryOut` then acts on the plan; `#deliverGood` and the
  `isScopePinned` option are gone. A `stored` act (`born`, `reborn`, `replaced`, `deleted`, `added`, `revoked`) must carry the record sent, at its revision, or `deliver` refuses `storage_issue`; a `found`
  act (`gotlive`, `gotgone`, `passed`) or a refusal's `dbhas` row need only be of the scope sent. So the put that passes (act `passed`, `ifPresent: 'get'`; "a declined put" above) and a `del` over a tombstone
  (act `dubdel`) pin only the scope because of their acts. `revokePasskey` over a vault with no passkey wayin now answers `passed`, with the row as stored, where it answered `revoked`, and pins only the
  scope for the same reason, not because of an option.
  Amended 2026-11-10 (gate_mint): **`putVault` replaces a live vault row, gate included, without the gate verbs' checks.** `VaultDB.putVault` takes the same `PutOpts` as `putBox`
  (`ifPresent` 'repl' by default, 'fail' or 'get'; it once refused 'repl', so that a live vault row moved only by a gate verb). A host calling `putVault(record, { prior })` directly
  over a live vault at `prior` replaces its gate, `gate_epoch`, `registered_at` and wayins with any that parse, but not its `vault_tok`: `isVaultPutAllowed` refuses a live row of another
  life as `camped`, writing nothing (`isBoxPutAllowed` likewise by `box_tok`), so a new life is born only over a tombstone or nothing. Otherwise only the `prior` revision check applies, and a
  stale `prior` answers `stale_write`. The gate verbs run the checks above and then put through `putVault` with `{ prior, ifAbsent: 'fail', ifPresent: 'repl' }`, which they supply themselves
  (`gateVerbOpts` and `delOpts` refuse an offered `ifAbsent` or `ifPresent` as `bad_option`); the device's own code (`VaultListing`) changes the gate only through them.
  The host is outside the threat model (it can already delete its user's vault) and the vaultDB holds only ciphertext.
  Amended 2026-11-13 (bank_docs, sprint bank_world): a gate is the bank's, built by `GateListing` (`models/gate-listing.ts`: the next `GateRecord` by `SX.nextRevisionOf`, the verb's wayin laid on) and sent with `putGate` and its verb; the policy is in the
  2026-11-11 entry above, as amended. A vault row has no gate, so `putVault` replacing a gate no longer applies: besides `buildBank`, which stores the first gate with the bank row, `putGate` is the one verb that stores a gate row. A gate change moves the bank's one gate row (`GateRecord`, fmt 4001), not a `VaultRecord`, and `VaultRecord` (fmt 6003) holds no wayin; see the 2026-11-13 entry on the gate.

* 2026-11-09 (react_forms, branch `20261109-react_forms`): **`safebyok-react` hands a passkey answer to `gating.attempt` at once, whether or not the dialog or button is shown.**
  `PasskeyUnlockButton` (`components/passkey-unlock-button.tsx`) and the add-passkey modal (`modals/add-passkey-modal.tsx`) no longer zero, untried, an answer (`prfBytes`)
  that comes back while a React `<Activity>` or Suspense boundary hides them; the code that did so (`useWhenShown`, `when-shown.ts`) is removed. The Coach's rule: a valid request goes through if it was authorized at the start of its critical
  section, and the user's press and completed passkey prompt are that authorization; a host that wants it stopped calls `gating.dismiss()`. So a vault can unlock while its
  dialog is hidden. The answer stays single-use: `attemptOnce` (`helpers/passkey.ts`) zeroes it after its one attempt, and `gating.attempt` zeroes one it refuses at the door.
* 2026-11-08 (gating_snapshot, branch `20261108-gating_snapshot`): **`BankSnapshot` carries `openGating: AnyGating | null`, the live `Gating` object the bank holds open,
  so any subscriber to a frozen snapshot is handed it and can call `gating.attempt` and `gating.decline`.** In `packages/safebyok/src/models/bank.ts`, the field is the
  bank's `VaultListing.#openGating`; a host's `requestCleartext` was already handed this same object. A `Gating` (`models/gating.ts`) holds no cleartext between attempts:
  cleartexts are arguments, spent or zeroed by `spendCleartexts`, and its `toJSON` serializes only its scope and kind. `requestCleartext` is now optional: with none,
  a launch (`Gating.launchOn`, `Gating.launchBirth`) calls no host function, and the gating waits in the snapshot until someone calls `attempt` or `decline`.
* 2026-11-08 (bank_disable, branch `20261108-bank_disable`): **`bank.vacate()` disables the bank, then forgets every lease row of the bank's applabel
  and user_id; it drops no IndexedDB database.** In `packages/safebyok/src/models/bank.ts`, `vacate()` first disables the bank, synchronously:
  `bank.isEnabled` is false for good, every `hello`, `ensureVault` or `vaultAt` refuses `disabled` from that instant, and the snapshot reads `refused`
  with the cause. A disabled bank calls none of the host's functions (`onPanic` (amended 2026-11-08 (lifecycle_callback): now `onLifecycle`, see the last amendment of this entry), `onBadNews`, `requestCleartext`): a panic goes to the platform
  (`DefaultOnPanic`), news to the bank's logger (`DefaultOnBadNews`), and a request for the passphrase is declined with no dialog (amended 2026-11-08 (review_fixes): a panic
  past the disable only reports its refusal to the platform, not through `DefaultOnPanic`; and `Bank.askUser` is plain `guardRequestCleartext(requestCleartext)` with no
  switch, a disabled bank asking no one by construction, see the amendment below). The one exception is
  the bank's own forget: `vacate()` then forgets every cached lease row of the bank on the deviceDB, listed or not, and that forget alone holds the
  host's `onPanic` (guarded) and `onBadNews`, taken at the vacate; a refused `tryForget` reaches the host's `onPanic` and a refused `tryListLeases`
  reaches the host's `onBadNews`. Each listed vault's own lease forget, started by the same vacate, reports a refusal to `DefaultOnPanic`, not the
  host (amended 2026-11-08 (review_fixes): it reports to the platform alone, as the bank is disabled by then): the bank's forget covers the same row, so a row a vault failed to forget is listed and retried by the bank's forget, whose failure does reach
  the host. `vacate()` returns the forget's promise, which settles when it is done and never rejects; a repeat returns the first vacate's promise, and a
  vacate after a sweep still forgets, as sign-out may come after the page's cleanup. Not done: dropping the deviceDB's databases (`IdbDeviceDB` keeps one
  database each for leases and bank rows, holding every app's and user's rows on the origin, and a pluggable deviceDB has none to drop); and forgetting
  this bank's own `{ applabel, user_id, device_id }` row, so the same user's next sign-in on this device gets the same `device_id` (amended 2026-11-08 (bank_followups): done, see
  the amendment at the end of this entry; the React provider's cached `device_id` is not part of it). Known race: an unlock in flight when `vacate()` runs can cache its lease
  after the forget, and that lease stays until the next vacate.
  amended 2026-11-08 (vacate_first): the order was reversed by the Coach's ruling. It read: `vacate()` let the vault listing go, so calls refused
  `disabled`, then forgotten the bank's lease rows with the host's `onPanic` and `onBadNews` live, and only then disabled the bank, so `isEnabled` stayed
  true through the forget and a vault's own lease forget could reach the host. Now the bank disables first and there is no window where it reads enabled
  while its calls refuse, and the host's handlers are live for the bank's forget alone, as above.
  amended 2026-11-08 (bank_disable): a vaultDB refusal of kind `identity_revoked` is now a panic, not bad news. Where a listing (the bank's list of
  vaults, or a vault's list of boxes) meets it, it calls the bank's panic, which reaches the host's `onPanic` with `{ refusal, bank }`, and the caller
  still receives the refusal; before, it went to `onBadNews` and the bank vacated itself unconditionally. `DefaultOnPanic` (the handler used when the
  host gives none) reports the refusal to the platform and, on `identity_revoked`, calls `bank.vacate({ cause: refusal })` (amended 2026-11-08 (review_fixes): if/else, never both: it reports to the platform, then on `identity_revoked` vacates the bank, otherwise vacates the vault the panic names, if one), the same vacate as sign-out;
  the bank's snapshot then reads stage `refused` with that refusal as `err`. A host that supplies its own `onPanic` decides for itself: the vacate on
  revocation happens only if it calls `DefaultOnPanic(panic)` from its handler, which the README shows (amended 2026-11-08 (lifecycle_callback): no longer so; the core vacates the bank on `identity_revoked` whatever the host gave, and `onPanic` and `DefaultOnPanic` are gone, see the last amendment of this entry). This is a deliberate trust in the host (the host
  is not our threat model), and the safe behaviour is the default; a host `onPanic` that swallows the panic leaves a revoked user's cached leases on the
  device until something else vacates or locks. `bank.vacate` memoizes its promise, so a burst of panics vacates once and lists the cached leases once:
  a panic raised by the bank's own forget reaches the host's `onPanic`, and every other panic after the vacate began goes to `DefaultOnPanic`, whose
  repeat vacate returns the first one's promise (amended 2026-11-08 (vacate_first): it read that panics during the scrub reached the host and the
  bank disabled only after it; amended 2026-11-08 (review_fixes): every other panic past the disable now only reports its refusal to the platform, so
  none starts a second vacate). `DefaultOnPanic` does not await the bank's vacate, because a panic raised from the vacate's own forget would otherwise
  wait on itself (amended 2026-11-08 (review_fixes): the scrub itself now calls the host's `onPanic` with `void` and does not await it, so a host
  `onPanic` that awaits `bank.vacate()` cannot deadlock against the scrub).
  amended 2026-11-08 (review_fixes): a listing answered after the bank is swept or vacated refuses `disabled` before it can panic.
  `VaultListing.list` (`models/vault-listing.ts`) and `BoxListing.list` (`models/box-listing.ts`) call `demandEnabled()` again after their storage
  await, as `Listing.deliver` (`models/listing.ts`) already did at its start. Before, a `tryListVaults` or `tryListBoxes` in flight across a sweep
  that answered `identity_revoked` called `panicIfRevoked` on the disabled listing; the panic went to `DefaultOnPanic`, whose `bank.vacate` scrub
  then called the host's own `onPanic` and `onBadNews` from a bank the host had already let go, possibly with the next user signed in. That path is
  closed. A rule that the scrub holds the host's handlers only if the bank was enabled when the vacate began was considered and not adopted: the
  Coach preferred closing the path to adding logic. Also, the bank's panic is no longer a public member (`bank.panic` and `vault.panic` are gone):
  `Bank.#panic` is handed as a friend to the vault listing in `ListingOpts.panic` (checked by `VX.bankPanic`, the bank's `isGuarded` brand), and on
  to each `Vault` (the constructor's fourth argument) and each box listing (bound with its vault in `VaultListing.boxListingOf`), so no host code
  can make the bank call its `onPanic`.
  amended 2026-11-08 (review_fixes): the disabled bank's handlers and the `askUser` switch. Past the disable, a panic goes to a handler that only reports its
  refusal to the platform (`reportToPlatform`) and bad news goes to `DefaultOnBadNews` (the bank's logger); `DefaultOnPanic` is no longer reached from a disabled
  bank, so no panic can start a second vacate, or a scrub on a swept bank. `Bank.askUser` was a second branded wrap that called the host's dialog while the bank
  was enabled and answered true without calling the host once disabled; it is now `guardRequestCleartext(requestCleartext)` alone. A disabled bank still asks no
  one, by construction: every launch (`Gating.launchOn`, `Gating.launchBirth`) follows, in the same tick, a check that its vault or vault listing is enabled, and a sweep or a vacate disables both
  synchronously before it returns. The vacate's scrub is the only thing past the disable that reaches the host's handlers: it tells the host's `onPanic` of a
  lease it cannot forget and `onBadNews` of a refused listing. `autolock` picks its handlers after its await, so an autolock whose lease listing is refused after a
  sweep or vacate tells the bank's logger, not the host's `onBadNews`. A box listing's `identity_revoked` panic names no vault (`{ refusal, bank }`), as a
  revocation concerns the user.
  amended 2026-11-08 (bank_followups): three changes, each to a sentence above.
  (1) The vacate's scrub also forgets this bank's own row in the deviceDB, `{ applabel, user_id, device_id }`, no secret, after it forgets the leases (`DeviceDB.forgetBank(scope)` /
  `tryForgetBank`, the `doForgetBank` hook of `MemoryDeviceDB` and `IdbDeviceDB`), whether or not the lease listing was refused. The next `ensureCachedBank` for that scope mints a fresh
  `device_id`, so a device after sign-out is not linkable to its earlier wayins by `device_id`; a vault of that user and device built before the vacate still carries the old one in
  the clear. A refused forget reaches the host's `onPanic` as a refused lease forget does (the scrub's only other reach into the host's handlers), and a store's throw is replaced at
  `storeFailed` like every `DeviceDB` verb's. `vacate` stays synchronous and disables first. The known race is unchanged: an unlock in flight can still cache a lease after the forget, and
  a `device_id` minted by an `ensureCachedBank` in flight across the vacate is not forgotten.
  (2) `DefaultOnPanic` and a disabled bank's panic handler now also log each panic, `bank.logger.error(refusal.message, { call: 'Bank.onPanic', refusalkind })`, beside `reportError` to the
  platform, so that a platform with no `reportError` hears of it. The log carries the refusal's message and kind only, never its `cause` (a test checks that a `cause` carrying a passphrase
  is not logged); the logger is the host's, so the message goes wherever the host sends it.
  (3) `bank.tellBadNews`, `vault.tellBadNews` and `bank.askUser` are no longer public members, as `bank.panic` was not. The bank hands its vault listing a `BankFriend`
  `{ panic, tellBadNews, askUser }`, each function branded by `brandGuarded` and checked by `isGuarded` (`VX.bankFriend`), replacing `ListingOpts.panic` and its `VX.bankPanic`; the listing holds
  it in a TypeScript-`protected` field (reachable at runtime, as `vaultDB` and the panic were), hands it to each `Vault` (a `#private` field) and each box listing, and a gating gets `askUser` from its launcher (`Gating.launchOn`, `Gating.launchBirth`; checked as guarded by `VX.listingOpts` when the vault listing is built, by `VX.bankFriend` in the `Vault` constructor, and (amended 2026-11-11 (gating_reform)) by `GX.gatingLaunchOnArgs` and `GX.gatingLaunchBirthArgs` at each launch). The brand is a tripwire, as above, not a lock: a host holding a vault listing can still reach the friend at runtime and so make the bank run its `onBadNews`
  or ask the user for the passphrase through the host's own `requestCleartext`. The guard that runs a host's `onBadNews` and sends its throw or rejection to the platform is now the exported
  `tellBadNewsTo(onBadNews, bank, badnews)`, which validates its input. safebyok-react's provider hands descendants a `tellBadNews` bound to the bank and the host's latest `onBadNews`, and
  it does nothing once `bank.isEnabled` is false, so a descendant of a vacated bank reaches neither the host's `onBadNews` nor the bank's logger through it.
  amended 2026-11-08 (lifecycle_callback, branch `20261108-lifecycle_callback`): `onLifecycle` replaces `onPanic`, and the core vacates the bank on a revoked identity whatever the host gave.
  (1) The vacate on `identity_revoked` is a guarantee, no longer an overridable default. `onPanic`, `PanicHandler`, `Panic`, `DefaultOnPanic` and `guardOnPanic` are gone. The bank's private `panic` friend
  (in `BankFriend`, reached from `Listing.panicIfRevoked`) calls `bank.vacate({ cause })` synchronously, at the moment `DefaultOnPanic` did; a host with its own handler, which before kept a revoked bank
  alive, can no longer. A vacate still memoizes, so a burst of revocations vacates once.
  (2) The host's `onLifecycle` is wrapped once, in `Bank`'s constructor, by `guardOnLifecycle` (validated as a function; its throw or rejection goes to the platform), and hears a `BankEvent`, each with the live `Bank`:
  `lease_revoke_failed` (a refusal, the vault or null, and `where`: lock, tombstone, vacate or outdated), `vacated` (`cause`, and the count `unrevoked`), or `helloed` (the `Outcome<void>` of `bank.hello` or
  `vault.hello`, and the vault or null). It carries no secret material: the refusals are VaultErrors whose device-store causes are already replaced by `storeFailed`, and neither Bank nor Vault hands out a key.
  (3) The four sites that met a refused lease forget are one `lease_revoke_failed` event, and the default decides severity: `DefaultOnLifecycle` logs a lock's or a vacate's refused forget at error, reports it to the platform
  and vacates the vault (as `DefaultOnPanic` did), and warns through the logger of a tombstone's or an outdated row's, as before. The outdated-row forget in `Lease.buildFromCache` (`forgetOutdated`) tells a new
  `LeaseFriend.tellUnerased` instead of writing to the logger itself.
  (4) Handlers are heard while the bank is enabled, and after a sweep or a vacate only from the vacate's own scrub, which tells `lease_revoke_failed` per refused row and then `vacated` once it settles, neither awaited,
  so a host handler that awaits `bank.vacate()` cannot deadlock. A disabled bank routes every other event to `DefaultOnLifecycle`, whose only action, a vault's vacate, is a no-op on a vault already let go.
  A bank row the scrub cannot forget is now told as bad news (`onBadNews`), not as a panic (it replaces the bank_followups sentence that sent a refused forget to `onPanic`). Where this entry says a disabled
  bank's panic goes to a handler that only reports to the platform, or that `DefaultOnPanic` logs each panic, read `DefaultOnLifecycle`, whose error log is `{ call: 'Bank.onLifecycle', refusalkind }` (amended 2026-11-12 (vaultdb_asks): `{ oplabel: 'Bank.onLifecycle', refusalkind }`; the logger's story names its operation as `oplabel`) with the message only.
  (5) `BankFriend` gains `announce`, branded by `brandGuarded` and checked by `isGuarded` like `panic`, `tellBadNews` and `askUser`; it is protected in TypeScript only, on `Listing.bankFriend`, as the others are,
  so a host holding a vault listing can reach it at runtime and make the bank tell its `onLifecycle` an event the bank did not see.
  Amended 2026-11-13 (bank_docs, sprint bank_world): sign-out is `device.vacate()`, which forgets every cached lease of the bank scope (`{ user_id, banklabel }`) and the device row; see the 2026-11-13 entry on the lease. A failed forget in `bank.lock()` is announced as `lease_revoke_failed`, and the default lifecycle handler vacates the whole device.

* 2026-11-07 (devicedb_idb, sprint devicedb_idb, thread 7, at the Coach's direction, branch `20261107-brands`): **Every brand in the core is a `Symbol.for('@safebyok/<name>')` key that
  anyone may wear, and `isVaultError` now recognises a `VaultError` of another copy of safebyok by its brand.** In `packages/safebyok/src/helpers/consts.ts`, a brand is
  attached by a class getter or by `brand(obj, Brand, val = true)` (non-enumerable, non-writable, non-configurable) and read through `brandOf(val, Brand)` or a guard built on it
  (`isVaultDB`, `isDeviceDB`, `isGuarded`, `isVaultError`, `isWhisperedBag`). `IsGuarded` is `Symbol.for('@safebyok/guarded')`, no longer module-private, and `NOVEL`
  (`models/proving.ts`) is `Symbol.for('@safebyok/novel')`; `IsGuarded` is a tripwire in the bank's world shapes (`shapes-vaultish.ts`, `shapes-gateish.ts`), not a lock, since `Bank`'s
  constructor wraps every host function unconditionally, so a forged brand changes nothing a host could not already do. `isVaultError` (`refusals/errors.ts`) no longer tests
  `instanceof VaultError`: it reads `brandOf(err, IsVaultError) === true` (a getter on `VaultError`) plus the `refusalkind` check, so a `VaultError` from a second copy (ESM beside CJS, or one an
  adapter bundles) is told as one, while one rebuilt from JSON or `structuredClone` still is not. The sites that pass a host function's throw through when `isVaultError` is true
  (`passphrase-strength.ts`'s guard, `guardKeyDeriver`'s load in `proving.ts`, `checkedCleartexts` in `gating.ts`) would pass a forged object carrying the brand. The Whispered bags
  (`ENCRYPTED`, `LOCKED`, `VEILED`) stay own, enumerable `Symbol.for('@safebyok/whispered')` keys on frozen literals, so a spread copy still carries the mark to the put that refuses it.
  Models are told by `hasModelkind` (a `modelkind` getter), not `instanceof`, in `gate.ts`'s Wayin check and `buildWayin`'s source check in `proving.ts`; a non-Proving that passed fails at
  the private `#unwrapVaultKey` with a `TypeError`. The logger's `WeakSet`/`WeakMap` guard (`helpers/logger.ts`) is unchanged.

* 2026-11-07 (devicedb_idb, sprint devicedb_idb, thread 2, branch `20261107-idb_devicedb`): **`IdbDeviceDB` keeps each lease row in IndexedDB with
  its `lease_key` a non-extractable CryptoKey held by structured clone, and deletes every older device database unread.** In
  `packages/safebyok/src/storage/idb-device-db.ts` (exported from `safebyok/browser`), the database `${dbName}:device-v1` has one object store keyed
  `[applabel, user_id, vaultlabel]`. The row holds the vaultKey only as `vault_key_lease_wrapped` under `lease_key`, which is never exported as bytes,
  so same-origin script can read the row and use the handle to `unwrapKey`, as with the earlier store. Each call is one transaction; `forget` reads
  the row and deletes it in one readwrite transaction only when its `vault_tok` matches. On its first call the store deletes `${dbName}:device_db` and
  every `${dbName}:device-v<N>` below the current version without reading them; a tab of an older build holding one open blocks that delete
  until it closes (`notes/wontfix.md`). A lease row that fails its check is neither listed nor forgotten (`notes/wontfix.md`);
  `DeviceDB.listRawLeases()` returns every row unchecked.
  Amended 2026-11-13 (bank_docs, sprint bank_world): the row is the bank's one lease, keyed `[user_id, banklabel]`, `fmt` 7003, and holds the bankKey as `bank_key_lease_wrapped` under `lease_key`; `forget` deletes it only where its `bank_tok` matches.
  The databases are named `safebyok:<store>-v…`, or `safebyok-<dbName>:<store>-v…` with a `dbName`. The `${dbName}:device-v1` database named here is never opened; see the 2026-11-13 entries on the lease and on stored records.

* 2026-11-07 (the Coach, branch `20261104-newdesign_plan`; a proposal to seal each revision's prior `revision_seq` and a hash of its ciphertext inside the
  encrypted value, so devices could check a chain, was declined): **the new core detects storage that rolls a record back only within one session,
  and does not chain a revision to its prior.** In `packages/safebyok/src/models/storable.ts`, `cmpRevisions` compares a fetched row against the revision the
  instance holds: a lower `revision_seq` is policy `older` and is ignored, and the same seq under another `revision_tok` throws `oneRevisionTwoToks`. The
  device record (`deviceRecord`, `shapes/shapes-storage.ts`) holds only applabel, user_id and device_id, no watermark, so after a reload an older copy is
  taken as found. The Coach: there is no certainty the device is right and the server wrong, or the reverse; a device that writes on top of a row saw a
  working state, storage saw one, and a record that deciphers was sealed by a device holding a working key. What holds: a box's AES-GCM context
  (`boxStampOf`, `models/box.ts`) binds its sparse fields, `revision_tok` and `revision_seq` among them, so storage can replay a whole old row but cannot
  pass an old ciphertext off under a new revision. The matching entry is the last in `notes/wontfix.md`, "storage that rolls a record back".

* 2026-11-05 (whisper_fields, branch `20261105-whisper_fields`; amended 2026-11-06 (whisper_fields)): **`BoxFields.of(box).bind(path)` writes a whisper leaf's plaintext straight to a
  DOM element's `value`, and the lock clears the screen, not the memory.** In `packages/safebyok/src/dom/box-fields.ts` (the `safebyok/dom` entry; amended 2026-11-06 (whisper_fields): named `box.field(path)`, in `src/models/box.ts`, when this was written), the plaintext
  reaches no prop or state of the host's, so it is in the DOM and on the screen and not in React's dev tools: a small improvement over a value
  held in app state, not a protection, as any script on the page can read `el.value`. While the whisper is hidden (vault locked, or box veiled)
  the element is blank (amended 2026-11-06 (whisper_fields): the masks, `box.whisperMasked` and `box.field`'s `whenLocked`, were cut, so a blank is all a hidden field shows), and the library never reads the element back while hidden, so a blank cannot be saved
  through a field. The plaintext stays in the box's private `#exposed` through a lock, edits included, which are read from the element on the
  way into hiding. The exposure lasts as long as the fields: when the last unbinds, the box calls `unexpose()` and the element is blanked as
  it unbinds; an `expose` in flight at that moment leaves the whisper exposed (a row in `notes/wontfix.md`). `box.patchWhisper` works behind a
  veil (amended 2026-11-06 (whisper_fields): and while the vault is locked, as it shows and stores nothing), so a host's form that sends the blank it reads to `patchWhisper` while veiled or locked makes the blank the value, and `putExposed` stores it once the vault is unlocked.
  The README's recipe makes the input read-only while `box.isShowing` is false; left as a host's responsibility, pending the Coach's word.
  The whisper's shape (key names and nesting) does not show while hidden: `box.whisper` is a bag with no fields.

* 2026-11-06 (host_branding, PR #552): **`Bank`'s constructor wraps each host function once and holds only the wrap, branded `IsGuarded`; a `keyDeriver.load()` that throws now
  refuses `unexpected_error` with the host's thrown error as `cause`; a `device_id` is a UUID.** In `packages/safebyok/src/models/bank.ts` the bank holds
  `keyDeriver` through `guardKeyDeriver` (`src/models/proving.ts`), `strengthChecker` through `guardStrengthChecker` (`src/helpers/passphrase-strength.ts`),
  `requestCleartext` as `askUser` through `guardRequestCleartext`, and `onPanic` as `panic` through `guardOnPanic` (amended 2026-11-08 (lifecycle_callback): `onLifecycle` through `guardOnLifecycle`; see the top entry); `VX.vaultWorld` and `GX.provingWorld` demand the brand
  (`isGuarded`) of each, so a vault or proving cannot be handed a bare host function. The brand (`src/helpers/consts.ts`, `brandGuarded`) is a fixed, non-enumerable data property
  keyed by `Symbol.for('@safebyok/guarded')`, set by `brand()` on a wrap that `brandGuarded` then freezes (amended 2026-11-07 (thread 7): it was a module-private `Symbol('safebyok.guarded')`, and a getter was said where a data property is meant; anyone may now wear the brand, which is a tripwire in the world shapes and not a lock, `Bank`'s constructor wrapping every host function regardless; see the 2026-11-07 thread 7 entry at the top): a plain object, a JSON copy or a spread copy of a wrap does not carry it unless forged, and the wrap is
  frozen. The two functions that hear the passphrase keep their throws replaced
  with nothing of the throw kept (`guarantees-big.md` G1, G8): the deriver's `deriveKeyBytes` throws `keyDeriverThrew()`, and the checker's verdict is parsed inside the wrap, a throw handed to `HostErrorSanitizer.refusalFor`;
  `requestCleartext`'s throw is dropped (the wrap answers false), and `onPanic`'s goes to `reportToPlatform`. What the deriver hands back is still checked, and zeroed, only in `passphraseKeyOf`, not in the wrap.
  New: `keyDeriver.load()` was unguarded, its throw reaching `hello`'s outcome as the host threw it; the wrap now refuses it `unexpected_error` through `keyDeriverLoadFailed`
  (`src/refusals/throwers.ts`) with that error as `cause`, as `strengthCheckerLoadFailed` already did for the checker's `load`. `load` hears no passphrase, so nothing secret can ride in that `cause`, which is why
  it may be kept where `deriveKeyBytes`'s throw may not; the host's own error object is now reachable from the refusal a host
  logs or shows. Also: `device_id` is checked as a UUID in `bankOpts` (`Bank.make` refuses another as `bad_option`) and in a stored wayin (`device_id` in `src/shapes/shapes-core.ts`, used by `passphraseWayin` and `passkeyWayin`),
  so a stored vault row whose gate holds a label-shaped `device_id` reads as damaged as a whole, the other wayin with it, and is left as it is; pre-1.0, no migration, and the changeset says so.

* 2026-11-05 (whisper_object, branch `20261105-whisper_object`): **A box that will not show its exposed whisper answers `box.whisper`
  with a frozen marked bag, and the exposed whisper stays in memory through a lock and `veil()`.** In
  `packages/safebyok/src/models/box.ts` (the mark is in `src/helpers/consts.ts`), a whisper is always a plain JSON object: a bare string,
  number, boolean, array, null or undefined refuses `bad_option` (amended 2026-11-05 (refusal_followups): it was `bad_whisper`), and a symbol key refuses at any depth, since
  JSON would drop it and leave `{}`. A box that will not show answers one of three frozen bags, `{ [sym]: 'encrypted' }`,
  `{ [sym]: 'locked' }` or `{ [sym]: 'veiled' }`, where `sym` is the public `Symbol.for('@safebyok/whispered')` (not a private `Symbol()`,
  so two copies of the module, such as the ESM and CJS builds, agree on the mark). The check is of the mark, not of identity: `put`,
  `create` and `putBox` refuse a bag, a spread copy of one, or one nested, so a value read while locked and put after the unlock stores
  nothing and never replaces the secret. Forging the mark only ever refuses at a put. The exposed value is kept in memory for the
  instance's life except at `unexpose`, a sweep, a vacate, or the box's record going to a tombstone (a delete); a lock and `veil()` do
  not remove it, they change what `box.whisper` answers. They hide, they do not erase: a lock leaves the plain object untouched, and a
  host's kept reference outlives it. The Coach's trade ("whisper is unsafe by design"): a user who locks and unlocks gets their fields
  back, and a host that wants it gone calls `unexpose()`. `expose` requires an unlocked vault and sets veiled false; `putExposed` seals
  the kept value directly, so it never reads a bag, and is allowed while veiled and refused `vault_locked` while locked. The value is
  never on a snapshot, in `toJSON` or in a refusal; `box.getSnapshot()` carries only the booleans `exposed` and `veiled` and the
  `lockState`. (amended 2026-11-05 (whisper_object): the full argument for keeping the exposed whisper is in
  `notes/expose_improves_security.md`.)
* 2026-11-05 (lease_fold, [#494](https://github.com/mrflip/safebyok/pull/494), branch `20261105-lease_fold`): **A gating's act reaches the
  vault's private `#unlockByProof` by a private function the vault hands each launcher.** In
  `packages/safebyok/src/models/`, a gating's acts are one function per gating kind in `gating.ts`; past its `Proving` builders an act uses only
  the provings, never a cleartext. `Vault.#unlockVaultByProof` (private, static, an `UnlockByProof`) is handed to each launcher,
  `Gating.launchOn` and `Gating.launchBirth`, and reached through `Gating.#callGatingByKind`. No public `Vault` method takes a proving, and no field of a
  gating shows the function (`tests/models/vault-lease.test.ts` checks it). It holds no key; it can make a gate change or attach a lease by
  a proving already made. A caller who supplies an `unlockByProof` of their own to a launcher hears provings, the
  same reach a supplied run once had. The vault entrypoints are `replacePassphrasePrompt`, `addPasskeyPrompt`, `revokePasskeyPrompt` and
  `delVaultPrompt`. (Models are not yet exported from the package.)
  amended 2026-11-11 (gating_reform): **No published route hands a host a Proving.** `src/index.ts` exports `Gating` as a type only (`export type { Gating }`, checked by `tests/index.test.ts`);
  the public static `Gating.launch` and its `friend` are gone, and `GatingFriend`, `Vault.#gatingFriend` and `gatingLaunchArgs` with them. The launchers are `Gating.launchOn(vault, gatingkind, unlockByProof, askUser)`
  and `Gating.launchBirth(listing, scope, prior, unlockByProof, askUser)`, called only by `Vault`, which passes its private static `Vault.#unlockVaultByProof`; both are `async` and parse their arguments first (`GX.gatingLaunchOnArgs` and `GX.gatingLaunchBirthArgs`, `objStrict` checkers: the vault or listing by its modelkind, `unlockByProof` a function, `askUser` guarded or null), refusing `bad_option` before anything is attached or asked, and `Gating.#callGatingByKind` only dispatches to the vault's act, with no check of its own. `askUser` is checked by `VX.listingOpts`
  and the `Vault` constructor, and again as guarded at each launch; the scope by `listing.scopeOf` and `vault.scope`. Each gating kind is now one function in `models/gating.ts` that checks the cleartexts with `checkedCleartexts`, builds its provings, then
  makes its change, in place of `ProveForGatingkind` and `RunForGatingkind`; `#attemptOnce` holds the cleartexts through it and spends them after. A passphrase still goes only to `checkedCleartexts` and the
  `Proving` builders. Left open: a static stays reachable at runtime through any gating instance's `.constructor` (`bank.openGating.constructor.launchOn`), so a host that reaches around the published types
  can call the launcher with an `unlockByProof` of its own and hear the Proving; the host is inside the trust boundary (SECURITY.md).
* 2026-11-03 (cleanup, branch `20261103-cleanup`): **The key that gets a thing out of storage is entered into the data with an enter-key
  step, and no verb of the models layer returns a vaultKey, wayinKey or leaseKey.** In `packages/safebyok/src/models/`, a vaultKey is
  unwrapped under the wayinKey (`Proving.#unwrapVaultKey`, extractable only to be wrapped again, dropped when the method ends) or under
  the leaseKey (`Lease.#vaultKey`, non-extractable, one usage, one call); each is private, and every other `CryptoKey` in the layer is a
  parameter or a local. `Lease.grant` takes a vaultKey from `Proving.buildLease`, in the layer. The whisper is the one secret that crosses
  from `Box` to `Lease` (`sealWith`, `unsealWith`, through the Vault's `sealStampedString` and `unsealStampedString`), as its JSON text, a
  JavaScript string that cannot be zeroed: guarantees G6 and G7 name it. (Models are not yet exported from `src/index.ts`.)
* 2026-11-03 (tidy_host, branch `20261103-tidy_host`; amended 2026-11-03 (peek_autolock), branch `20261103-peek_autolock`; amended 2026-11-03 (unrace thread 24), reversing thread 23's forget): **Autolock is a
  best-effort reminder, not a guarantee: `bank.hello` does not call `bank.autolock`, and only a host does.** `bank.autolock()`
  (`packages/safebyok/src/models/bank.ts`; the verb was `bank.tidy`) and `Lease.peek` at the door are the only two interventions. It was
  once so that `Lease.peek` did not judge a row's age, and `vault.ensureUnlocked` on a fresh page attached a row of any age with no
  proof; now `Lease.peek` (`packages/safebyok/src/models/lease.ts`), meeting a row whose `proved_at` is longer ago than
  the autolock duration (`Bank.leaseMillis`, carried on the lease friend), answers null without touching the row and without throwing
  (amended 2026-11-03, unrace thread 24: thread 23 had `peek` forget such a row; thread 24 reverses that, so `peek` no longer uncaches
  it and no refused-forget path remains past autolock), and the vault's caller sees what it sees with no row: `ensureUnlocked` asks for
  a proof, or refuses `vault_locked` with no dialog. A row of another epoch or stamp is still uncached by `peek`. The comparison reads
  the host-pluggable `clock` against a `proved_at` stored in the deviceDB. `bank.autolock` locks a held lease by its cached row, so it misses only a lease with no row of its own: one the deviceDB refused to cache, or whose row another page's `lock()` forgotten or wrote over. Another page's `bank.autolock` still finds a row past autolock and locks by it, and `lock()` is the one eraser.
  `autolock` locks only listed vaults of the row's own `vault_tok`: a row whose vault is not listed, or of another life, stays on the
  device: `deviceDB.peek` answers null for another `vault_tok`, so `Lease.peek` never forgets it, and `deviceDB.vacate` leaves it. It stays until a lease of that life is cached over it, or nothing; clearing rows of no listed vault is a task not yet designed.
  A row past autolock stays on the deviceDB, with its leaseKey handle and the wrapped vaultKey, though `Lease.peek` reads it as no row and the vault asks for a proof; it stays until the next proof's lease is written over it or a host's `bank.autolock` locks it and so forgets it, and a host that never calls `bank.autolock` keeps it until then. Both go by the host's clock: a clock jumping forward destroys nothing, and setting the clock back reopens the row until the clock catches up. `notes/guarantees-big.md` G4 says the same. Autolock is a best-effort reminder process, not a guarantee, and `bank.autolock` is called by the host, not by `hello`. (Models are not yet exported from
  `src/index.ts`.)
  Amended 2026-11-13 (bank_docs, sprint bank_world): the lease is per bank, not per vault, so `bank.autolock()` (`models/bank.ts`) reads the expiry of the bank's one cached lease row with `Lease.tryExpiresAt` (`models/lease.ts`; `Lease.peek` is gone)
  and calls `lock()` once it is past, locking every vault with the bank. A deviceDB refusal or a damaged row is told as bad news (`device.tellBadNews`) and nothing locks. `Lease.buildFromCache` does not load a row past autolock,
  and `ensureUnlocked` goes on to ask the user. The host calls `autolock()` on its own timer after `device.ensureBank()`. Where this entry says a vault, a `vault_tok` or the vaultKey, it is the bank, its `bank_tok` and the bankKey,
  and the autolock that "locks only listed vaults of the row's own `vault_tok`" is gone. The host's `autolockMinutes` sets `leaseMillis`, and a cached lease past it is never attached. See the 2026-11-13 entry on autolock.
* 2026-11-03 (gate_changes, branch `20261103-gate_changes`): **A gate change does not rotate the vaultKey, so it ends no session.**
  `Vault.replacePassphrasePrompt`, `addPasskeyPrompt` and `revokePasskeyPrompt` (`packages/safebyok/src/models/vault.ts`) lock no session on any device,
  and a device that holds the vaultKey keeps it to its lock. Revoking a passkey or replacing a passphrase stops new unlocks through the
  old way in; it does not evict a device already unlocked, nor undo what an attacker who once held the vaultKey learned. A lease held on
  the acting device is renewed under the new gate epoch (`#renewLease`), unless a `lock()` crossed the change. (Models are not yet
  exported from the package.)
  Amended 2026-11-13 (bank_docs, sprint bank_world): there is no vaultKey: the key is the bank's one bankKey, which a gate change does not rotate. The gate is the bank's, so the three prompts are on `bank.maingate` (`models/gate.ts`), they rotate no bankKey, and a change ends no session on another device. The acting device is granted a new lease
  citing the gate revision it wrote (`unlockByProving(bank, proved, written)`, `models/gating.ts`), not a renewed one. A cached lease of another device cites the earlier revision and is forgotten when read (the 2026-11-13 entries on the gate and the lease, whose ruling is open). A device already unlocked when the gate changes stays unlocked until the bank locks.
* 2026-11-03 (gate_changes, branch `20261103-gate_changes`): **`replacePassphrasePrompt` keeps the passkey.** A vault must always have a
  passphrase; the passkey is optional. Replacing the passphrase after a suspected compromise does not remove a passkey; a host wanting
  both gone calls `revokePasskeyPrompt` as well.
  Amended 2026-11-09 (old_gaps, the Coach's ruling): the passkey wayin also stays as stored and still opens the vault, and the replacement asks for no
  fresh passkey (the Coach: "Apple requires the passphrase on the next login but doesn't disable, we won't do either"); the vaultKey is not rotated.
  Someone who knew the old passphrase and added a passkey before the change keeps access through that passkey; the user's remedy is `revokePasskeyPrompt`,
  a gate change that itself needs the passphrase. The earlier design removed the passkey on replacement, and was judged unnecessary. Pinned by "keeps the
  passkey wayin as stored, and the passkey still opens" in `packages/safebyok/tests/models/vault-gate.test.ts`.
  Amended 2026-11-13 (bank_docs, sprint bank_world): the passphrase and the passkey are wayins of the bank's gate (`main` and `passkey0`), not of a vault; see the 2026-11-13 entry on the gate.
* 2026-11-03 (gate_changes, branch `20261103-gate_changes`): **A gate change is its params, with no client-side next gate.** The params
  spread the record read after a timely refresh (`vault.ensureTimely(MSX.Promptly)`, `timelyAnte` in `models/gating.ts`) inside the
  attempt, and land conditional on its revision at the vaultDB, so a change crossing another refuses `stale_write` and stores nothing.
  The prior `Gate.with*` and closure-taking `attemptProof` (host code handed proof closures) are gone: what the user types arrives as
  cleartexts through the one gating, and is spent by `spendCleartexts`, which also zeroes a bare `ArrayBuffer` `prfBytes`.
  Amended 2026-11-13 (sprint bank_world, thread 23, PR #693; the Coach, 2026-11-13): `VX.Promptly` (`shapes/shapes-vaultish.ts`) is one hour, not two seconds. A prompt (unlock, add passkey, delPrompt, and the other gating acts: `timelyGate`, `models/gating.ts`; `Bank.unlock`, `Bank.ensureUnlocked`, `Bank.delPrompt`)
  trusts a gate refreshed within the last hour rather than fetching it. A gate change still lands conditional on the gate row's revision, so one made over a stale gate refuses `stale_write`.
  A lease cached before a gate verb on another device (removing a passkey's wayin, say) can still load on this device for up to an hour if the bank's watch misses the new gate revision (`Lease.buildFromCache` compares the row's `gate_revision_tok` with the gate in hand).
  A wayin change does not rotate the bankKey, so the bankKey is unchanged by it; `notes/guarantees-big.md` G4 states the hour. An open matter to the Coach asks whether to accept the window (recommended) or shorten it later.
* 2026-11-03 (gate_changes, branch `20261103-gate_changes`): **`del_vault`'s proof is a client-side confirmation; the vaultDB checks no
  proof.** Its delete is conditional on the revision (`VaultListing.del`, `models/vault-listing.ts`). the `del_vault` act (`delVault` in `models/gating.ts`; amended 2026-11-05 (lease_fold): it was `Vault.#runDelVault`) locks first,
  so no box opens under a lease while the tombstone goes out; a refused delete leaves the vault locked. A `lock()` does not conclude a
  `del_vault` asking, as a lock does not stop a delete (`declineAtLock` skips that kind), but a goodbye or vacate does
  (`declineAtDiscard`). `Vault.del()` is `delVaultPrompt()` (amended 2026-11-05 (lease_fold): the entrypoints were renamed), and `revokePasskeyPrompt` runs through its own gating, so each is guarded by a Gating (the user proves the
  passphrase) (amended 2026-11-03 (cleanup): this said there was no unguarded delete through the Vault; the listing's is not guarded). `listing.del(vault)`
  (`VaultListing.del`, `models/vault-listing.ts`) has no gating of its own: it is the call a gated `vault.del()` ends in
  (the `del_vault` act), and a host holding the listing can call it directly, with no proof asked. `vaultListing.del(ante)`
  refuses `stale_write`, asking nothing of the vaultDB, for an instance of another life than the slot's vault, as a delivered answer
  would tombstone the live vault locally.
  Amended 2026-11-13 (bank_docs, sprint bank_world): `delVault` deletes no key, since a vault holds none, and there is no `del_vault` gating or act. `vault.del()` is `Storable.del` over an unlocked bank (`demandDeletable`) and prompts for nothing; the delete is conditional on the revision, as here, and refuses
  `stale_write` for another life than the vault listed. Deleting the bank is the `del_bank` gating, which locks first and checks its passphrase in the page (the 2026-11-13 entry on deleting a vault).
* 2026-11-03 (gating, branch `20261103-gating`): **A birth whose put answers another's vault attaches no lease to it.** In
  `VaultListing.#runBirth` (`packages/safebyok/src/models/vault-listing.ts`), where `ensureVault` answers a vault of another `vault_tok`
  (another device won the slot), the proving is of the record that lost, so no lease is built or attached: that vault is answered
  locked, a success the caller tells by `vault_tok`. (Models are not yet exported from the package.)
* 2026-11-03 (vault_slot, branch `20261103-vault_slot`): **A tombstone taken in by a vault leaves the cached lease row standing if the
  forget is refused.** A tombstone a vault takes in (from `vault.del()`, or found by a fetch or notice) lands the end state: lock, forget
  the row this device has cached of the lease, box listing vacated, the vault staying in its slot. A forget refused on this path goes to
  `onBadNews` and is not a panic, as the tombstone stands, so the cached row can outlive the vault's deletion on this device until a
  later forget. It is bound to the old `vault_tok`, which a new life of the vault reads as none, and it remains usable only by a holder
  of the old vault's stamp. Amended 2026-11-12 (vaultdb_asks): a vault first made from a tombstone takes it in the same way: the listing makes the
  instance at the void revision and hands it its record through `receiveRecord`, as it does for an instance already listed, so with no lease held
  the tombstone handling calls `Lease.tryForget`, which forgets any lease cached on this device from an earlier session (pinned by
  `vault-listing.test.ts`, "forgets the lease cached on this device when the vault is first listed as a tombstone"). (Models are not yet exported from the package.)
  Amended 2026-11-13 (bank_docs, sprint bank_world): the cached lease is per bank; a bank tombstone, or a bank row of another life, taken in drops the lease and forgets its row, and a lease citing another bank life is never attached. See the 2026-11-13 entry on the lease.
* 2026-11-03 (vault_slot, branch `20261103-vault_slot`): **A stored row that fails its checks is removed only by the customer naming
  it.** Such a row is never delivered to an instance and nothing acts on it. `delVault` / `delBox` land only where the tombstone's
  `prior` matches the row as `damaged_records` lists it (its revision and `vault_tok`, or the sentinels where the row cannot be read);
  any other prior refuses as a get does, and a `put` cannot overwrite a damaged row. The check is `VS.isDamagedVaultAt` /
  `VS.isDamagedBoxAt` (`packages/safebyok/src/storage/vault-db-shapes.ts`), used in `memory-vault-db.ts`. Amended 2026-11-03
  (vault_boxes, branch `20261103-vault_boxes`): `vault.delBox(boxlabel)` (`src/models/vault.ts`) over a row that fails its checks
  takes that row's own revision (`boxes.damagedAt`) as the tombstone's `prior` and lays the tombstone over it, on the customer's
  naming the label alone.
* 2026-11-03 (lease_seams, [#455](https://github.com/mrflip/safebyok/pull/455), branch `20261103-lease_seams`): **A whisper crosses the seal seam as a string.**
  `vault.sealStampedString(whisperText, stamp)` and `unsealStampedString` hand a whisper between `Box` and `Lease` as a JavaScript
  string, which cannot be zeroed; `Lease.sealWith` and `unsealWith` zero only the bytes they encode or decipher themselves. Before
  this, the caller's serialized bytes were zeroed by the lease. Amended 2026-11-03 (vault_boxes, branch `20261103-vault_boxes`):
  `box.send({ sidecar })` with no whisper (`Box.#edit`, `#keptWhisper`, `#unseal`) unseals the stored whisper and seals it again
  under the new stamp, as the stamp binds the sidecar, so a metadata-only update opens the whisper (amended 2026-11-12 (sidecar_unsealed): the stamp no longer binds the sidecar,
  but still binds the revision, so a sidecar-only put still unseals and reseals the whisper); its value is held as a string,
  not zeroable, from the unseal to the seal. (Models are not yet exported from the package.)
* 2026-11-03 (lease_seams, [#455](https://github.com/mrflip/safebyok/pull/455), branch `20261103-lease_seams`): **The friend is a public
  route to a lease row.** `vault.leaseFriend()` and `lease.friend` are public, and `friend.peekLease()` answers the row this device
  caches, including the `lease_key` handle and `vault_key_lease_wrapped`, to whoever holds a Vault or a Lease. (Models are not yet
  exported from the package.)
  Amended 2026-11-03 (lease_narrow, branch `20261103-lease_narrow`; the Coach: "Let's fix before end of sprint, important, record to
  security.md"): the friend's `peekLease()` (the cached row, with its non-extractable `lease_key` handle), `tryUncacheLease()` (forgets the
  row), `attachLease(lease)` (holds a lease as the vault's) and `tryCacheLease(record)` (overwrites the row) were all reachable from a Vault
  or a Lease. Now `Lease` holds the friend in `#friend`, and `Vault` makes it in a private `#leaseFriend()`, the only way to the friend (amended
  2026-11-03 (small_rulings): `lease.isMadeFor` and the refusal built on it are gone; a lease reaches only the vault whose friend it was built
  on, as `lease.attach` calls its own friend's `attachLease`). A birth used to hand `vault.leaseFriend()` to `passphraseProving.buildLease`
  from `VaultListing`; its act now lives in the Vault class as the public static `Vault.launchBirth(listing, scope)` with a private
  static `#runBirth`, which reaches the private `vault.#unlockByProof` (amended 2026-11-05 (lease_fold): `#runBirth` is gone; the act is `buildVault` in `models/gating.ts`, which reaches `#unlockByProof` by `Vault.#unlockVaultByProof`, see the entry of that date; amended 2026-11-11 (gating_reform): the birth launcher is `Gating.launchBirth`, called by `Vault`). `launchBirth` runs `listing.scopeOf` and `listing.demandBirthSlot`
  itself and refuses 'bad_option' over a vault present, with no gating opened and no KDF run. It takes no proving: the proving comes from the
  gating it launches. A public `vault.unlockByProof(proving)` was set aside, as whatever is passed as a proving is handed the friend
  (`buildLease(friend)`), so a duck or a subclass would have been a new door. Left open: (1) (amended 2026-11-03 (small_rulings): `vault._cheat_leaseFriend()`, a public
  method for tests, is removed, and no door to the friend is left in `src/`; tests catch the friend with a spy on
  `Proving.prototype.buildLease`, which is open (2) below.) (2) A script that patches `Proving.prototype.buildLease`, `Lease.grant` or `Lease.peek`
  (the friend is their parameter) can capture the friend from the vault's own calls, as can anything else running in the page.
  (3) The friend was not the only route to the row: `vault.world.deviceDB.peek({ ...vault.scope, vault_tok: vault.vault_tok })` answers the
  same row with the same handle, as do `bank.deviceDB` and `listing.world.deviceDB`. The host supplies the deviceDB and a same-origin
  script can open its store regardless, so this removes a route from the Vault and Lease API and does not put the cached row out of a
  host's reach. (4) A friend of the host's own, handed to `proving.buildLease(ownFriend)`, hears a new lease's record, `lease_key` handle
  included, when `lease.cache()` passes it to `ownFriend.tryCacheLease`. That takes a proving, so the passphrase, which the host's dialog
  already hears, and it reaches a new lease's handle, never the cached row. Raised to the Coach.
* 2026-11-03 (lease_seams, [#455](https://github.com/mrflip/safebyok/pull/455), branch `20261103-lease_seams`): **A refused forget at
  `lock()` is a panic.** `vault.#revokeLease` reads locked at once, but where the deviceDB refuses the forget the row stands: with a host
  `onPanic` the vault stays locked and enabled, the row in place, and the next `ensureUnlocked` on this device takes it up with no proof;
  with none, the refusal goes to the platform's `reportError` where there is one, and the vault is vacated, which tries the forget once
  more (amended 2026-11-08 (lifecycle_callback): the refusal is a `lease_revoke_failed` event with `where: 'lock'` to the bank's `onLifecycle`; `DefaultOnLifecycle` logs it at error, reports it to the platform and vacates the vault, and a host's own `onLifecycle` replaces that, so the vault stays locked and enabled with the row in place, as it did with a host `onPanic`). Amended 2026-11-03 (vault_slot, branch `20261103-vault_slot`): `#revokeLease`
  (`packages/safebyok/src/models/vault.ts`) evicts and nulls the lease before it calls the deviceDB's forget, and turns a synchronous
  throw from a duck's `tryRevoke` into a refusal, so `lock()` cannot fail open: it reads locked and does not throw, and the refused
  forget goes to the panic path above.
  Amended 2026-11-13 (bank_docs, sprint bank_world): the lease is the bank's, so `bank.lock()` (`models/bank.ts`) revokes the bank's one lease (`#revokeLease`) and every vault locks with it. A refused forget is announced as `lease_revoke_failed` with `where: 'lock'`
  to the device's `onLifecycle`; `DefaultOnLifecycle` logs it at error, reports it to the platform and vacates the device (`device.vacate()`), while a host's own `onLifecycle` replaces that and the bank stays locked with the row in place.
  A tombstone's or an `undeleted` forget is a warning. Where this entry says vault, `vault_tok` or `onPanic`, read bank, `bank_tok` and `onLifecycle`.
* 2026-11-03 (lease_seams, [#455](https://github.com/mrflip/safebyok/pull/455), branch `20261103-lease_seams`; ruled by the Coach):
  **A `lock()` crossing an unlock before its attach ends unlocked.** This includes a `lock()` during `Lease.peek` or during the proof:
  the forget lands, then the attach holds a lease and caches its row afresh, so the row and the unlocked state stand after a `lock()`
  that returned.
  Amended 2026-11-03 (gating, branch `20261103-gating`; ruled by the Coach): at the gating, a `lock()` crossing an unlock attempt already
  past the user's enter key does not abort it (`declineAtLock`, `models/gating.ts`). The vault ends unlocked, and the next `lock()` ends
  that session: we hold proof that this user intends and is permitted to have the vault unlocked, and nothing turns back midway. A
  `lock()` before the enter key concludes the gating `locked_while_asking`; a later attempt refuses `gating_concluded`, spending the passkey
  answer it was handed.
  Amended 2026-11-09 (gating_core; ruled by the Coach): **a `lock()` no longer ends an open gating, and a gate change always ends the vault
  unlocked.** (1) The `locked_while_asking` refusal kind is removed: the dialog stays up after a `lock()`, and an attempt made after it
  goes through, on the rule that a valid request goes through if it was authorized at the start of its critical section and the user's
  proof of the passphrase or passkey is that authorization. (2) After a gate change (replace passphrase, add passkey, revoke passkey) the
  vault always gets a fresh lease of full term under the new gate epoch and ends unlocked, even if it was locked before the dialog opened
  or a `lock()` crossed the change; a `lock()` that lands during a gate change does not hold. (3) A sweep or a vacate
  dismisses the vault's open gating with refusal kind `dismissed`, the kind a user's Cancel gives, so the kind alone does not tell a
  Cancel from a vault going away; an attempt already under way runs to its end and its outcome is final (`models/gating.ts`, `vault.ts`,
  `vault-listing.ts`). A tombstone taken in does not end an open gating: the dialog stays up, and the next attempt refuses because the
  vault is no longer present, unlocking and changing nothing. Every attempt still proves the passphrase or passkey, so an open dialog grants nothing by itself; after an
  autolock the dialog stays on an unattended screen, though it asks only for a passphrase.

* 2026-10-28 (store_trynames, branch `20261028-store_trynames`): **`VaultDB`'s and `DeviceDB`'s public verbs are try pairs, and both
  forms of a `DeviceDB` verb give `VaultError`s.** `tryGetBox` resolves the Outcome; `getBox` resolves the
  value or throws the refusal (likewise every verb of both classes). The core (`vault.ts`, `bank.ts`, `KeptLease.read`,
  `del-damaged-vault.ts`) calls the `try` forms (amended 2026-10-28 (heed_inline): `RefusalPolicy.heed` is gone). Each `DeviceDB` throwing verb wraps exactly its one
  `do*` store call in `storeAnswer(verb, hook)`: a `VaultError` passes as it came, anything else becomes `deviceTrouble`'s
  condition (`storage_blocked` where `isStorageBlocked` names the throw, else `storage_unavailable`, the throw its `cause`), so a
  host calling `deviceDB.getLease` directly never sees the store's raw error. The `try` form is the plain `outcomeOf` of the
  throwing one; only a bug in the base class's own lines is `unexpected_error` from a `try` form, or thrown raw from a throwing
  form. No refusal, log line or cause carries anything new.
* 2026-10-27 (ci_pacing): in `ci.yml` and `codeql.yml`, pushes to main share one concurrency group
  and run one at a time; a run waiting is replaced by a newer push, so a commit merged while
  another waited gets no CI or CodeQL run of its own, and the next commit's run covers it. Pull
  requests cancel their own run in progress. The group key holds the event name, so a fork pull
  request from a branch named `main` cannot join or cancel main's group.

* 2026-10-27 (restyle sprint, thread 14, PR [#287](https://github.com/mrflip/safebyok/pull/287); the Coach's rulings 2026-10-26/27: "Is someone sifting
  through all the keys to find out why a strict mode error was thrown? If so ... remove that. Beware complicated logic in a handler." and "Do not
  make fine grained decisions on broken data, especially in an exception handler."): **no refusal repeats a key or value from its input; every
  validator is public.** (amended 2026-10-27 (parse_consistent): a refusal may now name fields, never values; see (9).)
  (1) A refusal made by a `Validator`-made schema (`packages/safebyok/src/checks/validator.ts`) names each failing field by its Zod issue path, with
  Zod's English sentence, forced through the parse's own error map whatever a host set with `z.config`. For fields an object does not take
  (`unrecognized_keys`), the error map says how many, and lists the fields the object *takes*, read from the schema's own shape (`issue.inst`),
  never the names it was handed. The key-shape gate (`isSayable`, `SnakeFieldname`, `CamelFieldname`, `MaxSayableChars`, `sayable`, the "(a name
  not repeated here)" stand-in) is deleted: it leaked anyway, a lowercase secret of 32 characters or fewer passing it.
  (2) A path holds only our field names and array indices. The kit hands out no record maker (`rec`), since a Zod record's keys enter the issue
  path. The one record we had, the whisper/sidecar bag (`whisperBag`, `src/types/types.ts`), is a `custom` check that judges the object whole (a
  record `safeParse` inside its predicate), so no whisper or sidecar key reaches a refusal; before, `sidecar` refusals put a first-level key in
  the path (`whisper`'s union never did; amended 2026-10-28 (validator_names): the validators were named `Sidecar` and `Whisper` when this was written). A host's own `Validator` that imports Zod's `record` itself sees that record's keys in its refusals; the
  `Kit` doc says so.
  (3) The bank's misuse hints are gone. `Bank.make`'s pre-parse key scan and renamed-option map (`RenamedMakeBankOpts`) are deleted; its options
  are a strict schema whose refusal counts unknown options and lists those it takes. `checkNoStoresIn` is deleted (see the bank_per_user entry
  amended): a `vaultDB` or `deviceDB` in the bank's first bag is ignored, so the vault silently takes the bank's own stores (amended 2026-10-27 (thread 17, validators_trim): the first bag is strict now, and a `vaultDB` or `deviceDB` in it is refused `bad_scope`; see the bank_per_user entry, thread 7, below). `optionsCheck`'s hint
  chosen by whether the input was a plain object is gone.
  (4) `parseKeyDeriverSpec` refuses in one fixed sentence listing every field's bounds, reading nothing of the failure (`SpecLimitForField` is
  gone). Its check `keyDeriverSpec` moved to `src/shapes/key-deriver-spec.ts` (amended 2026-10-28 (validator_names): `src/checks/key-deriver-spec-checks.ts` when this was written), a module of its own, so a bundle of `argon2idWebV1Deriver`
  alone still drops Zod.
  (5) `Wayin.make` refuses with its schema's own `bad_record`, no cause, no re-labelling (`damagedWayinUnless` deleted); a damaged wayin met on
  unlock is still `damaged_wayin`.
  (6) Every validator a host or a storage adapter needs is public: the main entry exports each by name (65 validators (amended 2026-10-28 (restyle_tidy): this read 63, a count that dropped the two names containing digits, `salt_b64` and `prf_salt_b64`), those a host or
  a storage adapter calls or builds on, being what is stored or crosses the VaultDB/DeviceDB seams, the scopes and scopepaths, each token and ciphered
  field, the options and objects a host passes and what its callbacks return, plus every validator the main entry exports by name), `Validator` and
  its `Kit`. (amended 2026-10-28 (validator_names): this read "the main entry exports `Validators` (a namespace of 66 validators" when written; the namespace and `src/validators.ts` are gone, and the same validator objects are exported from the main entry by name, a host importing them by name or as `import * as Safebyok from 'safebyok'`; nothing a validator accepts or refuses changed; the count of validators the main entry exports by name is 65 (amended 2026-10-28 (restyle_tidy): 63 when this was written, for the same dropped count), where this entry said 66 until the same thread counted them from the test that lists them.) (amended 2026-10-27 (thread 17, validators_trim): this once read "every validator the package makes, about 95". The internal construction
  pieces, such as `boxBase` (amended 2026-10-27 (validator_ducks): named `BaseShape` when this was written; the validator and its type strip what else their carrier holds), `leaseGrant`, `storedVaultAnswer` (amended 2026-10-28 (db_hooks): named `ReadAnswer` when this was written), `listingAnswer` (amended 2026-10-28 (validator_names): named `BoxBase`, `LeaseGrant`, `StoredVaultAnswer` and `ListingAnswer` when this was written), the stamps picked from a carrier, `Bank.make`'s per-option field checks and
  `passphraseCleartext`, are no longer exported from the main entry (amended 2026-10-28 (validator_names): "in the namespace" when this was written); they stay exported from their own modules for in-package use only.) A validator's `parse` throws a `VaultError` that quotes no input; its `safeParse` is Zod's own (a `ZodError`, whose issues carry no
  `input` unless a caller asks Zod for it). `label`, `user_id` and `epochMillis` (amended 2026-10-28 (validator_names): `EpochMillis` when this was written) are plain Zod.
  (7) The guarantee is tested: `packages/safebyok/tests/validators.test.ts` hands every exported validator, `Bank.make`, `bank.ensureVault` and its
  options, `optionsCheck`, `vault.hello`, `vault.putBox` and `parseKeyDeriverSpec` inputs carrying a marker as keys and values at two depths, and
  asserts no refusal's message, stack, meta or cause holds it. (amended 2026-10-27 (thread 17, validators_trim): this holds for every validator, in the `Validators` namespace or not; amended 2026-10-28 (validator_names): the namespace is gone, and this holds for every validator, exported from the main entry by name or not.)
  (8) `safebyok-indexeddb`'s options are strict: `idbVaultDB` takes `dbName` and `maxBoxes` and refuses any other field,
  `bad_option`, checked with the core's `Validator` (amended 2026-11-10 (retire_old): this read "`idbVaultDB` and `inspectIdbVaultDB` take `dbName` and `logger`" when written; `inspectIdbVaultDB` was removed with `safebyok-idb-old` on 2026-11-10, and the options are now the AdapterVaultDB's, `dbName` and `maxBoxes`, with no `logger` of its own). Amended 2026-10-27 (tidy): the core's `idbOpts` (`src/shapes/device.ts`; amended 2026-10-28 (validator_names): `src/idb-opts.ts` when this was written) is strict too, so
  `browserOpts`, `idbDeviceDB` and `inspectIdbDeviceDB` refuse an unknown option, counted and never named or quoted, where they ignored it;
  `safebyok-indexeddb`'s options extend the core's.
  (9) amended 2026-10-27 (parse_consistent, branch `20261027-parse_consistent`, stacked on PR #295; the Coach's loosening of STYLE.md's "a
  refusal never repeats its input: no value, and no key" to "never a value", until the package is more mature): a refusal may now name the
  fields involved, in its message and `meta.fieldnames`. A field an object does not take is still counted, not named. New: `verifyConsistent`,
  `demandConsistent` and a validator's `parseConsistent` (`checks/validator.ts`) refuse naming the fields that disagree between two bags. This
  applies to vault-db's checks of a stored vault record, a tombstone, a written vault record or box against the scope or write expected
  (`damaged_vault`, `corrupt_record`), to `Lease.make`'s lease of another scope (`corrupt_record`), and to the bank's bag of another app or
  user (`bad_scope`). The names compared are the parsed bag's own keys, which are schema field names where the first bag is a parse's
  output; a caller handing an unparsed bag could put an input's own key into a refusal.
* 2026-10-26 (restyle sprint, thread 11, branch `20261026-vault_object`, PR [#282](https://github.com/mrflip/safebyok/pull/282)): **a Vault object shows its
  stamp alone and is frozen; a Box shows more than it did; the key deriver is reachable through no Vault object.**
  (1) A Vault object's own enumerable fields are `format`, `applabel`, `user_id`, `vaultlabel`, `vault_tok` and `registered_at`, and the object is
  frozen (`Object.freeze(this)` ends its constructor), so a spread, `JSON.stringify` or log line of it shows those six and nothing else. Every
  changing value (the lease holding the wrapped vaultKey, the vault record with its gate, the listing) is in a private `#field`, read by the host
  through `vault.snapshot`. The getters `keyDeriver`, `leaseMillis` and `now()` are gone; amended 2026-10-27 (tidy): `vault.stamp` is back, a frozen plain copy of those same six fields, so it shows nothing a spread does not. `getSnapshot` and `subscribe` are prototype
  getters returning private bound arrows.
  (2) Wayins, gates, leases, boxes and provings no longer read the key deriver, clock, lease length or epochs off the Vault object; each is handed
  what it uses when it is made (`Wayin.make(vaultStamp, record, { keyDeriver })`, `sealLeaseRecord(held, vaultKey, { leaseMillis, now })`,
  `Box.make(vault, record, madeUnder)`, `Box.seal(vault, props, whisper, { madeUnder, now })`; amended 2026-10-26 (snapshot): `Box.seal` takes the new Box's scope
  and `vault_tok` from the `vault` it seals in and reads only `vault_epoch` and `gate_epoch` from `madeUnder`, dropping a scope or `vault_tok`
  in `madeUnder` unread; before, it took all of them from `madeUnder` without checking them against `vault`, and a mismatched box failed
  only at open, the ciphertext's ctx binding the lease's `vault_tok`; this changes the Box object's own visible fields and what
  `demandConsistentWith` judges). A proving reaches the key deriver, logger, lease
  length, clock and the vault record in hand through `ProvingTools`, a WeakMap keyed by the Vault object in `src/proving.ts`, which no entry point
  exports (amended 2026-10-27 (proving_tidy): the WeakMap is gone; `ProvingTools` is reached through a Symbol-keyed getter on the Vault class,
  `get [provingTools]()`, with `export const provingTools = Symbol('Vault.provingTools')` a local Symbol in `src/proving.ts` (not `Symbol.for`) that
  no entry point exports; `PassphraseProving.seal` and `PasskeyProving.seal` read `vault[provingTools]` once and refuse 'bad_option' for an object
  without it, and a Proving keeps the tools in a non-enumerable protected field. A host holding a Vault object can find the getter with
  `Object.getOwnPropertySymbols(Vault.prototype)` and so reach `ProvingTools`: `vaultRecord()` (the vault record in hand, gate wraps included),
  `demand`, `keyDeriver`, `logger`, `leaseMillis`, `now()`, `deviceId()`, `tryPutLease(record)` (writes a lease record to the host's own DeviceDB, resolving an Outcome) and
  `holdLease(lease)` (takes a `Lease` object that `Proving.grantLease` made with `Lease.make(this.vault, valOf(put))` from the record `tryPutLease`
  stored, and has the vault hold it, expiry armed and snapshot replaced; rebased onto #305, the lease record does not cross into `src/vault.ts`).
  The lease registry in `src/held-lease.ts` stays a WeakMap, as
  `tests/vault/vault-boxes.test.ts` "the Vault object's public surface" walks symbol-keyed getters and asserts no Lease is reachable from a Vault
  object without a method call; amended 2026-10-27 (tidy): `ProvingInside` is `ProvingTools` and `GatingInside` is `GatingTools`; both extend a base `VaultPrivateTools` of
  `keyDeriver`, `leaseMillis` and `demand`, and are kept apart on purpose: `ProvingTools` alone holds `tryPutLease` and `holdLease`, the power to grant
  a lease, and `GatingTools`, handed to each gating by its constructor, alone holds `putGate`, `delVault` and `takeUp`; a merged bundle would give
  each the other's powers).
  (3) A Box now shows, as own enumerable frozen fields, its scope, the `vault_tok`, `vault_epoch` and `gate_epoch` it was made under, and every field of
  its record but the two ciphered ones; before, the scope, `vault_tok` and epochs were non-enumerable. A log line or JSON of a Box so carries the
  vault's `vault_tok` and two epochs, all stored unencrypted, with the scope being the vault's address; the ciphertext stays in the private
  `#record`. A Lease's `format` is likewise an own field; its leaseKey and wrapped vaultKey stay private. Older entries here that name
  `vault.leaseMillis`, `vault.now()` or `vault.keyDeriver` as public describe what stood before.
  (4) `vaultRecordHeldBy(vault)` (reading through the Symbol-keyed `vault[provingTools]`; amended 2026-10-27 (proving_tidy), it read through a private `toolsOf` WeakMap lookup) is exported from `src/proving.ts` for tests, as `leaseRecordOf` is from `src/lease.ts`: it hands back the vault
  record a Vault object holds, gate and wrapped vaultKeys included. No entry point exports it and nothing in `src/` calls it.
* 2026-10-26 (restyle sprint, thread 10, branch `20261026-reads`, PR [#281](https://github.com/mrflip/safebyok/pull/281)): **a VaultDB's read hooks answer
  `{ vault, boxes, damagedBoxes }`; the package judges damage in `splitStoredBoxes`, and the base class re-checks every read (amended 2026-11-07 (graphql_schema): a browser's `GraphQLVaultDB` checks what a server sends with the core's answer checkers instead).**
  (1) `doGetVault` and `doEnsureVault` hand up the vault record exactly as stored and the box rows split by the exported `splitStoredBoxes`, so an
  adapter adds one line and never judges (amended 2026-10-27 (tidy): `StoredVault.vault` (amended 2026-10-28 (db_hooks): named `VaultReadResponse` when this was written) is typed `unknown`, as `StoredBox.box` is, so an
  adapter hands rows up uncast; the base class checks them as before). A box whose record fails its strict check, or names another boxlabel than the row it is filed under, is a
  `BoxDamaged` `{ boxlabel, revision_tok, damage }`, listed apart from the sound boxes and never among them. `damage` is `newer_format` for a record
  naming a `format` this version neither writes nor wrote before, `damaged` otherwise. Nothing else of a damaged record is kept or shown (its revision
  only when it holds one as text).
  (2) The base class checks every read again, for a store that runs in the same process (amended 2026-11-07 (graphql_schema): it no longer covers what a server sends to a browser; the browser's `GraphQLVaultDB` checks every answer with the core's strict answer checkers, `AX`, from `safebyok/storage`, and fails as `unexpected_error` on anything out of step). Each sound box is judged again
  exactly as the split judges a row; one that fails is listed damaged under its own boxlabel. A server's word that a box is damaged is taken, but
  each damaged entry is parsed strictly (boxlabel a label (amended 2026-11-07 (graphql_schema): the answer checkers' `damagedVault` and `damagedBox` accept any string label, so a row listed under a label that fails the label check is still carried), `damage` one of the two values, revision a non-empty string or null, no other field), and an
  entry that fails refuses the whole read as `corrupt_record`. The worst a lying server does with that word is offer the user to delete or overwrite a
  box it could delete or overwrite anyway. The vault record is still refused `damaged_vault` when it names another scope than asked.
  (3) The GraphQL browser adapter drops GraphQL's `__typename` before the strict parse (amended 2026-11-07 (graphql_schema): by explicit paths only, the selection's own and the typed fields each selection names (gate, wayins, ciphered fields, listing rows, `req_params.prior` (amended 2026-11-11 (vaultdb_asks): the answer's `ask`, `ask.expected` and `ask.record`, `askOf` in `graphql-vault-db.ts`), `err`), never inside a box's sidecar, a damaged row or a refusal's meta, which are carried whole as JSON; it then parses with the core's answer checkers; it used to rebuild each relayed record from its own fields).
  (4) Names: a stale vault-record update's refusal now carries what is stored as `meta.vault_stored` (was `meta.vault_props_stored`), and `putVaultProps` is
  `putVaultRecord`; older entries that use the old names refer to these.
* 2026-10-26 (thread cipher_ctx, branch `20261026-cipher_ctx`): **every ctx is now `cipherCtx(stamp, purpose, header)`: it binds the
  stamp of what is sealed, so a wayin, a box and a lease each bind their vault record's fields; no ciphertext written before opens.**
  (1) The ctx is the AES-GCM additional data and, for a passkey wayin, also its HKDF-SHA256 `info`. A stamp is the fields of a record
  fixed for its life; the purpose names the field sealed; the header is a wayin's visible header, and only a wayin has one. Where a thing
  lies in another, the ctx takes a list of stamps, the container's and its own, each record keeping its own field names.
  (2) A wayin's wrap, and a passkey's key, bind the vault record's VaultStamp: `format`, `applabel`, `user_id`, `vaultlabel`, `vault_tok`
  and now `registered_at`, which was left out on purpose before. A box's two ciphered fields bind the vault's stamp without its `format`
  (scope, `vault_tok`, `registered_at`) and the box's own BoxStamp: every field of the box record but its two ciphered ones (`format`,
  `boxlabel`, `revision_tok`, `whisper_codec`, `whisper_schema_version`, `sidecar` as its JSON with keys sorted, `registered_at`,
  `written_at`, `vault_tok`; amended 2026-11-12 (sidecar_unsealed): the `sidecar` is no longer in the BoxStamp, which is every sparse field of the box record alone, `boxStampOf` in `models/box.ts`). A lease's wrap binds the vault's stamp without its `format` and the lease's LeaseStamp (`format`, scope,
  `vault_tok`, `gate_epoch`, `ask_passphrase_at`). The vault's stamp is new in a box's and a lease's ctx: before, they bound only the
  vault's scope and `vault_tok`.
  (3) The vault's `format` is left out of a box's and a lease's ctx so that a future vault format bump does not make every box and lease
  unreadable. Epochs are never bound into long-lived ciphertext, since they count: not `vault_epoch`, not the vault record's `gate_epoch`.
  A lease's own `gate_epoch` is in its stamp because a lease is short-lived and granted under one value.
  (4) The encoding is unchanged: UTF-8 of `stableJsonify` (`safe-stable-stringify`, keys sorted by code point) of the array of parts, the
  stamps first, then the purpose, then the header where there is one. A part, or a record field, that is undefined or null is refused
  `bad_option`, and so is an empty list of stamps. No new primitive, encoding or KDF step. Each stamp is taken from whatever carries it by
  parsing with its schema (Zod; unknown fields stripped for the vault's and the lease's, strict for the box's), so a stamp missing a field
  refuses `bad_record`, never binds less.
  (5) No ciphertext written before this change opens: no format bump, pre-1.0, by the Coach's ruling. The same release already makes every
  older stored vault read as damaged (the strict vault record, below), so a host sees no new damage.
  (6) Amended 2026-10-27 (security_notes), PR [#280](https://github.com/mrflip/safebyok/pull/280): **binding `registered_at` reverses the
  2026-10-21 choice (trust_lines) to leave it unbound so that a backend altering it would not stop a way in opening.** The restyle binds every field
  fixed for a vault's life, and the Coach confirmed the reversal on 2026-10-27. A backend that changes a vault record's `registered_at` under the
  same `vault_tok` now stops every wayin, box and lease of that vault from opening, as altering `vault_tok` already did: the wrap's ctx no longer
  matches, and the refusal for the right passphrase is `wrong_passphrase` (`proving.ts`: "the stored vault may be damaged"), which misleads. Nothing
  in `packages/safebyok/src` rewrites a vault record's `registered_at` after the vault is born (`draftOf` in `bank.ts` sets it once); it is read,
  carried and bound. The fields bound are exactly the stamps' schemas: `vaultStamp` is the vault record's `format`, `applabel`, `user_id`,
  `vaultlabel`, `vault_tok`, `registered_at` (`vault-record.ts`); `boxStamp` is `boxSparse` plus `vault_tok` (`box.ts`); `leaseStamp` is
  `leaseRecord` less `lease_key` and `vault_key_lease_wrapped` (`lease.ts`) (amended 2026-10-28 (validator_names): named `VaultStamp`, `BoxStamp`, `BoxSparse`, `LeaseStamp` and `LeaseRecord` when this was written). A field its schema fixes (`format`, `whisper_codec` `json_v1`,
  `whisper_schema_version` 1) is a literal in the strict record, so a stamp holding another value is refused `bad_record` at its parse, before
  `cipherCtx` is called: a ctx is built only from a parsed stamp.
  (7) Amended 2026-10-27 (validator_ducks): **a Box or box record handed in as the vault's stamp would pass, and bind the box's own
  `registered_at` as the vault's; considered, and declined.** `wayinCtxOf` (`wayin.ts`) and `leaseCtxOf`, `boxCtxOf` (`lease.ts`) take the
  vault's stamp by a plain strip parse (`vaultStamp`, `vaultStampButFormat`, `leaseStamp`, each stripping unknown fields; amended 2026-10-28 (validator_names): named `VaultStamp`, `VaultStampButFormat`, `LeaseStamp` and, below, `BoxStamp` when this was written): whatever carries the
  stamp (a Vault object, a vault record) passes, and only the stamp's fields are bound. A Box or a box record carries the vault's scope and
  `vault_tok` and a `registered_at` of its own, so it passes too, and the box's (when it was first stored) is bound into a ctx as the vault's
  (when the vault was made). No caller passes one. A guard was built and withdrawn (2026-10-27): the Coach's direction is that a shape taken from
  a thing accepts whatever is legitimately offered, with strict checks only where they are genuinely needed, rather than defending against a
  future caller's mistake. A box's own stamp (`boxStamp`, in `boxCtxOf`) stays strict: every field a box shows is bound, and a field beside
  them would be shown but not bound. The format-less vault stamp a box or lease binds takes any vault format, so a new vault format leaves them
  open; the wayin's ctx, which binds the format, refuses another.
* 2026-10-26 (restyle sprint, thread 8, branch `20261026-vault_record`): **the vault props become the vault record, strict, with the gate nested;
  an old flat vault reads as damaged under an unbumped format; a device record is strict, frozen and built from the scope's names alone.**
  (1) `VaultRecord` (`packages/safebyok/src/vault-record.ts`) is `{ format, applabel, user_id, vaultlabel, vault_tok, registered_at, vault_epoch,
  gate_epoch, gate }`, its ways in nested as `gate: { passphrase, passkey | null }` (`GateRecord`), and `gate` null while the vault is novel. Its
  strict check holds `gate_epoch` 0 exactly when `gate` is null: the rule the union of a gated and a gateless shape held, now in one object,
  so a refusal names the failing field. Every check of a `vault_tok` uses the package's `vault_tok` validator (non-empty text); the write
  expectations still drop any field they do not compare, as before.
  (2) `format` stays `safebyok-vault-v6`, per the pre-1.0 rule of no format bumps. A vault stored in the earlier flat layout (`passphrase` and
  `passkey` beside the record's fields) fails the strict check and reads as `damaged_vault`, never `newer_format`; nothing reads it, no shim.
  (3) No ctx changes in this thread: each wayin's wrap still binds `safebyok-vault-v6`, the scope, the `vault_tok`, its purpose and its header;
  the box and lease ctxs are unchanged. (A later thread, 9, reworks the ctxs.)
  (4) `safebyok-postgres` keeps its table: `gate_epoch` stays a column with its SQL check, each wayin its own `jsonb` column. The adapter nests the
  two columns as the gate when it reads (`vaultRecordOfRow`, `columns.ts`): both null is no gate; a passkey stored without a passphrase is handed
  up as a gate with a null passphrase, so it reads as damaged, never as a novel vault (nothing is repaired).
  (5) `Wayin.make`'s `damaged_wayin` refusal carries the record check's own `bad_record` as its `cause`, which names each failing field and repeats
  a key only when it is shaped as one of the package's field names, where it carried a raw ZodError, which could repeat an unknown key verbatim
  (amended 2026-10-27 (restyle thread 14, [#287](https://github.com/mrflip/safebyok/pull/287)): `Wayin.make` refuses with its schema's own `bad_record`, no cause and no re-labelling (`damagedWayinUnless` deleted); a damaged wayin met on unlock is still `damaged_wayin`).
  (6) A device record is handed out frozen (its check is `.readonly()`), and `deviceRecordOf(scope, device_id, highest_vault_epoch)` builds one from
  the scope's parsed names alone, so nothing else a holder carries is stored. The device record is strict and one failing its check reads as
  none: a field added to it later would make an older build discard the record, and with it the `highest_vault_epoch` rollback watermark, until
  its next read raises it again; so a new field moves its `format` on (amended 2026-10-27 (security_notes): the zod_classic entry says what a
  bump does and does not keep).
  (7) `PassphraseWayinSparse` (leaves out a passphrase wayin's `salt_b64`, `key_deriver_label` and wrap: what an offline guess at the passphrase
  needs) and `PasskeyWayinSparse` (leaves out its wrap) are defined but not yet shown anywhere; a later thread puts them on the snapshot (amended 2026-10-26 (snapshot): now shown. A vault's
  snapshot (`vault.snapshot`, `getSnapshot()`, what a React host renders and may put in devtools or an error report) carries `gate:
  GateSparse | null`, each wayin in its sparse shape, with no salt, key deriver label, wrap or `vault_tok`; a passkey's `credential_id` and
  `prf_salt_b64` still show. The snapshot no longer carries `registered_at`, `gate_epoch` or a `state` field).
* 2026-10-26 (restyle sprint, thread 7, branch `20261026-bank_per_user`): **a Bank serves one signed-in user, and the scope a vault is born
  under comes from the bank, never from the caller's bag.**
  (1) `Bank.make({ applabel, user_id, ... })`. Every bank call naming a vault (`ensureVault`, `reopenVault`, `closeVault`,
  `clearCachedVault`, `delDamagedVault`, `entryOf`) takes a bag whose `vaultlabel` is required. An `applabel` or `user_id` the bag carries
  must equal the bank's (`bank.demandConsistentWith`), else the call refuses `bad_scope`, naming the differing fields in `meta.fieldnames`
  and never quoting their values. Other fields in the bag are stripped, so a Vault object or snapshot can be passed as is (amended 2026-10-27 (thread 17, validators_trim): the bag is strict, holding `vaultlabel` and optionally the bank's own `applabel` and `user_id` and nothing else, and any other field is refused `bad_scope` before storage is touched, the message counting the fields and never naming them or quoting their values; a Vault object, its snapshot, a `BankVault` or a vault record can no longer be handed in as the bag, and a host names the vault as `{ vaultlabel: vault.vaultlabel }`; this covers `ensureVault`, `reopenVault`, `clearCachedVault`, `delDamagedVault`, their `try` forms, `closeVault`, `vaultOf` and `bankVaultOf`; `bank.demandConsistentWith(thing)` is unchanged and still judges a thing carrying a scope, leaving out every other field; amended 2026-10-27 (thread validator_ducks): the bag is no longer strict, and `vaultBag` takes whatever carries the vault's label (a plain bag, a Vault object, its snapshot, a `BankVault`) and leaves every other field out, except a `vaultDB` or `deviceDB`, which still refuses `bad_scope` before any store is touched: a store belongs in the second bag, the options, and would otherwise be dropped unseen, so a host never believes a vault was born from a store it was not; the refusal still quotes no field or value; the Coach's direction was that a shape taken from a thing accepts whatever is legitimately offered, with a strict check only where genuinely needed, and the store in the bag is the mistake this bag needs it for, so the `{ vaultlabel: vault.vaultlabel }` form is no longer required). Sign-out is
  expected to call `bank.closeVaults()` and drop the bank; `safebyok-react`'s `BankProvider` does so when its `user_id` prop changes or goes
  null. Amended 2026-10-27 (security_notes), PR [#278](https://github.com/mrflip/safebyok/pull/278): the scope a call acts on is never the bag's.
  `#vaultScopeOf` (`bank.ts`) parses the bag, refuses an `applabel` or `user_id` other than the bank's, and then builds the scope from the bank's own
  `applabel` and `user_id` and the bag's `vaultlabel` alone, so a misspelt user field (`userId`), stripped as an unknown field, can never name another
  user's vault. `BankProvider` makes one bank per signed-in user; a review of #278 caught it handing the last user's bank to the hooks for the render
  in which `user_id` changed, before its effect let that bank go, and it is fixed: `provided` is the held bank only while `held.bank.user_id`
  equals the prop, and no bank otherwise (`bank-provider.tsx`).
  (2) A field in the bag named as a store is refused `bad_option`: `vaultDB`, `deviceDB`, or any field whose name ends `db` in any case (a
  misspelt `vaultDb` included). It is judged by name only, never by value, so a Vault object's own function fields still pass as a bag.
  It is refused, not ignored, since ignoring it would birth the vault in the bank's default store. A vault's own stores go in a second,
  strict bag (`BankVaultOpts`). (Amends the "one vault, one place" entry below.) amended 2026-10-27 (restyle thread 14, [#287](https://github.com/mrflip/safebyok/pull/287)): superseded; the refusal (`checkNoStoresIn`) is deleted.
  The bag is read for its scope alone and every other field is ignored, so a host that puts its `vaultDB` in the first bag rather than the second
  silently gets the bank's own stores, the vault born and filed in the default store; the Coach's ruling is that getting the store wrong is a
  hard-to-miss error. amended 2026-10-27 (thread 17, validators_trim): a store in the first bag is no longer ignored. The bag is strict, and a `vaultDB`, `deviceDB` or any other field in it is refused `bad_scope` before storage is touched, so a vault is never born in the bank's default store because a host put its store in the wrong bag.
  (3) A `KeyDeriver` may carry an optional `load()`, as a strength checker can; each bank's `hello()` runs both before any vault is born.
  A failing deriver `load` refuses `unexpected_error` with what it threw kept as the error's `cause`, unlike `deriveKeyBytes`, whose throws
  are never kept: `load` is never handed a passphrase. `Bank.make` refuses a `load` that is not a function.
  Amended 2026-11-13 (bank_docs, sprint bank_world): the bank is scoped by `{ user_id, banklabel }` (the applabel this entry names is now the banklabel), and one bank has exactly one gate; see the 2026-11-13 entry on the gate.
* 2026-10-26 (restyle sprint, thread 6, PR [#277](https://github.com/mrflip/safebyok/pull/277)): **a host-facing function takes `applabel`,
  `user_id` and `vaultlabel` as flat arguments, so the `user_id` that is authorized is the one that scopes the call.**
  (1) `SafebyokComponent.api`'s `getVault`, `getBox`, `putBox`, `getCapacity`, `delBox`, `delVault`, `watchVault` and safebyok-graphql's
  `safebyokGetVault`, `safebyokGetBox`, `safebyokGetCapacity`, `safebyokPutBox`, `safebyokDelBox`, `safebyokDelVault`,
  `safebyokVaultChanged` took one nested `scope` object. On Convex, `mustBe(ctx, args.scope.user_id)` became `mustBe(ctx, args.user_id)`, and
  the wrapper passes the same validated `args` to the component. `ensureVault` and `putVaultProps` still check the record's own `user_id`.
  (2) A call still nesting `scope` is refused by Convex's argument validator before the check or the component runs; a call naming another
  user's existing vault is refused `identity_revoked` by every function and leaves that vault unchanged (tested on both).
  Amended 2026-11-11 (vaultdb_asks): the Convex wrapper's `listVaults`, `getVault`, `listBoxes` and `getBox` (and the component's own) now take `{ ask }`, the checked list or get ask, where they took `{ scope }` or `{ asked }`, and the wrapper checks the caller against `args.ask.user_id` (`packages/safebyok-convex/src/server.ts`). `getBox` and `listBoxes` return `{ world, box }` and `{ world, boxes }`.
  (3) On GraphQL the server's VaultDB (e.g. `postgresVaultDB`, made for the signed-in user) still does the check; resolvers build the scope
  from the three arguments.
* 2026-10-26 (restyle sprint, thread 4, branch `20261026-brands`): **salts, wraps and a parsed passphrase are branded types; a brand
  is earned by a parse, never a cast.**
  (1) `packages/safebyok/src/types/type-aliases.ts` brands, through each Zod validator's `.brand()`, `PassphraseSalt` (`salt_b64`),
  `PrfSalt` (`prf_salt_b64`), `WhisperCiphered`, `BoxKeyWrapped`, `VaultKeyWayinWrapped`, `VaultKeyLeaseWrapped` and
  `PassphraseCleartext`. A brand exists only for the compiler: at runtime the schema is the same one. It makes the compiler refuse one
  role's salt or wrap where another's is wanted (a wayin's wrap where a lease's goes, a passkey's salt where a passphrase's goes) and
  plain text where a parsed passphrase is wanted. Nothing at runtime refuses a mix-up.
  (2) In `src/`, each value gets its brand by a parse of its own output with the field's validator: a fresh salt in
  `mintedPassphraseHeader`, a passkey's salt from its checked answer, each wrap in `wrappedWith`, `Lease.cipheredWith` and
  `sealLeaseRecord`. A stored record gets its brands from its record's parse, as before. The only casts are in tests, which plant
  damaged values on purpose.
  (3) `passphraseKeyOf`, the one function that hands a passphrase to the key deriver, takes a `PassphraseCleartext`.
  `PassphraseProving.seal` parses the passphrase it is handed (`passphraseCleartext`; anything not text is refused `bad_option`,
  quoting nothing) and passes on only the parsed value. A host's `KeyDeriver.deriveKeyBytes` still takes a plain string. The
  cleartext check accepts a blank passphrase; whether a blank one is wrong is the gating's to say, as before.
  (4) A salt's check in the record stays its shape only (non-empty text). Its length and base64url form are still judged per wayin
  (`isDamaged`, `checkedPassphraseHeader`, `checkFreshSalt` (amended 2026-10-27 (validator_ducks): now `freshPasskeyAnswer.parse`, `src/shapes/vault.ts` (amended 2026-10-28 (validator_names): `src/proving.ts` when this was written), run inside `PasskeyProving.seal`'s try, so the PRF bytes are zeroed when it refuses)), so a salt of the wrong length or not base64url leaves that wayin
  `damaged_wayin` while the vault's other wayin still opens, where checking it in the record would make the whole vault record damaged.
  Amended 2026-11-07 (devicedb_idb): a passphrase wayin's `salt_b64` is now checked in the record, as 22 to 43 base64url characters
  (`^[A-Za-z0-9_-]{22,43}$`, 16 to 32 bytes unpadded) by its text alone, with no decode, and a record whose salt fails is `bad_record`; a passkey's `prf_salt_b64`
  stays non-empty text, judged per wayin as above. A key deriver's spec must ask for 16 to 32 `salt_bytes` (`MinSaltBytes` = 16, `src/helpers/consts.ts`), and fewer is refused at
  setup; the default Argon2id deriver makes 16. The Argon2id spec in `src/deriver/shapes.ts` still allows a minimum of 8 (`MinArgon2SaltBytes`), so a deriver of 8 is refused by the Bank.
  Amended 2026-11-07 (docblock_trim): a passphrase salt is exactly 16 bytes for every key deriver (`PassphraseSaltBytes`, `src/helpers/consts.ts`; RFC 9106's recommendation for Argon2id),
  and the range, `MinSaltBytes` and `MinArgon2SaltBytes` above no longer hold. A deriver's `salt_bytes` (in `keyDeriverSpec`, `src/deriver/shapes.ts`, and in the host deriver `guardKeyDeriver`
  checks through `keyDeriverShape`, `src/shapes/shapes-core.ts`) must be 16; a stored `salt_b64` must be exactly 22 base64url characters, by length and pattern without decoding; a salt that
  still fails to decode (stray trailing bits) is refused `bad_record` by `saltBytesOf` (`src/models/proving.ts`) before the deriver is asked. The derivers' own per-call salt-length
  check (`checkSaltFits`) is gone. The pin may be relaxed if a host asks for another length.
  (5) `vault_tok` and `revision_tok` stay plain strings, since a host's storage adapter handles them. Their check refuses an empty one
  with its own sentence ("A token is minted by safebyok, so it can't be empty"), quoting nothing.
* 2026-10-26 (zod_classic, branch `20261026-zod_classic`, stacked on PR [#273](https://github.com/mrflip/safebyok/pull/273)): **stored records parse
  strict; a refusal repeats only keys shaped like our field names; classic Zod loads and sets its global locale.**
  (1) Every stored-record schema (vault props gated and gateless, the passphrase and passkey wayin records, the tombstone, the box record, the
  lease record, the device record, `ciphered`) is a strict object (amended 2026-10-28 (validator_names): `Ciphered` when this was written): a field this version does not write is refused on the way in (a `VaultDB` verb
  `bad_record`, a box `invalid_box`, before the adapter sees it) and reads back as damage (`damaged_vault`, `damaged_box`), where an unknown field
  was silently stripped. A lease or device record in this device's store holding an unknown field is discarded and read as absent, as any lease
  or device record failing its check already was; for the device record that drops its `highest_vault_epoch` rollback watermark. This leans on
  the rule that any change to a stored shape bumps `format`.
  Amended 2026-10-27 (security_notes), PRs [#274](https://github.com/mrflip/safebyok/pull/274) and [#279](https://github.com/mrflip/safebyok/pull/279):
  the rule for the device record is written down (the core `README.md`, where the `DeviceDB` is described, and the device record's doc block):
  a field added to it moves its `format` on. A bump does not keep an older build's watermark either, since a build discards a record in a format
  it does not know as it does one with an unknown field, so each new field costs older builds the watermark until their next read raises it
  again. The #274 review found no new attack window in it: whoever can add a field to a device record can delete its row.
  (2) amended 2026-10-27 (restyle thread 14, [#287](https://github.com/mrflip/safebyok/pull/287)): superseded, no refusal repeats a key or value from its input; see the entry at the top. Stood until then: a refusal repeats a key only when it is shaped as one of the package's own field names: snake_case words (`salt_b64`) or camelCase
  (`maxWhisperBytes`, `vaultDB`), each word letters ending in at most three digits, 32 characters at most (`packages/safebyok/src/checks/validator.ts`:
  `isSayable`, `SnakeFieldname`, `CamelFieldname`, `sayable`); any other key in a failing path or an unknown-field list is said as "(a name not
  repeated here)". This replaced `/^[A-Za-z_]\w{0,63}$/`, which would have repeated a key like `ghp_` plus 36 characters. It is a shape heuristic: a
  key of lowercase letters only, 32 characters or fewer, is still repeated. `Bank.make`'s unknown-option refusal now names an unknown key through
  the same `sayable` (it named every unknown key raw), and the per-call option checks (`hello`, `ensureUnlocked`, `demandConsistentWith`, `putBox`
  props, `Box.seal` props) no longer use Zod's `Unrecognized key: "..."` text, which quoted each unknown key raw.
  (3) A refusal of a record read back from storage, or of an adapter's answer, now carries as its `cause` the record check's own `bad_record`
  `VaultError` (its message names each failing field with Zod's English sentence; `meta.fieldnames` lists the fields; no value is quoted), where
  it carried Zod's `ZodError`, whose issues held unknown keys raw. Outgoing `bad_record` refusals from a `VaultDB` verb carry that cause too.
  (4) `zod/mini` is gone from every package's `src/`; the core and `safebyok-indexeddb` import classic `zod` (`^4.6.7`). Importing safebyok now loads
  classic Zod, which sets Zod's global locale (`z.config`) to English on load; a host's own `z.config` still wins for its own schemas, and the
  `Validator` refusals pass Zod's English locale per parse, so a host's error map (which could quote input) is never used in a safebyok refusal
  message. Validators whose call sites still use `safeParse` throw their own hand-written messages, never Zod's text.
  (5) The `Validator` factory's wrapper of each schema is now `schema.clone()` (a distinct Zod schema over the same definition) with its own
  `parse` overridden, where it was `Object.create(schema)`, because Zod binds methods such as its JSON Schema processors to the original instance.
  `safeParse` stays Zod's own.
* 2026-10-26 (restyle sprint, thread 2, branch `20261026-validator`, [#273](https://github.com/mrflip/safebyok/pull/273)): **a `Validator` factory
  refuses without quoting its input, and classic Zod 4.6.7 is a peer.**
  A failed `parse` of a `Validator` (`packages/safebyok/src/checks/validator.ts`) throws a `VaultError` of the call's kind. Its
  message names each failing field's path and the check's sentence (up to eight, counting the rest), and `meta.fieldnames` lists
  the paths. It never quotes an input value: Zod 4.6.7's own messages name a type, a limit or the allowed values, and an issue
  carries `input` only under `reportInput`, which is never passed. Each parse passes Zod's English locale as a per-parse error
  map, so a host's global `z.config({ customError })`, which could quote the input, never shapes our messages. A path step or
  unknown key (amended 2026-10-27 (restyle thread 14, [#287](https://github.com/mrflip/safebyok/pull/287)): superseded, see the entry at the top; no key from the input is repeated) is repeated only when it is shaped like one of our field names (`/^[A-Za-z_]\w{0,63}$/`; amended 2026-10-26 (zod_classic):
  now `isSayable`, see the entry of that date); any other key could be the
  caller's data (a record's key, a pasted secret) and is said as "(a name not repeated here)". The refusal carries no `cause`,
  since the `ZodError` holds the input. `safeParse` and `parseAsync` stay Zod's own and are not refusals, so a host calling them
  gets Zod's errors as Zod makes them. Classic Zod `^4.6.7` is now a peer of `safebyok` and `safebyok-indexeddb` (the Coach's
  ruling in the 2026-10-25 restyle session; it replaces the `^4.0.0` peer of 2026-10-14), and the core bundles classic beside
  `zod/mini` for one thread (about 15 kB brotlied more on `Bank`), where the 2026-10-15 entry has the core's lint refuse classic
  in `src/` (amended 2026-10-26 (zod_classic): `zod/mini` is gone from every package's `src/`, and the lint refuses it there). The kit leaves out the `zod` namespace object, which would carry every Zod locale.
* 2026-10-24 (primitives sprint, thread 10, react, branch `20261024-react`): **the put_passkey dialog makes the passkey before the passphrase is checked.**
  `GatingModal`'s `PutPasskeyForm` (`packages/safebyok-react/src/gating-modal.tsx`) calls `createPasskey()` at each submit, straight
  from the submit's user gesture as WebAuthn requires, then hands the passphrase and the new passkey's PRF answer to the
  `put_passkey` gating's attempt; the core checks the passphrase (`demandOpens`) before it seals the passkey proving. After a wrong
  passphrase the core leaves the PRF answer unspent, but the dialog keeps none across attempts (a secret answer is not held in React
  state between submits), so a typo leaves an unused credential on the authenticator (useless to the vault) and the next submit makes
  another. One submit runs at a time (a ref guard), so one press never makes two passkeys. The relying party is named for the vault's
  `applabel` at the page's own domain; the user entry is `passphraseUsername` (default "u1 (main vault)"), never the host's sign-in name.
* 2026-10-24 (primitives sprint, thread 10, react, branch `20261024-react`): **every gating kind is asked through the provider's own dialog.**
  `change_passphrase`, `put_passkey`, `del_passkey` and `del_vault` join `unlock_vault` and `initialize_gate` in `GatingModal`, each proven
  by the current passphrase and shown only while the user's gesture is in hand (`navigator.userActivation`), as before. Amended 2026-11-08 (gating_snapshot, branch `20261108-gating_snapshot`): `BankProvider` no longer
  checks `navigator.userActivation.isActive` before it shows the dialog (the old `hasUserGesture`, which declined a gating at once with no live gesture); the dialog shows
  whenever a gating is open, and `askPasskey` and `createPasskey` are called synchronously inside the click on the dialog's button, so that click supplies WebAuthn's user
  activation. A programmatic `ensureUnlocked` with no gesture now shows a dialog, where it was declined unasked. A refusal the core
  leaves the gating open for (`correctableKindVals`; amended 2026-10-28 (validator_names): `CorrectableKindVals` when this was written) shows in place and nothing retries. Misuse, or a non-`VaultError`, reaches React's
  `onCaughtError` through `forBoundary`, which drops any `cause` (it may quote what the user typed); the report's source is named `GatingModal`.
* 2026-10-24 (primitives sprint, thread 10, react, branch `20261024-react`): **a declined gating's refusal is worded by kind.**
  `declinedError(gatingkind, asked)` (`packages/safebyok/src/gating.ts`) is still kind `vault_locked`; its message names what was asked and
  what remains, and quotes nothing the user typed.
* 2026-10-24 (primitives sprint, thread 10, react, branch `20261024-react`): **`vault.checkPassphrase` is retired from the core's public surface.**
  A field that asks strength as the user types calls `vault.tryCheckStrength(typed)`, whose `weak_passphrase` carries the checker's reason as
  its message. The vault still holds the checker to its contract: blank passphrases are weak unheard, a non-verdict is `bad_option`, and a
  throw is `unexpected_error` carrying nothing of it.
* 2026-10-23 (thread 9b, gating_followups, [#262](https://github.com/mrflip/safebyok/pull/262)): **a lease of an old gate is never shown as unlocked.**
  After this tab's own change to the ways in (a new `gate_epoch`), a lease in memory that no longer fits the new gate is
  dropped from memory, never forgotten from the device database, as the write is taken into the picture, so a change whose grant
  failed leaves the vault showing locked and not unlocked under a lease from the previous gate.
* 2026-10-23 (thread 9b, gating_followups, [#262](https://github.com/mrflip/safebyok/pull/262)): **one vault, one place.** `bank.ensureVault(draft)` refuses `bad_option` when
  the draft names a `vaultDB` or `deviceDB` other than the stores the held (or being-born) Vault object was born from
  (amended 2026-10-26 (bank_per_user): the bag may name neither, and any field in it named as a store (`vaultDB`, `deviceDB`, or a name ending `db` in any case) is refused `bad_option`; see the entry at the top; amended 2026-10-27 (restyle thread 14, [#287](https://github.com/mrflip/safebyok/pull/287)): that refusal is gone, the bag's store-named fields are ignored; amended 2026-10-27 (thread 17, validators_trim): ignored no longer, the first bag is strict and any field in it beyond `vaultlabel`, `applabel` and `user_id`, a store among them, is refused `bad_scope`)
  (`packages/safebyok/src/bank.ts`), so a vault read from one store is never written to another. A Vault object found
  gone (deleted or remade) in the microtasks before its birth was filed is never handed out.
* 2026-10-23 (primitives sprint, thread 9, gating): **cleartext has one door: a gating's attempt.** No vault call takes a
  passphrase or a passkey's answer (`packages/safebyok/src/gating.ts`, `src/vault-opts.ts`); `Bank.make`'s
  `requestCleartext(gating)` replaces `getProof`, and the user's text reaches the package only as the argument of the typed
  attempt the host calls on the gating it was handed (`attempt`, `attemptPassphrase`, `attemptPasskey`), which seals it into
  a proving. A host's `requestCleartext` that throws, or rejects, is refused `unexpected_error` and is never
  logged, because it heard the passphrase. Amended 2026-10-23 (thread 9b, gating_followups, PR #262): **the refusal carries no `cause`.**
  It once kept the throw, so a host error such as "invalid: <typed value>" reached every waiting call's error and any error
  tracker; now `parseRequestCleartext` (amended 2026-10-27 (validator_ducks): `guardRequestCleartext`, `src/vault-opts.ts`, a guard only; the shape check is part of `Bank.make`'s one options parse) refuses every waiting call with nothing of the throw, as the
  strength checker's guard already does. The host's logger hears only that it threw, with `{ call: 'requestCleartext',
  refusalkind }` (the `refusalkind` only when the throw was a `VaultError`, else null). A gating still open when `requestCleartext` resolves is declined
  (`vault_locked`); a malformed argument is `bad_option`, quoting none of it. One gating is pending per vault; a second attempt
  while one runs refuses `attempt_in_flight`. Entries below that name `unlock()`, `putWayin()` with a passphrase, `Ask`, `attempt(proof)`
  or `getProof` describe the calls this replaced.
  Amended 2026-11-03 (gating, branch `20261103-gating`): `models/gating.ts` keeps this: `requestCleartextThrew` is an `unexpected_error`
  with no `cause`, as the host's `requestCleartext` heard the passphrase.
* 2026-10-23 (primitives sprint, thread 9, gating): **the pantry consult is the unlocking gating's first step, before the host is asked,
  and a lease that does not fit is left in the pantry.** The vault reads `deviceDB.tryGetLease`; then the gating must not have
  landed (a lock, a decline or a let-go during the read takes nothing up); then the one take-up predicate (`#fitsTakeUp`,
  `src/vault.ts`): the same `vault_tok` and `gate_epoch` as the gate in hand, a deadline past now + `renewMinutes`, and no
  later than now + `leaseHours`. A lease that fails it is never forgotten (no forget on a judgment: it may be another tab's), and
  its wrap is not tried; a damaged one refuses `damaged_lease` at first use. `#takeUp`'s `AbortController` is gone.
* 2026-10-23 (primitives sprint, thread 9, gating): **a `lock()` or `decline()` landing during any chain's `putLease` attaches no
  lease.** For unlock, first gate, change passphrase, and put or delete passkey, the real gating replaced thread 8's
  placeholder gatings on every path, so the proving's demand on its gating (`src/proving.ts`, `grantLease`) refuses
  `gating_concluded` before and after the write; a lock landing then is also forgotten behind the write in the device database's
  order. A gate already stored stays stored: the change to the ways in landed, the lease did not.
  Amended 2026-10-23 (thread 9b, gating_followups, PR #262): **a lock wins over a failed wait.** `grantLease` takes the device database's
  `tryPutLease` answer as an Outcome and demands on the proving (and on the record's stamp) before acting on a failure, so a
  `lock()` or decline landing while the lease is written refuses `gating_concluded`, never the device database's refusal. A key
  deriver's or HKDF's failure during `PassphraseProving.seal` or `PasskeyProving.seal` is demanded on likewise (the vault's stamp
  at the seal's start, and the gating not landed) before it is thrown. A gating's attempt resolves with whatever its gating
  concluded with, so an attempt never reports success over a gating a lock concluded first. `seal` requires its `{ gating }`, with no
  default to a gating that never lands, so no later internal caller can reopen the hole by omitting it.
* 2026-10-23 (primitives sprint, thread 9, gating): **each attempt reads storage afresh first.** `hello({ staleMinutes: 0 })`
  through the refresh join (the `freshen` gating tool's closure in the Vault constructor; amended 2026-10-28 (vault_refresh): was `#freshen`, same behaviour), then a demand that the Vault object is not gone and the gating has not landed, so a
  passphrase another device has replaced opens nothing here; a vault whose gate another device set while the user typed
  refuses a first gate `gate_made_elsewhere` without trying the typed text against the winner's gate.
* 2026-10-23 (primitives sprint, thread 9, gating): **the order of checks and seals within a chain.** `change_passphrase` seals and checks
  the current passphrase (`demandOpens`) before it derives the next; `put_passkey` seals and checks the passphrase before it
  seals (and zeroes) the new passkey's answer, so a typo returns to the dialog with the answer unspent; the strength check
  runs before any derivation. `same_passphrase` compares the two strings the user typed in this tab with `===`: no
  attacker observes it, and no constant time is used (the spec has it so). The seals of a chain share no junction.
  Amended 2026-11-03 (gate_changes): the refusal carries no secret material, and as a correctable refusal (`MSX.correctableKindVals`) it
  leaves the answer unspent so the dialog can be tried again.
* 2026-10-23 (primitives sprint, thread 9, gating): **deleting a vault is proven by its passphrase.** `del()` raises a `del_vault`
  gating: the passphrase is sealed and checked, then `delVault` expects `{ vault_tok, gate_epoch }` (a stale tab's old
  passphrase cannot delete). The gating concludes with success first; then the vault locks (the lease forgotten) and the Vault
  object goes. A forgotten passphrase can therefore no longer delete a sound vault from the client; `delDamagedVault`
  remains for props that fail their checks, and `safebyok-react`'s start over is off pending a ruling.
  Amended 2026-11-03 (gate_changes): in `models/vault.ts` the passphrase's proof is a client-side confirmation only; the vaultDB is
  conditional on the revision and checks no proof. the `del_vault` act locks first and the delete follows, where this entry has the lock
  after it; a refused delete leaves the vault locked. See the 2026-11-03 (gate_changes) entry on `del_vault`.
  Amended 2026-11-13 (bank_docs, sprint bank_world): a vault has no gate and no passphrase of its own, and no `del_vault` gating exists: the passphrase or passkey proves the bank (`unlock_bank`, `del_bank`, and the gate changes), and `delVault` stores no key and removes none; there is no `gate_epoch`. See the 2026-11-13 entry on deleting a vault. `delDamagedVault` is not part of the delete described here.
* 2026-10-23 (primitives sprint, thread 9, gating): **a grant the device database refuses after a change to the ways in landed is warned of, not
  thrown (today's contract).** For change passphrase and put or delete passkey, a `storage_unavailable` or `storage_blocked`
  from `tryPutLease` after the gate was stored is logged through the host's logger as a warning, the vault left locked on this
  device; a grant stopped by `gating_concluded`, or by the vault moving on, still throws. The warning carries the call and the
  refusal, no key material. Amended 2026-10-23 (thread 9b, gating_followups, PR #262): the demand on the gating now comes first, so a
  lock landing during the write is `gating_concluded`, no longer a refusal swallowed as this warning over a gating already concluded
  (see the entry on `putLease` above).
* 2026-10-22 (thread 7b, bank_provider, [#259](https://github.com/mrflip/safebyok/pull/259), stacked on #258): **`safebyok-react` holds a Bank, not
  a Vault object, and a vault deleted elsewhere is no longer asked for again by the app on its own.** `BankProvider`
  (`packages/safebyok-react/src/bank-provider.tsx`) makes one `Bank.make` per signed-in user and lets every vault go
  (`bank.closeVaults()`) on sign-out, a user change, a bank made anew (a shaping prop changed) and unmount; its
  `onBadNews` and `getProof` (amended 2026-10-23 (thread 9, gating): now `requestCleartext`) handlers are still held through refs and gated per bank, so a vault of a bank let go tells
  no bad news and asks for no proof (declined) and the next user's handler never hears the last user's vault.
  `useVault(vaultlabel)` returns the bank's entry (starting, timely or refused) and asks the bank for it only while the
  bank holds none. **A refused entry stays refused until the app asks again: `vault_gone` and `vault_remade` are no
  longer re-ensured automatically**, so a deletion on another device never silently births a new, novel, gateless vault
  on this one that nobody asked for (the only automatic ask left is the dialog's explicit "start over"; see the
  entry on starting over, amended the same day). Misuse (a refusal whose family is 'misuse', `unexpected_error` included) is
  thrown in render to the nearest error boundary; conditions and bad news land in the entry. `useBank()` hands a host
  `bank.ensureVault`, `bank.delDamagedVault` and `bank.clearCachedVault`; the last forgets the device record and weakens
  the rollback check until the next birth (see the rollback entry), so it is for the user's or the host's say only.
  In `packages/safebyok/src/bank.ts`: **a bank `subscribe` listener that calls `bank.ensureVault` synchronously no longer
  recurses.** A birth is held in its entry before anything is published and begins a microtask later (`#settleBirth`);
  a birth let go in the task that asked for it (React StrictMode's rehearsal) reads nothing from storage and its
  caller is refused `vault_gone`. **`bank.delDamagedVault(draft)` / `tryDelDamagedVault`** is the standalone
  `delDamagedVault` over the bank's own vaultDB and deviceDB (through the shared `delDamagedVaultIn(scope, vaultDB,
  deviceDB)` in `del-damaged-vault.ts`), with the same refusals; the entry is let go only once the delete succeeds, and a
  sound vault still refuses `bad_option` and keeps its Vault object.

* 2026-10-22 (thread lease_box, branch `20261022-lease_box`, stacked on #253): **the Vault exposes its live `Lease`
  as `vault.lease` (null when locked).** A host holding it can decipher any box ciphertext of this vault bound to
  its visible fields while the vault is unlocked, which `getWhisper` already allows. The Lease keeps its record and
  leaseKey in private fields, so `{ ...lease }`, `JSON.stringify` and a logger show only scope, `vault_tok`,
  `gate_epoch` and the deadline. Amended 2026-10-22 (lease_box rework): **the Lease's public `record` getter is
  removed.** A review found it handed out `lease_key` (non-extractable, but usable to `unwrapKey`) and
  `vault_key_lease_wrapped`, so a holder of the Vault object could, through the public `vault.lease`, unwrap the
  vaultKey extractable and export it. A Lease now yields its record through no getter, field, spread or JSON; the
  vault puts the record that `sealLeaseRecord` returns and makes its Lease from what `deviceDB.tryPutLease` answered
  (amended 2026-10-22 (lease_box review): no file in `src/` calls the module-internal `leaseRecordOf(lease)`, which
  only tests use and no package entry point exports). A test walks every field and getter reachable from an unlocked Vault object (its lease and snapshot
  included) and finds no CryptoKey and no wrapped key. `box.record` still hands out the box's wrapped boxKey and
  ciphered whisper, which is what storage holds. Same-origin code in a browser with the IndexedDB device database can
  read the stored lease record directly, as before (amended 2026-10-22 (lease_box review): so can a host's own
  `DeviceDB`, which is pluggable: its `putLease` and `getLease` are handed every lease record, `lease_key` and the
  wrapped vaultKey included, as their job requires). Amended 2026-10-22 (box_seal): **`vault.lease` is no longer
  public; the headline and the holder sentences above no longer hold.** The getter is removed and the Lease is the Vault
  object's own again: a host reaches no Lease, and so cannot decipher a box ciphertext through one; what an app reads
  of it is `vault.askPassphraseAt` (the deadline, from the snapshot) and `vault.leaseMillis`. The package reads the
  Lease through a module-private WeakMap registry (`src/held-lease.ts`): `registerLeaseGetter(vault, getLease)`, called once
  in the Vault constructor with the first registration winning, and `heldLeaseOf(vault)`, used by `Box.seal`,
  `box.extractWhisper()` and a damaged lease dropping itself; exported from no entry point. The walk test above now
  finds no Lease either. Each copy of the package has its own registry, so a Vault object from one copy reads as locked
  to a Box of another.

* 2026-10-22 (primitives sprint, thread 5 (demand)): **storage is the ground truth, and the vault argues with none
  of it: every call demands, synchronously and at each of its steps, that the stored vault still has the stamp of what
  the Vault object holds.** A write storage refuses as stale is refused as it came (`stale_write`), and the vault reads nothing
  after it: the old catch-up refresh is gone. Every thing the vault hands out (a box, a lease, a listing's entry)
  carries the stamp it was made under, `{ scope, vault_tok, vault_epoch, gate_epoch }`, and
  `vault.demandConsistentWith(thing)` refuses it as `vault_gone` (deleted), `vault_remade` (deleted and made anew),
  `gate_moved` (a way in changed) or, for a thing bound to the lease, `vault_locked`. A call makes the demand
  before and after each wait it holds; none of it is a repair, and none of it reads storage. A demand failure is
  logged by its kind and the call only, never the thing's fields (`packages/safebyok/src/vault.ts`, *Vault:
  demand*). Amended 2026-10-22 (box_seal): a box's stamp is no part of its record and is not authenticated; it is
  non-enumerable on the Box object and read for this demand only (see the box ctx entry).
  Amended 2026-10-22 (bank): **a Vault object holds one `vault_tok` for its life.** A refresh that finds the vault
  deleted (`getVault` null) or another `vault_tok` (deleted and made anew) makes the Vault object gone for good:
  every call refuses `vault_gone` or `vault_remade`, the lease is dropped from memory (not forgotten), the watch ended,
  and a prompt up is landed on as a lock lands. The bank births a new Vault object when asked
  (`packages/safebyok/src/bank.ts`); the old one is never repaired (the Coach: "same scope, other vault_tok is a new
  life: reload").
  A gone Vault object writes no lease: `#grantLease` demands that the object is not gone before `putLease`, and
  `#takeOwnPut` takes nothing into the gone object's picture, so a change to the wayins that lands as the vault is
  deleted leaves no fresh lease row in the DeviceDB (`packages/safebyok/src/vault.ts`).
  Amended 2026-10-23 (proving_gate): **`proving.grantLease()` makes two demands before `putLease`**: on the proving
  (its header still carried by the gate, its gating not landed: refusal `gating_concluded`) and on the stored lease
  record's stamp (`vault.demandConsistentWith(stampOfRecord(record))`), synchronously with nothing awaited between
  them and `putLease`, and again on the stored record after the write.
* 2026-10-22 (primitives sprint, thread 5 (demand)): **`lock()` acts before it returns, and the device's forget of
  the lease is issued last.** In order, with nothing awaited between: the lease in memory is dropped and its expiry
  disarmed, a lease take-up under way is stood down (amended 2026-10-23 (thread 9, gating): by the gating landing, no abort controller), the prompt up (if any) is landed on, and the snapshot swaps to
  locked; only then is the pantry's forget (`DeviceDB.tryDelLease`) issued, and its promise is what `lock()` awaits
  (`#lockNow`; `del()` locks through it too). Because a device database applies one scope's calls in the order made, a
  lease write already issued by an unlock under way is forgotten behind it. The grant demands the vault's stamp and its
  prompt immediately before and after that write, and no longer forgets its own lease. Amended 2026-10-22 (box_seal):
  **a lock stops a `putBox()` or `delBox()` at each wait named here, and not the write.** A `putBox()` refuses
  `vault_locked`, writing nothing, when a lock lands while it waits on `getProof` (amended 2026-10-23 (thread 9, gating): now the gating handed to `requestCleartext`, here and at the `delBox()` wait below), `VaultDB.tryGetBox` /
  `box.extractWhisper()`, or `Box.seal`; a `delBox()` when it lands while it waits on `getProof`. Once
  `VaultDB.tryPutBox` / `VaultDB.tryDelBox` is sent a lock does not stop it: it lands or refuses as storage decides, and a
  stale `putBox()` still refuses `stale_write` and never lands. (Amended 2026-10-22 (box_seal): this once said "at every
  step before its write"; `#ensureUnlocked`'s pre-prompt hello and lease take-up are not among the named waits.)
* 2026-10-22 (primitives sprint, thread 5 (demand)): **drops are memory-only; only a lock forgets the pantry's
  lease.** The expiry at the deadline, `close()`, a demand that finds the lease ended, and a read that finds the
  lease revoked (the pantry holding none or a newer one, the ways in changed, the vault deleted or made anew) each
  drop the lease from memory and forget nothing, because an unconditional forget on a judgment could take another
  tab's fresh lease. A lease left in the pantry that names an old `gate_epoch` or `vault_tok` is never taken up
  (take-up checks both) and is discarded by the next take-up. `lock()` (and `del()`, which locks as it does) forgets,
  as does a lock for untrusted storage (`identity_revoked`, `rolled_back`: `#heedRefusal`; amended 2026-10-28 (heed_inline): now `#onStorageRefusal`).
  Amended 2026-10-22 (bank): **`close()` and `vault_closed` are gone; `rolled_back` is now `vault_behind`.**
  `bank.closeVault`, `closeVaults` and `reopenVault` let a Vault object go with the same memory-only drop (the lease
  stays in the DeviceDB for the next birth), and every call on it then refuses `vault_gone`. `tryHello` / `tryRefresh`
  and `ensureLease` check after their read, and `ensureLease` after its lease take-up, so a let-go Vault object never
  raises a prompt or reports a read as success (guarantees audit risk 10). A refresh that finds the vault deleted
  (`getVault` null) or another `vault_tok` makes the Vault object gone for good by the same drop (below, in the
  demand entry).
  Amended 2026-10-24 (refresh_rulings): **a refresh no longer revokes on a deadline.** It drops the lease in hand (memory only, nothing forgotten)
  only when this device's store holds no lease (a `lock()` in another tab), or one under another `vault_tok` or `gate_epoch`, or the vault props
  read show other ways in. It no longer compares deadlines (`ask_passphrase_at`), so another tab's unlock or renewal does not drop this tab's
  lease: this tab keeps its own until its own deadline, then its next call takes up the other tab's lease from the device database without
  asking. A read begun before the lease in hand was taken still changes nothing (the `leasesHeld` count; see the entry "a pantry read older
  than the lease in hand cannot revoke it", whose newer-lease clause this supersedes). Loosening, accepted: a `lock()` and an unlock both done in
  another tab before this tab's next read leave this tab unlocked, as the store again holds a lease under the same ways in. The comparison reads
  only the stored record's `vault_tok` and `gate_epoch`; no key material is compared or logged.
* 2026-10-22 (primitives sprint, thread 5 (demand)): **a read older than the vault props in hand is ignored, never
  judged, and a Vault object holding newer props does not notice storage rolled back beneath it.** A read of the
  same `vault_tok` at a lower `gate_epoch` or `vault_epoch` (one served before this tab's own write and answered
  after it) changes nothing and refuses nothing; the test runs before the device record's `vault_behind` check
  (amended 2026-10-22 (bank): the mark and `rolled_back` are retired; the refresh reads the record before `getVault`), so it is
  never a false `vault_behind`. Consequence: the Vault object keeps proving against the newer props it holds, so a
  removed way in stays removed on it, and its writes of the gate expect the newer epoch and refuse as stale. A Vault
  object made anew still refuses the older copy as `vault_behind`, if the record has seen a higher `vault_epoch`. Box writes expect no epoch and land in
  rolled-back storage (already noted as relaxed: a restored backup that rolls back boxes alone goes unnoticed).
  Amended 2026-10-24 (refresh_rulings): **the behind check now runs BEFORE the older-read test, so this entry's consequence no longer holds.**
  The refresh (`#doRefresh` / `#applyVault`, `packages/safebyok/src/vault.ts`; amended 2026-10-28 (vault_refresh): were `#judgeStored` / `#takePicture`) tests `vault_behind` (a read whose `vault_epoch` is below the
  device record's `highest_vault_epoch`) first. Before, a Vault object that had seen the newer copy (say epoch 6) and read storage restored to
  epoch 5 ignored it as a late read of its own write for its whole life: gate writes refused, but it kept listing the restored boxes, and a
  `putBox` without a whisper could write into them. Now it refuses `vault_behind` and locks (lease dropped and forgotten from the device database), as
  other tabs and a fresh birth already did. The false alarm the old order guarded against (a read served before this device's own write,
  answered after) stays prevented: the device record is read before the fetch is issued, so a raise by this device's own write is never held
  against a read served before it. Residual: a lagging read replica serving a copy below the device record now locks a tab holding the newer
  copy (a false alarm; the next `hello` after the replica catches up reads afresh, and the user unlocks again). The host's path is unchanged:
  `bank.clearCachedVault` accepts a restore made on purpose. Two checks swapped; no new mechanism.
* 2026-10-22 (primitives sprint, thread 5 (demand)): **a pantry read older than the lease in hand cannot revoke
  it.** A refresh judges the pantry (this device's store of the lease) only when its read began at or after the
  moment the lease in hand was granted or taken up, by the vault's clock, or when the pantry holds a lease newer than
  the one in hand; otherwise a refresh in flight across this tab's own unlock (common on a first unlock over a
  store that rings on its own writes) would re-lock the tab at once. Narrow cost: a lock in another tab landing in
  the same clock millisecond as this tab's grant may be seen only at the next read.
* 2026-10-22 (primitives sprint, thread 5 (demand)): **a cancel landing while an attempt writes its lease leaves
  that lease in the pantry.** A prompt ended (Cancel) after the attempt's last demand before the write does not
  forget what the write stores: this tab stays locked in memory, and the next `ensureLease()` takes the lease up
  without a prompt. A lock landing then forgets it behind the write (previous entries). This is the sprint's
  narrowing, "cancel declines this prompt only".
* 2026-10-22 (primitives sprint, thread 5 (demand)): **the lease take-up keeps its own abort guard until the
  gating owns it.** `ensureLease()` and the first hello take a stored lease up under an abort signal that `lock()`,
  a grant and `close()` stand down, so a lock landing while the pantry is read is never undone by the take-up, which
  installs nothing and discards no lease once stood down. It is the one guard kept from the old machinery, because
  no demand can see a lock from a take-up that holds no lease; a later thread moves the pantry consult inside the
  prompt's gating. Amended 2026-10-22 (lease_box): **a take-up no longer unwraps the lease.** A lease read from the
  device database is taken up on its `vault_tok`, `gate_epoch` and deadline alone, without trying its wrap. A wrap that
  will not open is found at the lease's first cipher or decipher, refused `damaged_lease` (bad news), and the vault
  then drops that lease as `lock()` does (memory, prompt, and a forget from the device database), only when it is the
  lease the vault holds now; a newer lease is in force. Before, the take-up opened the wrap and discarded a damaged lease
  with a warning. `sealLeaseRecord(vault, held, vaultKey)` (internal; replaces `Lease.grant`) makes the record;
  the vault writes it and makes its Lease from what the device database answered. The wayin still unwraps a
  non-extractable `sessionKey` beside the extractable transient key; the `sessionKey` is now unused.
  Amended 2026-10-22 (bank): **a stored lease is taken up only if it fits, and `close()` is gone from the list above
  (a let-go Vault object is checked after the take-up instead).** At birth (guarantees audit risk 3), and in
  `ensureLease`'s take-up by the same predicate (amended 2026-10-23 (thread 9, gating): the one predicate, `#fitsTakeUp`, which also asks the deadline to be past now + the call's `renewMinutes`; see the entry on the pantry consult), a stored lease is taken up only when its
  `vault_tok` and `gate_epoch` match the gate, it has not ended, and its deadline is no later than now +
  `leaseHours`, so lowering `leaseHours`, or a clock stepped back, does not honour a longer lease
  (`packages/safebyok/src/bank.ts`, `src/vault.ts`). At birth a lease that does not fit is left where it lies, never
  forgotten (audit risk 9: it may be another tab's, or of another life); its wrap is not tried, and a damaged one
  refuses `damaged_lease` at first use.
  Amended 2026-10-23 (thread 9, gating): **the take-up's abort guard is gone: the pantry consult is the gating's first step.** See the
  entry on the pantry consult; `#takeUp`'s `AbortController` no longer exists, and a landed gating takes nothing up instead.
* 2026-10-22 (thread store_verbs, branch 20261022-store_verbs): **a deleted vault leaves a tombstone, and `vault_epoch`
  is the record of a life.** The vault props carry `vault_epoch`, a counter the store, never the writer, moves up
  by one on every write of the gate (`putVaultProps`) and on `delVault`; no box write moves it. `delVault` leaves
  `{ format 'safebyok-tombstone-v1', scope, vault_epoch }` in the vault's place (a row in the vault props' row for
  key-value adapters, a table of its own in Postgres and Convex), and the next `ensureVault` of the scope starts a
  new life with the counter carried on, so it never goes down across a deletion. The tombstone holds no
  `vault_tok`, so no expectation can name it: `putVaultProps`, `putBox`, `delBox` and a second `delVault` over
  it all refuse as over no vault, which is how a stale writer is kept from reviving a deleted vault.
  `getVault` reads a tombstone as no vault (`Expectations.isTombstone`, `Expectations.tombstoneOf`,
  `packages/safebyok/src/expectations.ts`; VAULTDB.md 3.1, 3.2, 3.5).
  Amended 2026-11-13 (bank_docs, sprint bank_world): `delVault` still leaves the vault's tombstone, and deletes that life's box rows; no gate or key is deleted with it; see the 2026-11-13 entry on deleting a vault.
* 2026-10-22 (thread store_verbs, branch 20261022-store_verbs): **`delVault` expects `{ vault_tok, gate_epoch }`,
  and `delDamagedVault` expects the `vault_tok` alone.** A delete proven against a gate another device has since
  changed (an old passphrase in a stale tab) refuses as stale and cannot delete the vault. The one path with no
  gate to name, `delDamagedVault` over props that fail validation, passes `gate_epoch: null` and counts a
  `vault_epoch` it cannot read from zero, so a damaged vault's tombstone can carry a counter lower than devices
  have seen. Left as an open matter for the Coach. Amended 2026-10-22 (bank): **`del()` is `vaultDB.delVault`
  expecting `{ vault_tok, gate_epoch }`, then lock (the lease forgotten), then the Vault object is gone; a stale delete
  now locks nothing** (before, it locked first, so a refused delete still forgotten this device's lease). The device
  record is raised to the tombstone's `vault_epoch` after it (see the rollback check entry).
  Amended 2026-10-23 (thread 9, gating): **`del()` is a gating, `del_vault`, proven by the passphrase** (see the entry on deleting a vault);
  the delete still expects `{ vault_tok, gate_epoch }`, and the lock follows the gating's success.
  Amended 2026-11-13 (bank_docs, sprint bank_world): a vault has no gate, so `delVault` no longer expects a `gate_epoch`; see the 2026-11-13 entry on deleting a vault.
* 2026-10-22 (thread store_verbs, branch 20261022-store_verbs): **a restored backup is not noticed by every device,
  and the host must wipe what it restores.** `vault_epoch` moves only on writes to the gate and on deletion, so a
  restore that rolls back boxes alone under the same gate is seen by no device (the toldjaso entry 1, already
  ruled "left for the audit"). The README ("A deleted vault's tombstone, and restoring a backup") tells a server
  that restores a backup to wipe the restored vaults (props, boxes, tombstones) rather than serve them, because a
  restored vault shows an older counter than devices have seen and a vault deleted since the backup comes back.
  It also tells a host deleting a user's data to sign the user out first and remove tombstones with the rows,
  since rows removed straight from the tables leave no tombstone and no counter to carry on. Nothing in the
  package enforces either.
* 2026-10-22 (thread store_verbs, branch 20261022-store_verbs): **the first unlock is two writes, so a gateless
  vault can be stored.** `ensureVault` stores a vault gateless (no wrapped vaultKey, no way in), and the
  first gate is then written over it by `putVaultProps` expecting `gate_epoch` 0. Between the two writes, or for
  good if the second never lands, the gateless props stay stored; `getVault` reads them as no vault yet, and the next
  first unlock sets its passphrase over them. The wayin is sealed before the first write, so a failing key
  deriver creates nothing. Gateless props carry no secret. Amended 2026-10-22 (bank): **the first gate write is one
  `putVaultProps` expecting `{ vault_tok, gate_epoch: 0 }`, and a device that loses the race is refused
  `gate_made_elsewhere` without its typed passphrase being tried against the winner's gate.** After each wait
  (strength check, seal, write) the call demands that the first gate it made is still consistent with the vault record in hand (`packages/safebyok/src/vault.ts`). Before, a loser's
  passphrase was tried against the winner's gate and, if it opened it, unlocked. The refusal carries none of the
  stored props, so no wrapped vaultKey reaches an error. The device record is raised after this device's own gate
  write.
* 2026-10-22 (thread store_verbs, branch 20261022-store_verbs): **`idbDeviceDB.getLease` is ordered against
  `putLease` and `delLease`, and discards an unreadable row only in a transaction that re-checks it.** One
  scope's DeviceDB calls land in the order they were made (stated in the `DeviceDB` interface, checked by
  `describeDeviceDB`). `getLease` asks for its read before it sweeps stray rows, and deletes a row it found
  unreadable only inside one readwrite transaction that re-checks the row is still unreadable, so a lock's
  `delLease` or a newer `putLease` made after the read is never undone by that read's late discard (an undone lock
  would leave a lease the user locked). `packages/safebyok/src/idb.ts`, `device-db.ts`.
  Amended 2026-10-27 (device_db_class): **one conditional discard now serves both records and both stores,
  and `DeviceDB` is an abstract base class, as `AdapterVaultDB` is, not an interface.** The base class parses every lease and device record a store hands
  back (`leaseRecord`, `deviceRecord`; amended 2026-10-28 (validator_names): `LeaseRecord` and `DeviceRecord` when this was written); one that fails reads as none and is discarded through the store's `doDelUnparsed(scopepath, isSound)`
  hook, which deletes the row only if `isSound` is still false of it as read inside the same transaction. `memoryDeviceDB`, `idbDeviceDB` and a
  host's own `DeviceDB` discard alike. The base class files each row under its Scopepath and calls the store's `do*` hook before awaiting anything,
  so a store sees one scope's calls in the order the vault made them. The race it closes: `idbDeviceDB.getDeviceRecord` deleted an unreadable device
  record unconditionally, in a transaction that began only after its read resolved, so a `raiseDeviceRecord` made after that read but landing before
  the delete had its raised record (its `highest_vault_epoch`, the watermark that refuses a vault served behind what this device has seen) forgotten by
  it; `describeDeviceDB` now tests the race for each kind of record against both stores. A host's own `DeviceDB` used to hand back unchecked rows,
  which the vault left in place with a logger warning; now such a row is discarded silently, and the vault's warning ("lease could not be read ...
  left where it lies") remains only for a lease that reads but names another scope (`Lease.make` still checks it, and the `DeviceDB` base class
  checks a device record's scope; amended 2026-10-28 (vault_refresh): `deviceRecordFor` is gone, see the rollback-check entry below).

* 2026-10-22 (thread wire_meta, branch 20261022-wire_meta, commit 43746aff): **over GraphQL, what a refused write learned
  travels in the mutation's response `data`, and a GraphQL error carries no record.**
  Before, a `stale_write` put the winning vault props (both wayins' salts and wrapped vaultKeys: offline-guessing
  material) and the winning box (`box_stored`), and a full vault its `capacity`, in `extensions.meta`, which GraphQL
  servers, gateways and APM tools commonly log. The Coach ruled: move meta out of the error and into the body,
  available on success or failure. Amended 2026-11-07 (docblock_trim): that wire was replaced (`a227cfe56`), and
  none of the names above survives. Every
  operation of `safebyok-graphql`'s schema now answers one typed object, the same fields as its verb's `try*` answer
  (`ok`, `act`, `val`, `world`, `dbhas`, `req_params` (amended 2026-11-11 (vaultdb_asks): `ask`, a `SafebyokAsk` that never holds a record's payload; see the 2026-11-11 vaultdb_asks entry at the top), `err`), and a refusal of any kind is that answer's `err` field
  (`SafebyokErr`: `refusalkind`, `message`, and `meta` of `capacity`, `fieldnames` and `call` (amended 2026-11-12 (vaultdb_asks): `oplabel`, the verb that refused, such as `putVault`; `crossedErr`, `crossedErrOf`) alone, never a record or
  a cause), not a GraphQL error; there are no `landed` flag, `SafebyokPutBoxAnswer`, `SafebyokPutVaultPropsAnswer` or
  `SafebyokStoredRecord` scalar (the mutations are `safebyokPutVault` and `safebyokPutBox`). On a `stale_write` the
  winning rows travel as the answer's typed `world` and `dbhas` (`SafebyokVaultRow`, `SafebyokRow`), and a damaged
  row in a listing as a `SafebyokJson` of `damaged_rows`; `GraphQLVaultDB` checks the answer against the core's own checker
  (`DB.putBoxAnswer` and its kin) and throws the same VaultError, its `meta` holding `world` and `dbhas`
  again, so the VaultDB layer's `err.meta` is unchanged (amended 2026-11-12 (vaultdb_asks): a refusal's `world` and `dbhas` are not on `meta`; they ride on the answer, and on the error as `RowsOfRefusal`, a symbol property that is not enumerable, read by `rowsOfRefusal`, so a log of the error does not carry them). A GraphQL error, whose text can quote a variable sent (the
  record), is refused in the browser as `unexpected_error` with no cause, and a failed fetch as
  `storage_unavailable`, its cause naming only the error, the HTTP status and a code. Residual: the winning rows
  are in the response `data`, which a host's response logging can still write down; the package README does not
  say so. The Postgres route recipe and Convex already answer with the record in a body, not an error.

* 2026-10-22 (thread get_vault, PR [#244](https://github.com/mrflip/safebyok/pull/244)): **the vault props record has two shapes,
  and `getVault` reads props and box listing in one atomic step.** (1) `VaultProps` (format
  `safebyok-vault-v6`, unchanged) is checked by the core's Zod schema at every read and write as one of
  two shapes: *gated* (`gate_epoch` 1 or more, a passphrase wayin, a passkey wayin or null) or *gateless*
  (`gate_epoch` 0, `passphrase` and `passkey` both null). A record at a gated epoch with no passphrase
  matches neither, and is refused `damaged_vault` on read and `bad_record` on write. A gateless record
  holds no wrapped vaultKey, so nothing in it can be tried or opened. `VaultDB.ensureVault` first stores
  a vault gateless and refuses any draft that is not; the first gate is written over it by
  `putVaultProps` at `gate_epoch` 1 expecting 0, so of two devices setting the first passphrase at once
  exactly one lands (the conditional write) and the other is refused. The Postgres and Convex adapters
  still refuse any update that does not keep the `vault_tok` and move `gate_epoch` forward. (2)
  `VaultDB.getVault` and `ensureVault` read the vault props and the box listing in one atomic step (one
  Postgres statement, one Convex query or mutation, one IndexedDB transaction), so the two never name
  different vaults as handed back; nothing (the base class, the vault, or an adapter) compares or
  repairs the two afterwards. One narrow case: Postgres's `ensureVault`, when another device's vault
  props land after its statement's snapshot began, returns those props with the listing as of the
  snapshot filtered to their `vault_tok`, so the listing may lag but never names another vault. (3) A
  `putVaultProps` refused `stale_write` carries the stored vault props in `err.meta.vault_props_stored`
  (null for none), read in the same atomic step and checked as a read checks them. That meta holds only
  what a read by the same user would return: ciphertext and visible fields, never secret material.

* 2026-10-21 (thread trust_lines, branch 20261021-trust_lines, PR [#239](https://github.com/mrflip/safebyok/pull/239); amended 2026-10-21 (trust_lines): rebased on main, once stacked on [#225](https://github.com/mrflip/safebyok/pull/225)):
  **threat model, by party.** Storage and the backend are treated as hostile and defended by
  cryptography alone (AES-GCM, with the context bound as additional data). The host app is trusted but
  fallible: its inputs are checked once at the public entry and refused as misuse, and code past that
  boundary does not defend against it, since it shares the JS realm. Other tabs and devices are
  concurrent, not hostile, and are met by conflict detection (revision tokens, `stale_write`,
  `vault_mismatch`). The clock, `Box`, `Wayin`, `Lease` and boxlabel decisions of this thread are
  amended in place in the entries on each. Amended 2026-10-21 (trust_lines, second round): `Box`,
  `Wayin` and `Lease` hold a reference to their Vault and read scope, key deriver, lease length and
  time (the public `vault.now()`) from it, inside that same trust of the host's realm; the opened
  vaultKey is held only in a private field of an opened `Lease`; `vault_key_epoch` is removed from
  every stored record; a box's sidecar is a JSON object (`{}` for none; amended 2026-10-21 (trust_lines), third round: once any JSON value), bound by its key-sorted JSON (amended 2026-11-12 (sidecar_unsealed): not bound; see the sidecar entry of 2026-10-16).

* 2026-10-21 (thread checker, branch 20261021-checker): **one guard is the only caller of a host's
  strength checker, and a checker's `load` runs at every `hello()`.** (1) `guardStrengthChecker`
  (`packages/safebyok/src/passphrase-strength.ts`) is the only code that calls the host's checker.
  `Vault.make` wraps the host's checker once, bound to the vault's own scope. Amended 2026-10-21
  (checker2): the guarded check is the method `vault.checkPassphrase(typed)` (before, the getter
  `vault.strengthChecker`, type `GuardedStrengthChecker`, both gone); it validates its argument (a
  non-string is refused `bad_option`) and resolves `{ strong: true }` or `{ strong: false, reason }`
  (amended 2026-10-24 (thread 10): `vault.checkPassphrase` is retired; the guarded check is `vault.checkStrength(typed)`
  and its non-throwing form `vault.tryCheckStrength(typed)`, and a weak passphrase is refused `weak_passphrase` with the
  checker's reason as the refusal's message, no longer a `{ strong, reason }` result).
  `PassphraseProof.checkStrongEnough()` and `safebyok-react`'s dialog advice both ask it. The guard
  finds a blank passphrase (empty, or only spaces) weak before the host's checker hears it; hands the
  checker a frozen copy of the scope, frozen once at `Vault.make`; and throws a verdict that breaks
  the contract as `bad_option`, and a checker's throw, or a verdict getter's, as `unexpected_error`
  (amended 2026-10-21 (checker2): both were thrown as a `ThrownMistake`, an internal subclass of
  `VaultError`, never resolved as a refusal result, even from the `try` forms; amended 2026-10-21
  (try_forms): `ThrownMistake` is removed, and each is an ordinary `VaultError`, refused like any
  call: the `try` forms (`tryUnlock`, `tryPutWayin`, `tryEnsureLease` by way of `getProof`) resolve
  it as a bad Outcome, `ask.attempt` resolves it, the throwing forms throw it, and `safebyok-react`'s
  dialog meets it with its calm "Something went wrong" notice and reports it to React as it does any
  misuse), carrying nothing (no kind of the host's, `meta`, `cause` or text), because the checker
  heard the passphrase. Misuse family, it is never told to `onBadNews`. (2) A checker may carry an idempotent `load` (amended 2026-10-26 (bank_per_user): so may a `KeyDeriver`, see the entry at the top); every `hello()` runs it,
  through the guard, beside the storage read (amended 2026-10-21 (checker2): `Promise.allSettled` of
  both; before, ahead of it). A load that fails fails the `hello()` as `unexpected_error` with the
  load's throw as `cause`: the load hears no passphrase, so its error may ride. No lease is taken
  up then, but the storage read may have landed in the snapshot, so state may show absent or locked
  rather than opening. Amended 2026-10-21 (checker2): when the read also met bad news
  (`damaged_vault`, `rolled_back`, `identity_revoked`), `onBadNews` is still told it before the
  `hello()` refuses with the load's failure; the first version of the beside-the-read run dropped it
  unheard while the load kept failing. Bad news is never dropped for a failed load, and nothing the
  checker heard reaches the refusal, a log or a `cause`. `zxcvbnStrengthChecker`'s
  load fetches its dictionary chunk, and no longer answers "weak, try again" when the chunk will not
  load; a check whose load fails now throws, which the guard refuses carrying nothing. The Coach: "Late
  checks are dangerous: you want a fundamental thing to break loud and clear."

* 2026-10-21 (thread wayin_rules, branch 20261021-wayin_rules, stacked on [#214](https://github.com/mrflip/safebyok/pull/214)): **the key a create keeps comes out
  of a stored way in, under a proof, as every unlock's does.** Before, `Wayin.seal` unwrapped a
  non-extractable session handle from the way in it had just wrapped, the creating unlock kept that
  handle and used its own freshly generated, extractable vaultKey as the transient for the lease wrap,
  and `putWayin` threw the handle away. Now `Wayin.seal(vault, holder, proof, deviceId, vaultKey)` seals
  and returns only the way in. The creating unlock (`#settleUnlock`, `packages/safebyok/src/vault.ts`)
  writes the drafted vault props, then proves the passphrase against the vault props storage settled
  on, its own or another device's, through the ordinary `wayin.tryOpen(proof)`, which unwraps the
  extractable transient (for the lease wrap, then dropped) and the non-extractable session handle the
  vault keeps. The generated extractable vaultKey is used only to seal the way in, then dropped. So the
  handle the vault keeps is never the extractable one it generated, and one control path serves a create and
  the created-elsewhere race: a `wrong_passphrase` against another device's vault is still refused
  `created_elsewhere` (amended 2026-10-22 (bank): a first unlock that loses the race to write the first gate is now refused `gate_made_elsewhere` before any proof is tried against the winner's gate; see the first-unlock entry). The cost is two key derivations to create a vault, one to seal and one to open
  as stored. A test pins that after a create the kept key (the wrapping key a new boxKey is wrapped
  under) is non-extractable, and that a create unwraps exactly one extractable transient. Amended 2026-10-21 (trust_lines): the
  non-extractable session handle the create keeps is held in the opened `Lease`'s private field, not by
  the vault (the B2 `lease` entry).

* 2026-10-20 (thread B5, placement, branch 20261019-placement): **a second copy of safebyok loaded
  beside this one (amended 2026-10-21 (b_simplify): no longer refused as such; see (1)), and a handler passed bare is refused rather than ignored.**
  (1) *Amended 2026-10-21 (b_simplify): the special check and its marks are gone (the Coach: "If you
  can't reduce the second loaded copy check to a single one once in the process lifecycle remove it
  altogether"). Nothing is refused with a message about a double load any more, and there is no
  `checkOneCopy`, `one-copy.ts` or `Symbol.for('safebyok.model')` mark. A `Box` or a `Proof` made by
  another copy of safebyok (two versions, or the ESM and CommonJS builds side by side) is refused as
  any foreign object is, by the `instanceof` or schema check that already followed: `Box.make` and
  `vault.openBox` refuse it `bad_record` (a Box is no box record), `Box.seal`'s `over` refuses it
  `bad_option`, and `Proof.parse` (so every unlock) refuses a foreign proof `bad_option` as an answer
  of the wrong shape. The exception: a foreign `PasskeyProof` whose fields read as a passkey answer is
  taken as one, which is harmless, for it is the same answer the host handed in. The vault's private
  sentinel for unread vault props is now a plain module `Symbol`, no longer `Symbol.for`.* What stood
  until then: a `Box` or a `Proof` made by another copy was refused `bad_option`, naming the double
  load and telling the developer to load safebyok once, at `vault.openBox`, `Box.make`, `Box.seal`'s
  `over`, `Proof.parse` (so at `unlock`), `wayin.tryOpen` and `Wayin.seal`. Each class carried a static
  mark keyed by `Symbol.for('safebyok.model')`, the same symbol in every copy, and `checkOneCopy`
  (`packages/safebyok/src/one-copy.ts`) refused an object whose constructor carried the mark but which
  failed `instanceof`. The refusal quoted nothing of what it was handed. Before, such a box read as
  `bad_record` and such a proof as the wrong kind of proof. The Coach's rule then: anything revealing a second
  safebyok should crash the app (the misuse family). This differs from a `VaultError` of another copy,
  which is still a foreign throw (the a_fixes entry below): there the mark was removed; here the mark
  is used only to refuse, never to accept. (2) `vault.hello()` and `vault.ensureLease()` refuse, as
  `bad_option`, anything in place of their options that is not a plain object, an event above all, as
  when the method itself is passed to `addEventListener` or `onClick`; the message names the fix,
  `() => { void vault.tryHello() }` (amended 2026-10-27 (restyle thread 14, [#287](https://github.com/mrflip/safebyok/pull/287)): the hint chosen by whether the input was a plain object is gone; `hello()` and `ensureUnlocked()` always say how to wrap them as an event handler). Before, an event was silently ignored and a handler passed bare
  would reject unheard.
* 2026-10-19 (thread put_wayin, B4, branch 20261019-put_wayin, PR [#208](https://github.com/mrflip/safebyok/pull/208); the sprint contract): **one verb, `putWayin(passphrase, newProof)`, replaces
  `changePassphrase` and `addPasskey`; the host makes a passkey before the call, and the strength
  checker is a contract to answer.** (1) `putWayin` proves with the current passphrase only (a passkey's
  answer as the proof is refused `bad_option`), as `changePassphrase` and `addPasskey` did. A new
  passphrase as text replaces the passphrase (amended 2026-10-21 (wayin_rules): and removes the
  passkey, writing vault props with `passkey: null`; amended 2026-11-03 (cleanup): of the shipped core, `src/vault.ts`; in `src/models/` `replacePassphrasePrompt` leaves the passkey wayin alone, and the vaultDB refuses one carrying a `passkey_wayin` (`storage/vault-db.ts`), so a passkey added under the old passphrase no
  longer opens the current vault props (amended 2026-11-10 (old_gaps, the Coach approving): this no longer holds; replacing the passphrase leaves the passkey wayin in place and it keeps opening the vault, so the user need not add a passkey again; see the 2026-11-03 (gate_changes) entry "`replacePassphrasePrompt` keeps the passkey", amended 2026-11-09); the user adds a passkey again by proving the new passphrase;
  removal, not revocation: a copy of older vault props still opens with it, as before); a passkey's
  answer (`PasskeyAnswer`) puts the passkey, replacing any. The passkey is now made by the host before the call and its answer handed in, so a
  passphrase the vault then refuses leaves a fresh passkey on the authenticator that opens nothing
  (no wrap under it is ever written). The trade: the core holds no UI and calls no host code inside
  the change. A new passkey's salt is checked at the call's door, before any key derivation
  (amended 2026-10-21 (wayin_rules): `checkFreshSalt` in `wayin.ts` is now `checkSaltShape` in `proof.ts`, called once, in
  `newProofOf` (amended 2026-10-27 (validator_ducks): the check is now `freshPasskeyAnswer.parse` in `src/shapes/vault.ts` (amended 2026-10-28 (validator_names): `src/proving.ts` when this was written), still run inside `PasskeyProving.seal`'s try, so the PRF bytes are zeroed when it refuses); the repeat inside `Wayin.seal`'s passkey keying is gone, so `Wayin.seal` called
  directly no longer refuses a misshapen salt, and such a way in would read as damaged at every later
  unlock. It checks shape only: a `prfSaltB64` that is base64url of exactly 32 bytes, `bad_option`
  otherwise. There is no list of salts and nothing checks freshness; the host mints the salt.) (2) A
  blank new passphrase (empty, or only whitespace) is refused `weak_passphrase` before the host's
  strength checker or any derivation (amended 2026-10-21 (wayin_rules): by `PassphraseProof.checkStrongEnough()`, which
  puts the passphrase to the vault's `strengthChecker`, a public getter on `Vault` (amended 2026-10-21
  (checker2): now the method `vault.checkPassphrase(typed)`; the getter is gone; amended 2026-10-24 (thread 10): that method is
  retired for `vault.checkStrength(typed)` / `vault.tryCheckStrength(typed)`), with a frozen copy
  of the vault's scope; the vault no longer reads `proof.passphrase`). (3) The strength
  checker (`strengthChecker`, type `StrengthChecker`; `src/passphrase-strength.ts`): its contract is
  to answer a verdict (amended 2026-10-21 (checker): the host's checker is called only through
  `guardStrengthChecker`; see the checker entry). A throw from it is refused `unexpected_error` with no `cause`, `meta` or kind
  of what it threw, as it heard the passphrase (amended 2026-10-21 (checker2): thrown as a
  `ThrownMistake`, never resolved as a refusal result; amended 2026-10-21 (try_forms): `ThrownMistake`
  is removed, an ordinary refusal again, resolved by the `try` forms; see the checker entry); a
  checker that answers no verdict is `bad_option`, likewise quoting nothing of what it heard; so is a throw as its verdict is read (a `strong` or
  `reason` getter: amended 2026-10-21, the read now being inside the guard); before, a thrown
  condition passed through as itself, and a non-condition was carried as `cause`. Left out, the default
  `UnchosenStrengthChecker` (amended 2026-10-21 (wayin_rules): now `DefaultStrengthChecker`, an ordinary checker answering
  weak, its reason, shown to the user and the refusal's message, telling the app's makers to choose a
  `strengthChecker`) refuses every passphrase as too weak, and the vault logs once per
  handle, at error level, that a checker must be chosen, the log quoting no passphrase (amended 2026-10-21 (wayin_rules): the
  vault's identity comparison against the default and its once-per-handle log are gone; nothing logs; before,
  `Vault.make` refused a missing one `bad_option`). `zxcvbnStrengthChecker` now answers weak (a
  reason saying to try again) when its dictionary chunk fails to load, instead of rejecting
  `storage_unavailable`: without the dictionary it cannot judge, so it never admits (amended 2026-10-21
  (checker): no longer; its `load` runs at `hello()`, and a failed load fails the `hello()` or, in a
  check, throws and is refused `unexpected_error` carrying nothing; see the checker entry). (4)
  `Wayin.seal(vault, proof, holder, stamp, vaultKey)`, one function where `sealPassphrase`,
  `sealFirstPassphrase` and `sealPasskey` were three, hands back for every seal `{ wayin, sessionKey }`:
  a non-extractable session handle on the vaultKey, one more AES-KW unwrap under the just-made
  wayinKey. Only the creating unlock keeps it; `putWayin` drops it. (amended 2026-10-21 (wayin_rules): `Wayin.seal(vault,
  holder, proof, deviceId, vaultKey)` returns only the way in and unwraps nothing, so no session
  handle comes out of a seal; and it stamps itself: `registered_at`
  from `vault.clock.now()`, the vault's checked clock (amended 2026-10-21 (trust_lines): from
  `vault.now()`, the public method, the wayin holding a reference to its Vault and reading the time,
  scope and key deriver off it; the clock is checked only at `Vault.make`; and it stamps no
  `vault_key_epoch`, the field being removed), and the `device_id` it is handed; the vault's
  `#newStamp` is gone. See the 2026-10-21 (wayin_rules) entry on the key a create keeps.) (5) `putWayin` and `delWayin`
  resolve the vault (they resolved nothing, or a boolean).
* 2026-10-19 (thread slots, B4a, branch 20261019-slots; the Coach's ruling): **the ways in are two slots,
  and only the passphrase proves a change to them.** (1) Stored: vault props hold `passphrase` (a
  passphrase wayin, required) and `passkey` (a passkey wayin, or null) where they held a list of one to
  `MaxUnlocks` (8) wayins, each with a `wayin_id` and a `wayinlabel`. Format `safebyok-vault-v5`; v4 joins
  the older formats, so every stored vault reads `damaged_vault` (no migration before 1.0.0; amended
  2026-10-21 (trust_lines): `safebyok-vault-v6` now, v5 joining the older formats the same way).
  `MaxUnlocks`, `wayin_id`, `wayinlabel`, its validator and the refusals `last_wayin` and
  `too_many_wayins` are gone. (2) Each wrap's ctx is built as before (`cipherCtx(format, scope...,
  vault_id, registered_at, purpose, header)`; amended 2026-10-21 (trust_lines): no longer the vault props' `registered_at`, only the scope and `vault_id` of the vault; amended 2026-10-26 (cipher_ctx): see the entry of that date), its first part now `safebyok-vault-v5`; the header (every
  field but the wrap, keys sorted) is `wayinkind`, `key_deriver_label` and `salt_b64` or `credential_id`
  and `prf_salt_b64`, `vault_key_epoch` (amended 2026-10-21 (trust_lines): no longer in the header), `device_id`, `registered_at`. The passkey's HKDF info is that
  same ctx. The purpose (`vault_key_passphrase_wrapped`, `vault_key_passkey_wrapped`) keeps one slot's
  record from opening as the other's; which records fill the slots, and the `unlock_epoch`, are bound
  into no ctx, as for the list, so storage can put an older record of the same vault in a slot. (3)
  Opening: the vault picks the slot by the proof's kind and calls `wayin.tryOpen(proof)`, so a
  passphrase costs exactly one key derivation (`Wayin.tryOpenAmong`, `openWithPassphrase`,
  `openWithPasskey` and `Wayin.listOf` are gone, and with them the walk over up to eight). A passkey's
  answer to a vault with no passkey refuses `absent_wayin`; one from another credential than the vault's
  refuses `wrong_passkey` (it was `absent_wayin`). (4) Proving: `putWayin(passphrase,
  newProof)` and `delWayin(passphrase)` take the current
  passphrase only; a passkey's answer handed as the proof is refused `bad_option` before anything is
  read or derived. Before, any wayin proved any change, so a passkey holder could reset the passphrase;
  now a passkey opens the vault but cannot change who may. `addPassphrase` is gone. Consequence: a
  forgotten passphrase can no longer be reset with the passkey, and a passphrase stored damaged cannot
  be replaced. (5) A vault holds at most one passkey: `putWayin` of a passkey's answer replaces the current one (amended 2026-10-21 (wayin_rules): so does `putWayin` of a new passphrase, which removes it (amended 2026-11-03 (cleanup): of the shipped core, `src/vault.ts`; `models/` `replacePassphrasePrompt` keeps the passkey); the old
  credential no longer opens; the same credential again mends a damaged one, with a fresh wrap), and
  `delWayin(passphrase)` removes the passkey, refusing `absent_wayin` when there is none; the passphrase
  can never be removed. Removal is still not revocation. Every change still moves `unlock_epoch`,
  relocking other devices, and is written conditionally on `vault_id` and `unlock_epoch`. (6) Every
  change is proven by the passphrase, so each starts the lease again from now (`#deadlineFromNow()`;
  before, a passkey-proven change kept the deadline already in force; amended 2026-10-21 (b_simplify): `#deadlineFromNow()` is removed, and each proof's grant starts the lease again from now inside `Lease.grant`). (7) `snapshot.wayins` is replaced by
  `snapshot.passphrase` and `snapshot.passkey` (summaries: wayinkind, device_id, registered_at, and for
  the passkey credential_id and prf_salt_b64; amended 2026-10-21 (trust_lines): each also carries `vault_id`); still no passphrase salt and no wrap reaches a host.
  (8) `mayBeNewer` tells newer from damaged by `format` alone (it looked at unknown wayinkinds and
  more wayins than `MaxUnlocks`); any change to a stored record bumps `format`. (9) The Convex
  validators, Postgres (`passphrase jsonb NOT NULL`, `passkey jsonb` nullable) and GraphQL
  (`passphrase: SafebyokWayin!`, `passkey: SafebyokWayin`) follow. Postgres and GraphQL used to drop a
  null field on read; they now keep a null cell as a null field, else every vault without a passkey
  would read damaged.
* 2026-10-19 (thread a_sec2, PR [#206](https://github.com/mrflip/safebyok/pull/206)): **the create
  window closed.** A first unlock that creates the vault (`#settleUnlock`'s make path,
  `packages/safebyok/src/vault.ts`) while another device deletes it could leave this device unlocked
  on the deleted vault, holding a lease, until its next read (found in #203's second review). Now
  the make captures a stand-down signal (`#createsStandDown`; amended 2026-10-20 (placement): once `#makesStandDown`, and the signal that stands it down, now `#standDownCreates`, was `#standDownMakes`; behaviour unchanged) just before it writes its vault props; a
  read that finds the vault props in hand deleted or replaced (`#heedRevocation`) aborts it, and an
  aborted make puts no vault props back, so the grant (`#grantLease`) finds its props outrun, takes
  nothing up and writes no lease (or, outrun only during its write, forgets the lease it wrote:
  amended 2026-10-21, thread b_fixes; amended 2026-10-22 (primitives sprint, thread 5 (demand)): it no longer forgets, see the `lockLanded` entry); the unlock refuses `vault_locked`. A race test in
  `packages/safebyok/tests/vault/vault-races.test.ts` fails without the fix. Known residue, failing
  safe: a make stood down by the deletion of *another* device's vault refuses although its own vault
  is still stored (the next read takes it up, the next unlock opens it). Cross-device invalidation in general
  (a device learning of a deletion before its next read) is left to a coming mechanism, a token each
  device authenticates when it joins or creates a vault (TODO.md); until then, a device learns at
  its next read and fails safe there. Also 2026-10-19 (a_sec2): **an older read never rolls the
  vault props back.** A read that began before this device's own change to the ways in landed could
  hand back the older copy and put it over the change's, which the vault then took as a revocation
  and locked. Now a read whose vault props are the same vault at a lower `unlock_epoch` or
  `vault_key_epoch` (amended 2026-10-21 (trust_lines): `unlock_epoch` alone) than those in hand (`isNewerCopy`) neither revokes nor replaces them: storage
  never takes a vault's epochs back (the device mark refuses as `rolled_back` a store that does; amended 2026-10-22 (bank): the device record refuses it as `vault_behind`), so
  such a read is stale by construction.
* 2026-10-19 (thread a_sec2, #206): **no salt or wrapped key in the snapshot.** Since thread B1,
  `snapshot.props`, `vault.props` and `vault.wayins` (as `Wayin` models) carried each passphrase's
  salt and every wrapped vaultKey: everything an offline guess at a passphrase needs, into React
  state, devtools and error reporters. Now `VaultSnapshot.props` and `vault.props` are gone, and
  the snapshot carries summaries of the wayins: `snapshot.passphrase` and `snapshot.passkey` (amended
  2026-10-19, slots: once a `wayins` list of `WayinSummary`) -- `wayinkind`, `device_id`,
  `registered_at`, and for a passkey also `credential_id` and `prf_salt_b64` (amended 2026-10-21 (trust_lines): each summary also carries
  `vault_id`, the wayin's own visible field), which an
  authenticator needs and which open nothing without the passkey. The vault and its models keep the
  full records privately. Tests check that the snapshot's JSON holds no stored salt or wrap. The
  Coach: "yes good call". Amended 2026-10-21 (thread b_fixes): the same holds of a `Wayin` and a
  `Lease` themselves, in any log line or `JSON.stringify`: `Wayin.toJSON()` gives the wayin's
  `summary` (no wrap and no passphrase's salt; a passkey's `prf_salt_b64` stays, as above), and `Lease.toJSON()` every field but `lease_key` and
  `vault_key_lease_wrapped`; each gave its full stored record before. Amended 2026-10-21
  (trust_lines): `Box`, `Wayin` and `Lease` keep their stored record once, privately, behind a
  `record` getter; their own enumerable fields are the visible ones only, and `toJSON()` is those
  fields. Amended 2026-10-22 (lease_box rework): `Lease` has no `record` getter; its record is reached by no
  path in `src/` (amended 2026-10-22 (lease_box review): only tests call the module-internal `leaseRecordOf(lease)`; see the 2026-10-22 `vault.lease` entry at the top). Ciphertext, wrapped keys, a passphrase wayin's salt and the leaseKey are on no own field
  and in no JSON or log output, nor is the vaultKey an opened `Lease` holds.
* 2026-10-19 (thread a_sec2, #206): **no proof is kept after an unlock, and this is not tested.**
  The vault keeps no reference to a proof (a `PassphraseProof` or `PasskeyProof`) once an unlock or
  a change to the ways in settles: the proof lives in the call's locals only, and no field of the
  vault or its ask holds one. No test could observe this without depending on garbage collection,
  which would be flaky; the Coach's ruling: "note it in security md, don't write a test we can't
  write". Amended 2026-10-23 (proving_gate): there is no `Proof` now; the same holds of a `PassphraseProving` or
  `PasskeyProving`, which holds the non-extractable wayinKey in a private `#wayinKey` field and lives in the call's
  locals only.
* 2026-10-19 (thread a_sec2, #206): **`Lease.grant` validates its input.** `Lease.grant(vault,
  holder, vaultKeyPair, askPassphraseAt)` parses `holder`'s `vault_id` and `unlock_epoch` and
  `askPassphraseAt` with `leaseRecord`'s own Zod checks (amended 2026-10-28 (validator_names): `LeaseRecord` when this was written, here and below) at entry and lets a bad input throw as
  misuse (the Coach: "run a good zod validator but don't catch"). A deadline that is no number used
  to grant a lease that never opened. Amended 2026-10-21 (b_simplify): `Lease.grant(vault, holder,
  vaultKeyPair)` takes no deadline; it computes its own, `vault.clock.now() + vault.leaseMillis`,
  floored and capped at `FarFuture`, read through the vault's accessors, and still parses `holder`
  with `leaseRecord`'s checks and throws a Zod error as misuse. It also parses the deadline it
  computes against `leaseRecord.shape.ask_passphrase_at`, throwing as misuse on a NaN or an
  out-of-range value, so a deadline that is no number is never bound into a lease's wrap or written. The lease reads the handle's public
  `leaseMillis` getter, so a host that `Object.defineProperty`s over the handle's `leaseMillis`
  changes its own lease length, as one overwriting the handle's `clock` already changed every model's
  clock; the vault handle is not frozen. Amended 2026-10-21 (trust_lines): `Lease.grant(vault, held, vaultKeyPair)`
  takes the Vault object (no `LeaseVaultProps`) and reads scope, `leaseMillis` and the time,
  `vault.now()`, off it, `Math.min(now + leaseMillis, FarFuture)`, so the sentences above on
  `leaseMillis` being overwritable on the handle hold for the lease, the vault not being frozen; its
  deadline rests on the host's clock as read after construction (see the clock entry, amended). The
  granted lease keeps the vaultKey's session handle in a private field (see the B2 `lease` entry).
  Amended 2026-10-22 (lease_box): `Lease.grant` is gone, replaced by the internal `sealLeaseRecord(vault, held,
  vaultKey)`, which makes the record; a lease no longer keeps any vaultKey handle (see the 2026-10-14 leaseKey entry).
* 2026-10-19 (thread B2 `lease`, branch 20261019-lease): **the lease is a class, `Lease`, and its
  crypto lives apart from the vault's decisions.** `Lease` (`packages/safebyok/src/lease.ts`) holds
  the lease's fields and its wrap and unwrap; when to grant, when to ask, and every write to the
  device database stay in the vault (`#grantLease`, `#takeUpLease` in `vault.ts`). `Lease.grant(vault,
  holder, vaultKeyPair, askPassphraseAt)` (amended 2026-10-21 (b_simplify): it takes no `askPassphraseAt` now and computes the deadline itself; see the a_sec2 entry above) makes a fresh AES-GCM 256 leaseKey, `extractable: false`,
  usages wrapKey and unwrapKey only, and wraps the vaultKey's extractable transient handle under it,
  bound to leaseCtx; it keeps no reference to either handle of the pair (a test checks that nothing on
  the lease or its record is that key; amended 2026-10-21 (trust_lines): a granted or opened lease
  keeps the pair's non-extractable session handle, the vaultKey, in an ES private field, and none of
  the extractable transient), and writes nothing: the vault puts the lease's record (amended 2026-10-22 (lease_box rework): not a getter; once `lease.props`; amended 2026-10-22 (lease_box review): `#grantLease` puts the record `sealLeaseRecord` returns and makes its Lease from what `deviceDB.tryPutLease` answered, and no file in `src/` calls `leaseRecordOf`, which only `tests/lease.test.ts` uses)
  through `deviceDB.tryPutLease`. leaseCtx (amended 2026-10-26 (cipher_ctx): see the entry of that date) is unchanged byte for byte (`cipherCtx('safebyok-lease-v1',
  applabel, user_id, vaultlabel, vault_id, unlock_epoch, ask_passphrase_at,
  'vault_key_lease_wrapped')`, pinned by `tests/ctx-bytes.test.ts`), so leases already on a device
  still open. `Lease.make(vault, record)` checks a record through the `leaseRecord` Zod schema
  (renamed from `Lease`; amended 2026-10-28 (validator_names): `LeaseRecord` when this was written) and refuses one this package does not write, or one naming another app,
  user or vault than its vault's, as `corrupt_record`, quoting nothing of it. `lease.tryOpen(holder)`
  refuses `vault_locked` before any unwrap when the holder's `vault_id` or `unlock_epoch` differ from
  the lease's, or the vault's clock is at or past `ask_passphrase_at`; it then unwraps under a ctx
  rebuilt from the vault's own scope and the holder's `vault_id` and `unlock_epoch` (what the vault
  expects, not the record's own fields), into a non-extractable handle (wrapKey, unwrapKey) (amended
  2026-10-21 (trust_lines): the call is `lease.tryOpen(held)`, the time read off the lease's Vault
  with `vault.now()`, and it returns a new opened `Lease` holding that handle in its private field). An
  unwrap that fails (a tampered wrap, a moved deadline, a swapped leaseKey) is `corrupt_record`, with
  no cause attached. The vault forgets the lease on either refusal, and warns through the logger only
  for `corrupt_record`, as before. The `leaseHours` fit check (a lease ending further off than this
  handle's `leaseHours` allows is discarded) stays in the vault, as `! lease.endsWithin(leaseMillis)`
  before `tryOpen`; `ensureLease`'s renew threshold is `lease.endsWithin(renewMillis)` (amended 2026-10-21
  (trust_lines): `endsWithin(millis)` is now `endsBy(instant)`); the vault holds
  the `Lease` beside the vaultKey in place of a bare `askPassphraseAt` (amended 2026-10-21
  (trust_lines): the vault keeps only its lease, and locking drops it; the opened vaultKey lives
  only in the opened lease's private field and never leaves it: a box wraps and unwraps its boxKeys
  through `lease.wrapBoxKey` and `lease.unwrapBoxKey`, which refuse a lease not opened, or ended, as
  `vault_locked`; amended 2026-10-22 (lease_box): `Lease.grant`, `lease.tryOpen`, `wrapBoxKey` and `unwrapBoxKey` are
  gone, and the Lease holds no vaultKey between calls: each `lease.cipheredWith` and `lease.decipherWith` unwraps it
  for that call alone, see the 2026-10-14 leaseKey entry). **`DeviceDB`'s verbs
  (`getLease`, `putLease`, `delLease`, `getMark`, `putMark`, `delMark`, `delAll`) now resolve an
  `Outcome` and never reject** (amended 2026-10-28 (store_trynames): those are now the `try` forms, `tryGetLease` and the rest; see the entry at the top). `deviceOutcomeOf(verb, body)` (`src/device-db.ts`) turns an adapter's
  failure into `storage_blocked` or `storage_unavailable`, the store's error as `cause` (amended 2026-10-28 (aead_narrow): no longer; `deviceTrouble`, which the throwing verbs and `storeAnswer` map through, keeps neither the thrown error nor its message, only the error's `name` (`QuotaExceededError`, say), read by `thrownNameOf` (`src/errors.ts`, which also tells a blocked store) and put at the end of its message, as a `DeviceDB` is handed every lease record; the Lease and Box throwing forms end in one catch, `refusalOf` (`src/outcome.ts`), that makes an `unexpected_error` of any bug; and a WebCrypto failure while a box is sealed (`Lease.cipheredWith`: `makeBoxKey`, `wrapKeyUnder`, `cipherBytes`) refuses a new kind `crypto_failed`, keeping nothing of the error but its name; see the lease_box entry on `Lease.cipheredWith`), the message
  naming no scope and quoting no record. `deviceTroubleAsConditions`, moved there from
  `del-damaged-vault.ts`, is the vault's guard on a host's own `DeviceDB`: a throw, or a bad Outcome
  whose `err` is no `VaultError`, is said the same way, and an answer that is no Outcome is refused
  `bad_option` (amended 2026-10-27 (device_db_class): `deviceTroubleAsConditions` and its `guarded` Outcome-shape check are gone, and `deviceOutcomeOf` is off the package's exports; amended 2026-10-27 (retire_standing): it is still a module-private helper of `src/device-db.ts`, which the `DeviceDB` verbs call; amended 2026-10-28 (store_trynames): `deviceOutcomeOf` is gone, the throwing verbs map through `storeAnswer` and `deviceTrouble`.
  `DeviceDB` (`src/device-db.ts`) is an abstract base class, as `AdapterVaultDB` is, and its public `try` verbs (`tryGetLease`, `tryPutLease`, `tryDelLease`,
  `tryGetDeviceRecord`, `tryRaiseDeviceRecord`, `tryDelDeviceRecord`, `tryDelAll`) make each Outcome themselves (amended 2026-10-28 (store_trynames): each has a throwing form without the `try`, which makes the same `deviceTrouble` condition for a store's throw, so both forms give `VaultError`s; see the entry at the top): a throw from the store's `do*` hook becomes
  `deviceTrouble`'s condition, `storage_blocked` for a `SecurityError`, `QuotaExceededError` or `NotSupportedError` and otherwise
  `storage_unavailable`, naming no scope and quoting no record, and a `VaultError` passes as it came; a scopepath the base class cannot file a row
  under is refused `bad_scope` before the store sees the call. `parseDeviceDB` (`vault-opts.ts`) requires `instanceof DeviceDB` plus the verbs'
  shape, as `parseVaultDB` does for `AdapterVaultDB`, so a host's own store extends the base class and no longer hands the vault a bare object).
  Unchanged: every abort and outrun check from `a_sec` around the take-up and the grant
  (the take-up's AbortController -- amended 2026-10-23 (thread 9, gating): gone --, the grant standing a take-up down before it writes, an overtaken
  grant forgetting its own lease) is where it was, in the vault. Amended 2026-10-21 (thread b_fixes):
  `#grantLease` forgets the lease it just wrote not only when an ask's prompt ended during the write
  but also when the vault props it was granted under are no longer the stored ones after it (deleted by `del()`,
  made anew, or their ways in changed: a new `unlock_epoch`), and skips the write when that is so
  already; before, a lease written by an unlock or a `putWayin()` racing this same handle's `del()`
  survived the delete until `ask_passphrase_at` (168 h by default). A close alone forgets nothing.
  Limit: a `del()` made through *another* handle (another tab) is not seen by this one until it reads
  storage, so this handle's grant racing it can still leave a lease; cross-device and cross-handle
  invalidation awaits a mechanism of its own (each device authenticating a token when it joins or
  creates a vault).
* 2026-10-19 (thread a_fixes); amended 2026-10-19 (a_sec2, #206): **one test for a refusal, and a
  refusal from another copy of safebyok is a foreign throw.** `isVaultError(err, refusalkind?)`
  (`packages/safebyok/src/errors.ts`) is `err instanceof VaultError` plus the kind check (amended 2026-11-07 (thread 7): in the new core `isVaultError`, in `packages/safebyok/src/refusals/errors.ts`, reads the `IsVaultError` brand, not `instanceof`, so a `VaultError` of a second copy is recognised and its `identity_revoked` is told as bad news, contrary to the "foreign throw" account below; see the 2026-11-07 thread 7 entry at the top), the one
  declared test for a refusal. Every site that branches on a refusal uses it: `outcomeOf`
  (`src/outcome.ts`), `storageTroubleOf` (`src/outcome.ts`; amended 2026-10-28 (db_hooks): it was the `VaultDB` base's in `src/vault-db.ts`, and is now applied once per adapter hook call by the base's hook table, `VaultDB.#hooks`), the vault's
  bad-news hearing (`#hearBadNews`), `RefusalPolicy.decide` (`identity_revoked` and `rolled_back`
  lock), `isCondition`, and `safebyok-graphql`'s resolvers (`vaultDBOf` and `crossing`). a_fixes
  made it also recognize a `VaultError` of another copy of safebyok loaded beside this one (an ESM
  and a CJS build side by side, each with its own class), by a symbol-keyed mark,
  `Symbol.for('safebyok.VaultError')`, that every constructor set, and an `isMarked` check; that
  mark is gone (a_sec2, #206). The Coach's ruling, 2026-10-19: "Whatever leads to the least amount
  of logic I'm for. It's a weird dangerous situation that should be dealt with brutally." A refusal
  from another copy is now a foreign throw, met as any foreign throw is where it lands: from a
  storage adapter's `do*` hook it becomes `storage_unavailable`, elsewhere `unexpected_error`, its
  message safebyok's own, the throw its `cause`. So it is not told to `onBadNews`, and a foreign
  `identity_revoked` does not lock the vault. An Error that only names itself `VaultError`, as a
  GraphQL or fetch client rebuilds one from a server's JSON, is no refusal either (nor is JSON, a
  `structuredClone` or a plain object), so a backend cannot choose a refusal's kind or the message
  the app shows the user through one; before a_fixes such an error was kept "as it came". safebyok's
  own clients, `safebyok-graphql`'s `graphqlVaultDB` and `safebyok-convex`'s `convexVaultDB`,
  deliberately rebuild a real `VaultError` from their server's kind and message (`new
  VaultError(kind, message, { cause })`), so through them the server (the package's own server code:
  `vaultResolvers`, the Convex component) still chooses both the kind and the message. Tests:
  `packages/safebyok/tests/errors.test.ts` ("isVaultError": false for a `VaultError` of a fresh copy
  of the module made with `vi.resetModules`, and for impostors: a lookalike `Error`, JSON,
  `structuredClone`, plain objects), and the tests of each site above.
  2026-10-19 (thread a_fixes); amended 2026-10-19 (a_sec2, #206): **a call that cannot land never
  prompts.** On a locked vault, `getBox`, `getWhisper`, `useBox` and `delBox`
  (`packages/safebyok/src/vault.ts`, `#openBox`, `#tryDelBox`, `#checkListed`, and a `beforeAsking`
  callback on `#ensureLease`) now refuse `bad_label` (the name's floor, and the vault's own
  `boxlabel` check when nothing is listed under it) and `absent_box` from the box listing in hand,
  after the hello and before `getProof` is asked;
  `putBox` already checked label, sidecar and whisper first. The check runs only when the vault must
  ask; an unlocked vault reads storage for the box as before. The listing (boxlabels, visible
  metadata) is already shown while locked, so refusing `absent_box` without a prompt discloses
  nothing new. Amended 2026-10-19 (a_sec2, #206): the listing in hand is the last word. `#checkListed`
  is now synchronous and refuses `absent_box` from that listing alone, reading nothing (it was async,
  read storage once more with `#refresh()` on a miss, and refused only if that read also showed
  nothing; `ensureLease`'s `beforeAsking` was async too and is now a plain callback). The listing is
  as fresh as the host's `staleMinutes` keeps it, so a box another device stored since the last read
  is refused `absent_box` until the next read. Tests: `tests/vault/vault-lease.test.ts`, "every data
  call, through `ensureLease`", and its test that the vault "refuses absent_box from the listing in
  hand, reading nothing more, though another device stored the box meanwhile ...".
  Amended 2026-10-21 (trust_lines): `bad_label` here is now only the floor every name is held to; the
  host's boxlabel validators gate writes only, so reads and deletes check no more than the floor, and
  an absent name is `absent_box`, not `bad_label`.
* 2026-10-19 (thread B3 rework, box holder): **a box takes the vault props it lies under explicitly,
  as `holder`, and no longer reads `vault_id` and the vaultKey epoch off the vault's published
  snapshot; sealing is split so a store too large is refused before any key is made.** This replaces
  part (5) of the entry above (thread B3, box), whose snapshot-lag reasoning no longer applies.
  (1) `BoxHolder = Pick<VaultProps, 'vault_id' | 'vault_key_epoch'>` (`packages/safebyok/src/box.ts`):
  `Box.make(vault, record, holder)` and `Box.seal(vault, boxlabel, whisper, holder, vaultKey, opts)`.
  The vault passes its private `#vaultProps` at each call, and in `putBox` the same object, read
  once, supplies both the seal's `holder` and the write's expectation (`vault_id`,
  `vault_key_epoch`), so the ctx a box is sealed under and the vault its write is aimed at agree by
  construction, not by timing. `BoxVault` is now only the scope (`applabel`, `user_id`, `vaultlabel`,
  fixed for the handle's life) and the clock. `holder` is copied, frozen, and attached
  non-enumerable like `vault`; a holder missing either field is `bad_option`. (2) Vouching for the
  box being replaced (`over`) opens it under the seal's own `holder`, not the one `over` was made
  under, so the carry-forward of `registered_at` and the sidecar is vouched by the same vault props
  the new box is sealed under. (3) Internally, sealing is `planSeal` and `sealPlanned`. `planSeal`
  (the caller has done the checks) vouches for `over` and settles the sidecar JSON and
  `registered_at`; it makes no key and ciphers nothing. `sealPlanned` makes the fresh boxKey and
  fresh revision, then wraps and ciphers under the rebuilt ctx. Between the two, `putBox` checks the
  whisper plus the kept sidecar against `maxWhisperBytes`, so a store that is too large is refused
  before any key is generated or anything enciphered (a test spies `generateKey` and `encrypt` to
  show neither runs). The whisper is serialized once per put (`whisperBytesOf`). The plan holds the
  whisper's bytes: it is internal, frozen and short-lived, and is never logged, stored or exported
  from the package. (4) `vault.openBox(box)` checks the record first (`bad_record`), then the key in
  hand (`vault_locked`), then re-makes the box under the vault's own props (amended 2026-10-21 (trust_lines): now `vault.decryptWhisper(box)`
  takes the lease first, so a locked vault always refuses `vault_locked`, a malformed record and a call before `hello()` included,
  and only then checks what it was handed (amended 2026-10-21 (fault_kinds): a well-formed record the host hands in that will not decrypt stays `damaged_box`, since storage's damage and the host's cannot be told apart there; a shape failure stays `bad_record`); a record is opened under the lease's `vault_id`, and the earlier `absent_vault`
  refusal of a record handed to a vault not yet made is gone); `box.tryOpen` has no
  `absent_vault` path any more, since a box cannot be made without vault props. (5) A box read from
  storage (in `getBox`, `putBox` and `delBox`) is made only while the vaultKey is in hand: the key is
  checked first, so a call whose storage read answers after a refresh found the vault deleted
  elsewhere refuses `vault_locked`, never `absent_vault` (the fix in commit 96f64d61 of the second
  review). (6) Restacked on thread B1 (proof_wayin, [#201](https://github.com/mrflip/safebyok/pull/201)):
  the vault freezes every vault props record as it takes it up (`frozenVaultProps` in
  `packages/safebyok/src/vault.ts`: a copy, its `passphrase` and `passkey` wayin records and each
  `vault_key_wayin_wrapped` frozen; amended 2026-10-19, slots: once a `wayins` array) at each of the three places it does so (a read in refresh, the
  unlock that creates the vault, a change to the ways in). So the record the vault works from, each
  wayin's `holder` and the `holder` each box is made or sealed under are one frozen object. Amended
  2026-10-19 (a_sec2, #206): `snapshot.props` is gone and the host no longer receives the record at
  all (see the a_sec2 entry at the top of *Of Interest*); a box's `holder` is itself reduced to
  `vault_id` and `vault_key_epoch`, kept as its own frozen copy in each `Box`. Amended 2026-10-21
  (trust_lines): `BoxHolder` is gone, and with it the `holder` and the epoch: a box is made over its
  Vault object and sealed under the `vault_id` of the lease that holds the key (`Box.seal(vault,
  lease, ...)`). `Box`, `Wayin` and `Lease` hold a reference to their Vault and read scope, key
  deriver, lease length and time (`vault.now()`, public) from it; no `BoxVaultProps`, `WayinVaultProps`
  or `LeaseVaultProps` value stands in for it. They remain public exports and check what they are
  handed at their entry.
* 2026-10-19 (thread B3, box); 2026-10-20 (placement): **the stored box is a model class, `Box`, holding a back-reference to
  its vault; sealing and opening moved into it, and a box's enumerable fields are exactly its stored
  ones.** (1) The class (`packages/safebyok/src/box.ts`): the Zod schema once exported as `Box` is
  now `boxRecord`, the stored contract, unchanged (`safebyok-box-v6`; amended 2026-10-21 (trust_lines): `safebyok-box-v8`). `Box.make(vault, record)`
  validates through `boxRecord` (amended 2026-10-28 (validator_names): `BoxRecord` when this was written, here and above) and refuses `bad_record`, quoting nothing and carrying no cause. The
  record is kept as `box.props`: a copy, frozen, its two `Ciphered` objects frozen too, so a caller's
  later change to its own record reaches nothing in the box; the instance is frozen. `box.sidecar` is
  the parse of `sidecar_json` with a reviver that freezes every object and array as it builds them
  (amended 2026-10-21 (trust_lines): the record holds the sidecar as a JSON object, not text, and a box's record and its
  listing's sidecar are deep-frozen with es-toolkit's `deepFreeze`, now a runtime dependency of safebyok; the hand-rolled
  recursive freeze is gone, and nothing is parsed).
  `vault`, `props` and `summary` are attached by `decorate` (amended 2026-10-20 (placement): in `src/adorn.ts`, once `utils.ts`; it calls `adorn(obj, ckey, val)` per entry, `Object.defineProperty`,
  non-enumerable, non-writable, non-configurable; amended 2026-10-21 (b_simplify): they attach a hidden
  (non-enumerable) property that is writable and configurable, the Coach: "adorn and decorate should be
  writeable and configurable", and every model freezes itself after its constructor attaches them, so
  on a model they are still fixed), so a spread, `Object.keys`, a log line or
  `JSON.stringify` never reaches the vault; `toJSON()` returns `props` (amended 2026-10-21 (trust_lines): the record is kept privately behind a
  `record` getter and `props` is gone; the box's own enumerable fields are the visible ones, and
  `toJSON()` is those fields). 2026-10-20 (placement): `adorn` and `decorate` left the public
  `safebyok/utils` entry point for that internal module, so a host cannot import them; `adorn` hands back
  `val`, and the same pair attaches each model's `vault` and `props` and a proof's secret field. What
  they attach did not change. (2) What a log line of a box
  shows: the visible fields and the two ciphered ones (`box_key_wrapped`, `whisper_ciphered`;
  amended 2026-10-21 (trust_lines): the visible fields only, the ciphertext and wrapped boxKey being on
  no own field). The
  record holds no secret: the whisper is ciphered under a boxKey, the boxKey wrapped under the
  vaultKey, and neither key is in it; it is what the backend already holds. The vault never logs a
  box, and a refusal from opening carries no cause and no meta, and names nothing of the box (no
  label, revision, sidecar or ciphertext). (3) `Box.seal(vault, boxlabel, whisper, vaultKey, {
  sidecar, over })` is the sealing that sat in the vault's `putBox`, the construction unchanged: a
  fresh boxKey from WebCrypto `generateKey` per seal (a test spies `generateKey` and `wrapKey` to
  show one fresh key per seal, wrapped under the vaultKey), a fresh `revision_tok`
  (`crypto.randomUUID`), the whisper's stable JSON ciphered under the boxKey and the boxKey wrapped
  under the vaultKey, both bound to `boxCtx`: the format, the scope (applabel, user_id, vaultlabel),
  the vault's `vault_id`, the purpose, and every visible header field, rebuilt on every seal and open
  and never stored. `registered_at` and the sidecar carry forward from `over` only when `over` opens
  under the vaultKey, so a sidecar planted in storage is never sealed into a revision that reads
  clean (amended 2026-11-12 (sidecar_unsealed): the box's stamp no longer binds the sidecar, so a sidecar in storage is unauthenticated whether or not `over` opens). Inputs are checked at the door (`bad_whisper`, `bad_option`, `bad_label`, `absent_vault`),
  quoting nothing; the seal ends in `Box.make`, so what it returns has passed the record schema, and
  it writes nothing. (4) `box.tryOpen(vaultKey)` (an Outcome; `open` throws) is the old
  `decipherBox`: a vaultKey that is no CryptoKey is `bad_option`; a box whose `vault_key_epoch` is
  not the vault's is `damaged_box`; the boxKey is unwrapped non-extractable and decrypt-only under
  the rebuilt ctx; WebCrypto's own failure is dropped, with no cause, and said as `damaged_box`; the
  plaintext is parsed and validated as a whisper, else `damaged_box`. Nothing partial is returned.
  Amended 2026-10-21 (trust_lines): the key is no longer handed to a box. `Box.seal(vault, lease, ...)` and
  `box.open(lease)` wrap and unwrap the boxKey through `lease.wrapBoxKey` and `lease.unwrapBoxKey`,
  which refuse a lease not opened, or ended, as `vault_locked`; `box.open(lease)` also refuses
  `vault_locked` when the box's `vault_id` and the lease's differ, and `Box.seal` when `over` is of
  another vault. There is no epoch on a box, so the epoch refusal above is gone. A
  box re-made for another scope, another `vault_id` (a vault made anew) or another label, or with any
  visible field altered, refuses; a test goes field by field. (5) What a box reads off its vault is
  `BoxVault = Pick<Vault, 'applabel' | 'user_id' | 'vaultlabel' | 'vault_id' | 'vault_key_epoch' |
  'clock'>` (amended 2026-10-21 (trust_lines): `BoxVault` is a slice of the Vault object itself, its
  scope and `now()`, with `vault_id` taken from the lease that holds the key, so the snapshot-getter
  sentences below no longer apply). The vault gains read-only getters `logger`, `clock` and `keyDeriver`; `vault.clock` is
  the vault's checked clock, so a box's reading that fails drops the vaultKey as the vault's own
  readings do (amended 2026-10-21 (trust_lines): `vault.clock` is no longer exposed, a box reads the time with the
  public `vault.now()`, and a later bad reading drops nothing; see the clock entry). `vault_id` and `vault_key_epoch` come off the vault's snapshot getters, which can lag
  the vault's private vault props only inside a first unlock's awaits, before any key is in hand;
  `putBox`'s expectation and the seal read them in one synchronous run. A stale read can only make a
  box fail to open. (6) `vault.openBox(box)` and `tryOpenBox` take a `Box` or a `BoxRecord` and
  re-make it under this vault (`Box.make(this, props)`), so it opens under this vault's scope and id
  whatever vault the box was made for; they need the key in hand (`vault_locked` otherwise), ask for
  no proof and read no storage, re-check the key after the open, and tell `onBadNews` of
  `damaged_box`. (7) `vault.boxes` entries are copies, frozen through (the sidecar re-parsed with the
  freezing reviver; amended 2026-10-21 (trust_lines): deep-frozen with es-toolkit's `deepFreeze`, not re-parsed) when the vault takes a listing up, so nothing a host is handed shares an object
  with what the vault holds. This closes the note, in the entry on the vault's private fields below,
  that a summary's sidecar was not deep-frozen, and the A3 review's note that summaries' sidecars
  were shared with the vault's private listing.
* 2026-10-19 (branch 20261019-proof_wayin, [#201](https://github.com/mrflip/safebyok/pull/201)); 2026-10-20 (placement): **what a host hands in to prove itself is
  checked at the vault's door into a `Proof`, and a wayin opens only under one.** (1) `Proof.parse`
  (`packages/safebyok/src/proof.ts`) turns a passphrase string, or a passkey's answer `{ credentialId,
  prfSaltB64, prfBytes }` (typed `PasskeyAnswer`), into a `PassphraseProof` or `PasskeyProof`. The secret
  (the passphrase; the 32 PRF bytes) is a non-enumerable, non-writable, non-configurable property of a
  frozen instance (amended 2026-10-21 (b_simplify): `adorn` attaches it writable and configurable, and the proof's constructor then freezes the instance, so it is still fixed), and `toJSON()` returns `{ kind }` only, so JSON, `Object.keys`, a spread and Node's
  inspect do not show it. The passkey's PRF bytes are held by reference to the host's `Uint8Array`, not
  copied. The vault itself still reads `proof.passphrase` to give a new passphrase to the host's strength
  test (amended 2026-10-21 (wayin_rules): it does not; `PassphraseProof.checkStrongEnough()` does it). (2) `proof.wayinKeyFor(wayin)` derives the wayinKey, reading only the wayin's `salt_b64`
  (passphrase) or `wayinCtx` (passkey). (3) A `Wayin` (`PassphraseWayin`, `PasskeyWayin`) is made by
  `Wayin.make(vault, record, holder)` (amended 2026-10-21 (trust_lines): `Wayin.make(vault, vaultId, record)`), which re-validates the stored record through its Zod schema
  (refusing `damaged_wayin`), freezes a copy as `props`, and is itself frozen (amended 2026-10-21 (trust_lines): the copy is kept
  privately behind a `record` getter, on no own field). Its wayinCtx binds the
  vault's scope (the vault's public applabel, user_id and vaultlabel getters) and the `vault_id` and
  `registered_at` of the `holder`, the vault props record it was made from, passed explicitly because the
  vault's public fields lag its private state until it publishes (amended 2026-10-21 (trust_lines): the scope and the `vault_id` alone, the
  wayin holding that `vault_id` as a visible field of its own; the vault props' `registered_at` is no longer bound (amended 2026-10-26 (cipher_ctx): see the entry of that date), so an
  altered one no longer stops a wayin opening, and `VaultIdentity` and the `holder` are gone). 2026-10-20 (placement): the
  constructors of `PassphraseWayin` and `PasskeyWayin` are private; a wayin is made only by `Wayin.make`
  or `Wayin.seal`, which reach them through a static keyed by a module-private symbol (`madeFrom`), so
  no exported name builds a wayin from a record the Zod schema has not checked. This is TypeScript
  privacy only: JavaScript can still call `new`, as for `Box`, `Lease` and `Proof`. (Amended 2026-10-21
  (b_simplify): the constructors are ordinary public constructors that take a record already checked,
  and `madeFrom` is gone; `Wayin.make`, which checks a stored record against its schema, and
  `Wayin.seal` remain the documented ways to get one. The Coach: "This is paranoia. No, just write
  normal code.") `isDamaged()` (another vaultKey epoch
  than the holder's, or a salt of a length its kind never writes; amended 2026-10-21 (trust_lines): the
  epoch is gone with the field, and a salt of the wrong length alone) is checked before any derivation.
  (4) `wayin.tryOpen(proof)` returns an Outcome and never throws: a proof of the wrong kind is
  `bad_option`; a passphrase wayin made by another key deriver is `unknown_key_deriver`, and a damaged one
  `damaged_wayin`, each before deriving; a key deriver that throws anything but a VaultError becomes
  `unexpected_error` with the throw as `cause`, and nothing is logged. (Amended 2026-10-19, slots:
  `Wayin.tryOpenAmong`, a search across a list of wayins, is gone; the vault picks the slot by the
  proof's kind and calls `wayin.tryOpen(proof)`.) Amended 2026-10-23 (proving_gate, PR #260, branch
  20261023-proving_gate): **`Proof`, `PassphraseProof`, `PasskeyProof`, `wayinKeyFor` and `wayin.tryOpen` are gone;
  `src/proving.ts` replaces `src/proof.ts`, and no object holds the secret or hands out the wayinKey.** A
  `PassphraseProving` or `PasskeyProving`, made by its `seal`, holds the wayinKey as a non-extractable CryptoKey in a
  private `#wayinKey` field, never handed out, and the vaultKey it unwraps never crosses out of its methods
  (`demandOpens`, `resealWayinFor`, `sealWayins`, `grantLease`). `tryOpen`'s returned vaultKey pair (session and
  transient) no longer exists.
* 2026-10-19 (branch 20261019-outcome_adapters): **a refusal whose source cannot have quoted a record now
  carries that source as its `cause`, and `not_permitted` can come from the host and the driver.**
  (1) `convexVaultDB` (`refusing`, `safebyok-convex/src/convex-vault-db.ts`): a `ConvexError` whose
  `data` is `{ kind, message }` with kind `identity_revoked`, `not_permitted` or `vault_full`
  (amended 2026-10-21 (store_rulings, #217): no longer `vault_full`, see the Convex component entry
  below) becomes a VaultError of that kind and message with the `ConvexError` as `cause` (before: nothing of
  it, through `HostErrorSanitizer.refusalFor`). Its text is `[CONVEX M(<function>)] <message> Called by client`
  and its data was written by safebyok's server or the host's `getUserId`: function name, request id
  and that data, never the call's arguments. Every other Convex failure (`storage_unavailable`)
  still carries nothing of Convex's error, since a dev deployment's validator error quotes the
  arguments. Residual: a host that puts something sensitive in its own `ConvexError` data sees it
  ride as the cause. `safebyokErrorKindVals` (amended 2026-10-28 (validator_names): `SafebyokErrorKindVals` when this was written) gains `not_permitted`: `getUserId` may throw
  `ConvexError({ kind: 'not_permitted', message })` to refuse a signed-in user (locks nothing) or
  `identity_revoked` (locks the vault). (2) `graphqlVaultDB` (`refusalOf`, `safebyok-graphql/src/graphql-vault-db.ts`):
  a server refusal with `extensions.kind` becomes the VaultError with the client-side GraphQL error
  as `cause` (before: none); it holds the calm message, `kind`, path and locations, what the
  server's `crossing` already limits the wire to. A GraphQL error with `extensions.code`
  `FORBIDDEN` (a host's auth layer) is now `not_permitted` with a fixed message and that error as
  cause; `UNAUTHENTICATED` stays `storage_unavailable` on purpose (VAULTDB.md 5.5: a token expired
  mid-refresh is a passing fault, and `identity_revoked` would lock the vault). (3) `vaultResolvers`
  (`vaultDBOf`, `vault-resolvers.ts`): a VaultError thrown by the host's `vaultDBFor` of kind
  `not_permitted` or `identity_revoked` now crosses to the browser as it is, kind and message (the
  host chose the message); any other throw, VaultErrors of other kinds included (`postgresVaultDB`'s
  `bad_option` naming its setup), still crosses as a generic `bad_option`, its own message kept on
  the server as cause. (4) `postgresVaultDB` (`sent`, `safebyok-postgres/src/postgres-vault-db.ts`):
  a driver error with code `42501` (insufficient privilege, or a row-level security WITH CHECK
  violation) is now `not_permitted` with the driver's error as cause, not `storage_unavailable`.
  That cause may quote the statement's parameters (`query`/`params` on a PGlite or pg error) as
  before, and stays on the server: the README route recipe and the resolvers send only kind and
  message (amended 2026-10-21 (store_rulings, #217): the route recipe now sends a refusal's `meta`
  whole as well, only `box_stored` or `capacity` from a `VaultDB` verb; the `cause` still stays). An RLS policy that hides rows (USING) refuses nothing: Postgres filters them, so a vault
  reads as absent and a write over a hidden row as `stale_write`; only a refused insert or a
  missing privilege becomes `not_permitted`.
* 2026-10-19 (thread A6, getproof); 2026-10-19 (a_sec, #203): **`lockLanded`: a `lock()`, `close()` or `del()` landing while a
  prompt is up aborts the ask's `AbortController`, and the lock wins over an `attempt()` under way.**
  Every waiter on the ask is refused `vault_locked` at once and `ask.lockLanded` settles, so the
  dialog closes; an `attempt()` after that refuses `vault_locked` without reading storage or deriving
  a key. An attempt already under way is stood down in `#grantLease`, which asks the signal after the
  vault props are checked, again after the vaultKey is wrapped under the new leaseKey, and again
  after `putLease`: before the write it installs no key and writes no lease; if the abort came during
  the write it forgets the lease it just wrote (`delLease`), so the lock holds across a reload; either
  way `#vaultKey` is not set (amended 2026-10-21 (trust_lines): there is no `#vaultKey` field; the
  vault takes up no opened lease). The grant forgets a lease it wrote in the same way when, after the
  write, the vault props it was granted under are no longer the stored ones (amended 2026-10-21, thread b_fixes;
  the B2 `lease` entry above has it). This follows thread A3's take-up `AbortController` pattern (no
  counters). The signal covers only `lock()`, `close()` and `del()`: other relocks
  (`identity_revoked`, `rolled_back`, a moved `unlock_epoch`, the lease expiring) do not land on the
  prompt, and `unlock()` outside a prompt keeps its earlier behaviour (a lock during it does not stop
  it; TODO.md's lock-timing scenario 1, for the policy session). Starting over from the dialog
  (`vault.del()`) lands as a lock and closes the dialog.
  Amended 2026-10-19 (a_sec, #203; replacing the earlier statement that an attempt under way after
  Cancel may unlock the vault afterwards): an ask's answer, whatever it is, now stands down every
  attempt still under way on that ask. `Ask` holds a second `AbortController` (`#over`), aborted by a
  lock landing and by the answer settling (before any waiter hears the answer), and that is the
  signal the attempt's unlock checks before the lease wrap, before the lease write and after it. So an
  attempt still running after Cancel, or a second submit's attempt still running after the first
  answered `unlocked`, unlocks nothing, and a later `lock()` is never undone by it. `lockLanded` is
  still settled only by a lock (the first controller). An attempt after the answer refuses
  `vault_locked` without trying. Before, once answered, the ask was no longer tracked, so a `lock()`
  after a Cancel could be followed by the attempt finishing and leaving the vault unlocked with a
  lease. Edge: an answer landing exactly while an attempt is writing its lease under `lease_ending`
  forgets that lease (and so the one it overwrote), while the key already held in memory stays until
  its deadline. An overtaken attempt stands down any lease take-up (`#standDownTakeUp`) as it forgets
  the lease it wrote, so a hello that read that lease in between takes nothing up.
  Amended 2026-10-22 (primitives sprint, thread 5 (demand)): `#grantLease` no longer forgets a lease it wrote,
  whether the prompt ended or the vault props moved during the write. The write is forgotten by a `lock()` landing
  then (its forget is issued after the write, and the device database applies one scope's calls in order); a cancel
  alone leaves the lease in the pantry, and the next `ensureLease()` takes it up without a prompt. A lease left for
  vault props that have moved on is never taken up (take-up checks `gate_epoch` and `vault_tok`). So the
  "forgets the lease it just wrote" statements in this entry and in the `a_sec2` and `b_fixes` statements
  about the grant no longer hold.
  Amended 2026-10-23 (thread 9, gating): **the `Ask` and both its `AbortController`s are gone.** A gating (`RaisedGating`,
  `packages/safebyok/src/gating.ts`) is `landed` once it concluded, was declined, or a lock landed on it; its `lockLanded`
  settles only for a lock or a vault gone, and a proving's demand on a landed gating refuses `gating_concluded`. An attempt
  after the gating concluded refuses `gating_concluded` without reading storage. A lock or decline landing during the lease's
  write is in the entry on `putLease`. There is no `unlock()` outside a prompt to speak of: every unlock is a gating's.
* 2026-10-19 (thread A6, getproof); 2026-10-20 (placement): **`Ask`: one per prompt, with one shared answer, and its
  `attempt(proof)` runs the same unlock body as `unlock()`** (amended 2026-10-19, slots: it once took
  `{ wayinId? }`, an aim at one wayin, and `unlock()` likewise). `Ask`
  (`packages/safebyok/src/ask.ts`; `Ask.raise`, the static that makes an `Ask` and hands it to the host's
  `getProof`, is off the public surface since 2026-10-20 (placement): it is keyed by a symbol
  (`raiseAsk`) that no entry point exports, so only the vault raises a prompt and a host only answers
  the `Ask` it is handed) owns `why`, the vault handle,
  `attempt`, `lockLanded` and the one answer: every call that needs the vault while a prompt is up
  awaits that same answer, so there is never more than one prompt. `attempt` proves against the vault
  props as storage holds them now (a refresh first); a wrong passphrase is learned from the wayin's
  decrypt failing, never a comparison. The ask hands the dialog the live vault handle (`ask.vault`),
  whose public surface is the host's anyway. In `safebyok-react`, the dialog groups `attempt`'s
  refusals as the Contract does (`attempt-refusals.ts`): wrong passphrase or passkey, weak passphrase
  and wayin problems are shown in place; `created_elsewhere` as advice; `vault_locked`,
  `storage_unavailable` and any refusal not named close the dialog, answering `declined`; misuse and
  anything that is no `VaultError` go to the dialog's error boundary (reported through React's
  `onCaughtError`, the page untouched), whose Close answers `declined`.
  Amended 2026-10-23 (thread 9, gating): **`Ask` is replaced by the gating, and `attempt(proof)` by a typed attempt per `gatingkind`.**
  The gating is handed to `requestCleartext`; its attempt takes the passphrase or passkey answer, and the chain it runs
  is the unlock body (see the entry on the one door). `ask.vault` is `gating.vault`. The refusals the dialog shows in
  place are `wrong_passphrase`, `wrong_passkey`, `weak_passphrase` and `same_passphrase`; any other concludes the gating.
* 2026-10-19 (thread A6, getproof): **`Vault.make` takes `getProof`, the host's method that asks the
  user for a proof, and every data call now goes through `ensureLease()` to it.** `putBox`, `getBox`,
  `useBox` and `delBox` call `#ensureLease()`, which, when the vault is locked, absent or its lease
  ending, hands an `Ask` to `getProof` and waits. The host's `getProof`, and the dialog it shows,
  handle the passphrase. (1) Whatever `getProof` throws, or its promise rejects with, becomes kind
  `unexpected_error` (misuse) with the throw as `cause`; it is never logged, never told to
  `onBadNews`, never put in a message. (2) An answer that is not one of `'unlocked'`, `'declined'` or
  `'carry_on'` is refused `bad_option` without quoting the answer (a buggy `getProof` could hand back
  the passphrase); `'carry_on'` is accepted only when the ask's `why` is `lease_ending`. (3) With no
  `getProof` every ask is `declined` and the call refuses `vault_locked`, as before. (4) After
  `'unlocked'` or `'carry_on'` the vault still checks that a lease is in force (`#checkUnlocked`), so a
  `getProof` that lies, or a lease that ended while the prompt was up, still refuses `vault_locked`.
  (5) `putBox` validates its whisper, boxlabel and sidecar before it asks, so a call that cannot land
  never prompts. (6) In `safebyok-react`, `VaultProvider` is the default `getProof` (its
  `PassphraseModal`), held by a ref as `onBadNews` is, and gated per vault so a vault the provider
  let go asks no one. It shows the dialog only while `navigator.userActivation.isActive` is not
  `false` (true where the browser does not say), so a timer's or background call is answered
  `declined` unasked, or `carry_on` under a lease ending, rather than popping a dialog the user did
  not ask for. Amended 2026-10-19 (a_sec, #203): a vault the provider has let go tells no handler and
  asks no one. The provider's refs to the host's `onBadNews` and `getProof` now move in passive
  effects, not layout effects (replacing "layout effect" in the next entry); since React runs every
  passive cleanup before any passive effect, the effect cleanup that closes the old vault's gate
  always runs before the next user's handlers are installed, closing a sub-frame window in which the
  last user's news (with a boxlabel in `meta.box_listed`) or ask could reach the next user's handler.
  Amended 2026-10-22 (bank_provider): `VaultProvider` is replaced by `BankProvider`, which is the default `getProof` (its
  `PassphraseModal`, still shown only while the user's gesture is in hand) and gates its refs per bank, not per vault: a
  vault of a bank let go tells no bad news and asks for no proof (declined).
  Amended 2026-10-23 (thread 9, gating): **`getProof` is replaced by `Bank.make`'s `requestCleartext(gating)`, and its answers by the
  host resolving.** Points (1) to (4) now read: whatever `requestCleartext` throws is refused `unexpected_error`, with no `cause`, and never
  logged (it heard the passphrase; amended 2026-10-23 (thread 9b): the logger hears only `{ call, refusalkind }`); a gating still open when it resolves is declined (the call refuses `vault_locked`); with
  none every gating is declined. The host answers nothing, so `'unlocked'`, `'carry_on'` and their `bad_option` are gone, and
  no `lease_ending` ask exists. See the entry on the one door.
* 2026-10-19 (thread A5, react_over_class): **`VaultProvider` holds `onBadNews` in a ref, defers its
  first `hello()` a microtask, and throws `Vault.make`'s refusal from the effect.** (1) The provider
  hands `Vault.make` one stable teller that calls whichever handler the last committed render passed
  (updated in a layout effect), so a handler written inline makes no new vault. Bad news (a
  `VaultError`, never secret material) may therefore reach a handler from a later render than the one
  that made the vault; with no handler the teller does nothing, as `Vault.make`'s own default (null)
  does; the vault still keeps a handler's throw as `trouble`, as before. A handler that is anything
  but a function (or none) is passed to `Vault.make` as it came, which refuses it `bad_option`.
  (2) The provider's first `hello()` runs one microtask after the effect that makes the vault, and is
  skipped if the provider has let that vault go by then. StrictMode's development rehearsal makes a
  vault and closes it in the same task, so the rehearsed vault never subscribes or reads storage (a
  test counts `subscribe`, `getVaultProps` and `getMark`: one each); `Vault.make` is inert, so the
  rehearsed handle holds nothing. (3) `Vault.make`'s throw (misuse, `bad_option`) is thrown from the
  effect itself, which React delivers to the nearest error boundary as the very `VaultError`, rather
  than held in state and rethrown in render; a `hello()` refused as misuse, or with a value that is no
  `VaultError`, is still held and thrown in render. (4) `useOpenError().openError` is what the
  provider's own `hello()` was refused with while the vault is still `opening` (a condition or bad
  news), cleared once it opens; the snapshot's `trouble` is the latest bad news on any read, never a
  condition; a damaged record is both, the very same error object. `retryOpen()` and the re-hello
  after `delDamagedVault()` call `vault.tryHello({ staleMinutes: 0 })`, a fresh read of storage.
  Amended 2026-10-22 (bank_provider): **`VaultProvider`, `useOpenError`, `openError` and `retryOpen` are gone.** `BankProvider`
  makes the Bank in an effect and lets its vaults go in the cleanup; the first read runs in the bank (a birth begins a microtask
  after it is asked for, `#settleBirth`, and one let go in that task reads nothing, so StrictMode's rehearsal still touches
  storage once). `useVault` returns the bank's entry, holding the refusal (condition or bad news) where `openError` was;
  misuse is thrown in render to the error boundary; asking again is `bank.ensureVault` through `useBank()`.
* 2026-10-19 (branch 20261019-fields_and_make); 2026-10-19 (branch 20261019-proof_wayin, #201): **`Vault.make` takes a host function, `onBadNews(news)`,
  called with every `bad_news` refusal.** The family (`damaged_vault`, `rolled_back` (amended 2026-10-22 (bank): now `vault_behind`),
  `identity_revoked`, `newer_format`, `damaged_box`, `damaged_wayin`) is told synchronously, before
  the public call's promise settles, for each refusal a public vault call meets; also for bad news a
  background storage read or a write's catch-up meets (which has no caller), and once per box a
  listing newly shows damaged (a `damaged_box` `VaultError` carrying `meta.box_listed`, the
  DamagedBox: its boxlabel and `revision_tok`). Each error object is told once (a `WeakSet`). The
  handler is never awaited; what it throws, or its promise rejects with, becomes the vault's
  `trouble` (a `bad_option` `VaultError` whose `cause` is the host's thrown value) and goes to the
  vault's logger (`error`) and the platform's `reportError`. It cannot change what the caller gets.
  The news carries no secret material; `meta.box_listed` carries a boxlabel, which the vault never
  quotes in a message (a host's validators may admit any text) but does carry in meta, as
  `meta.box_stored` does (see the 2026-10-19 (returning) entry). 2026-10-19 (#201): a read of the vault props that finds a wayin
  `isDamaged()` tells `onBadNews` a `damaged_wayin` news whose `meta.wayin_listed` is that wayin's
  summary (no salt of a passphrase, no wrap), once per distinct stored record; the read still succeeds
  and the other slot's wayin opens as before.
* 2026-10-19 (branch 20261019-vault_class); 2026-10-19 (branch 20261019-fields_and_make): **the vault's in-memory state, the vaultKey among it,
  lives in ES private fields.** `Vault` (`packages/safebyok/src/vault.ts`) is now a class, and
  `Vault.make(opts)` returns an instance; its state used to live in the closure of `make`. Every
  piece of it -- the vaultKey in hand, the vault props, the device mark, the stores, the logger,
  the clock, the expiry timer -- is an ES private field (`#vaultKey` and so on), not a TypeScript
  `private` one, which is an ordinary property at runtime: `vault['vaultKey']`, `Object.keys(vault)`,
  `JSON.stringify(vault)` and a host's logging of the handle would all reach it. An ES private field
  is reachable only from code inside the class body, as the closure's variables were, so nothing
  outside the class, a host's script included, can read the key off the handle. The public methods
  are arrow-function fields bound to the instance (so `useSyncExternalStore(vault.subscribe,
  vault.getSnapshot)` and handing a method on alone work); they hold no secret and reach the state
  only through the class body. The constructor is private: `Vault.make` is the only way to make
  one, and it parses every option (`parseMakeVaultOpts`, `packages/safebyok/src/vault-opts.ts`)
  before anything else runs. Where to look: that no field holding key material is declared without
  `#`, and that later threads, which pull methods out into model classes holding a `vault`
  back-reference, do not widen the state into public fields to reach it. 2026-10-19
  (20261019-fields_and_make): the public fields (`state`, `boxes`, `passphrase`, `passkey`, `capacity`,
  `askPassphraseAt`, `trouble`, `vault_id`, `unlock_epoch` and the rest) are getters with no setter,
  each reading the frozen snapshot that one private `#settle()` publishes; the snapshot, its arrays,
  their entries and `capacity` are `Object.freeze`d (a box's sidecar JSON inside a summary is not
  deep-frozen; amended 2026-10-21 (trust_lines): it is, by es-toolkit's `deepFreeze`, as the box entry says). The vault never reads its own state back through a public property, only through
  `#` fields, so a host writing over a handle's property (`hello`, or shadowing `leaseMillis` with
  `Object.defineProperty`) changes nothing inside the vault; a test pins this. 2026-10-19
  (20261019-proof_wayin, #201); amended 2026-10-19 (a_sec2, #206): `vault.props` and `vault.wayins` exposed the stored
  vault props (frozen) and the `Wayin` instances to the host, wraps included. Now `vault.props` and
  `VaultSnapshot.props` are gone, and the snapshot's `passphrase` and `passkey` are summaries (2026-10-19,
  slots; once a `wayins` list of `WayinSummary`): no passphrase salt and no wrapped vaultKey (a
  passkey's summary carries its `credential_id` and `prf_salt_b64`); see the a_sec2 entry at the top of *Of Interest*. The vault also exposes
  `keyDeriver`, `logger` and a checked `clock` as read-only getters, which the wayin models read.
  Amended 2026-10-21 (trust_lines): the vault has no `#vaultKey`. The opened vaultKey is held only in a
  private field of an opened in-memory `Lease`, and the vault keeps only its lease, so locking drops
  it; the key never leaves the lease (the B2 `lease` entry). "Where to look" becomes: no key material
  is held outside that field. `Box`, `Wayin` and `Lease` read scope, key deriver, lease length and the
  time off the Vault object, the time through the public `vault.now()`, `clock` being no longer exposed.
* 2026-10-19 (branch 20261019-softlock_gone, on PR #189): **the rotation schema is removed; no
  `rotateVaultKey` was ever built.** The vault props' `prior_vault_key` (the previous vaultKey wrapped
  under the current one), its `PriorVaultKey` schema and the `priorFits` refinement (a prior exactly
  one epoch below from epoch 2 on, none at epoch 1) are gone from the core and the Convex, Postgres
  and GraphQL adapters' schemas, and the vault props moved to `safebyok-vault-v4` (2026-10-19, slots: and on to `-v5`). That tag opens
  every wayin's wrap ctx, so v3 wayins no longer open; a stored v3 record reads as `damaged_vault`
  (never `newer_format`), `delDamagedVault` clears it, and nothing migrates. `vault_key_epoch`
  stays on every record, reserved at 1 and never written otherwise by safebyok, but the schema still
  admits any positive epoch on vault props and checks none against a prior. It remains bound into each
  wayin's HKDF info / wrap ctx and held equal to the vault props', so storage cannot raise it and
  still have a wayin open, and the rollback check still refuses vault props at a lower
  `vault_key_epoch` than the device has seen. A box lists as under the held key only when its
  epoch equals the vault props'; any other lists as damaged. Amended 2026-10-21 (trust_lines):
  `vault_key_epoch` is removed from every stored record, write expectation and encryption ctx, with
  every check on it (the rollback check, the wayin and box epoch checks, the `putBox` expectation);
  the formats are `safebyok-vault-v6`, `safebyok-box-v8` and `safebyok-mark-v5`, and an older vault
  reads as `damaged_vault`, never `newer_format`. The vaultKey never changes today, and a vault made
  anew has a new `vault_id`, bound into every box. A rotation will need to add an epoch back, with its
  checks.
* 2026-10-19 (branch 20261019-delete_revision, on PR #177); 2026-10-19 (branch 20261019-no_clear): **`VaultDB.delBox` now takes the
  revision the device read, and storage reports what it removed; the base class takes that report
  as untrusted storage input.** The expectation is `{ vault_id, revision_tok }` (null for a
  box listed as damaged with no readable revision); `delVault` and `delDamagedVault`
  keep the vault-only expectation (amended 2026-10-22, store_verbs: `delVault` now expects `vault_tok` and `gate_epoch`; `delDamagedVault` the `vault_tok` alone). The arbitration is unchanged: the adapter compares only
  `vault_id` and removes whatever box is stored under the boxlabel, in one atomic step, so a
  deletion within the right vault still wins over any write; the revision never refuses. It only
  lets the adapter answer `deleted` (the revision named; for null, a record holding none that
  reads as one, compared as the listing reads it), `deleted_other` (another record, for instance
  one written over the box meanwhile) or `absent`; a vault mismatch is `null`, thrown as
  `stale_write`. Each adapter reads that answer from the same atomic step as the delete (Postgres
  `DELETE ... RETURNING`, one Convex mutation, one IndexedDB transaction, one synchronous turn in
  `localVaultDB`, the GraphQL server's reply), never a second storage call. The base class keeps
  only the `outcome` field, through the same `writtenBack` step `putBox` uses, and refuses
  anything else as `corrupt_record`, saying the deletion may have landed and quoting nothing.
  The vault's `delBox()` honors `deleted_other` and warns through the host's logger, naming
  neither revision nor boxlabel; the result stays void. Honoring and warning, rather than refusing
  as stale, awaits a Coach's confirmation. Amended 2026-10-19 (20261019-no_clear): `putBox()` no
  longer deletes first and logs no `deleted_other` of its own; a store is always one conditional
  `putBox`. A box listed damaged that names a revision is written over in that one write; one
  that names no revision is refused as `damaged_box`, writing nothing, its message telling the
  user to `delBox()` it first. This closes the race inside `putBox()` (A deletes and writes;
  B deletes A's write and writes; neither throws), and the gap between the two calls in which a
  refused write could say nothing was written after the delete had removed a record. The race
  still runs through an explicit `delBox()`: both devices list the box damaged with
  `revision_tok` null; A calls `delBox()` and then `putBox()`; B, its listing still stale,
  calls `delBox()` naming null and removes A's fresh write. B is warned only through the host's
  logger, as `deleted_other` with `damaged: true`, because a deletion within the vault wins over
  any revision. That stays the stated residual until the tombstone rework. Nothing stored
  changes.
* 2026-10-19 (returning); 2026-10-21 (thread C1, putbox_store): **`VaultDB.putBox` now resolves the box as storage holds it after
  the write lands, and the base class takes that answer as untrusted storage input.** Each
  adapter's `doPutBox` hands the box back from the same atomic step as the conditional
  write (Postgres `RETURNING`, the Convex mutation's return value, a read inside the same
  IndexedDB transaction or `localVaultDB` synchronous turn, the GraphQL mutation payload), never a
  second storage call, so the compare-and-write stays one event. The base class holds the answer
  to the check `getBox` makes (the Box schema, and the boxlabel matching the one written)
  and refuses a malformed one as `corrupt_record`; its message says the write may have landed and
  quotes nothing of the record, and its cause is the inner `corrupt_record` refusal, which quotes
  nothing either. No stored shape changed, and the vault does not yet use the returned value;
  `putBox` still refreshes after its write.
  2026-10-21 (C1): a refused write now answers from that same atomic step too, and the
  refusal carries what is stored. `putBox(scope, expected, box)` (amended 2026-10-21 (store_rulings, #217): it took `opts?`) is one conditional write per
  adapter (Postgres: one statement, an UPDATE whose SET is `CASE WHEN revision_tok = $read THEN
  new ELSE own`, or an INSERT ... ON CONFLICT DO UPDATE no-op, each `RETURNING` the row that
  is stored, so the winner reported is the latest committed, locked row and not the statement's
  snapshot; Convex: one mutation; IndexedDB and `localVaultDB`: one transaction or synchronous
  step; GraphQL: the server's VaultDB). When the stored box is not the one expected, the write
  is `stale_write` and `err.meta.box_stored` (amended 2026-11-12 (vaultdb_asks): the whole stored box is the answer's `dbhas`, and on the thrown error a `RowsOfRefusal` symbol property, not enumerable, read by `rowsOfRefusal`,
  `refusals/errors.ts`; `meta` itself carries only `capacity`, `fieldnames`, `oplabel`, `act` and `ask`, so a log of a refusal's `meta` holds no record) is the whole stored box record, its wrapped boxKey
  (`box_key_wrapped`) and ciphered whisper (`whisper_ciphered`) included, held by the base class to
  the check `getBox` makes: a record that fails becomes a `DamagedBox` (`{ boxlabel, damaged: true,
  revision_tok }`), and nothing stored is `null`. The Coach's intent: it comes in as a read, so
  the host can choose (open it and merge, or overwrite naming its revision) with no second round
  trip. The ciphertext and wrapped boxKey are under the vault's random vaultKey, not a passphrase-derived
  key, so neither is offline-guessable, and it is what a `getBox` by the same signed-in user
  returns. What it changes: this is a refusal's `meta` now holding ciphertext of the winning box
  (never plaintext, never key material in the clear), and it crosses wires: GraphQL's
  `extensions.meta.box_stored` (amended 2026-10-22 (wire_meta): no longer; amended 2026-11-07 (docblock_trim): over GraphQL the winning box travels among the
  `world` and `dbhas` of `safebyokPutBox`'s answer in the response `data`, see the 2026-10-22 wire_meta entry) and the Postgres route recipe's
  `refusal.box_stored`; the error's
  `cause` still never crosses. A host that logs or reports a whole `VaultError` including `meta`
  now logs that ciphertext. An audit of where refusal meta can leak (logs, error reporters, a host
  serializing errors) is the Coach's, later. (An earlier line here said a refused write
  carries no record; it did until this change.) Two refusals split off what was `stale_write`.
  `vault_mismatch` (condition) is a box write whose vault props (`vault_id`, `vault_key_epoch`; amended 2026-10-21 (trust_lines): `vault_id` alone) are no
  longer the stored ones; it carries no meta, since vault props (salts, wrapped vaultKey) never ride on a
  refusal (the a_sec2 ruling). Amended 2026-10-22 (lease_box): **a box read names the vault it expects**:
  `VaultDB.getBox(scope, boxlabel, { vault_tok })` (amended 2026-11-12 (vaultdb_asks): `getBox(ask)`, a `BoxGetAsk` that names the `vault_tok` and the expected row, and whose refusals are by act, `vault_void`, `vault_gone`
  and `vault_reborn`, as `absent_vault` or `vault_reborn`; there is no `vault_mismatch` refusalkind now) compares the stored vault props' `vault_tok` in the same atomic
  step as the read (every adapter: local, IndexedDB, Convex component query, Postgres single statement, GraphQL field
  argument) and refuses `vault_mismatch` for none, a tombstone, or another life. The vault maps it to `vault_gone`
  and marks its picture stale so the next hello reads storage, rather than opening a box of a vault made anew
  elsewhere and calling it `damaged_box`.
  Amended 2026-10-22 (bank): **a box read refused `vault_mismatch` makes the Vault object gone** (`#boxGetRefusal`,
  `packages/safebyok/src/vault.ts`; `vault_gone`, every later call the same, the bank's entry refused), where it
  stood marked stale for the next hello to discover. The old object is not repaired; the bank births another when
  asked. `invalid_box` (misuse) is a box the base class would not build,
  refused before storage sees it, which the vault relabels `bad_record`; neither message quotes the
  box. `putBox` also took `opts.signal`: an abort before storage answers resolved
  `storage_unavailable` with the signal's reason as `cause`, and a write already sent might still
  land (the base stopped waiting; the adapter's write was not cancelled), so a later read showed
  whether. Superseded, amended 2026-10-21 (store_rulings, #217): `VaultDB.putBox(scope, expected,
  box)` takes no signal any more (the Coach: "Rip it out"), so there is no abandon ->
  `storage_unavailable` path and no "may have landed" from a caller's abort. No storage call can be
  abandoned midway by the caller; timeouts are a later thread's (D1).
  Amended 2026-10-21 (store_rulings, #217): **Postgres box writes lock, and "landed" is the write's
  own condition.** Each box write locks the vault row `FOR SHARE`, then the box stored under the
  boxlabel `FOR UPDATE` (the same lock order as a vault deletion, vault row first), writing nothing
  to that box row by the lock; the write is conditioned on that row. A write has landed when its own
  condition passed: a row back from the UPDATE, or the INSERT's own new row, told from an
  `ON CONFLICT` no-op update by `xmax = 0`; never because the stored revision equals the one sent.
  So on every adapter a box write sent again after it landed refuses as `stale_write`, naming that
  box (the whole stored record, as the C1 ruling above already allows in `meta.box_stored`). The
  `xmax = 0` test is a Postgres implementation detail; if it misread, a rival's box would come back
  "landed" at another revision, which the base class already refuses as `corrupt_record`.
* 2026-10-18 (sprint reform): **three stored-format tags changed in the renaming, none with a
  migration.** Against the last release (0.3.0), the vault props format `safebyok-vault-v2` became
  `safebyok-vault-v3` (the unlock envelope became the "wayin", with the field renames that follow;
  vault props never carried a `revision_id`); the box format `safebyok-lockbox-v2` became
  `safebyok-lockbox-v5` (`note` became the sidecar, `sidecar_json`, beside the new `whisper_codec`
  and `whisper_schema_version`; `changed_at` became `written_at`; `revision_id` became
  `revision_tok`; `-v3` and `-v4` were only ever on `main`, never released); the device lease
  format `safebyok-unlock-v1` became `safebyok-lease-v1`. A 0.3.0 device database holds JSON-tuple
  rows (`["unlock",...]`, `["mark",...]`); today's ckeys are `lease^` and `mark^`. Each record's
  ctx (the associated data its ciphertext is bound to) follows that record's fields and tag; the
  construction is unchanged, and only field names, the tag and the purpose strings moved. The
  package is before 1.0.0, where stored shapes do not bind backward. An old record fails safe: a
  v2 vault reads as damaged (`damaged_vault`, never `newer_format`, since `safebyok-vault-v2` is
  listed among the older formats), and any older box lists as damaged. An old lease is never
  read as a lease: `idbDeviceDB` sweeps the old rows itself, silently, at the next lease read or
  forget (`src/idb.ts`), the 0.3.0 device mark along with the lease; a host's own DeviceDB that
  hands back an old `safebyok-mark-v1` mark sees it read as none, with the vault's one logger
  warning (amended 2026-10-27 (device_db_class): the `DeviceDB` base class now discards a row that fails its record check silently, with no
  logger warning). So the device mark is not kept from 0.3.0: rollback-check state starts afresh. Nothing
  old is ever decrypted by the new code, and nothing is rewritten in place. A Convex deployment
  refuses the new schema until its tables are cleared; Postgres hosts must run the summary
  changeset's Postgres steps before the new table SQL.
* 2026-10-18 (make_hello); 2026-10-19 (20261019-softlock_gone, amending points 1 and 2); 2026-10-19 (20261019-fields_and_make, amending the opening and points 1 and 4): **`openVault` is split into `Vault.make`, which returns a handle at
  once, and `vault.hello()`, which reads storage and the lease.** `Vault.make(opts)` is synchronous:
  it validates every option and returns the handle in state `opening`, reading no storage and starting
  no timer or watch; the first `hello()` reads (see the 2026-10-19 amendment below). `hello()` reads
  the vault props and this device's lease and settles the snapshot from `opening` into `absent`,
  `locked` or `unlocked`.
  Every method but `lock()` and `close()` awaits it first (amended 2026-10-19: `lockSoon()` is gone) (after its synchronous
  argument checks), so a call made before storage answers waits; a call that touches a whisper
  still needs the vault unlocked once `hello()` settles. Nothing that failed closed proceeds. No
  construction, ctx, stored format or key handling changed. Five points to look at:
  (1) **A lock does not wait for `hello()`.** `lock()` acts at once, storage reachable or not.
  Amended 2026-10-19 (20261019-softlock_gone): `lockSoon()` and the counter `revokesSoFar` are
  gone. Corrected 2026-10-19 (20261019-fields_and_make, PR #197): a `lock()` landing while
  `hello()` takes up the lease still wins, by another mechanism (each take-up is aborted by
  whatever drops or replaces the key; see this entry's 2026-10-19 fields_and_make amendment
  below), and the policy for lock timing versus other work in flight is still owed before 1.0
  (TODO.md, *Lock timing vs. work in flight*). Until then, a `hello()` taking up
  the lease while a lock landed took nothing up:
  `fetchLease` returned at once unless the counter `revokesSoFar` (raised by every hard lock --
  `lock()`, `del()`, a lock for untrusted storage -- and every `lockSoon()`) was 0 when that
  hello started, and it took nothing up if the counter had moved by the time the lease opened or
  the handle had closed. Tests held the lease read open while each lock landed.
  (2) **`hello()` is memoised.** Amended 2026-10-19 (20261019-softlock_gone): a lock is no longer
  kept from being undone on its handle by a later `hello()`; with the counter gone, a lease that a
  lock failed to forget (the device database threw) is taken up by the next `hello()` that reads afresh
  on the same handle, not only at the next page load (amended 2026-10-22 (primitives sprint, thread 5 (demand)): only the first hello, or
  `ensureLease()`, takes a lease up). What the rest of this point says of the
  counter, and of a lock staying locked on its handle, describes what stood until then.
  Callers share one in-flight promise; a rejected one clears at once; a resolved one is kept until a
  read of storage fails, storage the vault cannot trust refuses it (`identity_revoked`,
  `rolled_back`, `newer_format`, from any call, read or write), or the vault is deleted. The next
  call then reads storage and the lease again, but a handle on which a lock has revoked a lease (the counter
  above is not 0) takes up no lease: so a lock, hard, soft or for untrusted storage, stays locked
  on that handle even when the device database failed to forget the lease, and whispers stay refused as
  `vault_locked` until a proof unlocks it. A lease the lock could not forget is left for the next
  handle made (the next page load), as before. A handle whose first `hello()` was refused for
  untrusted storage has locked, so it takes up none; one whose first `hello()` failed otherwise
  (storage unreachable, say) has revoked nothing, so it still takes its lease up once a `hello()`
  (or a storage change bell) succeeds; an unlocked handle holds its key and loses nothing. If storage still refuses, the call meets the
  refusal again and the vault stays locked. A plain `lock()` does not reset the memo and forgets the
  lease in any case. Regression tests then covered `lock()`, `lockSoon()` and the untrusted-storage case.
  (3) **`Vault.make` refuses any option it does not take**, `bad_option`, by a strict Zod object
  over the option names. Before, unknown keys were ignored, so a host still passing the retired
  `forcePassphraseReentryHours` (now `leaseHours`) got the 7-day default lease: a longer unlock.
  The refusal names the unknown keys (the host's own field names, never a value; amended 2026-10-26 (zod_classic): `Bank.make`'s refusal
  names a key only through `sayable`, and says any other as "(a name not repeated here)"; amended 2026-10-27 (restyle thread 14, [#287](https://github.com/mrflip/safebyok/pull/287)): `Bank.make`'s refusal counts the unknown options and lists the options it takes, naming none of those it was handed, and its renamed-option table (`RenamedMakeBankOpts`, the new name of a retired one) is deleted) and, from a small
  table, the new name of a retired one. React's `VaultProvider` forwards the names of props it does
  not know to `Vault.make`, so those reach the error boundary rather than being dropped (amended 2026-10-22 (bank_provider): `BankProvider` forwards them to `Bank.make`, and the refusal is thrown to the error boundary).
  (4) **A refused `hello()` no longer closes the handle.** The handle stays open, its storage watch
  running, until the host closes it; the snapshot carries the refusal in a new snapshot field,
  `trouble: VaultError | null` (cleared by the next successful read), and the vault's logger warns
  of it. A `VaultError` carries no secret material, as before. While no `hello()` has succeeded, a
  storage change bell runs `hello()` (lease take-up included) rather than a bare refresh.
  (5) **A read of storage takes up the vault props, the device mark and the box listing
  together, only once the listing has been read**, so a read failing partway never leaves the vault
  props of one read beside the boxes of another. When the fresh vault props show the vault
  changed elsewhere, the vaultKey is still dropped and the lease, outdated by the change, discarded before the listing is read,
  as before.
  Amended 2026-10-19 (20261019-fields_and_make): **`Vault.make` touches nothing; the first `hello()`
  reads.** Make reads no storage and no device database and starts no timer and no watch (it still reads
  the host's clock once, to check it); it no longer starts `hello()` itself. The first `hello()` --
  the host's, or the one any call but `lock()` and `close()` starts -- reads storage, starts the
  storage watch and settles. `hello({ staleMinutes })` (default from `Vault.make`'s `staleMinutes`,
  5 minutes; `Infinity` accepted) reads nothing when the last successful storage read began within
  that many minutes by the vault's clock, and only re-settles the picture (a lease past its deadline
  shows locked); it always reads afresh after a failed read, after untrusted storage
  (`identity_revoked`, `rolled_back`, `newer_format`) or after `del()`. Data calls keep their own
  reads before writes; the window affects only what a host's `hello()` shows. The clock read that
  stamps each read is the vault's checked clock: a clock gone wrong now refuses a storage refresh
  too, dropping the vaultKey first (amended 2026-10-21 (trust_lines): there is no checked clock after
  `Vault.make`, and a clock gone wrong no longer refuses a refresh or drops the vaultKey; a clock that
  throws fails that call as `unexpected_error`). Point 4: `trouble` no longer carries storage conditions. It is
  the latest bad news (or the `onBadNews` handler's throw), cleared when a storage read finds no
  damaged box; a condition such as `storage_unavailable` reaches only its caller (a refused
  `hello()` rejects to whoever called it) and the snapshot's `syncing: false`, so a background
  read's failure shows in the snapshot only as `syncing: false` (and the logger's warning).
  Amended 2026-10-19 (20261019-fields_and_make, PR #197; amending point 1): **a `lock()` landing
  while a `hello()` takes up this device's lease is no longer undone.** A take-up (`#fetchLease`)
  reads the lease record, checks it fits, unwraps the vaultKey under the leaseKey (amended 2026-10-22 (lease_box): no unwrap at take-up; the wrap is first tried at the lease's first cipher or decipher, see the take-up abort-guard entry above), then installs the
  key and deadline; as the default five-minute `staleMinutes` makes a routine `hello()` re-run it, a
  `lock()` between the read and the install could be reversed (unlocked in memory, lease deleted),
  and an older lease could overwrite a fresher `unlock()`. Each take-up now holds an
  `AbortController` (amended 2026-10-22 (primitives sprint, thread 5 (demand)): a lock, a grant and `close()` stand it down; the expiry and other
  drops no longer do; amended 2026-10-23 (thread 9, gating): the AbortController is gone, and a take-up made inside a gating that has landed installs nothing); whatever drops or replaces the key (`#dropKey`, called by lock, close, del, the
  expiry timer and relocks; and `#grantLease`, as an unlock or wayin change begins writing its
  lease, before the write, so a take-up that read an older lease cannot forget the fresh one by
  discarding the older) aborts it. An aborted take-up installs nothing and discards no lease
  record (the lease then in the device database may be the overtaking change's own). Nothing else about lock timing
  versus work in flight changed: the policy owed before 1.0 (TODO.md, *Lock timing vs. work in
  flight*) is still open.
  Amended 2026-10-19 (a_sec, #203): a hello's lease take-up also takes nothing up when the vault
  props it fitted the lease against are outrun during its waits (`#outrun(held)`: `vault_id` or
  `unlock_epoch` moved, or the handle closed), even though no key is held for the "outlived" relock
  to drop. Before, a passphrase change or wayin removal on another device (new `unlock_epoch`), or the
  vault deleted and made anew elsewhere (new `vault_id`), landing during the unwrap left this device
  unlocked under the new props with the old key, indefinitely, defeating the epoch's revocation. The
  lease is left for the next hello, which discards it as not fitting. Also 2026-10-19 (a_sec, #203):
  a storage read (`#doRefresh`; amended 2026-10-28 (vault_refresh): was `#takeStorage`) that finds the vault props changed from those held (a new
  `unlock_epoch` or `vault_id`, or the vault gone) now takes them up at once, together with the mark,
  before any further await: it drops the key, stands down any take-up, and (for a different
  `vault_id`) empties the box listing; only then does it forget the lease and list the boxes (amended 2026-10-22 (primitives sprint, thread 5 (demand)):
  a read that finds the lease revoked drops it from memory and forgets nothing). Before,
  it decided "outlived" first and assigned the new props only after awaiting `delLease` and
  `listBoxes`, so a take-up or an unlock's lease grant that finished inside those waits still saw the
  old props through `#outrun`, installed a key fitted to them, and was never relocked. A revocation
  now wins by construction, not by timing. Two other writes of vault props no longer write older
  props over newer ones a read took up meanwhile: an unlock that creates the vault (`#settleUnlock`)
  and a change to the wayins (`#reviseWayins`); in both, the lease grant that follows finds its props
  outrun and takes nothing up.

* 2026-10-18: **the context bytes of every wayin changed spelling, not construction, with the
  rename to "wayin".** A wayin's wrap is bound to a context of the record's format tag, then its
  whole stored header, as key-sorted JSON (a passkey wayin's HKDF `info` is the same bytes); it now
  spells the renamed fields and begins `safebyok-vault-v3` (since 2026-10-19, `safebyok-vault-v5`, so v3 and v4 wayins no longer open, and with a header that holds no `wayin_id` or `wayinlabel`: see the slots entry at the top; since 2026-10-21
  (trust_lines) `safebyok-vault-v6`, the header holding no `vault_key_epoch` either, so a v5 wayin no longer opens). The construction and the purpose
  strings are unchanged. A `safebyok-vault-v2` record reads as `damaged_vault` on adapters that read
  it (a Convex deployment refuses the new schema until its tables are cleared), with no migration,
  so no old ciphertext has to open under the new bytes. Rejected: a translation back to the old
  spellings under the v2 tag, which puts a name table in the crypto path for records nobody reads.
* 2026-10-16: `describeVaultDB` now races every compare-and-write line (VAULTDB.md, 3.1 to 3.5, 3.7,
  4.5) from two devices, holding one before each of its round trips while the other moves
  (`raceEveryWay`, a turnstile the adapter's test factory wires into its client). What it shows: no
  check is split from its write across round trips or awaits, and no in-process lock or queue
  makes the devices take turns. What it cannot: split one round trip. Every in-tree backend under
  test runs one call at a time, which is the real promise of Convex's mutations and of IndexedDB's
  readwrite transactions, but not of Postgres at READ COMMITTED, whose statements run at once: the
  atomicity of `postgresVaultDB`'s one-statement writes under concurrent connections is reasoned
  (thread 11's verdict), not tested. The self-tests that prove the races catch a broken adapter
  run over an in-memory backend, not over each real one. Separately, `postgresVaultDB` now calls a
  subscriber once as its listen begins (6.1), so a vault reads a write that landed while its watch
  was starting, which it missed before.
* 2026-10-16; 2026-10-19: **the `vault_key_epoch` expectation** (`VAULTDB.md` line 3.8). Amended 2026-10-21 (trust_lines):
  removed; `vault_key_epoch` is gone from boxes, from `putBox`'s expectation and from every adapter's
  comparison, which compare `vault_id` and `revision_tok`. A vault made anew has a new `vault_id`,
  bound into every box, and a write aimed at the old one is refused; a rotation will need to add an
  epoch back, and this expectation with it. What stood: Every box carries
  the `vault_key_epoch` of the vaultKey its boxKey is wrapped under (bound into both its
  encryptions with the rest of its header), and `putBox` lands only while the scope's stored
  vault props have that epoch, compared by the adapter in the same atomic step as `vault_id` and
  `revision_tok`; the base class refuses a box whose own epoch is not the expected one. This is
  the only thing that stops a device still holding a replaced vaultKey, which has not looked at
  the vault props since, from sealing a new whisper under it: `putBox()` does not read the vault props first.
  An adapter that skips the comparison lets that device write a box the replaced vaultKey
  opens. `localVaultDB` compares it now; IndexedDB, Convex, Postgres (and GraphQL through it) do
  not yet, and the battery holds them to it as a pending test until they do. Every vault is at
  epoch 1 today: nothing replaces a vaultKey yet (2026-10-19: the rotation schema is gone, so the
  comparison now guards a box built wrong, and stays so a later rotation needs no new
  contract). Deletions name no epoch. A box whose epoch is
  not the vault props' reads as `damaged_box`, its key never tried.
* 2026-10-16; 2026-10-19 (a_sec2, #206): **the rollback check.** Amended 2026-10-22 (bank): **the device mark is replaced by the device record, and `rolled_back` by `vault_behind`; what follows describes the mark and no longer holds except where restated here.** Per scope, across the vault's lives, the DeviceDB holds `{ device_id, highest_vault_epoch }` (`packages/safebyok/src/device-db.ts`), written by `raiseDeviceRecord`: a store-side max in one transaction (IndexedDB: one readwrite transaction via idb-keyval `update`), so a tab that saw less never lowers it and the first `device_id` stored stays (the two-tabs write-back below no longer exists). It is raised at birth, after each refresh's take, after this device's own gate writes (first unlock, `putWayin`, `delWayin`) and after `del()` (to the tombstone's `vault_epoch`); `delDamagedVault` raises it to its tombstone's epoch instead of forgetting it. The Coach's ruling (option A): one highest `vault_epoch` per scope, raised at each refresh too; `vault_epoch` is compared by <=, never bumped on reads. A birth (`bank.ensureVault`, `packages/safebyok/src/bank.ts`) whose fetched `vault_epoch` is below the record's highest births nothing; a refresh (`src/vault.ts`) refuses it as `vault_behind`, takes nothing, and locks (refusal policy 'lock', the lease forgotten as for `identity_revoked`). The refresh reads the record BEFORE `getVault`, and judges "older than the picture in hand" (same `vault_tok`, lower epoch: a late read of this tab's own write) BEFORE the behind check, so neither this tab's own write nor another tab's raise is a false `vault_behind`. The record spans lives, so a deletion's tombstone counter carries on in it, where the mark held one vault per scope. The only way out is `bank.clearCachedVault`, which forgets the record and the lease and lets the Vault object go: a deliberate host action, never offered to the user as a prompt (the `delMark` recipe below is retired; amended 2026-10-22 (bank_provider): `useBank()` hands it to React hosts as the way past `vault_behind`; it weakens this check until the next birth, so it is for the user's or host's say only, and `BankProvider` never calls it) Residual: a device whose record was cleared, or that never saw the newer copy, cannot tell; a failed raise after a read or own write is a logger warning, not a refusal, so detection is weaker until a later read raises it. Amended 2026-10-22 (bank): **the device record is validated at the boundary.**
  `deviceRecordFor(scope, answer)` (`packages/safebyok/src/device-db.ts`; amended 2026-10-28 (vault_refresh): now the `DeviceDB` base class's `getDeviceRecord` and `raiseDeviceRecord`, as amended below) checks every record a DeviceDB hands back
  (`tryGetDeviceRecord` at birth and at each refresh, and `tryRaiseDeviceRecord`'s answer at birth) against the
  `deviceRecord` schema (amended 2026-10-28 (validator_names): `DeviceRecord` when this was written) and the asked scope; one that fails, or names another scope, reads as none. At birth the
  record is then started again under its own scope, and a malformed raise answer gives way to the record the bank
  handed over. So a malformed or misfiled record puts no `device_id` into a sealed wayin, and a record of another
  scope refuses no vault `vault_behind` (amended 2026-10-27 (device_db_class): the schema half of that check is now the `DeviceDB` base class's, which parses every device record before handing it back and discards one that fails through the store's `doDelUnparsed`, only while it still will not read; `deviceRecordFor` still checks the scope; amended 2026-10-28 (vault_refresh): `deviceRecordFor` is no longer exported or called by the vault or the bank, and the scope check lives in the base class too: `DeviceDB.getDeviceRecord(scope)` resolves a checked `DeviceRecord | null`, and a record filed under the scope that names another reads as none and stays stored, not discarded; `DeviceDB.raiseDeviceRecord(record)` resolves the record it stored, checked the same way, or null when that fails, which only a host's own record can, and the bank's birth then gives way to the record it handed over, so no caller can skip the check). `raisedDeviceRecord` is no longer exported: the base class owns the never-lower rule and hands the store's `doRaiseDeviceRecord(deviceScopepath, raisedFrom)` an updater it must call inside one read-modify-write transaction). Reading as none weakens the rollback check until the next raise, the same
  failure as a lost record. Amended 2026-10-21 (trust_lines): the mark keeps `vault_id` and the highest
  `unlock_epoch` only (`safebyok-mark-v5`); `vault_key_epoch` is removed, so the refusal of a lower one,
  the wayin check on it and the rotation case below no longer exist, and older vault props of the same
  `vault_id` under a forged higher `unlock_epoch` pass, bringing back at most a wayin since put or
  removed, as nothing replaces the vaultKey; a rotation will need an epoch and this check on it. What
  stood: Each device keeps a device mark per scope in its deviceDB:
  the vault's `vault_id` and the highest `unlock_epoch` and `vault_key_epoch` it has seen the
  vault props at, raised on every read of newer vault props and after its own writes. Vault props of the same
  `vault_id` at a lower `unlock_epoch`, or a lower `vault_key_epoch`, are refused as `rolled_back`
  at open, unlock, every change to the wayins, and
  every refresh, before anything is taken from it; a vault unlocked when it meets one stays as it
  stood. Its reach: only a device that saw the newer vault props, and only while its local storage
  lasts (clearing site data, a damaged mark, or another `vault_id` -- a vault made anew -- starts
  a new mark). Its blind spot: vault props cannot be ordered across `vault_id`s, so storage serving an
  old, deleted vault in place of the current one is not caught, nor is anything on a device
  that never saw the newer vault props. A mark holds one vault per scope, so storage that hands back
  another vault's vault props even once moves the mark to that vault, and an older copy of the first is
  then taken as it stands. `unlock_epoch` is bound into no encryption, so storage can serve an
  older vault props under a raised `unlock_epoch`; but `vault_key_epoch` is bound into every wayin
  and held equal to the vault props', so storage cannot raise it on older vault props and still have a
  wayin open, and the mark refuses one at a lower `vault_key_epoch` whatever its `unlock_epoch`:
  vault props from before a rotation, and with it the vaultKey the rotation replaced, are caught even
  so. What still passes is older vault props at the same `vault_key_epoch` under a forged higher
  `unlock_epoch`: it can bring back only a passkey `delWayin` dropped or `putWayin` replaced (amended 2026-10-21 (wayin_rules): or removed by a new passphrase; amended 2026-11-03 (cleanup): in the shipped core, `src/vault.ts`; not in `models/`), or a passphrase
  `putWayin` replaced, which still opens only the vaultKey the vault is under, never a
  replaced one. (A device that opens such vault props through its lease opens no wayin:
  it takes the vaultKey it already held, and shows the older copy's wayin summaries.) The way out of a
  refusal is the host's: it forgets the device's mark (`valOf(await deviceDB.delMark(scope))`;
  amended 2026-10-19: once a bare `deviceDB.delMark(scope)`, before every DeviceDB verb resolved an
  `Outcome`) and opens again,
  taking the older copy as it stands, the core README's recipe. Amended 2026-10-19 (a_sec2, #206): a
  handle that locks as `rolled_back` now also forgets the vault props it holds (its state reads
  `opening`), so the recipe works on the very handle that refused. It used to keep the newer vault
  props, and a later read's older copy was then taken for a stale read and declined; the handle kept
  the newer epoch, and every change to the wayins refused `stale_write`. A test runs the recipe on
  one open handle. A known corner, with no mechanism added: suppose this device's own write of its
  mark failed after a change to the wayins (logged by `#raiseMarkAfter`), and storage was then
  restored; the handle may go on refusing `stale_write`. The class doc tells the host to close the
  handle and open a new one. The README has the host decide that
  from its own knowledge of a restore, never from the user's answer: storage that rolls back on its
  own would ask the user the same, and the user cannot tell the two apart. `del()` and
  `delDamagedVault` forget the mark. Two tabs of one device
  each read and write the mark without a lock, so a tab that read older vault props before the
  other tab's newer one can write the mark back down: the check weakens to the older epoch. The
  mark is read before the vault props are, so newer vault props that another tab,
  or this one, landed while it was being read never pass for a rollback: against storage whose
  reads see every write landed before them, the check never refuses wrongly. Within the vault props,
  a wayin whose `vault_key_epoch` is not the vault props' is passed over as damaged
  (`damaged_wayin`), so a wayin spliced in from older vault props never hands over its vaultKey
  as the current one.
  Amended 2026-10-24 (refresh_rulings): the order this entry gives, "older than the picture in hand" judged BEFORE the behind check, is reversed;
  the refresh now tests `vault_behind` first (see the entry "a read older than the vault props in hand is ignored", amended the same day).
* 2026-10-16: **`device_id`.** Every wayin carries the `device_id` of the device that
  added it, and its `registered_at`, both in its header and so bound into its wrap (and, for a
  passkey, its HKDF `info`), and kept when the wayin is sealed anew. The id is a random UUID
  (`crypto.randomUUID`) a device mints for one vault the first time it reads or makes it, kept
  only in its device mark (amended 2026-10-22 (bank): in the device record, beside `highest_vault_epoch`; the first stored stays): never derived from the device (no fingerprinting, hardware or
  advertising identifier, no user-agent label), and one per vault per device, so the server learns
  which wayins one device added to one vault and nothing more -- no link between a user's
  vaults, or between users on one device. It is visible to the server in the clear. No
  user-chosen device label is stored. Clearing site data mints a new id; wayins keep the old.
  Amended 2026-10-23 (proving_gate): **a caller no longer supplies a wayin's `device_id` or time.** Sealing a proving
  over `{ slotlabel }`, rather than over a current wayin's header, mints a fresh header: for a passphrase, the vault's
  key deriver label, a fresh random salt (the deriver's `salt_bytes`), this device's `device_id` and `registered_at` =
  the vault's clock now; for a passkey, the answer's `credential_id` and PRF salt, `device_id` and `registered_at`.
  Amended 2026-11-07 (device_bank, sprint react_new, thread 15, branch `20261107-device_bank`): **the new core's `DeviceDB` mints the `device_id` per bank scope,
  not per vault, through `ensureCachedBank`.** `DeviceDB.ensureCachedBank({ applabel, user_id })` (`packages/safebyok/src/storage/device-db.ts`) answers the device's bank row
  `{ applabel, user_id, device_id }` and mints `device_id` on the first call with `crypto.randomUUID()` (through `randomId`, `helpers/crypto.ts`); the host
  (`BankProvider`, a later thread) hands that `device_id` to `Bank.make`, and each wayin carries it in the clear, visible in storage. It is random because an id drawn
  from anything about the device or the user would link what the vault does not; a fresh UUID per bank scope links only the wayins one device built under one bank
  scope. The bank row is not secret and holds no key material: it is outside the eight secret values of `notes/guarantees-big.md`, and G7's closed set is unchanged.
  `IdbDeviceDB` keeps bank rows in a separate IndexedDB database, `${dbName}:bank-v001-001-001`, not in the lease database `${dbName}:device-v001-001-001`, so the
  lease rows (which hold the `lease_key` handle) and the bank rows never share an object store. A stored bank row that fails its check (`SX.bankRow`) is replaced with
  a freshly minted one, inside the same transaction; the device then goes by a new `device_id`, which only changes what later wayins carry. Device-store failures in
  the new verbs pass through `storeFailed` as every `DeviceDB` verb's do (name only, no message or cause), G8 unchanged.
* 2026-10-16: the record formats moved on with these fields (to `safebyok-vault-v2`,
  `safebyok-lockbox-v2` and `safebyok-mark-v1`, since moved on again to `safebyok-vault-v3`,
  `safebyok-box-v6` and `safebyok-mark-v3` (amended 2026-10-19 (put_wayin): this said "today's" of `safebyok-vault-v3`; the vault props' format is now `safebyok-vault-v5`, as follows); the mark moved to `safebyok-mark-v4` on 2026-10-19, and the vault props to `safebyok-vault-v4` the same day and on to `safebyok-vault-v5` (slots), so a stored `safebyok-vault-v3` or `-v4` record reads as `damaged_vault`, listed among the older formats), and each ctx's first part with
  them. No vault written before reads: its vault props are `damaged_vault`, and `delDamagedVault`
  recognizes `safebyok-vault-v1` as an older format, not a possibly newer one, so it clears such a
  vault rather than asking the user to update the app.
* 2026-10-16: the VaultDB contract (`packages/safebyok/VAULTDB.md`, line 4.2) makes a storage
  adapter's box limit a best effort: writes made one after another never pass it, but writers
  racing for the last places may take a vault a few past it, and a client that bypasses the
  library (a modified browser) is the host's to meter, as an abuse quota, not the adapter's to
  stop. An adapter may offer a hard limit only as an opt-in. The vault's own `maxBoxes` is
  enforced in the client alone. Postgres today holds a hard limit on the server (#89); the next
  thread replaces it with this best effort.
* 2026-10-15: a box row that fails the listing's check (not JSON, a malformed sidecar or time, a
  record naming another boxlabel than the ckey it sits under, an unknown `format`) is listed as
  `{ boxlabel, damaged: true }` instead of making `listBoxes` -- so every `refresh()` and
  `hello()` -- refuse `corrupt_record` (amended 2026-10-21 (fault_kinds): `getBox` on such a row
  refuses `damaged_box` at the `VaultDB` layer, a record naming another boxlabel included). The boxlabel comes from where the row is stored (a
  `VaultDB`'s `doListBoxes` now hands up `{ boxlabel, box }` pairs (amended 2026-11-11 (vaultdb_asks): an adapter's `doListBoxes` fetches `{ world, boxes }`, `BoxesFetched`, each box such a pair, and returns `classifyStoredBoxes` of it, a `BoxesStored`); the in-tree adapters read
  it from the ckey, Convex from its column), never from the damaged record, and nothing else of
  the record reaches the snapshot. A row whose boxlabel the vault's `validators` refuse --
  stored under other checks, before a host narrowed them -- lists as damaged too, and `delBox()`
  reaches it by its stored name: for a box that is already stored, `delBox` checks the boxlabel only as
  text (the ckey it rebuilds is still this scope's own). So the snapshot carries a damaged box's
  boxlabel as stored, text the host's check refuses: one who can write storage can put any text
  there, as a name a host renders. `putBox()` checks every boxlabel against
  the host's check, so it refuses a refused name (`bad_label`, writing nothing) even over a box
  stored under it. `putBox()` over a
  box whose record fails validation (any listed as damaged, and one whose ciphered fields are
  missing or malformed) now deletes it (`delBox`, expecting only the `vault_id`) and then writes
  a fresh box expecting no revision, carrying neither its sidecar nor its `registered_at`; two
  steps, so a failure between them leaves the box deleted. Since that deletion names no revision, it
  also removes a sound box another device stored under the boxlabel after this store read the
  damaged one (this store's write then takes its place, but should the write fail, neither is left;
  amended 2026-10-18: this once said "as a retried store's would", before `putBox()` stopped retrying), and a deletion of the damaged box elsewhere does not stop this
  store. What one who can write storage could already do -- delete or replace any row -- is
  unchanged; what is new is that planting junk under a boxlabel shows the user a damaged box where
  a refused open used to show, and that the user's next `putBox()` to that boxlabel clears the junk
  rather than refusing. `getBox()` and `useBox()` still refuse a damaged box. (Amended
  2026-10-19, 20261019-no_clear: the delete-first is gone. `putBox()` is one conditional
  `putBox`; a damaged box naming a revision is written over in it, carrying nothing forward,
  and one naming no revision is refused as `damaged_box`, writing nothing, until the user calls
  `delBox()`; the two-step and removal behaviors described here no longer exist.) Amended 2026-10-21
  (trust_lines): the boxlabel stays bound into each box's encryption context. A plain check that a
  stored record's boxlabel matches the label it is stored under remains in `getBox` and the listing; it
  catches a misfiling adapter, but a hostile server can rewrite both, and the listing shown while locked
  is unauthenticated. The host's validators gate writes only (`putBox`); reads and deletes check the
  floor alone.

* 2026-10-15: `delBox(boxlabel)` removes a box whose stored record fails validation or
  verification (`corrupt_record`; amended 2026-10-21 (fault_kinds): `damaged_box`), rather than refusing it: it reads the record only to tell an
  absent box (`absent_box`) from a present one, and a damaged record counts as present. It still
  needs the vault unlocked, still names the boxlabel the caller gave, and still lands only in the
  vault this device holds keys for (its `vault_id` expectation). `getBox()`, `useBox()` and the
  background refresh still leave a damaged record in place; only an explicit deletion of that
  boxlabel deletes it. Amended 2026-10-21 (trust_lines): `delBox` no longer reads the box before
  deleting; storage's own `absent` answer is reported as `absent_box`.
* 2026-10-15: a scope's `user_id` is text of 1 to 100 characters (`UserId`), checked at
  `Vault.make`, by every `VaultDB` verb, and in every stored record that names a scope; a refusal
  names the bound and never quotes the id. The Convex component's validators and its `getUserId`
  check do not bound it themselves: the client's `VaultDB` refuses a longer one before a call is made.
* 2026-10-15: `pnpm-workspace.yaml` sets `minimumReleaseAge: 10080` (seven days, in minutes) and
  `minimumReleaseAgeStrict: true`: pnpm resolves and installs nothing, transitive dependencies
  included, younger than that, and fails rather than fall back; the frozen-lockfile install in CI
  verifies the lockfile against it too. Its exceptions are `minimumReleaseAgeExclude` entries,
  each by name and exact version, each listed here until removed (PROCESS.md, *Dependencies*).
  Adding the rule re-resolved the whole lockfile (the old one held 51 entries under seven days
  old) and lowered the floor of nine direct dependencies' ranges to releases that had aged (the two hand
  pins on `graphql-yoga` and `@graphql-tools/schema` became ranges again: the rule now does what
  they did). Dependabot's `cooldown` is 7 days to match. Amended 2026-10-28 (20261028-helpers_bump;
  the Coach approved taking it early): the first exception. `convex-helpers@0.1.129` (published
  2026-10-21T23:13Z) was exempted by exact version in `minimumReleaseAgeExclude` and pinned exactly
  as a devDependency of `safebyok-convex` and `e2e` (the peer range is ^0.1.129), about 23 hours
  before it passed seven days (2026-10-28 23:13 UTC). It is a build and test-time dependency (its
  `zodToConvex` derives the component's Convex validators from the core's Zod) and a peer of
  `safebyok-convex`; 0.1.128's `.ts` sources broke `erasableSyntaxOnly`; with 0.1.129 TypeScript
  resolves its imports to `.d.ts`. Exception ended, amended 2026-10-28 (20261028-helpers_range, thread 28): the same day, ahead of
  its seventh day, the `minimumReleaseAgeExclude` entry was deleted from `pnpm-workspace.yaml` and the exact devDependency pins in
  `safebyok-convex` and `e2e` returned to `^0.1.129`; no exception is standing.
* 2026-10-15: `mask` (`safebyok/utils`) takes a whisper and returns text meant for display: its
  first and last few characters (two and four by default, at the caller's choice) and, up to
  `maxLen` (15 by default), its length. Beyond `maxLen` the result is fixed-width
  (`head***...***tail`), or `maxLen` stars when even that does not fit, so the length stops showing;
  a `head` and `tail` large enough to cover a short whisper show it nearly whole, and `minStars: 0`
  shows a short one entirely. It makes the whisper safe to butcher (normalize and strip the whole
  input), butchers it, and then checks the result is safe by passing it through the same stripping,
  so every result, even the stars, is free of combining marks, control, format, surrogate,
  private-use and unassigned code points, spaces, ignorable code points, bidirectional controls and
  direction marks, and the symbols drawn blank or as a box (U+2800, U+1D159, U+FFFC); it is one
  plain line that cannot hide or overwrite anything. Right-to-left letters and numbers are kept (the
  Coach's ruling: strip the direction markers, not the scripts), so a mask may reorder neighbouring
  neutral characters, such as stars and punctuation, in a display; with no controls in it, it cannot
  do worse. `mask` is meant for plain text, and arbitrary blobs may give unusual behavior. `head`,
  `tail` and `minStars` are capped at 1000, so no option makes it build an unbounded string. It
  throws `bad_option` or `bad_whisper` without quoting its input.
* 2026-10-14 (revised 2026-10-15 for the push-to-main workflow): the package is staged on npm by
  `.github/workflows/release.yml`, run on every push to main (when the Coach has merged the Version
  PR, and a version npm lacks is waiting; amended 2026-10-27 (ci_pacing): it also runs on
  `workflow_dispatch`, which anyone with write access can start, and on a nightly `schedule`
  (09:41 UTC, on main); `publish` runs on a push or a dispatch, only when the mode is `publish`,
  and never on the nightly run, so a staged version the Coach rejected on npm is not staged again
  each night unattended; a dispatch from a branch other than main does
  nothing, by an `if:` on `select-mode` that guards against a mistake, not a hostile branch, whose
  own copy of the file runs, so what stops it is the `npm` environment and the trusted
  publisher, bound to the file name), authenticating by npm's trusted publishing (OIDC, no
  stored token) from the `npm` environment, with provenance. The `pack` job runs `pnpm justify`
  (lint, typecheck, tests and the build) before `publish`, which runs no package's scripts. A
  maintainer's 2FA approval makes the staged version public; CI cannot give it.
* 2026-10-14: the npm trusted publisher allows `npm stage publish` and `npm dist-tag`, and not
  `npm publish`. A run of the release workflow can therefore repoint a dist-tag (`latest`,
  `next`) at any version already public, with no 2FA approval; the workflow does not run
  `npm dist-tag` today.
* 2026-10-14: `pnpm-workspace.yaml` allows one dependency's install script to run:
  `unrs-resolver` (a native module resolver, pulled in by `eslint-import-resolver-typescript`, a
  development dependency only).
* 2026-10-14: every action in `.github/workflows/` is pinned to a full commit SHA, with the
  release it was resolved from in a trailing comment (`@3d3c42e... # v7.0.1`). Dependabot's weekly
  `github-actions` group proposes new SHAs, and rewrites the comment with them.
* 2026-10-14: the cryptography landed, replacing the plaintext stub. The stub's stored formats
  (`byok-stub-vault-v0`, `byok-stub-unlock-v0`) are not read by the new code: they existed only
  in the demo and were never published.
* 2026-10-14: Argon2id (the pinned `argon2id_web_v1` spec) runs through `@noble/hashes` -- pure
  JS, no WASM; the library's one audit (Cure53, January 2022, at 1.0.0) left its `argon2` out of
  scope, as its README says, so the Argon2id itself is unaudited -- at about half a second per
  derivation in V8. AES-256-GCM encryption, key wrapping and randomness come from WebCrypto
  (`crypto.subtle`, `crypto.getRandomValues`).
* 2026-10-14: the key deriver is a seam (`MakeVaultOpts.keyDeriver`): the pinned Argon2id deriver
  was the default until 2026-10-15 (below), tests substitute a cheap SHA-256 deriver, and a
  stored vault records its deriver's label and refuses to unlock under any other.
* 2026-10-15: `Vault.make` has no default key deriver: `keyDeriver` is required, and
  `browserOpts()` (the `safebyok/browser` entry) supplies the pinned Argon2id one. An app that
  passes none is refused with `bad_option`, never quietly given one. `Vault.make` imports no
  Argon2id and the main entry nothing from `safebyok/browser`, but the main entry still
  re-exports `argon2idWebV1Deriver`: Argon2id stays out of an app only where a bundler
  tree-shakes it (the package is `sideEffects: false`), not under a plain `require('safebyok')`
  or an unbundled import. Substituting a deriver still commits every vault made under it to its
  label, as above.
* 2026-10-14: every encryption binds its context as AES-GCM additional data
  (`cipherCtx`): format, applabel, user_id, vaultlabel, vaultId, plus unlockEpoch
  for key wraps (since 2026-10-15, the lease's only: a wayin binds its own
  header instead, below) and boxlabel + revisionTok for boxes, encoded as a JSON array. Ciphertext
  moved between users, vaults, boxes or revisions refuses to open. (Widened 2026-10-15 to every
  field each record writes: the sweep entry below; amended 2026-10-26 (cipher_ctx): see the entry of that date)
* 2026-10-14: a wrong passphrase is learned from the vaultKey wayin's AEAD failure, never a
  comparison; there is no separate passphrase verifier field.
* 2026-10-14: the leaseKey is a non-extractable WebCrypto key persisted only by structured
  clone (IndexedDB, `safebyok/idb`); the vaultKey handle a vault holds between operations is also
  non-extractable (amended 2026-10-21 (trust_lines): held by the opened lease, not the vault). The operations that must wrap the vaultKey (granting a lease at unlock, the
  re-wrap in putWayin) unwrap a separate extractable transient from the same wayin and
  drop it on return; the lease path makes no extractable handle at all. Amended 2026-10-21: the
  leaseKey's usages are wrapKey and unwrapKey, so whoever can use the lease record in this browser
  profile (page script, an extension, a person at the unlocked device) can call WebCrypto
  `unwrapKey` with it, asking for an extractable result, and so recover the vaultKey's bytes; the
  non-extractable flag keeps the leaseKey, not the vaultKey, from being carried off. This is the
  power a lease grants, until `ask_passphrase_at` (see the 2026-10-17 entry on the non-extractable
  vaultKey). Amended 2026-10-22 (lease_box): **a `Lease` holds no unwrapped vaultKey between calls.** Each
  `lease.cipheredWith(bytes, visible)` and `lease.decipherWith(ciphered, visible)` unwraps the vaultKey from the
  lease record under the non-extractable leaseKey, as a non-extractable handle limited to `wrapKey` (cipher) or
  `unwrapKey` (decipher), in a local of that one call, and drops it. A seal makes a fresh boxKey, wraps it under the
  vaultKey and ciphers the whisper under the boxKey, both bound to a ctx rebuilt from the lease's scope, `vault_tok`
  and every visible field of the box (byte-identical to the ctx before this change). The serialized whisper bytes
  are zeroed after ciphering (in a `finally`) and after parsing on open; the whisper's JSON string cannot be zeroed
  and is not kept. The earlier "held by the opened lease" statements above no longer hold.
  Amended 2026-10-28 (the aead_narrow thread, PR [#325](https://github.com/mrflip/safebyok/pull/325), Coach-accepted; after the try pairs of PR
  [#316](https://github.com/mrflip/safebyok/pull/316), thread trythrow, which put the bodies in the throwing forms `Lease.cipheredWith`,
  `Lease.decipherWith`, `Lease.sealProps`, `Box.seal` and `box.extractWhisper`): **a device-store failure's cause never crosses to the host
  (only its `name` does), each WebCrypto catch holds one call, a WebCrypto failure while ciphering has its own refusal, and a throwing form never
  lets a raw error out.**
  (1) `deviceTrouble` (`packages/safebyok/src/device-db.ts`) makes the `storage_blocked` or `storage_unavailable` condition for a `DeviceDB` verb's
  failure and keeps only the `name` of what the store threw, ending the condition's message ("The device database threw QuotaExceededError."), via
  `thrownNameOf` (`errors.ts`, which `isStorageBlocked` also reads it through, to tell a blocked store): never the throw as `cause`, never its message
  (amended 2026-10-28 (aead_narrow, the Coach: "keep the error name. We will at some soon point add redact")). A `DeviceDB` is host-pluggable and is handed every lease record (`lease_key` and the wrap), so a custom store's error may
  quote one, and the vault's and bank's loggers hand such a condition to the host whole (`logger.warn(..., err)` in `vault.ts`, `bank.ts`,
  `gating.ts`). A `VaultDB` adapter's `storage_unavailable` still carries its cause, as that store holds only ciphertext
  (`Refusals.storageUnavailable`'s doc block says so); `notes/guarantees-big.md` G8 states both, and now lets a refusal interpolate the `name` of an
  error it replaces (`thrownNameOf`), as the device-store conditions and `crypto_failed` do, until a redact lands.
  (2) Each WebCrypto catch holds exactly one WebCrypto call, its ctx built before the `try`: `Proving.#unwrap` (`wayinCtxOf`), `Lease.#vaultKeyOrNull`
  (`leaseCtxOf`), and the new `Lease.#openedOrNull`, where a box's `unwrapKeyUnder` and `decipherBytes` each sit in a catch of their own, both ctxs
  handed in. So a vault stamp that fails its check refuses `bad_record` where it used to read as `damaged_lease` (dropping the lease and locking the
  vault) or as a wrong proof (the Coach: "it's impossible to tell which it is, go with what's natural"). The AEAD `outcomeOf` calls inside `cipheredWith` and `decipherWith` are gone.
  (3) Each of those throwing forms ends in one `catch (err) { throw refusalOf(err) }`; `refusalOf` (`src/outcome.ts`, not exported from the package)
  hands a `VaultError` back as it came and makes `unexpectedError` of anything else, so a bug inside never leaves raw (#316 had let it). No secret
  is added: the cause is the bug's own throw, from code that held key handles but no secret bytes a `TypeError` would quote.
  (4) Behaviour change, in the changeset (amended 2026-10-28 (aead_narrow, Coach ruling): a new refusal kind `crypto_failed`, family `condition`,
  `refusalKindVals` in `errors.ts`; amended 2026-10-28 (validator_names): `RefusalKindVals` when this was written): `Lease.cipheredWith` holds its three WebCrypto calls (`makeBoxKey`, `wrapKeyUnder`, `cipherBytes`, arguments and
  both ctxs built before the `try`) in one catch that throws `cryptoFailed(err)`, a fault of the platform, not of the user or the record, where it
  was `unexpected_error` with the throw as `cause`. Nothing of WebCrypto's error is kept as `cause`, as WebCrypto was handed key handles and the
  whisper's bytes; only the error's `name` (a DOMException's, e.g. `OperationError`) ends the message, via `thrownNameOf` (the Coach: "a WebCrypto
  failure seems like it deserves its own refusal type, unless that's leakage -- but since we set refusals on pretty much anything I don't think we'd
  fool anybody"). This refusal throws without the post-wait consistency demand running first (accepted). The decipher side is unchanged: a WebCrypto
  throw there is indistinguishable from a wrong key or an altered record (`OperationError` either way), so it stays `damaged_box`, `damaged_lease`
  or a wrong proof, and the `damaged_box` verdict in `decipherWith` still waits for that demand.
* 2026-10-14: a stored record that fails validation or AEAD verification is refused with kind
  `corrupt_record` and left in place -- remote data is never auto-deleted. A device-local
  lease that fails is the one exception: it is dropped, and the user asks again. Amended 2026-10-21
  (fault_kinds, PR [#240](https://github.com/mrflip/safebyok/pull/240)): a record read from storage
  that fails its checks is refused `damaged_box` (a box, one naming another boxlabel included) or
  `damaged_vault` (vault props, one naming another scope included), at the `VaultDB` layer as at the
  vault's, still left in place; Zod's error is the refusal's `cause` (amended 2026-10-26 (zod_classic): the record check's `bad_record` `VaultError`, see
  the entry of that date), and `corrupt_record` now means
  only an adapter answering in the wrong shape (a write echo, a stale or full refusal missing its
  meta, a deletion report, capacity), its family moved from condition to misuse. A lease read from
  this device's own store still fails as `corrupt_record` internally, never surfaced (the vault asks
  for a proof). `localVaultDB` hands a row that is not JSON up as text, so it reads as
  `damaged_box` or `damaged_vault`, not as the adapter throwing `corrupt_record`.
* 2026-10-14: the demo app calls Anthropic directly from the browser with the user's own key
  (`dangerouslyAllowBrowser: true` on the SDK client), by design: the key is decrypted on-device
  inside `vault.useBox(...)` and sent only to `api.anthropic.com`.
* 2026-10-14: `safe-stable-stringify` is a runtime dependency: `stableJsonify`
  (`src/stable-jsonify.ts`) is a thin alias of it, backing snapshot change detection and the
  comparison that once decided whether a box's `changed_at` moved (superseded 2026-10-17: that
  field is now `written_at`, stamped on every write; see the `written_at` entry below).
* 2026-10-14: `zod` moved from a regular dependency to a peer dependency (`^4.0.0`): the host app
  supplies it, so safebyok validates with whatever zod instance that app ships.
* 2026-10-15: storage writes are versioned updates (`VaultDB.putVaultProps`, `putBox`). A
  vault props update carries the `vault_id` and `unlock_epoch` it was proven against, and lands
  only while the stored vault props have both. A box update carries the `vault_id` its whisper
  was sealed for and the `revision_tok` it read (or null for none), and lands only while the
  scope's stored vault props have that `vault_id` and the stored box that `revision_tok` (or
  there is none); a scope with no vault props refuse. A failed expectation refuses with kind
  `stale_write` (amended 2026-10-21, C1: for a box write whose vault props are no longer the stored ones, now
  `vault_mismatch`, see the 2026-10-19 (returning) entry), writes nothing, and `putBox()` /
  `putWayin()` / `delBox()` / `del()`
  surface it on the first failure, with no retry. Deletions (`delBox`, `delVault`) carry a
  `vault_id`-only expectation (amended 2026-10-22, store_verbs: `delVault` also expects the `gate_epoch`; the Coach's ruling for `delBox`): they land only while the scope's stored
  vault props have that `vault_id`, refuse where no vault props are stored, and expect no revision, so within
  its vault a deletion wins over a concurrent update; deleting an absent box is quiet. The
  atomicity of check-and-write is each adapter's: `localVaultDB` checks and saves in one
  synchronous step; the Convex component checks inside the transaction of the mutation that
  writes (below).
* 2026-10-15: `idbVaultDB` performs its versioned updates, its deletions and `ensureVaultProps` as a
  read, then a separate write, in separate IndexedDB transactions: another tab writing in
  between can still be buried, two tabs can each create vault props, and a vault another tab
  deletes and makes anew in between can still lose a box (`delBox`) or be deleted whole
  (`delVault`). Its `delVault` also lists the vault's rows in one transaction and deletes
  them in another: a box another tab writes in between survives the deletion, orphaned without
  vault props. Doing these inside one IndexedDB transaction is a ruled TODO, not yet built. (Built
  when the store moved to `safebyok-indexeddb`: see the entry on it below.)
* 2026-10-14: a box's ciphertext length reveals its whisper's length to the backend: there is
  no padding yet (TODO). `putBox()` refuses a whisper over `maxWhisperBytes` of JSON, an
  `Vault.make` option defaulting to `MaxWhisperBytes` (40444), checked on write only.
* 2026-10-14: `putWayin` of a new passphrase re-wraps the vaultKey under it but does not
  rotate it, so a superseded vault props plus its old passphrase still yields the current vaultKey,
  with no expiry. The Convex adapter (`packages/safebyok-convex`) keeps no vault props history, but
  Convex's own backups and snapshot exports retain superseded vault props for as long as they are
  kept.
* 2026-10-14: `pnpm-workspace.yaml` denies `esbuild`'s install script (`esbuild: false`); esbuild
  arrives with `convex` and vite, and runs from its platform binary package without it.
* 2026-10-15: a session holding keys for a vault since deleted or recreated elsewhere cannot
  write a box into the successor, delete one of its boxes, or delete it: `putBox()`,
  `delBox()` and `del()` no longer look at the vault props first, and rely on the `vault_id`
  expectation, checked by the backend, to refuse. A refused `del()` has already revoked
  this device's lease (amended 2026-10-22 (bank): no longer; a stale delete locks nothing); a second `del()`, now holding the successor's `vault_id`,
  deletes the successor. On a vault the handle has never seen created, `del()` removes only
  the device-local record: boxes orphaned without vault props are not reached.
  `putWayin()` and `unlock()` re-read the vault props first, as they must to prove the
  passphrase against it. A change to the wayins elsewhere (the passphrase changed, or the passkey added, replaced or removed) does not stop a stale session's
  `putBox()` or `delBox()` (their expectations carry no epoch); the session relocks on its next
  look at the vault props.
* 2026-10-14 (the option was named `rememberForMs` until its rename on 2026-10-15): the lease
  length (`leaseHours`) is chosen by the app at each `Vault.make`, so two devices on
  one vault may hold different lengths. It is client-side politeness, not a vault-wide synced
  policy: nothing stored enforces it across devices, and a modified client could choose any length
  it likes. The real bounds stay the passphrase and the device-bound leaseKey.
* 2026-10-15 (revised the same day by clean_times; the cap and the timer since 2026-10-16, by
  locks_and_expiry, below): a host may let a device stay unlocked
  indefinitely, by passing `leaseHours: Infinity` (or any huge number); that is the
  host's choice, with no upper cap. `Vault.make` turns it, as it parses the option, into a finite
  span of `FarFuture - FarPast` ms, so the deadline it sets from any in-bounds clock reading is
  `FarFuture` (see the next entry), and the stored `ask_passphrase_at` is a finite number; no schema
  past that parse, and no stored field, accepts `Infinity`. What still ends such a lease: `lock()`
  (memory and lease), a change to the wayins on another device (the next look at the vault props
  sees a new epoch), and the vault being deleted or made anew (a new `vault_id`). Nothing else
  does: no timer, and no idle detection. Two consequences: an open handle sees that new epoch only
  when it next reads the vault props (an unlock, a write, or a change the vaultDB pushes), so a handle
  that only reads whispers, on storage that pushes nothing, keeps its vaultKey in memory until then;
  and lowering the option later ends a lease a device already holds only at its next open (see
  the entry below).
* 2026-10-15 (revised the same day by clean_times); 2026-10-19 (20261019-softlock_gone): every time the package stores is an
  `EpochMillis`: epoch ms from `FarPast` (1981-01-01T00:00:00Z) to `FarFuture`, the microsecond
  epochalypse (`Math.floor(Number.MAX_SAFE_INTEGER / 1000)`, 2255-06-05T23:47:34.740Z) -- the
  lease's `ask_passphrase_at` (named `expires_at` until then), and the box's and
  vault props' `registered_at` and the box's `written_at`: whole ms, so a stored record with a
  fraction of a millisecond fails its schema as one out of bounds does. A lease that
  fails the schema reads as "no lease", and is forgotten; it is not clamped on read. That
  includes records written by 0.1.0 and 0.2.0 under a lease length above about two million hours (some
  229 years), which capped the length only at `MAX_SAFE_INTEGER` ms and stored `now + length`
  unclamped. **The host's `Clock` is checked**: `Vault.make` reads it once and refuses a reading
  outside those bounds (seconds, microseconds, `NaN`, `Infinity`, a non-number), or a `now()` that
  throws (its error kept as the cause, unquoted), as `bad_option`, before touching storage. Every
  later reading is checked the same way and floored to whole ms (a fraction is fine in a
  reading), and one that fails **fails closed**: the vaultKey is dropped before the call throws
  `bad_option`, so a clock gone wrong never mints a deadline or a stored time, and leaves the vault
  locked in memory (the lease stays). A lock never waits on the clock: `lock()` reads
  none. (Amended 2026-10-19: `lockSoon()`, which locked at once on a clock it could not read,
  with a warning to the vault's logger, is gone.) A clock that goes wrong in the middle of a `putBox()`,
  `delBox()` or `putWayin()` lets the write land, then throws `bad_option` from the refresh
  after it. A clock in bounds but wrong (set a year ahead, say) is not detected.
  Amended 2026-10-21 (trust_lines): the host's clock is checked once, at `Vault.make` (one reading
  must be epoch milliseconds between 1981 and 2255). After that its readings are floored and used
  unchecked, and a later bad or throwing reading no longer drops the vaultKey; the "checked on every
  later reading", "fails closed" and mid-`putBox()` sentences above no longer hold. Lease deadlines
  and stored timestamps after construction therefore rest on the host's clock. `vault.clock` is no
  longer exposed; the models read the time through the public `vault.now()`.
* 2026-10-15; 2026-10-19 (20261019-softlock_gone): `Vault.make` takes a host's `logger` (`log`, `warn`, `error`, each
  `(message?, story?, err?)`), checked at the door (`bad_option`) and wrapped so that whatever it
  throws or rejects with is dropped. The vault calls it in three places (amended 2026-10-19: a fourth, `lockSoon()` locking
  without its grace on a bad clock, went with `lockSoon()`): a lease that fails its schema or will not unwrap,
  forgotten; a background refresh that fails; and an adapter's unsubscribe throwing while a failed
  open cleans up. Messages are fixed text; a story is `{ call }` alone, naming the vault call, so
  no scope, label, `userId` or other option value goes to the logger; an `err` is the
  `VaultError` the vault would otherwise have thrown (its `cause` the host's own clock or adapter
  error, as `VaultError` already carries it) or the adapter's own error, never a record or a
  validator's issues. A host's own error goes as the host made it, unread and unscrubbed, and the
  default console logger prints it, though a storage client's error may quote the request it
  failed. A test sweeps every call for the fake passphrase, whisper, sidecar, stored
  ciphertexts and salts, down through each error's causes.
* 2026-10-15: with no `logger`, the vault logs to the console: `src/console-logger.ts` is the one
  module in `src/` that touches it, under a file-wide `eslint-disable no-console` (the Coach's
  approval: "yes with no logger console is the fallback"); the lint rule itself is unchanged
  everywhere else. A host silences it by passing a logger whose calls do nothing.
* 2026-10-15 (superseded 2026-10-17: `changed_at` is now `written_at`, stamped on every write
  without comparing whispers; see the `written_at` entry below): a box kept two times,
  `registered_at` (first stored, carried forward) and
  `changed_at`, which moves only when the whisper's serialized form (`stableJsonify`) differs from
  the one it replaces. To know, `putBox()` deciphers the previous record it already reads and
  compares the two serialized whispers with plain string equality, in memory on the client; the
  comparison is not constant-time. A previous record that will not open counts as changed and is
  written over, as before. The backend learns one bit it did not before: a `changed_at` that
  stays unchanged across a new `revision_tok` says the host stored the same whisper again. The vault props
  keep `registered_at`; `created_at` and `updated_at` are gone from both records. None of the
  times is in the cipherCtx (the ctx is still the positional list), so a backend
  can alter them undetected; binding the whole header is TODO.md's roadmap 3, not yet built.
  (Built since: the sweep entry below binds both times and the sidecar; amended 2026-11-12 (sidecar_unsealed): the sidecar is no longer bound.)
* 2026-10-15: until 1.0.0 a stored-shape change carries no migration (the Coach's ruling). A
  box or vault props written with `created_at`/`updated_at`, or a lease with
  `expires_at`, fails its schema: the vault refuses it as `corrupt_record` (amended 2026-10-21
  (fault_kinds): `damaged_box` or `damaged_vault`) and leaves it as it
  is (a lease is discarded, and the user enters the passphrase again). A Convex deployment
  holding such rows refuses the new component schema at deploy until those rows are deleted.
* 2026-10-15: lowering `leaseHours` reaches leases already granted. At each
  open, a lease whose deadline lies past now plus that open's setting was granted
  under a longer one, and is treated as a record that does not fit: discarded, and the vault opens
  locked. Raising the option lengthens no lease; an unchanged setting never trips it
  (the deadline set at unlock is always within now plus the setting), so it fires only when the
  host lowered the setting, or the clock went backward. There is deliberately no write-back of a
  shortened deadline: a blind write of the record read at the start of the open would bring back
  a lease that another tab's `lock()` revoked in between, and later opens would come
  up unlocked against the user's last act. Doing it safely would need an atomic "shorten if still
  present" on `DeviceDB`, an interface hosts implement. A forget cannot resurrect anything and
  cannot slide; racing another tab's fresh unlock, it only makes that device ask again. A stored
  deadline past `FarFuture` never reaches this check: it fails the record's `epochMillis` bounds (amended 2026-10-28 (validator_names): `EpochMillis` when this was written)
  and is forgotten first (the entry above). A handle already open keeps the deadline it opened
  with: the option is read at `Vault.make`.
* 2026-10-14: the package was renamed `byok` → `safebyok` before any release, and its stored
  format tags with it (`safebyok-vault-v1`, `safebyok-lockbox-v1`, `safebyok-unlock-v1`). The
  tags are also the first element of every encryption's additional data, so a record written
  under a `byok-*-v1` tag would neither validate nor decrypt. No reader for the old tags is
  kept: they existed only in development and demo storage, never in a published version.
* 2026-10-15; 2026-10-19 (thread A1 `outcome`, sprint contract, branch 20261019-outcome); 2026-10-19 (thread A4, sprint
  contract, branch 20261019-try_twins); 2026-10-19 (a_sec, #203); 2026-10-19 (a_sec2, #206):
  `VaultDB`'s public verbs turn any failure from an adapter that is not already a
  `VaultError` into kind `storage_unavailable`, with the adapter's own error attached as the
  standard `cause`. Adapters see only ciphertext and unencrypted record fields, but that cause is
  whatever the backend's client threw, unfiltered. As of 2026-10-19 every public verb
  (`getVaultProps`, `ensureVaultProps`, `putVaultProps`, `delVault`, `delDamagedVault`,
  `listBoxes`, `listBoxRecords`, `getBox`, `putBox`, `delBox`) resolves an `Outcome`
  (`{ ok: true, val }` or `{ ok: false, err }`) and never rejects (amended 2026-10-28 (store_trynames): that is the `try` form of each, `tryGetVault`, `tryPutBox` and the rest; the form without `try` throws what the `try` form resolves; see the entry at the top); the adapter's `do*` hooks still
  throw, and the one catch is `outcomeOf` (`src/outcome.ts`). Amended 2026-10-27 (outcome_default):
  `outcomeOf`'s default for a throw that is no `VaultError` is now `unexpected_error` (family `misuse`,
  never retried), the throw still its `cause`; it was `storage_unavailable`. An adapter's throw is still
  made `storage_unavailable` by `storageTroubleOf` (`src/outcome.ts`; amended 2026-10-28 (db_hooks): applied once per hook call by the `VaultDB` hook table, `VaultDB.#hooks` / `adaptedHook` in `src/vault-db.ts`, which replaced `adapterAnswer`), and a caller
  wrapping a call out to storage passes `Refusals.storageUnavailable` for the retryable kind. `outcomeOf` is
  exported for an app wrapping its own calls: whatever such a body throws that is not a `VaultError` is kept,
  as it came, as the `cause`, so an app must not throw secret material from a body it wraps. `unexpectedError`
  moved to `src/refusals.ts` (still exported top-level), its message and cause handling unchanged. `VaultError` gains
  `family` (`misuse`, `condition`, `bad_news`), read from `refusalkind` through one table and never
  set by a caller; `bad_news` (`damaged_vault`, `damaged_wayin`, `damaged_box`, `newer_format`,
  `rolled_back`, `identity_revoked`) was `condition`, and `isCondition` is true for both (amended
  2026-10-21 (fault_kinds): `corrupt_record` is in the `misuse` family, no longer `condition`). It
  also gains `meta?` (`box_stored` (amended 2026-11-12 (vaultdb_asks): no longer on `meta`; a refusal's rows ride on `RowsOfRefusal`, and `RefusalMeta` holds `capacity`, `fieldnames`, `oplabel`, `act` and `ask`), `capacity`; amended 2026-10-19, a_sec2, #206: `vault_props_stored`
  is removed, see below): stored records as storage holds them (ciphertext and visible fields) and
  counts only, never secret material; amended 2026-10-21 (C1): a refused `putBox` that finds a
  different box stored now fills `box_stored` with the whole stored record, ciphertext and
  wrapped boxKey included (see the 2026-10-19 (returning) entry; an earlier amendment of
  2026-10-19, a_sec2, #206, which said it was filled, was mistaken at the time); amended
  2026-10-21 (store_rulings, #217): **capacity.** Every `VaultDB` answers `getCapacity(scope)` ->
  `{ boxes: { used, max }, bytes: { used, max } }`, and storage's `vault_full` carries the same as
  `err.meta.capacity`. Numbers only: no names, records or ciphertext. They reveal a vault's box
  count and approximate size to the caller already authorized for that vault (the listing already
  shows the count). The base class validates the capacity (whole numbers; `Infinity` becomes
  `Number.MAX_SAFE_INTEGER`) and refuses a `vault_full` without a sound one as `corrupt_record`.
  It crosses the GraphQL wire as `extensions.meta.capacity` (amended 2026-10-22 (wire_meta): no longer; amended 2026-11-07 (docblock_trim): it is the `capacity`
  of the `err.meta` of `safebyokPutBox`'s answer in the response `data`); the Postgres route recipe in the
  README (amended 2026-11-12 (vaultdb_asks): gone from the README; see the 2026-10-15 `safebyok-postgres` entry) now sends a refusal's `meta` whole, which from a `VaultDB` verb is only `box_stored` (stale
  write) or `capacity` (`vault_full`). The vault still locks
  on `identity_revoked` and `rolled_back` from storage: (amended 2026-10-28 (heed_inline): `RefusalPolicy.heed`
  and the `HeededVaultDB` wrapper are deleted; the vault holds a plain `VaultDB` and at each of its six call sites
  (`tryDelBox`, `tryGetVault` in `#doRefresh` (amended 2026-10-28 (vault_refresh): was `#takeStorage`), `tryDelVault`, `tryPutVaultRecord`, `tryGetBox`, `tryPutBox`) calls the `try` form, and on a bad
  Outcome awaits `#onStorageRefusal(refused)` before throwing it. `RefusalPolicy.decide` stays the one pure policy
  (`identity_revoked` and `vault_behind` answer 'lock'), and the `behind` verdict in `#doRefresh` (amended 2026-10-28 (vault_refresh): was `#takeStorage`) goes through the same call.
  The lock has landed and the lease forget has settled before the direct caller hears the throw, a background refresh's refusal
  included, as before, now at each site by convention: a comment on `#vaultDB` says every site must call the `try` form,
  and a vault test pins the order for each verb.)
  2026-10-19 (a_sec2, #206): `vault_props_stored` is removed from `RefusalMeta`. Nothing ever
  filled it. Filled, it would have put every passphrase's salt and every wrapped vaultKey into a
  refusal's `meta`, and from there into `snapshot.trouble`, logs and error reporters; the Coach has
  ruled those out of the snapshot. A later refusal that wants to name the vault props storage holds
  must carry a summary instead: `vault_id`, `unlock_epoch` and the passphrase and passkey summaries.
  Amended 2026-10-22 (get_vault): `RefusalMeta.vault_props_stored` returns, carried by a
  `putVaultProps` `stale_write` as the stored vault props, checked as a read checks them (see the
  2026-10-22 entry).
  2026-10-19 (A4): every public vault call (`packages/safebyok/src/vault.ts`) now has a `tryX` form
  resolving an `Outcome` and an `X` form throwing the same `err` (`#trying`, `#throwing`). A throw
  inside a vault call that is not a `VaultError` -- a bug in safebyok, or a throw from a host
  function such as the strength checker or the key deriver,
  several of which are handed the passphrase -- becomes a `VaultError` of kind `unexpected_error`
  (family `misuse`) carrying the thrown value as `cause` (amended 2026-10-19 (put_wayin): a throw from the strength
  checker is the exception, refused `unexpected_error` with no `cause`, `meta` or kind of what it threw,
  a throw as it reads the verdict's fields included; see the put_wayin entry); it is deliberately never logged and never
  reported to the platform, since the thrown value may quote secret material, and the cause still
  reaches the caller (before, the raw throw propagated). In the `AdapterVaultDB` base
  (`src/vault-db.ts`), a non-`VaultError` throw from the adapter's `do*` hook stays
  `storage_unavailable` (retryable), while a throw from the base's own checks becomes
  `unexpected_error` (not retryable). A `do*` hook that returns an `Outcome`-shaped value (a wrapper
  `VaultDB` that forgot to unwrap another's answer, `valOf`) was refused as `bad_option`; before, a
  wrapped refusal from `doPutVaultProps` or `doDelVault` was a truthy object and read as "landed".
  Amended 2026-10-27 (outcome_default): `adapterAnswer` (`src/vault-db.ts`; amended 2026-10-28 (db_hooks): gone, each verb now calls its hook through the table `VaultDB.#hooks` / `adaptedHook`) no longer refuses an
  `Outcome`-shaped answer as `bad_option`; it is only a try/catch passing a throw on as storage trouble (`storageTroubleOf`, `src/outcome.ts`)
  (the check, `isOutcomeShaped`, has since been removed). A hook that resolves a still-wrapped `Outcome` now meets
  the ordinary answer checks: `corrupt_record` on every verb (for a write or deletion, whether it landed is
  not known) and `damaged_box` from `getBox`; `tests/vault-db.test.ts` pins that no wrapped answer is taken
  as a landed write.
  `outcomeOf` kept a `VaultError` of another copy of safebyok as it came; how a foreign
  `VaultError` is now told, and where, is in the 2026-10-19 (thread a_fixes) entry.
  Amended 2026-10-19 (a_sec, #203; corrected 2026-10-19, a_sec2, #206): what a key deriver
  (`deriveKeyBytes`) or a passphrase strength test throws, both handed the passphrase, goes through
  `hostThrewRefusal` (`src/outcome.ts`), applied in `passphraseKeyOf` (`src/proof.ts`) (amended
  2026-10-19 (put_wayin), 2026-10-21: now only the key deriver's, not the strength checker's throw, which `checkStrongEnough`
  (`src/passphrase-strength.ts`; amended 2026-10-21 (wayin_rules): now `PassphraseProof.checkStrongEnough()`, `src/proof.ts`; amended 2026-10-21 (checker): through `guardStrengthChecker`; amended 2026-10-21 (checker2): thrown as a `ThrownMistake`, not
  resolved as a refusal, even from the `try` forms; amended 2026-10-21 (try_forms): `ThrownMistake` is removed, and the `try` forms resolve it as a refusal) refuses as `unexpected_error` with no `cause`, `meta` or kind
  of what it threw; see the put_wayin entry). Only a
  `VaultError` of the `condition` family, of this copy of safebyok, passes through as itself: a key
  deriver's, say. Everything else becomes `unexpected_error` with the throw as its `cause` (amended
  2026-10-21: unlike the strength checker's, a key deriver's throw rides whole, and whether
  the deriver should match is left with the Coach), the treatment A6 gave `getProof`: a `VaultError` of misuse (`bad_option`, say),
  bad news, a refusal of another loaded copy of safebyok (a foreign throw, see the a_fixes entry
  above), and any non-`VaultError`. So the throw's own message is never the refusal's, and
  `safebyok-react`'s `forBoundary` then strips the cause before React's `onCaughtError`. Bad news
  from a host function is never told to `onBadNews` or put in `snapshot.trouble`. A condition's
  message, if a host deriver or test wrote one quoting the passphrase, can reach the caller, and the
  dialog shows it in place; it never reaches `onCaughtError`. Amended 2026-10-23 (thread 9c, core_cleanups, stacked on
  [#262](https://github.com/mrflip/safebyok/pull/262)): **nothing of a key deriver's throw is kept anywhere, and the
  three sentences above that say a deriver's condition passes as itself, or that its throw rides whole as the `cause`, no longer hold.**
  `passphraseKeyOf` (`src/proving.ts`) refuses through `deriverThrewRefusal`, which builds a fresh `VaultError`: a
  `condition`-family `VaultError` keeps only its `refusalkind`, under safebyok's own fixed message, with no `cause` and no
  `meta`; anything else refuses `unexpected_error` under a fixed message with no `cause`. The host's logger hears only
  `{ call: 'deriveKeyBytes', refusalkind }`, the `refusalkind` being the thrown `VaultError`'s only when it is one of
  `refusalKindVals` (amended 2026-10-28 (validator_names): `RefusalKindVals` when this was written; `listedKindOf`, `src/errors.ts`; a kind off the list is the thrower's own text), else null; conditions are
  not logged. This is the rule `requestCleartext` (thread 9b, same helper) and the strength checker's guard already follow; the
  strength checker's `load()`, which hears no passphrase, keeps its `cause`. Amended 2026-11-07 (docblock_trim): `guardKeyDeriver`'s `deriveKeyBytes`
  (`src/models/proving.ts`) replaces every throw from the host's deriver, a `VaultError` included, with `keyDeriverThrew()`, no cause (`guarantees-big.md` G8), so the `refusalkind` kept
  above, the one logged, and a condition passing through on the sealing paths no longer hold; a brief pass-through of a deriver's own `VaultError` was reverted before release. A deriver's own text is lost to the caller:
  safebyok-fastkey's `bad_option` asking for `'wasm-unsafe-eval'` in the CSP reaches the host as `unexpected_error`, with the
  kind `bad_option` in the log. Still open (a Coach's TODO, "Add sensitive and host flags to refusals"): a strength checker's
  verdict `reason` becomes the `weak_passphrase` message as given, so a checker that quoted the passphrase in its `reason` would
  put it there. Tests: `tests/proving.test.ts`, `tests/gating.test.ts`. On unlock, `wayin.tryOpen`
  (`src/wayin.ts`; amended 2026-10-19, slots: once `openWithPassphrase`, a walk over several passphrases) turns any `wrong_passphrase` from a way in into the vault's own
  `wrong_passphrase` (kind kept, message replaced), so a deriver's message, such as
  safebyok-fastkey's for an empty passphrase, never reaches the caller there; on the sealing paths
  (creating the vault, a new passphrase) a deriver's condition passes through as itself. The vault
  refuses a blank passphrase (empty, or only spaces) before any deriver sees it anyway (amended
  2026-10-21; amended 2026-10-21 (wayin_rules): two refusals, and `PassphraseProof.parse` refuses
  neither): as a proof, `wrong_passphrase`, whether it opens a stored vault (`unlock()`) or
  proves a change (`putWayin`, `delWayin`, `src/vault.ts`), refused by
  `PassphraseWayin.tryOpen` (`proof.isBlank`) before any key derivation, so after the vault has read
  storage rather than at the door; as a new passphrase, `weak_passphrase`, from
  `PassphraseProof.checkStrongEnough()`, whether the first at create or `putWayin`'s new one (before,
  a blank passphrase at create was `wrong_passphrase` at the door). Before, `checkStrongEnough` rethrew
  whatever the test threw, and any `VaultError` from a deriver passed through with its message.
* 2026-10-15: `localVaultDB` and `idbVaultDB` key rows by `applabel:user_id:vaultlabel`, and
  `user_id` may hold a colon, so one user's rows can share another scope's ckey prefix. Listing
  and deleting a vault now take only ckeys whose remainder after the prefix is a bare boxlabel
  (no colon); before, a prefix match alone listed a colon-holding user's boxes in another
  user's vault. Exact ckeys cannot collide.
* 2026-10-15: the string-keyed adapters (`localVaultDB`, `idbVaultDB`, `idbDeviceDB`,
  `memoryDeviceDB`) file rows under the JSON text of a tuple -- the row's kind, the applabel,
  `user_id` and vaultlabel, and a box's boxlabel -- from one module, `Ckeys`, now exported for
  adapter authors. This replaces the colon-joined ckeys of the entry above. `JSON.stringify`
  quotes and escapes every string, so two different tuples never share a ckey whatever their
  names hold, and a vault's box prefix (its tuple's JSON up to the comma before the boxlabel)
  begins no other vault's ckeys; tests cover every split of a string of separators into four names.
  A name is encoded as given, never normalized: two Unicode spellings of one name are two vaults,
  as they are two cipher ctxs. Rows under the old ckeys are never read or moved: a vault
  stored before reads as absent, and its rows, ciphertext only, stay in storage. An old lease (a leaseKey and the vaultKey wrapped under it) would otherwise linger in IndexedDB
  beyond the reach of `lock()` and of any expiry, so `idbDeviceDB` sweeps it: `getLease` and
  `delLease` list the device shelf's ckeys and delete, unread, every one that is not a lease
  tuple (`Ckeys.isLease`). (Amended 2026-10-22, store_verbs: `getLease` now reads before it sweeps, and discards an unreadable row only in a re-checking transaction; see the entry at the top.) An open that finds the vault does it, and so does every lock; under
  `idbVaultDB` or `localVaultDB`, whose first open after an upgrade finds no vault (so reads no
  lease), the old row waits for the first lock or the next open after an unlock. A test proves
  no old value is fetched. `delAll()` clears the whole shelf. `memoryDeviceDB` keeps nothing past the
  page, so it needs no sweep.
* 2026-10-15: the Convex component (`packages/safebyok-convex`) authenticates in the host app,
  not inside the component (where `ctx.auth` does not exist): `SafebyokComponent.api({ getUserId })`
  builds the nine public functions the host re-exports, and each refuses unless the host's
  `getUserId(ctx)` returns a non-empty id equal to the scope's or vault props' `user_id` (amended 2026-10-26 (restyle, thread 6): the scope's `user_id` is now a flat `args.user_id`; see the entry at the top; amended 2026-11-11 (vaultdb_asks): it is now `args.ask.user_id`, the `user_id` of the ask each function takes). The
  component's own functions check no caller and trust their `user_id` argument; Convex lets only
  the host app call them, so a host that wraps them itself, without this check, exposes every
  user's rows.
* 2026-10-15: the Convex component validates records structurally only (fields, types,
  optionality, the `format` literal); the label grammar, non-empty ids, a positive whole
  `unlock_epoch` and a sidecar's length are checked by the client's Zod records, not on the
  server. A signed-in user can therefore store malformed rows in their own vaults, which their
  own clients then refuse as `corrupt_record` (amended 2026-10-21 (fault_kinds): `damaged_box` or
  `damaged_vault`). Amended 2026-10-27 (thread 18, convex_helpers; the Coach's yes for the dependency):
  the component's argument, return and table validators are now made from the core's exported Zod
  validators (`Safebyok.vaultRecord` (amended 2026-10-28 (validator_names): `Validators.vaultRecord` when this was written; the core's main entry now exports each validator by name and the component's `src/component/validators.ts` star-imports it as `Safebyok`), `boxRecord`, the expectations, `capacity`, `vaultTombstone`,
  `vaultDraft`, `boxscope`; amended 2026-10-28 (validator_names): named `VaultRecord`, `BoxRecord`, `Capacity`, `VaultTombstone` and `VaultDraft` when this was written) by `zodToConvex` from `convex-helpers/server/zod4`. `convex-helpers`
  (^0.1.129) and `zod` are peer dependencies the host installs, so their code now runs inside the
  component's server functions, bundled by the host's Convex CLI; it holds no key material and only
  shapes validators. Where Convex has no check, the component is looser than the core: names and
  tokens are any text, epochs and counts any number, the vault record's rule tying a null `gate` to
  `gate_epoch` 0 is dropped, and a box's `sidecar` is `v.any()` where it was
  `v.record(v.string(), v.any())`, so the component accepts a sidecar that is no object.
  `packages/safebyok-convex/src/component/validators.ts` lists these places and
  `tests/component/validators.test.ts` tests them. The component runs no core parse on a write; the
  core's VaultDB checks every record on every write and read (a box whose sidecar fails reads back as
  damaged), and the auth wrapper still scopes every call to the signed-in `user_id`. Convex objects
  stay strict where the core strips (the expectations): extra fields are refused, as before.
* 2026-10-15: the Convex component checks each update's and deletion's expectation by reading the
  stored rows inside the same mutation that writes, relying on Convex's serializable
  transactions; a failed expectation resolves `false` rather than throwing. `ensureVaultProps` is a
  find-or-insert in one mutation; the indexes are not unique, and a second vault props row for one
  scope would make every later call on that vault fail (`.unique()` throws) rather than pick one.
* 2026-10-15: the Convex component's refusals carry `ConvexError` data of a fixed `kind`
  (`not_permitted`, `vault_full`) and a fixed message; neither names the user or quotes a record.
  Its functions log nothing. Amended 2026-10-21 (store_rulings, #217): the component now answers
  `vault_full` inside `putBox`'s result rather than throwing a `ConvexError`, with the vault's
  capacity numbers beside it, so the only `ConvexError` kinds are `identity_revoked` and
  `not_permitted`.
* 2026-10-15: Convex's own argument and return validation errors quote the value they refused.
  A malformed call to one of the Convex component's functions therefore writes its arguments --
  `user_id`, scope, sidecars, ciphertext, never plaintext or keys -- into the host's Convex logs,
  and on a dev deployment back to the calling client as well. safebyok's own refusals
  (`not_permitted`; amended 2026-10-21 (store_rulings, #217): `vault_full` is no longer thrown) quote nothing.
* 2026-10-15: `convexVaultDB`, the Convex client adapter, turns a `ConvexError` whose data has a
  safebyok `kind` and a string `message` into a `VaultError` of that kind carrying that message as
  sent by the server (the component's own are fixed text). Any other error becomes
  `storage_unavailable` with Convex's error as `cause`; on a dev deployment that error's message
  may quote the arguments Convex refused (scope, sidecars, ciphertext; never plaintext or keys).
  Amended 2026-10-21 (store_rulings, #217): the client checks a box write's answer shape before
  reading it. An unknown shape (`null`, or an older component's answer) is refused as
  `corrupt_record`, saying the deployed component is out of date, never a raw `TypeError`; the
  refusal quotes nothing of the answer.
* 2026-10-15: `convexVaultDB` sets no timeout. Offline, a Convex query or mutation waits for the
  socket, and Convex resends an unacknowledged mutation on reconnect, so a write can land after
  its caller stopped waiting; a vault call waits as long as the connection is down.
* 2026-10-15: signing out of Convex does not lock a vault opened over `convexVaultDB`: its calls
  are refused `not_permitted` from then on, and its failing `watchVault` subscription is ignored,
  but the unlocked vaultKey stays in memory until the vault locks, expires or is closed. The
  README tells apps to close the vault on sign-out; nothing enforces it. *Superseded 2026-10-16*: a sign-out now locks the vault
  (`identity_revoked`, below).
* 2026-10-15: a vault's box count is capped on the vaultDB the host's server hosts (`maxBoxes`, an option of that
  vaultDB, never of the browser's `GraphQLVaultDB`, which takes `{ client }` alone; `putBox()`
  refusing `vault_full`; amended 2026-11-07 (docblock_trim): not on the client), counted from the handle's last look at storage, so stores of new
  boxes running at once -- on several devices, or on one handle, since nothing serializes
  them -- can overshoot it. Neither local backend (`idbVaultDB`, `localVaultDB`) enforces a count
  or a size per vault; the Convex component does (next entry).
* 2026-10-15: the Convex component holds every vault to 8,000 boxes and 7 MiB less 1 KiB of
  box rows (as `getDocumentSize` from `convex/values` weighs them), constants in
  `src/component/tallies.ts` derived from Convex's per-transaction limits so that `delVault`
  (reading every row twice, beside vault props of up to one 1 MiB document) always fits; neither the
  client nor the host can change them. `putBox` checks them against a per-vault tally row
  (`safebyok_vault_tallies`, keyed by the vault props' row `_id`) updated in the same transaction as
  each box write and deletion, and refuses, writing nothing, a write that leaves the vault over a
  limit and larger than before, with `ConvexError` kind `vault_full` and fixed text (amended
  2026-10-21 (store_rulings, #217): answered inside the mutation's result, with the capacity numbers,
  not thrown). Replacements
  no heavier and all deletions are never refused. A vault with no tally (written before tallies) is
  counted at its next `putBox`, reading its rows only until a limit is passed; an over-limit
  vault keeps no tally and refuses all growth until deletions bring it back. The tally is trusted as
  kept: a rollback to a component version without tallies, followed by a roll forward, leaves
  tallies stale for vaults written meanwhile (deleting the table's rows makes every vault
  recount). Before this, a vault grown past the client's cap (by a modified client, or many
  overshoots) could become impossible to delete whole: the vault half of deleting an account.
* 2026-10-15: records crossing into the core are checked where they cross, and trusted past it.
  A host's `putBox()` sidecar is checked against the stored box's own schema before anything is
  written (an unchecked over-long sidecar once made every later `hello()` refuse the vault as
  `corrupt_record`). Whatever a `DeviceDB` hands back -- the host may supply its own -- is checked
  against `leaseRecord` (amended 2026-10-28 (validator_names): `LeaseRecord` when this was written) by the vault (through `Lease.make`, amended 2026-10-19), and one that does not pass is forgotten and reads as no
  lease (amended 2026-10-27 (device_db_class): the `DeviceDB` base class parses each lease record a store hands back and discards one that fails
  through the store's `doDelUnparsed`, only while it still will not read; `Lease.make` keeps the scope check). `VaultDB`'s write verbs check labels and scope only, not the records the
  vault builds. A lease's `ask_passphrase_at` is not bound into its encryption, so
  whoever can write this device's IndexedDB can extend it (to any finite number of milliseconds).
  (Bound since: the sweep entry below.)
* 2026-10-14: releases run from `.github/workflows/release.yml` on every push to main (amended
  2026-10-27 (ci_pacing): and on `workflow_dispatch` and a nightly `schedule`; `pack`, and so
  `publish`, the only job that can mint an npm token, does not run on the nightly run, see the entry
  above), in jobs
  that each hold only what they need. Only `publish` (in the `npm` environment) may mint an npm
  OIDC token, and it runs no package's scripts (`pnpm install --ignore-scripts`): it stages the
  tarballs the `pack` job built, linted and tested without that token. The trusted publisher
  allows `npm stage publish` only, so every version still waits for the Coach's 2FA approval.
  `scripts/release.ts` refuses a tarball whose `package.json` still holds a `workspace:` range,
  and quotes only npm's error code and summary, never the rest of what npm printed. No release
  job caches dependencies or persists git credentials.
* 2026-10-15: the release workflow's `version` job opens and updates the Version PR with an
  installation token from a GitHub App, minted by `actions/create-github-app-token` from a
  private key held as a secret of the `releasing` environment, which only `main` may deploy to.
  The token is narrowed to contents and pull requests (write) on this repository; the job's own
  GITHUB_TOKEN reads only. Its commits go through the GitHub API, signed by GitHub and attributed
  to the App. Amended 2026-10-27 (ci_pacing): the `version` job runs only when the event is not
  a push (`github.event_name != 'push'`): on the nightly `schedule` and on `workflow_dispatch`,
  never on a push to main, and anyone with write access can dispatch it. A scheduled run is always
  main's copy of the file. What keeps that to main is the `releasing`
  environment's rule that only main may use it, not the `if:` on `select-mode`: a dispatch from
  another branch runs that branch's copy of the file and meets the environment's refusal.
* 2026-10-15: the GitHub App's private key (`RELEASE_APP_PRIVATE_KEY`, with `RELEASE_APP_ID` as a
  variable) is a secret of the `releasing` environment, which only `main` may use
  (#27, eed83f0). Whoever holds the key can mint installation tokens for the App with every
  permission the App was granted, however narrowly `release.yml` asks for its own; the key never
  expires, and revoking it means generating a new one in the App's settings. In the workflow only
  the `create-github-app-token` step receives the key. The token it mints (contents and pull
  requests write on this repository, short-lived) goes to the changesets action, which also runs
  `pnpm release:version`, repository code from main's tip, in the same job: so what merges to main
  can use that token when it next runs. The token can create branches and tags and open, edit and
  close pull requests; whether it can also push to or merge into `main` depends on the branch
  protection's allowances for the App, which this repository's files do not record.
* 2026-10-15: the `publish` job, the only one that can mint an npm token, installs npm 12.2.0
  from a tarball checked against the sha512 `dist.integrity` recorded in `release.yml`, offline
  (npm bundles its dependencies), so a changed tarball on the registry stops the job instead of
  running beside the token. Moving npm means recording the new version's integrity by hand.
* 2026-10-15; 2026-10-18 (reform, thread 2, `20261018-no_retry`): `putBox()` makes one attempt and
  no longer retries a write storage refused as stale. It reads the box, seals, and writes under the
  versioned expectation (same `vault_id`, same `revision_tok` or none; amended 2026-10-21 (trust_lines): it once also had the
  same `vault_key_epoch`, a field now removed). On a
  `stale_write` refusal it catches up with storage once and throws `stale_write` (nothing written;
  the adapter's refusal is the `cause`; amended 2026-10-22 (primitives sprint, thread 5 (demand)): it reads nothing after the refusal, and the catch-up
  outcomes that follow in this sentence no longer occur); a catch-up that relocks the device (vault reborn, or its
  wayins changed) throws `vault_locked` with nothing written, and one that fails throws as it came
  (`stale_write` with the failure as cause, `identity_revoked`, `rolled_back`, `newer_format`). A
  box deleted elsewhere is now just a stale write. So no whisper is sealed over what another device
  wrote without the caller's say, and no jittered wait or `crypto.getRandomValues` draw remains in
  the path. Until 2026-10-18 a refused store tried up to three times (waits of 1-2 s, then 2-4 s,
  jittered), each attempt sealing anew under its own boxKey and `revision_tok`, and overwrote
  the other device's box (last writer wins) unless it found the box deleted (a deletion wins). Still
  load-bearing: the versioned write (a stale tab cannot resurrect a deleted box, and a
  box sealed under a deleted vaultKey never lands) and the damaged-box handling below; `delBox()` is
  never retried.
* 2026-10-15: the published package has a `safebyok/testing` entry point of test helpers
  (the `TH` namespace of its tests), among them `testDeriver`, a KeyDeriver that is one SHA-256
  of passphrase and salt, labelled `test_digest_v0`. `Vault.make` accepts any KeyDeriver, so
  nothing stops a host passing it to a real vault; vault props record the label of the deriver that
  sealed it. The entry imports vitest, an optional peer, and is not imported by `safebyok`,
  `safebyok/browser`, `safebyok/idb` or `safebyok/utils`.
* 2026-10-15: the public packages' `exports` carry a `@safebyok/source` condition pointing at
  `src/`, for the workspace's own tooling; `pnpm pack` ships `publishConfig.exports` (dist only)
  instead. `scripts/release.ts` refuses a tarball that still carries the condition, and each
  public package's `prepublishOnly` refuses a publish not run by pnpm.
* 2026-10-15 (across tabs and on `close()`, revised 2026-10-16 by locks_and_expiry, below); 2026-10-19
  (20261019-softlock_gone: **the per-handle lock counter described here is gone, and a lock no longer
  defeats an `unlock()` or `putWayin()` under way, in this tab or another; last writer wins,
  see "one kind of lock" below; an unlock still takes up nothing when the handle has closed or the vault
  props it proved against are no longer the stored ones; the rest describes what stood until then**): a
  `lock()` (or `del()`) called while an `unlock()` or `putWayin()` is
  still under way wins. Each lock moves a per-handle counter; the unlock reads it at its start
  and again after each wait (the vault props read, the key derivation, the lease's write),
  and on finding it moved takes up no vaultKey, forgets a lease it had already written,
  and throws `vault_locked`. A vault that unlock was creating stays created, locked. A passphrase
  change still lands in storage (its proof is the old passphrase, not the unlock), and only its
  unlock is dropped. The counter is per handle: a lock in one tab does not reach an unlock under
  way in another, beyond both writing the one lease. The undoing forget is
  unconditional, so it can also forget a record written by a second unlock begun after the lock
  on the same handle; that device then asks for the passphrase at its next open. An unlock (or
  the unlock after a passphrase change) also takes up nothing, and throws `vault_locked`, when the
  vault props stored at its end are not the ones its passphrase was proven against, by `vault_id` and
  `unlock_epoch`: a vault deleted, remade, or re-keyed elsewhere while the passphrase was
  being checked. Without that, the old vault's vaultKey was taken up against the new vault props, and a
  `putBox()` sealed boxes into the new vault that its owner could never open.
* 2026-10-15 (`close()` and the timer revised 2026-10-16 by locks_and_expiry, below); 2026-10-19
  (20261019-softlock_gone: **`lockSoon()`, its grace and the shut counter are gone**; the one lock
  drops the key at once, and an unlock under way on a closed handle still takes up nothing; the
  rest describes what stood until then):
  `lockSoon(graceSeconds = 5)`, at most 60 seconds, closes the entry gate at once
  (`askPassphraseAt` cleared, so the snapshot reads `locked` and every operation started
  afterwards throws `vault_locked`; cleared rather than set to now, which a wall clock stepped
  back would reopen), revokes the lease at once, and moves the shut counter
  (an unlock under way loses); a `setTimeout` drops the in-memory vaultKey after the grace. In the
  grace, `delBox()`'s second look checks only that the key is still held, not `askPassphraseAt` (amended
  2026-10-18: this once named `putBox()`'s retries too; it now makes one attempt), so an operation begun before the gate closed finishes; under natural
  expiry too, an operation begun before `askPassphraseAt` now finishes past it. An `unlock()`
  that lands in the grace cancels the timer, including one begun in the grace and still deriving
  when it would have fired: the timer does not move the counter. A second `lockSoon()` never
  lengthens a grace, only shortens it. `close()` now moves the counter and drops the key from
  memory (clearing the timer) but leaves the lease: an unlock under way on a closed
  handle writes no record (forgetting one it already wrote) and throws `vault_closed`. The timer is
  per handle and per tab, like the counter.
* 2026-10-15: `VaultProvider` hands a stored record that fails verification at open
  (`corrupt_record`; since 2026-10-16, `damaged_vault`) to the app in place, as `openError`, rather than throwing it to the error
  boundary: it is a condition, as are `storage_unavailable` and `not_permitted`. A tampered or
  damaged vault props therefore reaches the app's own UI, beside a `retryOpen` that cannot mend it; the
  React README tells hosts to branch on `openError.refusalkind`, and the error's message carries no
  secret material. Misuse still goes to the boundary.
  Amended 2026-10-22 (bank_provider): `VaultProvider`, `openError` and `retryOpen` are gone. A condition or bad news (a
  `damaged_vault` included) now lands in the `VaultEntry` that `useVault(vaultlabel)` returns, as its refusal, still the very
  error object and still carrying no secret material; the entry stays refused until the app asks again through
  `useBank()` (`bank.ensureVault`), and misuse (family 'misuse', `unexpected_error` included) is thrown in render to the
  nearest error boundary. A damaged vault is mended by `bank.delDamagedVault`, not by asking again.
* 2026-10-15: every validator in the core is `zod/mini` (`import * as Z from 'zod/mini'`; the
  core's lint refuses classic `zod` in `src/`; amended 2026-10-26 (zod_classic): `zod/mini` is gone from every package's `src/`, and the core imports classic `zod`). Same checks, limits and messages as before; mini
  shares classic's parsing core, and the test suite passes against zod 4.0.0, the peer range's
  floor, as against the current 4.6. Mini loads no locale, so a zod issue's default message is
  generic, but no zod message reaches a caller of the vault or its VaultDB: every refusal there
  is a VaultError of our own wording (amended 2026-10-21 (checker): the options-bag refusals now carry
  Zod's English message; see the `putBox()` unknown-keys entry). A host calling an exported schema's `.safeParse` itself
  gets zod's issues, which name paths and limits but carry no input (zod's `reportInput` is
  off). The build keeps each module its own file in `dist/` (`unbundle`), so a host's bundle
  carries only the modules its imports reach. Amended 2026-10-21 (fault_kinds): a `damaged_box` or
  `damaged_vault` refusal for a stored record that failed its schema now carries Zod's error as its
  `cause`, so a Zod message does reach a caller there (amended 2026-10-26 (zod_classic): the `cause` is the record check's `bad_record` `VaultError`,
  not a `ZodError`; its issues held unknown keys raw). `reportInput` stays off: an issue's path can
  name a stored sidecar's keys, never its values. A test checks that each damaged refusal's message,
  stack, `cause` and JSON hold no ciphertext and no sidecar text.
* 2026-10-15: every `VaultDB` write verb validates its record and its expectation against the
  schemas its reads use, before the adapter's half sees them, so the core never writes a record
  its own read would refuse (an over-long sidecar once did, and the vault could not be opened again);
  Zod strips a field it does not know, so none reaches storage (amended 2026-10-26 (zod_classic): every stored-record schema is strict; an unknown field is
  refused, not stripped). `putVaultProps` refuses vault props
  whose `vault_id` differs from the expected one. Listing still validates only what a listing
  shows: a box whose ciphered fields are damaged lists, and is refused at `getBox()`, so one
  damaged box never makes the vault fail to open; such a box cannot be stored over or deleted
  either (both read it first), only deleted along with its vault. A lease naming another
  scope is discarded before any unwrap; its `vault_key_lease_wrapped` ctx would refuse it
  anyway. The vault-size check counts each box at twice `maxWhisperBytes` plus 2 KiB for its
  other fields against the adapter's whole `maxVaultBytes`: the same outcomes as half the limit
  with 1 KiB, with the fields' allowance now covering them (a test builds the heaviest row) while
  `user_id`, which nothing bounds, is at most 512 bytes; a longer one, or a sidecar a JSON-text
  backend escapes, eats into the room the doubled whisper leaves.
* 2026-10-15: a host may choose its key derivation. `argon2idDeriver(spec)` takes a whole
  Argon2id parameter set and a label of the host's own, and runs it through `@noble/hashes` as
  the supplied deriver does: parameters, not a new construction. `Argon2idWebV1` stays the one
  supplied spec and what `browserOpts()` uses; no other was added (RFC 9106's first recommended
  option needs 2 GiB, past what `@noble/hashes` allocates; its second differs from ours only in
  four lanes, which a single-threaded JavaScript deriver runs one after another; OWASP's figures
  are server minimums, below ours). **Refused** (`bad_option`), as what cannot run: a salt under
  8 bytes (`@noble/hashes` and Argon2's reference code refuse it, so a 1-byte salt is refused
  here) or over 65536 (`getRandomValues`' most), memory under 8 KiB a lane or over 1 GiB, no
  passes or lanes, a key other than 32 bytes. **Allowed**, as foolish but workable: anything
  weaker within those bounds -- 8 KiB of memory, one pass. Any `keyDeriver` `Vault.make` takes needs
  a `salt_bytes` from 1 to 65536 (a non-Argon2 deriver, such as `testDeriver`, may take a 1-byte
  salt), and the vault refuses a `deriveKeyBytes` that hands back anything but 32 bytes, before
  wrapping anything: WebCrypto would otherwise accept 16 or 24 as a weaker AES key. **Enforced**:
  a deriver now carries its spec's fields beside its function, and `Vault.make` and
  `argon2idDeriver` refuse one wearing a supplied spec's label (`argon2id_web_v1`) without
  carrying exactly that spec's parameters, so a WebAssembly or native stand-in cannot quietly
  derive under others and strand vaults across devices. This checks what a deriver declares, not
  the bytes it derives: a stand-in is the host's to test against `argon2idWebV1Deriver`. A host's
  own label is not checked against anything, since a vault stores only the label; the host must
  never change a label's parameters. The stored format is unchanged.
* 2026-10-15; 2026-10-19 (slots): vault props hold two slots, `passphrase` (required) and `passkey` (or null), each
  the one vaultKey wrapped under its own key (until slots, a list of one to `MaxUnlocks` (8), each with a
  `wayin_id` and a `wayinlabel`). The passphrase wayin has its own random `salt_b64`, and its wrap's
  additional data is the format, scope, `vault_id`, the vault props' `registered_at` (amended 2026-10-21 (trust_lines): no longer bound; amended 2026-10-26 (cipher_ctx): see the entry of that date), a purpose per wayinkind
  (`vault_key_passphrase_wrapped`), and the wayin's whole visible header (`wayinkind`,
  `key_deriver_label`, `salt_b64`, `vault_key_epoch` (amended 2026-10-21 (trust_lines): no longer in the header), `device_id`, `registered_at`) as key-sorted
  JSON. The
  `unlock_epoch` is not in it, since a change to one wayin bumps the epoch and the
  other, whose key the device does not hold, must still open: a backend can therefore
  splice a wayin from older vault props of the same vault (a replaced passphrase's, or a removed
  passkey's) into the current one, and that old passphrase opens the vault again, as it
  always opens the older vault props themselves. The purpose keeps one slot's record from opening as the
  other's; which record fills a slot, and the vault props' other fields, are not bound.
* 2026-10-15; 2026-10-19 (slots): removing a wayin (`delWayin`, which since slots removes the passkey,
  refusing `absent_wayin` where there is none; the passphrase can never be removed) is not revocation. Whoever knew the
  removed passphrase and kept any earlier vault props holds the vaultKey, which never rotates; the
  removal bumps `unlock_epoch`, so devices unlocked under it lock at their next look, and no
  removal can leave the vault with no way in, for the passphrase stays (amended 2026-10-21: this
  once named a `last_wayin` refusal, which no longer exists). Every change to the wayins
  (`putWayin`, `delWayin`) asks for the current passphrase (see the slots entry),
  even on an unlocked vault: the session's vaultKey handle is non-extractable, so wrapping it
  anew needs the extractable transient that a proof unwraps.
* 2026-10-15; 2026-10-19 (slots): a passphrase costs exactly one key derivation to try. Until slots, an
  `unlock()` or a proof not aimed at one wayin (`wayinId`) tried each passphrase wayin in the vault
  props' order, one derivation apiece, a wrong passphrase costing as many as there were wayins, at most
  `MaxUnlocks` (8, about 4.8 s with the noble deriver in Node 24), a bound enforced on read, so a
  backend could not make one unlock derive more, and how long the unlock took showed, on the device
  only, which wayin opened. Now the vault picks the slot by the proof's kind and the one passphrase
  wayin is tried; stored data cannot multiply the cost. A passphrase wayin made by a key deriver the
  vault was not opened with refuses `unknown_key_deriver`.
* 2026-10-15: a wayin may be a passkey (WebAuthn PRF extension; a security key's `hmac-secret`).
  Its wayin holds `credential_id` and `prf_salt_b64` (32 random bytes, minted by the React
  binding's `createPasskey` with `crypto.getRandomValues`, checked for length by the core). The
  passkeyKey is HKDF-SHA256 over the 32-byte PRF answer, with an empty salt and `info` =
  `["safebyok-vault-v1", "vault_key_passkey_wrapped", credential_id]` as JSON when first written, under the older tag `safebyok-vault-v1` (since the sweep
  entry below, the wrap's whole additional data); the wrap's additional
  data is the format, scope, `vault_id`, the vault props' `registered_at` (amended 2026-10-21 (trust_lines): no longer bound; amended 2026-10-26 (cipher_ctx): see the entry of that date), purpose `vault_key_passkey_wrapped` and the wayin's
  visible header, as for a passphrase wayin. A stored salt that is not base64url of 32 bytes
  refuses as `corrupt_record` (since 2026-10-16, `damaged_wayin`: see that entry), checked at unlock rather than in the schema (the size budget, as for
  passphrase salts). The core never calls WebAuthn and never stores the answer; the answer passes
  through host JavaScript as a `Uint8Array` the vault does not wipe.
* 2026-10-15: what a passkey wayin rests on. The PRF answer is a long-term secret as strong as a
  passphrase for that vault, and needs no key derivation to try, so a captured answer opens the
  vault (and every copy of its vault props) for good. The authenticator gives it only after user
  verification (`userVerification: 'required'` on every call, which also keeps the answer stable:
  hmac-secret answers differently with and without UV). A platform passkey synced by iCloud
  Keychain or Google Password Manager answers on any device signed in to that account, so the vault
  then rests on that account's security too. Any script running on a page under the passkey's RP
  ID can ask the authenticator for the answer (with the user's touch), as it could read a typed
  passphrase. The credential's challenge is random and never verified, and no attestation is
  checked: the authenticator is the user's to trust.
* 2026-10-15; 2026-10-18; 2026-10-19; 2026-10-20: **every field a record writes is bound, unless a reason below says not** (the
  Coach: "make everything verifiable unless there's a good reason not to"). A passkey wayin's
  HKDF `info` is now its wrap's whole additional data -- format, scope, `vault_id`, the vault props'
  `registered_at` (amended 2026-10-21 (trust_lines): no longer bound; amended 2026-10-26 (cipher_ctx): see the entry of that date), purpose, and the wayin's visible header (`wayinkind`, `credential_id`,
  `prf_salt_b64`, `vault_key_epoch` (amended 2026-10-21 (trust_lines): no longer in the header), `device_id`, `registered_at`; until slots also `wayin_id` and
  `wayinlabel`) -- so the passkeyKey itself, not only the wrap, belongs to one vault
  and one wayin; HKDF info and AES-GCM additional data are the same bytes, fed to different
  primitives. (2026-10-20, placement: `Wayin.seal` now builds a wayin's ctx once, in its kind's keying
  helper, and uses that one value both as a passkey's HKDF `info` and as the wrap's ctx; it was built
  twice from the same inputs. No bytes changed; the key derivation and the wrap are bound to the same ctx
  by construction, not by two calls agreeing.) (2026-10-19, #201: `PasskeyProof.wayinKeyFor(wayin)` runs that HKDF over the PRF bytes with
  the wayin's whole wayinCtx as `info`.) Every wayin's wrap binds the vault props' `registered_at` (amended 2026-10-21 (trust_lines): it binds the vault's scope and `vault_id`, not the vault props' `registered_at`, which a backend can alter without stopping a wayin opening; the wayin's own `registered_at` stays in its header, bound; amended 2026-10-26 (cipher_ctx): see the entry of that date). A box's two
  encryptions bind its whole visible header (`format`, `boxlabel`, `revision_tok`, `sidecar_json`
  (amended 2026-10-21 (trust_lines): `sidecar`, bound as its key-sorted JSON; amended 2026-11-12 (sidecar_unsealed): the sidecar is not bound),
  `registered_at`, `written_at`: every field but the two ciphered ones, as Zod's parse leaves the
  record), so a backend that alters a sidecar (amended 2026-11-12 (sidecar_unsealed): no longer refused; only a time or other bound field is) or a time
  makes `getBox()` refuse `corrupt_record` (amended 2026-10-21 (fault_kinds): `damaged_box`); a future field is bound the day it is added to the
  schema. While the vault is locked, the listing still shows these fields unverified: nothing
  checks them before a box is opened. The lease binds `ask_passphrase_at`, under its own
  format tag (`safebyok-lease-v1`; `safebyok-unlock-v1` was 0.3.0's tag, formerly the vault props', and a
  record under it is not read); a deadline moved on the device now
  fails to open and is discarded, so the discarding is logged. No compatibility: every passkey
  wayin, box and lease written before refuses to open (`wrong_passkey`,
  `corrupt_record`, a fresh passphrase prompt), and a passphrase wayin refuses its passphrase.
  **Left unbound, and why**: the vault props' `unlock_epoch` and which records fill the two slots
  (until slots, the list's order, length and membership), because each wayin's key is held only by
  its own wayin, and a change to one must not rewrap the other (the 2026-10-15 wayin entry above:
  an old wayin can be spliced back); the passphraseKey's derivation, which takes no context: its salt is fresh for every
  wayin and bound in the wrap, so the key wraps exactly one thing, and binding it further would
  put Argon2's associated data into the host-pluggable `KeyDeriver` seam and every stand-in
  behind a label, for no added check; the PRF salt, which is random and already bound; and the
  stored ciphertexts and IVs, which the AEAD tag covers. An adapter's own columns are never in a
  record, so never bound. Were an Argon2 setting ever to go in, it would be as a difficulty
  measure -- a floor on the cost a vault accepts from its stored deriver label -- not as part of
  the ctx (the Coach, 2026-10-16).
  Amended 2026-10-23 (proving_gate): **"sign all immutable fields" holds for ways in.** A wayin's wrap is bound
  (AEAD additional data; HKDF `info` for a passkey) to a ctx of the scope (`applabel`, `user_id`, `vaultlabel`),
  `vault_tok`, and each visible header field (`wayinkind`, `device_id`, `registered_at`, `key_deriver_label`,
  `salt_b64`, `credential_id`, `prf_salt_b64`), but not `gate_epoch`, which changes as the gate moves, nor the vault
  props' own `registered_at` (amended 2026-10-26 (cipher_ctx): see the entry of that date).
  (2026-10-18, with the rename of the device record to the "lease": the device record's context
  changed spelling, not construction. Its first part, the format, is now `safebyok-lease-v1`, and
  its last, the purpose, `vault_key_lease_wrapped`; the parts between and their order are as
  before, joined by the same `cipherCtx`, and the box and wayin contexts did not move.
  `tests/ctx-bytes.test.ts` pins the new bytes. A `safebyok-unlock-v1` record is not read: it fails
  validation and is forgotten, and the IndexedDB device database, which now files leases under `lease^`
  rather than `unlock^`, deletes the old row unread at its next lease read or forget. The user
  proves once more on each device; there is no migration. The device mark (lock generation and
  seen-vault record) is untouched. Amended 2026-10-19: the lock generation is gone; the mark
  holds only the seen vault.)
* 2026-10-15; 2026-10-19 (slots, the Coach's ruling): **only the current passphrase proves a change to
  the ways in.** Until slots, any wayin proved any change: a passkey's answer was accepted by
  the calls that set a new passphrase, put a passkey or remove a wayin (`putWayin`, once `addPasskey`,
  `changePassphrase` and `addPassphrase`, and `delWayin`), so whoever held one passkey could set a
  new passphrase and remove the user's others, and the vault was as strong as its weakest wayin. Now
  `putWayin(passphrase, ...)` and `delWayin(passphrase)` take the
  passphrase, and a passkey's answer handed as the proof is refused `bad_option` before anything is read or
  derived. A passkey opens and reads the vault but cannot change who may. A vault always keeps its
  passphrase wayin (it can never be removed), and is created with one. `createPasskey` registers each passkey under a random user handle, so it cannot replace
  a sign-in passkey on the same RP; removing a passkey from the vault does not delete it from the
  authenticator, and (as for passphrases) is not revocation.
* 2026-10-15; 2026-10-19 (put_wayin): the proven vaultKey's extractable transient handle
  (`wrapKey` usage only) is held from the proof until the new wayin is sealed and the lease wrapped
  (amended 2026-10-21: the lease wrap, `#grantLease`, comes after the seal). It was held across a
  WebAuthn prompt, human time, bounded by the prompt's `timeout`: `addPasskey` proved first and asked
  the authenticator after, so a refused proof left no orphaned passkey. That prompt is gone:
  `putWayin` takes the passkey's answer, made by the host before the call, and calls no host code
  mid-flight, so the handle lives for one proof, one seal and one lease wrap (not human time, and no host timeout
  bounds it). Acceptable because the handle lives only in a closure inside `reviseWayins`, never in
  the snapshot, a field or an error, so no host script can reach it, and a script able to hook
  SubtleCrypto already sees every unwrap; while unlocked the session's non-extractable handle opens
  every box anyway, and extractability adds only the export of the raw bytes. Amended 2026-10-23 (proving_gate):
  `putWayin` unwraps the vaultKey extractable (`wrapKey` usage only) twice, each unwrap confined to one proving method
  and never leaving it. The cost of the
  change is the orphan (see the put_wayin entry). Amended 2026-10-19 (put_wayin): this entry said a
  `lock()` during the prompt does not cut the change short, "the passkey still lands and the vault
  stays locked". The vault never stayed locked: `reviseWayins` grants this device's lease once the
  write has landed, whatever a `lock()` did meanwhile. A `lock()` landing while a `putWayin` or a
  `delWayin` is under way does not stop it: the change lands, and this device ends unlocked with a
  fresh lease. Lock timing against work in flight is left to a later policy session (the Contract
  says "Not yet promised. Until the policy is settled, the last writer wins").
* 2026-10-15: `safebyok-postgres` authorizes on the server, per request: `postgresVaultDB` is
  made with the `userId` the host's auth verified, and refuses (`not_permitted`) any other user's
  scope, or any while signed out, before querying; that check is the whole of the authorization.
  Row-level security is on with no policy (the owner role bypasses it; every other role,
  Supabase's Data API roles among them, reaches no row). The NOTIFY payload is the scope, which
  any role able to connect may LISTEN for. The server holds a vault to a box count of its own
  (see the `maxBoxes` entry below), and to no size in bytes. Past
  scope and boxlabel, a route's vault props, boxes and expectations are validated only as the
  core's VaultDB validates them. A driver's error rides as `cause` and may quote key columns, or
  (a malformed record refused by a NOT NULL) the whole failing row, its ciphertext included; the
  README's route recipe (amended 2026-11-12 (vaultdb_asks): `packages/safebyok-postgres/README.md` no longer has a route recipe, `route-recipe.test.ts` is gone, and neither `answerOf`, `boxShown`, `wayinShown`
  nor `checkedAnswer` is in the tree; the `{ result, meta }` wire and its allowlist below describe code that no longer exists) sends the browser only a refusal's kind and message (amended 2026-10-21
  (store_rulings, #217): and its `meta`, whole: only `box_stored` or `capacity` from a `VaultDB` verb;
  amended 2026-10-22 (route_meta, branch 20261022-route_meta): no longer whole, and it sent more than that: a
  refusal that listed a record (`box_listed`, `wayin_listed`) carried a wrapped vaultKey, ciphertext or a
  passphrase wayin's salt (`salt_b64`, `vault_key_wayin_wrapped`, ciphered box fields) to the browser and into any
  log of browser traffic, which is offline-guessing material. Every answer is now `{ result, meta }` or
  `{ refusal: { kind, message, meta }, meta }`. The main `meta` holds a write's not-quite-error facts
  (`box_stored`, `vault_props_stored`, `capacity`) as whole records, as a read would send them, which the browser
  needs to recompose its picture and its VaultDB validates. The refusal's own `meta` holds error information
  only and is rebuilt by an allowlist (`answerOf`, `boxShown`, `wayinShown`): a damaged box listing is only
  `boxlabel`, `damaged`, `revision_tok`; a wayin listing is only `wayinkind`, `device_id`, `registered_at`,
  `vault_tok` and, for a passkey, `credential_id` and `prf_salt_b64` (what a locked vault's snapshot already
  shows). A new field crosses only by being added to the allowlist; a denylist of `*_wrapped`/`*_ciphered`
  names was rejected as it fails open. The refusal's `cause` never crosses. The browser's `checkedAnswer`
  believes an answer only whole: a main-meta field in the refusal's `meta`, an unknown `meta` field, a result
  beside a refusal, or an unknown kind is refused as `storage_unavailable`. Residual: the main `meta`'s winner
  records remain in the response body of a stale write (a stale update's `vault_props_stored` carries both
  wayins with salts and wrapped vaultKeys), to the signed-in owner of that vault only, since the VaultDB refuses
  any other user's scope; a host that logs response bodies would log them. The GraphQL wire keeps its shape
  (see the 2026-10-22 wire_meta entry) and is unchanged (amended 2026-11-07 (docblock_trim): that wire was later replaced, and
  no answer of it has this main `meta`; see that entry). Coach's ruling 2026-10-22; code in
  `packages/safebyok-postgres/README.md`, "The route recipe", run by
  `packages/safebyok-postgres/tests/route-recipe.test.ts`).
  Amended 2026-10-22 (bank): **a vault's birth writes, so the server's database role needs `SELECT`, `INSERT` and
  `UPDATE` on `safebyok_vaults` and `SELECT` and `DELETE` on `safebyok_vault_tombstones` to open a vault at all**; a
  read-only role is refused `not_permitted` at birth (`packages/safebyok-postgres/README.md` says so).
* 2026-10-15: `safebyok-graphql` carries the verbs over GraphQL and authorizes nothing itself:
  each resolver calls the VaultDB `vaultDBFor(context)` makes for the request, so the rule is
  `postgresVaultDB`'s (or the host's own ServedVaultDB's), fed the user the host's auth verified.
  A refusal crosses as a fresh GraphQLError holding only the VaultError's message and
  `extensions.kind`; the VaultError (and through it the driver's error) is kept as that error's
  unenumerable `cause`, set after construction, never as its `originalError`: Yoga masks an error
  whose original is not a GraphQLError, and in development mode sends the original's message,
  stack and `cause` to the browser. Anything a VaultDB throws that is not a VaultError crosses as
  `storage_unavailable`. Wayins cross as opaque JSON that GraphQL does not check; only
  the core's VaultDB validation does, so a user can write a malformed wayin into their own
  vault and no one else's. The browser's urql Client may keep vault records (ciphertext and unencrypted
  fields) in its document cache, though every vault query is `network-only` and never answered
  from it. A subscription's user is fixed when it starts (over a websocket, when the connection
  opened), so a session revoked meanwhile keeps hearing the vault's scope -- never a record --
  until the subscription ends. (amended 2026-11-07 (graphql_schema): `GraphQLVaultDB`'s watch no longer resubscribes when its stream ends, so a
  subscription is never reopened under a user fixed at an earlier start. A stream ending by a closing result or an error is reported once as a
  VaultError through the optional third parameter of `VaultDB.watch`, `onBadNews`, which the core's listings route to the bank's bad-news
  channel (the host's `onBadNews`, else `logger.warn`); an `identity_revoked` notice ends the watch quietly, as before. The reported error carries
  no server text: a GraphQL error is `unexpected_error` with no cause, a network error is the sanitized cause of the 2026-10-17 GraphQL entry
  below, a closing result is `storage_unavailable` with the fixed phrase `WatchEnded` and meta `{ call: 'watch' }` (amended 2026-11-12 (vaultdb_asks): `{ oplabel: 'watch' }`). `tidyGone` and `tryTidyGone`
  are now verbs of the public `VaultDB` and cross as the mutation `safebyokTidyGone(applabel, user_id)`, served behind the same `user_id` gate
  as every other operation (`served(context, scope.user_id, ...)`): refused `identity_revoked`, without calling the vaultDB, unless it is the
  signed-in user's bank.)
* 2026-10-15: **a second implementation behind one label.** `safebyok-fastkey` runs Argon2id
  through `hash-wasm` (4.12.0, MIT, no dependencies; its Argon2 is C written for it after Go's
  `x/crypto/argon2`, compiled to WebAssembly and embedded in its JavaScript; widely used, but
  with no published audit, as the core's `@noble/hashes` Argon2id has none: its README says its
  one audit left `argon2` out of scope), under the same specs and
  labels as the core's `@noble/hashes` deriver, `argon2id_web_v1` included. It checks a spec with
  the core's own `parseKeyDeriverSpec`, so its bounds are the core's by construction; hash-wasm's
  own limits (a salt of at least 8 bytes, memory of at least 8 KiB a lane, below 4 GiB) are no
  narrower. That the two derive the same bytes is a test, not a claim: both are held to Argon2id's
  reference test vector, and to each other byte for byte across the supplied spec and cheap specs
  that press on lane counts, memory not divisible into segments, the shortest and longest salts,
  and non-ASCII passphrases; a vault made under each opens under the other. A difference would
  strand vaults across devices rather than weaken them. Its derivation runs in one synchronous
  WebAssembly call (about 130 ms at `argon2id_web_v1` in Node, against the core's 580 ms), so it
  holds the thread rather than yielding as the core's does. It needs `'wasm-unsafe-eval'` in a
  page's Content-Security-Policy, and refuses (`bad_option`) where WebAssembly will not compile
  or is missing (Hermes): it never falls back to another deriver on its own. Unlike
  `@noble/hashes`, which zeroes its Argon2 blocks and H0 when a derivation ends, hash-wasm leaves
  its working memory (the spec's whole memory_kib, in a fresh WebAssembly instance, and in Node
  the passphrase's UTF-8 bytes in a pooled Buffer) as it is, for the garbage collector: material
  from which the passphraseKey follows stays in the heap until then.
* 2026-10-15: **Dependencies: hash-wasm has no published audit.** `safebyok-fastkey`'s one
  runtime dependency, `hash-wasm`, derives the passphraseKey for every vault made or opened
  through it, and no audit of it, or of the C its WebAssembly is compiled from, has been
  published. Nor has one of the core's Argon2id: `@noble/hashes`'s one audit (Cure53, January
  2022, at 1.0.0) left its `argon2` out of scope. hash-wasm's working memory is never zeroed
  (the entry above).
* 2026-10-15: the IndexedDB vault store moved to a package of its own, `safebyok-indexeddb`, and
  each of its write verbs (`ensureVaultProps`, `putVaultProps`, `putBox`, `delBox`, `delVault`)
  is now one readwrite IndexedDB transaction, which reads the stored rows, compares them with
  the expectation, and writes; a failure anywhere in it aborts it, writing nothing. IndexedDB runs
  readwrite transactions over one store one after another, across the origin's tabs, so the
  windows the `idbVaultDB` entry above records are closed: no write lands over a row another tab
  changed meanwhile, two tabs creating a vault settle on one, and no box outlives a deleted
  vault. The guarantee rests on the work inside awaiting only IndexedDB's own requests (awaiting
  anything else lets the browser commit the transaction early, and the next request throws);
  `src/shelf.ts`'s `inOneTransaction` says so. Its rows, ckeys and database name are unchanged,
  and its change bell, a BroadcastChannel per database, still carries no scope and no record.
* 2026-10-15: every `VaultDB` declares a `maxBoxes`, the most boxes its backend holds in
  one vault (`Infinity` for none), and `Vault.make` refuses (`bad_option`) a `maxBoxes` above
  it, defaulting to the smaller of it and `MaxBoxes`. The core offers no "unlimited" constant:
  each store sets its own. `localVaultDB` and `idbVaultDB` declare `Infinity` and enforce nothing;
  `convexVaultDB` declares the component's 8,000; `graphqlVaultDB` declares what its host says the
  server enforces (default 1000), which only moves `Vault.make`'s check: the server's own refusal
  is the limit. `postgresVaultDB` enforces its `maxBoxes` (default 1000; a host wanting none
  passes a large safe integer) as a best effort, inside the one statement that inserts a new
  box (see the 2026-10-16 entry below, which replaced a counter column and a row lock). The
  refusal's message names the limit, never a boxlabel or a record. Amended 2026-11-07 (docblock_trim): none of
  the declaring or the `Vault.make` check survives. The core's `AdapterVaultDBOpts` is `maxRecordBytes` alone (no limit
  by default); `maxBoxes` is an option of the vaultDB that enforces it, a soft cap on a vault's live boxes
  (exact at moderate write rates, never strict): `MemoryVaultDB` and `PostgresVaultDB` default to `Infinity`
  and refuse a put of a new box past it as `vault_full`, `PostgresVaultDB` by counting the vault's live boxes in
  the put's transaction; `ConvexVaultDB` takes one optionally under the component's 8,000, which holds
  whatever it is given; `IdbVaultDB` takes none. `GraphQLVaultDB` takes `{ client }` alone and declares no limit
  of any kind: the browser learns no limit before it meets the server's `vault_full` refusal, and the cap is the
  `maxBoxes` of the vaultDB the host's server hands to `vaultResolvers`. The refusal's `meta` carries the
  `capacity`, not a boxlabel or a record.
* 2026-10-15: a host's own checks replace ours for every name
  (`Vault.make({ validators })`, any Zod 4 schema), with no floor beneath them, since the ckeys
  (JSON tuples) and the cipher ctx (a JSON array) take any text. What holds: **a check only
  checks** -- what the host passed is what is stored and bound, never the schema's output, so a
  trimming or lowercasing schema cannot move a user to another vault or strand ciphertext; **the
  refusal is ours**, `bad_label` or `bad_option`, naming the field and never quoting the name or
  the schema's issues; a schema that is async or throws is refused as misuse, never taken as a
  pass, and the refusal carries nothing of what it threw (no `cause`), as a refine that throws
  may quote the name, and any text, a pasted key among it, may now be one.
  **Every name is checked everywhere**: the vault and every `VaultDB` verb check with the same
  bag, records read back included, so a stored row whose name the vault's checks refuse
  is `corrupt_record` (amended 2026-10-21 (fault_kinds): `damaged_box` or `damaged_vault`), not trusted; the bag never reaches storage or the Convex server, which take
  any text. The stored records (`Box`, `VaultProps`, `LeaseRecord`, `VaultScope`) now check
  names only as text. (Until slots, so did a wayin's `wayinlabel`; wayins no longer carry one.) A host's schema runs on names only, never on a whisper, a sidecar or a
  passphrase. A host that admits any text (`AnyTextValidators`) shows its users labels that may
  carry bidirectional or invisible characters, a spoofing risk in its UI that is the host's to
  mind. **Sizes**: with names unbounded, the static 2 KiB allowance no longer bounds a
  box's other fields. It stays only as `Vault.make`'s plan for `maxBoxes` at the default
  checks; `putBox` now weighs each box with its scope as the UTF-8 bytes of its JSON and
  refuses one over the adapter's `maxRecordBytes` (`box_too_large`) (amended 2026-11-07 (graphql_schema): `GraphQLVaultDB` takes no `maxRecordBytes`, its options being `{ client }` alone (one given is refused
  `bad_option`); the record-size limit is the server's hosted vaultDB's, which holds and enforces it, and no field on the wire lets a browser raise it), and each `putBox()`
  refuses a box heavier than the one it replaces when the vault, each box counted at twice
  `maxWhisperBytes`, 512 bytes for its fixed-size fields and its measured names and sidecar, would
  pass `maxVaultBytes` (`vault_full`). The vault's total is reckoned from the snapshot's listing,
  so a vault another device filled meanwhile is caught by the backend's own limit, as before.
* 2026-10-15; 2026-10-19 (a_sec, #203): `PassphraseModal` and `PasskeyUnlockButton` (`safebyok-react`) catch, in an error
  boundary of their own, every failure that is not a condition (misuse, or anything that is no
  `VaultError`, whatever its value), and show the user fixed copy, never the error's message. React
  hands the very thrown value to the host root's `onCaughtError` (the console by default), as it
  would any error a boundary catches; before, it went to the host's boundary instead. The dialog's
  form, and the passphrase typed into its state, unmount with the failure.
  Amended 2026-10-19 (a_sec, #203): everything rethrown now passes `forBoundary`
  (`packages/safebyok-react/src/boundary.tsx`): a `VaultError` keeps kind, message and meta but never
  its `cause` (which for `unexpected_error` can be a host key deriver's throw, handed the passphrase;
  a strength checker's throw carries nothing, amended 2026-10-21), and anything that is not a `VaultError` becomes a fixed `unexpected_error`
  quoting nothing of it, so "the very thrown value" above no longer reaches `onCaughtError`. A host
  `passphraseAdvice` that throws (it is handed every keystroke of a new passphrase) is replaced at its
  source with a fixed refusal, so even a `VaultError` it threw carries nothing on. Amended 2026-10-21
  (checker): a `passphraseAdvice` that throws a `VaultError` had that `VaultError` reported as it
  came. Amended 2026-10-21 (checker2): no longer. A host's own `passphraseAdvice` that throws is
  always reported as a fixed `unexpected_error` quoting nothing of it, so a host `VaultError` quoting
  the passphrase is not reported as it came. With no `passphraseAdvice` the dialog asks
  `vault.tryCheckStrength` (amended 2026-10-24 (thread 10): was `vault.checkPassphrase`, now retired), and what that throws, and what `ask.attempt` throws, goes on through
  `forBoundary` (which strips any `cause`) to the app's error boundary above the dialog's own; the
  vault's own check's thrown error goes on as itself, since it quotes nothing. Amended 2026-10-21
  (checker2): as the boundary takes the dialog away on such a throw, the dialog answers `declined`
  to the ask it was showing, so the call that asked is refused `vault_locked` and no unlock waits
  forever (before, it never answered, which under a host's own `getProof` held every later prompt
  behind it). A dialog a thrown mistake tears down always answers. Amended 2026-10-21 (try_forms):
  a host strength checker that throws or answers no verdict no longer reaches the app's boundary from
  the dialog: `ThrownMistake` is removed, `ask.attempt` resolves the refusal (`unexpected_error`
  carrying nothing, or `bad_option`), and the dialog shows its calm "Something went wrong" notice
  and reports the refusal to React as it does any other misuse (through `forBoundary`, as above).
  The report names
  its component (`PassphraseModal` or `PasskeyUnlockButton`; amended 2026-10-24 (thread 10): `GatingModal` for a gating's dialog, see the entry of that date) and, for a `VaultError` whose cause was
  stripped, says in its message that the cause was left out. `meta` is passed through as is. The
  dialog's fallback notice once misuse trips it ("Something went wrong") now shares
  the dialog's one answer: a lock landing closes it answering `declined`, and a vault unlocked under
  it answers `unlocked`; its Close no longer answers `declined` over a vault that has since unlocked.
* 2026-10-16 (revised the same day by refusals_and_catchup, below: `whenIdentityRevoked` is gone, and `rolled_back` locks too): **a sign-out locks the vault.** An adapter whose backend knows who is signed in
  refuses a vault whose `user_id` is not that user -- signed out, or another user signed in --
  with kind `identity_revoked`, distinct from `not_permitted` (the vault's own user refused one
  call). Convex, Postgres (and so GraphQL over it) refuse both of their old `not_permitted` cases
  this way now; IndexedDB and `localVaultDB` never do. Every storage verb's refusal passes through
  one policy (`src/refusal-policy.ts`) on its way out of the vault, whichever call made it,
  a background refresh's included; for `identity_revoked` it locks at once, as `lock()` does:
  the vaultKey dropped, the lease revoked (amended 2026-10-19: `lockSoon()`'s grace and the defeat
  of an unlock under way are gone, see "one kind of lock" below). It never deletes the vault or a box. `convexVaultDB`'s `ConvexClient`
  watch now calls `onChange` on a failed `watchVault` (as a `ConvexReactClient`'s watch already
  did), so an idle vault locks on a sign-out in another tab. **For review**: (1) the default is
  `'lock'`, but `Vault.make`'s `whenIdentityRevoked: 'stay'` lets a host keep the vault unlocked
  after a sign-out, as before; (2) the mismatched-user case is also `identity_revoked`, since a
  server cannot tell "the user changed" from "a host opened the wrong user's vault", and locking
  is the safe answer to both; (3) a vault opened before its backend's auth is ready meets
  `identity_revoked` and revokes its lease -- safe, but a host that races its auth
  makes its users retype the passphrase (the READMEs say to open only once signed in);
  (4) an adapter that says `identity_revoked` for a passing fault locks the vault needlessly --
  the `VaultDB` contract says to use `storage_unavailable` for those.
* 2026-10-16: **a damaged vault is said only as far as the vault can know it** (the Coach:
  "fine-grained error messages"). AES-GCM fails alike for a wrong key and for altered
  additional data or ciphertext, so a passphrase that opens no wayin is still
  `wrong_passphrase`, and a passkey's answer for its wayin's own salt that does not open it is
  still `wrong_passkey`, even when the vault props were altered in storage: each message now says the
  stored vault may be damaged, and claims no tampering. Told apart, each its own kind: vault props
  that fail their schema or names another scope (`damaged_vault`; amended 2026-10-21 (fault_kinds):
  `VaultDB` says `damaged_vault` itself, Zod's error as `cause`, no longer mapped by the vault from
  `corrupt_record`); a wayin
  whose salt its deriver could not have made (`damaged_wayin`); and a box that fails its
  schema, or will not open under the vault's vaultKey, or opens to no whisper (`damaged_box`)
  -- knowable because that vaultKey was proven by the wayin that gave it. **A damaged wayin
  is passed over, no longer refused for the whole vault**: the other slot's wayin opens as ever (no
  derivation is spent on the damaged one; until slots, the others in a list were tried), and
  `safebyok-react`'s `askPasskey` likewise offers only a passkey it can ask. Considered and
  refused: telling a wrong passphrase from an altered wayin by re-encrypting a held vaultKey
  under the derived key with the stored IV and comparing ciphertexts -- it works only against
  GCM's structure, needs the vaultKey's bytes, and is a construction of our own. Vault props that
  fails its checks cannot be deleted through a vault handle (`hello()` refuses it, and `del()`
  needs a handle); it is left in place, as every damaged remote record is, until the host calls
  `delDamagedVault` (the entry below).
* 2026-10-16: `postgresVaultDB`'s box limit is a best effort (VaultDB contract, lines 4.2 to
  4.5), not a guarantee: the insert counts the vault's boxes in a `count(*)` over its own
  statement's snapshot, with no lock and no counter, so writers racing for the last places under
  READ COMMITTED may each find room and all land, by at most one less than the number of racers.
  A client that bypasses the library can add boxes without bound, which makes the limit an
  alarm bell and a guard against a runaway loop, not an abuse quota: the host meters that, like
  its request rates, and the README offers a trigger for a host that wants a hard cap. This
  replaced the `box_count` column, its trigger and a `FOR UPDATE` row lock, reasoned about
  in `winboard/20261015-matters/thread-11-postgres_verdict.md`; what to check: that a refused
  write inserted nothing (the `WHERE` of one atomic statement), that no box lands in a vault
  but its own (the foreign key, re-read against the vault props stored now, whose violation
  `23503` is mapped to `stale_write`; amended 2026-10-21, C1: `vault_mismatch` for a box write), and that every box that landed stays readable and
  erasable. Above READ COMMITTED some races fail with `40001`, refused as `storage_unavailable`.
  The notify trigger is no longer installed by `VaultTablesSql`: a host opts in with
  `VaultNotifySql`, and without it nothing is pushed (the vault refreshes after its own writes).
  Not run against concurrent connections: the tests are on PGlite, one statement at a time.
* 2026-10-16 (revised the same day by refusals_and_catchup, below: a vault that may be newer is `newer_format`): **`delDamagedVault`, the one way to delete a vault without a handle** (the Coach:
  "yes"). `del()` deliberately needed no unlock ("owning the account is enough"; amended 2026-10-23 (thread 9, gating): it is now proven by the passphrase), but needs a
  handle the vault's own reading made; vault props that fail their checks gave none. The new call
  deletes a vault `hello()` refuses as `damaged_vault` and no other: it refuses (`bad_option`,
  nothing deleted) vault props that read back sound, so it cannot become a way round `del()`'s
  care, and it deletes through `VaultDB.delDamagedVault`, which reads the record as stored,
  takes its `vault_id`, and aims the adapter's `doDelVault` at that one vault, so a vault made
  anew meanwhile survives as `stale_write`. Like `del()` once did it needs no passphrase (amended 2026-10-23 (thread 9, gating): `del()` now needs one,
  so this call, open only to props that fail their checks, is the one delete from the client without it, and the line below that it widens nothing
  holds for a user who has the passphrase), and it is as
  strong as the backend's own authorization of who may delete that user's rows (the contract's
  5.4): a user can already delete their own vault by `del()`, so it widens nothing for them,
  and widens nothing for anyone else. It also forgets the lease, on this device only.
  **For review**: (1) the deletion's expectation is the `vault_id` read from a record that is, by
  definition, untrusted; it can only aim the deletion at the row it read, in the caller's own
  scope, so a forged `vault_id` in a damaged row deletes that row and nothing else; (2) `localVaultDB`
  and `idbVaultDB` now delete a whole vault on the `vault_id` alone (the contract's line 3.5 always
  said so), where they had also required a readable `unlock_epoch`, which kept exactly the
  damaged vaults from being deleted; box writes and `delBox` still need the epoch.
  **Newer is not damaged** (review of the above): vault props that fail this build's checks may be
  ones a *later* build writes and opens, and offering "delete" for it would delete, from a device
  on an old build, a vault every up-to-date device opens. So the hatch refuses (kind
  `damaged_vault`, a message to update the app, nothing deleted) a record with a `format` this
  build does not know (of any type), and deletes only what fails otherwise (until slots, it also
  refused a wayin `wayinkind` it did not know, or more wayins than `MaxUnlocks`; now `format` alone
  tells newer from damaged). **The rule this rests on, which the Coach
  has ruled (2026-10-16): any change to what a stored record may hold -- a field, a shape, or a
  range a check accepts -- bumps `format`**, so that an older build can tell newer from damaged. Where it cannot tell, it refuses: the hatch fails safe. Not routed through
  the vault's `#onStorageRefusal` (amended 2026-10-28 (heed_inline): formerly `RefusalPolicy.heed`): there is no handle to lock and no key in memory, so `whenIdentityRevoked`
  has nothing to act on, and the hatch's own last step is forgetting the lease.
  Amended 2026-10-22 (bank_provider): **`bank.delDamagedVault(draft)` / `tryDelDamagedVault` run it over the bank's own
  vaultDB and deviceDB** (the shared `delDamagedVaultIn(scope, vaultDB, deviceDB)`), with the same refusals; the bank's
  entry is let go only once the delete succeeds, and a sound vault still refuses `bad_option` and keeps its Vault object.
  React hosts reach it through `useBank()`; `VaultProvider`'s own `delDamagedVault` is gone.
  Amended 2026-10-24 (primitives sprint, thread 13, branch `20261024-bank_clears`; the Coach's ruling on the review of
  [#262](https://github.com/mrflip/safebyok/pull/262), which proposed refusing both calls a draft naming other stores than the
  held entry was born from, as `bank.ensureVault` does with `bad_option`; declined): **`bank.delDamagedVault(draft)` may be
  issued for a vault the bank does not report, and `bank.clearCachedVault(draft)` for a vault that is not there.** Nothing
  on the device gates `bank.delDamagedVault`, and it asks for no unlock or passphrase: storage decides, by the checks only it
  can make (`VaultDB.delDamagedVault` deletes props that fail their checks and still name their `vault_tok`, expecting that
  `vault_tok` with `gate_epoch` null; a sound vault, a novel one included, refuses `bad_option`; props too damaged to name a
  `vault_tok` refuse `damaged_vault`; an unknown format `newer_format`; a vault replaced meanwhile `stale_write`). A backend
  whose server validates what it reads (safebyok-graphql) refuses it as `damaged_vault` and keeps the record. The bank's
  entry for the scope is let go on success and on `stale_write`; any other refusal keeps it. `bank.clearCachedVault` touches
  only this device's store (`DeviceDB.tryDelDeviceRecord`, then `DeviceDB.tryDelLease`), calls no `VaultDB` verb, needs no unlock or
  passphrase, and refuses nothing for a vault the bank holds no entry for or storage does not hold. It rests on the device
  store being no stronger a boundary than the browser's own site data, which anyone at the device can clear; its effect
  (weakening the `vault_behind` check until the next birth, dropping the lease so the next open asks for the passphrase) is
  no more than that. It lets go the bank's entry once both erasures succeed; a device-store refusal keeps it. **For review**:
  a draft naming other stores acts on those stores and, for either call, lets go the held entry whichever stores it was born
  from. Letting a Vault object go erases nothing (the next ask births anew from storage, the ground truth), so no stores
  check is added. No code changed; the doc blocks, READMEs and tests say it. See also the bank entry (`useBank()`) above.
* 2026-10-16: **the checks tightened, and a forgotten bag made harmless.** Every default check,
  `AnyTextValidators` included, refuses text that is not well-formed Unicode (a lone surrogate); a host's own schema
  is untouched. A refusal by one of our checks now passes on that check's message, which quotes
  nothing; a host schema's issues are still never passed on. **A `VaultDB` verb handed no
  validators now admits any well-formed text** (`AnyTextValidators`), where it used to apply the
  defaults: a wrapper that forgets to forward the vault's bag can no longer refuse a well-formed
  name the vault's own checks passed. The vault passes its bag to every verb (a test spies each
  one); it had left it off `putVaultProps`, so a host with a wider `userId` check could not change
  a passphrase. Before the change, a server calling the verbs bare got the default checks; it now
  gets text-only checks, which is what the shipped server recipes already passed. The same holds
  for `delDamagedVault` and its verb. A `damaged_box` refusal no longer quotes the boxlabel,
  as `absent_box` already did not.
* 2026-10-16: **a foreign error that may quote stays behind.** `HostErrorSanitizer.refusalFor`
  (`src/host-error-sanitizer.ts`, exported as `HostErrorSanitizer`) is the one place that decides what of a foreign
  error rides along on the refusal thrown in its place: today, nothing -- no `cause`, no text, no
  property. Two callers: a host's schema that throws (`bad_option`, as since #95), and
  `convexVaultDB`, which now throws every Convex failure that is not one of safebyok's own
  refusals as `storage_unavailable` carrying nothing of Convex's error. That error is a plain
  `Error` whose text, on a dev deployment, quotes the call's arguments (scope, names, sidecars,
  ciphertext; never plaintext or keys), and the client cannot tell a validator's refusal from any
  other server error but by its text, so all of them are dropped. The cost is debugging: the
  deployment's logs keep the full error. The other adapters still carry their client's error as
  `cause`, as above.
* 2026-10-16; 2026-10-19 (slots): **`validators.wayinlabel` is gone**, with the `wayinlabel` it checked. It
  was a sixth slot that checked the label of each wayin a host added, `Label` by default, refused as
  `bad_label` without quoting it, and only there: a stored wayin's `wayinlabel` was read as plain text,
  since refusing it on read would have made the vault props `corrupt_record` and locked the user out of
  their own vault. Wayins no longer carry a label, so no name enters the vault through a way in.
* 2026-10-16: **ckeys are joined on `^`, and a name holding it is refused** (push_to_100_a, thread
  1). The key-value stores (`localVaultDB`, `idbVaultDB`, `idbDeviceDB`, `memoryDeviceDB`) file
  rows under `kind^applabel^user_id^vaultlabel[^boxlabel]` (`Ckeys`), replacing the JSON-tuple
  ckeys of the entry above. The join is injective only because no part holds `^`, so that is
  enforced twice and cannot be turned off: `^` is in the name floor (`NameFloor`), which every
  `VaultDB` verb, every record schema and the vault's entry hold every name to, whatever the
  host's validators and whatever the store; and `Ckeys` itself refuses one as it composes, which
  also guards the device shelves, which have no base class. Were either missing, `a^b` + `c` and
  `a` + `b^c` would share a ckey: one user's box under another's scope. The delimiter is fixed:
  no host sets another (the Coach's ruling), and every store refuses `^` alike, so a host
  never meets a refusal from one store (the browser's device shelf, say) that its vault store
  never raised. A hash was not chosen:
  it hides nothing (each name is plaintext in the row, and an indexed column in Convex and
  Postgres) and loses the name of a damaged row, which the listing needs to offer `delBox()`. Rows
  under the JSON ckeys read as absent; the device shelf sweeps them as strays.
  (Amended 2026-10-26 (scopepath, branch `20261026-scopepath`): `Ckeys` is now `Scopepath` (`src/scopepath.ts`), and the stored strings are
  unchanged. Each maker parses its whole scope with the `bad_scope` validators the public verbs use (label and `user_id` checks, which
  already forbid `^`), where `Ckeys` refused only a name holding `^`; so the one-row-one-address guarantee rests on the name checks,
  run again at the maker. Each inverse (`bankScope`, `vaultScope`, `boxscope`) and kind test (`isLease`, `isDevice`, `isBox`) is a full
  parse of the scopepath (kind, count of parts, every name's check), never a prefix test, and a kind test answers false rather than
  throwing. `withinVaultScopepathPred`/`withinVaultScopepathPrefix` stay prefix tests, the prefix ending in the delimiter so `main` never
  matches `main2`'s rows; a vault's deletion erases every row under it, a malformed one too. A listing (`localVaultDB`, `idbVaultDB`)
  passes over a row under the vault's prefix that `isBox` rejects rather than failing the read. `idbDeviceDB`'s sweep of rows it did not
  file now also deletes, unread, a lease or device record filed under a malformed scopepath (`lease^acme^u1^Main`), which no read could
  reach and so no lock could revoke. A stored record whose name fails its check refuses as that site's own kind, never the misuse kind
  `bad_scope`: `damaged_vault` (cause `bad_record`) for vault props, `damaged_box` for a box, `corrupt_record` for an adapter's answer to
  a write or a lease handed to `Lease.make`, and a device record reads as none.)
* 2026-10-16: **a floor beneath every name, and the host's validators at entry only**
  (thread 1). `NameFloor` (well-formed Unicode, NFC, no control character, 1 KiB a name) now
  runs beneath whatever schema a host passes, at the vault's entry, in every `VaultDB` verb, and
  in every record schema, so a stored name below it reads back as damaged and never reaches
  `snapshot.boxes` unchecked (a row stored under a name below it is not listed at all). A
  box's sidecar has no floor of its own: it is the host's, checked by the host. This bounds what storage can put in front
  of a host's UI whatever its validators: no control characters, no 1 MB label. The host's
  `validators`, by contrast, now run only where a name enters the vault (`Vault.make`, `putBox`) and never on a record read back: a box stored under a name
  they refuse lists, reads and deletes as sound (as a wayin's label did, until slots removed it). They are an
  alarm for the host's own use, not a promise about storage, which a server serving several
  clients cannot keep. `VaultDB` verbs no longer take a validators bag at all, so no server or
  wrapper can be handed the wrong one. Each adapter declares `maxNameBytes` (Postgres: 640, so a
  box's four-name primary key fits a btree entry) and the base class refuses a longer name.
  Amended 2026-10-26 (validator, [#273](https://github.com/mrflip/safebyok/pull/273)): the host's `validators` option is gone
  (`Bank.make`, `BankProvider`), with `safebyok/validators`, `NameFloor`, `DefaultValidators`, `AnyTextValidators` and
  `checkValidators`; this supersedes what the 2026-10-15 and 2026-10-16 entries say of a host's checks, which describe the code
  of their dates. The name rules are the package's own and hold at every layer: at a vault's entry (`Bank.make`'s applabel,
  `bank.ensureVault`'s scope, the boxlabel of `putBox`, `getBox`, `getWhisper`, `useWhisper` and `delBox`), in every `VaultDB`
  verb (so server side too: the Convex client, the Postgres route and the GraphQL resolvers go through the same verbs), and in
  every record read back (vault props, box, lease, device record, tombstone). A label (applabel, vaultlabel, boxlabel) is
  `^(?!.*__)[a-z][a-z0-9_]*[a-z0-9]$`, 2 to 40 characters. A user_id is 1 to 100 ASCII characters from `[A-Za-z0-9_.~:@+|%-]`,
  never dots alone (`..` was accepted before and is refused now; `~` and `%` are new, for percent-encoding per RFC 3986). Each
  check the floor made (no `^`, no control character, well-formed NFC text, at most 1 KiB) is implied by these, so none was
  removed; they tightened. `maxNameBytes` still holds per adapter. A stored record holding a name outside the rules reads as
  damaged, and a box row stored under such a name (possible before, under a host's wider validators) is skipped from listings
  and unreachable by any verb; `vault.del()` or `delDamagedVault` still removes it. The refusal kind for a name that fails its
  check is `bad_scope`, which replaces `bad_label` (the earlier entries' `bad_label` is this kind, by its old name).
* 2026-10-16; 2026-10-18; 2026-10-19: **a box's sidecar is any JSON, bound; its whisper's codec
  and schema version are reserved, bound too** (push_to_100_a, thread 2; G023, G025, G040). Amended 2026-11-12 (sidecar_unsealed, branch `20261111-pushto100`; a Coach's ruling): **the sidecar is no longer bound.** The box's stamp (`boxStampOf`, `models/box.ts`) is every sparse field of the box record alone (scope, `fmt`, `am`, `vault_tok`, `box_tok`, `revision_tok`, `revision_seq`, `registered_at`, `written_at`, `whisper_codec`, `whisper_schema_version`), so neither `box_key_wrapped` nor `whisper_ciphered` binds the sidecar as additional data. Storage, or anyone who can write it, can change a sidecar, or swap one between boxes or revisions, and the whisper still opens; the snapshot shows the sidecar as stored, unauthenticated, before and after unsealing. The documented guidance to hosts: a field that must be server-readable and authenticated is kept in both the whisper and the sidecar, and the host compares the two after unsealing. A box sealed with the sidecar bound no longer opens (`damaged_whisper`); until 1.0.0 there is no migration. The sentences below that say the sidecar is bound, swapped sidecars are refused, or the snapshot shows it unverified only until the box is opened, describe what was written before this amendment. Amended 2026-10-21 (trust_lines): the sidecar
  is stored as the JSON value itself, in the field `sidecar` (once the text `sidecar_json`), box
  format `safebyok-box-v8`: Postgres `jsonb NOT NULL DEFAULT '{}'`, Convex a record, GraphQL a non-null
  `SafebyokSidecar`; always a JSON object (`{}` for none), and `putBox` refuses any other as `bad_option`
  (third round: it was any JSON value, `jsonb` nullable and Convex `v.any()`). The box ctx binds `stableJsonify(sidecar)` (keys sorted; amended 2026-11-12 (sidecar_unsealed): it no longer does), computed at seal and at open, so a
  backend that normalizes JSON does not break opening; the sentences below on the stored text kept
  byte for byte, on Postgres `text` and never `jsonb`, and on the record being its own stable
  re-serialization no longer hold. There is no validator for Postgres's limits: a sidecar Postgres
  refuses (`\u0000`, say) surfaces as `storage_unavailable` with Postgres's error as cause. A stored sidecar
  nested too deep for the schema check fails its call as `unexpected_error`, not as a damaged box: no check
  of nesting depth is made, and availability against a hostile backend is not defended. The
  box (`safebyok-box-v6`) holds `sidecar_json`, the host's sidecar as stable-serialized JSON
  text, always written (`{}` when the host gave none, so an absent sidecar and an empty one are one
  record and one ctx), and `whisper_codec` (`json_v1`) and `whisper_schema_version` (`1`).
  All three join the header both of the box's encryptions bind (amended 2026-11-12 (sidecar_unsealed): all but the sidecar), so a sidecar swapped between
  boxes, emptied, or merely respaced in storage makes `getBox()` refuse it (`damaged_box`);
  the bound value is the stored text itself, never a re-serialization, so a store must keep it
  byte for byte (Postgres keeps it as `text`, never `jsonb`). The record's check also requires
  that text to be its own stable re-serialization, inside a try: a sidecar respaced, reordered, or
  nested too deep to serialize (which once overflowed the stack in the snapshot's comparison and
  stopped the vault opening with a bare `RangeError`; amended 2026-10-21 (trust_lines): the depth check is removed, and a sidecar too deep for the schema check fails its call as `unexpected_error`) lists as damaged and reads as
  `damaged_box`, so one bad record never hides the rest. A `putBox()` carries the stored
  sidecar and `registered_at` forward only from a record that deciphers: over one that will not, its
  sidecar becomes `{}` unless one is given, and its `registered_at` is now, so a sidecar planted in
  storage is never sealed into a fresh revision that reads clean (found in review; amended 2026-11-12 (sidecar_unsealed): the sidecar is unauthenticated whether or not the old record deciphers). What the sidecar reveals: everything in
  it, in the clear, to anyone who reads storage, and its size; the vault never interprets it,
  checks only that it is a JSON object (amended 2026-10-21 (trust_lines), third round: once any JSON), and the snapshot shows it unverified until the box is opened, as
  every visible field is (amended 2026-11-12 (sidecar_unsealed): it stays unverified after the box is opened). Its size is capped only with the whisper's (`maxWhisperBytes` counts
  both), so a host cannot put a sidecar of megabytes in front of the listing through the vault.
  Reserving the codec fields now means a later codec (padding, G026) or a whisper shape version
  changes no bound field set and re-encrypts nothing. Two ctx fixes ride along: the box's
  format is bound once, as the leading tag (it was also in the header), and `cipherCtx`
  refuses a record part holding a field set to `undefined` (`bad_option`) instead of dropping it
  as JSON would, so a field gone missing by mistake can never bind as if it were absent. The
  sidecar has no control-character floor of its own (G177): it is the host's, and a host
  that shows it checks what it shows. 2026-10-18 (branch `20261018-sidecar`, thread 5 of sprint
  reform): the host's field, first the box's "note" and then its "public bag", was renamed the
  "sidecar", `public_json` became `sidecar_json`, and the format
  tag moved from `safebyok-lockbox-v4` to `safebyok-lockbox-v5`. Both of a box's encryptions
  (the boxKey wrap and the whisper cipher) bind a context (`boxCtx`) of the format tag, the
  vault's scope and `vault_id`, the purpose string, and the whole stored header as key-sorted JSON,
  so those bytes follow the renamed field and the v5 tag, and the header now spells `sidecar_json`
  after `revision_id` rather than after `boxlabel`. The construction is unchanged: same parts,
  same order, same purpose strings, the sidecar in the header where `public_json` was. A v4 box
  lists as damaged and reads as `damaged_box` on every adapter that reads it (a Convex
  deployment refuses the new component schema until its tables are cleared), with no migration,
  so no old ciphertext has to open under the new bytes. Also 2026-10-18 (branch
  `20261018-vaultprops`): the box's stored field `revision_id` is renamed `revision_tok` (a
  `_tok` names a value that changes on every write), and `boxCtx` follows it, so the field name in
  the bound header changes; the construction is unchanged, the same parts in the same order, and
  `revision_tok` sorts where `revision_id` did. It rides the format bump to `safebyok-lockbox-v5`
  already in this release, so there is no second bump, and a box in an older format lists as
  damaged, as before, with no migration. The wayin's and the lease's contexts bind no field the
  rename touches, so their bytes do not move. `tests/ctx-bytes.test.ts` pins the box's bytes. 2026-10-19 (branch 20261019-rename_pass, on
  [PR #193](https://github.com/mrflip/safebyok/pull/193)): the box record's format tag, which leads its ctx, moved
  from `safebyok-lockbox-v5` to `safebyok-box-v6`, and the purpose string that binds a wrapped boxKey
  moved from `lockbox_key_wrapped` to `box_key_wrapped`. Both are still distinct from every other format
  tag and purpose string. A box stored under the old names fails schema validation before any
  decryption is tried, and is listed as damaged. Amended 2026-10-22 (box_seal, branch `20261022-box_seal`, stacked on
  #254): **the box ctx's rule is named, "we sign all immutable fields" (the Coach).** Both of a box's encryptions
  (`box_key_wrapped` under the vaultKey, `whisper_ciphered` under the boxKey) are bound, as additional data, to every
  field of a box that never changes once first stored (the vault's scope and `vault_tok`, the boxlabel,
  `registered_at`, the format, codec and schema version) and to every other visible field of the revision
  (`revision_tok`, sidecar, `written_at`; amended 2026-11-12 (sidecar_unsealed): not the sidecar). The ctx bytes are unchanged (`lease.ts` `#boxCtxOf` via `cipherCtx`) (amended 2026-10-26 (cipher_ctx): see the entry of that date); only
  the doc blocks in `box.ts` now state the rule, and a later thread (8) applies it to wayins. The box's stamp (scope,
  `vault_tok`, `vault_epoch`, `gate_epoch`, as the vault stood when the box was read or sealed) is no part of the
  record and is not authenticated; it is non-enumerable on the Box object and read only for the vault's consistency
  demand.
* 2026-10-16 (locks_and_expiry); 2026-10-19 (20261019-softlock_gone): **the lease has a hard edge, and a timer.** The
  threshold is the truth: every call that starts work checks `askPassphraseAt` against the host's
  clock, and past it throws `vault_locked`. A `setTimeout` enforces it: armed at each take-up of a
  key (an unlock, a lease at open, a change to the wayins), it rings at
  `askPassphraseAt`, the one timer, and drops the vaultKey with no call made (amended 2026-10-19:
  it once rang at `askPassphraseAt` to close the gate, and again 60 s later, the grace work in hand
  got, to drop the key; the minute is gone). Every look at the key
  (`checkUnlocked`, and the second look of work in hand) also drops it once that shut time has
  passed by the clock, so a timer that runs late, on a device asleep, is not depended on. (Amended 2026-10-21 (trust_lines): an
  opened `Lease` also holds this edge itself: past its `ask_passphrase_at` by `vault.now()`, it
  refuses `wrapBoxKey` and `unwrapBoxKey` as `vault_locked`.) (Amended 2026-10-19:
  `lockSoon()`, which took the lesser of its grace and what the lease had left, is gone; a key
  past `askPassphraseAt` whose timer ran late is dropped at the next call that looks.) To make one timer always reach,
  `leaseHours` is now at most 588 hours (24.5 days; 588 h + 60 s is under
  `setTimeout`'s 2^31 - 1 ms) or `Infinity`, which arms no timer; a finite number past 588 is
  refused (`bad_option`), where it used to be clamped to "forever" -- a host that meant "very
  long" now says `Infinity` and means it. The timer is `unref`'d where the platform has it
  (Node, Bun), so an open vault never holds a process alive; that costs nothing, since a process
  that exits drops the key with it. **The lease renews only on a typed passphrase that proves**
  (the Coach, 2026-10-16: "if I type in a password for any reason and prove I am mrflip, ... no
  need to type that password again for seven days"): `unlock()`, `putWayin()`, and any
  change to the wayins, each proved by the passphrase. An `unlock()` by passkey also sets it, as it did.
  Amended 2026-10-19 (slots): since only the passphrase proves a change, every change starts the lease
  again from now; before, a passkey-proven change on an unlocked vault kept the deadline already in force.
  Reads, stores, deletions and refreshes never move it.
  One place decides (`#deadlineFromNow` in `vault.ts`; once `deadlineFor(proof, call)`; amended 2026-10-21 (b_simplify): `#deadlineFromNow` is removed, and the one place is now `Lease.grant`, which every proof's grant passes through (`#grantLease` calls it), the vault arming its expiry from the lease's `ask_passphrase_at`; nothing else, a read, a store or a refresh, moves the deadline, as before), so a new kind of proof cannot slip past it.
  Expiry was a soft lock (the strawman's two locks); amended 2026-10-19: there is one kind of
  lock, which drops the key at once, and no lock, expiry included, defeats an `unlock()` or
  `putWayin()` under way (see "one kind of lock" below). (The question G530 asked, whether a passkey's proof should only keep the
  deadline, no longer arises: no passkey proves a change.)
  Amended 2026-10-22 (bank): **the expiry timer reads no clock.** `#armExpiry` (`packages/safebyok/src/vault.ts`)
  drops the lease at its deadline and reckons the snapshot at that deadline, never reading the host's clock, so a
  clock that throws cannot throw out of the timer and leave the snapshot showing unlocked after the key was dropped.
* 2026-10-16 (locks_and_expiry; revised the same day by refusals_and_catchup, below: `lockSoon()` raises nothing, and the generation outlives a `del()`; 2026-10-19, 20261019-softlock_gone: **the lock generation, `DeviceDB.putLease`'s expectation and this versioned forget are gone**, a lock reaches no unlock under way, and what follows describes what stood until then): **a lock reaches every tab's unlock under way: the versioned
  forget.** The device mark gains `lock_generation` (format `safebyok-mark-v2` then; today's tag is `safebyok-mark-v3`). Every lock that
  revokes the lease -- `lock()`, `lockSoon()`, a sign-out's lock, `del()`'s --
  raises it before forgetting the record. An unlock (or a change to the wayins) reads it as it
  starts, and `DeviceDB.putLease(lease, expected)` writes the lease only while
  the stored mark is still at that generation, comparing and writing in one step (one IndexedDB
  transaction in `idbDeviceDB`), else refusing `stale_write`, which the vault takes as "a lock
  won": it takes nothing up and throws `vault_locked`. A record written before the raise is
  forgotten by the lock's own forget, which follows it. `putMark` never lowers the generation (the
  higher of the mark written and the mark replaced is kept, in the same step), so a mark written
  from an older read -- a rollback mark raised by another tab -- cannot undo a lock. Limits: a
  host's own `DeviceDB` that ignores the expectation is back to per-handle locking (the
  `describeDeviceDB` battery checks it); a lock on a device with no mark for the vault (one that
  never read it, or whose mark would not read) has nothing to raise; and `del()` forgets the
  mark, so its generation starts again from 0, and an unlock under way in another tab that began
  at 0 may write a record of the deleted vault, which opens nothing and is forgotten at the next
  open of a vault under the scope. `close()` is no lock: it forgets nothing, raises nothing, and a
  record an unlock under way wrote before the close stays (G126). The undoing forget of a losing
  unlock now runs only for a lock in its own handle (which may have forgotten before the record
  landed); a record of vault props no longer the stored ones is left, since its wrap is bound to that
  vault props' `vault_id` and `unlock_epoch` and opens nothing. **For review**: a mark written before
  this reads as none (the format moved), so on its first open after upgrading a device restarts
  its rollback check from the copy storage holds then, once; before 1.0 that is the stated cost
  of a format change.
* 2026-10-16 (refusals_and_catchup; the Coach: "lockSoon is a soft lock"); 2026-10-19
  (20261019-softlock_gone, on PR #189): **one kind of lock, and nothing decides who wins when a
  lock lands with work in flight; formerly two locks, hard and soft.** The soft lock is gone:
  `lockSoon()` and its grace no longer exist, nor the minute past `askPassphraseAt` during which
  work in hand kept the vaultKey. There is one kind of lock, and it drops the key at once; the
  lease's expiry is one timer at `askPassphraseAt` that drops the key, and a key past its deadline
  whose timer ran late is dropped at the next call that looks. The three in-handle lock counters
  (`shutsSoFar`, `hardLocksSoFar`, `revokesSoFar`) and the device mark's `lock_generation` (with
  `DeviceDB.putLease`'s expectation) are gone: they decided who wins when a lock lands while
  something is in flight, and now nothing decides; last writer wins. So a `lock()` landing during
  an unlock (this tab or another tab on the device) no longer stops it: the unlock finishes, the
  vault ends unlocked, and a lease is written. A `lock()` landing while `hello()` takes up the
  lease is the exception (corrected 2026-10-19, 20261019-fields_and_make, PR #197): any key change
  landing then aborts the take-up, which installs nothing (see the `make_hello` entry). A lease that a lock
  failed to forget (the device database threw) is taken up by the next `hello()` that reads afresh on
  the same handle, not only at the next page load. A `getBox()` or `useBox()` still hands back
  nothing if no key is in hand when storage answers or when the whisper has been deciphered, unless
  another unlock put a key back in hand meanwhile. An unlock still takes nothing up when the handle
  has closed or the vault props it proved against are no longer the stored ones (deleted, remade, wayins changed).
  **For review**: the Coach's ruling is that these are accepted as user annoyances until the store
  reform is done; a policy is owed before 1.0, recorded in TODO.md under *Lock timing vs. work in
  flight* with seven scenarios. The device mark (format now `safebyok-mark-v4`) holds only the seen vault (rollback
  detection), never null, and `del()` forgets it rather than writing a blank one; a
  `safebyok-mark-v3` record reads as no mark, so the device re-checks the vault from what storage
  holds now. What stood until 2026-10-19: `lock()`, `del()` and a lock for untrusted storage are hard: the key goes at once,
  the device mark's lock generation rises, an unlock or change under way anywhere on the device
  takes nothing up, and a `getBox()` or `useBox()` under way refuses `vault_locked` after its last
  await, dropping the whisper it deciphered (one monotonic compare of the handle's shut count,
  which can only turn a success into a refusal). `lockSoon()` and expiry are soft: the door closes
  at once and the lease is revoked (by `lockSoon()`) or has expired, but work in hand finishes -- an unlock or change
  under way, in any tab, completes and leaves the vault unlocked -- and the generation is not
  raised. **For review**: a soft lock no longer stops another tab's unlock; a host wanting that
  calls `lock()`.
* 2026-10-16 (refusals_and_catchup; the Coach on G119 and G516): **one rule for storage the vault
  cannot trust.** `identity_revoked` and `rolled_back` both lock the vault at once (amended 2026-10-19: once called hard, before there was one kind of lock), wherever they are
  met -- a call, a catch-up, a background refresh, the open itself (which revokes the lease) -- decided in `refusal-policy.ts`'s `decide`, with no host option: `whenIdentityRevoked`
  and its `'stay'` are gone. An adapter that says `identity_revoked` for a passing fault breaks
  VAULTDB.md 5.5. After a deliberate restore, the README's `delMark` recipe stays the only way
  out (G513): no verb puts forgetting the newer copy one call away. **For review**: a storage
  replica that briefly serves an older copy now makes every device that saw the newer one ask for
  the passphrase again.
  Amended 2026-10-22 (bank): **a birth refused for storage the device cannot trust forgets the lease.** When
  `bank.ensureVault`'s birth is refused `identity_revoked` (signed out of the backend) or `vault_behind` (storage
  serves an older copy than this device's record), the two refusals `RefusalPolicy.decide` maps to `lock`,
  `Bank.#bear` (`packages/safebyok/src/bank.ts`) forgets this device's lease for the scope (`deviceDB.tryDelLease`), as a
  refused open did before the bank; a device database that will not forget it is a logger warning, the refusal still
  thrown. A birth never forgets a lease it judges unfit (another life's, or ended): that one is left where it lies,
  as it may be another tab's.
* 2026-10-16 (refusals_and_catchup); 2026-10-19 (20261019-softlock_gone: **the generation is gone, and `del()` forgets the mark again; the mark, now `safebyok-mark-v4`, holds only the seen vault, never null**; the rest describes what stood until then): **the lock generation outlives `del()`, and a lock with
  no mark still counts.** The device mark (then `safebyok-mark-v3`) holds what it has `seen` of the
  scope's vault, or null; `del()` writes it with nothing seen at its raised generation, rather
  than forgetting it, and a lock on a scope with no readable mark writes one at generation 1. So an
  unlock under way elsewhere at generation 0 loses to a `del()`, and a vault-creating first unlock
  loses to another tab's lock. `delMark` (the restore recipe, `delDamagedVault`) still resets
  the generation; neither runs with a handle that could be unlocking that vault.
* 2026-10-16 (refusals_and_catchup): **one catch-up before a kind is named.** A write storage
  refuses as stale, or a box that will not open, gets one refresh before the vault names it: a
  vault deleted and made anew, or its wayins changed, elsewhere relocks the device (P4: never on
  no evidence), so a successor vault's box reads as `vault_locked`, not `damaged_box`. Amended
  2026-10-21 (fault_kinds): a box that will not open under the lease in hand is `damaged_box` at
  once, with no re-read first, its message saying to read again with `hello({ staleMinutes: 0 })` in
  case the vault was made anew on another device; such a vault shows first as `damaged_box`, then
  relocks on a fresh `hello()`. The catch-up after a `stale_write` write is unchanged (amended 2026-10-22 (primitives sprint, thread 5 (demand)): it
  is gone; a write storage refuses as stale is refused as it came and reads nothing after it, and a call racing a
  deleted or remade vault refuses `vault_gone` or `vault_remade`, see the entry on demands). A
  catch-up that fails is thrown as `stale_write` with the failure as cause, never retried blind,
  and the snapshot says `syncing: false`. Refreshes are serialized per handle (one in flight, one
  queued), so two reads never interleave their snapshot updates. None retries: `putBox()`, a change
  to the wayins, `delBox()` and `del()` each refuse once (amended 2026-10-18: this said only `putBox()` retries, until [#160](https://github.com/mrflip/safebyok/pull/160) removed that retry; see the 2026-10-15; 2026-10-18 entry above). There is no conflict hook: a deletion wins.
* 2026-10-16 (refusals_and_catchup, G498): **a damaged box is replaced in one conditional
  write.** The listing keeps a damaged record's `revision_tok` when it holds one as text, and
  `putBox()` writes over that revision under contract line 3.3, so a sound box another device
  wrote meanwhile refuses the write and is never deleted, and the refusal is thrown as `stale_write`
  after one catch-up (amended 2026-10-18: the store once retried over it, last writer wins, until [#160](https://github.com/mrflip/safebyok/pull/160) removed the retry). The revision is untrusted text used only as an expectation storage compares. Only
  a record naming no revision is deleted first, which leaves a gap P6 accepts (amended 2026-10-19,
  20261019-no_clear: the delete-first is gone; `putBox()` refuses a damaged box naming no
  revision as `damaged_box`, writing nothing, and the gap with it). A box under a
  vaultKey epoch other than the vault props' lists as damaged from its epoch alone (G063; amended
  2026-10-21: it once also named a prior vaultKey's epoch, which the vault no longer keeps; amended
  2026-10-21 (trust_lines): no longer, there being no epoch; a box sealed under another `vault_id` is
  refused `vault_locked` when opened with a lease of this vault);
  the listing still never opens ciphertext (G121).
* 2026-10-16 (refusals_and_catchup): **`Vault.make` takes only a `VaultDB`** (G122): a duck-typed
  object would skip the base class's checks of every record and expectation. `instanceof` holds
  within one copy of the package, as `VaultError`'s does; the peer dependency keeps it one. And a
  vault a newer safebyok may have written is `newer_format`, never `damaged_vault`, so no UI
  offers to delete it (G120).
* 2026-10-16 (epoch_expectation, G065, G138): **every in-tree adapter now compares the
  `vault_key_epoch` expectation** (line 3.8; amended 2026-10-21 (trust_lines): removed, see the entry on the
  expectation), and the battery holds every adapter to it, with no
  opt-out (`describeVaultDB` no longer takes `comparesVaultKeyEpoch`). IndexedDB compares in the
  write's transaction; the Convex component in `putBox`'s mutation; Postgres in the write's one
  statement, reading the vault props row `FOR SHARE` -- without the lock, READ COMMITTED would compare
  the epoch in the statement's snapshot, and a change to the vault props committed after it would go
  unseen (amended 2026-10-21: a `del()` and remake that moves `vault_id`, or a change to the ways in,
  `putWayin` or `delWayin`, that moves `unlock_epoch`; `vault_key_epoch` itself is 1 for every
  vault today, no rotation being built); GraphQL
  passes the expectation whole to the VaultDB it serves. So "no look before writing" (G138) holds:
  storage alone refuses a stale vaultKey's write, atomically. The `FOR SHARE` lock is new: vault props
  update now waits for box writes in flight, and the README's hard-cap trigger takes a
  per-vault advisory lock rather than `FOR UPDATE` on the vault props, which would deadlock two writers
  each holding the shared lock. The real-Postgres race that proves the lock waits on thread 11's
  container suite (amended 2026-10-21 (store_rulings, #217): a Postgres box write now also locks the box
  stored under its boxlabel `FOR UPDATE` after the vault row `FOR SHARE`, the same order as a vault
  deletion, vault row first; see the 2026-10-19 (returning) entry). The 2026-10-16 entry above that says IndexedDB, Convex and Postgres "do not yet"
  is superseded.
* 2026-10-16 (epoch_expectation, the Coach's ruling on thread 4's review); 2026-10-19 (20261019-softlock_gone: **the counts are gone**: a `getBox()` or `useBox()` hands back nothing if no key is in hand when storage answers or when the whisper has been deciphered, unless another unlock put a key back in hand meanwhile; the rest describes what stood until then): **`close()` and a key
  outlived by a refresh are hard locks for a read in flight.** A `getBox()` or `useBox()` notes a
  per-handle count of hard locks when it starts (every shut, a `close()`, a refresh that drops the
  key because the wayins changed or the vault went) and hands back nothing if it moved meanwhile:
  the deciphered whisper is dropped, never returned. It is a separate count from the one unlocks
  race against, so a refresh an `unlock()` makes for itself does not defeat that unlock. Not hard
  locks, by design: a `lockSoon()` grace running out, and a clock that cannot be read.
* 2026-10-16 (secure_floor, G032); 2026-10-19: **an all-zero passphraseKey is refused.** `passphraseKeyOf`
  (`wayin.ts`; since 2026-10-19, #201, `proof.ts`), the one place the core receives any key deriver's output, refuses 32 zero
  bytes as `bad_option`, at create, unlock and every change to the wayins alike. No derivation
  makes them; a host deriver that kept its output and handed back bytes since wiped would, and
  the vault would seal under a key anyone can rebuild. The check reads every byte, OR-ing them
  together as libsodium's `sodium_is_zero` does, with no early exit; no JavaScript engine promises
  constant time, but nothing in it branches on a byte: only the verdict steers what follows, and
  the refusal of an all-zero output tells that anyway. No dependency offers the check, and `@noble/ciphers`' `equalBytes` would be a new one for one line.
* 2026-10-16 (secure_floor): **`Vault.make` refuses an insecure context** (`isSecureContext ===
  false`) first of all, as `insecure_context` (misuse): a browser withholds WebCrypto from plain
  http, which otherwise failed later as a `TypeError` with no kind. A runtime with no notion of
  one (Node, Bun, React Native: the global is absent) passes.
* 2026-10-16 (secure_floor): **a new passphrase must pass `strengthChecker`** before any key
  derivation: the one a vault is created with, and each one `putWayin`
  sets; never at `unlock`, so no user is locked out of a stored vault by a test made
  stricter later. The core sets no floor of its own, and amended 2026-10-21 there is no core default
  of 12 code points: a vault made with no `strengthChecker` has `UnchosenStrengthChecker` (amended 2026-10-21 (wayin_rules): now `DefaultStrengthChecker`), which
  refuses every passphrase. The floor is the browser entry's `zxcvbnStrengthChecker`
  (`browserOpts()`), NIST SP 800-63B's length and no composition rules, at 12 code points
  (`MinPassphraseChars`, the Coach's floor; SP 800-63B rev. 4 asks 15 of a password that is the only
  factor, which a vault passphrase is). The refusal's message is the host test's own reason, a host
  string: the doc tells hosts never to quote the passphrase in it, and the core cannot check.
  `safebyok/browser` offers `zxcvbnStrengthChecker` on `@zxcvbn-ts/core` and
  `@zxcvbn-ts/language-common` (runtime dependencies at the Coach's yes): the length floor, then a
  zxcvbn score of at least 3, which is its blocklist of common passwords (NIST's other ask) and its
  pattern matchers. It keeps nothing of a passphrase between calls.
* 2026-10-16; 2026-10-19: **a key deriver's bytes are zeroed once imported.** `passphraseKeyOf`
  (`src/wayin.ts`; since 2026-10-19, #201, in `src/proof.ts`, called by `PassphraseProof.wayinKeyFor`, logic unchanged) `fill(0)`s the 32 bytes a `KeyDeriver` hands back as soon as
  `importWrappingKeyBytes` has made the non-extractable passphraseKey of them, whether or not the
  import succeeded, on every path that derives (sealing, and an unlock);
  a result of another length than 32, refused (`bad_option`), is zeroed likewise.
  Best effort, as it is in any JavaScript crypto: the deriver's own working memory (hash-wasm's
  and `@noble/hashes`' internals), the engine's copies and the passphrase string are not reached.
  The bytes are the vault's the moment they are returned, so a deriver that returns a buffer it
  keeps (a cache, a constant) would see it zeroed under it; the `KeyDeriver` doc and the README
  say to hand back a fresh array. A result over a `SharedArrayBuffer` is refused (`bad_option`)
  before it is touched: another thread could read it, and WebCrypto will not import it.
  Amended 2026-10-23 (proving_gate): the zeroing is in `src/proving.ts` (`passphraseKeyOf`, as before), and
  `PasskeyProving.seal` likewise zeroes the answer's PRF bytes (`prfBytes.fill(0)`) in a `finally` once the HKDF key is
  imported, whatever happens, so a `PasskeyAnswer` works once and a host must ask the passkey afresh for each call.
  Review amendment 2026-10-23 (proving_gate): an all-zero `PasskeyAnswer` is refused `bad_option` by `checkedPasskeyAnswer` (amended 2026-10-27 (validator_ducks): now `passkeyAnswer.parse` (amended 2026-10-28 (validator_names): `passkeyAnswerShape.parse` when this was written), `src/shapes/vault.ts`; its `prfBytes` check is by tag, a shared `bytes` kit maker, so bytes from another realm such as an iframe or jsdom are accepted, as the lease's bytes already were; the all-zero refusal is unchanged) before any seal, so an answer reused after `PasskeyProving.seal` zeroed it can never seal a wayin under HKDF over 32 zero bytes (a key anyone could rebuild from the public ctx); it is the same zero check `passphraseKeyOf` already makes on derived bytes.
  Amended 2026-10-28 (activity_mount, PR [#350](https://github.com/mrflip/safebyok/pull/350); the Coach asked for both fixes): (1) `src/gating.ts`: a gating's attempt now spends the `PasskeyAnswer` it is handed (`spendAnswer`; the `answerOf` argument to `attemptOf` in `#gatingOf`), zeroing `prfBytes` on every outcome except a refusal the user can correct (`correctableKindVals`). Before, only `PasskeyProving.seal` zeroed them, so an attempt refused before the seal left them as they were: the gating already over (`gating_concluded`), another attempt in flight (`attempt_in_flight`), a malformed passphrase beside the answer (`bad_option`), a lock landing before the seal, a storage failure before it. A correctable refusal raised before the seal (a mistyped passphrase in `put_passkey`, `absent_wayin`) still leaves the answer unspent, because the README promises a host it may hand the same answer in again; zeroing it is then the host's. A host that retried with the same answer after misuse now meets `bad_option`. (2) `safebyok-react`: `useWhenShown` first parked a passkey answer that came back while the dialog was hidden (React's `<Activity>`, a Suspense boundary) and tried it when the dialog showed again, with no time limit and no zeroing if the dialog unmounted while hidden, so the bytes lived in a closure in a ref until garbage collection. Amended 2026-11-09 (react_forms): the zeroing of a hidden dialog's answer is gone, and `useWhenShown` with it; `PasskeyUnlockButton` and `GatingModal`'s put_passkey form hand an answer to `gating.attempt` at once, shown or hidden (see the 2026-11-09 react_forms entry at the top). Each dialog still zeroes the answer once its one attempt is done, refused or not (`attemptOnce`, `packages/safebyok-react/src/helpers/passkey.ts`). Unchanged: a JavaScript string passphrase cannot be zeroed (G1's caveat).
  Amended 2026-11-03 (gating, branch `20261103-gating`): in `packages/safebyok/src/models/gating.ts` the gating holds the cleartexts only for
  the length of an attempt, and past its `Proving` builders an act uses only the provings, never a cleartext. `spendCleartexts` zeroes a passkey answer's PRF bytes on every path but
  a correctable refusal, including an attempt refused before it is tried (`gating_concluded`, `attempt_in_flight`).
* 2026-10-16: **the deriver's label is checked three ways before a vault trusts it.** `Vault.make`
  refuses a label beginning `argon2id_web_` (any case) that is not a spec safebyok supplies,
  or is one without exactly its parameters, so a spec added later (`argon2id_web_v2`) cannot
  collide with a label a host stored vaults under. It runs the Argon2id spec check
  (`parseKeyDeriverSpec`; amended 2026-10-27 (restyle thread 14, [#287](https://github.com/mrflip/safebyok/pull/287)): it refuses in one fixed sentence listing every field's bounds, reading nothing of the failure, `SpecLimitForField` gone) on any deriver declaring `algorithm: 'argon2id'`, so a spec Argon2id
  cannot run fails at open with a kind, not at the first unlock as a library's plain Error. The
  supplied derivers (the core's and `safebyok-fastkey`'s) refuse a salt of another length than the
  spec's before deriving (`bad_option`, never quoting the salt; amended 2026-11-07 (docblock_trim): that per-call check is gone, the salt's length being pinned at 16 elsewhere, see the 2026-10-26 `brands` entry): the stored-vault half of that
  was already so, a wayin with a salt of the wrong length being passed over as damaged.
* 2026-10-16: **a `test_` label is warned of, never refused.** `Vault.make` says through the
  logger, once per open, that a key deriver whose label begins `test_` (the published
  `safebyok/testing` deriver is `test_digest_v0`: one SHA-256 of passphrase and salt) gives a
  passphrase next to no protection against guessing. It does not refuse: no option, no flag, so a
  host that meant it reads one line and one that did not has a chance to see it. The warning is a
  best-effort signal, not a gate: a host that passes a `logger` doing nothing hears nothing, and a
  deriver as weak under another label is not noticed. The vault's records still name the label
  that sealed them.
* 2026-10-16; 2026-10-19 (slots, the Coach's ruling): **`putWayin` is proved by the current
  passphrase only; a passkey's answer is refused `bad_option`.** Until slots, any wayin proved a change to
  the ways in, a passkey's answer included: whoever held the authenticator and passed its user
  verification could set a new passphrase, in one write at one unlockEpoch. A passkey cannot now, so a forgotten passphrase can no longer be reset with the
  passkey (which still opens and reads the vault), and a passphrase stored damaged cannot be replaced
  either. The vaultKey is untouched, so what the replaced passphrase's holder kept of earlier vault props still
  opens that copy, as for any removal.
* 2026-10-16; amended 2026-10-21: **`delWayin` is a removal, not a revocation, and the package has no
  vaultKey rotation.** The rotation design, since withdrawn, kept the two as separate verbs;
  `delWayin` is the cheap removal. Removing a wayin (since slots, only the passkey)
  stops it opening the vault from here on and cannot take back what it opened; folding a rotation
  into every removal would have rewritten every box for what is usually housekeeping. No rotation
  verb is built, so a host that removes a wayin because it was compromised has nothing yet to call
  to replace the vaultKey.
* 2026-10-16; 2026-10-19 (slots): **the wayin summaries (`PassphraseWayinSummary`, `PasskeyWayinSummary`;
  once one `WayinSummary` list) show `device_id` and `registered_at`.** The snapshot of a locked
  vault already summarised each wayin; it now says too when it was added and by which device, so a
  user can spot a wayin they did not make. Both are visible fields of the wayin, bound into its
  wrap (amended 2026-10-21 (trust_lines): a summary also shows the wayin's `vault_id`, bound into its wrap as before), and `device_id` is one random id per device per vault (the mark's `device_id`), so it
  links nothing the vault does not already link: not across vaults, not to the hardware.


* 2026-10-16: **The whisper field** (`WhisperFieldAttributes` in `safebyok/utils`, spread by
  `safebyok-react`'s `WhisperField`) asks each major password manager to ignore the field, sets
  `autocomplete="off"` (since 2026-10-16, thread 14; it was `new-password`, which invites Chrome's
  password generator), and turns off capitalizing, autocorrect and spell-check: a
  browser's enhanced spell-check sends the field's text to its maker's servers, and with the
  whisper shown (`type="text"`) nothing else stops it. The field is named `whisper_text`, never
  `key`, `password` or `token`. Each manager honors only its own flag; a browser's built-in
  manager may honor none, and Chrome ignores `off` on a `type="password"` field, so it may still
  offer a saved password there.
* 2026-10-16: **Starting over from the passphrase dialog** (`allowStartOver` on `VaultProvider`
  and `PassphraseModal`, off by default) deletes the vault on every device through
  `vault.del()`, which by design needed no passphrase (amended 2026-10-23 (thread 9, gating): it is now proven by the passphrase, and the start over is off in React pending a ruling). It asks first, in the dialog, and focus
  lands on "Keep it". Anyone at an unlocked session could already do the same through the handle;
  the option only puts it in the user's reach.
  Amended 2026-10-22 (bank; thread 7b refines the provider): **`VaultProvider` asks the bank for the vault again once
  its own Vault object is gone** (its own `del()`, as "Start over" does, or a read finding the vault deleted or made
  anew) (`packages/safebyok-react/src/vault-provider.tsx`). As a birth writes (`vaultDB.ensureVault` stores a new
  gateless vault and clears the tombstone), a provider still signed in after a deletion stores the next life, novel.
  A host that deletes an account ends the provider's sign-in (null `userId`) in the same task that starts
  `vault.del()`, as the demo's SessionBar now does; with a real backend, a deleted account's `ensureVault` is refused
  `identity_revoked` anyway.
  Amended 2026-10-22 (bank_provider): **that reasoning is reversed except for the dialog's own start over.** `BankProvider`
  and `useVault` no longer ask the bank again after a deletion: a refused entry (`vault_gone`, `vault_remade`) stays refused
  until the app asks, so a vault deleted elsewhere, a second device included, never births a new gateless vault here
  unasked. `PassphraseModal` gained `onStartedOver`, called once the user's confirmed `vault.del()` has succeeded (even if the
  dialog closed meanwhile), and `BankProvider` then asks the bank for the vault again, so an explicit start over still
  lands on a new novel vault. That is the one automatic ask after a deletion, and it follows the user's confirmed act.
* 2026-10-16: **`withUnlockedVault` answers a refusal only over the vault the action ran
  against**: an action whose `vault_locked` lands after its vault was closed (another user, a
  reopen) resolves null, so a passphrase is never asked over, nor an action rerun against, a
  vault the action did not touch. `PassphraseModal` and `PasskeyUnlockButton` start afresh when
  handed another vault, so nothing typed for one vault is submitted to the next.
* 2026-10-16: **A whisper typed into `WhisperField` is in the page's markup.** The field is a
  controlled input, and React 19 copies a controlled input's value into its `value` attribute,
  so what the user typed sits in `outerHTML` -- readable by a CSS attribute selector
  (`input[value^="sk-"]`, an old exfiltration trick), a browser extension, or a session-replay
  tool that records the DOM -- whether the field shows it or hides it. The README's *Revealing a
  whisper* says so. Since 2026-10-16 (thread 14) the field is uncontrolled, and the entry below
  says what holds now.
* 2026-10-16: **`WhisperField` and the passphrase dialog's field are uncontrolled.** The browser
  holds what is typed; React writes neither a whisper nor a passphrase into a `value` attribute,
  so neither is in `outerHTML` for a CSS attribute selector, an extension or a session recorder
  to read. `WhisperField` takes no `value` or `defaultValue`, and sets both undefined after the
  host's props, so a value slipped past the types cannot make it controlled. The reveal toggle
  flips only the input's `type`. What a host keeps from `onChange` is in its own state, in memory,
  as before.
* 2026-10-16: **The passphrase field invites password managers** (`PassphraseModal`, thread 14):
  `autocomplete="new-password"` while creating, `current-password` while unlocking, in a real
  form, beside a hidden `autocomplete="username"` field (`passphraseUsername`, default
  `<user_id> (<vaultlabel> vault)`). A manager then holds the vault passphrase, which is the
  point: a long, generated passphrase the user need not remember beats one they can. The
  username defaults to something no sign-in form uses, so a manager never takes the passphrase
  for the user's sign-in password (and offers to overwrite it); a host naming its own is told not
  to use the sign-in name alone. `passphraseAdvice`, the host's advice shown beside the field, is
  only advice: nothing refuses a passphrase in the dialog, and composition rules are discouraged
  (NIST SP 800-63B). It is also host code that hears the passphrase in plain text at every change
  while the user chooses one; its doc block and the README tell the host to keep it on the device
  (no server, no log, no error tracker), which nothing here can enforce.
* 2026-10-16: **a workflow with the release App's key runs on Dependabot's pull requests**
  (`.github/workflows/dependabot-changeset.yml`). It writes the changeset a Dependabot branch
  needs and pushes it as the App, so CI runs again (a GITHUB_TOKEN push would not). It runs on
  `pull_request_target`, so it is main's copy of the file, with the `releasing` environment's
  secrets, whatever the pull request holds; what keeps that safe is that it never runs anything the
  pull request wrote: no package script, only main's `scripts/dependabot.ts` reading the
  branch's `package.json` files out of git as data, and writing names and ranges into the changeset
  only after replacing everything but plain text. Amended 2026-10-21 (dependabot_changeset_install):
  this once said "no install", but `scripts/runtime-deps.ts` imports `safe-stable-stringify` (a
  runtime dependency of the root), so the step died with `ERR_MODULE_NOT_FOUND` on every Dependabot
  pull request touching a public package's `package.json`. The workflow now runs `pnpm install
  --frozen-lockfile --ignore-scripts` right after the checkout. That checkout is main (the default
  ref of `pull_request_target`), so the lockfile and `package.json` are main's, never the pull
  request's; `--ignore-scripts` runs no lifecycle script of any dependency; and the install precedes
  the `create-github-app-token` step, the only step that references the App key's secret, so
  install-time code (none runs) would not see it. The pull request's own files are still read out of
  git as data only; `release.yml`'s publish job installs with `--ignore-scripts` on the same
  reasoning. Left standing: the install fetches main's pinned dependencies from the registry
  (`minimumReleaseAge` and the lockfile's integrity hashes apply), and the script now loads one
  third-party module in a job that later holds the App's token for `contents: write`; that module is
  one we ship as a runtime dependency, reviewed as such (see the 2026-10-14 `safe-stable-stringify`
  entry). It writes only when every commit on the branch is
  Dependabot's, by its author email, and its own commit then ends that. The App's token is cut to
  `contents: write`. Unproven until the first Dependabot runtime-dependency pull request after
  merge: whether the environment's secret reaches a run Dependabot started (if not, the key is
  added as a Dependabot secret too), and that the push re-runs CI.
* 2026-10-16: **the Version PR is no longer put back in draft** (`pr-draft: create`, the Coach's
  ruling). A run of the `version` job rebuilds a Version PR the Coach has marked ready and leaves it
  ready, so new changesets can join a PR already read: the Coach rereads it before merging
  (PROCESS.md, *Releases*). Amended 2026-10-27 (ci_pacing): the rebuild now happens only on the nightly
  run and when the workflow is dispatched, not on every push to main, so a Version PR remains as
  built until the next of them, and may leave out what merged after it; the nightly run rebuilds a
  ready Version PR the Coach has already read, unattended.
* 2026-10-16: **the changeset skip trusts the release App by login.** CI skips *Require a
  changeset* only for a pull request on a `changeset-release/` branch opened by `safebyok[bot]`;
  the same branch name from anyone else is asked for a changeset like any other. The login is the
  App's today (read from the Version PR's author); renaming the App would have CI ask the Version PR
  for a changeset until the workflow names the new login.
* 2026-10-16: **actionlint runs in CI from a release tarball checked against its recorded sha256**
  (v1.7.12, over seven days old), the way `release.yml` checks npm: fetched, compared to the
  hash written in `ci.yml`, and only then unpacked and run. A new version is a deliberate edit of
  both the version and the hash.
* 2026-10-16: **The e2e Postgres container runs with no password** (`POSTGRES_HOST_AUTH_METHOD:
  trust`, `e2e/compose.yaml` and the `postgres` job of `ci.yml`). It holds only ciphertext the
  tests make, in databases the tests create and drop, and is reachable on the contributor's
  loopback (`127.0.0.1`) or the CI runner alone; so there is no credential in the repository to
  leak or rotate, and none to mistake for a pattern to copy into a deployment. The image is
  pinned by digest (`postgres:17@sha256:...`), the digest written in both files; Dependabot
  moves the compose file's, and the workflow's is moved by hand with it. `pg` (8.23) is a
  dev dependency of the private `safebyok-e2e` package, never a dependency of what we publish.
* 2026-10-17 (thread 5b, store_base, [PR #139](https://github.com/mrflip/safebyok/pull/139); revised
  on branch 20261017-logger_contract): **host listener errors go to the platform's `reportError`
  as they are, and to a logger.** The `AdapterVaultDB` base class (`vault-db.ts`, `subscribe`, which
  already did both), `ChangeBell` (`change-bell.ts`) and the string stores (`string-store.ts`,
  listener bookkeeping) call each host listener so that what it throws, or a promise it returns
  that rejects, never escapes: it goes to a logger as an error and to `globalThis.reportError`
  where the platform has one (`report-error.ts`, looked up at call time). The base class says it
  through the VaultDB's own `logger`. `ChangeBell.listen(bellname, listener)`, `memoryStore()`,
  `domStore(webStorage, prefix)` and `inspectIdbDeviceDB({ dbName })` take no logger (amended 2026-11-10 (retire_old): `inspectIdbVaultDB({ dbName })` was on this list; it was removed with `safebyok-idb-old` on 2026-11-10), and say it through `DefaultLogger`, the
  page-wide default (next entry). `idbVaultDB`'s own watch passes the bell none: its listener is
  the base class's guarded one, which never throws. A listener that throws goes to
  `DefaultLogger.error(message, { call: 'ChangeBell' }, asError(err))` (`'StringStore'` for the
  stores) and then to `reportToPlatform(err)`. `asError` passes an `Error` as itself and anything
  else as `null`, so a logger only ever sees an `Error` or `null`, while `reportError` sees the raw
  thrown value exactly as thrown. The error is the host's own and passed unredacted: safebyok put
  nothing secret in it, and a host listener that puts a secret in its own error has chosen to. Every
  logger is guarded, so a logger that throws cannot turn a listener failure in the bell's
  `queueMicrotask` into an uncaught error. Until a host calls `setDefaultLogger` the default is the
  console, so on Node and Bun a throwing listener is now printed to stderr (before, with no
  `reportError` there, nobody heard it). In a browser such an error is reported twice, to the logger
  and to `reportError`, as designed.
* 2026-10-17 (thread 5b, store_base; revised on branch 20261017-logger_contract): **an adapter's
  logger is fixed when it is made; `Vault.make`'s is not handed to it; the default logger is one
  page-wide object, which any code on the page can redirect.** A `VaultDB` is made with a logger
  and keeps it from then on: every adapter hands the host's `AdapterVaultDBOpts` to `super(opts)`, and the
  base-class constructor runs `parseLogger(opts?.logger)` once, which answers `DefaultLogger` when
  the host gave none (`undefined`, `null` meaning "none", an options bag without one, or, from a
  JavaScript subclass, no argument at all) and refuses a non-logger as `bad_option`. The base class
  keeps it in the ES private field `#logger`, set once in the constructor, and shows it through the
  read-only getter `vaultDB.logger`. It is not an own property, so a VaultDB that is logged, spread
  or JSON-stringified does not show or copy a host's logger, and assignment does not take (in strict
  mode it throws a TypeError). A host's own VaultDB subclass could still override the getter, which
  is why `Vault.make` still runs
  `parseLogger` on `vaultDB.logger`. `Vault.make`'s `logger` is the vault's alone and is not handed
  to the storage adapter: an adapter made with its own logger keeps it, and one made with none
  uses `DefaultLogger`, whatever `Vault.make` is given. A vault opened with no `logger` of its own
  uses its storage adapter's, so a logger a host gave only the adapter hears the vault's messages
  too; a host that wants the vault on the default whatever the adapter was given passes
  `DefaultLogger` to `Vault.make` or `VaultProvider`. `Vault.make` (`vault.ts`) runs
  `parseLogger(opts.logger ?? givenVaultDB.logger)` inline, so a non-logger in either place is
  refused `bad_option` at open, before storage is read, while `logger: null` passed to `Vault.make`
  is "none" and the vaultDB's logger is used. `VaultProvider`
  (`safebyok-react/src/vault-provider.tsx`, `settleLogger`, `parseLogger(logger ??
  vaultDB.logger)`) settles one guarded logger per `logger` prop and `vaultDB`; its own warnings
  and the vault it opens use that same object. If the logger or the vaultDB is malformed it warns
  nowhere and passes the raw prop on, so `Vault.make` refuses it to the error boundary. A host that
  wants one logger to hear both passes it to both; one that wants an adapter's messages apart
  passes that adapter its own (amended 2026-10-22 (bank_provider): `BankProvider` does the same for `Bank.make`, through the same `settleLogger`). Every logger call is guarded, so a throwing logger never breaks a
  verb, and no host can opt a logger out of the guard. `parseLogger` keeps a module-private
  `WeakSet` (`guardedOnes`) of every logger it has guarded, and a module-private `WeakMap`
  (`guardedFor`) from each host logger to its guarded form: a logger in the set comes back as
  itself, and the same host logger always comes back as the same guarded object. There is no mark
  on the logger to read, so a property a logger carries, or inherits through `Object.create` of a
  guarded logger, means nothing to it.
  The default (`logger.ts`): `DefaultLogger` is one object, in `guardedOnes`, whose three calls
  forward at call time to a module-private target (`defaults.target`): the guarded console logger
  (`GuardedConsole`, each line tagged `safebyok:`) until a host calls `setDefaultLogger(logger)`.
  That runs `parseLogger` on what it is given, so the target is always guarded, and a non-logger
  is refused as `bad_option` with the previous target kept; `undefined` or `null` puts the console
  back, and so does `setDefaultLogger(DefaultLogger)`, so the forwarder can never forward to
  itself. `parseLogger(undefined | null)` answers `DefaultLogger`, so every fallback in every
  adapter factory, `Vault.make` and `VaultProvider` holds the same forwarding object and follows a
  later `setDefaultLogger`. It is page-wide mutable state: any code on the page that imports the
  same copy of safebyok can call `setDefaultLogger` and receive what safebyok logs where no logger
  was given. What safebyok logs carries no secret material by the `VaultLogger` contract, and a
  host's own errors pass as the host made them, so this widens who can read log lines, not what
  they contain. Two copies of safebyok in one bundle each have their own default.
* 2026-10-17 (thread 5b, store_base; amended 2026-10-19: only `storage_unavailable` carries no cause now,
  see the outcome_adapters entry at the top): **Convex carries no cause on any refusal.** `convexVaultDB`
  (`safebyok-convex/src/convex-vault-db.ts`) refuses with no `cause` at all -- `identity_revoked`,
  `vault_full` and `storage_unavailable` alike (amended 2026-10-21 (store_rulings, #217): `vault_full`
  is now an answer in `putBox`'s result, not a thrown error) -- because a Convex error on a dev deployment may
  quote the call's arguments (names, sidecars, ciphertext). Its refusals are made through
  `HostErrorSanitizer.refusalFor`, and the message points the developer to the deployment's logs and the
  browser console instead.
* 2026-10-17 (thread 5b, store_base, G304): **GraphQL errors cross with no server text where they
  might quote.** In the browser, `graphqlVaultDB` (`safebyok-graphql/src/graphql-vault-db.ts`)
  refuses a server's `BAD_USER_INPUT` or `GRAPHQL_VALIDATION_FAILED` as `bad_option` with a fixed
  message and no cause, since such errors may quote the variables, which are records. On the
  server, `vaultResolvers` (`vault-resolvers.ts`) sends a `vaultDBFor` that throws as `bad_option`
  (amended 2026-10-19: except a VaultError of kind `not_permitted` or `identity_revoked`, which crosses as it is)
  with a generic "the server's setup is wrong" message; its own message, which may name the host's
  setup or the env var names of secrets, is kept only server-side, as the non-enumerable `cause`
  of the GraphQL error. (amended 2026-11-07 (graphql_schema): a failed request, urql's network error, refuses `storage_unavailable` with a
  fresh Error as `cause` holding only the thrown error's name (`thrownName`), the HTTP status and a code such as `ECONNREFUSED`, kept only when a
  word of capitals (`/^[A-Z][A-Z0-9_]{0,39}$/`): never urql's `CombinedError`, the network error's message or a response body, since urql makes a
  non-JSON body or a `statusText` into that message and a body may quote the record sent (`networkTroubleOf`, `statusOf`, `codeOf`,
  `graphql-vault-db.ts`). A GraphQL error stays `unexpected_error` with no cause.)
* 2026-10-17 (thread 5b, store_base, G247): **the Convex component checks vault props update's
  `vault_id` and epoch.** The component's `putVaultProps` (`safebyok-convex/src/component/vaults.ts`)
  writes only when the new vault props keep the stored `vault_id` and its `unlock_epoch` is greater
  than the stored one; otherwise it resolves `false`, which the client reads as `stale_write`.
  This now holds even against a modified client; the core client already never sends otherwise.
* 2026-10-17 (thread 5b, store_base): **a null IndexedDB failure becomes an Error at the base
  class.** `safebyok-indexeddb`'s `settle` (`shelf.ts`) no longer replaces a null rejection
  itself; the base class's `Refusals.storageUnavailable` (`refusals.ts`) turns a null or
  undefined cause into an Error saying the backend gave none, so no refusal ever carries a null
  cause.
* 2026-10-17 (thread 5b, store_base, G285): **Postgres sets no box limit unless told.**
  `postgresVaultDB`'s `maxBoxes` (`safebyok-postgres/src/postgres-vault-db.ts`) defaults to
  `Infinity`, where it was 1000: it is sent as SQL null, and the insert counts nothing. A host
  that passes no limit lets one signed-in user, through a modified browser, grow their own vault
  without bound, and Postgres sets no limit on a vault's bytes either; bounding that is the host's,
  by `maxBoxes` or its own quotas. `graphqlVaultDB` declares `Infinity` to match, so a browser
  learns a server's limit only when the host declares it there too. Amended 2026-11-07 (docblock_trim): the last
  clause no longer holds. `GraphQLVaultDB` takes `{ client }` alone and declares no limit, so nothing a
  host sets in the browser moves one; `maxBoxes` and `maxRecordBytes` are options of the vaultDB the host's server
  hosts and hands to `vaultResolvers`, and a browser learns the cap only from the `vault_full` refusal that
  vaultDB answers, its `capacity` in the answer's `err.meta`. `PostgresVaultDB`'s `maxBoxes` still defaults to
  `Infinity` and is still the host's to set.
* 2026-10-17 (thread 16, strength_principles, [PR #142](https://github.com/mrflip/safebyok/pull/142)):
  **the core has no strength test of its own.** `Vault.make`'s
  `strengthChecker` that is not a function is refused
  as `bad_option` before the vault opens (`parseStrengthChecker`, `passphrase-strength.ts`, called
  from `vault.ts`, and exported from `safebyok` beside `checkValidators`). Amended 2026-10-19
  (put_wayin): one left out was refused `bad_option` too; it now becomes `UnchosenStrengthChecker` (amended 2026-10-21 (wayin_rules): now `DefaultStrengthChecker`),
  which refuses every passphrase as too weak (see the put_wayin entry). Amended 2026-10-21 (checker):
  `parseStrengthChecker` no longer exists. `Vault.make`'s options schema checks `strengthChecker` (a
  function, whose `load`, if any, is a function too; refused `bad_option` otherwise, in the schema's
  words) and defaults one left out to `DefaultStrengthChecker` (weak for every passphrase, logs
  nothing); `Vault.make` then wraps it with `guardStrengthChecker` and keeps the guarded one for the
  vault's life (amended 2026-10-21 (checker2): behind the method `vault.checkPassphrase`, not a
  `vault.strengthChecker` getter; see the checker entry; amended 2026-10-24 (thread 10): behind `vault.checkStrength` /
  `vault.tryCheckStrength`, `checkPassphrase` being retired). The length-only
  `passphraseLengthTest` is no longer exported; it passed `'a'` plus eleven spaces.
* 2026-10-17 (thread 16, strength_principles): **the browser default is zxcvbn, loaded on
  demand.** `browserOpts()` (`browser.ts`) supplies `zxcvbnStrengthChecker`
  (`zxcvbn-strength-checker.ts`): at least 12 code points, then a zxcvbn score of at least 3 of
  4. zxcvbn and its dictionary come in by a dynamic `import()` at the test's first call, which a
  bundler splits into a chunk served from the host's own origin and bundle; no third-party fetch
  is made. If that load fails the call rejects, so the vault refuses the new passphrase (no
  passphrase is admitted untested); the failed load is forgotten and the next call tries again
  (amended 2026-10-19 (put_wayin): it answers weak rather than rejecting; see the put_wayin entry;
  amended 2026-10-21 (checker): the import is the checker's `load`, run at `hello()`, and a failed load
  fails the `hello()`; see the checker entry).
  `@zxcvbn-ts/core` and `@zxcvbn-ts/language-common` are ordinary dependencies, not optional
  peers, because `browserOpts()` imports them: about 1.3 MB installed, about 214 kB shipped on
  demand.
* 2026-10-17 (thread 16, strength_principles): **the strength test is handed the passphrase and
  the vault's scope.** It is called as `test(passphrase, scope)`, `scope` being `{ applabel,
  user_id, vaultlabel }`. `zxcvbnStrengthChecker` passes each of the three, whole and split into
  runs of letters and digits, to zxcvbn as user inputs (`check(passphrase, userInputs)`). It
  keeps nothing between calls and sends nothing anywhere. The `user_id` is the host's opaque id,
  already in every stored record. Amended 2026-10-21 (checker): the guard hands the checker a frozen
  copy of the scope on every call.
* 2026-10-17 (thread 16, strength_principles): **in the dialog, the strength test runs on every
  keystroke by default.** In `VaultProvider` (`safebyok-react/src/vault-provider.tsx`), with no
  host `passphraseAdvice`, the passphrase dialog's advice is the strength test's reason, so the
  host's `strengthChecker` is called with each partial passphrase as the user types while
  creating a vault, never while unlocking (amended 2026-10-21 (checker): through the vault's guarded
  `strengthChecker`, so a blank partial passphrase never reaches the host's checker; amended 2026-10-21
  (checker2): through `vault.checkPassphrase` (amended 2026-10-24 (thread 10): now `vault.tryCheckStrength`), and the provider no longer supplies an `adviceFrom`,
  the dialog asking the vault itself). A host test that does anything off the device (a
  breach-check API call, logging) does it per keystroke, on prefixes of the passphrase in plain
  text. The doc blocks and READMEs say the test hears the passphrase in plain text, must stay on
  the device, keep nothing and send nothing. A host's own `passphraseAdvice` replaces this
  default, and the test is then asked only at submit. Amended 2026-10-22 (bank_provider): `VaultProvider` is `BankProvider`; the
  dialog still asks the vault itself.
* 2026-10-17 (thread 16, strength_principles): **the vault holds its strength test for its whole
  life.** Thread 10's ref wrapper is gone: the vault keeps the test it was opened with, unchanged.
  `VaultProvider` checks the test at render with `parseStrengthChecker` (not a function goes to
  the error boundary as `bad_option`; missing, it is the unchosen checker, as in `Vault.make`), and a test with a new identity reopens the vault,
  warned of once. The test that gates a passphrase is the one validated at open; none is swapped
  in later through a ref. Amended 2026-10-21 (checker): `VaultProvider` no longer parses the checker
  at render; `Vault.make` refuses a bad one (to the error boundary), and the vault keeps the guarded
  checker for its life (amended 2026-10-21 (checker2): as `vault.checkPassphrase`; amended 2026-10-24 (thread 10): as `vault.checkStrength` /
  `vault.tryCheckStrength`). The dialog's advice asks
  `vault.tryCheckStrength` (amended 2026-10-24 (thread 10): was `vault.checkPassphrase`) of the vault the ask came from. Amended 2026-10-22 (bank_provider): `BankProvider` hands the
  checker to `Bank.make`, which gives it to each vault it births; a new identity makes a new bank (warned of once), and
  the old bank lets its vaults go.
* 2026-10-17 (thread 16, strength_principles): **`withUnlockedVault` resolves null when the
  provider's own close cuts an action short.** An action, or its run again after an unlock, still
  under way when the provider closes the handle (unmount, sign-out, user switch, reopen) used to
  reject `vault_closed` to a fire-and-forget caller; it now resolves null, as a dialog the
  provider ends does. A `vault_closed` on a handle the provider still holds still rejects. Null
  from `withUnlockedVault` now also means that the vault went away under the action; the vault
  was already closed and its key dropped. Amended 2026-10-22 (bank_provider): the provider's close is `bank.closeVaults()`
  from `BankProvider` (sign-out, user change, a bank made anew, unmount).
* 2026-10-17 (thread 17, written_at, [#141](https://github.com/mrflip/safebyok/pull/141)): **`putBox()`
  no longer deciphers the old box to compare whispers; `changed_at` is now `written_at`.**
  `putBox()` (`packages/safebyok/src/vault.ts`) used to open the box it replaced and compare the
  stable-serialized whispers, so storing the same whisper again left `changed_at` unchanged. Every
  store now stamps `written_at` with the time of the write and the field claims nothing about
  whether the whisper changed, so storage can no longer tell from an unchanged timestamp that the
  same whisper was stored again. The field is bound into both of the box's encryptions with the
  rest of its header, and the stored format moves from `safebyok-lockbox-v3` to `-v4` (today's is `safebyok-box-v6`)
  (`Box` and `BoxSummary`, `types.ts`); v3 records fail validation and list as damaged,
  with no migration.
* 2026-10-17 (thread 17, written_at, [#141](https://github.com/mrflip/safebyok/pull/141)): **`putBox()`
  still deciphers the old record before carrying its visible fields forward.** A store that leaves
  out the sidecar carries the old record's `sidecar_json` (amended 2026-10-21 (trust_lines): `sidecar`) and
  `registered_at` forward only from a record that opens under the vault's key (amended 2026-10-21
  (trust_lines): the lease holding it; `Box.seal` refuses an `over` of another vault, `vault_locked`) (`recordOpens`, `vault.ts`, formerly
  `openedWhisperOf`), so a sidecar or time planted in storage is not sealed into a fresh revision that
  reads clean (amended 2026-11-12 (sidecar_unsealed): for the sidecar, no longer: it is unauthenticated whether or not the old record opens); the function returns only a boolean and the deciphered whisper is dropped unread.
  Not taken: unwrapping only the old boxKey, whose AES-GCM additional data binds the whole
  header, would vouch for the header without deciphering the whisper, but a record with only its
  whisper ciphertext altered would then carry its sidecar forward. Amended 2026-10-22 (lease_box): `vault.putBox({
  boxlabel, sidecar? }, whisper?)`. **Leaving out the whisper** reads the stored box, opens it under the lease
  (deciphering the whisper into memory for the length of the call), and seals it again under a fresh boxKey and
  revision, written over the revision read (a store expectation; a write landing between is `stale_write`).
  **Leaving out the sidecar alone** also reads and opens the box, so a sidecar or `registered_at` altered in storage
  is never sealed into a fresh, authenticated revision (amended 2026-11-12 (sidecar_unsealed): the sidecar is never authenticated; the whisper is still unsealed and resealed, as the stamp binds the revision); a box that will not open is written over as new, keeping
  nothing. **A whole put** (both given) reads nothing and adopts the listing's revision and `registered_at` as its
  base (the Coach's ruling): the listing is not authenticated, so a `registered_at` altered in storage can be sealed
  into the new revision on that path. `recordOpens` and `box.tryOpen` are gone. Amended 2026-10-22 (box_seal): this
  is the one path that seals an unopened `registered_at`, an exception to the rule that a box's ctx signs all
  its immutable fields (see the box ctx entry): a `registered_at` altered in storage would make the old revision
  refuse to open, yet is authenticated into the new one. Whether to close it is open with the Coach.
* 2026-10-17 (thread 17, written_at, [#141](https://github.com/mrflip/safebyok/pull/141)): **a write's
  catch-up passes `identity_revoked`, `rolled_back` and `newer_format` through unchanged.** When
  storage refuses a write as stale, the vault refreshes once; if that refresh fails with one of
  these three kinds, the same error object is now thrown as it came, where it was wrapped as
  `stale_write` with the failure as `cause` (`catchUp`, `CatchUpPassesThrough`, `vault.ts`). The
  vault's locking on `identity_revoked` and `rolled_back` still happens in the refresh; other
  catch-up failures are still wrapped.
* 2026-10-17 (thread 17, written_at, [#141](https://github.com/mrflip/safebyok/pull/141)): **`delBox()`
  into a vault reborn elsewhere keeps kind `stale_write` and says why, quoting no boxlabel.** The
  message says the box's contents could not be deleted because the vault it was in is gone
  (deleted, or deleted and made anew, on another device), and the adapter's refusal is its
  `cause`. It names no boxlabel, since a host's boxlabel check may admit any text. It is said only
  after a successful catch-up; a failed catch-up keeps its own message.
* 2026-10-17 (thread 17, written_at, [#141](https://github.com/mrflip/safebyok/pull/141)): **new
  kind `storage_blocked`, told from `storage_unavailable` by the browser error's `name`.** The
  device-store wrapper (`deviceOutcomeOf` and `deviceTroubleAsConditions`, `device-db.ts`; amended 2026-10-19: they were in `vault.ts`, then `del-damaged-vault.ts`; amended 2026-10-27 (device_db_class): `deviceTroubleAsConditions` is gone and `deviceOutcomeOf` is off the exports, the `DeviceDB` base class's public `try` verbs make the same mapping through `deviceTrouble` (amended 2026-10-28 (store_trynames): so do the throwing verbs, through `storeAnswer`, and `deviceOutcomeOf` is gone; see the entry at the top); amended 2026-10-27 (retire_standing): `deviceOutcomeOf` remains as a module-private helper of `device-db.ts`) says a failure
  named `SecurityError`, `QuotaExceededError` or `NotSupportedError` as `storage_blocked` (no
  retry mends it) and every other non-VaultError failure as `storage_unavailable`. The check is
  duck-typed on `name`, not `instanceof`, so a DOMException from another frame is told alike; it
  decides only the kind and the retry advice, never whether anything is written or unlocked. The
  messages name the verb that failed and quote no scope, record or key, and the browser's error
  is the `cause` (amended 2026-10-28 (the aead_narrow thread): it is not; `deviceTrouble` keeps only the error's `name`, in the message, see the lease_box entry). `InvalidStateError` stays `storage_unavailable`. `idbDeviceDB` (`idb.ts`) now
  throws a `NotSupportedError` DOMException at first use where the context has no `indexedDB`.
* 2026-10-17 (thread 9b, core_tidy, [#144](https://github.com/mrflip/safebyok/pull/144)):
  **`cipherCtx` refuses a top-level `undefined` or `null` part.** `cipherCtx` and its guard
  `isUnbound` (`packages/safebyok/src/crypto.ts`) refuse both as `bad_option`, before anything is
  encrypted or opened. Before, a record part holding an `undefined` field was refused, but a
  top-level `undefined` part bound as `null` (safe-stable-stringify writes it so) and a `null`
  part threw a bare `TypeError`. The types already excluded both and every caller is internal, so
  no stored vault or ciphertext changes. Left as it was: a non-finite number part (`NaN`,
  `Infinity`), which the JSON encoding also writes as `null`; every caller passes validated
  integers (epochs, `EpochMillis`), so it is noted, not guarded.
* 2026-10-17 (thread 9b, core_tidy, [#144](https://github.com/mrflip/safebyok/pull/144)):
  **Postgres refuses vault props update that does not move `unlock_epoch` forward.**
  `PutVaultPropsSql` (`packages/safebyok-postgres/src/postgres-vault-db.ts`) now carries `AND
  unlock_epoch < $new::bigint`; vault props update at the same or a lower epoch is refused as
  `stale_write` and writes nothing, as the Convex component's `putVaultProps` already did (G247).
  Before, a modified or older client reaching the server could write vault props (its wayins) back
  over the one it read at the same or a lower epoch. The core always sends the epoch it holds plus
  one. VAULTDB.md line 3.2 now says a server-side adapter enforces it; client-side adapters
  (`localVaultDB`, `idbVaultDB`) are not required to.
* 2026-10-17 (thread 9b, core_tidy, [#144](https://github.com/mrflip/safebyok/pull/144)):
  **`zxcvbnStrengthChecker`'s failed load is a `VaultError` of kind `storage_unavailable`.**
  `loadEstimator` (`packages/safebyok/src/zxcvbn-strength-checker.ts`) keeps the dynamic import's
  own error as `cause`; that import never saw the passphrase, and the message names none. No new
  error kind was added; `storage_unavailable` is the nearest existing kind meaning a retry may
  mend it. A failed load never admits a passphrase untested: the vault still refuses to create,
  or to set, a passphrase it could not test. Amended 2026-10-19 (put_wayin): a failed load is no
  longer a `VaultError`: `loadEstimator` forgets the failure and answers null, and the checker
  answers weak, with a reason saying to try again, so no error and no `cause` are carried (see the
  put_wayin entry). Amended 2026-10-21 (checker): the load is now the checker's `load`, run at every
  `hello()`; a failed load fails the `hello()` as `unexpected_error` with the throw as `cause`, and a
  check that throws is refused carrying nothing (see the checker entry). Also, `VaultProvider`'s default passphrase advice
  (`adviceFrom`, `packages/safebyok-react/src/vault-provider.tsx`) now treats a strength test that
  rejects as nothing to say (no advice shown) rather than ending the dialog at the error
  boundary (amended 2026-10-21 (checker2): `adviceFrom` is gone, and a check that throws goes on to
  the app's error boundary again, see the 2026-10-19 (a_sec) react entry); the gate at Create is unchanged, since the vault runs the test again there. Amended 2026-10-22 (bank_provider): `VaultProvider` is `BankProvider`.
* 2026-10-17 (thread 9b, core_tidy, [#144](https://github.com/mrflip/safebyok/pull/144)):
  **the vault-size allowance per box is 1 KiB, down from 2 KiB.** `BoxFieldsBytes`
  (`packages/safebyok/src/vault.ts`) is the allowance for the fields beside the whisper and sidecar.
  `Vault.make` refuses a `maxBoxes` whose boxes, each counted at twice `maxWhisperBytes`
  plus this allowance, might not fit the adapter's `maxVaultBytes` (the bound that keeps a vault
  erasable whole in one Convex transaction). Those fields measure under 1,000 bytes at the default
  validators' longest names (a test proves it), and each `putBox()` still weighs its box's real
  names against the limit. On Convex's 8 MiB: 102 boxes of the default 40,444-byte whisper fit
  (was 101), 1,638 of 2 KiB whispers (was 1,365). The Convex component's own server-side limits
  (8,000 boxes, 7 MiB less 1 KiB) are unchanged. This supersedes the 2 KiB allowance named in
  earlier entries.
* 2026-10-17 (thread 9b, core_tidy, [#144](https://github.com/mrflip/safebyok/pull/144)):
  **the vault's checked scope is frozen.** `checkScope` (`packages/safebyok/src/names.ts`) returns
  `Object.freeze(...)`. The same object is handed to the host's `strengthChecker` and held
  in `getSnapshot().scope`, and the vault keys storage and the cipher ctx by it; frozen, none
  of the three can change it for the others. Amended 2026-10-21 (checker): the host's checker is handed
  a frozen copy of it by the guard, not this object (amended 2026-10-21 (checker2): the copy is made
  once at `Vault.make`).
* 2026-10-17 (thread 9b, core_tidy, [#144](https://github.com/mrflip/safebyok/pull/144)):
  **`putBox()` refuses unknown option keys with `bad_option`.** `optionsCheck`
  (`packages/safebyok/src/options.ts`, shared with the strict check of `Vault.make`'s `validators`)
  refuses a key it does not know. A caller still passing the retired `{ note }`, beside or instead
  of `{ sidecar }`, is told at once rather than silently storing no sidecar. The refusal never
  quotes the options. Amended 2026-10-21 (checker): every options-bag check (`optionsCheck`: `hello`,
  `ensureLease`, `putBox`, `Box.seal`, the validators, a VaultDB call's opts) and `Vault.make`'s options
  schema now report Zod's own English message, `zod/mini`'s `en` locale passed per parse and never by
  `Z.config`, so the host's Zod is untouched (amended 2026-10-26 (zod_classic): classic Zod's English locale, still passed per parse, but importing
  safebyok now sets Zod's global locale; the per-call option checks no longer use Zod's `Unrecognized key: "..."` text, which quoted each
  unknown key raw). Zod's English names the type of a refused value, never
  the value; it does quote the options bag's field names (the host's code), where `optionsCheck`
  formerly quoted nothing (amended 2026-10-27 (restyle thread 14, [#287](https://github.com/mrflip/safebyok/pull/287)): no longer; an unknown option is counted and the options taken are listed, see the entry at the top). No secret material reaches these bags.
* 2026-10-17 (PR [#6](https://github.com/mrflip/safebyok/pull/6)): **the non-extractable vaultKey
  is not a defence against code running in the page while the vault is unlocked.** The session's
  vaultKey handle is a non-extractable WebCrypto `CryptoKey`, so page code cannot export its raw
  bytes. That keeps a passing compromise (an XSS, a malicious extension, a stolen unlocked device)
  from carrying the key away for use after `lock()`. It does not stop injected code, while the
  vault is unlocked, from calling WebCrypto with the handle to decrypt every box, or from
  reading whispers through the vault's own API (`getBox()`, `useBox()`), which no design prevents. The
  `putWayin` entry of 2026-10-15 mentions this in passing; this entry states it on its own. A
  host can keep the lease short, call `lock()` on sign-out and on screen lock, serve the
  page under a strict Content-Security-Policy, and never load third-party script into a page that
  holds an unlocked vault. Amended 2026-10-21: the same holds while a lease is in force on the device, the vault open or not:
  anyone who can use this browser profile can open the vault with the lease's leaseKey, and
  `unwrapKey` can hand back the vaultKey extractable (the 2026-10-14 leaseKey entry above). Amended 2026-10-22
  (lease_box): the vault holds no vaultKey handle while it waits; one exists only inside a lease's cipher or decipher
  call, and injected code can still reach the same operations through `vault.lease` or the vault's own API (amended 2026-10-22 (box_seal): `vault.lease` is gone, the Lease being the Vault object's own and read by the package through a module-private registry (see the 2026-10-22 `vault.lease` entry at the top), so those operations are reachable through the vault's own API alone; the next two amendments describe the getter that stood) (amended 2026-10-22 (lease_box rework): `vault.lease` yields no record, leaseKey or wrapped vaultKey, so those operations are cipher and decipher only, not `unwrapKey`; amended 2026-10-22 (lease_box review): that holds of `vault.lease` alone, a host's own pluggable `DeviceDB`, like same-origin IndexedDB, is handed every lease record, `lease_key` and the wrapped vaultKey included).
* 2026-10-17 (thread sweep_small, [#143](https://github.com/mrflip/safebyok/pull/143)): **the Postgres README no longer ships a hard-cap trigger
  recipe.** The `safebyok-postgres` README used to carry SQL for a `BEFORE INSERT` trigger on
  `safebyok_boxes` that refused a box past a hard limit, taking a transaction-scoped
  advisory lock per vault; under REPEATABLE READ it counts from its snapshot, so racers may
  overshoot. The repository ran that SQL against a real Postgres in
  `e2e/tests/postgres/hard-cap.test.ts`. The recipe, that test, and the PGlite test that read the
  README's SQL are deleted; the README now gives a short prompt a host pastes to its coding agent,
  which reads the library and writes the trigger, explaining the trade-offs. The package's own
  box limit (`maxBoxes`, one counting insert) remains a best effort that racing writers
  may overshoot by up to N-1 places, and is documented as such. A host that needs a hard cap now
  owns a trigger the package no longer tests, so its isolation level, its lock and its refusal
  (surfaced as `storage_unavailable`, not `vault_full`) are the host's to verify. The limit exists
  to stop a runaway loop and keep a vault listable and erasable; it is not a quota against a
  determined client.
