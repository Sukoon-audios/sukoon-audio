/**
 * Sukoon Audio — Application Logic & State Management
 * Dark Red + Black + Glassmorphism Audio Lounge (English Only)
 */

(function () {
  'use strict';

  // --- AUDIO CATALOG ---
  const AUDIO_CATALOG = [
    {
      id: 'featured-audio-1',
      title: 'Tum Aa Gaye (Midnight Intimacy)',
      voice: 'Voice of Sukoon',
      duration: '04:47',
      durationSec: 287,
      audioUrl: 'assets/featured_experience.mp3',
      desc: 'An intensely intimate, breathtaking sensual experience crafted for deep physical relaxation and sweet surrender.',
      artwork: 'assets/tum_aa_gaye.webp',
      color: '#E51B32',
      tag: 'Featured Master'
    },
    {
      id: 'after-class',
      title: 'After Class',
      voice: 'Voice of Sukoon',
      duration: '09:34',
      durationSec: 574,
      audioUrl: 'assets/stories/after_class.mp3',
      desc: 'Locked inside a quiet office after class, dim light and hushed breaths melt into slow, unhurried closeness.',
      artwork: 'assets/stories/after_class.webp',
      color: '#C4142D',
      tag: 'English Story'
    },
    {
      id: 'akele-mein',
      title: 'Akele Mein (अकेले में)',
      voice: 'Voice of Sukoon',
      duration: '10:09',
      durationSec: 609,
      audioUrl: 'assets/stories/akele_mein.mp3',
      desc: 'A tender midnight arrival for lonely hours, blending whispered closeness with warm comfort until sleep settles.',
      artwork: 'assets/stories/akele_mein.webp',
      color: '#E51B32',
      tag: 'Midnight'
    },
    {
      id: 'baarish-mein-bheegi-raat',
      title: 'Baarish Mein Bheegi Raat (बारिश में भीगी रात)',
      voice: 'Voice of Sukoon',
      duration: '10:06',
      durationSec: 606,
      audioUrl: 'assets/stories/baarish_mein_bheegi_raat.mp3',
      desc: 'Rainstorm nights and a sudden blackout draw drenched warmth closer until calm, rain-cooled stillness takes over.',
      artwork: 'assets/stories/baarish_mein_bheegi_raat.webp',
      color: '#8F0D20',
      tag: 'Monsoon'
    },
    {
      id: 'class-ke-baad',
      title: 'Class Ke Baad (क्लास के बाद)',
      voice: 'Voice of Sukoon',
      duration: '10:24',
      durationSec: 624,
      audioUrl: 'assets/stories/class_ke_baad.mp3',
      desc: 'Behind a closed office door under a soft lamp, lingering restraint gives way to slow, secret intimacy.',
      artwork: 'assets/stories/class_ke_baad.webp',
      color: '#FF263F',
      tag: 'Secret'
    },
    {
      id: 'main-yahin-hoon',
      title: 'Main Yahin Hoon (मैं यहीं हूँ)',
      voice: 'Voice of Sukoon',
      duration: '08:37',
      durationSec: 517,
      audioUrl: 'assets/stories/main_yahin_hoon.mp3',
      desc: 'Soft presence right beside you in the quiet, turning solitary silence into warm skin-to-skin comfort.',
      artwork: 'assets/stories/main_yahin_hoon.webp',
      color: '#C4142D',
      tag: 'Comfort'
    },
    {
      id: 'naughty-call',
      title: 'Naughty Call (नॉटी कॉल)',
      voice: 'Voice of Sukoon',
      duration: '08:02',
      durationSec: 482,
      audioUrl: 'assets/stories/naughty_call.mp3',
      desc: 'A playful late-evening phone call breaks boredom with teasing whispered cues, slow tension, and soft release.',
      artwork: 'assets/stories/naughty_call.webp',
      color: '#E51B32',
      tag: 'Playful'
    },
    {
      id: 'office-ke-baad-ki-thakaan',
      title: 'Office Ke Baad Ki Thakaan (ऑफिस के बाद की थकान)',
      voice: 'Voice of Sukoon',
      duration: '08:42',
      durationSec: 522,
      audioUrl: 'assets/stories/office_ke_baad_ki_thakaan.mp3',
      desc: 'An open door after a draining workday, gently easing away tiredness into serene, unhurried intimacy.',
      artwork: 'assets/stories/office_ke_baad_ki_thakaan.webp',
      color: '#8F0D20',
      tag: 'Unwind'
    },
    {
      id: 'raat-ki-phone-call',
      title: 'Raat Ki Phone Call (रात की फोन कॉल)',
      voice: 'Voice of Sukoon',
      duration: '08:49',
      durationSec: 529,
      audioUrl: 'assets/stories/raat_ki_phone_call.mp3',
      desc: 'Moonlit bedroom quiet awakens with a late-night ring, leading whispered longing toward breathless relief.',
      artwork: 'assets/stories/raat_ki_phone_call.webp',
      color: '#C4142D',
      tag: 'Late Night'
    },
    {
      id: 'shower-mein-sukoon',
      title: 'Shower Mein Sukoon (शॉवर में सुकून)',
      voice: 'Voice of Sukoon',
      duration: '10:35',
      durationSec: 635,
      audioUrl: 'assets/stories/shower_mein_sukoon.mp3',
      desc: 'Warm mist fills a steamy bathroom as hot running water and gentle touch wash tension into deep serenity.',
      artwork: 'assets/stories/shower_mein_sukoon.webp',
      color: '#650B18',
      tag: 'Steam'
    },
    {
      id: 'sukoon-bhari-subah-ki-garmahat',
      title: 'Sukoon Bhari Subah Ki Garmahat (सुकून भरी सुबह की गर्माहट)',
      voice: 'Voice of Sukoon',
      duration: '10:35',
      durationSec: 635,
      audioUrl: 'assets/stories/sukoon_bhari_subah_ki_garmahat.mp3',
      desc: 'Soft morning sunlight slips beneath the sheets, waking sleepy senses in slow, intimate warmth.',
      artwork: 'assets/stories/sukoon_bhari_subah_ki_garmahat.webp',
      color: '#E51B32',
      tag: 'Morning'
    }
  ];

  // --- FEATURE FLAG: Toggle login / playlist / profile features ---
  const AUTH_ENABLED = false;

  // --- SUPABASE CONFIG (Publishable Client Key Only) ---
  const SUPABASE_URL = 'https://ecnaieyjjmvpooprirmo.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_ChechNQX2Gme_CbIEVa1KA_Ti-ZNjSE';

  // --- STATE ---
  const state = {
    user: null, // null = logged-out, { email: '...' } = logged-in
    playlist: [], // start with empty playlist so all cards show matching outline hearts
    playlistEditedBeforeLogin: false,
    history: [],
    currentTrack: AUDIO_CATALOG[0],
    pendingPlayTrack: null,
    isPlaying: false,
    queueSource: 'catalog' // 'catalog' or 'playlist'
  };

  function buildPlaylistSnapshot() {
    const validIds = [];
    const titles = [];
    const items = [];
    state.playlist.forEach(trackId => {
      const track = AUDIO_CATALOG.find(t => t.id === trackId);
      if (!track) return;
      validIds.push(track.id);
      titles.push(track.title);
      items.push({
        id: track.id,
        title: track.title,
        voice: track.voice,
        duration: track.duration,
        audioUrl: track.audioUrl
      });
    });
    return { validIds, titles, items };
  }

  function buildListeningHistorySnapshot() {
    return state.history.slice(0, 25).map(t => ({
      id: t.id,
      title: t.title,
      duration: t.duration
    }));
  }

  let supabaseSyncQueue = Promise.resolve();

  function syncUserToSupabase({ syncPlaylist = true, lastPlayedTrack = null } = {}) {
    if (!AUTH_ENABLED) {
      return Promise.resolve(null);
    }
    supabaseSyncQueue = supabaseSyncQueue.then(async () => {
      if (!state.user || !state.user.email || !SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
        return null;
      }

      const { validIds, titles, items } = buildPlaylistSnapshot();
      const payload = {
        p_email: state.user.email,
        p_display_name: state.user.email.split('@')[0],
        p_age_verified: sessionStorage.getItem('sukoon_age_verified') === 'true',
        p_playlist: items,
        p_playlist_ids: validIds,
        p_playlist_titles: titles,
        p_listening_history: buildListeningHistorySnapshot(),
        p_last_played_track: lastPlayedTrack || (state.currentTrack ? state.currentTrack.title : null),
        p_device_info: {
          language: navigator.language || 'en',
          platform: navigator.platform || '',
          timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || ''
        },
        p_sync_playlist: Boolean(syncPlaylist)
      };

      try {
        const res = await fetch(`${SUPABASE_URL}/rest/v1/rpc/sync_user_session`, {
          method: 'POST',
          headers: {
            'apikey': SUPABASE_PUBLISHABLE_KEY,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(payload)
        });

        if (!res.ok) {
          const errText = await res.text();
          console.warn('Supabase user sync skipped:', res.status, errText);
          return null;
        }

        const data = await res.json();
        if (data && Array.isArray(data.playlist_ids) && !syncPlaylist && !data.is_new) {
          const validServerIds = data.playlist_ids.filter(id => AUDIO_CATALOG.some(t => t.id === id));
          state.playlist = validServerIds;
          saveSessionLocally();
          updatePlaylistCount();
          updateFavButtons();
          if (elements.playlistDrawerOverlay && elements.playlistDrawerOverlay.classList.contains('open')) {
            renderPlaylistDrawer();
          }
        }
        return data;
      } catch (err) {
        console.warn('Supabase user sync error:', err);
        return null;
      }
    });
    return supabaseSyncQueue;
  }

  // --- AUDIO ENGINE ---
  const engine = new window.SukoonAudioEngine();
  window.engine = engine;
  window.appState = state;

  // --- DOM ELEMENTS ---
  const elements = {
    // Nav & Auth
    navAuthBtn: document.getElementById('navAuthBtn'),
    userProfileBadge: document.getElementById('userProfileBadge'),
    userEmailText: document.getElementById('userEmailText'),
    userAvatarLetter: document.getElementById('userAvatarLetter'),
    btnOpenPlaylist: document.getElementById('btnOpenPlaylist'),
    btnOpenSuggest: document.getElementById('btnOpenSuggest'),
    playlistCountBadge: document.getElementById('playlistCountBadge'),

    // Hero Card & Player
    heroHeading: document.getElementById('heroHeading'),
    heroSupportingText: document.getElementById('heroSupportingText'),
    heroTrackTitle: document.getElementById('heroTrackTitle'),
    heroTrackDesc: document.getElementById('heroTrackDesc'),
    heroVoiceTag: document.getElementById('heroVoiceTag'),
    heroDurationTag: document.getElementById('heroDurationTag'),
    heroArtworkImg: document.getElementById('heroArtworkImg'),
    heroArtworkBadge: document.getElementById('heroArtworkBadge'),
    btnHeroPrev: document.getElementById('btnHeroPrev'),
    btnHeroPlay: document.getElementById('btnHeroPlay'),
    btnHeroNext: document.getElementById('btnHeroNext'),
    heroPlayIcon: document.getElementById('heroPlayIcon'),
    heroPlayLabel: document.getElementById('heroPlayLabel'),
    btnHeroFav: document.getElementById('btnHeroFav'),
    heroWaveBox: document.getElementById('heroWaveBox'),
    heroProgressTrack: document.getElementById('heroProgressTrack'),
    heroWaveformCanvas: document.getElementById('heroWaveformCanvas'),
    heroScrubBar: document.getElementById('heroScrubBar'),
    heroScrubThumb: document.getElementById('heroScrubThumb'),
    heroTimeCurrent: document.getElementById('heroTimeCurrent'),
    heroTimeTotal: document.getElementById('heroTimeTotal'),

    // Library Grid
    libraryGrid: document.getElementById('libraryGrid'),
    librarySectionTitle: document.getElementById('librarySectionTitle'),
    librarySectionSubtitle: document.getElementById('librarySectionSubtitle'),
    librarySectionTag: document.getElementById('librarySectionTag'),

    // Sticky Player Bar
    stickyPlayerBar: document.getElementById('stickyPlayerBar'),
    stickyThumb: document.getElementById('stickyThumb'),
    stickyTitle: document.getElementById('stickyTitle'),
    stickyMeta: document.getElementById('stickyMeta'),
    btnStickyPrev: document.getElementById('btnStickyPrev'),
    btnStickyPlay: document.getElementById('btnStickyPlay'),
    btnStickyNext: document.getElementById('btnStickyNext'),
    stickyPlayIcon: document.getElementById('stickyPlayIcon'),
    stickyProgressBar: document.getElementById('stickyProgressBar'),
    stickyProgressFill: document.getElementById('stickyProgressFill'),
    stickyScrubThumb: document.getElementById('stickyScrubThumb'),
    stickyTimeReadout: document.getElementById('stickyTimeReadout'),
    btnStickyFav: document.getElementById('btnStickyFav'),
    btnStickyClose: document.getElementById('btnStickyClose'),
    btnHeroRewind10: document.getElementById('btnHeroRewind10'),
    btnHeroForward10: document.getElementById('btnHeroForward10'),
    btnStickyRewind10: document.getElementById('btnStickyRewind10'),
    btnStickyForward10: document.getElementById('btnStickyForward10'),

    // Modals
    loginModalOverlay: document.getElementById('loginModalOverlay'),
    loginForm: document.getElementById('loginForm'),
    loginEmailInput: document.getElementById('loginEmailInput'),
    btnCloseLoginModal: document.getElementById('btnCloseLoginModal'),

    suggestModalOverlay: document.getElementById('suggestModalOverlay'),
    suggestForm: document.getElementById('suggestForm'),
    suggestTextarea: document.getElementById('suggestTextarea'),
    btnCloseSuggestModal: document.getElementById('btnCloseSuggestModal'),

    // Support & Updates
    updatesForm: document.getElementById('updatesForm'),
    updatesEmailInput: document.getElementById('updatesEmailInput'),
    btnSupportSuggest: document.getElementById('btnSupportSuggest'),

    // Drawers
    playlistDrawerOverlay: document.getElementById('playlistDrawerOverlay'),
    playlistDrawerContent: document.getElementById('playlistDrawerContent'),
    btnClosePlaylistDrawer: document.getElementById('btnClosePlaylistDrawer'),

    profileDrawerOverlay: document.getElementById('profileDrawerOverlay'),
    btnCloseProfileDrawer: document.getElementById('btnCloseProfileDrawer'),
    profileEmailDisplay: document.getElementById('profileEmailDisplay'),
    profileHistoryCount: document.getElementById('profileHistoryCount'),
    profilePlaylistCount: document.getElementById('profilePlaylistCount'),
    btnProfilePlaylistLink: document.getElementById('btnProfilePlaylistLink'),
    btnProfileLogout: document.getElementById('btnProfileLogout'),

    // Toast
    toastBubble: document.getElementById('toastBubble'),
    toastMessage: document.getElementById('toastMessage'),

    // Age Verification Gate
    ageGateOverlay: document.getElementById('ageGateOverlay'),
    ageGateCard: document.getElementById('ageGateCard'),
    ageExitCard: document.getElementById('ageExitCard'),
    btnAgeEnter: document.getElementById('btnAgeEnter'),
    btnAgeLeave: document.getElementById('btnAgeLeave'),
    btnAgeReverify: document.getElementById('btnAgeReverify')
  };

  // --- SESSION PERSISTENCE ---
  const STORAGE_KEYS = {
    USER_EMAIL: 'sukoon_user_email',
    PLAYLIST: 'sukoon_user_playlist'
  };

  function saveSessionLocally() {
    try {
      if (state.user && state.user.email) {
        localStorage.setItem(STORAGE_KEYS.USER_EMAIL, state.user.email);
        localStorage.setItem(STORAGE_KEYS.PLAYLIST, JSON.stringify(state.playlist));
      } else {
        localStorage.removeItem(STORAGE_KEYS.USER_EMAIL);
        localStorage.removeItem(STORAGE_KEYS.PLAYLIST);
      }
    } catch (e) {}
  }

  function restoreSessionLocally() {
    try {
      const savedEmail = (localStorage.getItem(STORAGE_KEYS.USER_EMAIL) || '').trim().toLowerCase();
      if (!savedEmail || !savedEmail.includes('@')) return false;

      state.user = { email: savedEmail };
      const rawPlaylist = localStorage.getItem(STORAGE_KEYS.PLAYLIST);
      if (rawPlaylist) {
        const parsed = JSON.parse(rawPlaylist);
        if (Array.isArray(parsed)) {
          state.playlist = parsed.filter(id => AUDIO_CATALOG.some(t => t.id === id));
        }
      }
      return true;
    } catch (e) {
      return false;
    }
  }

  // --- INITIALIZATION ---
  function init() {
    document.body.classList.toggle('accounts-disabled', !AUTH_ENABLED);
    const hasSavedSession = AUTH_ENABLED ? restoreSessionLocally() : false;
    engine.currentTrack = state.currentTrack;
    engine.duration = state.currentTrack.durationSec || 229;
    bindEvents();
    checkAgeVerification();
    renderHeroCard();
    renderLibraryGrid();
    updateAuthUI();
    updatePlaylistCount();
    updateFavButtons();
    updateNavButtonsState();
    initWaveformCanvas();

    if (hasSavedSession) {
      syncUserToSupabase({ syncPlaylist: false });
    }
  }

  // Check Age Gate on Launch
  function checkAgeVerification() {
    if (sessionStorage.getItem('sukoon_age_verified') === 'true') {
      elements.ageGateOverlay.classList.add('hidden');
    } else {
      elements.ageGateOverlay.classList.remove('hidden');
      elements.ageGateCard.style.display = 'block';
      elements.ageExitCard.style.display = 'none';
    }
  }

  // --- QUEUE & TRACK NAVIGATION ---
  function getActiveQueue() {
    if (state.queueSource === 'playlist' && state.playlist.length > 0) {
      const pTracks = state.playlist.map(id => AUDIO_CATALOG.find(t => t.id === id)).filter(Boolean);
      if (pTracks.length > 0) return pTracks;
    }
    return AUDIO_CATALOG;
  }

  function getCurrentTrackIndex() {
    const queue = getActiveQueue();
    const idx = queue.findIndex(t => t.id === state.currentTrack.id);
    if (idx !== -1) return { index: idx, queue };
    const catIdx = AUDIO_CATALOG.findIndex(t => t.id === state.currentTrack.id);
    return { index: catIdx !== -1 ? catIdx : 0, queue: AUDIO_CATALOG };
  }

  function updateNavButtonsState() {
    const { index, queue } = getCurrentTrackIndex();
    const hasPrev = index > 0;
    const hasNext = index >= 0 && index < queue.length - 1;

    if (elements.btnHeroPrev) {
      elements.btnHeroPrev.disabled = !hasPrev;
      elements.btnHeroPrev.setAttribute('aria-disabled', String(!hasPrev));
      elements.btnHeroPrev.title = hasPrev ? 'Previous track' : 'Previous track (Disabled)';
    }
    if (elements.btnHeroNext) {
      elements.btnHeroNext.disabled = !hasNext;
      elements.btnHeroNext.setAttribute('aria-disabled', String(!hasNext));
      elements.btnHeroNext.title = hasNext ? 'Next track' : 'Next track (Disabled)';
    }
    if (elements.btnStickyPrev) {
      elements.btnStickyPrev.disabled = !hasPrev;
      elements.btnStickyPrev.setAttribute('aria-disabled', String(!hasPrev));
      elements.btnStickyPrev.title = hasPrev ? 'Previous track' : 'Previous track (Disabled)';
    }
    if (elements.btnStickyNext) {
      elements.btnStickyNext.disabled = !hasNext;
      elements.btnStickyNext.setAttribute('aria-disabled', String(!hasNext));
      elements.btnStickyNext.title = hasNext ? 'Next track' : 'Next track (Disabled)';
    }
  }

  function switchTrack(newTrack, forcePlay) {
    if (!newTrack) return;
    const wasPlaying = engine.isPlaying;
    const isSameTrack = state.currentTrack && state.currentTrack.id === newTrack.id;
    state.currentTrack = newTrack;
    engine.currentTrack = newTrack;
    if (!isSameTrack) {
      engine.currentTime = 0;
    }
    engine.duration = newTrack.durationSec || 229;
    renderHeroCard();
    updateNavButtonsState();

    if (wasPlaying || forcePlay) {
      if (AUTH_ENABLED && !state.user) {
        if (!isSameTrack) {
          updateTimeDisplay(0, engine.duration);
        }
        state.pendingPlayTrack = newTrack;
        openLoginModal();
      } else {
        if (!isSameTrack) {
          updateTimeDisplay(0, engine.duration);
        }
        engine.playTrack(newTrack);
        if (!state.history.find(t => t.id === newTrack.id)) {
          state.history.unshift(newTrack);
        }
        syncUserToSupabase({ syncPlaylist: true, lastPlayedTrack: newTrack.title });
      }
    } else {
      // Switched while paused
      engine.currentTime = 0;
      engine.duration = newTrack.durationSec || 229;
      if (elements.stickyPlayerBar.classList.contains('visible')) {
        elements.stickyThumb.src = newTrack.artwork;
        elements.stickyTitle.textContent = newTrack.title;
        elements.stickyMeta.textContent = `${newTrack.voice} · ${newTrack.duration}`;
      }
      updateTimeDisplay(0, newTrack.durationSec || 229);
      updatePlaybackUI(false, newTrack);
    }
  }

  function handleSkipSeconds(delta) {
    const dur = getActiveDuration();
    if (!Number.isFinite(dur) || dur <= 0) return;
    const curr = Number.isFinite(engine.currentTime) ? engine.currentTime : 0;
    const target = Math.max(0, Math.min(dur, curr + delta));
    commitSeek(target / dur);
  }

  function handlePrevTrack() {
    const { index, queue } = getCurrentTrackIndex();
    if (index > 0) {
      switchTrack(queue[index - 1], engine.isPlaying);
    }
  }

  function handleNextTrack(autoAdvance = false) {
    const { index, queue } = getCurrentTrackIndex();
    if (index >= 0 && index < queue.length - 1) {
      switchTrack(queue[index + 1], autoAdvance ? true : engine.isPlaying);
    } else if (autoAdvance) {
      engine.pauseTrack();
      updateTimeDisplay(0, state.currentTrack.durationSec || 229);
    }
  }

  // --- DRAGGABLE & ACCESSIBLE SEEK SCRUBBER ---
  let isScrubbing = false;
  let scrubbingRatio = 0;
  let activeScrubberEl = null;
  let lastCommitTime = 0;
  let seekReleaseTimeout = null;

  function getActiveDuration() {
    return engine.getDuration ? engine.getDuration() : ((state.currentTrack && state.currentTrack.durationSec) ? state.currentTrack.durationSec : (engine.duration || 229));
  }

  function formatTime(secs) {
    if (!Number.isFinite(secs) || secs < 0) secs = 0;
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }

  function renderScrubbingState(ratio) {
    const clamped = Math.max(0, Math.min(1, Number.isFinite(ratio) ? ratio : 0));
    const dur = getActiveDuration();
    const currentSec = clamped * dur;
    const percent = (clamped * 100).toFixed(2);

    if (elements.heroScrubBar) elements.heroScrubBar.style.width = `${percent}%`;
    if (elements.stickyProgressFill) elements.stickyProgressFill.style.width = `${percent}%`;

    const formattedCurr = formatTime(currentSec);
    const formattedDur = formatTime(dur);

    if (elements.heroTimeCurrent) elements.heroTimeCurrent.textContent = formattedCurr;
    if (elements.heroTimeTotal) elements.heroTimeTotal.textContent = formattedDur;
    if (elements.stickyTimeReadout) elements.stickyTimeReadout.textContent = `${formattedCurr} / ${formattedDur}`;

    if (elements.heroProgressTrack) {
      elements.heroProgressTrack.setAttribute('aria-valuenow', Math.round(clamped * 100));
      elements.heroProgressTrack.setAttribute('aria-valuetext', `${formattedCurr} of ${formattedDur}`);
    }
    if (elements.stickyProgressBar) {
      elements.stickyProgressBar.setAttribute('aria-valuenow', Math.round(clamped * 100));
      elements.stickyProgressBar.setAttribute('aria-valuetext', `${formattedCurr} of ${formattedDur}`);
    }
  }

  function updateTimeDisplay(currentSec, totalSec) {
    if (isScrubbing) return;
    if (performance.now() - lastCommitTime < 350) {
      if (Math.abs((currentSec || 0) - (engine.currentTime || 0)) > 1.5) {
        return;
      }
    }

    const safeTotal = (Number.isFinite(totalSec) && totalSec > 0) ? totalSec : getActiveDuration();
    const safeCurrent = Math.max(0, Math.min(safeTotal, Number.isFinite(currentSec) ? currentSec : 0));

    const ratio = safeTotal > 0 ? (safeCurrent / safeTotal) * 100 : 0;
    if (elements.heroScrubBar) elements.heroScrubBar.style.width = `${ratio}%`;
    if (elements.stickyProgressFill) elements.stickyProgressFill.style.width = `${ratio}%`;

    const formattedCurr = formatTime(safeCurrent);
    const formattedDur = formatTime(safeTotal);

    if (elements.heroTimeCurrent) elements.heroTimeCurrent.textContent = formattedCurr;
    if (elements.heroTimeTotal) elements.heroTimeTotal.textContent = formattedDur;
    if (elements.stickyTimeReadout) elements.stickyTimeReadout.textContent = `${formattedCurr} / ${formattedDur}`;

    if (elements.heroProgressTrack) {
      elements.heroProgressTrack.setAttribute('aria-valuenow', Math.round(ratio));
      elements.heroProgressTrack.setAttribute('aria-valuetext', `${formattedCurr} of ${formattedDur}`);
    }
    if (elements.stickyProgressBar) {
      elements.stickyProgressBar.setAttribute('aria-valuenow', Math.round(ratio));
      elements.stickyProgressBar.setAttribute('aria-valuetext', `${formattedCurr} of ${formattedDur}`);
    }
  }

  function commitSeek(ratio) {
    const dur = getActiveDuration();
    if (!Number.isFinite(dur) || dur <= 0) return;
    const clamped = Math.max(0, Math.min(1, Number.isFinite(ratio) ? ratio : 0));
    const targetTime = clamped * dur;

    // Direct seek in engine (updates currentTime and sets audioElement.currentTime)
    engine.seek(clamped);

    // Immediately reflect committed target in UI
    updateTimeDisplay(targetTime, dur);
  }

  function setupDraggableScrubber(containerEl) {
    if (!containerEl) return;

    function getRatioFromEvent(e) {
      const rect = containerEl.getBoundingClientRect();
      if (!rect || rect.width <= 0) return 0;
      let clientX = e.clientX;
      if (clientX === undefined && e.touches && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
      } else if (clientX === undefined && e.changedTouches && e.changedTouches.length > 0) {
        clientX = e.changedTouches[0].clientX;
      }
      if (clientX === undefined) clientX = 0;
      const offsetX = clientX - rect.left;
      return Math.max(0, Math.min(1, offsetX / rect.width));
    }

    function onPointerDown(e) {
      if (e.button !== undefined && e.button !== 0) return;
      e.preventDefault();
      isScrubbing = true;
      activeScrubberEl = containerEl;
      if (seekReleaseTimeout) {
        clearTimeout(seekReleaseTimeout);
        seekReleaseTimeout = null;
      }

      try {
        containerEl.setPointerCapture(e.pointerId);
      } catch (err) {}

      if (elements.heroProgressTrack) elements.heroProgressTrack.classList.add('is-dragging');
      if (elements.stickyProgressBar) elements.stickyProgressBar.classList.add('is-dragging');

      scrubbingRatio = getRatioFromEvent(e);
      renderScrubbingState(scrubbingRatio);
    }

    function onPointerMove(e) {
      if (!isScrubbing || activeScrubberEl !== containerEl) return;
      e.preventDefault();
      scrubbingRatio = getRatioFromEvent(e);
      renderScrubbingState(scrubbingRatio);
    }

    function onPointerUp(e) {
      if (!isScrubbing || activeScrubberEl !== containerEl) return;
      e.preventDefault();
      try {
        containerEl.releasePointerCapture(e.pointerId);
      } catch (err) {}

      scrubbingRatio = getRatioFromEvent(e);
      commitSeek(scrubbingRatio);

      if (elements.heroProgressTrack) elements.heroProgressTrack.classList.remove('is-dragging');
      if (elements.stickyProgressBar) elements.stickyProgressBar.classList.remove('is-dragging');

      activeScrubberEl = null;
      lastCommitTime = performance.now();
      seekReleaseTimeout = setTimeout(() => {
        isScrubbing = false;
        seekReleaseTimeout = null;
      }, 300);
    }

    function onPointerCancel(e) {
      if (!isScrubbing || activeScrubberEl !== containerEl) return;
      try {
        containerEl.releasePointerCapture(e.pointerId);
      } catch (err) {}

      scrubbingRatio = getRatioFromEvent(e);
      commitSeek(scrubbingRatio);

      if (elements.heroProgressTrack) elements.heroProgressTrack.classList.remove('is-dragging');
      if (elements.stickyProgressBar) elements.stickyProgressBar.classList.remove('is-dragging');

      activeScrubberEl = null;
      lastCommitTime = performance.now();
      seekReleaseTimeout = setTimeout(() => {
        isScrubbing = false;
        seekReleaseTimeout = null;
      }, 300);
    }

    containerEl.addEventListener('pointerdown', onPointerDown);
    containerEl.addEventListener('pointermove', onPointerMove);
    containerEl.addEventListener('pointerup', onPointerUp);
    containerEl.addEventListener('pointercancel', onPointerCancel);

    // Keyboard controls for role="slider"
    containerEl.addEventListener('keydown', (e) => {
      const dur = getActiveDuration();
      if (!Number.isFinite(dur) || dur <= 0) return;
      const curr = engine.currentTime || 0;
      let targetTime = curr;
      let handled = false;

      switch (e.key) {
        case 'ArrowLeft':
        case 'ArrowDown':
          targetTime = Math.max(0, curr - 5);
          handled = true;
          break;
        case 'ArrowRight':
        case 'ArrowUp':
          targetTime = Math.min(dur, curr + 5);
          handled = true;
          break;
        case 'PageDown':
          targetTime = Math.max(0, curr - 30);
          handled = true;
          break;
        case 'PageUp':
          targetTime = Math.min(dur, curr + 30);
          handled = true;
          break;
        case 'Home':
          targetTime = 0;
          handled = true;
          break;
        case 'End':
          targetTime = dur;
          handled = true;
          break;
        case ' ':
        case 'k':
        case 'K':
          if (engine.isPlaying) {
            engine.pauseTrack();
          } else {
            if (AUTH_ENABLED && !state.user) {
              openLoginModal();
            } else {
              engine.resumeTrack();
            }
          }
          handled = true;
          break;
      }

      if (handled && e.key !== ' ' && e.key !== 'k' && e.key !== 'K') {
        e.preventDefault();
        const ratio = targetTime / dur;
        commitSeek(ratio);
      }
    });
  }

  // --- EVENT BINDING ---
  function bindEvents() {
    // Age Gate Verification
    if (elements.btnAgeEnter) {
      elements.btnAgeEnter.addEventListener('click', () => {
        sessionStorage.setItem('sukoon_age_verified', 'true');
        elements.ageGateOverlay.classList.add('hidden');
        engine.preloadTrack(state.currentTrack);
      });
    }

    if (elements.btnAgeLeave) {
      elements.btnAgeLeave.addEventListener('click', () => {
        elements.ageGateCard.style.display = 'none';
        elements.ageExitCard.style.display = 'block';
      });
    }

    if (elements.btnAgeReverify) {
      elements.btnAgeReverify.addEventListener('click', () => {
        elements.ageExitCard.style.display = 'none';
        elements.ageGateCard.style.display = 'block';
      });
    }

    // Nav Auth
    elements.navAuthBtn.addEventListener('click', () => openLoginModal());
    elements.userProfileBadge.addEventListener('click', () => openProfileDrawer());

    // Hero Navigation & Play
    if (elements.btnHeroPrev) {
      elements.btnHeroPrev.addEventListener('click', () => handlePrevTrack());
    }
    if (elements.btnHeroRewind10) {
      elements.btnHeroRewind10.addEventListener('click', () => handleSkipSeconds(-10));
    }
    if (elements.btnHeroPlay) {
      elements.btnHeroPlay.addEventListener('click', () => handlePlayClick(state.currentTrack));
    }
    if (elements.btnHeroForward10) {
      elements.btnHeroForward10.addEventListener('click', () => handleSkipSeconds(10));
    }
    if (elements.btnHeroNext) {
      elements.btnHeroNext.addEventListener('click', () => handleNextTrack());
    }

    // Hero Favorite
    if (elements.btnHeroFav) {
      elements.btnHeroFav.addEventListener('click', () => toggleFavorite(state.currentTrack.id));
    }

    // Sticky Player Controls
    if (elements.btnStickyPrev) {
      elements.btnStickyPrev.addEventListener('click', () => handlePrevTrack());
    }
    if (elements.btnStickyRewind10) {
      elements.btnStickyRewind10.addEventListener('click', () => handleSkipSeconds(-10));
    }
    if (elements.btnStickyPlay) {
      elements.btnStickyPlay.addEventListener('click', () => {
        if (engine.isPlaying) {
          engine.pauseTrack();
        } else {
          if (AUTH_ENABLED && !state.user) {
            openLoginModal();
          } else {
            engine.resumeTrack();
          }
        }
      });
    }
    if (elements.btnStickyForward10) {
      elements.btnStickyForward10.addEventListener('click', () => handleSkipSeconds(10));
    }
    if (elements.btnStickyNext) {
      elements.btnStickyNext.addEventListener('click', () => handleNextTrack());
    }

    if (elements.btnStickyFav) {
      elements.btnStickyFav.addEventListener('click', () => {
        if (state.currentTrack) toggleFavorite(state.currentTrack.id);
      });
    }

    if (elements.btnStickyClose) {
      elements.btnStickyClose.addEventListener('click', () => {
        engine.pauseTrack();
        elements.stickyPlayerBar.classList.remove('visible');
      });
    }

    // Draggable / Seekable Progress Bar Scrubbers
    setupDraggableScrubber(elements.heroProgressTrack);
    setupDraggableScrubber(elements.stickyProgressBar);

    // Modals
    elements.btnCloseLoginModal.addEventListener('click', () => closeLoginModal());
    elements.loginModalOverlay.addEventListener('click', (e) => {
      if (e.target === elements.loginModalOverlay) closeLoginModal();
    });

    elements.loginForm.addEventListener('submit', handleLoginSubmit);

    // Suggestion Modal
    elements.btnOpenSuggest.addEventListener('click', () => openSuggestModal());
    elements.btnCloseSuggestModal.addEventListener('click', () => closeSuggestModal());
    elements.suggestModalOverlay.addEventListener('click', (e) => {
      if (e.target === elements.suggestModalOverlay) closeSuggestModal();
    });
    elements.suggestForm.addEventListener('submit', handleSuggestSubmit);

    // Bottom Support & Updates
    if (elements.btnSupportSuggest) {
      elements.btnSupportSuggest.addEventListener('click', () => openSuggestModal());
    }
    if (elements.updatesForm) {
      elements.updatesForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = elements.updatesEmailInput ? elements.updatesEmailInput.value.trim() : '';
        if (!email) return;
        elements.updatesEmailInput.value = '';
        showToast("Thank you! You'll receive updates on new voices & experiences.");
      });
    }

    // Playlist Drawer
    elements.btnOpenPlaylist.addEventListener('click', () => openPlaylistDrawer());
    elements.btnClosePlaylistDrawer.addEventListener('click', () => closePlaylistDrawer());
    elements.playlistDrawerOverlay.addEventListener('click', (e) => {
      if (e.target === elements.playlistDrawerOverlay) closePlaylistDrawer();
    });

    // Profile Drawer
    elements.btnCloseProfileDrawer.addEventListener('click', () => closeProfileDrawer());
    elements.profileDrawerOverlay.addEventListener('click', (e) => {
      if (e.target === elements.profileDrawerOverlay) closeProfileDrawer();
    });
    elements.btnProfileLogout.addEventListener('click', handleLogout);
    elements.btnProfilePlaylistLink.addEventListener('click', () => {
      closeProfileDrawer();
      openPlaylistDrawer();
    });

    let nextPreloadTimer = null;

    // Audio Engine Callbacks
    engine.onStateChange = (isPlaying, track) => {
      state.isPlaying = isPlaying;
      updatePlaybackUI(isPlaying, track);
      updateNavButtonsState();

      if (nextPreloadTimer) {
        clearTimeout(nextPreloadTimer);
        nextPreloadTimer = null;
      }
      if (isPlaying) {
        nextPreloadTimer = setTimeout(() => {
          const { index, queue } = getCurrentTrackIndex();
          if (index >= 0 && index + 1 < queue.length) {
            engine.preloadTrack(queue[index + 1]);
          }
        }, 2000);
      }
    };

    engine.onBufferingChange = (isBuffering) => {
      if (!elements.heroPlayLabel) return;
      if (isBuffering && state.isPlaying) {
        elements.heroPlayLabel.textContent = 'Buffering...';
      } else {
        elements.heroPlayLabel.textContent = state.isPlaying ? 'Pause Experience' : 'Play Experience';
      }
    };

    engine.onTimeUpdate = (curr, total) => {
      updateTimeDisplay(curr, total);
    };

    engine.onTrackEnded = () => {
      handleNextTrack(true);
    };
  }

  // --- PLAYBACK GATING (LOGIN BEFORE PLAYBACK) ---
  function handlePlayClick(track, source) {
    if (source) {
      state.queueSource = source;
    }

    if (AUTH_ENABLED && !state.user) {
      // User is logged-out: GATE PLAYBACK & SHOW GLASS LOGIN MODAL
      state.pendingPlayTrack = track;
      engine.preloadTrack(track);
      openLoginModal();
      return;
    }

    // User is logged-in: START PLAYBACK
    if (state.currentTrack && state.currentTrack.id === track.id && engine.isPlaying) {
      engine.pauseTrack();
    } else if (state.currentTrack && state.currentTrack.id === track.id && !engine.isPlaying) {
      engine.resumeTrack();
    } else {
      state.currentTrack = track;
      engine.currentTime = 0;
      engine.duration = track.durationSec || 229;
      updateTimeDisplay(0, engine.duration);
      engine.playTrack(track);

      // Add to history
      if (!state.history.find(t => t.id === track.id)) {
        state.history.unshift(track);
      }
      syncUserToSupabase({ syncPlaylist: true, lastPlayedTrack: track.title });
    }
    updateNavButtonsState();
  }

  function handleLoginSubmit(e) {
    e.preventDefault();
    const email = elements.loginEmailInput.value.trim().toLowerCase();
    if (!email) return;

    // Authenticate user & persist across reloads / browser restarts
    state.user = { email: email };
    saveSessionLocally();
    updateAuthUI();
    closeLoginModal();
    showToast(`Welcome, ${email.split('@')[0]}!`);

    const shouldPushLocalPlaylist = state.playlistEditedBeforeLogin;
    state.playlistEditedBeforeLogin = false;
    syncUserToSupabase({ syncPlaylist: shouldPushLocalPlaylist });

    // If there was a pending audio track, play it immediately!
    if (state.pendingPlayTrack) {
      const trackToPlay = state.pendingPlayTrack;
      state.pendingPlayTrack = null;
      setTimeout(() => {
        handlePlayClick(trackToPlay);
      }, 350);
    }
  }

  function handleLogout() {
    state.user = null;
    state.playlist = [];
    saveSessionLocally();
    updateAuthUI();
    updatePlaylistCount();
    updateFavButtons();
    closeProfileDrawer();
    engine.pauseTrack();
    elements.stickyPlayerBar.classList.remove('visible');
    showToast('Logged out of Sukoon Audio');
  }

  function updateAuthUI() {
    if (state.user) {
      elements.navAuthBtn.style.display = 'none';
      elements.userProfileBadge.style.display = 'flex';
      elements.userEmailText.textContent = state.user.email;
      elements.userAvatarLetter.textContent = state.user.email.charAt(0).toUpperCase();

      if (elements.profileEmailDisplay) {
        elements.profileEmailDisplay.textContent = state.user.email;
      }
    } else {
      elements.navAuthBtn.style.display = 'flex';
      elements.userProfileBadge.style.display = 'none';
    }
  }

  // --- FAVORITE / PLAYLIST MANAGEMENT ---
  function toggleFavorite(trackId) {
    const idx = state.playlist.indexOf(trackId);
    if (idx > -1) {
      state.playlist.splice(idx, 1);
      showToast('Removed from your playlist');
    } else {
      state.playlist.push(trackId);
      showToast('Added to your playlist');
    }
    if (!state.user) {
      state.playlistEditedBeforeLogin = true;
    } else {
      saveSessionLocally();
      syncUserToSupabase({ syncPlaylist: true });
    }
    updatePlaylistCount();
    updateFavButtons();
    if (elements.playlistDrawerOverlay.classList.contains('open')) {
      renderPlaylistDrawer();
    }
  }

  function updatePlaylistCount() {
    const count = state.playlist.length;
    elements.playlistCountBadge.textContent = count;
    if (elements.profilePlaylistCount) {
      elements.profilePlaylistCount.textContent = count;
    }
  }

  function updateFavButtons() {
    const isHeroFav = state.playlist.includes(state.currentTrack.id);
    elements.btnHeroFav.classList.toggle('active-favorite', isHeroFav);
    elements.btnStickyFav.classList.toggle('active-favorite', isHeroFav);

    // Update library cards
    document.querySelectorAll('.btn-card-fav').forEach(btn => {
      const id = btn.dataset.id;
      const isFav = state.playlist.includes(id);
      btn.classList.toggle('favorited', isFav);
      const svg = btn.querySelector('svg');
      if (svg) {
        svg.setAttribute('fill', isFav ? 'currentColor' : 'none');
      }
    });
  }

  // --- RENDERING ---
  function renderHeroCard() {
    const track = state.currentTrack;

    elements.heroTrackTitle.textContent = track.title;
    elements.heroTrackDesc.textContent = track.desc;
    elements.heroVoiceTag.textContent = track.voice;
    elements.heroArtworkBadge.textContent = track.duration;
    elements.heroArtworkImg.src = track.artwork;
    elements.heroDurationTag.textContent = `${track.duration} · Spatial Atmos`;
    elements.heroTimeTotal.textContent = track.duration;

    // Supporting text STRICTLY maintained:
    elements.heroSupportingText.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>
      </svg>
      <span>Use headphones for a better experience.</span>
    `;

    updateFavButtons();
    updateNavButtonsState();
  }

  function renderLibraryGrid() {
    elements.libraryGrid.innerHTML = '';

    AUDIO_CATALOG.forEach(track => {
      const card = document.createElement('div');
      card.className = `audio-glass-card ${state.currentTrack.id === track.id && engine.isPlaying ? 'currently-active' : ''}`;
      card.dataset.id = track.id;

      const isFav = state.playlist.includes(track.id);

      const isCurrentPlaying = state.currentTrack.id === track.id && engine.isPlaying;

      card.innerHTML = `
        <div class="card-artwork">
          <img src="${track.artwork}" alt="${track.title}" loading="lazy" decoding="async" />
          <div class="card-overlay-gradient"></div>
          <div class="card-artwork-tags">
            <span class="tag-language">${track.tag || '30 min'}</span>
            <button class="btn-card-fav ${isFav ? 'favorited' : ''}" data-id="${track.id}" title="Save to Playlist">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="${isFav ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2">
                <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
              </svg>
            </button>
          </div>
          <button class="btn-card-play" title="${isCurrentPlaying ? 'Pause Experience' : 'Play Experience'}" aria-label="${isCurrentPlaying ? 'Pause' : 'Play'} ${track.title}">
            ${isCurrentPlaying ? `
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <rect x="6" y="4" width="4" height="16" rx="1"></rect>
                <rect x="14" y="4" width="4" height="16" rx="1"></rect>
              </svg>
            ` : `
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <polygon points="6 3 20 12 6 21 6 3"></polygon>
              </svg>
            `}
          </button>
        </div>

        <div class="card-content">
          <div class="card-meta-line">
            <span class="card-voice-name">${track.voice}</span>
            <span>·</span>
            <span>${track.duration}</span>
          </div>
          <h3 class="card-title">${track.title}</h3>
          <p class="card-description">${track.desc}</p>
        </div>
      `;

      // Play click
      card.addEventListener('click', (e) => {
        if (e.target.closest('.btn-card-fav')) {
          e.stopPropagation();
          toggleFavorite(track.id);
          return;
        }
        handlePlayClick(track, 'catalog');
      });

      elements.libraryGrid.appendChild(card);
    });
  }

  // --- PLAYBACK UI SYNCHRONIZATION ---
  function updatePlaybackUI(isPlaying, track) {
    // Hero play button icon & styling
    elements.btnHeroPlay.classList.toggle('playing', isPlaying);
    elements.btnStickyPlay.classList.toggle('playing', isPlaying);

    const heroPlaySvg = `
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <polygon points="6 3 20 12 6 21 6 3"></polygon>
      </svg>
    `;
    const heroPauseSvg = `
      <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
        <rect x="6" y="4" width="4" height="16" rx="1"></rect>
        <rect x="14" y="4" width="4" height="16" rx="1"></rect>
      </svg>
    `;

    elements.heroPlayIcon.innerHTML = isPlaying ? heroPauseSvg : heroPlaySvg;

    const stickyPlaySvg = `
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <polygon points="6 3 20 12 6 21 6 3"></polygon>
      </svg>
    `;
    const stickyPauseSvg = `
      <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
        <rect x="6" y="4" width="4" height="16" rx="1"></rect>
        <rect x="14" y="4" width="4" height="16" rx="1"></rect>
      </svg>
    `;
    elements.stickyPlayIcon.innerHTML = isPlaying ? stickyPauseSvg : stickyPlaySvg;

    if (elements.heroPlayLabel) {
      elements.heroPlayLabel.textContent = isPlaying ? 'Pause Experience' : 'Play Experience';
    }

    // Sticky bar
    if (track) {
      elements.stickyPlayerBar.classList.add('visible');
      elements.stickyPlayerBar.classList.toggle('playing', isPlaying);
      elements.stickyThumb.src = track.artwork;
      elements.stickyTitle.textContent = track.title;
      elements.stickyMeta.textContent = `${track.voice} · ${track.duration}`;
      updateTimeDisplay(engine.currentTime || 0, track.durationSec || 229);
    }

    // Active card highlighting in grid
    document.querySelectorAll('.audio-glass-card').forEach(card => {
      const isCurrent = card.dataset.id === track.id;
      card.classList.toggle('currently-active', isCurrent && isPlaying);

      const playBtn = card.querySelector('.btn-card-play');
      if (playBtn) {
        playBtn.innerHTML = (isCurrent && isPlaying) ? `
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <rect x="6" y="4" width="4" height="16" rx="1"></rect>
            <rect x="14" y="4" width="4" height="16" rx="1"></rect>
          </svg>
        ` : `
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <polygon points="6 3 20 12 6 21 6 3"></polygon>
          </svg>
        `;
      }
    });

    renderHeroCard();
  }


  // --- WAVEFORM CANVAS VISUALIZER ---
  function initWaveformCanvas() {
    const canvas = elements.heroWaveformCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    function resizeCanvas() {
      canvas.width = canvas.parentElement.clientWidth * window.devicePixelRatio;
      canvas.height = canvas.parentElement.clientHeight * window.devicePixelRatio;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function renderFrame() {
      requestAnimationFrame(renderFrame);

      const width = canvas.width;
      const height = canvas.height;
      ctx.clearRect(0, 0, width, height);

      const numBars = 48;
      const barWidth = (width / numBars) * 0.55;
      const barSpacing = (width / numBars) * 0.45;
      const freqData = engine.getFrequencyData();

      for (let i = 0; i < numBars; i++) {
        let value = 0;
        if (engine.isPlaying && freqData.length > 0) {
          const dataIndex = Math.floor((i / numBars) * freqData.length);
          value = freqData[dataIndex] / 255;
        } else {
          // Subtle resting breathing wave
          const time = Date.now() * 0.0015;
          value = 0.12 + Math.sin(time + i * 0.2) * 0.08;
        }

        const barHeight = Math.max(4, value * (height * 0.85));
        const x = i * (barWidth + barSpacing) + barSpacing / 2;
        const y = (height - barHeight) / 2;

        if (engine.isPlaying) {
          // Active bright crimson gradient with hot red glow
          const grad = ctx.createLinearGradient(0, y, 0, y + barHeight);
          grad.addColorStop(0, '#FF263F');
          grad.addColorStop(1, '#C4142D');
          ctx.fillStyle = grad;
          ctx.shadowColor = '#FF263F';
          ctx.shadowBlur = 10;
        } else {
          // Inactive translucent white
          ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
          ctx.shadowBlur = 0;
        }

        // Rounded bar
        ctx.beginPath();
        ctx.roundRect(x, y, barWidth, barHeight, 3);
        ctx.fill();
      }
    }

    renderFrame();
  }

  // --- MODALS & DRAWERS ---
  function openLoginModal() {
    elements.loginModalOverlay.classList.add('open');
    elements.loginEmailInput.focus();
  }

  function closeLoginModal() {
    elements.loginModalOverlay.classList.remove('open');
    state.pendingPlayTrack = null;
  }

  function openSuggestModal() {
    elements.suggestModalOverlay.classList.add('open');
    elements.suggestTextarea.focus();
  }

  function closeSuggestModal() {
    elements.suggestModalOverlay.classList.remove('open');
  }

  async function submitSuggestionToSupabase(idea) {
    if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) return false;

    const payload = {
      suggestion: idea,
      user_email: state.user && state.user.email ? state.user.email : null,
      current_track: state.currentTrack ? state.currentTrack.title : null,
      device_info: {
        language: navigator.language || 'en',
        platform: navigator.platform || '',
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || ''
      }
    };

    try {
      const res = await fetch(`${SUPABASE_URL}/rest/v1/suggestions`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_PUBLISHABLE_KEY,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        const errText = await res.text();
        console.warn('Supabase suggestion save failed:', res.status, errText);
        return false;
      }
      return true;
    } catch (err) {
      console.warn('Supabase suggestion error:', err);
      return false;
    }
  }

  async function handleSuggestSubmit(e) {
    e.preventDefault();
    const idea = elements.suggestTextarea.value.trim();
    if (!idea) return;

    const submitBtn = elements.suggestForm.querySelector('button[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    const saved = await submitSuggestionToSupabase(idea);

    if (submitBtn) submitBtn.disabled = false;
    if (saved) {
      elements.suggestTextarea.value = '';
      closeSuggestModal();
      showToast('Thank you! Your idea has been sent to our audio creators.');
    } else {
      showToast('Could not send right now. Please try again.');
    }
  }

  function openPlaylistDrawer() {
    renderPlaylistDrawer();
    elements.playlistDrawerOverlay.classList.add('open');
  }

  function closePlaylistDrawer() {
    elements.playlistDrawerOverlay.classList.remove('open');
  }

  function renderPlaylistDrawer() {
    const container = elements.playlistDrawerContent;
    container.innerHTML = '';

    if (!state.user) {
      // Logged out playlist state
      container.innerHTML = `
        <div class="drawer-empty-state">
          <div class="drawer-empty-icon">🌙</div>
          <h3 style="font-size: 1.25rem; font-weight: 700; color: #FFFFFF; margin-bottom: 8px;">Your playlist is waiting.</h3>
          <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 24px; line-height: 1.5;">
            Log in to save and revisit your favorite experiences.
          </p>
          <button class="btn-primary-action" id="btnPlaylistLogin">Log in</button>
        </div>
      `;
      document.getElementById('btnPlaylistLogin').addEventListener('click', () => {
        closePlaylistDrawer();
        openLoginModal();
      });
      return;
    }

    if (state.playlist.length === 0) {
      container.innerHTML = `
        <div class="drawer-empty-state">
          <div class="drawer-empty-icon">🎧</div>
          <h3 style="font-size: 1.2rem; font-weight: 700; color: #FFFFFF; margin-bottom: 8px;">Your playlist is waiting.</h3>
          <p style="font-size: 0.88rem; color: var(--text-muted); line-height: 1.5;">
            Tap the heart icon on any experience to build your private sanctuary.
          </p>
        </div>
      `;
      return;
    }

    const list = document.createElement('div');
    list.className = 'playlist-items-list';

    state.playlist.forEach(trackId => {
      const track = AUDIO_CATALOG.find(t => t.id === trackId);
      if (!track) return;

      const row = document.createElement('div');
      row.className = 'playlist-track-row';

      row.innerHTML = `
        <img src="${track.artwork}" alt="${track.title}" class="playlist-track-thumb" />
        <div class="playlist-track-info">
          <div class="playlist-track-name">${track.title}</div>
          <div class="playlist-track-meta">${track.voice} · ${track.duration}</div>
        </div>
        <button class="btn-icon-glass btn-play-row" title="Play">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <polygon points="6 3 20 12 6 21 6 3"></polygon>
          </svg>
        </button>
        <button class="btn-icon-glass btn-remove-row" title="Remove">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      `;

      row.querySelector('.btn-play-row').addEventListener('click', () => {
        handlePlayClick(track, 'playlist');
        closePlaylistDrawer();
      });

      row.querySelector('.btn-remove-row').addEventListener('click', () => {
        toggleFavorite(track.id);
      });

      list.appendChild(row);
    });

    container.appendChild(list);
  }

  function openProfileDrawer() {
    if (!state.user) {
      openLoginModal();
      return;
    }
    elements.profileDrawerOverlay.classList.add('open');
    if (elements.profileHistoryCount) {
      elements.profileHistoryCount.textContent = `${state.history.length} sessions`;
    }
  }

  function closeProfileDrawer() {
    elements.profileDrawerOverlay.classList.remove('open');
  }

  // --- TOAST NOTIFICATION ---
  let toastTimeout = null;
  function showToast(msg) {
    if (toastTimeout) clearTimeout(toastTimeout);
    elements.toastMessage.textContent = msg;
    elements.toastBubble.classList.add('show');
    toastTimeout = setTimeout(() => {
      elements.toastBubble.classList.remove('show');
    }, 3200);
  }

  // Boot on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
