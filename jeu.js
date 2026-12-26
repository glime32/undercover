const PAIRES = {
  bouffe: ["Bouffe", "Pizza/Tarte flambée|Kebab/Tacos|Raclette/Tartiflette|Nutella/Confiture|Croissant/Pain au lait|Frites/Chips|Sushi/Poisson pané|Crêpe/Gaufre|Burger/Sandwich|Ketchup/Mayonnaise|Pâtes/Riz|Glace/Milkshake|Popcorn/Barbe à papa|Soupe/Smoothie|Couscous/Paella|Camembert/Roquefort|Banane/Mangue|Café/Chocolat chaud|Omelette/Quiche|Céréales/Porridge|Bonbon/Chewing-gum|Cornichon/Olive|Hot-dog/Merguez|Brocoli/Épinards|Tiramisu/Fondant au chocolat|Lasagnes/Hachis parmentier|Fraise/Cerise|Citron/Pamplemousse|Miel/Sirop d'érable|Pastèque/Melon|Crème brûlée/Mousse au chocolat|Baguette/Brioche|Moules/Huîtres|Limonade/Jus d'orange|Carotte/Radis|Noix de coco/Ananas|Moutarde/Wasabi"],
  animaux: ["Animaux", "Pingouin/Mouette|Dauphin/Requin|Hamster/Lapin|Loup/Renard|Abeille/Moustique|Girafe/Zèbre|Escargot/Tortue|Chauve-souris/Hibou|Serpent/Ver de terre|Crocodile/Lézard|Poule/Pigeon|Singe/Paresseux|Araignée/Crabe|Vache/Cochon|Licorne/Cheval|Panda/Koala|Perroquet/Flamant rose|Méduse/Pieuvre|Kangourou/Grenouille|Chat/Lion|Éléphant/Rhinocéros|Papillon/Libellule|Mouton/Chèvre|Écureuil/Hérisson|Aigle/Vautour|Baleine/Orque|Chameau/Lama|Fourmi/Coccinelle|Paon/Cygne|Âne/Poney|Phoque/Loutre|Autruche/Dindon"],
  objets: ["Objets", "Brosse à dents/Peigne|Parapluie/Parasol|Bougie/Lampe torche|Oreiller/Doudou|Chaussettes/Gants|Clé/Badge|Micro-ondes/Grille-pain|Montre/Bracelet|Ciseaux/Couteau|Valise/Sac à dos|Miroir/Fenêtre|Télécommande/Manette|Chargeur/Rallonge|Lunettes/Jumelles|Aspirateur/Balai|Savon/Shampoing|Écharpe/Cravate|Ventilateur/Sèche-cheveux|Casque audio/Bouchons d'oreille|Post-it/Calendrier|Couette/Sac de couchage|Frigo/Glacière|Marteau/Tournevis|Échelle/Tabouret|Casquette/Bonnet|Poubelle/Panier à linge|Rideau/Volet|Réveil/Minuteur|Bague/Boucle d'oreille|Enveloppe/Colis|Thermomètre/Balance|Allumettes/Briquet"],
  lieux: ["Lieux", "Plage/Piscine|Bibliothèque/Musée|Hôpital/Pharmacie|Boulangerie/Fast-food|Cinéma/Théâtre|Prison/Internat|Gare/Aéroport|Camping/Hôtel|Boîte de nuit/Mariage|Église/Château|Zoo/Ferme|Salle de sport/Sauna|Station de ski/Patinoire|Forêt/Jardin|Magasin de meubles/Brocante|Parc d'attractions/Aquarium|Laverie/Station de lavage|Cimetière/Parking|Désert/Banquise|Métro/Ascenseur|Cave/Grenier|Restaurant/Cantine|Pont/Tunnel|Lac/Rivière|Stade/Salle de concert|Péage/Douane|Phare/Moulin|Grotte/Mine|Balcon/Toit|Cirque/Fête foraine|Île déserte/Jungle"],
  metiers: ["Métiers", "Pompier/Policier|Prof/Animateur de colo|Dentiste/Coiffeur|Pilote d'avion/Capitaine de bateau|Boulanger/Pizzaïolo|Youtubeur/Présentateur télé|Magicien/Clown|Chirurgien/Boucher|Facteur/Livreur|Astronaute/Plongeur|Pirate/Viking|Agent secret/Détective|DJ/Chef d'orchestre|Vigile/Arbitre|Influenceur/Politicien|Mannequin/Danseur|Cuisinier/Chimiste|Avocat/Vendeur de voitures|Fermier/Jardinier|Infirmier/Vétérinaire|Serveur/Caissier|Plombier/Électricien|Chauffeur de taxi/Conducteur de train|Photographe/Peintre|Acteur/Chanteur|Psychologue/Voyante|Guide touristique/Moniteur de ski|Journaliste/Écrivain|Tatoueur/Maquilleur|Éboueur/Déménageur|Maître-nageur/Garde du corps|Opticien/Bijoutier"],
  sport: ["Sport & loisirs", "Foot/Rugby|Tennis/Ping-pong|Ski/Surf|Boxe/Catch|Natation/Plongée|Échecs/Poker|Bowling/Pétanque|Yoga/Méditation|Karaoké/Concert|Escalade/Parkour|Vélo/Trottinette|Basket/Volley|Pêche/Chasse|Course à pied/Marche|Jeux vidéo/Jeu de société|Golf/Billard|Danse/Zumba|Puzzle/Lego|Cerf-volant/Drone|Paintball/Laser game|Skateboard/Roller|Judo/Escrime|Handball/Water-polo|Équitation/Moto-cross|Saut à l'élastique/Parachute|Tir à l'arc/Fléchettes|Badminton/Squash|Kayak/Voile|Musculation/Gymnastique|Escape game/Chasse au trésor|Tricot/Origami|Cache-cache/Chat perché"],
  ecrans: ["Écrans & imaginaire", "Vampire/Zombie|Sorcier/Super-héros|Dessin animé/Manga|Série/Téléréalité|Dragon/Dinosaure|Momie/Squelette|Robot/Extraterrestre|Princesse/Reine|Chevalier/Ninja|Sirène/Fée|Père Noël/Lapin de Pâques|Cow-boy/Mousquetaire|Mème/GIF|Story/Vlog|Selfie/Photo de classe|Podcast/Radio|Émoji/Sticker|Streamer/Commentateur sportif|Clip/Bande-annonce|Halloween/Carnaval|Fantôme/Démon|Génie de la lampe/Bonne fée|Loup-garou/Yéti|Film d'horreur/Film de guerre|Géant/Ogre|Château hanté/Labyrinthe|Machine à remonter le temps/Téléporteur|Journal télévisé/Météo|Jeu télévisé/Concours de chant|Appel vidéo/Message vocal|Soucoupe volante/Fusée|Boss final/Méchant de film"],
  fac: ["Vie étudiante", "Partiel/Oral|Amphi/Salle de cinéma|Prof d'amphi/Chargé de TD|BU/Salle d'attente|Cafét/Distributeur|Coloc/Famille|Rattrapage/Redoublement|Fiche de révision/Antisèche|Stylo/Surligneur|Calculatrice/Ordinateur|Note/Classement|Soirée étudiante/Anniversaire|Bourse/Job étudiant|Nuit blanche/Sieste|Théorème/Recette|Code informatique/Partition de musique|Grève/Vacances|Exposé/Débat|Stage/Colo|Groupe de TD/Groupe de potes|Carte étudiante/Carte d'identité|Emploi du temps/Horaires de bus|Appart étudiant/Chambre d'hôtel|Diplôme/Médaille|Retard/Absence|Mémoire de master/Roman|Rentrée/Premier rendez-vous|Machine à café/Fontaine à eau|Licence/Permis de conduire|Erasmus/Voyage de classe|Travail de groupe/Match d'équipe"],
  nimp: ["Grand n'importe quoi", "Pet/Rot|Slip/Maillot de bain|Belle-mère/Prof de maths|Chaussette sale/Fromage qui pue|Mon ex/Mon dentiste|Tonton bourré/Père Noël|Crotte de nez/Chewing-gum sous la table|Dormir en cours/Hiberner|Papy/Tortue|Caleçon/Couche-culotte|Toilettes publiques/Piscine municipale|Bisou baveux/Chien qui lèche|Morve/Slime|Cheveu dans la soupe/Mouche dans le verre|Sauce samouraï/Lave de volcan|Pigeon/Dinosaure|Gros orteil/Saucisse|Mamie au volant/Formule 1|Ronfleur/Tronçonneuse|Coup de soleil/Homard|Chaussettes dans les tongs/Crocs|Parler à ses plantes/Parler tout seul|Vendeur de crypto/Vendeur de tapis|Vocal de 4 minutes/Podcast|Chat qui pousse un verre/Bébé qui jette sa cuillère|Texto à son ex à 3 h/Appel de sa mère à 7 h|Rater une marche/Glisser sur une banane|Prof qui fait l'appel/Contrôleur dans le tram|Cousin bizarre au mariage/Voisin qui tond le dimanche|Réveil du lundi/Alarme incendie|Moustique la nuit/Voisin qui perce|Abonnement à la salle de sport/Résolution du Nouvel An|Meuble en kit/Puzzle de 1000 pièces|Slow gênant/Câlin trop long|Chien qui pète/Fromage oublié au frigo|Wi-Fi qui coupe/Ascenseur en panne|Chanter sous la douche/Parler dans son sommeil|Valise qui ferme pas/Jean trop petit|Cheveux du matin/Nid d'oiseau|Batterie à 1 %/Envie pressante|Tata qui pince les joues/Dentiste qui pose des questions|Douche froide/Baignade en Bretagne"],
};
const CATS = Object.entries(PAIRES).map(([id, [nom, s]]) => ({ id, nom, paires: s.split("|").map(p => p.split("/")) }));
const ROLE = { b: ["un Civil", "bande", "Civil"], l: ["un Undercover", "louche", "Undercover"], f: ["Mr White", "fantome", "Mr White"] };

const app = document.getElementById("app");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => Math.random().toString(36).slice(2, 10);
const melange = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]] } return a };
const enc = s => [...btoa(unescape(encodeURIComponent(s)))].reverse().join("");
const dec = s => { try { return decodeURIComponent(escape(atob([...s].reverse().join("")))) } catch { return "?" } };
const memo = {
  get(k) { try { return JSON.parse(sessionStorage.getItem(k)) } catch { return null } },
  set(k, v) { try { v == null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, JSON.stringify(v)) } catch {} },
};

// Les relais sont publics : seul ce que le jeu fabrique lui-même est accepté.
const nb = Number.isFinite, txt = v => typeof v === "string" && v.length <= 400;
const idOk = v => typeof v === "string" && /^[a-z0-9]{1,8}$/.test(v);
const cleOk = v => typeof v === "string" && /^[\w+/=:-]{0,400}$/.test(v);
const ou = f => v => v == null || f(v);
const parmi = (...l) => v => l.includes(v);
const liste = f => v => Array.isArray(v) && v.every(x => f(x));
const objet = v => !!v && typeof v === "object" && !Array.isArray(v);
const table = f => v => objet(v) && Object.entries(v).every(([k, x]) => idOk(k) && f(x));
const forme = o => v => objet(v) && Object.entries(o).every(([k, f]) => f(v[k]));
const oui = parmi(true, false);
const messageOk = forme({ id: idOk, nom: txt, vu: nb, vote: ou(forme({ cle: cleOk, t: idOk })), t: nb });
const partieOk = forme({
  code: v => txt(v) && /^[A-Z]{4}$/.test(v), t: ou(nb), manche: nb, rev: nb, fin: ou(nb), cat: txt, cle: cleOk,
  phase: parmi("salon", "devoile", "parole", "vote", "egalite", "resultat", "fantome", "fin"),
  joueurs: liste(forme({ id: idOk, nom: txt, local: ou(oui), la: ou(oui), vivant: ou(oui), vu: ou(nb), mot: ou(cleOk), role: ou(parmi("b", "l", "f")) })),
  opts: forme({ louches: nb, fantome: oui, nouveauMot: oui, cats: liste(idOk), minutes: ou(nb), voteHote: ou(oui) }),
  ordre: liste(idOk), votes: table(idOk), compte: ou(table(nb)), cand: ou(liste(idOk)), dernier: ou(idOk),
  paire: ou(liste(cleOk)), gagnant: ou(parmi("bande", "louches", "fantome")),
});

const RELAIS = ["wss://broker.emqx.io:8084/mqtt", "wss://broker.hivemq.com:8884/mqtt"];
const BASE = "undercover-k7q2/";
let clients = [], salle = null;
const joueursVus = new Map();

let moi = memo.get("ml-moi");
let st = memo.get("ml-partie");
if (!partieOk(st)) st = null;
let vu = null;
let pres = null;
const ui = { anim: { vu: memo.get("ml-anim"), on: false }, coupe: false, choix: null, carte: false, passe: null, voteLocal: null, revoir: null, erreur: "", quitter: false, horsLigne: false, attente: false };

function sortir() {
  for (const c of clients) try { c.end(true) } catch {}
  clients = []; salle = null; joueursVus.clear();
}

function entrer(code) {
  return new Promise((ok, ko) => {
    sortir();
    if (!window.mqtt) return ko(new Error("hors ligne"));
    const c = code.toUpperCase(), pre = BASE + c + "/";
    let fait = false;
    clients = RELAIS.map(url => {
      const cl = mqtt.connect(url, { clientId: "ucv_" + uid(), reconnectPeriod: 2000, connectTimeout: 8000, keepalive: 20 });
      cl.on("connect", () => {
        cl.subscribe(pre + "#", { qos: 1 });
        salle = c;
        if (moi?.hote && st) publier(); else envoyer();
        majCoupe();
        if (!fait) { fait = true; ok() }
      });
      cl.on("close", majCoupe);
      cl.on("error", () => {});
      cl.on("message", (t, b, pk) => { if (t.startsWith(pre)) recu(t.slice(pre.length), b.toString(), pk?.retain) });
      return cl;
    });
    setTimeout(() => { if (!fait) { fait = true; ko(new Error("délai")) } }, 10000);
  });
}

function majCoupe() {
  const c = !clients.some(x => x.connected);
  if (c !== ui.coupe) { ui.coupe = c; render() }
}

function diffuser(sujet, obj) {
  if (!salle) return;
  const s = BASE + salle + "/" + sujet, p = obj ? JSON.stringify({ ...obj, t: Date.now() }) : "";
  for (const c of clients) if (c.connected) c.publish(s, p, { qos: 1, retain: true });
}

function recu(sujet, texte, garde) {
  let d = null;
  try { d = texte ? JSON.parse(texte) : null } catch { return }
  if (d && !(sujet === "etat" ? partieOk(d) : messageOk(d) && sujet === "j/" + d.id)) return;
  if (garde && d && Date.now() - (d.t || 0) > 120000) return;
  if (sujet === "etat" && !moi?.hote) {
    if (d && vu && d.code === vu.code && (d.t || 0) < (vu.t || 0)) return;
    if (vu?.phase === "parole" && d?.phase === "vote" && Math.abs(vu.fin - Date.now()) < 2000 && bipFait !== vu.fin) { bipFait = vu.fin; bip() }
    vu = d && d.code === moi?.code ? d : null;
    if (vu) ui.attente = false;
    if (vu && pres && vu.phase !== "vote" && pres.vote) { pres.vote = null; envoyer() }
    render();
  } else if (sujet.startsWith("j/") && moi?.hote && st) {
    if (d) {
      if ((d.t || 0) < (joueursVus.get(d.id)?.p.t || 0)) return;
      joueursVus.set(d.id, { p: d, t: Date.now() });
    } else joueursVus.delete(sujet.slice(2));
    lireJoueurs();
  }
}

setInterval(() => {
  if (!salle) return;
  if (moi?.hote && st) { lireJoueurs(); if (Date.now() - envoye > 60000) diffuserEtat() } else envoyer();
}, 10000);

let envoye = 0;
function diffuserEtat() {
  const { deja, ...pub } = st;
  diffuser("etat", pub);
  envoye = Date.now();
}

function publier() {
  memo.set("ml-partie", st);
  diffuserEtat();
  render();
}

function lireJoueurs() {
  let change = false;
  const presents = new Set();
  for (const { p: j, t } of joueursVus.values()) {
    if (Date.now() - t > 30000) continue;
    presents.add(j.id);
    const nom = j.nom.trim().slice(0, 20) || "Sans nom";
    let x = st.joueurs.find(q => q.id === j.id);
    if (!x) {
      if (st.phase === "salon" && st.joueurs.length < 20) { st.joueurs.push({ id: j.id, nom, local: false }); change = true }
      continue;
    }
    if (st.phase === "salon" && x.nom !== nom) { x.nom = nom; change = true }
    if (st.phase === "devoile" && j.vu === st.rev && x.vu !== st.rev) { x.vu = st.rev; change = true }
    if (st.phase === "vote" && x.vivant && j.vote?.cle === st.cle && cibleOk(x.id, j.vote.t) && st.votes[x.id] !== j.vote.t) { st.votes[x.id] = j.vote.t; change = true }
  }
  for (const x of st.joueurs) if (!x.local) { const la = presents.has(x.id); if (x.la !== la) { x.la = la; change = true } }
  if (change) { finVote(); publier() }
}

function envoyer() { if (pres) diffuser("j/" + pres.id, pres) }

const joueur = id => st.joueurs.find(x => x.id === id);
const vivants = () => st.joueurs.filter(x => x.vivant);
const cibleOk = (qui, t) => t !== qui && !!joueur(t)?.vivant && (!st.cand || st.cand.includes(t));

function nouveauCode() {
  const l = "ABCDEFGHJKMNPQRSTUVWXYZ";
  return Array.from({ length: 4 }, () => l[Math.floor(Math.random() * l.length)]).join("");
}

function creer() {
  st = { code: nouveauCode(), phase: "salon", opts: { louches: 1, fantome: false, nouveauMot: false, cats: CATS.map(c => c.id) }, joueurs: [], manche: 0, rev: 0, ordre: [], votes: {}, cle: "", cand: null, dernier: null, paire: null, cat: "", gagnant: null, deja: [] };
  moi = { id: uid(), hote: true, code: st.code };
  memo.set("ml-moi", moi);
  ui.horsLigne = false;
  publier();
  entrer(st.code).then(publier).catch(() => { ui.horsLigne = !salle; render() });
}

async function rejoindre(nom, code) {
  nom = nom.trim().slice(0, 20);
  code = code.trim().toUpperCase();
  if (!nom) { ui.erreur = "Tape ton prénom."; return render() }
  if (!/^[A-Z]{4}$/.test(code)) { ui.erreur = "Le code fait 4 lettres, il est sur le tel de l'hôte."; return render() }
  moi = { id: moi?.id && !moi.hote ? moi.id : uid(), nom, code, hote: false };
  memo.set("ml-moi", moi);
  pres = { id: moi.id, nom, vu: 0, vote: null };
  ui.erreur = ""; ui.attente = true; render();
  try {
    await entrer(code);
    setTimeout(() => { if (!vu && moi && !moi.hote) { ui.attente = false; render() } }, 6000);
  } catch {
    ui.attente = false;
    ui.erreur = "Impossible de joindre la partie : vérifie que ce tel a internet, puis réessaie.";
    moi = null; memo.set("ml-moi", null); render();
  }
}

function quitter() {
  if (moi?.hote) diffuser("etat", null); else if (pres) diffuser("j/" + pres.id, null);
  const vieux = clients;
  clients = []; salle = null; joueursVus.clear();
  setTimeout(() => vieux.forEach(c => { try { c.end() } catch {} }), 800);
  moi = null; st = null; vu = null; pres = null;
  memo.set("ml-moi", null); memo.set("ml-partie", null);
  Object.assign(ui, { carte: false, passe: null, voteLocal: null, revoir: null, quitter: false, horsLigne: false, attente: false });
  render();
}

function maxUndercovers() { return Math.max(1, st.joueurs.length - 2 - (fantomePossible() && st.opts.fantome ? 1 : 0)) }
function fantomePossible() { return st.joueurs.length >= 4 }

function distribuer() {
  const pool = [];
  for (const c of CATS) if (st.opts.cats.includes(c.id)) c.paires.forEach((_, i) => pool.push([c, i]));
  let libres = pool.filter(([c, i]) => !st.deja.includes(c.id + ":" + i));
  if (!libres.length) { st.deja = []; libres = pool }
  const [c, i] = libres[Math.floor(Math.random() * libres.length)];
  st.deja.push(c.id + ":" + i);
  let [a, b] = c.paires[i];
  if (Math.random() < 0.5) [a, b] = [b, a];
  st.paire = [enc(a), enc(b)];
  st.cat = c.nom;
  for (const x of st.joueurs) { x.mot = x.role === "b" ? st.paire[0] : x.role === "l" ? st.paire[1] : ""; x.vu = 0 }
  st.rev++;
}

function ordre() {
  const o = melange(vivants());
  while (o[0]?.role === "f" && o.length > 1) o.push(o.shift());
  return o.map(x => x.id);
}

function lancer() {
  if (st.joueurs.length < 3 || !st.opts.cats.length) return;
  const f = fantomePossible() && st.opts.fantome ? 1 : 0;
  const l = Math.min(st.opts.louches, maxUndercovers());
  melange(st.joueurs).forEach((x, i) => { x.role = i < l ? "l" : i < l + f ? "f" : "b"; x.vivant = true });
  Object.assign(st, { manche: 1, cle: "1-1", votes: {}, cand: null, dernier: null, gagnant: null });
  distribuer();
  st.ordre = ordre();
  st.phase = "devoile";
  publier();
}

function manche() {
  st.manche++;
  Object.assign(st, { votes: {}, cand: null, cle: st.manche + "-1" });
  st.ordre = ordre();
  if (st.opts.nouveauMot) { distribuer(); st.phase = "devoile" } else parler();
}

function parler() { st.phase = "parole"; st.fin = Date.now() + (st.opts.minutes || 10) * 60000 }

function finVote() {
  if (st.phase !== "vote") return;
  if (vivants().every(x => st.votes[x.id])) depouiller();
}

function depouiller() {
  const compte = {};
  for (const t of Object.values(st.votes)) compte[t] = (compte[t] || 0) + 1;
  st.compte = compte;
  const max = Math.max(...Object.values(compte));
  const top = Object.keys(compte).filter(k => compte[k] === max);
  if (top.length > 1) { st.phase = "egalite"; st.cand = top } else eliminer(top[0]);
}

function eliminer(id) {
  const x = joueur(id);
  if (!x) return;
  x.vivant = false;
  st.dernier = id;
  st.phase = x.role === "f" ? "fantome" : "resultat";
}

function gagnant() {
  const v = vivants(), b = v.filter(x => x.role === "b").length;
  if (v.length === b) return "bande";
  if (b <= 1) return "louches";
  return null;
}

function suite() {
  const g = gagnant();
  if (g) { st.gagnant = g; st.phase = "fin" } else manche();
  publier();
}

const actions = {
  creer,
  rejoindre: () => rejoindre(val("nom-in"), val("code-in")),
  ajouter() {
    const nom = val("nouveau").trim().slice(0, 20);
    if (!nom || st.joueurs.length >= 20) return;
    st.joueurs.push({ id: uid(), nom, local: true });
    document.getElementById("nouveau").value = "";
    publier();
    document.getElementById("nouveau")?.focus();
  },
  retirer(id) { st.joueurs = st.joueurs.filter(x => x.id !== id); publier() },
  louches(d) { st.opts.louches = Math.min(maxUndercovers(), Math.max(1, st.opts.louches + Number(d))); publier() },
  fantome() { st.opts.fantome = !st.opts.fantome; st.opts.louches = Math.min(st.opts.louches, maxUndercovers()); publier() },
  nouveauMot() { st.opts.nouveauMot = !st.opts.nouveauMot; publier() },
  cat(id) { const c = st.opts.cats; st.opts.cats = c.includes(id) ? c.filter(x => x !== id) : [...c, id]; publier() },
  lancer,
  passer(id) { ui.passe = { id, pret: false }; ui.carte = false; render() },
  pret() { ui.passe.pret = true; render() },
  carte() { ui.carte = !ui.carte; render() },
  vuLocal() { const x = joueur(ui.passe.id); if (x && st.phase === "devoile") x.vu = st.rev; ui.passe = null; ui.carte = false; publier() },
  fermer() { ui.passe = null; ui.revoir = null; ui.voteLocal = null; ui.carte = false; render() },
  parole() { parler(); publier() },
  minutes(d) { st.opts.minutes = Math.min(10, Math.max(1, (st.opts.minutes || 10) + Number(d))); publier() },
  son() { try { localStorage.setItem("ml-son", sonOn() ? "0" : "1") } catch {} render() },
  vote() { Object.assign(st, { phase: "vote", votes: {} }); publier() },
  voteLocal(id) { ui.voteLocal = id; render() },
  voter(t) {
    if (moi?.hote) {
      if (ui.voteLocal && cibleOk(ui.voteLocal, t)) st.votes[ui.voteLocal] = t;
      ui.voteLocal = null; finVote(); publier();
    } else { pres.vote = { cle: vu.cle, t }; envoyer(); render() }
  },
  depouiller() { if (Object.keys(st.votes).length) { depouiller(); publier() } },
  revoter() { const n = Number(st.cle.split("-")[1] || 1) + 1; Object.assign(st, { phase: "vote", votes: {}, cle: st.manche + "-" + n }); publier() },
  trancher(id) { if (!joueur(id)) return; ui.choix = null; eliminer(id); publier() },
  choisir(id) { ui.choix = id; render() },
  voteHote() { st.opts.voteHote = st.opts.voteHote === false; publier() },
  finAnim() { ui.anim.on = false; document.getElementById("anim").innerHTML = "" },
  suite,
  devine(ok) { if (ok === "1") { st.gagnant = "fantome"; st.phase = "fin"; publier() } else suite() },
  revoir(id) { ui.revoir = id; ui.carte = false; render() },
  jaiVu() { pres.vu = vu.rev; envoyer(); ui.carte = false; render() },
  rejouer() {
    for (const x of st.joueurs) { delete x.role; delete x.mot; delete x.vivant; delete x.vu }
    Object.assign(st, { phase: "salon", manche: 0, gagnant: null, dernier: null, paire: null });
    publier();
  },
  quitter() { if (ui.quitter) quitter(); else { ui.quitter = true; render(); setTimeout(() => { ui.quitter = false; render() }, 3000) } },
};

function val(id) { return document.getElementById(id)?.value ?? "" }

document.addEventListener("click", e => {
  const b = e.target.closest("[data-a]");
  if (!b || b.disabled) return;
  actions[b.dataset.a]?.(b.dataset.v);
});
document.addEventListener("keydown", e => {
  if (e.key !== "Enter") return;
  if (e.target.id === "nouveau") actions.ajouter();
  if (e.target.id === "code-in" || e.target.id === "nom-in") actions.rejoindre();
});

const tags = x => (x.local ? `<span class="tag">ce tel</span>` : `<span class="tag ${x.la === false ? "non" : "v"}">${x.la === false ? "parti" : "son tel"}</span>`);
const nomDe = (s, id) => esc(s.joueurs.find(x => x.id === id)?.nom ?? "?");

function barre(s) {
  return `<div class="barre"><b>Under<em>cover</em></b>
    <span class="ligne">${moi && ui.coupe ? `<span class="tag non">réseau…</span>` : ""}${s?.code && (salle || !moi?.hote) ? `<span class="tag">${esc(s.code)}</span>` : ""}${s?.manche ? `<span class="tag">manche ${esc(s.manche)}</span>` : ""}
    <button class="petit" data-a="son" aria-pressed="${sonOn()}">${sonOn() ? "Son" : "Muet"}</button>
    <button class="petit" data-a="quitter">${ui.quitter ? "Sûr ? Retoucher" : "Quitter"}</button></span></div>`;
}

function regles() {
  return `<details><summary>Comment on joue</summary>
    <p>Presque tout le monde reçoit le même mot : ce sont les Civils. Un ou deux Undercovers reçoivent un mot voisin, et ne savent pas qu'ils sont Undercovers. Mr White, s'il y en a un, n'a aucun mot.</p>
    <p>Chacun son tour, on dit une phrase ou un mot qui décrit son mot, sans le prononcer. On débat, puis tout le monde vote pour éliminer quelqu'un.</p>
    <p>Les Civils gagnent quand tous les Undercovers et Mr White sont sortis. Les Undercovers gagnent s'il ne reste qu'un Civil. Mr White éliminé gagne s'il devine le mot des Civils.</p></details>`;
}

function vueAccueil() {
  const code = (location.hash.match(/^#([a-zA-Z]{4})$/) || [])[1] || "";
  return `<div class="bloc" style="gap:10px">
      <p class="sur">Jeu de mots secrets · 3 à 20 joueurs</p>
      <h1>Under<em>cover</em></h1>
      <p class="aide">Un mot pour les Civils, un mot voisin pour les Undercovers. Trouvez qui ne parle pas de la même chose.</p>
    </div>
    <button class="gros" data-a="creer">Créer une partie</button>
    <p class="aide" style="text-align:center">On peut jouer à plusieurs sur ce seul tel, ou faire venir d'autres tels avec le code.</p>
    <div class="bloc">
      <h2>Rejoindre une partie</h2>
      <input id="nom-in" placeholder="Ton prénom" maxlength="20" autocomplete="off">
      <input id="code-in" placeholder="CODE" maxlength="4" autocapitalize="characters" autocomplete="off" value="${esc(code)}">
      ${ui.erreur ? `<p class="alerte">${esc(ui.erreur)}</p>` : ""}
      <button class="gros" data-a="rejoindre" ${ui.attente ? "disabled" : ""}>${ui.attente ? "Connexion…" : "Rejoindre"}</button>
    </div>
    ${regles()}`;
}

function listeOrdre(s, monId) {
  return `<ul class="joueurs">${s.ordre.map((id, i) => {
    const x = s.joueurs.find(q => q.id === id);
    return `<li class="${x?.vivant ? "" : "mort"} ${id === monId ? "moi" : ""}"><span class="num">${i + 1}</span><span class="nom">${nomDe(s, id)}</span></li>`;
  }).join("")}${s.joueurs.filter(x => !x.vivant).map(x => `<li class="mort"><span class="num">–</span><span class="nom">${esc(x.nom)}</span><span class="tag ${ROLE[x.role][1]}">${ROLE[x.role][2]}</span></li>`).join("")}</ul>`;
}

function annonce(s) {
  const x = s.joueurs.find(q => q.id === s.dernier);
  if (!x) return "";
  const [txt, cl] = ROLE[x.role];
  return `<div class="bloc annonce"><p class="sur">Éliminé par le vote</p><p class="grand">${esc(x.nom)}</p><p>C'était <b class="${cl}">${txt}</b>.</p></div>`;
}

function fin(s) {
  const t = { bande: ["Les Civils gagnent", "Tous les Undercovers sont démasqués.", "bande"], louches: ["Les Undercovers gagnent", "Il ne reste qu'un Civil.", "louche"], fantome: ["Mr White gagne", "Il a deviné le mot des Civils.", "fantome"] }[s.gagnant] || ["Fin", "", ""];
  return `<div class="bloc annonce"><p class="sur">Partie terminée</p><p class="grand ${t[2]}">${t[0]}</p><p class="aide">${t[1]}</p></div>
    <div class="mots"><div><span class="sur bande">Civils</span><b>${esc(dec(s.paire[0]))}</b></div><div><span class="sur louche">Undercovers</span><b>${esc(dec(s.paire[1]))}</b></div></div>
    <p class="aide">Catégorie : ${esc(s.cat)}</p>
    <ul class="joueurs">${s.joueurs.map(x => `<li><span class="nom">${esc(x.nom)}</span><span class="tag ${ROLE[x.role][1]}">${ROLE[x.role][2]}</span></li>`).join("")}</ul>`;
}

function carteMot(mot, role, nom) {
  if (!ui.carte) return `<button class="carte" data-a="carte"><span class="sur">${nom ? esc(nom) + ", ton mot" : "Ton mot"}</span><span class="grand">Touche pour voir</span><span class="aide">Personne ne regarde ?</span></button>`;
  if (role === "f") return `<button class="carte ouverte" data-a="carte"><span class="sur">Tu n'as pas de mot</span><span class="mot">Mr White</span><span>Écoute les autres et bluffe. Touche pour cacher.</span></button>`;
  return `<button class="carte ouverte" data-a="carte"><span class="sur">Ton mot</span><span class="mot">${esc(dec(mot))}</span><span>Touche pour cacher.</span></button>`;
}

function vueHote() {
  const J = st.joueurs;
  let h = barre(st);
  if (st.phase === "salon") {
    const n = J.length;
    h += salle
      ? `<div class="bloc"><p class="sur">Code de la partie</p><div class="code">${[...st.code].map(c => `<span>${c}</span>`).join("")}</div><p class="aide">Les autres ouvrent ce lien sur leur tel (4G ou Wi-Fi, peu importe) et tapent leur prénom :</p><p class="lien">${esc(location.origin + location.pathname)}#${st.code}</p></div>`
      : `<div class="bloc"><p class="aide">${ui.horsLigne ? "Pas de connexion pour l'instant : ajoutez tout le monde sur ce tel et passez-vous le tel. Les autres tels pourront rejoindre dès que le réseau revient." : "Ouverture de la partie aux autres tels…"}</p></div>`;
    h += `<div class="bloc"><h2>Joueurs <span class="tag">${n}</span></h2>
      ${n ? `<ul class="joueurs">${J.map(x => `<li><span class="nom">${esc(x.nom)}</span>${tags(x)}<button class="retirer" data-a="retirer" data-v="${esc(x.id)}" aria-label="Retirer ${esc(x.nom)}">×</button></li>`).join("")}</ul>` : `<p class="aide">Personne pour l'instant. Ajoute les joueurs qui partagent ce tel (toi compris).</p>`}
      <div class="ligne"><input id="nouveau" placeholder="Prénom, joue sur ce tel" maxlength="20"><button class="second" data-a="ajouter">Ajouter</button></div></div>
      <div class="bloc"><h2>Réglages</h2>
      <div class="reglage"><span>Undercovers<small>mot voisin</small></span><span class="pas"><button data-a="louches" data-v="-1" aria-label="Moins">−</button><output>${Math.min(st.opts.louches, maxUndercovers())}</output><button data-a="louches" data-v="1" aria-label="Plus">+</button></span></div>
      <div class="reglage"><span>Temps pour parler<small>puis ça sonne et on vote</small></span><span class="pas"><button data-a="minutes" data-v="-1" aria-label="Moins">−</button><output>${st.opts.minutes || 10} min</output><button data-a="minutes" data-v="1" aria-label="Plus">+</button></span></div>
      <div class="reglage"><span>Vote sur le tel de l'hôte<small>sinon chacun vote en secret sur son tel</small></span><button class="bascule" data-a="voteHote" aria-pressed="${st.opts.voteHote !== false}" aria-label="Vote sur le tel de l'hôte"></button></div>
      <div class="reglage"><span>Mr White<small>${fantomePossible() ? "un joueur sans mot" : "à partir de 4 joueurs"}</small></span><button class="bascule" data-a="fantome" aria-pressed="${st.opts.fantome && fantomePossible()}" aria-label="Mr White" ${fantomePossible() ? "" : "disabled"}></button></div>
      <div class="reglage"><span>Nouveau mot à chaque manche<small>mêmes rôles, nouvelle paire après chaque vote</small></span><button class="bascule" data-a="nouveauMot" aria-pressed="${st.opts.nouveauMot}" aria-label="Nouveau mot à chaque manche"></button></div>
      <p class="sur">Catégories</p>
      <div class="puces">${CATS.map(c => `<button class="puce" data-a="cat" data-v="${c.id}" aria-pressed="${st.opts.cats.includes(c.id)}">${esc(c.nom)}</button>`).join("")}</div></div>
      <button class="gros" data-a="lancer" ${n >= 3 && st.opts.cats.length ? "" : "disabled"}>${n >= 3 ? "Lancer la partie" : "Il faut au moins 3 joueurs"}</button>
      ${regles()}`;
  } else if (st.phase === "devoile") {
    const ok = J.filter(x => x.vu === st.rev).length;
    h += `<div class="bloc"><h2>${st.manche > 1 ? "Nouveau mot !" : "Chacun regarde son mot"}</h2><p class="aide">Ceux de ce tel touchent leur prénom, chacun son tour. Les autres regardent sur leur tel.</p>
      <ul class="joueurs">${J.map(x => `<li><span class="nom">${esc(x.nom)}</span>${x.vu === st.rev ? `<span class="tag ok">vu</span>` : x.local ? `<button class="petit" data-a="passer" data-v="${esc(x.id)}">Voir mon mot</button>` : `<span class="tag">sur son tel</span>`}</li>`).join("")}</ul></div>
      <button class="gros" data-a="parole">${ok === J.length ? "Tout le monde a vu, on parle" : `On parle quand même (${ok}/${J.length} ont vu)`}</button>`;
  } else if (st.phase === "parole") {
    h += `<div class="bloc"><h2>Manche ${esc(st.manche)} : on décrit</h2><p class="aide">Dans cet ordre, chacun dit un mot ou une petite phrase sur son mot. Ensuite on débat.</p>${listeOrdre(st)}</div>
      ${minuteur(st)}
      <button class="gros" data-a="vote">Voter maintenant</button>`;
  } else if (st.phase === "vote" && st.opts.voteHote !== false) {
    const c = vivants().filter(x => !st.cand || st.cand.includes(x.id));
    h += `<div class="bloc"><h2>Qui sort ?</h2><p class="aide">Votez à voix haute ou à main levée, puis touchez le joueur éliminé. Son rôle s'affichera sur tous les tels.</p>
      <div class="choix">${c.map(x => `<button data-a="choisir" data-v="${esc(x.id)}" aria-pressed="${ui.choix === x.id}">${esc(x.nom)}</button>`).join("")}</div></div>
      <button class="gros" data-a="trancher" data-v="${esc(ui.choix)}" ${ui.choix ? "" : "disabled"}>${ui.choix ? "Éliminer " + esc(joueur(ui.choix)?.nom) : "Choisis qui sort"}</button>`;
  } else if (st.phase === "vote") {
    const v = vivants(), fait = v.filter(x => st.votes[x.id]).length;
    h += `<div class="bloc"><h2>Vote${st.cand ? " entre les ex æquo" : ""} <span class="tag">${fait}/${v.length}</span></h2><p class="aide">Chacun vote en secret pour éliminer quelqu'un.</p>
      <ul class="joueurs">${v.map(x => `<li><span class="nom">${esc(x.nom)}</span>${st.votes[x.id] ? `<span class="tag ok">a voté</span>` : x.local ? `<button class="petit" data-a="voteLocal" data-v="${esc(x.id)}">Voter</button>` : `<span class="tag">sur son tel</span>`}</li>`).join("")}</ul></div>
      ${fait ? `<button class="second" data-a="depouiller">Dépouiller sans attendre</button>` : ""}`;
  } else if (st.phase === "egalite") {
    h += `<div class="bloc annonce"><p class="sur">Égalité</p><p class="grand">${st.cand.map(id => nomDe(st, id)).join(" · ")}</p><p class="aide">Revotez entre eux, ou touchez celui que le groupe sort.</p></div>
      <button class="gros" data-a="revoter">Revoter entre eux</button>
      <div class="choix">${st.cand.map(id => `<button data-a="trancher" data-v="${esc(id)}">Sortir ${nomDe(st, id)}</button>`).join("")}</div>`;
  } else if (st.phase === "resultat") {
    h += annonce(st) + `<button class="gros" data-a="suite">${gagnant() ? "Voir qui gagne" : st.opts.nouveauMot ? "Manche suivante, nouveau mot" : "Manche suivante"}</button>`;
  } else if (st.phase === "fantome") {
    h += annonce(st) + `<div class="bloc"><h2>Dernière chance</h2><p class="aide">Mr White dit à voix haute le mot des Civils, selon lui. Il a trouvé ?</p>
      <div class="choix"><button data-a="devine" data-v="1">Trouvé, il gagne</button><button data-a="devine" data-v="0">Raté</button></div></div>`;
  } else if (st.phase === "fin") {
    h += fin(st) + `<button class="gros" data-a="rejouer">Rejouer avec les mêmes</button>`;
  }
  if (["parole", "vote", "egalite", "resultat", "fantome"].includes(st.phase)) h += revoirLocal();
  return h + voiles();
}

function voiles() {
  if (ui.passe) {
    const x = joueur(ui.passe.id);
    if (!x) return "";
    if (!ui.passe.pret) return `<div class="voile"><div><p class="sur">Passe le tel à</p><p class="grand">${esc(x.nom)}</p><p class="aide">Les autres, on ne regarde pas.</p><button class="gros" data-a="pret">C'est moi, ${esc(x.nom)}</button><button class="second" data-a="fermer">Annuler</button></div></div>`;
    return `<div class="voile"><div>${carteMot(x.mot, x.role, x.nom)}<button class="gros" data-a="vuLocal">J'ai vu, je rends le tel</button></div></div>`;
  }
  if (ui.revoir) {
    const x = joueur(ui.revoir);
    return `<div class="voile"><div><p class="sur">Pour ${esc(x.nom)} seulement</p>${carteMot(x.mot, x.role, x.nom)}<button class="gros" data-a="fermer">Cacher</button></div></div>`;
  }
  if (ui.voteLocal) {
    const x = joueur(ui.voteLocal);
    const c = vivants().filter(q => cibleOk(x.id, q.id));
    return `<div class="voile"><div><p class="sur">Vote secret</p><p class="grand">${esc(x.nom)}, qui sort ?</p><div class="choix">${c.map(q => `<button data-a="voter" data-v="${esc(q.id)}">${esc(q.nom)}</button>`).join("")}</div><button class="second" data-a="fermer">Annuler</button></div></div>`;
  }
  return "";
}

function vueJoueur() {
  let h = barre(vu || moi);
  if (!vu) {
    return h + `<div class="bloc"><p class="grand">${ui.attente ? "Connexion…" : "On attend l'hôte"}</p><p class="aide">${ui.attente ? "" : `Aucun tel n'ouvre la partie ${esc(moi.code)} pour l'instant. Vérifie le code, ou attends que l'hôte rouvre la page.`}</p></div>`;
  }
  const e = vu.joueurs.find(x => x.id === moi.id);
  if (!e) {
    return h + `<div class="bloc"><h2>${vu.phase === "salon" ? "Tu es dans la salle" : "Partie déjà lancée"}</h2><p class="aide">${vu.phase === "salon" ? "Arrivée en cours…" : "Attends la prochaine partie : l'hôte te verra dans la salle."}</p></div>`;
  }
  if (vu.phase === "salon") {
    h += `<div class="bloc"><p class="sur">Tu es dans la partie</p><p class="grand">${esc(e.nom)}</p><p class="aide">L'hôte lance quand tout le monde est là.</p>
      <ul class="joueurs">${vu.joueurs.map(x => `<li class="${x.id === moi.id ? "moi" : ""}"><span class="nom">${esc(x.nom)}</span></li>`).join("")}</ul></div>${regles()}`;
    return h;
  }
  if (!e.vivant && vu.phase !== "fin") h += `<div class="bloc"><p class="aide">Tu es éliminé. Tu suis la partie sans voter.</p></div>`;
  if (vu.phase === "devoile") {
    const dejaVu = pres.vu === vu.rev || e.vu === vu.rev;
    h += `${vu.manche > 1 ? `<p class="sur">Nouveau mot !</p>` : ""}${carteMot(e.mot, e.role)}
      ${dejaVu ? `<p class="aide" style="text-align:center">C'est noté. On attend les autres.</p>` : `<button class="gros" data-a="jaiVu">J'ai vu mon mot</button>`}`;
  } else if (vu.phase === "parole") {
    h += `<div class="bloc"><h2>Manche ${esc(vu.manche)} : on décrit</h2><p class="aide">Chacun dit un mot ou une petite phrase, dans cet ordre.</p>${listeOrdre(vu, moi.id)}</div>${minuteur(vu)}`;
  } else if (vu.phase === "vote") {
    if (vu.opts?.voteHote !== false) h += `<div class="bloc"><h2>Vote en cours</h2><p class="aide">L'hôte désigne sur son tel qui sort. Le rôle s'affichera ici.</p></div>`;
    else if (e.vivant) {
      const c = vu.joueurs.filter(q => q.vivant && q.id !== e.id && (!vu.cand || vu.cand.includes(q.id)));
      const mon = pres.vote?.cle === vu.cle ? pres.vote.t : null;
      h += `<div class="bloc"><h2>Qui sort ?</h2><p class="aide">${mon ? "Vote envoyé. Tu peux encore changer." : "Ton vote reste secret jusqu'au résultat."}</p>
        <div class="choix">${c.map(q => `<button data-a="voter" data-v="${esc(q.id)}" aria-pressed="${q.id === mon}">${esc(q.nom)}</button>`).join("")}</div></div>`;
    } else h += `<div class="bloc"><h2>Vote en cours</h2></div>`;
  } else if (vu.phase === "egalite") {
    h += `<div class="bloc annonce"><p class="sur">Égalité</p><p class="grand">${vu.cand.map(id => nomDe(vu, id)).join(" · ")}</p><p class="aide">L'hôte relance un vote ou tranche.</p></div>`;
  } else if (vu.phase === "resultat" || vu.phase === "fantome") {
    h += annonce(vu) + (vu.phase === "fantome" ? `<div class="bloc"><p class="aide">${vu.dernier === moi.id ? "À toi : dis à voix haute le mot des Civils." : "Mr White tente de deviner le mot des Civils."}</p></div>` : "");
  } else if (vu.phase === "fin") {
    h += fin(vu) + `<p class="aide" style="text-align:center">L'hôte peut relancer une partie.</p>`;
  }
  if (["parole", "vote", "egalite", "resultat", "fantome"].includes(vu.phase)) h += `<p class="sur">Revoir ma carte</p>` + carteMot(e.mot, e.role);
  return h;
}

const mmss = r => Math.floor(r / 60) + ":" + String(r % 60).padStart(2, "0");
let audio = null, bipFait = 0;
const sonOn = () => { try { return localStorage.getItem("ml-son") !== "0" } catch { return true } };
document.addEventListener("pointerdown", () => { try { audio ??= new AudioContext(); audio.resume() } catch {} }, { capture: true });
function bip() {
  if (!sonOn() || !audio) return;
  const t = audio.currentTime;
  for (const [f, d] of [[880, 0], [1320, 0.16]]) {
    const o = audio.createOscillator(), g = audio.createGain();
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, t + d);
    g.gain.exponentialRampToValueAtTime(0.3, t + d + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.28);
    o.connect(g).connect(audio.destination);
    o.start(t + d); o.stop(t + d + 0.3);
  }
}
setInterval(() => {
  const s = moi?.hote ? st : vu;
  if (!s || s.phase !== "parole" || !s.fin) return;
  const r = Math.max(0, Math.ceil((s.fin - Date.now()) / 1000));
  const el = document.getElementById("minuteur");
  if (el) el.textContent = mmss(r);
  if (r === 0 && bipFait !== s.fin) { bipFait = s.fin; bip(); if (moi?.hote) actions.vote() }
}, 500);
function minuteur(s) {
  return `<div class="bloc minuteur"><span class="sur">Temps pour parler</span><span id="minuteur">${mmss(Math.max(0, Math.ceil((s.fin - Date.now()) / 1000)))}</span><span class="aide">À zéro, ça sonne et on vote.</span></div>`;
}
function revoirLocal() {
  const l = st.joueurs.filter(x => x.local && x.mot !== undefined);
  return l.length ? `<div class="bloc"><p class="sur">Revoir sa carte (ce tel)</p><div class="puces">${l.map(x => `<button class="puce" data-a="revoir" data-v="${esc(x.id)}">${esc(x.nom)}</button>`).join("")}</div></div>` : "";
}

function revelation(s) {
  const cle = s && ["resultat", "fantome"].includes(s.phase) ? s.code + s.manche + s.dernier + s.cle : null;
  if (!cle || cle === ui.anim.vu) return;
  ui.anim = { vu: cle, on: true };
  memo.set("ml-anim", cle);
  const x = s.joueurs.find(q => q.id === s.dernier);
  if (!x) return;
  const [, cl, nom] = ROLE[x.role];
  document.getElementById("anim").innerHTML = `<div class="revele rv-${cl}" data-a="finAnim"><div><p class="sur rv1">Éliminé</p><p class="rv-nom rv1">${esc(x.nom)}</p><p class="rv-pre">était…</p><p class="rv-role">${nom}</p><p class="aide rv-fin">Touche pour fermer</p></div></div>`;
  bip();
  setTimeout(() => { if (ui.anim.vu === cle) actions.finAnim() }, 7000);
}

function render() {
  const s = moi?.hote ? st : vu;
  if (s?.phase !== ui.phaseVue) { ui.phaseVue = s?.phase; if (!ui.passe && !ui.revoir) ui.carte = false }
  const actif = document.activeElement?.id;
  const garde = {};
  for (const i of app.querySelectorAll("input[id]")) garde[i.id] = i.value;
  const pos = actif && document.activeElement.selectionStart;
  app.innerHTML = moi?.hote && st ? vueHote() : moi && !moi.hote ? vueJoueur() : vueAccueil();
  revelation(s);
  for (const [id, v] of Object.entries(garde)) { const i = document.getElementById(id); if (i && v) i.value = v }
  if (actif) { const i = document.getElementById(actif); if (i) { i.focus(); try { i.setSelectionRange(pos, pos) } catch {} } }
}

if (moi?.hote && st) entrer(st.code).then(publier).catch(() => { ui.horsLigne = !salle; render() });
else if (moi && !moi.hote) rejoindre(moi.nom, moi.code);
render();
