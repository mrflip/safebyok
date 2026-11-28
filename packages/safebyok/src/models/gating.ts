/** A form verb's gating: the form's cleartexts, hidden from anything that serializes, prints or spreads an object, and the change they prove, attempted once. */

import { omitBy } from 'es-toolkit'
import { type EX, type GX, Errors, Outcome, Validator } from 'safebyok-big/internals'
import { Bank } from './bank'
import { BaseBox } from './base-box'
import type { Device } from './device'
import { Gate } from './gate'
import type { Wayin } from './wayin'
import { NOVEL, PasskeyProving, PassphraseProving, Proving } from './proving'
import {
  type AddPasskeyCleartexts, type AddPasskeyDna, type BirthCleartexts, type BirthDna, type BirthGatingFriend, type DnaCheck, type GateDna, type GateGatingFriend, type GatingCleartexts, type HandedCleartexts,
  type ProvedCleartexts, type ProvingDevice, type ReplacePassphraseCleartexts, type ReplacePassphraseDna, type RevokePasskeyCleartexts, type RevokePasskeyDna, type UnlockCleartexts, type UnlockDna,
  CleartextChecks, FormSecretFieldnames, GatingChecks,
} from '../shapes/shapes-gateish'
import type { PutAskDraft } from '../shapes/shapes-asks'
import type { LiveOf } from '../shapes/shapes-sealers'
import type { BankScope, ProvableGate } from '../shapes/shapes-stamps'
import { type GateRecord, ThingChecks } from '../shapes/shapes-thing'
import { GateChecks } from '../shapes/shapes-thingkinds'
import * as Throwers from '../refusals/throwers'

// == [The gating]: Gating, GatingMarker

/** The text a gating shows wherever it is serialized or printed. */
const GatingMarker = '[gating]'

// A form mutation's variables stay in React Query's mutation cache, its devtools and the `useMutation` hook's state; a
// gating there shows none of its cleartexts, and is vacated once attempted. A cleartext goes from the gating only to its
// verb's body.
/** A form verb's cleartexts and the change they prove, to attempt once: make one with a {@link Gate} maker, such as {@link Gate.unlockGating}.
 * A spread copies none of its cleartexts, and JSON, `String()` and Node's inspect show only `'[gating]'`.
 */
export class Gating<ResolvedT = unknown> {
  /** The cleartexts adopted, or none once vacated. */
  #cleartexts: GatingCleartexts
  /** The verb's body, with the friend it makes its change through. */
  readonly #body: (cleartexts: GatingCleartexts) => Promise<ResolvedT>
  /** True once attempted or vacated. */
  #isSpent = false

  /** Adopt the cleartexts in `params`, by `dnaCheck`, for `body`: the PRF bytes of each passkey answer are copied, and those in the answer handed in are zeroed.
   * A `FormData` loses its secret fields, used or not.
   */
  protected constructor(params: unknown, dnaCheck: DnaCheck, body: (cleartexts: GatingCleartexts) => Promise<ResolvedT>) {
    this.#cleartexts = adoptedCleartextsOf(params, dnaCheck)
    this.#body       = body
    Object.freeze(this)
  }

  /** Prove the cleartexts and make the verb's change, resolving the gate, or the bank a birth writes.
   * A gating is attempted once, and vacated whatever the outcome: make another for the next try.
   */
  async attempt(): Promise<ResolvedT> {
    try {
      if (this.#isSpent) { throw Throwers.gatingSpent() }
      this.#isSpent = true
      return await this.#body(this.#cleartexts)
    } finally {
      this.vacate()
    }
  }

  /** {@link attempt}, resolving an `Outcome` instead of throwing. */
  tryAttempt(): Promise<Outcome.Outcome<ResolvedT>> { return Outcome.outcomeOf(() => this.attempt()) }

  /** Zero the gating's passkey answers and drop its passphrases: an attempt refuses after. */
  vacate(): void {
    zeroAnswer(this.#cleartexts.passkeyCleartext)
    zeroAnswer(this.#cleartexts.nextPasskeyCleartext)
    this.#cleartexts = {}
    this.#isSpent    = true
  }

  /** `'[gating]'`, so `JSON.stringify` writes no cleartext. */
  toJSON(): string { return GatingMarker }

  /** `'[gating]'`, so a template string or `String()` writes no cleartext. */
  toString(): string { return GatingMarker }

  // Node's `util.inspect`, and the consoles and test runners built on it, ask for this symbol; keyed with Symbol.for, it
  // needs no import of Node's.
  /** `'[gating]'`, for Node's inspect. */
  [Symbol.for('nodejs.util.inspect.custom')](): string { return GatingMarker }
}
// --

// == [The form verbs' gatings]: BirthGating, UnlockGating, ReplacePassphraseGating, AddPasskeyGating, RevokePasskeyGating

/** A {@link Bank.birth} to attempt: make one with {@link Device.birthGating}. */
export class BirthGating extends Gating<Bank> {
  constructor(device: Device, params: FormData | BirthDna | BirthCleartexts, friend: BirthGatingFriend) {
    super(params, GatingChecks.birthGating, (given) => birthBank(device, given, friend))
  }
}

/** A {@link Gate.unlock} to attempt: make one with {@link Gate.unlockGating}. */
export class UnlockGating extends Gating<Gate> {
  constructor(gate: Gate, params: FormData | UnlockDna | UnlockCleartexts, friend: Omit<GateGatingFriend, 'putGate'>) {
    super(params, GatingChecks.unlockGating, (given) => unlockGate(gate, given, friend))
  }
}

/** A {@link Gate.replacePassphrase} to attempt: make one with {@link Gate.replacePassphraseGating}. */
export class ReplacePassphraseGating extends Gating<Gate> {
  constructor(gate: Gate, params: FormData | ReplacePassphraseDna | ReplacePassphraseCleartexts, friend: GateGatingFriend) {
    super(params, GatingChecks.replacePassphraseGating, (given) => replacePassphrase(gate, given, friend))
  }
}

/** A {@link Gate.addPasskey} to attempt: make one with {@link Gate.addPasskeyGating}. */
export class AddPasskeyGating extends Gating<Gate> {
  constructor(gate: Gate, params: FormData | AddPasskeyDna | AddPasskeyCleartexts, friend: GateGatingFriend) {
    super(params, GatingChecks.addPasskeyGating, (given) => addPasskey(gate, given, friend))
  }
}

/** A {@link Gate.revokePasskey} to attempt: make one with {@link Gate.revokePasskeyGating}. */
export class RevokePasskeyGating extends Gating<Gate> {
  constructor(gate: Gate, params: FormData | RevokePasskeyDna | RevokePasskeyCleartexts, friend: GateGatingFriend) {
    super(params, GatingChecks.revokePasskeyGating, (given) => revokePasskey(gate, given, friend))
  }
}
// --

// == [The gatings' bodies]: birthBank, unlockGate, replacePassphrase, addPasskey, revokePasskey

// Each body checks its gating's cleartexts, proves them, and makes its change through the gate's private verbs its friend
// carries. A cleartext goes only to its check, a strength check and a Proving builder, and a proving never leaves the body
// that built it but for those verbs (G9). Its gating vacates the cleartexts whatever the outcome (G2), and a body changes
// nothing where it refuses: a gate change puts the gate before it unlocks, so a refused put never unlocks.
//
// Two invariants hold of every gating:
// * Gatings are pragmatically idempotent: a gating whose intent is demonstrably satisfied may resolve with success. It is not
//   required to check that at every, or any, opportunity.
// * A gating's contract is in its name: a gating whose intent is met may succeed even where its inputs would otherwise have
//   been refused. (`revokePasskey` on a gate with no passkey proves, unlocks and writes nothing.)

// A birth writes each root over the record the device has of it, its tombstone or the shell: the bank's first life, or
// its next after its end, by the same puts.
/** Birth a new life of the bank of `device`'s scope, with the user's new passphrase and optional passkey, and resolve it unlocked.
 * Refuses `gate_made_elsewhere` where a live gate is already stored.
 */
async function birthBank(device: Device, cleartexts: unknown, friend: BirthGatingFriend): Promise<Bank> {
  device.demandEnabled()
  const { passphraseCleartext, passkeyCleartext } = CleartextChecks.birth.parse(cleartexts)
  const vaultMinder = device.bank.demandVaultMinder()
  const prior = vaultMinder.cachedRoots
  // The user must hear that their passphrase was not set: the live gate is another's.
  if (prior.gate.am === 'a') { throw Throwers.gateMadeElsewhere() }
  // A birth's life, its banktok among it, is minted here, one per gating.
  const gateLife = Bank.mintLife(prior.gate)
  const passphraseProving = await PassphraseProving.buildNovel(device, gateLife, passphraseCleartext)
  const passkeyProving    = passkeyCleartext ? await PasskeyProving.buildNovel(device, gateLife, passkeyCleartext) : null

  const main     = await passphraseProving.buildWayin(NOVEL)
  const passkey0 = await passkeyProving?.buildWayin(passphraseProving) ?? null
  // The root box is sealed under the lease the birth builds, against the life it minted. The lease is attached to the
  // device's bank, unlocking it, only once the gate in its VaultMinder is this one. Where the birth refuses, or the
  // vaultDB's answer is broken, the lease is evicted, and never attached.
  const gateRecord = Gate.makeRecord({ ...gateLife, wayins: { main, passkey0 } }, prior.gate)
  const lease = await friend.leaseByProving(passphraseProving, gateRecord)
  try {
    const root   = await lease.seal(BaseBox, prior.root, { sidecar: {} }, { whisper: {} })
    // The roots it answers, written or read, are then the Things of the device's bank, which shows them locked.
    const cited  = { gate: ThingChecks.thingCited.parse(prior.gate), root: ThingChecks.thingCited.parse(prior.root) }
    const answer = await vaultMinder.tryBirthBank({ ...device.scope, op: 'birth', cited, gate: gateRecord, root, track: vaultMinder.knownRoots, banktok: gateRecord.banktok })
    if (! answer.ok) { throw answer.err }
    // The user must hear that their passphrase was not set: the actual gate is another's.
    if (answer.val.gate.revtok !== gateRecord.revtok) { throw Throwers.gateMadeElsewhere() }
    const bank = device.bank.demandRootsLive()
    friend.attachLease(lease)
    return bank
  } catch (err) {
    lease.evict()
    throw err
  }
}

/** Unlock `gate` by its passphrase or its passkey. */
async function unlockGate(gate: Gate, cleartexts: unknown, friend: Omit<GateGatingFriend, 'putGate'>): Promise<Gate> {
  friend.demandEnabled()
  const proof  = CleartextChecks.unlock.parse(cleartexts)
  const proved = await provingOf(friend.provingDevice, priorOf(gate).record, proof)
  return await friend.unlockByProving(proved)
}

// Each gate change reads the revision it proves against before its first await, puts the gate's next revision over
// that one, then unlocks the gate under a lease citing the revision put. The bankKey does not change.

/** Replace the passphrase of `gate`, proved by the current passphrase or the passkey. */
async function replacePassphrase(gate: Gate, cleartexts: unknown, friend: GateGatingFriend): Promise<Gate> {
  friend.demandEnabled()
  const { proof, nextPassphraseCleartext } = CleartextChecks.replacePassphrase.parse(cleartexts)
  if (proof.passphraseCleartext === nextPassphraseCleartext) { throw Throwers.samePassphrase() }
  const prior = priorOf(gate)
  await checkStrength(friend.provingDevice, prior.record, nextPassphraseCleartext)
  const proved      = await provingOf(friend.provingDevice, prior.record, proof)
  const nextProving = await PassphraseProving.buildNovel(friend.provingDevice, prior.record, nextPassphraseCleartext)

  const main = await nextProving.buildWayin(proved)
  await friend.putGate(nextGateAsk(prior, { main, passkey0: prior.passkey0 }, 'replace_passphrase'))
  return await friend.unlockByProving(proved)
}

/** Add a passkey to `gate`, proved by its passphrase.
 * Refuses while the gate already has a passkey.
 */
async function addPasskey(gate: Gate, cleartexts: unknown, friend: GateGatingFriend): Promise<Gate> {
  friend.demandEnabled()
  const { passphraseCleartext, nextPasskeyCleartext } = CleartextChecks.addPasskey.parse(cleartexts)
  gate.demandPasskeyAddable()
  const prior = priorOf(gate)
  const proved         = await PassphraseProving.buildStored(friend.provingDevice, prior.record, passphraseCleartext)
  const passkeyProving = await PasskeyProving.buildNovel(friend.provingDevice, prior.record, nextPasskeyCleartext)

  const passkey0 = await passkeyProving.buildWayin(proved)
  await friend.putGate(nextGateAsk(prior, { main: prior.main, passkey0 }, 'add_passkey'))
  return await friend.unlockByProving(proved)
}

/** Revoke the passkey of `gate`, proved by its passphrase or the passkey.
 * With no passkey, the proof unlocks the gate and nothing is written.
 */
async function revokePasskey(gate: Gate, cleartexts: unknown, friend: GateGatingFriend): Promise<Gate> {
  friend.demandEnabled()
  const proof  = CleartextChecks.revokePasskey.parse(cleartexts)
  const prior  = priorOf(gate)
  const proved = await provingOf(friend.provingDevice, prior.record, proof)

  if (prior.passkey0 !== null) { await friend.putGate(nextGateAsk(prior, { main: prior.main, passkey0: null }, 'revoke_passkey')) }
  return await friend.unlockByProving(proved)
}
// --

// == [A body's helpers]: Prior, priorOf, checkStrength, provingOf, nextGateAsk

/** The revision of a gate a gate change proves against: its record, which the write cites and a proving is given, and its wayins. */
interface Prior {
  record:   LiveOf<GateRecord>
  main:     Wayin
  passkey0: Wayin | null
}

/** The revision `gate` models now, as a gating proves against it and a gate change carries it forward. Refuses a gate that is not live. */
function priorOf(gate: Gate): Prior {
  const { main, passkey0 } = gate
  return { record: GateChecks.live.parse(gate), main, passkey0 }
}

/** Refuse `weak_passphrase` unless `device`'s strength checker judges `passphraseCleartext` strong for the bank of `scope`. */
async function checkStrength(device: ProvingDevice, scope: BankScope, passphraseCleartext: string): Promise<void> {
  const verdict = await Proving.judgeStrength(device, scope, passphraseCleartext)
  if (! verdict.strong) { throw Throwers.weakPassphrase(verdict.reason) }
}

/** The proving of `proof`, built against `gate`'s passphrase wayin or its passkey wayin, whichever `proof` is for. */
function provingOf(device: ProvingDevice, gate: ProvableGate, proof: ProvedCleartexts): Promise<Proving> {
  if (proof.passphraseCleartext === undefined) { return PasskeyProving.buildStored(gate, proof.passkeyCleartext) }
  return PassphraseProving.buildStored(device, gate, proof.passphraseCleartext)
}

// The ask cites the revision the gating proved against, never the gate as it stands at the write: a gate change landed
// meanwhile is refused as stale, and the proof unlocks nothing.
/** The draft put ask that writes the revision after `prior`, with `wayins`, over `prior`, under the storage `policy`. */
function nextGateAsk(prior: Prior, wayins: GateDna['wayins'], policy: EX.StoragePolicy): Omit<PutAskDraft<GateRecord>, 'track' | 'banktok'> {
  return { cited: prior.record, record: Gate.makeNextRecord(prior.record, wayins), options: { policies: [policy] } }
}
// --

// == [Adopting and vacating]: vacateHanded, adoptedCleartextsOf, handedCleartextsOf, extractSecretFields, isInCleartextNames, adoptedAnswerOf, isAnswerish, zeroAnswer, zeroBytes

/** Clear the cleartexts in `handed`, whichever form verb it was given to, as a gating made and vacated at once would: a `FormData` loses its secret fields, and each passkey answer's PRF bytes are zeroed.
 * Anything it cannot read as a form or a dna is left as it is, and it never throws.
 */
export function vacateHanded(handed: unknown): void {
  try {
    const { passkeyCleartext, nextPasskeyCleartext } = adoptedCleartextsOf(handed, GatingChecks.anyGating)
    zeroAnswer(passkeyCleartext)
    zeroAnswer(nextPasskeyCleartext)
  } catch {
    // adoptedCleartextsOf clears what it took in before it refuses: nothing is left to clear.
  }
}

/** A copy of the cleartexts in `params` the gating owns, each passkey answer adopted, checked only for its fields.
 * A throw that is not a VaultError, such as a host's getter throwing, is replaced by one that carries nothing of it.
 */
function adoptedCleartextsOf(params: unknown, dnaCheck: DnaCheck): GatingCleartexts {
  // Declared outside the try, so a refusal zeroes the gating's copies of the passkey answers too (G2).
  let passkeyCleartext:     unknown
  let nextPasskeyCleartext: unknown
  try {
    const handed = handedCleartextsOf(params, dnaCheck)
    // The passkey answers are adopted before the fields are checked, so a refusal leaves none of the host's PRF bytes unzeroed.
    passkeyCleartext     = adoptedAnswerOf(handed.passkeyCleartext)
    nextPasskeyCleartext = adoptedAnswerOf(handed.nextPasskeyCleartext)
    // Typed as the host declared them: each body judges the values it takes.
    const given = CleartextChecks.gatingArgs.parse(handed)
    return omitBy({ ...given, passkeyCleartext, nextPasskeyCleartext }, (val) => val === undefined) as GatingCleartexts
  } catch (err) {
    zeroAnswer(passkeyCleartext)
    zeroAnswer(nextPasskeyCleartext)
    throw Errors.isVaultError(err) ? err : Throwers.cleartextsThrew()
  }
}

// A bag that names any field `…Cleartext` is used as given, so the cleartexts handed to `unlock(cleartexts)` and the
// other form verbs need no renaming.
/** The cleartexts `params` hands its gating, in the names its body takes: a form's secret fields, taken out of it, or a dna's fields, renamed by `dnaCheck`. */
function handedCleartextsOf(params: unknown, dnaCheck: DnaCheck): HandedCleartexts {
  if (params instanceof FormData) { return dnaCheck.parse(extractSecretFields(params)) }
  if (isInCleartextNames(params)) { return params as HandedCleartexts }
  return dnaCheck.parse(params)
}

// React keeps an action's FormData as the form's status (`useFormStatus().data`) and in the action's queued update; a
// field deleted before the action's first await is in neither.
/** The text of each of `form`'s {@link FormSecretFieldnames}, by fieldname, each deleted from `form`, used or not. */
function extractSecretFields(form: FormData): Partial<Record<typeof FormSecretFieldnames[number], unknown>> {
  const extracted: Partial<Record<typeof FormSecretFieldnames[number], unknown>> = {}
  for (const fieldname of FormSecretFieldnames) {
    const val = form.get(fieldname)
    form.delete(fieldname)
    if (val !== null) { extracted[fieldname] = val }
  }
  return extracted
}

/** True of an object that names any field `…Cleartext`: cleartexts in the names a gating's body takes. */
function isInCleartextNames(params: unknown): boolean {
  return (typeof params === 'object') && (params !== null) && Object.keys(params).some((fieldname) => fieldname.endsWith('Cleartext'))
}

// Every object kept is the gating's own, its fields read once here, so nothing a vacate reaches can be a host's getter.
/** Copy `answer` with PRF bytes of its own, and zero the PRF bytes of `answer` itself (G2). Anything but an object is returned as given. */
function adoptedAnswerOf(answer: unknown): unknown {
  if ((typeof answer !== 'object') || (answer === null)) { return answer }
  const adopted: { prfBytes?: unknown } = { ...answer }
  const { prfBytes } = adopted
  if (Validator.isBytes(prfBytes)) { adopted.prfBytes = new Uint8Array(prfBytes) }
  zeroBytes(prfBytes)
  return adopted
}

/** True of an object whose PRF bytes are bytes the gating can copy and zero. */
function isAnswerish(answer: unknown): answer is GX.PasskeyAnswer {
  return (typeof answer === 'object') && (answer !== null) && Validator.isBytes((answer as { prfBytes?: unknown }).prfBytes)
}

/** Zero the PRF bytes of `answer`, the gating's own, if it has any. */
function zeroAnswer(answer: unknown): void {
  if (isAnswerish(answer)) { answer.prfBytes.fill(0) }
}

/** Zero `bytes` where they are a view or an ArrayBuffer, of this realm or another's. */
function zeroBytes(bytes: unknown): void {
  // A view, of this realm or another's (an iframe, jsdom): ArrayBuffer.isView reads the internal slot, where instanceof would miss it.
  if (ArrayBuffer.isView(bytes)) { new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength).fill(0) }
  // A bare ArrayBuffer, as WebAuthn hands the PRF output, judged by its tag for the same reason.
  if (Object.prototype.toString.call(bytes) === '[object ArrayBuffer]') { new Uint8Array(bytes as ArrayBuffer).fill(0) }
}
// --
