import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { ArrowRight, BookOpen, Check, Copy, Menu, Moon, Share2, Sun, X } from 'lucide-react';
import { BUDDIES } from './data/buddies';
import { CHARACTERS } from './data/characters';
import { ITEMS } from './data/items';
import { PATCH_UPDATES } from './data/patches';
import { REFERENCE_GUIDES } from './data/seedGuides';
import {
  ELEMENT_COLORS,
  type CharacterData,
  type CommunityGuide,
} from './data/types';
import { auth, signInWithGoogle, signOutUser } from './lib/firebase';
import {
  createCommunityGuide,
  deleteCommunityGuide,
  fetchPublishedGuides,
  fetchUserLikedGuideIds,
  toggleGuideLike,
  updateCommunityGuide,
  upsertUserProfile,
  type GuideFormInput,
} from './lib/guidesService';
import { ElementGlyph } from './components/Artwork';
import { CharactersView } from './components/CharactersView';
import { ItemsView } from './components/ItemsView';
import { UpdatesView } from './components/UpdatesView';
import { GuidesView } from './components/GuidesView';
import { GuideCreatorModal } from './components/GuideCreatorModal';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineIndicator } from './components/OfflineIndicator';
import { useItemLanguage } from './lib/itemLanguage';
import { copyGuideUrl, getGuideShareUrl, shareGuide, shareSite } from './lib/shareGuide';

type SectionId = 'personagens' | 'itens' | 'builds' | 'atualizacoes';

const NAV_ITEMS: Array<{ id: SectionId; label: string }> = [
  { id: 'personagens', label: 'Personagens' },
  { id: 'itens', label: 'Armas, Visages & Pets' },
  { id: 'builds', label: 'Builds' },
  { id: 'atualizacoes', label: 'Atualizações' },
];

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const saved = window.localStorage.getItem('outlanders-theme');
      return saved === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [activeSection, setActiveSection] = useState<SectionId>('builds');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const [communityGuides, setCommunityGuides] = useState<CommunityGuide[]>([]);
  const [guidesLoading, setGuidesLoading] = useState(true);
  const [guidesError, setGuidesError] = useState<string | null>(null);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());

  const { formatItemNameByString, formatInkSet } = useItemLanguage();
  const [characterFilterForGuides, setCharacterFilterForGuides] = useState('all');
  const [creatorOpen, setCreatorOpen] = useState(false);
  const [creatorInitialChar, setCreatorInitialChar] = useState<CharacterData | null>(null);
  const [editingGuide, setEditingGuide] = useState<CommunityGuide | null>(null);
  const [pendingBuildId, setPendingBuildId] = useState<string | null>(() => {
    try {
      return new URLSearchParams(window.location.search).get('build');
    } catch {
      return null;
    }
  });
  const [justPublishedGuide, setJustPublishedGuide] = useState<CommunityGuide | null>(null);
  const [copiedPublished, setCopiedPublished] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      window.localStorage.setItem('outlanders-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser) {
        void upsertUserProfile({
          uid: currentUser.uid,
          displayName: currentUser.displayName,
          photoURL: currentUser.photoURL,
        });
      }
    });
    return unsub;
  }, []);

  const loadGuides = async (): Promise<CommunityGuide[]> => {
    setGuidesLoading(true);
    setGuidesError(null);
    try {
      const list = await fetchPublishedGuides();
      setCommunityGuides(list);
      return list;
    } catch {
      setGuidesError(
        'Não foi possível carregar as builds da comunidade agora. Tente recarregar a página em instantes.'
      );
      return [];
    } finally {
      setGuidesLoading(false);
    }
  };

  useEffect(() => {
    void loadGuides();
  }, []);

  useEffect(() => {
    if (!authReady || !user) {
      setLikedIds(new Set());
      return;
    }
    fetchUserLikedGuideIds(user.uid)
      .then((ids) => setLikedIds(ids))
      .catch(() => setLikedIds(new Set()));
  }, [authReady, user]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const allGuides = useMemo(() => {
    return [...communityGuides, ...REFERENCE_GUIDES];
  }, [communityGuides]);

  const guideCounts = useMemo(() => {
    const map: Record<string, number> = {};
    allGuides.forEach((g) => {
      map[g.characterId] = (map[g.characterId] || 0) + 1;
    });
    return map;
  }, [allGuides]);

  const navigate = (section: SectionId) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    const el = document.getElementById('workspace');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSignIn = async () => {
    try {
      await signInWithGoogle();
      setToast('Login realizado com sucesso.');
    } catch {
      setToast('Não foi possível concluir o login Google.');
    }
  };

  const handleSignOut = async () => {
    await signOutUser();
    setToast('Você saiu da sua conta.');
  };

  const handleShareSite = async () => {
    const res = await shareSite();
    if (res === 'shared') {
      setToast('Site compartilhado!');
    } else if (res === 'copied') {
      setToast('Link do site copiado!');
    } else if (res === 'error') {
      setToast('Não foi possível copiar o link.');
    }
  };

  const openCreator = (char?: CharacterData | null) => {
    setEditingGuide(null);
    setCreatorInitialChar(char ?? null);
    setCreatorOpen(true);
  };

  const openEdit = (guide: CommunityGuide) => {
    setEditingGuide(guide);
    setCreatorInitialChar(null);
    setCreatorOpen(true);
  };

  const handleSubmitGuide = async (input: GuideFormInput, editingId?: string) => {
    if (!user) throw new Error('Faça login com o Google para salvar sua build.');
    if (editingId) {
      await updateCommunityGuide(editingId, input, user.displayName || 'Caçador');
      await loadGuides();
      setToast('Build atualizada com sucesso.');
    } else {
      const newId = await createCommunityGuide(input, {
        uid: user.uid,
        displayName: user.displayName,
      });
      const fresh = await loadGuides();
      const created = fresh.find((g) => g.id === newId) ?? null;
      setCopiedPublished(false);
      if (created) {
        setJustPublishedGuide(created);
      }
      setToast('Build publicada para a comunidade.');
    }
    setActiveSection('builds');
    const el = document.getElementById('workspace');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDeleteGuide = async (guide: CommunityGuide) => {
    await deleteCommunityGuide(guide.id);
    setCommunityGuides((prev) => prev.filter((item) => item.id !== guide.id));
    setToast('Build excluída.');
  };

  const handleToggleLike = async (guide: CommunityGuide) => {
    if (!user) return;
    const currentlyLiked = likedIds.has(guide.id);
    await toggleGuideLike(guide.id, user.uid, currentlyLiked);
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (currentlyLiked) next.delete(guide.id);
      else next.add(guide.id);
      return next;
    });
    setCommunityGuides((prev) =>
      prev.map((item) =>
        item.id === guide.id
          ? {
              ...item,
              likesCount: Math.max(0, item.likesCount + (currentlyLiked ? -1 : 1)),
            }
          : item
      )
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f4f1ec] text-[#1a1815] dark:bg-[#0e0f11] dark:text-[#f2eee7] transition-colors duration-200">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 h-16 bg-[#f4f1ec]/95 dark:bg-[#0e0f11]/95 backdrop-blur-md border-b border-black/[0.08] dark:border-white/[0.08]">
        <div className="max-w-[1360px] mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-2xl font-bold tracking-wide text-[#1a1815] dark:text-[#f2eee7] whitespace-nowrap shrink-0"
          >
            OutlandersBuilds
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  activeSection === item.id
                    ? 'text-[#1a1815] dark:text-[#f2eee7]'
                    : 'text-[#6f6960] dark:text-[#9d988f] hover:text-[#1a1815] dark:hover:text-[#f2eee7]'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[21px] h-[2px] bg-[#d96b27]"
                  />
                )}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <PWAInstallButton compact />
            <button
              type="button"
              onClick={() => void handleShareSite()}
              aria-label="Compartilhar site"
              title="Compartilhar site"
              className="p-2 rounded-lg border border-black/[0.1] dark:border-white/[0.12] text-[#4f4a42] dark:text-[#cfc9bf] hover:text-[#c25d1f] dark:hover:text-[#f08b49] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors cursor-pointer shrink-0"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? 'Ativar tema claro' : 'Ativar tema escuro'}
              title={theme === 'dark' ? 'Tema claro' : 'Tema escuro'}
              className="p-2 rounded-lg border border-black/[0.1] dark:border-white/[0.12] text-[#4f4a42] dark:text-[#cfc9bf] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] transition-colors cursor-pointer shrink-0"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              type="button"
              onClick={() => openCreator(null)}
              className="px-4 py-2 text-xs font-semibold bg-[#d96b27] text-white rounded-lg hover:bg-[#c25d1f] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Criar build
            </button>
            <button
              type="button"
              aria-label="Abrir menu"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-lg text-[#4f4a42] dark:text-[#cfc9bf] hover:bg-black/[0.05] dark:hover:bg-white/[0.06] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white dark:bg-[#15171b] border-b border-black/[0.1] dark:border-white/[0.1] px-5 py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className={`text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  activeSection === item.id
                    ? 'bg-[#d96b27]/15 text-[#c25d1f] dark:text-[#f08b49]'
                    : 'text-[#4f4a42] dark:text-[#cfc9bf] hover:bg-black/[0.05] dark:hover:bg-white/[0.05]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2 mt-1 border-t border-black/[0.06] dark:border-white/[0.08] flex flex-col gap-2">
              <PWAInstallButton />
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  void handleShareSite();
                }}
                className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 text-xs font-semibold rounded-lg border border-black/[0.12] dark:border-white/[0.14] text-[#1a1815] dark:text-[#f2eee7] hover:bg-black/[0.05] dark:hover:bg-white/[0.08] cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                Compartilhar site
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Clean Editorial Database Hero (no fake/copyrighted photos) */}
        <section className="border-b border-black/[0.08] dark:border-white/[0.08] bg-white dark:bg-[#121418]">
          <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
            <div className="max-w-3xl space-y-5">
              <p className="text-xs font-medium text-[#b56a0e] dark:text-[#f0b65e]">
                Temporada 1 · Molten Sun &amp; Spark of Blue
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#1a1815] dark:text-[#f2eee7] leading-[1.03] headline-balance">
                Builds reais de Monster Hunter Outlanders
              </h1>

              <p className="text-base text-[#5d574e] dark:text-[#a6a198] leading-relaxed max-w-2xl">
                Explore personagens, pets, armas, armaduras, Visages e as últimas atualizações do jogo — e monte ou compartilhe suas builds com a comunidade.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openCreator(null)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#d96b27] text-white rounded-lg hover:bg-[#c25d1f] transition-colors whitespace-nowrap cursor-pointer"
                >
                  Criar build agora
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate('personagens')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium bg-[#eae5dc] dark:bg-[#1d2027] text-[#1a1815] dark:text-[#f2eee7] rounded-lg hover:bg-[#ddd6ca] dark:hover:bg-[#262a33] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <BookOpen className="w-4 h-4" />
                  Ver personagens e pets
                </button>
              </div>
            </div>

            {/* Quick Stats Row */}
            <div className="mt-10 pt-6 border-t border-black/[0.08] dark:border-white/[0.08] grid grid-cols-2 sm:grid-cols-5 gap-6">
              <div>
                <div className="font-mono text-2xl font-semibold tabular-nums text-[#1a1815] dark:text-[#f2eee7]">
                  {CHARACTERS.length}
                </div>
                <div className="text-xs text-[#6f6960] dark:text-[#9d988f] mt-0.5">Personagens</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold tabular-nums text-[#1a1815] dark:text-[#f2eee7]">
                  {BUDDIES.length}
                </div>
                <div className="text-xs text-[#6f6960] dark:text-[#9d988f] mt-0.5">Pets (Buddies)</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold tabular-nums text-[#1a1815] dark:text-[#f2eee7]">
                  {ITEMS.length}
                </div>
                <div className="text-xs text-[#6f6960] dark:text-[#9d988f] mt-0.5">Armas, Sets e Visages</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold tabular-nums text-[#1a1815] dark:text-[#f2eee7]">
                  {allGuides.length}
                </div>
                <div className="text-xs text-[#6f6960] dark:text-[#9d988f] mt-0.5">Builds</div>
              </div>
              <div>
                <div className="font-mono text-2xl font-semibold tabular-nums text-[#1a1815] dark:text-[#f2eee7]">
                  {PATCH_UPDATES.length}
                </div>
                <div className="text-xs text-[#6f6960] dark:text-[#9d988f] mt-0.5">Patches</div>
              </div>
            </div>

            {/* Clean Roster Quick-Jump Strip */}
            <div className="mt-8 pt-6 border-t border-black/[0.06] dark:border-white/[0.06] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
              {['midori', 'freya', 'yumia', 'luka', 'stylia', 'arkaya'].map((id) => {
                const char = CHARACTERS.find((c) => c.id === id);
                if (!char) return null;
                const el = ELEMENT_COLORS[char.element];
                return (
                  <button
                    key={char.id}
                    type="button"
                    onClick={() => {
                      setCharacterFilterForGuides(char.id);
                      navigate('builds');
                    }}
                    className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#f4f1ec] dark:bg-[#191c22] border border-black/[0.07] dark:border-white/[0.08] hover:border-[#d96b27] text-left transition-colors cursor-pointer"
                  >
                    <div className={`w-8 h-8 rounded-md bg-gradient-to-br ${el.bg} flex items-center justify-center shrink-0`}>
                      <ElementGlyph element={char.element} color={el.hex} className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-bold text-[#1a1815] dark:text-[#f2eee7] truncate">
                        {char.name}
                      </div>
                      <div className="text-[10px] text-[#6f6960] dark:text-[#9d988f] truncate">
                        {char.weapon}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Main Tabbed Workspace */}
        <div
          id="workspace"
          className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-8 pb-20 scroll-mt-20 space-y-10"
        >
          <div className="flex items-center gap-1 p-1 bg-[#eae5dc] dark:bg-[#15171b] rounded-xl border border-black/[0.08] dark:border-white/[0.08] w-fit max-w-full overflow-x-auto">
            {NAV_ITEMS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveSection(tab.id)}
                className={`px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activeSection === tab.id
                    ? 'bg-[#d96b27] text-white'
                    : 'text-[#5d574e] dark:text-[#a6a198] hover:text-[#1a1815] dark:hover:text-[#f2eee7]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {activeSection === 'personagens' && (
            <CharactersView
              guideCounts={guideCounts}
              onCreateGuideFor={(char) => openCreator(char)}
              onViewGuidesFor={(charId) => {
                setCharacterFilterForGuides(charId);
                setActiveSection('builds');
              }}
            />
          )}

          {activeSection === 'itens' && <ItemsView />}

          {activeSection === 'builds' && (
            <GuidesView
              guides={allGuides}
              loading={guidesLoading}
              error={guidesError}
              user={user}
              likedIds={likedIds}
              characterFilter={characterFilterForGuides}
              onChangeCharacterFilter={setCharacterFilterForGuides}
              onSignIn={handleSignIn}
              onSignOut={handleSignOut}
              onOpenCreate={() => openCreator(null)}
              onEditGuide={openEdit}
              onDeleteGuide={handleDeleteGuide}
              onToggleLike={handleToggleLike}
              initialGuideId={pendingBuildId}
              onInitialGuideHandled={() => setPendingBuildId(null)}
              onNotify={(msg) => setToast(msg)}
            />
          )}

          {activeSection === 'atualizacoes' && <UpdatesView />}
        </div>
      </main>

      <footer className="border-t border-black/[0.08] dark:border-white/[0.08] bg-[#ebe7df] dark:bg-[#0b0c0e]">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-xs text-[#6f6960] dark:text-[#8d887f]">
          <div className="space-y-1.5">
            <div className="font-display text-lg font-bold text-[#1a1815] dark:text-[#f2eee7] tracking-wide">
              OutlandersBuilds
            </div>
            <p>
              Comunidade independente de Monster Hunter Outlanders. Monster Hunter pertence à Capcom / TiMi Studio Group.
            </p>
            <p className="text-[#5d574e] dark:text-[#a6a198]">
              Criado por <span className="font-medium text-[#1a1815] dark:text-[#f2eee7]">Filipe Souza</span> · Contato:{' '}
              <a
                href="mailto:filipe.souza.sp1991@gmail.com"
                className="text-[#b56a0e] dark:text-[#f0b65e] hover:underline"
              >
                filipe.souza.sp1991@gmail.com
              </a>
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className="hover:text-[#1a1815] dark:hover:text-[#f2eee7] transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => void handleShareSite()}
              className="inline-flex items-center gap-1.5 font-medium text-[#b56a0e] dark:text-[#f0b65e] hover:underline cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              Compartilhar site
            </button>
          </div>
        </div>
      </footer>

      <GuideCreatorModal
        open={creatorOpen}
        user={user}
        initialCharacter={creatorInitialChar}
        editingGuide={editingGuide}
        onClose={() => {
          setCreatorOpen(false);
          setEditingGuide(null);
        }}
        onSignIn={handleSignIn}
        onSubmit={handleSubmitGuide}
      />

      {justPublishedGuide && (
        <div
          className="fixed inset-0 z-[65] flex items-center justify-center bg-black/75 p-4"
          onClick={() => setJustPublishedGuide(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="share-published-title"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#faf8f4] dark:bg-[#15171b] border border-black/[0.1] dark:border-white/[0.12] rounded-2xl p-6 sm:p-7 space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold text-[#c25d1f] dark:text-[#f08b49]">
                  Build publicada!
                </p>
                <h3
                  id="share-published-title"
                  className="font-display text-2xl font-bold text-[#1a1815] dark:text-[#f2eee7] leading-tight"
                >
                  {justPublishedGuide.title}
                </h3>
                <p className="text-xs text-[#6f6960] dark:text-[#9d988f]">
                  {justPublishedGuide.characterName} · {justPublishedGuide.weaponName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setJustPublishedGuide(null)}
                aria-label="Fechar"
                className="p-1.5 rounded-lg text-[#6f6960] dark:text-[#9d988f] hover:text-[#1a1815] dark:hover:text-[#f2eee7] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-[#5d574e] dark:text-[#a6a198]">
              Compartilhe o link direto para que outros caçadores abram essa build imediatamente.
            </p>

            <input
              type="text"
              readOnly
              value={getGuideShareUrl(justPublishedGuide.id)}
              onFocus={(e) => e.currentTarget.select()}
              aria-label="Link da build"
              className="w-full px-3 py-2 text-xs font-mono bg-white dark:bg-[#0e0f11] border border-black/[0.12] dark:border-white/[0.12] rounded-lg text-[#1a1815] dark:text-[#e6e1d8]"
            />

            <div className="flex flex-col sm:flex-row gap-2.5">
              <button
                type="button"
                onClick={async () => {
                  const res = await shareGuide(justPublishedGuide, {
                    armorLabel: formatItemNameByString(justPublishedGuide.armorSet),
                    visageLabel: justPublishedGuide.visageSet
                      ? formatInkSet(justPublishedGuide.visageSet)
                      : formatItemNameByString(justPublishedGuide.visageCore),
                  });
                  if (res === 'shared') {
                    setToast('Build compartilhada!');
                  } else if (res === 'copied') {
                    setCopiedPublished(true);
                    setToast('Link da build copiado!');
                  } else if (res === 'error') {
                    setToast('Não foi possível copiar o link.');
                  }
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#d96b27] text-white rounded-lg hover:bg-[#c25d1f] transition-colors cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
                Compartilhar build
              </button>
              <button
                type="button"
                onClick={async () => {
                  const ok = await copyGuideUrl(justPublishedGuide.id);
                  if (ok) {
                    setCopiedPublished(true);
                    setToast('Link da build copiado!');
                  } else {
                    setToast('Não foi possível copiar o link.');
                  }
                }}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold bg-[#eae5dc] dark:bg-[#22252c] text-[#1a1815] dark:text-[#f2eee7] rounded-lg hover:bg-[#ddd6ca] dark:hover:bg-[#2d313a] transition-colors cursor-pointer"
              >
                {copiedPublished ? (
                  <>
                    <Check className="w-4 h-4 text-[#2f8f5b] dark:text-[#4fc986]" />
                    Copiado!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    Copiar link
                  </>
                )}
              </button>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2 border-t border-black/[0.06] dark:border-white/[0.08]">
              <button
                type="button"
                onClick={() => {
                  const id = justPublishedGuide.id;
                  setJustPublishedGuide(null);
                  setPendingBuildId(id);
                }}
                className="text-xs font-medium text-[#c25d1f] dark:text-[#f08b49] hover:underline cursor-pointer"
              >
                Ver build
              </button>
              <button
                type="button"
                onClick={() => setJustPublishedGuide(null)}
                className="px-3 py-1.5 text-xs font-medium text-[#5d574e] dark:text-[#a6a198] hover:text-[#1a1815] dark:hover:text-[#f2eee7] cursor-pointer"
              >
                Fechar
              </button>
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-[70] px-4 py-3 rounded-lg bg-[#1a1815] dark:bg-[#1d2027] border border-white/[0.14] text-sm text-[#f2eee7]"
        >
          {toast}
        </div>
      )}
      <OfflineIndicator />
    </div>
  );
}
