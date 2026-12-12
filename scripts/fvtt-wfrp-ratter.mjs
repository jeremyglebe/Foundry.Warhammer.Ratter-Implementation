// src/module/constants.ts
var e = "fvtt-wfrp-ratter", t = "drowsy", n = "Drowsy's WFRP4e Ratter Implementation", r = "fvtt-wfrp-ratter.special-r11-mutants-tables", i = "mutantsHandbookChaosSpawn", a = "mutantsHandbookPendingCorruption", o = "mutantsHandbookPendingMutation", s = {
	dwarf: "ueEWO9920dCmA7qP",
	elf: "X4hMeYoCFx77QIvv",
	gnome: "gktszioKqcA637wH",
	halfling: "4QnKxakvIARiyqAq",
	human: "2XUdBDbSoynCvCoL",
	ogre: "5hidSDB0YHyyrTVi"
}, c = "AAOqrs1CNIgUk5OI", l = {
	major: {
		mental: "oDBJER6WRFUUCBZX",
		physical: "T0RrHIA3JIYZqlvF"
	},
	minor: {
		mental: "wAgVEmE8c1c2mxRI",
		physical: "uNVEtSgHB0pqquzM"
	},
	trivial: {
		mental: "720DtHbXYchWhSx1",
		physical: "baHAuTz7BJJlvED1"
	}
}, u = {
	khorne: "ymLfyXm3vCnKqMqV",
	nurgle: "rG3ht32Wh5SAVuNz",
	slaanesh: "QHWmoKtujyUHxfG1",
	tzeentch: "MuS2keCF2SFOZYCg"
}, d = {
	khorne: "xYZjhCQJutOjg9d2",
	nurgle: "0Cou1rcMlV2EKpES",
	slaanesh: "2Y3sAdXUrS0RElg8",
	tzeentch: "nRyJeXxAsuOe5gdV"
}, f = {
	dwarf: "dwarf",
	elf: "elf",
	gnome: "gnome",
	halfling: "halfling",
	helf: "elf",
	"high elf": "elf",
	"high-elf": "elf",
	human: "human",
	ogre: "ogre",
	welf: "elf",
	"wood elf": "elf",
	"wood-elf": "elf"
};
function ee(e) {
	return f[e.trim().toLowerCase()];
}
function p(e) {
	let t = e.trim().toLowerCase();
	if (t.startsWith("physical")) return "physical";
	if (t.startsWith("mental")) return "mental";
}
function te(e) {
	let t = e.trim().toLowerCase();
	if (t.startsWith("trivial")) return "trivial";
	if (t.startsWith("minor")) return "minor";
	if (t.startsWith("major")) return "major";
	if (t.includes("chosen")) return "chosen";
}
function ne(e) {
	return Math.min(Math.max(0, Math.floor(e)), 4) * 10;
}
function re(e, t) {
	return e === "physical" ? t.toughness : t.willpower;
}
function ie(e, t) {
	return Math.max(0, e - Math.max(0, t));
}
function ae(e) {
	let t = 0, n = 0;
	for (let r of e) {
		let e = p(r);
		e === "mental" ? t += 1 : e === "physical" && (n += 1);
	}
	return {
		mental: t,
		physical: n,
		total: e.length
	};
}
function oe(e, t) {
	let n = [];
	return e.physical > t.toughness && n.push("physical"), e.mental > t.willpower && n.push("mental"), n;
}
// src/module/wfrp/mutants-handbook/document-helpers.ts
function m(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function h(e) {
	return e.trim().toLowerCase();
}
function se(e, n) {
	return e.flags?.[t]?.[n];
}
function ce(e) {
	let t = e.itemTypes, n = Object.values(t ?? {}).flatMap((e) => e ?? []), r = [];
	try {
		r = Array.from(e.items);
	} catch {}
	return [...r, ...n].filter((e, t, n) => n.findIndex((t) => t === e || typeof e.id == "string" && e.id.length > 0 && t.id === e.id) === t);
}
function g(e) {
	return e.flags?.drowsy?.mutantsHandbookRetired === !0 || e.flags?.drowsy?.mutantsHandbookPossessionRemoved === !0;
}
function _(e, t) {
	return (e.itemTypes.mutation ?? []).filter((e) => (t === void 0 || e.id !== t) && !g(e));
}
function v(e) {
	return typeof e == "string" ? [h(e)] : Array.isArray(e) ? e.filter((e) => typeof e == "string").map(h) : [];
}
function le(e) {
	let t = se(e, "mutationAutomation");
	if (!m(t)) return;
	let n = t.state;
	if (!m(n)) return;
	let r = n.acquisition;
	if (m(r) && r.status === "resolved") return m(r.selections) ? r.selections : void 0;
}
function y(e, t, n) {
	let r = le(e);
	if (!r) return !1;
	let i = new Set(n.map(h));
	return v(r[t]).some((e) => i.has(e));
}
function ue(e, t, n) {
	let r = h(t);
	return _(e, n).find((e) => h(e.name) === r);
}
function de(e, t) {
	let n = h(t);
	return ce(e).some((e) => {
		if (e.type !== "talent" || typeof e.name != "string") return !1;
		let t = h(e.name);
		return t === n || t.startsWith(`${n} (`);
	});
}
function fe(e, t) {
	let n = e;
	for (let e of t) {
		if (!m(n)) return;
		n = n[e];
	}
	return n;
}
function pe(e) {
	let t = e.currentCareer, n = [...m(t) ? [t] : [], ...ce(e).filter((e) => e.type === "career" && fe(e.system, ["current", "value"]) === !0)];
	for (let e of n) {
		let t = fe(e, [
			"system",
			"careergroup",
			"value"
		]);
		if (typeof t == "string" && t.trim().length > 0) return h(t);
	}
}
function me(e, t) {
	return _(e, t).some((e) => ["additional extremities", "additional limbs"].includes(h(e.name)) && y(e, "limb", ["legs"]));
}
function he(e, t) {
	return _(e, t).some((e) => ["additional extremities", "additional limbs"].includes(h(e.name)) && y(e, "limb", ["arms"]));
}
// src/module/wfrp/mutants-handbook/chosen-patrons.ts
var ge = [
	"khorne",
	"nurgle",
	"slaanesh",
	"tzeentch"
];
function _e(e) {
	return `Chosen of ${e.charAt(0).toUpperCase()}${e.slice(1)}`;
}
function ve(e) {
	if (e.type !== "trait") return;
	let n = e.flags?.[t]?.mutantsHandbookChosenPatron;
	return ge.find((e) => e === n) || ge.find((t) => h(e.name) === h(_e(t)));
}
function b(e) {
	return [...new Set(Array.from(e.items).map(ve).filter((e) => e !== void 0))];
}
function x(e) {
	let t = b(e);
	return t.length === 1 ? t[0] : void 0;
}
async function ye(t, n) {
	if (b(t).includes(n)) return;
	let r = `Compendium.${e}.special-r11-mutants-items.Item.${d[n]}`, i = await fromUuid(r);
	if (!i || i.type !== "trait") throw Error(`The required ${_e(n)} Trait is unavailable.`);
	let a = i.toObject();
	if (delete a._id, delete a._key, (await t.createEmbeddedDocuments("Item", [a], { skipSpecialisationChoice: !0 })).length !== 1) throw Error(`Foundry prevented ${_e(n)} from being added to ${t.name}.`);
}
// src/module/wfrp/mutants-handbook/actor-state.ts
function S(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	return t.type === "character" && typeof t.name == "string" && typeof t.uuid == "string" && typeof t.createEmbeddedDocuments == "function" && typeof t.deleteEmbeddedDocuments == "function" && typeof t.getFlag == "function" && typeof t.has == "function" && typeof t.setupCharacteristic == "function" && typeof t.setupSkill == "function" && typeof t.update == "function" && typeof t.updateEmbeddedDocuments == "function";
}
function C(e) {
	let t = h(e.name);
	return t === "possessed" || t.startsWith("possessed (");
}
function be(e) {
	let n = b(e).length > 0 || x(e) !== void 0;
	return ae((e.itemTypes.mutation ?? []).filter((e) => !g(e) && !(n && C(e))).flatMap((e) => {
		let n = e.flags?.[t]?.level;
		return Array(typeof n == "number" && Number.isSafeInteger(n) && n > 0 ? n : 1).fill(e.system.mutationType.value);
	}));
}
function xe(e) {
	return (e.itemTypes.mutation ?? []).some((e) => C(e) && !g(e));
}
function Se(e) {
	return e.flags?.[t]?.[i] === !0;
}
async function Ce(e) {
	let t = (e.itemTypes.mutation ?? []).filter((e) => C(e) && !g(e)).map((e) => e.id);
	if (t.length !== 0 && (await e.deleteEmbeddedDocuments("Item", t), (e.itemTypes.mutation ?? []).some((e) => t.includes(e.id)))) throw Error(`Foundry prevented Possessed from being removed for ${e.name}.`);
}
// src/module/wfrp/mutants-handbook/acquisition-eligibility.ts
var we = /* @__PURE__ */ new Set([
	"bachtrachian suckers",
	"bestial legs",
	"centauroid",
	"clubfoot",
	"hopper",
	"prehensile feet",
	"unnatural legs"
]);
function Te(e, t) {
	let n = /* @__PURE__ */ new Set(["left", "right"]), r = !1;
	for (let i of _(e, t)) {
		let e = h(i.name), t = le(i);
		if (e === "razor-sharp claws" && n.clear(), e === "pincer claw") {
			let e = v(t?.["pincer-hand"]);
			e.length === 0 && (r = !0);
			for (let t of e) (t === "left" || t === "right") && n.delete(t);
		}
		if (e === "beweaponed extremities") {
			let e = v(t?.arms);
			if (e.includes("both")) n.clear();
			else if (e.includes("one")) {
				let e = v(t?.["weapon-side"]);
				e.length === 0 && (r = !0);
				for (let t of e) (t === "left" || t === "right") && n.delete(t);
			} else r = !0;
		}
		if (e === "atrophy" && y(i, "atrophied-part", ["arm", "hand"])) {
			let e = v(t?.["atrophy-side"]);
			e.length === 0 && (r = !0);
			for (let t of e) (t === "left" || t === "right") && n.delete(t);
		}
	}
	return {
		ambiguous: r,
		extraArms: he(e, t),
		primaryHands: n
	};
}
function Ee(e, t, n, r, i) {
	return _(e, i).some((e) => h(e.name) === h(t) && y(e, n, r));
}
function w(e) {
	return {
		kind: "eligibility",
		message: e
	};
}
function De(e, t, n) {
	let r = h(t.name), i = [];
	if (r === "chosen one" && de(e, "Arcane Magic") && i.push(w(`${t.name} cannot be acquired with Arcane Magic.`)), r === "false wizard") {
		x(e) === "khorne" && i.push(w(`${t.name} cannot be acquired by a Chosen of Khorne.`));
		let n = ["Bless", "Invoke"].filter((t) => de(e, t));
		n.length > 0 && i.push(w(`${t.name} cannot be acquired with ${n.join(" or ")}.`));
	}
	if (r === "malign sorcerer" && x(e) === "khorne" && i.push(w(`${t.name} cannot be acquired with Khorne as patron.`)), r === "prince of nothing") {
		let n = pe(e);
		n === "noble" ? i.push(w(`${t.name} cannot be acquired by an actual Noble.`)) : n === void 0 && i.push(w(`Confirm that ${e.name} is not an actual Noble before acquiring ${t.name}.`));
	}
	if (r === "headless") {
		let r = ue(e, "Elongated Limbs", n);
		r && y(r, "limb", ["neck"]) && i.push(w(`${t.name} cannot be acquired with Elongated Limbs (Neck).`));
	}
	if (r === "wings" && Ee(e, "Wings", "wing-size", ["huge"], n) && i.push(w(`${t.name} cannot be acquired again after reaching Huge wings.`)), r === "beweaponed extremities" && Ee(e, "Beweaponed Extremities", "arms", ["both"], n) && i.push(w(`${t.name} cannot be acquired again because a prior acquisition transformed both arms.`)), r === "pincer claw" || r === "razor-sharp claws") {
		let r = Te(e, n);
		r.primaryHands.size === 0 && !r.extraArms && !r.ambiguous ? i.push(w(`${t.name} requires at least one ordinary clawless hand.`)) : (r.primaryHands.size === 0 || r.extraArms || r.ambiguous) && i.push(w(`Confirm that ${e.name} has an ordinary clawless hand that can receive ${t.name}; non-left/right or legacy hand anatomy cannot be inferred safely.`));
	}
	return r === "overgrown arm" && he(e, n) && i.push(w(`Confirm which arm receives ${t.name}; resolved extra arms are not limited to the tracked left/right choices.`)), we.has(r) && ue(e, "Blob", n) && !me(e, n) && i.push(w(`${t.name} alters legs, but ${e.name} has Blob and no resolved Additional Extremities (Legs).`)), i;
}
// src/module/wfrp/mutants-handbook/acquisition-blocks.ts
function Oe(e) {
	return e.filter((t, n) => e.findIndex((e) => e.kind === t.kind && e.message === t.message) === n);
}
function ke(e, t, n) {
	let r = _(e, n), i = r.filter((e) => h(e.name) === h(t.name)).length, a = t.acquisition?.max, o = [];
	a !== void 0 && i >= a && o.push({
		kind: "maximum",
		message: `${t.name} has reached its acquisition maximum of ${a}.`
	}), o.push(...De(e, t, n));
	for (let e of t.acquisition?.conflicts ?? []) r.some((t) => h(t.name) === h(e)) && o.push({
		kind: "conflict",
		message: `${t.name} conflicts with the existing ${e} mutation.`
	});
	return Oe(o);
}
// src/module/wfrp/mutants-handbook/mutation-results.ts
function Ae(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	return t.type === "mutation" && typeof t.name == "string" && typeof t.toObject == "function" && !!t.system;
}
function je(e) {
	let t = e.toObject();
	return delete t._id, delete t._key, delete t._stats, delete t.folder, delete t.ownership, t;
}
function Me(e) {
	return {
		data: {
			effects: [],
			flags: { [t]: {
				patron: "khorne",
				sourceDocument: "The Mutant's Handbook"
			} },
			img: e.img ?? "modules/fvtt-wfrp-ratter/icons/mutations/mutants-handbook-mutation.png",
			name: e.name,
			system: {
				description: { value: e.description },
				gmdescription: { value: "" },
				modifier: { value: "" },
				modifiesSkills: { value: !1 },
				mutationType: { value: "mental" },
				source: { value: "The Mutant's Handbook" }
			},
			type: "mutation"
		},
		name: e.name,
		nature: "mental"
	};
}
async function T(e, n) {
	if (!e.documentUuid) {
		if (n === "khorne" && e.name.trim().toLowerCase() === "prejudice") return Me(e);
		throw Error(`The table result ${e.name} does not link to a mutation Item.`);
	}
	let r = await fromUuid(e.documentUuid);
	if (!Ae(r)) throw Error(`The table result ${e.name} does not resolve to a mutation Item.`);
	let i = p(r.system.mutationType.value);
	if (!i) throw Error(`The mutation ${r.name} has no physical or mental classification.`);
	let a = r.flags?.[t]?.mutationAutomation?.acquisition;
	return {
		...a ? { acquisition: a } : {},
		data: je(r),
		name: r.name,
		nature: i
	};
}
// src/module/wfrp/mutants-handbook/updates.ts
async function E(e, t) {
	if (!await e.update(t, { skipCorruption: !0 })) throw Error(`Foundry prevented the required update to ${e.name}.`);
}
// src/module/wfrp/mutants-handbook/pending-corruption.ts
var Ne = `flags.${t}.${a}`, D = `flags.${t}.-=${a}`, Pe = `flags.${t}.${o}`;
function Fe(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Ie(e) {
	return e === "mental" || e === "physical";
}
function Le(e) {
	if (Fe(e) && e.version === 1 && (e.kind === "test" && typeof e.messageId == "string" || e.kind === "mutation" && typeof e.actorUuid == "string" && typeof e.mutationName == "string" && Ie(e.nature) && typeof e.token == "string")) return e;
}
function O(e) {
	return Le(e.flags?.[t]?.[a]);
}
function Re(e) {
	return O(e) !== void 0;
}
async function ze(e, t) {
	await E(e, { [Ne]: {
		kind: "test",
		messageId: t,
		version: 1
	} });
}
async function Be(e) {
	await E(e, { [D]: null });
}
function Ve(e) {
	let n = e.flags?.[t]?.[o], r = Le(n);
	return r?.kind === "mutation" ? r : void 0;
}
function He(e, t) {
	let n = e[t];
	if (Fe(n)) return n;
	let r = {};
	return e[t] = r, r;
}
function Ue(e, n) {
	let r = crypto.randomUUID().replaceAll("-", "").slice(0, 16), i = typeof e.img == "string" ? e.img : "icons/svg/aura.svg", s = n.nature === "physical" ? "t" : "wp", c = JSON.stringify(n.name), l = JSON.stringify(n.nature);
	return {
		_id: r,
		changes: [],
		description: "",
		disabled: !1,
		duration: {},
		flags: {
			[t]: { scope: "corruption-card" },
			wfrp4e: {}
		},
		img: i,
		name: `${n.name} — Corruption Acquisition`,
		origin: null,
		statuses: [],
		tint: "#ffffff",
		transfer: !0,
		type: "base",
		system: {
			sourceData: {},
			transferData: {
				area: { aura: {} },
				avoidTest: { value: "none" },
				documentType: "Actor",
				equipTransfer: !1,
				prompt: !1,
				type: "document"
			},
			scriptData: [{
				async: !0,
				label: `Resolve ${n.name} Corruption Card`,
				options: {
					deleteEffect: !0,
					dialog: {
						activateScript: "",
						hideScript: "",
						submissionScript: "",
						targeter: !1
					},
					immediate: { deleteEffect: !0 }
				},
				trigger: "immediate",
				script: `const options = args.options ?? {};
const actor = this.actor;
const flagScope = "${t}";
const pending = this.item.flags[flagScope].${o};
const expected = actor.flags?.[flagScope]?.["${a}"];
const mutationName = ${c};
if (pending.actorUuid !== actor.uuid || pending.mutationName !== mutationName || pending.nature !== ${l} || expected?.kind !== "mutation" || expected.token !== pending.token) {
  ui.notifications.warn(mutationName + " is no longer the pending mutation for " + actor.name + ".");
  options.abortItemCreation = true;
  return false;
}
const resilience = Number(actor.system.status.resilience.value ?? 0);
if (resilience > 0 && await foundry.applications.api.DialogV2.confirm({
  window: {title: "Resist " + mutationName},
  content: "<p>Spend 1 Resilience to resist " + mutationName + "?</p>",
  yes: {label: "Spend Resilience"},
  no: {label: "Keep Mutation"},
  rejectClose: false
})) {
  const loss = Math.max(0, Number(actor.system.characteristics.${s}.bonus ?? 0));
  const updated = await actor.update({
    ["flags." + flagScope + ".-=${a}"]: null,
    "system.status.corruption.value": Math.max(0, Number(actor.system.status.corruption.value) - loss),
    "system.status.resilience.value": resilience - 1
  });
  if (!updated) throw new Error("Foundry did not save " + actor.name + "'s Resilience and Corruption.");
  options.abortItemCreation = true;
  await ChatMessage.create({content: "<p><strong>" + actor.name + "</strong> spends Resilience and resists <strong>" + mutationName + "</strong>.</p>"});
  return false;
}
return true;`
			}],
			zone: {}
		}
	};
}
function We(e, n) {
	let r = crypto.randomUUID().replaceAll("-", "").slice(0, 16), i = typeof e.img == "string" ? e.img : "icons/svg/aura.svg", s = JSON.stringify(n.name);
	return {
		_id: r,
		changes: [],
		description: "",
		disabled: !1,
		duration: {},
		flags: {
			[t]: { scope: "corruption-card" },
			wfrp4e: {}
		},
		img: i,
		name: `${n.name} — Corruption Acquisition Outcome`,
		origin: null,
		statuses: [],
		tint: "#ffffff",
		transfer: !0,
		type: "base",
		system: {
			sourceData: {},
			transferData: {
				area: { aura: {} },
				avoidTest: { value: "none" },
				documentType: "Actor",
				equipTransfer: !1,
				prompt: !1,
				type: "document"
			},
			scriptData: [{
				async: !0,
				label: `Return ${n.name} Corruption Card If Refused`,
				options: {
					deleteEffect: !0,
					immediate: { deleteEffect: !0 }
				},
				trigger: "immediate",
				script: `const options = args.options ?? {};
if (!options.abortItemCreation) return;
const actor = this.actor;
const flagScope = "${t}";
const pending = this.item.flags[flagScope].${o};
const expected = actor.flags?.[flagScope]?.["${a}"];
if (expected?.kind !== "mutation" || expected.token !== pending.token) return;
const mutationName = ${s};
const testMessage = pending.testMessageId ? game.messages.get(pending.testMessageId) : undefined;
const cleared = await actor.update({["flags." + flagScope + ".-=${a}"]: null});
if (!cleared) throw new Error("Foundry did not clear " + actor.name + "'s pending mutation.");
if (testMessage) {
  const restored = await actor.update({["flags." + flagScope + ".${a}"]: {kind: "test", messageId: testMessage.id, version: 1}});
  if (!restored) throw new Error("Foundry did not restore " + actor.name + "'s Corruption Test.");
  const reopened = await testMessage.update({["flags." + flagScope + ".mutantsHandbookCorruptionFlow.status"]: "pending"});
  if (!reopened) throw new Error("Foundry did not reopen the Corruption Test card.");
}
const escape = foundry.utils.escapeHTML;
await ChatMessage.create({content: "<p><strong>" + escape(actor.name) + "</strong> did not gain <strong>" + escape(mutationName) + "</strong>. " + (testMessage ? "Press Continue on the Corruption Test card to roll a new mutation." : "Resolve this Corruption manually.") + "</p>"});`
			}],
			zone: {}
		}
	};
}
function Ge(e, n) {
	let r = structuredClone(e.data), i = He(He(r, "flags"), t);
	return i[o] = n, Array.isArray(r.effects) && (r.effects = [
		Ue(r, e),
		...r.effects,
		We(r, e)
	]), r;
}
async function Ke(e, t) {
	let n = O(e), r = {
		actorUuid: e.uuid,
		kind: "mutation",
		mutationName: t.name,
		nature: t.nature,
		...n?.kind === "test" ? { testMessageId: n.messageId } : {},
		token: crypto.randomUUID(),
		version: 1
	}, i = new Item.implementation(Ge(t, r));
	await E(e, { [D]: null }), await E(e, { [Ne]: r });
	try {
		await i.postItem(void 0, n?.kind === "test" ? { "flags.wfrp4e.sourceMessageId": n.messageId } : void 0);
	} catch (t) {
		throw await E(e, { ...n ? { [Ne]: n } : { [D]: null } }), t;
	}
}
// src/module/wfrp/mutants-handbook/messages.ts
function k(e, t) {
	if (!game) throw Error("Foundry game global is unavailable while formatting a mutation message.");
	return game.i18n.format(`FVTT_WFRP_RATTER.Mutations.${e}`, t);
}
async function A(e) {
	if (!game) throw Error("Foundry game global is unavailable while posting a mutation message.");
	try {
		let t = ChatMessage.applyMode({
			author: game.user.id,
			content: e
		}, "gm");
		await ChatMessage.create(t);
	} catch (e) {
		console.error("The Mutant's Handbook workflow could not create an informational message.", e);
	}
}
function j(e) {
	ui.notifications.warn(e);
}
function M(e) {
	let t = e instanceof Error ? e.message : String(e), n = game ? game.i18n.format("FVTT_WFRP_RATTER.Mutations.Error", { message: t }) : `The Mutant's Handbook mutation workflow failed: ${t}`;
	console.error(e), ui.notifications.error(n);
}
// src/module/wfrp/mutants-handbook/dialogs.ts
var qe = [
	"human",
	"dwarf",
	"elf",
	"halfling",
	"gnome",
	"ogre"
], Je = [
	"khorne",
	"nurgle",
	"slaanesh",
	"tzeentch"
];
function Ye(e) {
	return `${e.charAt(0).toUpperCase()}${e.slice(1)}`;
}
function Xe(e) {
	return e.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll("\"", "&quot;").replaceAll("'", "&#39;");
}
function Ze(e, t) {
	let n = [
		...e ? ["reroll this table result"] : [],
		...t ? ["accept it despite the warning"] : [],
		"cancel the mutation procedure"
	], r = n.length > 1 ? `${n.slice(0, -1).join(", ")} or ${n.at(-1)}` : n[0];
	return `${r.charAt(0).toUpperCase()}${r.slice(1)}.`;
}
async function Qe(e, t, n, r = !0) {
	let i = [
		...n ? [{
			action: "reroll",
			callback: () => "reroll",
			default: !0,
			label: "Reroll"
		}] : [],
		...r ? [{
			action: "accept",
			callback: () => "accept",
			default: !n,
			label: "Accept Anyway"
		}] : [],
		{
			action: "cancel",
			callback: () => "cancel",
			label: "Cancel"
		}
	], a = await foundry.applications.api.DialogV2.wait({
		buttons: i,
		content: `<div class="fvtt-wfrp-ratter-root"><div role="alert" class="fvtt-wfrp-ratter-warning"><span>${Xe(t.message)}</span></div><p>${Ze(n, r)}</p></div>`,
		rejectClose: !1,
		window: { title: `Review ${e}` }
	});
	return a === "accept" || a === "reroll" ? a : "cancel";
}
async function $e(e, t) {
	if (!game) throw Error("Foundry game global is unavailable while choosing a species profile.");
	let n = await foundry.applications.api.DialogV2.wait({
		buttons: qe.map((e) => ({
			action: e,
			label: Ye(e)
		})),
		content: game.i18n.format("FVTT_WFRP_RATTER.Mutations.UnknownSpeciesPrompt", {
			name: e,
			species: t || game.i18n.localize("FVTT_WFRP_RATTER.Mutations.UnknownSpecies")
		}),
		rejectClose: !1,
		window: { title: game.i18n.localize("FVTT_WFRP_RATTER.Mutations.UnknownSpeciesTitle") }
	});
	return qe.find((e) => e === n);
}
async function et(e) {
	if (!game) throw Error("Foundry game global is unavailable while choosing a Chaos patron.");
	let t = await foundry.applications.api.DialogV2.wait({
		buttons: Je.map((e) => ({
			action: e,
			label: Ye(e)
		})),
		content: game.i18n.format("FVTT_WFRP_RATTER.Mutations.PatronPrompt", { name: e }),
		rejectClose: !0,
		window: { title: game.i18n.localize("FVTT_WFRP_RATTER.Mutations.PatronTitle") }
	});
	return Je.find((e) => e === t);
}
async function tt(e, t) {
	if (!game) throw Error("Foundry game global is unavailable while spending Resilience.");
	return await foundry.applications.api.DialogV2.confirm({
		content: game.i18n.format("FVTT_WFRP_RATTER.Mutations.ResiliencePrompt", {
			mutation: t,
			name: e
		}),
		no: { label: game.i18n.localize("FVTT_WFRP_RATTER.Mutations.KeepMutation") },
		rejectClose: !1,
		window: { title: game.i18n.localize("FVTT_WFRP_RATTER.Mutations.ResilienceTitle") },
		yes: { label: game.i18n.localize("FVTT_WFRP_RATTER.Mutations.SpendResilience") }
	}) === !0;
}
// src/module/wfrp/mutants-handbook/outcomes.ts
function nt(e) {
	return {
		toughness: Number(e.system.characteristics.t.bonus),
		willpower: Number(e.system.characteristics.wp.bonus)
	};
}
function rt(e, t) {
	return re(t, nt(e));
}
function it(e) {
	return `${e.charAt(0).toUpperCase()}${e.slice(1)}`;
}
async function at(e, t) {
	return Number(e.system.status.resilience.value) > 0 && await tt(e.name, t);
}
async function ot(e, t, n, r = {}) {
	let i = {
		...r,
		"system.status.corruption.value": ie(Number(e.system.status.corruption.value), t)
	};
	n && (i["system.status.resilience.value"] = Math.max(0, Number(e.system.status.resilience.value) - 1)), await E(e, i);
}
async function st(e, t) {
	if (!game) throw Error("Foundry game global is unavailable while applying Chosen of Chaos.");
	let n = game.i18n.localize("FVTT_WFRP_RATTER.Mutations.ChosenOutcome");
	if (await at(e, n)) {
		let r = rt(e, t);
		return await ot(e, r, !0), await A(k("Resisted", {
			loss: r,
			mutation: n,
			name: e.name
		})), !0;
	}
	let r = await et(e.name);
	if (!r) return j(k("PatronRequired", { name: e.name })), !1;
	let i = xe(e), a = rt(e, t);
	if (await ye(e, r), await ot(e, a, !1), i && await Ce(e), await A(k("Chosen", {
		loss: a,
		name: e.name,
		patron: it(r)
	})), i) {
		let t = k("PossessedRemoved", { name: e.name });
		j(t), await A(t);
	}
	return !0;
}
// src/module/wfrp/mutants-handbook/patron-notes.ts
var ct = {
	khorne: "Use only Ape/Monkey, Bear, Boar/Pig, Bovine, Canine, or Goat/Sheep.",
	nurgle: "Use only Ape/Monkey, Bear, Boar/Pig, Bovine, Deer/Elk, Goat/Sheep, Horse/Camel, Insect, Pachyderm, or Spider.",
	slaanesh: "Use only Amphibian, Arthropod, Fish, Feline, Lizard/Snake, or Mollusca.",
	tzeentch: "Use only Bat, Bird, Fish, Insect, Mollusca, or Spider."
}, lt = {
	khorne: "Use only Daemonic, Mechanoid, or Metal.",
	nurgle: "Use only Daemonic, Fenbeast, or Undead.",
	slaanesh: "Use only Daemonic or Metal.",
	tzeentch: "Use only Daemonic or Mechanoid."
}, ut = {
	khorne: "Use only Destruction, Drugs, or Pain.",
	nurgle: "Use only Devotion, Gluttony, or Service.",
	slaanesh: "Use only Art, Lust, or Pain.",
	tzeentch: "Use only Gambling, Greed, or Theft."
}, dt = {
	khorne: "Use only Leathery Hide, Fur, or Metal.",
	slaanesh: "Use only Rubbery Skin, Scales, or Carapace."
}, ft = /* @__PURE__ */ new Set([
	"bestial arms",
	"bestial body",
	"bestial head",
	"bestial legs",
	"bestial limbs"
]), pt = /* @__PURE__ */ new Set([
	"unnatural arms",
	"unnatural body",
	"unnatural head",
	"unnatural legs",
	"unnatural limbs"
]);
function mt(e, t) {
	let n = t.trim().toLowerCase();
	if (ft.has(n)) return ct[e];
	if (pt.has(n)) return lt[e];
	if (n === "addiction") return ut[e];
	if (n === "mark of chaos") return `The mark is the Mark of ${e.charAt(0).toUpperCase()}${e.slice(1)}.`;
	if (n === "protective skin") return dt[e];
	if (e === "khorne" && n === "prejudice") return "This automation treats Prejudice as mental for Corruption reduction and mutation limits.";
	if (e === "nurgle" && n === "corrupted blood") return "The source attaches a mismatched footnote listing Leathery Hide, Bark, and Carapace; the GM must decide how to handle it.";
}
// src/module/wfrp/mutants-handbook/tables.ts
function ht(e) {
	return typeof e == "object" && !!e && "draw" in e;
}
async function gt(e) {
	let t = game?.packs.get(r);
	if (!t) throw Error(`The required compendium ${r} is unavailable.`);
	let n = await t.getDocument(e);
	if (!ht(n)) throw Error(`The required Mutant's Handbook table ${e} is unavailable.`);
	return n;
}
async function N(e, t, n = !0) {
	let r = (await (await gt(e)).draw({
		displayChat: n,
		messageMode: "gm",
		recursive: !0,
		...t ? { roll: new Roll(t) } : {}
	})).results[0];
	if (!r) throw Error(`The Mutant's Handbook table ${e} returned no result.`);
	return r;
}
function _t(e) {
	return N(s[e]);
}
function vt(e) {
	let t = ne(e);
	return N(c, t > 0 ? `1d100 + ${t}` : "1d100");
}
function yt(e, t) {
	return N(l[t][e], void 0, !1);
}
function bt(e) {
	return N(u[e], void 0, !1);
}
// src/module/wfrp/mutants-handbook/workflow.ts
function xt(e) {
	return `${e.charAt(0).toUpperCase()}${e.slice(1)}`;
}
async function St(e, t) {
	if (t !== "unassigned") return t;
	let n = await et(e.name);
	if (!n) j(k("PatronRequired", { name: e.name }));
	else return await ye(e, n), n;
}
var Ct = 20;
async function wt(e, t) {
	for (let n = 0; n <= Ct; n++) {
		let r = await t(), i = ke(e, r);
		if (i.length === 0) return r;
		let a = {
			kind: i[0].kind,
			message: i.map((e) => e.message).join(" ")
		}, o = await Qe(r.name, a, n < Ct, i.every((e) => e.kind === "eligibility"));
		if (o === "accept") return r;
		if (o === "cancel") return;
	}
}
async function Tt(e, t) {
	let n = await St(e, t);
	if (!n) return !1;
	let r = await wt(e, async () => T(await bt(n), n));
	if (!r) return !1;
	await Ke(e, r);
	let i = mt(n, r.name);
	return i && await A(k("PatronRestriction", {
		mutation: r.name,
		note: i,
		patron: xt(n)
	})), !0;
}
async function Et(e) {
	let t = e.system.details.species.value, n = ee(t) ?? await $e(e.name, t);
	if (!n) return j(k("SpeciesRequired", { name: e.name })), !1;
	let r = await _t(n), i = p(r.name);
	if (!i) throw Error(`The nature table returned an unrecognized result: ${r.name}.`);
	let a = await vt(be(e).total), o = te(a.name);
	if (!o) throw Error(`The severity table returned an unrecognized result: ${a.name}.`);
	if (o === "chosen") return st(e, i);
	let s = await yt(i, o);
	if (!s.documentUuid && te(s.name) === "chosen") return st(e, i);
	let c = (e) => {
		if (e.nature !== i) throw Error(`${e.name} does not match the rolled ${i} mutation table.`);
		return e;
	}, l = c(await T(s)), u = await wt(e, async () => {
		if (l) {
			let e = l;
			return l = void 0, e;
		}
		for (let e = 0; e < Ct; e++) {
			let e = await yt(i, o);
			if (e.documentUuid) return c(await T(e));
		}
		throw Error(`The ${i} ${o} table did not reroll a mutation Item.`);
	});
	return u ? (await Ke(e, u), !0) : !1;
}
async function Dt(e) {
	if (b(e).length > 1) return j(k("PatronConflict", { name: e.name })), !1;
	let t = x(e);
	return t ? Tt(e, t) : Et(e);
}
// src/module/wfrp/mutants-handbook/corruption-chat.ts
var Ot = "mutantsHandbookCorruptionFlow", kt = /* @__PURE__ */ new Set(), P = /* @__PURE__ */ new Map();
function F(e) {
	let n = e.flags?.[t]?.[Ot];
	if (typeof n != "object" || !n) return;
	let r = n;
	if (!(typeof r.actorUuid != "string" || r.status !== "complete" && r.status !== "pending" || r.version !== 1)) return r;
}
async function I(e, n) {
	if (typeof e.update != "function") throw Error("Foundry cannot store the Mutant's Handbook chat-card state.");
	await e.update({ [`flags.${t}.${Ot}`]: n });
}
async function At(e, t) {
	let n = t.context.messageId, r = n ? game?.messages.get(n) : void 0;
	if (!n || !r) throw Error("The Endurance Test did not create a chat message to continue from.");
	let i = r.system.test?.failed ?? t.failed;
	if (await I(r, {
		actorUuid: e.uuid,
		status: i ? "pending" : "complete",
		version: 1
	}), i) try {
		await ze(e, n);
	} catch (e) {
		throw await I(r, null), e;
	}
}
async function jt(e) {
	let t = F(e), n = e.id;
	if (!t || t.status !== "pending" || !n || kt.has(n)) return !1;
	kt.add(n);
	try {
		let r = await fromUuid(t.actorUuid);
		if (!S(r)) throw Error(`${t.actorUuid} no longer resolves to a WFRP4e character Actor.`);
		let i = O(r);
		if (i?.kind !== "test" || i.messageId !== n) throw Error(`${r.name} is no longer waiting on this Corruption Test.`);
		let a = e.system.test;
		if (!a) throw Error("The Corruption Test chat message no longer contains its WFRP Test data.");
		if (a.failed) {
			if (!await Dt(r)) return !1;
			let e = O(r);
			e?.kind === "test" && e.messageId === n && await Be(r);
		} else await Be(r);
		return await I(e, {
			...t,
			status: "complete"
		}), !0;
	} finally {
		kt.delete(n);
	}
}
async function Mt(e) {
	let t = e.system.test?.context.previousMessage;
	if (!t || !e.id) return !1;
	let n = game?.messages.get(t), r = n ? F(n) : void 0;
	if (!n || !r || r.status !== "pending") return !1;
	let i = await fromUuid(r.actorUuid);
	if (!S(i)) throw Error(`${r.actorUuid} no longer resolves to a WFRP4e character Actor.`);
	let a = e.system.test?.failed;
	if (typeof a != "boolean") return !1;
	await I(e, {
		actorUuid: r.actorUuid,
		status: a ? "pending" : "complete",
		version: 1
	});
	let o = O(i);
	return o?.kind === "test" && o.messageId === t && (a ? await ze(i, e.id) : await Be(i)), typeof n.delete == "function" ? await n.delete() : await I(n, null), !0;
}
async function Nt(e) {
	let t = e.id;
	if (!t) return !1;
	let n = P.get(t);
	if (n) return n;
	let r = Mt(e).finally(() => {
		P.delete(t);
	});
	return P.set(t, r), r;
}
function Pt(e) {
	return game?.user.isGM === !0 || e.isAuthor === !0;
}
function Ft(e, t) {
	let n = F(e);
	if (!n || e.system.test?.failed !== !1) return !1;
	if (!t.querySelector("[data-ratter-corruption-result=\"success\"]")) {
		let e = document.createElement("p");
		e.dataset.ratterCorruptionResult = "success", e.textContent = game.i18n.localize("FVTT_WFRP_RATTER.Mutations.CorruptionHeld"), (t.querySelector(".message-content") ?? t).append(e);
	}
	return n.status === "pending" && jt(e).catch(M), !0;
}
function It(e, t) {
	let n = F(e);
	if (Ft(e, t) || !n || n.status !== "pending" || e.system.test?.failed !== !0 || !Pt(e) || t.querySelector("[data-ratter-action=\"continue-corruption\"]")) return;
	let r = document.createElement("button");
	r.type = "button", r.classList.add("chat-button"), r.dataset.ratterAction = "continue-corruption", r.innerHTML = `<i class="fa-solid fa-forward"></i> ${game.i18n.localize("FVTT_WFRP_RATTER.Mutations.ContinueCorruption")}`, r.addEventListener("click", async () => {
		r.disabled = !0;
		try {
			await jt(e) || (r.disabled = !1);
		} catch (e) {
			r.disabled = !1, M(e);
		}
	}), (t.querySelector(".message-content") ?? t).append(r);
}
function Lt() {
	Hooks.on("createChatMessage", (e) => {
		Nt(e).catch(M);
	}), Hooks.on("renderChatMessageHTML", (e, t) => {
		if (typeof t != "object" || !t || !(t instanceof HTMLElement)) return;
		let n = e;
		It(n, t), !F(n) && n.system.test?.context.previousMessage && Nt(n).then(() => It(n, t)).catch(M);
	});
}
// src/module/wfrp/mutants-handbook/check.ts
var L = /* @__PURE__ */ new Set();
async function Rt(e) {
	let t = e.system.status.corruption;
	if (!(Number(t.value) <= Number(t.max) || L.has(e.uuid) || Re(e) || Se(e))) {
		if (!game) throw Error("Foundry game global is unavailable during a corruption check.");
		L.add(e.uuid);
		try {
			let t = game.i18n.localize("NAME.Endurance"), n = {
				fields: { difficulty: "challenging" },
				mutantsHandbookCorruption: !0,
				skipTargets: !0,
				title: game.i18n.format("DIALOG.MutateTitle", { test: t })
			}, r = e.has(t, "skill"), i = r ? await e.setupSkill(r, n, { resolveClose: !0 }) : await e.setupCharacteristic("t", n, { resolveClose: !0 });
			if (!i) return;
			await i.roll(), await At(e, i);
		} finally {
			L.delete(e.uuid);
		}
	}
}
async function zt(e) {
	let t = await fromUuid(e);
	if (!S(t)) throw Error(`${e} does not resolve to a WFRP4e character Actor.`);
	await Rt(t);
}
// src/module/functions/importer/references.ts
function Bt(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
Object.values([])[0];
// src/module/foundry/folders/queue.ts
var R = /* @__PURE__ */ new WeakMap();
async function Vt(e, t) {
	let n = (R.get(e) ?? Promise.resolve()).catch(() => void 0).then(async () => {
		let e = globalThis.navigator?.locks;
		return e ? await e.request("foundry:folder-tidy", t) : t();
	});
	R.set(e, n);
	try {
		return await n;
	} finally {
		R.get(e) === n && R.delete(e);
	}
}
// src/module/functions/settings-presets/values.ts
function z(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function B(e, t) {
	if (Array.isArray(e) && Array.isArray(t)) return e.length === t.length && e.every((e, n) => B(e, t[n]));
	if (z(e) && z(t)) {
		let n = Object.keys(e);
		return n.length === Object.keys(t).length && n.every((n) => Object.hasOwn(t, n) && B(e[n], t[n]));
	}
	return e === t;
}
function Ht(e, t) {
	if (!z(t)) throw Error("A merged preset value must be an object of fields.");
	return z(e) ? {
		...e,
		...t
	} : t;
}
function V(e, t = /* @__PURE__ */ new Set()) {
	if (e === null || typeof e == "boolean" || typeof e == "string" || typeof e == "number" && Number.isFinite(e)) return e;
	if (typeof e != "object" || !e) throw Error("Value cannot be represented completely in JSON");
	if (t.has(e)) throw Error("Value contains a circular reference");
	let n = new Set(t).add(e);
	if (Array.isArray(e)) return Array.from(e, (e) => V(e, n));
	let r = Object.getPrototypeOf(e);
	if (r !== Object.prototype && r !== null) throw Error("Value is not a plain JSON object");
	if (Object.getOwnPropertySymbols(e).length) throw Error("Value contains properties JSON cannot preserve");
	return Object.fromEntries(Object.entries(e).map(([e, t]) => [e, V(t, n)]));
}
// src/module/functions/settings-presets/wfrp.ts
function Ut(e, t) {
	return t === "wfrp4e" ? [...e].sort((e, t) => Number(H(e)) - Number(H(t))) : [...e];
}
function H({ namespace: e, key: t }) {
	return e === "wfrp4e" && t === "useGroupAdvantage";
}
function Wt({ namespace: e, key: t }) {
	return e === "wfrp4e" && ["homebrew", "customCursor"].includes(t) || e === "wfrp4e-rnhd" && ["showClock", "syncClock"].includes(t);
}
function Gt({ namespace: e, key: t, value: n }) {
	return e !== "wfrp4e" || t !== "tableSettings" || !n || typeof n != "object" ? [] : [...new Set(Object.values(n).flatMap((e) => String(e).split(",").filter(Boolean)))];
}
// src/module/foundry/settings/preset-runtime/values.ts
function U(e, t) {
	return t instanceof foundry.abstract.DataModel ? t = t.toObject() : e.type instanceof foundry.data.fields.DataField && (t = e.type.toObject(t)), V(t);
}
function Kt(e, t) {
	let n = e.type, r = V(t);
	if (n instanceof foundry.data.fields.DataField) r = V(n.clean(r)), n.validate(r, {
		fallback: !1,
		strict: !0
	});
	else if (typeof n == "function" && n.prototype instanceof foundry.abstract.DataModel) r = V(n.fromSource(r, { strict: !0 }).toObject());
	else if (n === String && typeof r != "string" || n === Number && typeof r != "number" || n === Boolean && typeof r != "boolean" || n === Array && !Array.isArray(r) || n === Object && (typeof r != "object" || !r || Array.isArray(r))) throw Error("Preset value does not match this world's setting type.");
	if (!B(t, r)) throw Error("Preset value does not match this world's setting schema.");
}
// src/module/foundry/settings/preset-runtime/coordination.ts
function qt() {
	let e = [...game?.modules.values() ?? []].filter((e) => e.active).map((e) => e.api?.settingsPresetCoordinator).filter((e) => e?.version === 1);
	if (e.length > 1) throw Error("Multiple settings coordinators are active; disable the duplicate before applying presets.");
	return e[0];
}
function Jt(e, t) {
	return qt()?.plan(e, t) ?? {
		entries: t,
		excluded: [],
		conflicts: []
	};
}
async function Yt(e, t) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required.");
	return await qt()?.resolve(e, t) ?? !0;
}
// src/module/foundry/settings/preset-runtime/engine.ts
function W(e) {
	return e === "core" || e === game?.system.id || game?.modules.get(e)?.active === !0;
}
function Xt(e) {
	return e?.scope === "world" || e?.scope === "user";
}
function Zt(e, t, n) {
	let r = game?.system.id === "wfrp4e";
	e.requiresReload ||= !!t.requiresReload || r && (Wt(n) || H(n)), e.automaticReload ||= r && H(n);
}
function G(e) {
	let t = (game?.settings)?.storage?.get("world");
	if (typeof t?.getSetting != "function") throw Error("Foundry's world settings storage is unavailable.");
	return t.getSetting(e, null) ?? void 0;
}
function Qt(e) {
	let t = e._source?.value ?? e.value ?? null;
	if (typeof t != "string") return t ?? null;
	try {
		return JSON.parse(t);
	} catch {
		return t;
	}
}
function $t(e, t, n = []) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required to inspect settings presets.");
	let r = Jt(e, t), i = {
		changes: [],
		removals: [],
		unchanged: [],
		skipped: [],
		failed: [],
		conflicts: r.conflicts,
		excluded: r.excluded,
		missingTables: [],
		requiresReload: !1,
		automaticReload: !1
	};
	for (let e of r.entries) {
		let t = `${e.namespace}.${e.key}`, n = game.settings.settings?.get(t), r = W(e.namespace) ? n ? Xt(n) ? void 0 : "Setting is no longer a world or user setting" : `${e.namespace} no longer registers this setting` : `${e.namespace} is not active in this world`;
		if (r || !n) i.skipped.push({
			id: t,
			reason: r ?? "Setting is unavailable"
		});
		else {
			try {
				Kt(n, e.value);
			} catch (e) {
				i.skipped.push({
					id: t,
					reason: `Preset value no longer fits this setting: ${e instanceof Error ? e.message : String(e)}`
				});
				continue;
			}
			try {
				game.system.id === "wfrp4e" && i.missingTables.push(...Gt(e).filter((e) => !(game?.collections?.get("RollTable"))?.get(e)));
				let r = U(n, game.settings.get(e.namespace, e.key));
				if (B(r, e.value)) {
					i.unchanged.push(t);
					continue;
				}
				i.changes.push({
					...e,
					current: r,
					label: n.name ? game.i18n.localize(n.name) : t
				}), Zt(i, n, e);
			} catch (e) {
				i.failed.push({
					id: t,
					reason: `Could not read the current value: ${e instanceof Error ? e.message : String(e)}`
				});
			}
		}
	}
	let a = new Set([...r.entries, ...t].map(({ namespace: e, key: t }) => `${e}.${t}`));
	for (let e of n) {
		let t = `${e.namespace}.${e.key}`;
		if (a.has(t)) i.skipped.push({
			id: t,
			reason: "The preset also sets this setting, so it is not removed"
		});
		else try {
			let n = G(t);
			if (!n) {
				i.unchanged.push(t);
				continue;
			}
			let r = game.settings.settings?.get(t), a = r?.scope === "world" && W(e.namespace);
			i.removals.push({
				...e,
				registered: a,
				label: a && r.name ? game.i18n.localize(r.name) : t,
				current: a ? U(r, game.settings.get(e.namespace, e.key)) : Qt(n)
			}), i.requiresReload ||= a && !!r.requiresReload;
		} catch (e) {
			i.failed.push({
				id: t,
				reason: `Could not read the stored value: ${e instanceof Error ? e.message : String(e)}`
			});
		}
	}
	return i.missingTables = [...new Set(i.missingTables)], i;
}
function en(e) {
	return !!(e.failed.length || e.conflicts.length || e.missingTables.length);
}
var tn = !1;
async function nn(e, t, n = []) {
	if (!game?.ready || !game.user?.isGM) throw Error("A ready GM session is required to apply settings presets.");
	if (tn) throw Error("A settings preset is already being applied.");
	tn = !0;
	try {
		let r = $t(e, t, n), i = {
			...r,
			updated: [],
			removed: [],
			blocked: en(r),
			requiresReload: !1,
			automaticReload: !1
		};
		if (i.blocked) return i;
		for (let n of Ut(r.changes, game.system.id)) {
			let r = `${n.namespace}.${n.key}`;
			try {
				if (!game.user?.isGM || !W(n.namespace)) throw Error("Preset permissions or availability changed.");
				let a = Jt(e, t), o = a.entries.find((e) => e.namespace === n.namespace && e.key === n.key);
				if (a.conflicts.length || !o || !B(o.value, n.value)) throw Error("Preset choices changed; review the remaining settings again.");
				let s = game.settings.settings?.get(r);
				if (!Xt(s)) throw Error("World or user setting is unavailable.");
				if (Kt(s, n.value), await game.settings.set(n.namespace, n.key, structuredClone(n.value)), Zt(i, s, n), !B(U(s, game.settings.get(n.namespace, n.key)), n.value)) throw Error("Foundry did not retain the complete preset value.");
				i.updated.push(r);
			} catch (e) {
				i.failed.push({
					id: r,
					reason: e instanceof Error ? e.message : String(e)
				});
				break;
			}
		}
		for (let e of i.failed.length ? [] : r.removals) {
			let t = `${e.namespace}.${e.key}`;
			try {
				if (!game.user?.isGM) throw Error("Preset permissions changed.");
				let n = G(t);
				if (n && await n.delete(), G(t)) throw Error("Foundry kept the stored setting.");
				let r = game.settings.settings?.get(t);
				i.requiresReload ||= e.registered && !!r?.requiresReload, i.removed.push(t);
			} catch (e) {
				i.failed.push({
					id: t,
					reason: e instanceof Error ? e.message : String(e)
				});
				break;
			}
		}
		return i;
	} finally {
		tn = !1;
	}
}
// src/module/foundry/settings/preset-runtime/export.ts
function rn(e, t, n = !1) {
	if (!game?.user?.isGM) throw Error("Only a GM can export settings.");
	if (!W(e)) throw Error("The selected system or module is not active.");
	if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(e)) throw Error("Invalid settings namespace.");
	if (!t.length) throw Error("Select at least one setting to export.");
	let r = Object.fromEntries([...new Set(t)].map((t) => {
		let r = game?.settings.settings?.get(`${e}.${t}`);
		if (!r || r.scope !== "world" || !r.config && !n) throw Error(`${e}.${t} is not an available selected world setting.`);
		try {
			return [t, U(r, game?.settings.get(e, t))];
		} catch (n) {
			throw Error(`${e}.${t}: ${n instanceof Error ? n.message : String(n)}`, { cause: n });
		}
	}));
	return {
		namespace: e,
		filename: `${e}.json`,
		values: r
	};
}
// src/module/functions/settings-presets/removals.ts
function an(e, t) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Settings removals must be an object of namespaces and setting keys.");
	return Object.fromEntries(Object.entries(e).map(([e, n]) => {
		if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*$/.test(e)) throw Error(`Invalid settings removal namespace: ${e}`);
		if (!Array.isArray(n) || !n.length) throw Error(`Settings removals for ${e} must be a non-empty list of keys.`);
		let r = /* @__PURE__ */ new Set();
		for (let i of n) {
			if (typeof i != "string" || !i.trim()) throw Error(`Settings removals for ${e} contain an empty or invalid key.`);
			if (r.has(i)) throw Error(`Duplicate settings removal: ${e}.${i}`);
			if (t[e] && Object.hasOwn(t[e], i)) throw Error(`${e}.${i} cannot be both set and removed by a preset.`);
			r.add(i);
		}
		return [e, [...r]];
	}));
}
function on(e, t = []) {
	return t.map((t) => ({
		namespace: e,
		key: t
	}));
}
// src/campaign/settings-presets.json
var sn = {};
// src/module/functions/settings-presets/sources.ts
function cn(e) {
	return Object.fromEntries(Object.entries(e).map(([e, t]) => {
		let n = e.slice(e.lastIndexOf("/") + 1);
		if (!/^[a-zA-Z0-9][a-zA-Z0-9._-]*\.json$/.test(n)) throw Error(`Invalid settings preset namespace filename: ${e}`);
		if (!t || typeof t != "object" || Array.isArray(t)) throw Error(`Settings preset ${e} must be an object of setting values.`);
		let r = Object.fromEntries(Object.entries(t).map(([t, n]) => {
			if (!t.trim()) throw Error(`Settings preset ${e} contains an empty setting key.`);
			return [t, V(n)];
		}));
		return [n.slice(0, -5), r];
	}));
}
// src/module/functions/settings-presets/metadata.ts
function ln(e, t) {
	if (!e || typeof e != "object" || Array.isArray(e)) throw Error("Settings preset metadata must be an object.");
	return Object.fromEntries(Object.entries(e).map(([e, n]) => {
		if (!t.includes(e)) throw Error(`Metadata has no settings source: ${e}`);
		if (!n || typeof n != "object" || Array.isArray(n)) throw Error(`Invalid metadata for ${e}`);
		let r = n;
		for (let [t, n] of Object.entries(r)) if (t === "promptOnStartup" ? typeof n != "boolean" : t === "mergeKeys" ? !Array.isArray(n) || !n.every((e) => typeof e == "string" && e) : !["title", "description"].includes(t) || typeof n != "string") throw Error(`Invalid preset metadata: ${e}.${t}`);
		return [e, r];
	}));
}
// src/module/foundry/settings/sources.ts
var K = cn(/* #__PURE__ */ Object.assign({})), un = an(Object.values([])[0] ?? {}, K), dn = ln(Object.values([sn])[0] ?? {}, [.../* @__PURE__ */ new Set([...Object.keys(K), ...Object.keys(un)])]);
// src/module/foundry/settings/provider.ts
function fn(e, t, n) {
	if (!dn[e]?.mergeKeys?.includes(t) || !game?.settings) return n;
	let r = game.settings.settings?.get(`${e}.${t}`);
	return !r || !W(e) ? n : Ht(U(r, game.settings.get(e, t)), n);
}
function pn() {
	return [.../* @__PURE__ */ new Set([...Object.keys(K), ...Object.keys(un)])];
}
function mn() {
	return pn().map((e) => {
		let { mergeKeys: t, ...n } = dn[e] ?? {};
		return {
			namespace: e,
			title: n.title ?? e,
			...n,
			entries: Object.entries(K[e] ?? {}).map(([t, n]) => ({
				namespace: e,
				key: t,
				value: fn(e, t, n)
			})),
			removals: on(e, un[e])
		};
	});
}
function hn(e) {
	if (e !== void 0 && !pn().includes(e)) throw Error(`No campaign settings source exists for ${e}.`);
	return mn().filter((t) => e === void 0 || e === t.namespace);
}
function gn(e) {
	return hn(e).flatMap((e) => e.entries);
}
function _n(e) {
	return hn(e).flatMap((e) => e.removals ?? []);
}
var vn = {
	version: 1,
	getPresets: () => mn().filter((e) => W(e.namespace)),
	inspect: (t) => $t(e, gn(t), _n(t)),
	apply: async (t) => nn(e, gn(t), _n(t)),
	resolve: async (t) => Yt(e, gn(t)),
	capture: rn
};
Promise.resolve(), vn.apply, vn.inspect, Promise.resolve(), Promise.resolve();
// src/module/foundry/api/create-package-api.ts
function yn() {
	return {
		checkMutantsHandbookCorruption: zt,
		id: e,
		logStatus() {
			console.log(`${n} is loaded.`);
		},
		title: n
	};
}
// src/module/foundry/api/register-package-api.ts
function bn() {
	if (!game) throw Error("Foundry game global is unavailable during module API registration.");
	let t = game.modules.get(e);
	if (!t) throw Error(`Foundry module registry entry was not found for ${e}.`);
	t.api = yn();
}
// src/module/foundry/settings.ts
var xn = "useMutantsHandbookMutations";
function Sn() {
	if (!game) throw Error("Foundry game global is unavailable during settings registration.");
	game.settings.register(e, xn, {
		config: !0,
		default: !1,
		hint: "FVTT_WFRP_RATTER.Settings.MutantsHandbook.Hint",
		name: "FVTT_WFRP_RATTER.Settings.MutantsHandbook.Name",
		scope: "world",
		type: Boolean
	});
}
function Cn() {
	return game?.settings.get(e, xn) === !0;
}
// src/module/foundry/compendiums/settings.ts
var wn = "keepCompendiumsTidy";
function Tn() {
	if (!game?.user) throw Error("Foundry user is unavailable during Compendium tidy setting registration.");
	game.settings.register(e, wn, {
		config: game.user.isGM === !0,
		default: !1,
		hint: "FVTT_WFRP_RATTER.Settings.KeepCompendiumsTidy.Hint",
		name: "FVTT_WFRP_RATTER.Settings.KeepCompendiumsTidy.Name",
		scope: "world",
		type: Boolean
	});
}
// src/module/foundry/compendiums/merge.ts
async function En(e, t, n, r) {
	for (let [, n] of r.entries()) if (n.folder?.id === e.id && (await n.setFolder(t), n.folder?.id !== t.id)) throw Error(`Could not move a pack out of ${e.name}.`);
	for (let r of n.filter((t) => t.folder?.id === e.id)) if (await r.update({ folder: t.id }), r.folder?.id !== t.id) throw Error(`Could not move folder ${r.name}.`);
	if (!await e.delete({
		deleteSubfolders: !1,
		deleteContents: !1
	})) throw Error(`Could not delete empty duplicate folder ${e.name}.`);
	n.splice(n.indexOf(e), 1);
}
async function Dn(e, t, n, r) {
	for (let [e, i] of t.entries()) if (i.folder && n.has(i.folder.id) && !r.has(e) && (await i.setFolder(null), i.folder)) throw Error(`Could not move unrelated pack ${e} to the sidebar root.`);
	for (let t of e) if (t.folder && n.has(t.folder.id) && !n.has(t.id) && (await t.update({ folder: null }), t.folder)) throw Error(`Could not move unrelated folder ${t.name} to the sidebar root.`);
}
// src/module/functions/compendiums/folders.ts
function On(e, t) {
	return t.filter((t) => t.folder?.id === e.id);
}
function q(e, t) {
	let n = /* @__PURE__ */ new Set([e.id]);
	for (let r of On(e, t)) for (let e of q(r, t)) n.add(e);
	return n;
}
function J(e, t) {
	let n = new Set(e.packs.map((e) => `${t}.${e}`));
	for (let r of e.folders) for (let e of J(r, t)) n.add(e);
	return n;
}
function Y(e, t, n, r) {
	let i = q(e, t), a = !1;
	for (let [e, t] of n.entries()) t.folder && i.has(t.folder.id) && r.has(e) && (a = !0);
	return a;
}
function kn(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
	function r(e, i) {
		let a = `${i}/${e.name}`;
		if (t.has(a)) throw Error(`Duplicate Compendium folder declaration: ${a}`);
		t.add(a);
		for (let t of e.packs) {
			if (n.has(t)) throw Error(`Duplicate Compendium pack declaration: ${t}`);
			n.add(t);
		}
		for (let t of e.folders) r(t, a);
	}
	for (let t of e) r(t, "");
}
// src/module/foundry/compendiums/tidy.ts
async function An(e, t, n) {
	if (e.length < 2 || e.every((t, n) => typeof t.sort == "number" && Number.isFinite(t.sort) && (n === 0 || t.sort > (e[n - 1]?.sort ?? -Infinity)))) return;
	let r = Math.max(0, ...t.filter((e) => e.folder?.id === n.id).map((e) => typeof e.sort == "number" && Number.isFinite(e.sort) ? e.sort : 0));
	for (let [t, i] of e.entries()) {
		let e = r + (t + 1) * 1e5;
		if (!Number.isSafeInteger(e)) throw Error(`Cannot safely sort Compendium folders under ${n.name}.`);
		await i.update({ sort: e });
	}
}
async function jn(e, t) {
	await Vt(e, () => Mn(e, t));
}
async function Mn(t, n) {
	if (t.user.isGM !== !0 || t.user.isActiveGM !== !0) return;
	let r = t.modules.get(e);
	if (!r) throw Error(`Foundry module registry entry was not found for ${e}.`);
	let i = Array.from(r.packFolders ?? []);
	if (kn(i), i.length === 0) return;
	for (let n of i) for (let r of J(n, e)) if (!t.packs.has(r)) throw Error(`Declared Compendium ${r} was not found.`);
	let a = Array.from(t.folders ?? []).filter((e) => e.type === "Compendium"), o = /* @__PURE__ */ new Set();
	async function s(r, i) {
		let c = J(r, e), l = a.filter((e) => e.name === r.name && !o.has(e.id) && (!i || !q(e, a).has(i.id))).sort((e, n) => Number(Y(n, a, t.packs, c)) - Number(Y(e, a, t.packs, c)) || e.id.localeCompare(n.id)), u = l.find((e) => (e.folder?.id ?? null) === (i?.id ?? null));
		if (!u) {
			if (u = l.find((e) => Y(e, a, t.packs, c) && (!i || !q(e, a).has(i.id))), u) {
				if (i && q(u, a).has(i.id)) throw Error(`Moving ${r.name} under ${i.name} would make a folder cycle.`);
				let e = i?.id ?? null;
				if (await u.update({ folder: e }) === void 0 && (u.folder?.id ?? null) !== e) throw Error(`Could not move Compendium folder ${r.name}; the update was not applied.`);
			} else {
				if (u = await n({
					name: r.name,
					type: "Compendium",
					folder: i?.id ?? null,
					sorting: r.sorting,
					...r.color ? { color: r.color } : {}
				}), !u) throw Error(`Could not create Compendium folder ${r.name}.`);
				a.push(u);
			}
		}
		o.add(u.id);
		for (let e of l) if (e.id !== u.id && ((e.folder?.id ?? null) === (i?.id ?? null) || Y(e, a, t.packs, c))) {
			if (q(e, a).has(u.id)) throw Error(`Cannot merge ancestor folder ${e.name} into its descendant.`);
			await En(e, u, a, t.packs);
		}
		let d = {};
		if (u.sorting !== r.sorting && (d.sorting = r.sorting), r.color !== void 0 && r.color !== null && String(u.color) !== String(r.color) && (d.color = String(r.color)), Object.keys(d).length > 0 && await u.update(d) === void 0 && (u.sorting !== r.sorting || r.color !== void 0 && r.color !== null && String(u.color) !== String(r.color))) throw Error(`Could not configure Compendium folder ${r.name}; the update was not applied.`);
		for (let n of r.packs) {
			let r = `${e}.${n}`, i = t.packs.get(r);
			if (!i) throw Error(`Declared Compendium ${r} was not found.`);
			i.folder?.id !== u.id && await i.setFolder(u);
		}
		let f = [];
		for (let e of r.folders) f.push(await s(e, u));
		return !i && r.sorting === "m" && await An(f, a, u), u;
	}
	for (let e of i) await s(e, null);
	let c = new Set(i.flatMap((t) => [...J(t, e)]));
	await Dn(a, t.packs, o, c);
}
async function Nn() {
	game?.user.isGM && game.user.isActiveGM && game.settings.get("fvtt-wfrp-ratter", "keepCompendiumsTidy") === !0 && await jn(game, (e) => CONFIG.Folder.documentClass.create(e));
}
// src/module/wfrp/mutants-handbook/mutation-drop.ts
function Pn(e) {
	return {
		toughness: Number(e.system.characteristics.t.bonus),
		willpower: Number(e.system.characteristics.wp.bonus)
	};
}
function Fn(e, t) {
	return re(t, Pn(e));
}
function In(e, t) {
	return (e.name === t.mutationName || e.name.startsWith(`${t.mutationName} (`)) && p(e.system.mutationType.value) === t.nature;
}
async function Ln(e, t) {
	for (let n of t) {
		let t = k("ChaosSpawn", {
			bonus: n === "physical" ? "Toughness Bonus" : "Willpower Bonus",
			name: e.name,
			nature: n
		});
		j(t), await A(t);
	}
}
async function Rn(e) {
	if (!e.update || !e.deleteEmbeddedDocuments) throw Error(`${e.name} cannot clear its mutation-card state.`);
	if (!await e.update({ [Pe]: null })) throw Error(`Foundry did not clear ${e.name}'s mutation-card marker.`);
	let n = Array.from(e.effects ?? []).filter((e) => e.flags?.[t]?.scope === "corruption-card").map((e) => e.id).filter((e) => typeof e == "string");
	if (n.length !== 0 && (await e.deleteEmbeddedDocuments("ActiveEffect", n)).length !== n.length) throw Error(`Foundry did not remove ${e.name}'s mutation-card effects.`);
}
async function zn(e) {
	let n = Ve(e), r = e.actor;
	if (!n || !r) return !1;
	let a = O(r);
	if (a?.kind !== "mutation" || a.token !== n.token) throw Error(`${e.name} is not the pending mutation for ${r.name}.`);
	if (!In(e, n)) throw Error(`${e.name} no longer matches its pending mutation result.`);
	let o = Fn(r, n.nature);
	try {
		await Rn(e);
		let n = oe(be(r), Pn(r));
		return await E(r, {
			[D]: null,
			...n.length > 0 ? { [`flags.${t}.${i}`]: !0 } : {},
			"system.status.corruption.value": ie(Number(r.system.status.corruption.value), o)
		}), await A(k("Gained", {
			loss: o,
			mutation: e.name,
			name: r.name
		})), await Ln(r, n), !0;
	} catch (t) {
		let n = [t];
		try {
			await r.deleteEmbeddedDocuments("Item", [e.id]);
		} catch (e) {
			n.push(e);
		}
		throw n.length > 1 ? AggregateError(n, `Failed to roll back mutation acquisition for ${r.name}.`, { cause: t }) : t;
	}
}
// src/module/wfrp/mutants-handbook/automation/hooks.ts
function Bn(e) {
	if (typeof e != "object" || !e) return;
	let t = e;
	if (t.type === "mutation" && typeof t.id == "string" && typeof t.actor?.uuid == "string" && typeof t.getFlag == "function") return Ve(t) ? t : void 0;
}
function Vn(e) {
	return typeof e == "string" && game?.user.id === e;
}
function Hn() {
	Hooks.on("createItem", (e, t, n) => {
		if (!Vn(n)) return;
		let r = Bn(e);
		r?.actor && zn(r).catch(M);
	});
}
// src/module/wfrp/mutants-handbook/replacement.ts
var Un = Symbol.for(`${e}.mutantsHandbookReplacement`);
function Wn() {
	let e = CONFIG.Actor.dataModels.character.prototype;
	if (e[Un] === !0) throw Error("The Mutant's Handbook corruption check replacement is already installed.");
	let t = e.checkCorruption;
	if (typeof t != "function") throw Error("WFRP4e's character corruption check is unavailable.");
	Object.defineProperty(e, Un, { value: !0 }), e.checkCorruption = async function() {
		if (!Cn()) await t.call(this);
		else try {
			await Rt(this.parent);
		} catch (e) {
			M(e);
		}
	};
}
var Gn = "fvtt-wfrp-ratter.ratter-species", X = "Ratter Species requires Drowsy's WFRP4e Customizers to be enabled and its Species Item type registered. Enable Customizers and reload the world before opening or importing these Items.";
function Z(e) {
	return e.modules.get("wfrp4e-customizer-apps")?.active === !0 && typeof e.models["wfrp4e-customizer-apps.species"] == "function";
}
var Kn = /* @__PURE__ */ new WeakSet(), qn = /* @__PURE__ */ new WeakSet();
function Jn(e, t, n) {
	if (qn.has(e)) return;
	qn.add(e);
	let r = e.importFromCompendium;
	e.importFromCompendium = async function(e, i, ...a) {
		return e.collection === "fvtt-wfrp-ratter.ratter-species" && !t() ? (n(X), null) : r.call(this, e, i, ...a);
	};
}
function Yn(e, t, n) {
	if (!Kn.has(e)) {
		Kn.add(e);
		for (let r of [
			"getDocument",
			"getDocuments",
			"importAll",
			"importDialog"
		]) {
			let i = e[r];
			e[r] = async function(...e) {
				return t() ? i.apply(this, e) : (n(X), r === "getDocuments" || r === "importAll" ? [] : null);
			};
		}
	}
}
function Xn(e) {
	return e.type === "wfrp4e-customizer-apps.species" && e.flags?.drowsy?.speciesTemplate?.version === 1;
}
async function Zn(e, t, n, r, i) {
	let a = `Compendium.${t}.${n}.`;
	if (!e?.startsWith(a)) return;
	let o = e.slice(a.length);
	if (!/^[A-Za-z0-9]{16}$/.test(o)) throw Error(`Invalid Ratter species dependency: ${e}`);
	let s = r.contents.find((t) => t._stats?.compendiumSource === e), c = i.get(t);
	if (!c) throw Error(`Missing Ratter dependency pack: ${t}`);
	let l = s ?? await r.importFromCompendium(c, o);
	if (!l) throw Error(`Could not import Ratter species dependency: ${e}`);
	return {
		uuid: l.uuid,
		id: l.id,
		name: l.name
	};
}
async function Qn(e, t) {
	if (e.parent || e.pack || !Xn(e) || !Z(t)) return !1;
	let n = {}, r = await Zn(e.system?.subspeciesOf?.uuid, Gn, "Item", t.items, t.packs), i = await Zn(e.system?.tables?.career?.uuid, "fvtt-wfrp-ratter.ratter-10-tables", "RollTable", t.tables, t.packs);
	if (r && (n["system.subspeciesOf"] = r), i && (n["system.tables.career"] = i), !Object.keys(n).length) return !1;
	if (!await e.update(n)) throw Error(`Foundry did not save the species references for ${e.name}.`);
	return !0;
}
function Q() {
	let e = Reflect.get(globalThis, "game"), t = Reflect.get(globalThis, "CONFIG");
	return {
		modules: e.modules,
		models: t.Item.dataModels,
		packs: e.packs,
		items: e.items,
		tables: e.tables
	};
}
function $n() {
	let e = () => {
		let e = game?.packs.get(Gn);
		e && Yn(e, () => Z(Q()), (e) => ui.notifications.warn(e)), Jn(Q().items, () => Z(Q()), (e) => ui.notifications.warn(e));
	};
	Hooks.on("setup", e), Hooks.once("ready", () => {
		e(), game?.user.isGM && !Z(Q()) && ui.notifications.warn(X);
	});
	let t = /* @__PURE__ */ new WeakSet();
	Hooks.on("renderCompendium", (e, n) => {
		if (e.collection?.collection === "fvtt-wfrp-ratter.ratter-species" && n instanceof HTMLElement && !t.has(n)) {
			t.add(n);
			for (let e of [
				"click",
				"contextmenu",
				"dragstart"
			]) n.addEventListener(e, (e) => {
				!Z(Q()) && e.target instanceof Element && e.target.closest("[data-entry-id]") && (e.preventDefault(), e.stopImmediatePropagation(), ui.notifications.warn(X));
			}, { capture: !0 });
		}
	});
	let n = /* @__PURE__ */ new Set(), r = !1, i = async () => {
		if (r) return;
		r = !0;
		let e = !1;
		try {
			for (; n.size;) {
				let t = n.values().next().value;
				if (!t) break;
				n.delete(t), e = await Qn(t, Q()) || e;
			}
			e && ui.notifications.warn("Ratter species imported and world references linked. Reload the world to register Vampire and its bloodlines in Customizers character creation. Then use the Vampire Bloodline Trait's setup action to choose a starting Blood Gift and roll Weaknesses.");
		} catch (e) {
			n.clear(), ui.notifications.error(`Ratter species references could not be linked: ${e instanceof Error ? e.message : String(e)}. Correct the world parent/career references before reloading.`);
		} finally {
			r = !1;
		}
	};
	Hooks.on("createItem", (e, t, r) => {
		let a = e;
		r === game?.user.id && game?.user.isGM && !a.parent && !a.pack && Xn(a) && (n.add(a), Promise.resolve().then(i));
	});
}
// src/module/functions/imported-content/folders.ts
function er(e, t, n, r) {
	let i = new Map(e.map((e) => [e.id, e])), a = /* @__PURE__ */ new Map(), o = /* @__PURE__ */ new Set();
	function s(e) {
		if (e === null) return [];
		let t = a.get(e);
		if (t) return t;
		let n = i.get(e);
		if (!n) return [];
		if (o.has(e)) throw Error(`Cycle in world folder ancestry at ${e}.`);
		o.add(e);
		let r = [...s(n.folder?.id ?? null), n];
		return o.delete(e), a.set(e, r), r;
	}
	let c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set();
	for (let e of t) for (let t of s(e.folderId)) (e.imported ? c : l).add(t.id);
	let u = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = s(t.id);
		for (let r of e) u.set(r.id, Math.max(u.get(r.id) ?? 0, e.length)), c.has(t.id) && t.id !== n || l.add(r.id);
	}
	let d = /* @__PURE__ */ new Map(), f = [];
	for (let e of t) {
		if (!e.imported) continue;
		let t = s(e.folderId);
		if (t.some(({ id: e }) => e === n)) continue;
		let i = t.findIndex(({ id: e }) => !l.has(e) && (u.get(e) ?? 0) < r);
		i === -1 ? f.push({
			id: e.id,
			path: t
		}) : d.set(t[i], t.slice(0, i));
	}
	return {
		branches: d,
		documents: f
	};
}
// src/module/functions/imported-content/source.ts
function tr(e, t) {
	return typeof e == "string" && e.startsWith(`Compendium.${t}.`);
}
function nr(e, t) {
	let n = e.flags ?? {};
	for (let [e, r] of Object.entries(n)) if (e !== t && r && typeof r == "object" && Object.hasOwn(r, "initialization-folder")) return e;
	let r = n["warhammer-lib"]?.source;
	return typeof r == "string" && r !== t ? r : void 0;
}
function rr(e, t) {
	let n = e._stats?.compendiumSource;
	if (n?.startsWith("Compendium.")) return tr(n, t);
	let r = e.flags?.core;
	return tr(r?.sourceId, t);
}
function ir(e, t) {
	return rr(e, t) && !nr(e, t);
}
function ar(e, t) {
	return rr(e, t) && !!nr(e, t);
}
// src/module/foundry/imported-content/settings.ts
var or = "keepImportedContentTidy";
function sr(t) {
	game?.settings.register(e, or, {
		config: game.user.isGM === !0,
		default: !1,
		hint: "Group this module's imported documents under a module folder in each world directory.",
		name: `Keep ${n} Imported Content Tidy?`,
		onChange: t,
		scope: "world",
		type: Boolean
	});
}
// src/module/foundry/imported-content/tidy.ts
var cr = "importedContentRoot", lr = 2, ur = /* @__PURE__ */ new WeakMap(), dr = /* @__PURE__ */ new WeakSet();
function fr(e, t) {
	dr.has(e) || (dr.add(e), console.warn(`${n}: ${t}`), ui.notifications.warn(`${n}: ${t}`, { console: !1 }));
}
function pr(e) {
	return e?.ready === !0 && e.user.isGM === !0 && e.user.isActiveGM === !0 && e.settings.get("fvtt-wfrp-ratter", "keepImportedContentTidy") === !0;
}
function mr(t) {
	return t.flags?.[e]?.[cr] === !0;
}
async function hr(e, t) {
	let n = t?.id ?? null;
	if ((e.folder?.id ?? null) === n) return;
	let r = ur.get(e) ?? 0;
	if (r >= lr) fr(e, `Stopped organizing ${e.name} because something keeps moving it back, probably another folder organizer. Reload to try again.`);
	else if (ur.set(e, r + 1), await e.update({ folder: n }), (e.folder?.id ?? null) !== n) throw Error(`Could not move ${e.name}.`);
}
async function gr(t, r) {
	let i = (t.collections.get(r)?.contents ?? []).filter((e) => !e.pack && !e.parent), a = new Map(i.map((e) => [e.id, e])), o = i.map((t) => ({
		id: t.id,
		folderId: t.folder?.id ?? null,
		imported: ir(t, e)
	}));
	for (let t of i) ar(t, "fvtt-wfrp-ratter") && fr(t, `Left ${t.name} in place because it still carries ${nr(t, e)} content flags. Remove those flags from the ${n} pack copy.`);
	if (!o.some((e) => e.imported)) return;
	let s = [...t.folders].filter((e) => e.type === r), c = s.filter(mr), l = c.find((e) => !e.folder) ?? c[0];
	l?.folder && await hr(l, null);
	let u = CONST.FOLDER_MAX_DEPTH, d = er(s, o, l?.id, u);
	if (!d.branches.size && !d.documents.length) return;
	async function f(e) {
		let t = await CONFIG.Folder.documentClass.create({
			type: r,
			...e
		});
		if (!t) throw Error(`Could not create ${r} folder ${String(e.name)}.`);
		return s.push(t), t;
	}
	let ee = l ?? await f({
		name: "Drowsy's WFRP4e Ratter Implementation",
		sorting: "a",
		flags: { "fvtt-wfrp-ratter": { [cr]: !0 } }
	});
	async function p(e) {
		let t = ee, n = Math.min(e.length, u - 1);
		for (let r = 0; r < n; r++) {
			let n = e[r], i = r === u - 2 ? e.slice(r).map((e) => e.name).join("/") : n.name;
			t = s.find((e) => e.folder?.id === t.id && e.name === i) ?? await f({
				name: i,
				folder: t.id,
				sorting: n.sorting,
				color: n.color?.toString() ?? null
			});
		}
		return t;
	}
	for (let [e, t] of d.branches) await hr(e, await p(t));
	for (let { id: e, path: t } of d.documents) await hr(a.get(e), await p(t));
}
async function _r() {
	let e = game;
	e && pr(e) && await Vt(e, async () => {
		if (pr(e)) for (let t of CONST.FOLDER_DOCUMENT_TYPES) t !== "Compendium" && await gr(e, t);
	});
}
// src/module/hooks/imported-content.ts
var vr, yr = !1, br = !1;
function $() {
	pr(game) && (yr ? br = !0 : (clearTimeout(vr), vr = setTimeout(() => void xr(), 1e3)));
}
async function xr() {
	yr = !0, br = !1;
	try {
		await _r();
	} catch (e) {
		console.error(`${n}: Imported content cleanup failed.`, e), ui.notifications.error(`${n}: Imported content cleanup failed. See the console for details.`, {
			permanent: !0,
			console: !1
		});
	} finally {
		yr = !1, br && $();
	}
}
function Sr(e) {
	!e.pack && !e.parent && ir(e, "fvtt-wfrp-ratter") && $();
}
function Cr() {
	Hooks.once("setup", () => sr($)), Hooks.once("ready", $), Hooks.on("userConnected", $), Hooks.on("updateUser", $);
	for (let e of CONST.FOLDER_DOCUMENT_TYPES) e !== "Compendium" && (Hooks.on(`create${e}`, Sr), Hooks.on(`update${e}`, (e, t) => {
		Object.hasOwn(t, "folder") && Sr(e);
	}));
	Hooks.on("updateFolder", (e, t) => {
		e.type !== "Compendium" && !e.pack && Object.hasOwn(t, "folder") && $();
	}), Hooks.on("deleteFolder", (e) => {
		e.type !== "Compendium" && !e.pack && $();
	}), Hooks.on("preImportAdventure", (e, t, n, r) => {
		if (tr(e.uuid, "fvtt-wfrp-ratter")) for (let t of CONST.FOLDER_DOCUMENT_TYPES) for (let i of [...n[t] ?? [], ...r[t] ?? []]) {
			let t = i._stats;
			i._stats = {
				...Bt(t) ? t : {},
				compendiumSource: e.uuid
			};
		}
	}), Hooks.on("importAdventure", $);
}
// src/module/init/register-hooks.ts
function wr() {
	Hooks.once("init", () => {
		Sn(), bn(), Lt(), Hn(), $n();
	}), Hooks.once("setup", () => {
		Tn();
	}), Cr(), Hooks.once("ready", async () => {
		Wn();
		try {
			await Nn();
		} catch (e) {
			console.error("Ratter Compendium sidebar tidy-up failed.", e), ui.notifications.error("Ratter Compendium cleanup failed and may be incomplete. See the console for details.");
		}
	});
}
// src/module/init/index.ts
wr();
