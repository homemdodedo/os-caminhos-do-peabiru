// ===== Sauvegarde : l'état complet de la partie, écrit dans le stockage de ce navigateur =====
{
const KEY = 'peabiru-save-v1', TA = { Uint8Array, Int32Array, Float32Array }, SKIP = new Set(['_inst', 'prey', 'sc', 'scSig', 'grid', 'compA', 'compT', 'proj', 'fx']);
const b64 = a => { const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s); };
const enc = (k, v) => SKIP.has(k) ? undefined : v instanceof Map ? { $m: [...v] } : v instanceof Set ? { $s: [...v] } : ArrayBuffer.isView(v) ? { $t: v.constructor.name, d: b64(v) } : v;
const dec = (k, v) => { if (!v || typeof v !== 'object') return v; if (v.$m) return new Map(v.$m); if (v.$s) return new Set(v.$s);
  if (v.$t) { const s = atob(v.d), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return new TA[v.$t](u.buffer); } return v; };
G.dump = () => { const S = G.S, o = { ...S, seed: S.rand.get(), stumps: S.stumps.map(s => ({ e: s.e, t: s.t })) }; delete o.rand; delete o.blds; delete o.movs; delete o.ng; return JSON.stringify({ v: 1, at: Date.now(), S: o }, enc); };
G.undump = txt => { const d = JSON.parse(txt, dec); if (d.v !== 1 || !d.S || !d.S.ents || !d.S.players.every(P => G.CIVS[P.civ])) throw new Error('sauvegarde illisible'); const S = d.S; S.rand = G.rng(S.seed); S.proj = []; S.fx = []; G.adopt(S); return S; };
let store = null; try { store = window.localStorage; } catch (e) { store = null; }
G.pref = { get: (k, d) => { try { const v = store.getItem('peabiru-' + k); return v === null ? d : v; } catch (e) { return d; } }, set: (k, v) => { try { store.setItem('peabiru-' + k, v); } catch (e) { /* stockage refusé */ } } };
G.save = () => { const S = G.S; if (!S || S.over) return false; try { store.setItem(KEY, G.dump()); G.pref.set('info', JSON.stringify({ civ: S.players[0].civ, time: S.time, at: Date.now() })); return true; } catch (e) { return false; } };
G.saved = () => { try { if (!store.getItem(KEY)) return null; return JSON.parse(G.pref.get('info', 'null')); } catch (e) { return null; } };
G.loadSave = () => { try { return G.undump(store.getItem(KEY)); } catch (e) { return null; } };
G.clearSave = () => { try { store.removeItem(KEY); } catch (e) { /* rien à effacer */ } };
}
