/* Clickable-prototype runtime: hash router, screen switcher, hotspot link rules (PX_RULES). */
import React from 'react';
import A from '../design-system';
import PAGES from '../pages';
import './prototype.css';
var h = React.createElement;

window.__PX_PROTO = true;
/* ---------- prototype link map ----------
   Each rule: [scope ('*' or list of pages), matcher, target]
   matcher: {href} exact href · {t: regex on "aria-label | text"} · {sel: css} (+ card:true to scan non-button elements)
   target:  'Page' · {to:'Page', ctx:{…}, flash:'vi||en'} · function(el, txt) returning either */
function esc(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
/* X: visible text equals one of the options · AR: aria-label starts with one of the options */
function X() { return new RegExp('\\| (' + [].slice.call(arguments).map(esc).join('|') + ')$', 'i'); }
function AR() { return new RegExp('^(' + [].slice.call(arguments).map(esc).join('|') + ')', 'i'); }
function CXs() { return (window.__PX_CTX || {}).skill || 'reading'; }

function skillOf(text) { var m = /^(Reading|Listening|Writing|Speaking)/.exec(text || ''); return m ? m[1].toLowerCase() : 'reading'; }
/* test / deck cards: open the test detail for that skill; vocabulary-set cards open the set */
function cardTarget(el) {
  var c = el.closest('article') || el; var s = (c.textContent || '');
  var titleEl = c.querySelector('.ah-card-title'); var title = titleEl ? titleEl.textContent : '';
  if (/Bộ từ|Vocab set/.test(s.slice(0, 40))) return { to: 'VocabSetDetail', ctx: { set: title, setEmpty: false } };
  var sk = skillOf(s);
  if (sk === 'reading' && /Đang làm|In progress/.test(s)) return { to: 'ReadingPractice', ctx: { skill: 'reading', mode: 'practice', test: title } };
  return { to: 'TestDetail', ctx: { skill: sk, test: title, mode: 'practice' } };
}
var START_ROUTE = { reading: ['ReadingPractice', 'ReadingExam'], listening: ['ListeningPractice', 'ListeningExam'], writing: ['WritingPractice', 'WritingExam'], speaking: ['SpeakingTest', 'SpeakingTest'] };
function startTarget(mode) { return function () { var sk = CXs(); return { to: START_ROUTE[sk][mode === 'exam' ? 1 : 0], ctx: { mode: mode } }; }; }
function resultFor(sk, mode) {
  if (sk === 'writing') return { to: 'WritingFeedback', ctx: { skill: 'writing', mode: mode } };
  if (sk === 'speaking') return { to: 'SpeakingFeedback', ctx: { skill: 'speaking', mode: mode } };
  return { to: 'ResultReading', ctx: { skill: sk, mode: mode } };
}
function rowSkill(el) { var r = el.closest('tr,.list-row,li,article') || el; return skillOf((r.textContent || '').replace(/^\s+/, '').replace(/^[\d/]+\s*/, '')) ; }
function rowText(el) { var r = el.closest('tr,.list-row,li,article') || el; return r.textContent || ''; }

var MOBILE = ['MobileDashboard', 'MobileAuth', 'MobileLibrary', 'MobileTestDetail', 'MobileReading', 'MobileListening', 'MobileWriting', 'MobileSpeaking', 'MobileResult', 'MobileVocabulary', 'MobileSetDetail', 'MobileSetEditor', 'MobileLearn', 'MobileSpell', 'MobileTest', 'MobileGames', 'MobileMatch', 'MobileGravity', 'MobileScramble', 'MobileDuel', 'MobileLeaderboard', 'MobileRewards', 'MobileFlashcard', 'MobileProgress', 'MobileAccount'];
var VSTUDY = ['VocabLearn', 'VocabSpell', 'VocabTest'], VGAMES = ['GameMatch', 'GameGravity', 'GameScramble', 'GameDuel'];
/* /vocabulary/… links: set modes, games, leaderboards (?tab=&game=), rewards. On mobile pages the mobile screen is used where one exists. */
function vocabRoute(href, mob) {
  var u = href.split('?'), p = u[0].split('/').slice(2), q = {};
  (u[1] || '').split('&').forEach(function (kv) { if (kv) { var a = kv.split('='); q[a[0]] = a[1]; } });
  if (p[0] === 'sets') return mob ? { to: 'MobileVocabulary', ctx: { mvTab: 'mine' } } : 'VocabMySets';
  if (p[0] === 'library') return mob ? { to: 'MobileVocabulary', ctx: { mvTab: 'lib' } } : 'VocabLibrary';
  if (p[0] === 'new') return { to: mob ? 'MobileSetEditor' : 'VocabSetEditor', ctx: { editMode: 'new' } };
  if (p[0] === 'edit') return { to: mob ? 'MobileSetEditor' : 'VocabSetEditor', ctx: { editMode: 'edit' } };
  if (p[0] === 'set') {
    if (!p[1]) return { to: mob ? 'MobileSetDetail' : 'VocabSetDetail', ctx: { setEmpty: false } };
    if (p[1] === 'flashcards') return mob ? 'MobileFlashcard' : 'FlashcardSession';
    if (p[1] === 'learn') return mob ? 'MobileLearn' : 'VocabLearn';
    if (p[1] === 'spell') return mob ? 'MobileSpell' : 'VocabSpell';
    if (p[1] === 'test') return { to: mob ? 'MobileTest' : 'VocabTest', ctx: { testPhase: 'setup' } };
  }
  if (p[0] === 'games') { if (!p[1]) return mob ? 'MobileGames' : 'VocabGames'; return (mob ? { match: 'MobileMatch', gravity: 'MobileGravity', scramble: 'MobileScramble', duel: 'MobileDuel' } : { match: 'GameMatch', gravity: 'GameGravity', scramble: 'GameScramble', duel: 'GameDuel' })[p[1]] || (mob ? 'MobileGames' : 'VocabGames'); }
  if (p[0] === 'leaderboard') return { to: mob ? 'MobileLeaderboard' : 'VocabLeaderboard', ctx: { lbTab: q.tab || 'league', lbGame: q.game || 'match' } };
  if (p[0] === 'rewards') return mob ? 'MobileRewards' : 'VocabRewards';
  return null;
}
/* open a set from a VocabSetCard (card or row view) */
function deckTarget(el) { var c = el.closest('[data-name]'); var sys = c && c.getAttribute('data-system') === 'true'; return { to: 'VocabSetDetail', ctx: { set: c ? c.getAttribute('data-name') : 'Environment', setKind: sys ? 'system' : 'mine', setEmpty: false, setWords: null, copied: false } }; }
var M_START = { reading: 'MobileReading', listening: 'MobileListening', writing: 'MobileWriting', speaking: 'MobileSpeaking' };
var ADMIN = ['AdminDashboard', 'AdminQuestionBank', 'AdminQuestionEditor', 'AdminExamBuilder', 'AdminVocabulary', 'AdminBlogEditor', 'AdminArticles', 'AdminSystemSets', 'AdminVocabRanks', 'AdminPassages', 'AdminUsers', 'AdminMedia', 'AdminCategories', 'AdminAudit'];
var TEACH = ['TeacherQueue', 'TeacherReview'];
var ADMIN_HREF = { dashboard: 'AdminDashboard', passages: 'AdminPassages', questions: 'AdminQuestionBank', exams: 'AdminExamBuilder', words: 'AdminVocabulary', sets: 'AdminSystemSets', ranks: 'AdminVocabRanks', articles: 'AdminArticles', categories: 'AdminCategories', media: 'AdminMedia', submissions: 'AdminSubmissions', audit: 'AdminAudit' };

var PX_RULES = [
  /* ---- global navigation ---- */
  ['*', { href: '/' }, 'Landing'],
  ['*', { href: '/dashboard' }, 'Dashboard'],
  ['*', { href: '/practice' }, { to: 'PracticeLibrary', ctx: { libTab: 'reading' } }],
  ['*', { href: '/vocabulary' }, 'VocabularyHome'],
  ['*', { sel: 'a[href^="/vocabulary/"]' }, function (el) { return vocabRoute(el.getAttribute('href'), false); }],
  ['*', { href: '/progress' }, 'Progress'],
  ['*', { href: '/blog' }, { to: 'BlogHome', ctx: { blogTab: 'all' } }],
  ['*', { sel: 'a[href^="/blog/c/"]' }, function (el) { var q = el.getAttribute('href').split('/'); return { to: 'BlogHome', ctx: { blogTab: { 'ielts-skills': 'sk', vocabulary: 'v', grammar: 'g', study: 's', 'exam-tips': 'e', news: 'n', 'exam-updates': 'n', stories: 'n', aimhigh: 'n' }[q[3]] || 'all', blogSub: q[4] || '' } }; }],
  ['*', { sel: 'a[href^="/blog/a/"]' }, 'ArticleDetail'],
  ['*', { href: '/login' }, { to: 'Auth', ctx: { authView: 'login' } }],
  ['*', { href: '/register' }, { to: 'Auth', ctx: { authView: 'register' } }],
  ['*', { href: '/profile' }, { to: 'Profile', ctx: { profileTab: 'profile' } }],
  ['*', { href: '/settings/notifications' }, { to: 'Profile', ctx: { profileTab: 'notifs' } }],
  ['*', { href: '/settings/security' }, { to: 'Profile', ctx: { profileTab: 'security' } }],
  ['*', { href: '/history' }, 'History'],
  ['*', { href: '/bookmarks' }, 'Bookmarks'],
  ['*', { href: '/admin' }, 'AdminDashboard'],
  ['*', { href: '/teacher' }, 'TeacherQueue'],
  ['*', { href: '/logout' }, { to: 'Landing', flash: 'Bạn đã đăng xuất. Hẹn gặp lại!||You’re logged out. See you soon!' }],
  ['*', { sel: 'a[href^="/admin/"]' }, function (el) { var id = el.getAttribute('href').split('/')[2]; if (id === 'users' || id === 'roles') return { to: 'AdminUsers', ctx: { adminTab: id } }; return ADMIN_HREF[id] || 'AdminDashboard'; }],
  ['*', { sel: 'a[href^="/teacher/"]' }, function (el) { var id = el.getAttribute('href').split('/')[2]; return { to: 'TeacherQueue', ctx: { teacherTab: 'todo', teacherSkill: id } }; }],
  ['*', { sel: '.ah-streakchip' }, 'Progress'],
  ['*', { t: AR('Thông báo', 'Notifications') }, 'Notifications'],
  ['*', { t: AR('Tìm đề', 'Search tests') }, { to: 'Search', ctx: { q: '' } }],
  ['*', { t: AR('Thoát bài luyện', 'Exit practice', 'Rời bài thi', 'Leave test', 'Thoát', 'Exit') }, 'Dashboard'],
  ['*', { t: AR('Về trang kết quả', 'Back to result') }, 'ResultReading'],
  ['*', { t: AR('Hỏi Aimi', 'Ask Aimi'), sel: '.ah-topnav-ask' }, function () { return document.querySelector('.ah-cb') ? null : 'ReviewMistakes'; }], /* pages with the floating chat open it instead */
  ['*', { sel: 'article.ah-test, article.ah-test button', card: true }, cardTarget],
  ['*', { sel: 'article.ah-pcard, article.ah-pcard a', card: true }, function (el) { var c = el.closest('article'); var sk = c.getAttribute('data-skill') || 'reading', title = c.getAttribute('data-title') || ''; if (sk === 'reading' && c.querySelector('.ah-pcard-doing')) return { to: 'ReadingPractice', ctx: { skill: 'reading', mode: 'practice', test: title } }; return { to: 'TestDetail', ctx: { skill: sk, test: title, mode: 'practice' } }; }],
  ['*', { sel: 'article.ah-deck .ah-test-foot button, .ah-deck-row > .ah-deck-actions > button' }, function (el) { var c = el.closest('[data-name]'); return { to: 'FlashcardSession', ctx: { set: c ? c.getAttribute('data-name') : 'Environment' } }; }],
  ['*', { sel: 'article.ah-deck, .ah-deck-row', card: true, not: /More actions|Thêm thao tác/ }, deckTarget],
  ['*', { sel: 'article.ah-article, article.ah-article a', card: true }, 'ArticleDetail'],
  /* breadcrumbs & section links */
  ['*', { sel: 'a', t: X('Luyện đề', 'Practice') }, 'PracticeLibrary'],
  ['*', { sel: 'a', t: X('Góc kiến thức', 'Blog', 'Knowledge Hub') }, 'BlogHome'],
  ['*', { sel: 'a', t: X('Từ vựng', 'Vocabulary') }, 'VocabularyHome'],
  ['*', { sel: 'a', t: X('Lịch sử', 'History') }, 'History'],

  /* ---- landing ---- */
  [['Landing'], { t: X('Bắt đầu luyện tập', 'Start Practicing', 'Bắt đầu từ bước nhỏ', 'Let’s start small', 'Start with small steps') }, { to: 'Auth', ctx: { authView: 'register' } }],
  [['Landing'], { t: X('Mục tiêu hằng ngày', 'Daily goal') }, { to: 'Auth', ctx: { authView: 'register' } }],
  [['Landing'], { t: X('Flashcard', 'Flashcards') }, 'VocabularyHome'],
  [['Landing'], { t: X('Chế độ luyện tập', 'Practice Mode') }, { to: 'TestDetail', ctx: { skill: 'reading', mode: 'practice', test: '' } }],
  [['Landing'], { t: X('Tiến bộ', 'Progress') }, 'Progress'],
  [['Landing'], { t: X('Thi thử', 'Exam Simulation') }, { to: 'TestDetail', ctx: { skill: 'reading', mode: 'exam', test: '' } }],
  [['Landing'], { t: X('Reading') }, 'SkillReading'],
  [['Landing'], { t: X('Listening') }, { to: 'TestDetail', ctx: { skill: 'listening', mode: 'practice', test: '' } }],
  [['Landing'], { t: X('Writing') }, { to: 'TestDetail', ctx: { skill: 'writing', mode: 'practice', test: '' } }],
  [['Landing'], { t: X('Speaking') }, { to: 'TestDetail', ctx: { skill: 'speaking', mode: 'practice', test: '' } }],
  [['Landing'], { t: X('Đề đầy đủ', 'Full tests', 'Full Tests') }, 'PracticeLibrary'],
  [['Landing'], { t: X('Hỏi Aimi', 'Ask Aimi') }, 'ReviewMistakes'],
  [['Landing'], { t: X('Mẹo thi', 'Exam tips', 'Ngữ pháp', 'Grammar', 'Chiến lược học', 'Study strategy') }, 'BlogHome'],

  /* ---- auth & onboarding ---- */
  [['Auth'], { t: X('Đăng nhập', 'Log in'), sel: '.ah-btn' }, { to: 'Dashboard', flash: 'Chào mừng trở lại, Linh!||Welcome back, Linh!' }],
  [['Auth'], { t: /(Tiếp tục với Google|Continue with Google)$/ }, { to: 'Dashboard', flash: 'Đã đăng nhập bằng Google||Signed in with Google' }],
  [['Auth'], { t: X('Tạo tài khoản', 'Create account') }, 'Onboarding'],
  [['Onboarding'], { t: X('Bắt đầu học', 'Start learning') }, { to: 'Dashboard', flash: 'Lộ trình của bạn đã sẵn sàng. Bắt đầu từ bước nhỏ nhé!||Your plan is ready. Let’s start small!' }],

  /* ---- dashboard ---- */
  [['Dashboard'], { sel: '.ah-goal .ah-btn' }, { to: 'FlashcardSession', ctx: { set: 'Environment' } }],
  [['Dashboard'], { t: X('Ôn ngay', 'Review', 'Review now', 'Start Review') }, { to: 'FlashcardSession', ctx: { set: 'Environment' } }],
  [['Dashboard'], { t: X('Làm tiếp', 'Continue') }, { to: 'ListeningExam', ctx: { skill: 'listening', mode: 'exam', test: 'Cambridge-style Listening Test 2' } }],
  [['Dashboard'], { t: X('Xem phân tích', 'See analytics') }, 'Progress'],
  [['Dashboard', 'Profile'], { sel: '.ah-streak', card: true }, 'Progress'],

  /* ---- practice ---- */
  [['SkillReading'], { t: X('Làm tiếp', 'Continue') }, { to: 'ReadingPractice', ctx: { skill: 'reading', mode: 'practice' } }],
  [['SkillReading'], { t: X('Xem tất cả', 'See all') }, { to: 'PracticeLibrary', ctx: { libTab: 'reading' } }],
  [['SkillReading'], { sel: 'a.qtype' }, function (el) { var b = el.querySelector('b'); return { to: 'TestDetail', ctx: { skill: 'reading', mode: 'practice', test: (b ? b.textContent : '') + ' — Environment' } }; }],
  [['TestDetail'], { t: X('Bắt đầu luyện tập', 'Start Practice') }, startTarget('practice')],
  [['TestDetail'], { t: X('Bắt đầu thi thử', 'Start Exam Simulation') }, startTarget('exam')],
  [['TestDetail'], { t: X('Xem kết quả', 'View result') }, function () { return resultFor(CXs(), 'exam'); }],
  [['TestDetail'], { t: X('Làm tiếp', 'Continue', 'Resume') }, startTarget('practice')],
  [['TestDetail'], { sel: 'a', t: X('Reading') }, 'SkillReading'],
  [['TestDetail'], { sel: 'a', t: X('Listening', 'Writing', 'Speaking') }, function (el, txt) { return { to: 'PracticeLibrary', ctx: { libTab: skillOf(txt.split('| ')[1]) } }; }],
  [['ReadingPractice'], { t: X('Nộp bài', 'Submit') }, resultFor('reading', 'practice')],
  [['ReadingExam'], { t: X('Nộp bài', 'Submit'), sel: '.ah-btn-navy' }, resultFor('reading', 'exam')],
  [['ListeningPractice'], { t: X('Nộp bài', 'Submit') }, resultFor('listening', 'practice')],
  [['ListeningExam'], { t: X('Nộp bài', 'Submit'), sel: '.ah-btn-navy' }, resultFor('listening', 'exam')],
  [['WritingPractice'], { t: X('Nộp bài', 'Submit') }, { to: 'WritingFeedback', ctx: { skill: 'writing', mode: 'practice', fresh: true } }],
  [['WritingPractice'], { t: X('Mở Hỏi Aimi', 'Open Ask Aimi') }, 'ReviewMistakes'],
  [['WritingExam'], { t: X('Nộp bài', 'Submit'), sel: '.ah-btn-navy' }, { to: 'WritingFeedback', ctx: { skill: 'writing', mode: 'exam', fresh: true } }],
  [['SpeakingTest'], { t: X('Xem phản hồi', 'View feedback') }, { to: 'SpeakingFeedback', ctx: { skill: 'speaking', fresh: true } }],
  [['SpeakingTest'], { t: X('Về Dashboard', 'Go to Dashboard') }, 'Dashboard'],
  [['ResultReading'], { t: X('Xem lại lỗi sai', 'Review mistakes', 'Review Mistakes') }, 'ReviewMistakes'],
  [['ResultReading'], { t: X('Luyện điểm yếu', 'Practice weak areas', 'Practice Weak Areas') }, function () { return CXs() === 'listening' ? { to: 'PracticeLibrary', ctx: { libTab: 'listening' } } : 'SkillReading'; }],
  [['ResultReading'], { t: X('Làm lại', 'Try again', 'Try Again') }, 'TestDetail'],
  [['ResultReading'], { sel: '.ah-breadcrumb a, nav a', t: /(Test|Listening)/ }, 'TestDetail'],
  [['WritingFeedback'], { t: X('Viết lại', 'Rewrite') }, { to: 'WritingPractice', ctx: { skill: 'writing', mode: 'practice' } }],
  [['WritingFeedback', 'SpeakingFeedback'], { t: X('Hỏi Aimi', 'Ask Aimi') }, 'ReviewMistakes'],
  [['SpeakingFeedback'], { t: X('Làm lại', 'Try again') }, { to: 'SpeakingTest', ctx: { skill: 'speaking', mode: 'practice' } }],

  /* ---- vocabulary ---- */
  [['VocabularyHome'], { t: X('Ôn ngay', 'Review', 'Review now', 'Start Review') }, { to: 'FlashcardSession', ctx: { set: 'Environment', fcAll: true } }],
  [['VocabularyHome'], { t: X('Học 10 từ mới', 'Learn 10 new words') }, { to: 'VocabLearn', ctx: { set: 'Environment' } }],
  [['SessionComplete'], { t: X('Về trang Từ vựng', 'Back to Vocabulary') }, 'VocabularyHome'],
  [['SessionComplete'], { t: X('Học từ mới', 'Learn new words') }, { to: 'VocabLearn', ctx: { set: 'Environment' } }],

  /* ---- progress, history, content, account ---- */
  [['Progress'], { sel: 'button.pg-rec' }, function (el) { return { to: 'TestDetail', ctx: { skill: el.getAttribute('data-skill') || 'reading', test: el.getAttribute('data-title') || '', mode: 'practice' } }; }],
  [['History', 'Progress'], { t: X('Xem kết quả', 'View result') }, function (el) { return resultFor(rowSkill(el), /Luyện tập|Practice/.test(rowText(el)) ? 'practice' : 'exam'); }],
  [['History', 'Progress'], { t: X('Làm tiếp', 'Continue', 'Resume') }, function (el) { if (rowSkill(el) === 'listening') return { to: 'ListeningExam', ctx: { skill: 'listening', mode: 'exam', test: 'Cambridge-style Listening Test 2' } }; var tr = el.closest('tr'), ti = tr && tr.querySelector('.pg-h-title'); return { to: 'ReadingPractice', ctx: { skill: 'reading', mode: 'practice', test: ti ? ti.textContent : 'Sleep and Memory — Sentence Completion' } }; }],
  [['History', 'Progress'], { t: X('Chấm lại', 'Retry', 'Retry feedback') }, { to: 'WritingFeedback', ctx: { skill: 'writing', fresh: true } }],
  [['History'], { t: X('Bắt đầu luyện tập', 'Start practicing', 'Start Practicing') }, 'PracticeLibrary'],
  [['Bookmarks'], { t: X('Mở', 'Open') }, 'ReviewMistakes'],
  [['ArticleDetail'], { t: X('Luyện ngay', 'Practice now') }, { to: 'TestDetail', ctx: { skill: 'reading', mode: 'practice', test: 'Matching Headings — Environment' } }],
  [['ArticleDetail'], { t: X('Mẹo thi', 'Exam tips') }, 'BlogHome'],
  [['Profile'], { sel: '.ah-btn-ghost', t: X('Đăng xuất', 'Log out') }, { to: 'Landing', flash: 'Bạn đã đăng xuất. Hẹn gặp lại!||You’re logged out. See you soon!' }],
  [['Profile'], { t: X('Lưu thay đổi', 'Save changes') }, { to: 'Profile', flash: 'Đã lưu thay đổi||Changes saved' }],
  [['Notifications'], { t: X('Xem phản hồi', 'View feedback') }, { to: 'WritingFeedback', ctx: { skill: 'writing' } }],
  [['Notifications'], { t: X('Xem', 'View') }, function (el) { return /Speaking/.test(rowText(el)) ? { to: 'SpeakingFeedback', ctx: { skill: 'speaking', mode: 'practice' } } : resultFor(rowSkill(el), 'practice'); }],
  [['Notifications'], { t: X('Làm tiếp', 'Continue') }, { to: 'ListeningExam', ctx: { skill: 'listening', mode: 'exam' } }],
  [['Notifications'], { t: X('Ôn ngay', 'Review', 'Review now') }, 'FlashcardSession'],
  [['Notifications'], { t: X('Chấm lại', 'Retry', 'Retry feedback') }, { to: 'WritingFeedback', ctx: { skill: 'writing', fresh: true } }],
  [['Search'], { t: X('Lưu vào bộ', 'Save to set') }, { to: 'Search', flash: 'Đã lưu vào bộ Environment||Saved to Environment' }],
  [['ErrorStates'], { t: X('Tải lại trang', 'Reload page', 'Reload') }, 'Dashboard'],
  [['ErrorStates'], { t: X('Về Dashboard', 'Go to Dashboard') }, 'Dashboard'],
  [['ErrorStates'], { t: X('Tìm kiếm', 'Search') }, { to: 'Search', ctx: { q: '' } }],
  [['ErrorStates'], { t: X('Xem bài đã nộp', 'View submission', 'View my submission') }, 'WritingFeedback'],

  /* ---- admin & teacher ---- */
  [ADMIN, { t: X('Câu hỏi mới', 'New question', 'Passage mới', 'New passage') }, 'AdminQuestionEditor'],
  [ADMIN, { t: X('Bài viết mới', 'New article') }, 'AdminBlogEditor'],
  [ADMIN, { sel: 'a', t: X('Ngân hàng câu hỏi', 'Question Bank') }, 'AdminQuestionBank'],
  [ADMIN, { sel: 'a', t: X('Đề thi', 'Exams') }, 'AdminExamBuilder'],
  [ADMIN, { sel: 'a', t: X('CMS') }, 'AdminDashboard'],
  [['AdminDashboard'], { t: X('Mở danh sách', 'Open list') }, { to: 'AdminQuestionBank', ctx: { qbStatus: 'draft' } }],
  [['AdminDashboard'], { t: X('Bổ sung', 'Complete', 'Fix') }, { to: 'AdminMedia', ctx: { mediaMissing: true } }],
  [['AdminQuestionBank'], { sel: 'tbody tr:has(.ah-dt-id)', card: true }, 'AdminQuestionEditor'],
  [['AdminQuestionEditor'], { t: X('Huỷ', 'Cancel'), sel: '.cms-ed-head button' }, 'AdminQuestionBank'],

  /* ---- vocabulary study & games ---- */
  [VSTUDY, { t: AR('Thoát', 'Exit') }, 'VocabSetDetail'],
  [VGAMES, { t: AR('Thoát', 'Exit') }, 'VocabGames'],
  [['MobileLearn'], { t: AR('Thoát', 'Exit') }, 'MobileSetDetail'],
  [['MobileMatch'], { t: AR('Thoát', 'Exit') }, 'MobileGames'],
  [['MobileSpell', 'MobileTest'], { t: AR('Thoát', 'Exit') }, 'MobileSetDetail'],
  [['MobileGravity', 'MobileScramble', 'MobileDuel'], { t: AR('Thoát', 'Exit') }, 'MobileGames'],
  [['MobileSetDetail', 'MobileGames', 'MobileLeaderboard', 'MobileRewards'], { t: AR('Quay lại', 'Back') }, 'MobileVocabulary'],
  [['MobileSetEditor'], { t: AR('Huỷ', 'Cancel') }, { to: 'MobileVocabulary', ctx: { mvTab: 'mine' } }],
  [['MobileSetDetail'], { t: AR('Sửa bộ từ', 'Edit set') }, { to: 'MobileSetEditor', ctx: { editMode: 'edit' } }],
  [['MobileVocabulary'], { href: '#set' }, function (el) { return { to: 'MobileSetDetail', ctx: { set: el.getAttribute('data-name') || 'Environment', setKind: 'mine', setEmpty: false, setWords: null, copied: false } }; }],
  [['MobileVocabulary'], { href: '#sysset' }, function (el) { return { to: 'MobileSetDetail', ctx: { set: el.getAttribute('data-name'), setKind: 'system', setEmpty: false, setWords: null, copied: false } }; }],
  [MOBILE, { sel: 'a[href^="/vocabulary/"]' }, function (el) { return vocabRoute(el.getAttribute('href'), true); }],

  /* ---- mobile ---- */
  [MOBILE, { href: '/dashboard' }, 'MobileDashboard'],
  [MOBILE, { href: '/practice' }, 'MobileLibrary'],
  [MOBILE, { href: '/vocabulary' }, 'MobileVocabulary'],
  [MOBILE, { href: '/progress' }, 'MobileProgress'],
  [MOBILE, { href: '#ask' }, function () { return document.querySelector('.ah-cb-m') ? null : 'MobileSpeaking'; }], /* opens the Aimi sheet */
  [MOBILE, { sel: '.mtop .ah-avatar', card: true }, 'MobileAccount'],
  [MOBILE, { t: AR('Mở menu', 'Open menu') }, 'MobileAccount'],
  [['MobileDashboard'], { t: X('Học tiếp', 'Continue', 'Keep going', 'Làm tiếp', 'Continue Learning') }, { to: 'MobileListening', ctx: { skill: 'listening', mode: 'exam' } }],
  [['MobileDashboard'], { t: X('Ôn', 'Review') }, 'MobileFlashcard'],
  [['MobileAuth'], { sel: 'button', t: X('Đăng nhập', 'Log in', 'Tạo tài khoản', 'Create account') }, { to: 'MobileDashboard', flash: 'Chào mừng bạn đến với AimHigh!||Welcome to AimHigh!' }],
  [['MobileAuth'], { t: /Google/ }, 'MobileDashboard'],
  [['MobileAuth'], { t: X('Quên mật khẩu?', 'Forgot password?') }, { to: 'Auth', ctx: { authView: 'forgot' } }],
  [['MobileAuth'], { t: AR('Quay lại', 'Back') }, 'Landing'],
  [['MobileLibrary'], { sel: 'article.ah-pcard, article.ah-pcard a', card: true }, function (el) { var c = el.closest('article'); return { to: 'MobileTestDetail', ctx: { skill: c.getAttribute('data-skill') || 'reading', mode: 'practice' } }; }],
  [['MobileTestDetail'], { t: AR('Về Luyện đề', 'Back to Practice') }, 'MobileLibrary'],
  [['MobileTestDetail'], { t: X('Bắt đầu luyện tập', 'Start Practice') }, function () { return { to: M_START[CXs()], ctx: { mode: 'practice' } }; }],
  [['MobileTestDetail'], { t: X('Bắt đầu thi thử', 'Start Exam Simulation') }, function () { return { to: M_START[CXs()], ctx: { mode: 'exam' } }; }],
  [['MobileListening'], { t: X('Nộp bài', 'Submit') }, { to: 'MobileResult', ctx: { skill: 'listening' } }],
  [['MobileWriting'], { t: X('Nộp bài', 'Submit') }, { to: 'MobileDashboard', flash: 'Đã nộp bài. Phản hồi sẽ sẵn sàng sau ít phút.||Submitted. Your feedback will be ready in a few minutes.' }],
  [['MobileResult'], { t: AR('Đóng', 'Close') }, 'MobileDashboard'],
  [['MobileResult'], { t: X('Làm lại', 'Practice again') }, 'MobileTestDetail'],
  [['MobileResult'], { t: X('Xem lại lỗi sai', 'Review mistakes') }, 'ReviewMistakes'],
  [['MobileVocabulary'], { t: X('Ôn ngay', 'Start Review') }, 'MobileFlashcard'],
  [['MobileVocabulary'], { sel: '.mfab' }, { to: 'MobileVocabulary', flash: 'Đã tạo bộ từ mới||New set created' }],
  [['MobileFlashcard'], { t: AR('Quên', 'Again', 'Khó', 'Hard', 'Nhớ', 'Good', 'Dễ', 'Easy') }, { to: 'MobileVocabulary', flash: 'Xong phiên ôn! +15 thẻ||Session done! +15 cards' }],
  [['MobileAccount'], { t: AR('Quay lại', 'Back') }, 'MobileDashboard'],
  [['ResultReading'], { sel: 'button.rr-rec' }, function (el) { return { to: 'TestDetail', ctx: { skill: el.getAttribute('data-skill') || 'reading', test: el.getAttribute('data-title') || '', mode: 'practice' } }; }],
  [MOBILE, { sel: '.ah-streakchip' }, function () { return cur() === 'MobileProgress' ? null : 'MobileProgress'; }],
  [['MobileProgress'], { sel: '.mp-hrow' }, function (el) { var sk = el.getAttribute('data-skill'), st = el.getAttribute('data-status'), md = el.getAttribute('data-mode'); if (st === 'in-progress') return { to: M_START[sk], ctx: { skill: sk, mode: md } }; if (st === 'completed' && (sk === 'reading' || sk === 'listening')) return { to: 'MobileResult', ctx: { skill: sk, mode: md, res: { title: el.getAttribute('data-title'), score: el.getAttribute('data-score'), time: el.getAttribute('data-time') } } }; if (st === 'completed' || st === 'feedback-ready') return resultFor(sk, md); return null; }],
  [['Landing'], { t: X('Về chúng mình', 'About us') }, { to: 'Landing', flash: 'AimHigh: luyện IELTS 4 kỹ năng miễn phí, nhỏ mà đều mỗi ngày.||AimHigh: free practice for all four IELTS skills, small and steady every day.' }],
  [['Landing'], { t: X('Liên hệ', 'Contact') }, { to: 'Landing', flash: 'Liên hệ: hello@aimhigh.vn · Zalo 0900 000 000||Contact: hello@aimhigh.vn' }],
  [['Landing'], { t: X('Điều khoản', 'Terms') }, { to: 'Landing', flash: 'Điều khoản sử dụng sẽ mở ở trang riêng khi ra mắt.||Terms of use open on their own page at launch.' }],
  [['Landing'], { t: X('Quyền riêng tư', 'Privacy') }, { to: 'Landing', flash: 'AimHigh không bán dữ liệu của bạn. Chi tiết tại trang Quyền riêng tư.||AimHigh never sells your data. Details on the Privacy page.' }],
  [['PracticeLibrary'], { t: X('Xem thêm bình luận', 'More comments', 'Load more comments', 'Show more comments') }, { to: 'PracticeLibrary', flash: 'Đã tải thêm 10 bình luận||Loaded 10 more comments' }],
  [['TestDetail'], { t: X('Xem thêm bình luận', 'More comments', 'Load more comments', 'Show more comments') }, { to: 'TestDetail', flash: 'Đã tải thêm 10 bình luận||Loaded 10 more comments' }],
  [['ReviewMistakes'], { t: X('Lưu câu này', 'Save this question', 'Save question') }, { to: 'ReviewMistakes', flash: 'Đã lưu câu hỏi vào mục Đã lưu||Question saved to Bookmarks' }],
  [['ReviewMistakes'], { t: /Lưu từ|Save word|Save “/ }, { to: 'ReviewMistakes', flash: 'Đã thêm “bitumen” vào bộ từ của bạn||“bitumen” added to your words' }],
  [['ArticleDetail'], { t: AR('Chia sẻ', 'Share') }, { to: 'ArticleDetail', flash: 'Đã sao chép link bài viết||Article link copied' }],
  [['Profile'], { t: X('Đổi ảnh', 'Change photo') }, { to: 'Profile', flash: 'Đã cập nhật ảnh đại diện||Profile photo updated' }],
  [['Profile'], { t: X('Huỷ', 'Cancel') }, { to: 'Profile', flash: 'Đã huỷ thay đổi||Changes discarded' }],
  [['ErrorStates'], { t: X('Thử kết nối lại', 'Reconnect') }, { to: 'ErrorStates', flash: 'Đã kết nối lại — bài làm vẫn được lưu||Done' }],
  [['ErrorStates'], { t: X('Thử lại', 'Try again') }, { to: 'ErrorStates', flash: 'Đã tải lại thành công||Done' }],
  [['ErrorStates'], { t: X('Cách cho phép', 'How to allow') }, { to: 'ErrorStates', flash: 'Mở cài đặt trình duyệt → Quyền riêng tư → Micro → cho phép AimHigh||Done' }],
  [['ErrorStates'], { t: X('Thử lại ngay', 'Retry now') }, { to: 'ErrorStates', flash: 'Đã đồng bộ bài làm||Done' }],
  [['ErrorStates'], { t: X('Chấm lại', 'Retry', 'Retry feedback') }, { to: 'ErrorStates', flash: 'Đang chấm lại — kết quả có trong vài phút||Done' }],
  [['AdminUsers', 'AdminAudit'], { t: X('Hệ thống', 'System') }, 'AdminDashboard'],
  [['SpeakingFeedback'], { t: AR('Phát', 'Play') }, { to: 'SpeakingFeedback', flash: 'Đang phát bản ghi của bạn||Playing your recording' }],
  [['SpeakingFeedback'], { t: AR('Lùi 5 giây', 'Back 5') }, { to: 'SpeakingFeedback', flash: 'Đã lùi 5 giây||Rewound 5 seconds' }],
  [['MobileReading'], { t: /5 \/ 13|Câu trước|Câu sau|Previous|Next/ }, { to: 'MobileReading', flash: 'Đã chuyển câu||Question changed' }],
  [['MobileSpeaking'], { t: AR('Dừng ghi âm', 'Stop recording') }, { to: 'MobileSpeaking', flash: 'Đã lưu bản ghi 0:47 — Aimi đang chấm||Recording saved — Aimi is scoring' }],
  [['MobileTestDetail'], { t: AR('Lưu đề', 'Save test') }, { to: 'MobileTestDetail', flash: 'Đã lưu đề vào mục Đã lưu||Test saved' }],
  [['MobileListening'], { t: /1 \/ 40/ }, { to: 'MobileListening', flash: 'Câu 1 / 40 · đã làm 0 câu||Question 1 / 40' }],
  [['MobileResult'], { t: AR('Chia sẻ', 'Share') }, { to: 'MobileResult', flash: 'Đã sao chép link kết quả||Result link copied' }],
  [['MobileVocabulary'], { t: AR('Tra từ', 'Look up') }, { to: 'MobileVocabulary', flash: 'Gõ từ cần tra ở ô tìm kiếm||Type a word to look up' }],
  [MOBILE, { t: AR('Thoát', 'Exit', 'Rời', 'Leave', 'Kết thúc', 'End') }, 'MobileDashboard']
];

/* ---------- AimHigh clickable prototype runtime ---------- */
document.documentElement.setAttribute('data-theme', 'student');
var START = 'Landing';
window.__PX_EXT = import.meta.env.VITE_OTHER_APP_URL || null; /* URL of the CMS; screens that live there open in a new tab */
var GROUPS = [
  ['Bắt đầu', 'Get started', ['Landing', 'Auth', 'Onboarding', 'Dashboard']],
  ['Luyện đề', 'Practice', ['PracticeLibrary', 'SkillReading', 'TestDetail', 'Search']],
  ['Làm bài', 'Taking a test', ['ReadingPractice', 'ReadingExam', 'ListeningPractice', 'ListeningExam', 'WritingPractice', 'WritingExam', 'SpeakingTest', 'QuestionTypes']],
  ['Kết quả', 'Results', ['ResultReading', 'ReviewMistakes', 'WritingFeedback', 'SpeakingFeedback']],
  ['Từ vựng & tiến bộ', 'Vocabulary & progress', ['VocabularyHome', 'VocabMySets', 'VocabLibrary', 'VocabSetDetail', 'VocabSetEditor', 'FlashcardSession', 'SessionComplete', 'Progress', 'History']],
  ['Học từ & game', 'Study modes & games', ['VocabLearn', 'VocabSpell', 'VocabTest', 'VocabGames', 'GameMatch', 'GameGravity', 'GameScramble', 'GameDuel', 'VocabLeaderboard', 'VocabRewards']],
  ['Tài khoản & nội dung', 'Account & content', ['Profile', 'Notifications', 'Bookmarks', 'BlogHome', 'ArticleDetail']],
  ['Mobile', 'Mobile', ['MobileAuth', 'MobileDashboard', 'MobileLibrary', 'MobileTestDetail', 'MobileReading', 'MobileListening', 'MobileWriting', 'MobileSpeaking', 'MobileResult', 'MobileVocabulary', 'MobileSetDetail', 'MobileSetEditor', 'MobileLearn', 'MobileSpell', 'MobileTest', 'MobileFlashcard', 'MobileGames', 'MobileMatch', 'MobileGravity', 'MobileScramble', 'MobileDuel', 'MobileLeaderboard', 'MobileRewards', 'MobileProgress', 'MobileAccount']],
  ['Trạng thái lỗi', 'Error states', ['ErrorStates']]
];
var NAMES = {
  Landing: ['Trang chủ (landing)', 'Landing'], Auth: ['Đăng nhập / Đăng ký', 'Log in / Sign up'], Onboarding: ['Thiết lập ban đầu (3 bước)', 'Onboarding (3 steps)'],
  Dashboard: ['Dashboard', 'Dashboard'], Profile: ['Hồ sơ & cài đặt', 'Profile & settings'], Notifications: ['Thông báo', 'Notifications'], Bookmarks: ['Đã lưu', 'Bookmarks'],
  PracticeLibrary: ['Thư viện luyện đề', 'Practice library'], SkillReading: ['Kỹ năng Reading', 'Reading skill'], TestDetail: ['Chi tiết đề · chọn chế độ', 'Test detail · mode'], Search: ['Tìm kiếm', 'Search'],
  ReadingPractice: ['Reading · Luyện tập', 'Reading · Practice'], ReadingExam: ['Reading · Thi thử', 'Reading · Exam'], ListeningPractice: ['Listening · Luyện tập', 'Listening · Practice'], ListeningExam: ['Listening · Thi thử', 'Listening · Exam'],
  WritingPractice: ['Writing · Luyện tập', 'Writing · Practice'], WritingExam: ['Writing · Thi thử', 'Writing · Exam'], SpeakingTest: ['Speaking · Part 1–3', 'Speaking · Parts 1–3'], QuestionTypes: ['Tất cả dạng câu hỏi', 'All question types'],
  ResultReading: ['Kết quả Reading / Listening', 'Reading / Listening result'], ReviewMistakes: ['Xem lại lỗi sai', 'Review mistakes'], WritingFeedback: ['Phản hồi Writing', 'Writing feedback'], SpeakingFeedback: ['Phản hồi Speaking', 'Speaking feedback'],
  VocabularyHome: ['Từ vựng', 'Vocabulary'], VocabSetDetail: ['Chi tiết bộ từ', 'Vocabulary set'], FlashcardSession: ['Ôn Flashcard', 'Flashcard session'], SessionComplete: ['Hoàn thành phiên', 'Session complete'],
  Progress: ['Tiến bộ', 'Progress'], History: ['Lịch sử', 'History'], BlogHome: ['Góc kiến thức', 'Knowledge Hub'], ArticleDetail: ['Bài viết', 'Article'],
  AdminDashboard: ['CMS · Tổng quan', 'CMS · Dashboard'], AdminPassages: ['CMS · Passage', 'CMS · Passages'], AdminQuestionBank: ['CMS · Ngân hàng câu hỏi', 'CMS · Question bank'], AdminQuestionEditor: ['CMS · Soạn câu hỏi', 'CMS · Question editor'],
  AdminExamBuilder: ['CMS · Tạo đề thi', 'CMS · Exam builder'], AdminVocabulary: ['CMS · Từ vựng', 'CMS · Vocabulary'], AdminBlogEditor: ['CMS · Soạn bài viết', 'CMS · Blog editor'], AdminCategories: ['CMS · Chuyên mục & thẻ', 'CMS · Categories & tags'],
  AdminMedia: ['CMS · Thư viện media', 'CMS · Media'], AdminUsers: ['CMS · Người dùng & vai trò', 'CMS · Users & roles'], AdminAudit: ['CMS · Nhật ký', 'CMS · Audit log'],
  TeacherQueue: ['Giáo viên · Bài chờ chấm', 'Teacher · Review queue'], TeacherReview: ['Giáo viên · Chấm bài', 'Teacher · Review'],
  MobileDashboard: ['Mobile · Dashboard', 'Mobile · Dashboard'], MobileReading: ['Mobile · Reading', 'Mobile · Reading'],
  MobileFlashcard: ['Mobile · Flashcard', 'Mobile · Flashcard'], MobileAuth: ['Mobile · Đăng nhập', 'Mobile · Log in'], MobileLibrary: ['Mobile · Luyện đề', 'Mobile · Practice'], MobileTestDetail: ['Mobile · Chi tiết đề', 'Mobile · Test detail'],
  MobileListening: ['Mobile · Listening', 'Mobile · Listening'], MobileWriting: ['Mobile · Writing', 'Mobile · Writing'], MobileResult: ['Mobile · Kết quả', 'Mobile · Result'], MobileVocabulary: ['Mobile · Từ vựng', 'Mobile · Vocabulary'], MobileProgress: ['Mobile · Tiến bộ', 'Mobile · Progress'], MobileAccount: ['Mobile · Tài khoản', 'Mobile · Account'],
  AdminArticles: ['CMS · Bài viết', 'CMS · Articles'], AdminSubmissions: ['CMS · Bài nộp Writing/Speaking', 'CMS · Submissions'], AdminLogin: ['CMS · Đăng nhập', 'CMS · Sign in'],
  VocabMySets: ['Bộ từ của tôi', 'My sets'], VocabLibrary: ['Thư viện AimHigh', 'AimHigh library'], VocabSetEditor: ['Tạo / sửa bộ từ', 'Set editor'], AdminVocabRanks: ['CMS · XP & xếp hạng', 'CMS · XP & ranks'],
  MobileSetEditor: ['Mobile · Tạo bộ từ', 'Mobile · Set editor'], MobileSpell: ['Mobile · Chính tả', 'Mobile · Spell'], MobileTest: ['Mobile · Kiểm tra', 'Mobile · Test'], MobileGravity: ['Mobile · Từ rơi', 'Mobile · Gravity'], MobileScramble: ['Mobile · Xếp chữ', 'Mobile · Scramble'], MobileDuel: ['Mobile · Đấu 1v1', 'Mobile · Duel'], MobileRewards: ['Mobile · Hạng & khung', 'Mobile · Ranks & frames'],
  VocabLearn: ['Học (Learn)', 'Learn mode'], VocabSpell: ['Chính tả (Spell)', 'Spell mode'], VocabTest: ['Kiểm tra (Test)', 'Test mode'], VocabGames: ['Game từ vựng', 'Vocabulary games'],
  GameMatch: ['Game · Ghép thẻ', 'Game · Match'], GameGravity: ['Game · Từ rơi', 'Game · Gravity'], GameScramble: ['Game · Xếp chữ', 'Game · Word scramble'], GameDuel: ['Game · Đấu nhanh 1v1', 'Game · Quick duel'],
  VocabLeaderboard: ['Bảng xếp hạng', 'Leaderboards'], VocabRewards: ['Hạng & khung', 'Ranks & frames'],
  MobileSetDetail: ['Mobile · Bộ từ', 'Mobile · Set'], MobileLearn: ['Mobile · Học', 'Mobile · Learn'], MobileGames: ['Mobile · Game', 'Mobile · Games'], MobileMatch: ['Mobile · Ghép thẻ', 'Mobile · Match'], MobileLeaderboard: ['Mobile · Xếp hạng', 'Mobile · Leaderboards'], AdminSystemSets: ['CMS · Bộ từ hệ thống', 'CMS · System sets'], MobileSpeaking: ['Mobile · Speaking', 'Mobile · Speaking'], ErrorStates: ['Trạng thái lỗi', 'Error states']
};

/* ---------- link rules ----------
   [scope ('*' or list of pages), matcher, target]
   matcher: {href:'/x'} exact href · {t:/regex/} on aria-label + text · {sel:'css'} element selector (+ optional t) */
var RULES = PX_RULES;

function lang() { try { return localStorage.getItem('ah-lang') === 'en' ? 'en' : 'vi'; } catch (e) { return 'vi'; } }
function cur() { var m = location.hash.match(/^#\/?(\w+)/); return m && PAGES[m[1]] ? m[1] : START; }
/* navigation context: which skill / mode / view the next screen should show, plus an optional toast */
window.__PX_CTX = (function () { try { return JSON.parse(sessionStorage.getItem('px-ctx') || '{}'); } catch (e) { return {}; } })();
var FLASH = null;
function go(n, ctx, flash) {
  if (!PAGES[n]) { if (window.__PX_EXT) { try { window.open(window.__PX_EXT + '#' + n, '_blank', 'noopener'); } catch (e) { } } return; } /* screen lives in the other app */
  if (ctx) { Object.keys(ctx).forEach(function (k) { window.__PX_CTX[k] = ctx[k]; }); try { sessionStorage.setItem('px-ctx', JSON.stringify(window.__PX_CTX)); } catch (e) { } }
  FLASH = flash || null;
  if (location.hash !== '#' + n) location.hash = n; else window.dispatchEvent(new Event('px-nav'));
}
window.__PX_GO = go;

var CAND = 'a,button,[role="button"],[role="link"],[role="tab"],[role="radio"],[role="option"],[data-px]';
function label(el) { return ((el.getAttribute('aria-label') || '') + ' | ' + (el.textContent || '')).replace(/\s+/g, ' ').trim(); }
function match(el, m, txt) {
  if (m.href && el.getAttribute('href') !== m.href) return false;
  if (m.sel && !el.matches(m.sel)) return false;
  if (m.t && !m.t.test(txt)) return false;
  if (m.not && m.not.test(txt)) return false;
  return true;
}
function linkify(root, page) {
  var els = root.querySelectorAll(CAND);
  var extra = [];
  RULES.forEach(function (r) { if (r[1].sel && r[1].card) extra.push(r[1].sel); });
  var all = Array.prototype.slice.call(els);
  if (extra.length) all = all.concat(Array.prototype.slice.call(root.querySelectorAll(extra.join(','))));
  all.forEach(function (el) {
    if (el.closest('.px-ui')) return;
    var txt = label(el); var hit = null;
    for (var pass = 0; pass < 2 && !hit; pass++) {
      for (var i = 0; i < RULES.length; i++) {
        var r = RULES[i]; var scoped = r[0] !== '*';
        if (pass === 0 ? !scoped : scoped) continue;
        if (scoped && r[0].indexOf(page) < 0) continue;
        if (match(el, r[1], txt)) { hit = r[2]; break; }
      }
    }
    if (typeof hit === 'function') hit = hit(el, txt);
    if (hit) {
      var o = typeof hit === 'string' ? { to: hit } : hit;
      el.setAttribute('data-go', o.to);
      if (o.ctx) el.setAttribute('data-ctx', JSON.stringify(o.ctx)); else el.removeAttribute('data-ctx');
      if (o.flash) el.setAttribute('data-flash', o.flash); else el.removeAttribute('data-flash');
    } else if (el.hasAttribute('data-go')) { el.removeAttribute('data-go'); el.removeAttribute('data-ctx'); el.removeAttribute('data-flash'); }
  });
}

var h = React.createElement;
function Toolbar(p) {
  var open = React.useState(false); var hint = React.useState(true);
  var L = lang(); var page = p.page;
  React.useEffect(function () { document.body.classList.toggle('px-hints', hint[0]); }, [hint[0]]);
  var hist = p.hist;
  return h('div', { className: 'px-ui' },
    open[0] ? h('div', { className: 'px-menu', role: 'dialog', 'aria-label': L === 'en' ? 'All screens' : 'Tất cả màn hình' },
      h('div', { className: 'px-menu-head' }, h('b', null, L === 'en' ? 'All screens' : 'Tất cả màn hình'), h('button', { className: 'px-x', onClick: function () { open[1](false); }, 'aria-label': 'Close' }, '×')),
      h('div', { className: 'px-menu-body' }, GROUPS.map(function (g) {
        return h('div', { key: g[0], className: 'px-grp' }, h('p', null, L === 'en' ? g[1] : g[0]),
          g[2].map(function (n) { return h('button', { key: n, className: 'px-item', 'aria-current': n === page ? 'page' : undefined, onClick: function () { open[1](false); go(n); } }, (NAMES[n] || [n, n])[L === 'en' ? 1 : 0]); }));
      }))) : null,
    h('div', { className: 'px-bar' },
      h('button', { className: 'px-btn', disabled: hist.length < 2, onClick: function () { history.back(); }, 'aria-label': L === 'en' ? 'Back' : 'Quay lại', title: L === 'en' ? 'Back' : 'Quay lại' }, '←'),
      h('button', { className: 'px-btn px-main', onClick: function () { open[1](!open[0]); } }, h('span', { className: 'px-dot' }), (NAMES[page] || [page, page])[L === 'en' ? 1 : 0], h('span', { className: 'px-caret' }, '▾')),
      h('button', { className: 'px-btn', 'aria-pressed': hint[0], onClick: function () { hint[1](!hint[0]); }, title: L === 'en' ? 'Highlight clickable areas' : 'Hiện chỗ bấm được' }, L === 'en' ? 'Hotspots' : 'Điểm bấm'),
      h('button', { className: 'px-btn', onClick: function () { go(START); }, title: 'Reset' }, '⟲')));
}

function App() {
  var st = React.useState(cur()); var page = st[0]; var nav = React.useState(0); var flash = React.useState(null);
  var hist = React.useRef([page]);
  var tick = React.useState(0);
  React.useEffect(function () {
    function on() { var n = cur(); hist.current.push(n); st[1](n); nav[1](function (x) { return x + 1; }); flash[1](FLASH); FLASH = null; window.scrollTo(0, 0); }
    window.addEventListener('hashchange', on); window.addEventListener('px-nav', on);
    return function () { window.removeEventListener('hashchange', on); window.removeEventListener('px-nav', on); };
  }, []);
  React.useLayoutEffect(function () {
    document.getElementById('page-css').textContent = PAGES[page].css;
    document.title = 'AimHigh · ' + (NAMES[page] || [page])[0];
  }, [page]);
  React.useEffect(function () {
    var root = document.getElementById('px-page'); if (!root) return;
    var t = null; function run() { t = null; linkify(root, page); }
    run(); var mo = new MutationObserver(function () { if (!t) t = setTimeout(run, 60); });
    mo.observe(root, { childList: true, subtree: true, characterData: true });
    function onLang() { tick[1](function (x) { return x + 1; }); }
    root.addEventListener('click', onLang);
    return function () { mo.disconnect(); root.removeEventListener('click', onLang); };
  }, [page, nav[0]]);
  React.useEffect(function () { if (!flash[0]) return; var t = setTimeout(function () { flash[1](null); }, 3800); return function () { clearTimeout(t); }; }, [flash[0], nav[0]]);
  var P = PAGES[page]; var mobile = P.w <= 480;
  var el = React.useMemo(function () { return P.r(); }, [page, nav[0]]);
  var content = h('div', { id: 'px-page', key: page + ':' + nav[0], className: 'px-page' }, el);
  return h(React.Fragment, null,
    mobile ? h('div', { className: 'px-phone-wrap' }, h('div', { className: 'px-phone' }, h('div', { className: 'px-phone-scroll' }, content))) : content,
    flash[0] ? h('div', { className: 'px-toast', role: 'status' }, h(A.LangProvider, null, h(A.Toast, { tone: 'success', title: (function (s) { var q = s.split('||'); return lang() === 'en' && q[1] ? q[1] : q[0]; })(flash[0]), onClose: function () { flash[1](null); } }))) : null,
    h(Toolbar, { page: page, hist: hist.current }));
}

/* click routing: capture phase so it wins over in-page handlers only for mapped elements */
document.addEventListener('click', function (e) {
  if (e.target.closest('.px-ui')) return;
  var el = e.target.closest('[data-go]');
  var inner = e.target.closest(CAND + ',input,textarea,select,label');
  if (el && inner && inner !== el && el.contains(inner) && !inner.hasAttribute('data-go')) el = null; /* a control inside a linked card keeps its own action */
  if (el) { e.preventDefault(); e.stopPropagation(); var t = el.getAttribute('data-go'), c = el.getAttribute('data-ctx'), f = el.getAttribute('data-flash'); setTimeout(function () { go(t, c ? JSON.parse(c) : null, f); }, 0); return; }
  var a = e.target.closest('a[href]');
  if (a) { var hr = a.getAttribute('href'); if (hr && (hr.charAt(0) === '/' || hr.charAt(0) === '#' || hr === '')) e.preventDefault(); }
  var hasH = false; for (var x = e.target, d = 0; x && d < 8 && !hasH; x = x.parentElement, d++) { var pk = Object.keys(x).find(function (k) { return k.indexOf('__reactProps') === 0; }); if (pk && x[pk] && x[pk].onClick) hasH = true; }
  if (!hasH && !e.target.closest(CAND + ',input,textarea,select,label,[contenteditable],.ah-cb,[draggable="true"]')) {
    document.body.classList.add('px-flash'); clearTimeout(window.__pxf); window.__pxf = setTimeout(function () { document.body.classList.remove('px-flash'); }, 900);
  }
}, true);
document.addEventListener('submit', function (e) { e.preventDefault(); }, true);
document.addEventListener('click', function (e) {
  var b = e.target.closest('button[aria-label^="Nghe "],button[aria-label^="Listen to "]'); if (!b || b.closest('[data-go]')) return;
  var w = b.getAttribute('aria-label').replace(/^(Nghe phát âm|Nghe|Listen to)\s*/, '') || (document.querySelector('h1,h2') || {}).textContent || '';
  try { if (window.speechSynthesis && w) { var u = new SpeechSynthesisUtterance(w); u.lang = 'en-GB'; speechSynthesis.cancel(); speechSynthesis.speak(u); } } catch (x) { }
  b.setAttribute('data-playing', 'true'); setTimeout(function () { b.removeAttribute('data-playing'); }, 900);
}, false);

window.__PX = { go: go, cur: cur, PAGES: PAGES, label: label };
ReactDOM.createRoot(document.getElementById('root')).render(h(App));


