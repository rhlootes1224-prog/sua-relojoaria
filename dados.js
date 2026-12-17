// Onde as fichas ficam guardadas.
// - Com o Firebase configurado: Firestore com cópia local no celular (funciona sem internet e envia depois).
// - Sem configuração: "modo demonstração", tudo só neste aparelho (localStorage).
import { firebaseConfig } from './config.js';

const SDK = 'https://www.gstatic.com/firebasejs/10.12.2/';

export async function criarDados(aoErro) {
  if (!firebaseConfig.apiKey || !firebaseConfig.projectId) return criarDemo();
  return criarFirebase(aoErro);
}

function limpar(obj) {
  const r = {};
  for (const [k, v] of Object.entries(obj)) r[k] = v === undefined ? null : v;
  return r;
}

// ---------------------------------------------------------------- Firebase

async function criarFirebase(aoErro) {
  const [{ initializeApp }, auth, fs] = await Promise.all([
    import(SDK + 'firebase-app.js'),
    import(SDK + 'firebase-auth.js'),
    import(SDK + 'firebase-firestore.js'),
  ]);
  const app = initializeApp(firebaseConfig);
  const conta = auth.getAuth(app);
  const db = fs.initializeFirestore(app, {
    localCache: fs.persistentLocalCache({ tabManager: fs.persistentMultipleTabManager() }),
  });
  const cacheFotos = new Map();

  const falhou = (e) => {
    console.error(e);
    if (aoErro) aoErro(e && e.code === 'permission-denied'
      ? 'A nuvem recusou o acesso desta conta (confira as regras do Firestore).'
      : 'Não foi possível salvar na nuvem: ' + (e && e.message || e));
  };

  return {
    modo: 'firebase',

    aoMudarUsuario(cb) {
      auth.onAuthStateChanged(conta, (u) => cb(u ? { email: u.email } : null));
    },

    async entrar(email, senha) {
      try {
        await auth.signInWithEmailAndPassword(conta, email, senha);
        return null;
      } catch (e) {
        const c = e && e.code || '';
        if (c.includes('invalid-credential') || c.includes('wrong-password') || c.includes('user-not-found') || c.includes('invalid-email'))
          return 'E-mail ou senha incorretos.';
        if (c.includes('too-many-requests')) return 'Muitas tentativas. Aguarde alguns minutos.';
        if (c.includes('network')) return 'Sem internet. Para entrar pela primeira vez é preciso estar conectado.';
        return 'Não foi possível entrar: ' + (e.message || c);
      }
    },

    sair() { return auth.signOut(conta); },

    // Chama cb(lista, situacao) sempre que algo muda. situacao: 'ok' | 'enviando' | 'cache'
    ouvirFichas(cb) {
      return fs.onSnapshot(fs.collection(db, 'fichas'), { includeMetadataChanges: true }, (snap) => {
        const lista = snap.docs.map((d) => ({ ...d.data(), Id: d.id }));
        cb(lista, snap.metadata.hasPendingWrites ? 'enviando' : snap.metadata.fromCache ? 'cache' : 'ok');
      }, falhou);
    },

    // Não espera a nuvem responder: a mudança vale na hora no celular e sobe quando houver internet.
    salvarFicha(f) {
      const dados = limpar({ ...f, Atualizado: new Date().toISOString(), Servidor: fs.serverTimestamp() });
      fs.setDoc(fs.doc(db, 'fichas', f.Id), dados).catch(falhou);
    },

    salvarFoto(nome, base64) {
      cacheFotos.set(nome, 'data:image/jpeg;base64,' + base64);
      fs.setDoc(fs.doc(db, 'fotos', nome), { dados: base64, Atualizado: new Date().toISOString(), Servidor: fs.serverTimestamp() })
        .catch(falhou);
    },

    async lerFoto(nome) {
      if (cacheFotos.has(nome)) return cacheFotos.get(nome);
      try {
        const d = await fs.getDoc(fs.doc(db, 'fotos', nome));
        const url = d.exists() ? 'data:image/jpeg;base64,' + d.data().dados : null;
        cacheFotos.set(nome, url);
        return url;
      } catch {
        return null; // sem internet e ainda não guardada no celular
      }
    },
  };
}

// ---------------------------------------------------------------- demonstração

function criarDemo() {
  const CHAVE = 'sua-relojoaria-demo';
  let ouvinte = null;
  const ler = () => { try { return JSON.parse(localStorage.getItem(CHAVE)) || { fichas: {}, fotos: {} }; } catch { return { fichas: {}, fotos: {} }; } };
  const gravar = (b) => { try { localStorage.setItem(CHAVE, JSON.stringify(b)); } catch (e) { alert('Sem espaço no aparelho para salvar.'); } };
  const avisar = () => { if (ouvinte) ouvinte(Object.values(ler().fichas), 'demo'); };

  return {
    modo: 'demo',
    aoMudarUsuario(cb) { cb({ email: 'demonstração' }); },
    async entrar() { return null; },
    sair() {},
    ouvirFichas(cb) { ouvinte = cb; avisar(); return () => { ouvinte = null; }; },
    salvarFicha(f) {
      const b = ler();
      b.fichas[f.Id] = limpar({ ...f, Atualizado: new Date().toISOString() });
      gravar(b); avisar();
    },
    salvarFoto(nome, base64) { const b = ler(); b.fotos[nome] = base64; gravar(b); },
    async lerFoto(nome) { const d = ler().fotos[nome]; return d ? 'data:image/jpeg;base64,' + d : null; },
  };
}
