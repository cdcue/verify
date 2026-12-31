// The dashboard's larger windows, the same tools as the app on the computer: certificates one by one, the message's text, papers
// read from photos, lists made to order, a change to many people, the activity's log. Loaded before dashboard.html's own script,
// whose helpers (el, t, call, sheet...) these functions use once it runs; DESK_T joins its texts.
const DESK_T = {
  ar: {
    ctT: 'الشواهد واحدة واحدة', ctD: 'حدّد من تريد، ثم اختر ما يُنجز لهم معاً.', ctAll: 'الكل', ctTodo: 'دون شهادة', ctSend: 'لم تُرسل بعد', ctSent: 'أُرسلت', ctFail: 'تعذر إرسالها',
    ctPicked: n => n + ' محدد', ctPickAll: 'تحديد كل المعروضين', ctIssue: 'إصدار', ctMail: 'إرسال بالبريد', ctPdf: 'ملف PDF واحد', ctZip: 'ملف ZIP', ctRedo: 'إعادة الإنشاء', ctType: 'تغيير النوع',
    ctNo: 'لم تصدر بعد', ctMore: n => 'عرض البقية (' + n + ')', ctNone: 'لا أحد هنا.', ctMailAsk: n => 'إرسال ' + n + ' شهادة بالبريد؟', ctTypeT: n => 'نوع شهادة ' + n + ' مشاركاً', ctTypeD: 'من صدرت شهادته يبقى كما هو.',
    ctTold: n => 'إخبار ' + n + ' ممن استلموا شهاداتهم بأنها صُححت؟ تصلهم رسالة فيها الرابط نفسه.', ctTell: 'إخبارهم', ctToldOk: n => 'وُضعت ' + n + ' رسالة في طابور الإرسال',
    stStop: 'إيقاف الإرسال', stSure: n => 'إيقاف الرسائل المنتظرة؟ ما خرج منها لا يُسترجع، والباقي (' + n + ') يمكن إرساله لاحقاً.', stDone: n => 'أُوقفت ' + n + ' رسالة',
    mxB: 'نص الرسالة', mxT: 'نص رسالة هذا النشاط', mxD: 'أبقِ ما بين القوسين {} كما هو: يُكتب مكانه اسم كل شخص ورابطه.', mxSaved: 'النصوص المحفوظة', mxPick: '— اختر نصاً محفوظاً —', mxStd: 'إرجاع النص الأصلي',
    mxKeep: 'حفظه باسم', mxName: 'اسم النص؟', mxOk: 'حُفظ نص الرسالة', mxDel: 'حذف المحفوظ', mxDelAsk: n => 'حذف «' + n + '» من المحفوظات؟', mxBig: 'المحفوظات كثيرة: احذف بعضها أولاً', kept: 'حُفظ', mxEmpty: 'اكتب نص الرسالة',
    ppT: 'قراءة البطاقات المسلَّمة', ppD: 'صوّر البطاقات (عدة بطاقات في الصورة الواحدة) أو امسحها في ملف PDF. تُقرأ الرموز هنا، ولا تُرسل الصور إلى أي مكان.', ppFiles: 'الصور أو ملف PDF', ppRun: n => 'قراءة الصفحة ' + n + '…',
    ppRead: (n, p) => 'قُرئت ' + n + ' بطاقة من ' + p + ' صفحة', ppNew: n => 'منها ' + n + ' لأشخاص غير مسجلين بعد', ppOther: n => n + ' رمزاً ليس من بطاقات هذا النشاط', ppBad: f => 'تعذر فتح: ' + f, ppNone: 'لم يُقرأ أي رمز: صوّر الورقة كاملة بإضاءة جيدة.',
    ppSess: 'الحصة', ppMark: n => 'تسجيل الحضور (' + n + ')', sgT: 'قراءة لائحة التوقيع', sgD: 'صوّر كل صفحة كاملة، أو امسحها في ملف PDF. تراجع القراءة قبل تسجيل أي شيء.',
    sgRev: 'المحددون يُسجَّلون حاضرين. انظر صورة الخانة عند الشك.', sgYes: 'موقّعة', sgMaybe: 'غير متأكدة', sgNo: 'فارغة', sgDone: 'مسجل من قبل', sgLost: n => 'لم يُقرأ سطرهم (' + n + '): حدّد من وقّع منهم', sgSign: 'التوقيع',
    bkT: n => 'تعديل المعروضين (' + n + ')', bkD: 'يشمل من يظهرون الآن في اللائحة بعد البحث والتصفية.', bkHere: 'تسجيلهم حاضرين', bkAway: 'إلغاء حضورهم', bkAwayAsk: n => 'إلغاء حضور ' + n + ' شخصاً؟ الشواهد الصادرة لا تتغير.', bkDone: 'تم التعديل', bkType: 'نوع الشهادة',
    lsT: 'لائحة على المقاس', lsD: 'اختر الأعمدة ورتّبها، ثم اطبع اللائحة أو حمّلها.', lsTitle: 'عنوان اللائحة', lsWho: 'من يظهر', lsSort: 'الترتيب', lsBlank: 'أسطر فارغة في الآخر', lsCols: 'الأعمدة', lsUp: 'أعلى', lsDown: 'أسفل', lsNone: 'اختر عموداً واحداً على الأقل',
    lsPick: '— اختر لائحة محفوظة —', lsSaved: 'اللوائح المحفوظة', lsName: 'اسم اللائحة؟', lsKind: x => 'شهادة ' + x, lsWhos: {all: 'الكل', present: 'الحاضرون', absent: 'غير الحاضرين', issued: 'لهم شهادة', noissue: 'حاضرون دون شهادة'},
    lsHeads: {no: 'ر.ت', name: 'الاسم الكامل', name_ar: 'الاسم بالعربية', name_lat: 'الاسم باللاتينية', ticket: 'رقم البطاقة', cert_type: 'نوع الشهادة', mention: 'الميزة/النتيجة', email: 'البريد', phone: 'الهاتف', present: 'حاضر', attended: 'الحصص المحضورة',
      serial: 'رقم الشهادة', verify_code: 'رمز التحقق', link: 'رابط التحميل', verify_link: 'رابط التحقق', sign: 'التوقيع', sign_each: 'توقيع كل حصة', notes: 'ملاحظات', yes: 'نعم', no_: 'لا', title: 'لائحة المشاركين'},
    lgT: 'سجل العمليات', lgD: 'ما تم على هذا النشاط من هذه اللوحة، الأحدث أولاً.', unX: 'من لم تصلهم (Excel)', unHeads: ['الاسم', 'رقم الشهادة', 'رمز التحقق', 'البريد', 'الهاتف', 'السبب', 'رابط الشهادة', 'رابط التحقق'],
    unNo: 'لا يوجد بريد', unYet: 'لم يُرسل بعد', unFail: 'تعذر الإرسال', unBack: 'لم تصل الرسالة', dcT: 'نسخ تصميم نشاط آخر', dcD: 'يُنسخ الملف وأماكن الكتابة، ويبقى الأصل كما هو.', dcGo: 'نسخ التصميم', dcNone: 'لا تصميم جاهزاً في نشاط آخر.', dcOver: 'استبدال التصميم الحالي بالمنسوخ؟',
    dsPdf: 'نموذج PDF', dsDel: 'حذف التصميم', dsDelAsk: 'حذف تصميم هذا النوع؟ الشواهد الصادرة لا تتغير.', dsState: 'التصميم', dsReady: 'جاهز', dsMiss: 'ناقص',
    lgAdd: 'إضافة شعار (PNG أو JPG)', lgSwap: 'تغيير الشعار', lgOff: 'إزالة الشعار', lgHint: 'يظهر الشعار على البطاقات واللوائح والتقارير المطبوعة.', lgBig: 'الصورة كبيرة جداً', stDigits: 'عدد أرقام الشهادة', stKeep: 'حذف بيانات الاتصال بعد (شهور، 0 = لا تُحذف)',
  },
  fr: {
    ctT: 'Attestations une par une', ctD: 'Cochez des personnes, puis choisissez ce qu’il faut faire pour elles.', ctAll: 'Toutes', ctTodo: 'Sans attestation', ctSend: 'Pas encore envoyées', ctSent: 'Envoyées', ctFail: 'Envoi échoué',
    ctPicked: n => n + ' sélectionné(s)', ctPickAll: 'Tout sélectionner', ctIssue: 'Émettre', ctMail: 'Envoyer par e-mail', ctPdf: 'Un seul PDF', ctZip: 'Fichier ZIP', ctRedo: 'Refaire', ctType: 'Changer le type',
    ctNo: 'Pas encore émise', ctMore: n => 'Afficher la suite (' + n + ')', ctNone: 'Personne ici.', ctMailAsk: n => 'Envoyer ' + n + ' attestation(s) par e-mail ?', ctTypeT: n => 'Type d’attestation de ' + n + ' participant(s)', ctTypeD: 'Une attestation déjà émise ne change pas.',
    ctTold: n => 'Prévenir ' + n + ' personne(s) que leur attestation a été corrigée ? Elles reçoivent un message avec le même lien.', ctTell: 'Les prévenir', ctToldOk: n => n + ' message(s) en file d’attente',
    stStop: 'Arrêter l’envoi', stSure: n => 'Arrêter les messages en attente ? Ceux déjà partis ne reviennent pas ; les autres (' + n + ') pourront partir plus tard.', stDone: n => n + ' message(s) arrêté(s)',
    mxB: 'Texte du message', mxT: 'Texte du message de cette activité', mxD: 'Gardez les mots entre accolades {} : ils deviennent le nom et le lien de chacun.', mxSaved: 'Textes enregistrés', mxPick: '— Choisir un texte enregistré —', mxStd: 'Revenir au texte d’origine',
    mxKeep: 'Enregistrer sous un nom', mxName: 'Nom du texte ?', mxOk: 'Texte du message enregistré', mxDel: 'Supprimer l’enregistré', mxDelAsk: n => 'Supprimer « ' + n + ' » ?', mxBig: 'Trop de textes enregistrés : supprimez-en d’abord', kept: 'Enregistré', mxEmpty: 'Écrivez le texte du message',
    ppT: 'Lire les cartes rendues', ppD: 'Photographiez les cartes (plusieurs par photo) ou numérisez-les en PDF. Les codes sont lus ici : les images ne sont envoyées nulle part.', ppFiles: 'Photos ou PDF', ppRun: n => 'Lecture de la page ' + n + '…',
    ppRead: (n, p) => n + ' carte(s) lue(s) sur ' + p + ' page(s)', ppNew: n => 'dont ' + n + ' sans inscription pour l’instant', ppOther: n => n + ' code(s) d’une autre activité', ppBad: f => 'Impossible d’ouvrir : ' + f, ppNone: 'Aucun code lu : photographiez la feuille entière, bien éclairée.',
    ppSess: 'Séance', ppMark: n => 'Confirmer la présence (' + n + ')', sgT: 'Lire la feuille d’émargement', sgD: 'Photographiez chaque page en entier, ou numérisez-la en PDF. Vous vérifiez la lecture avant tout enregistrement.',
    sgRev: 'Les cases cochées seront notées présentes. En cas de doute, regardez l’image.', sgYes: 'Signée', sgMaybe: 'Incertaine', sgNo: 'Vide', sgDone: 'Déjà enregistré', sgLost: n => 'Lignes non lues (' + n + ') : cochez ceux qui ont signé', sgSign: 'Signature',
    bkT: n => 'Modifier les personnes affichées (' + n + ')', bkD: 'Concerne les personnes visibles dans la liste, après recherche et filtre.', bkHere: 'Les noter présentes', bkAway: 'Annuler leur présence', bkAwayAsk: n => 'Annuler la présence de ' + n + ' personne(s) ? Les attestations émises ne changent pas.', bkDone: 'Modification faite', bkType: 'Type d’attestation',
    lsT: 'Liste sur mesure', lsD: 'Choisissez et ordonnez les colonnes, puis imprimez ou téléchargez.', lsTitle: 'Titre de la liste', lsWho: 'Qui y figure', lsSort: 'Ordre', lsBlank: 'Lignes vides à la fin', lsCols: 'Colonnes', lsUp: 'Monter', lsDown: 'Descendre', lsNone: 'Choisissez au moins une colonne',
    lsPick: '— Choisir une liste enregistrée —', lsSaved: 'Listes enregistrées', lsName: 'Nom de la liste ?', lsKind: x => 'Attestation ' + x, lsWhos: {all: 'Tous', present: 'Présents', absent: 'Absents', issued: 'Avec attestation', noissue: 'Présents sans attestation'},
    lsHeads: {no: 'N°', name: 'Nom complet', name_ar: 'Nom en arabe', name_lat: 'Nom en latin', ticket: 'Ticket', cert_type: 'Type d’attestation', mention: 'Mention/Résultat', email: 'E-mail', phone: 'Téléphone', present: 'Présent', attended: 'Séances suivies',
      serial: 'N° d’attestation', verify_code: 'Code de vérification', link: 'Lien de téléchargement', verify_link: 'Lien de vérification', sign: 'Signature', sign_each: 'Signature par séance', notes: 'Remarques', yes: 'Oui', no_: 'Non', title: 'Liste des participants'},
    lgT: 'Journal des opérations', lgD: 'Ce qui a été fait sur cette activité depuis ce tableau de bord, le plus récent d’abord.', unX: 'Non reçues (Excel)', unHeads: ['Nom', 'N° d’attestation', 'Code de vérification', 'E-mail', 'Téléphone', 'Raison', 'Lien de l’attestation', 'Lien de vérification'],
    unNo: 'Pas d’e-mail', unYet: 'Pas encore envoyée', unFail: 'Envoi échoué', unBack: 'E-mail revenu', dcT: 'Copier le modèle d’une autre activité', dcD: 'Le fichier et la place des textes sont copiés ; l’original ne change pas.', dcGo: 'Copier le modèle', dcNone: 'Aucun modèle prêt dans une autre activité.', dcOver: 'Remplacer le modèle actuel par la copie ?',
    dsPdf: 'Exemple PDF', dsDel: 'Supprimer le modèle', dsDelAsk: 'Supprimer le modèle de ce type ? Les attestations émises ne changent pas.', dsState: 'Modèle', dsReady: 'Prêt', dsMiss: 'Manquant',
    lgAdd: 'Ajouter un logo (PNG ou JPG)', lgSwap: 'Changer le logo', lgOff: 'Retirer le logo', lgHint: 'Le logo figure sur les cartes, les listes et les rapports imprimés.', lgBig: 'Image trop lourde', stDigits: 'Chiffres du numéro d’attestation', stKeep: 'Effacer les coordonnées après (mois, 0 = jamais)',
  },
  en: {
    ctT: 'Certificates one by one', ctD: 'Tick the people you want, then choose what to do for them.', ctAll: 'All', ctTodo: 'Without certificate', ctSend: 'Not sent yet', ctSent: 'Sent', ctFail: 'Sending failed',
    ctPicked: n => n + ' selected', ctPickAll: 'Select everyone shown', ctIssue: 'Issue', ctMail: 'Send by email', ctPdf: 'One PDF', ctZip: 'ZIP file', ctRedo: 'Make again', ctType: 'Change the type',
    ctNo: 'Not issued yet', ctMore: n => 'Show the rest (' + n + ')', ctNone: 'Nobody here.', ctMailAsk: n => 'Email ' + n + ' certificate(s)?', ctTypeT: n => 'Certificate type of ' + n + ' participant(s)', ctTypeD: 'A certificate already issued does not change.',
    ctTold: n => 'Tell ' + n + ' people that their certificate was corrected? They get a message with the same link.', ctTell: 'Tell them', ctToldOk: n => n + ' message(s) queued',
    stStop: 'Stop sending', stSure: n => 'Stop the waiting messages? Those already gone cannot be recalled; the others (' + n + ') can be sent later.', stDone: n => n + ' message(s) stopped',
    mxB: 'Message text', mxT: 'This activity’s message text', mxD: 'Keep the words between braces {}: they become each person’s name and link.', mxSaved: 'Saved texts', mxPick: '— Choose a saved text —', mxStd: 'Back to the original text',
    mxKeep: 'Save under a name', mxName: 'Name of the text?', mxOk: 'Message text saved', mxDel: 'Delete the saved one', mxDelAsk: n => 'Delete “' + n + '”?', mxBig: 'Too many saved: delete some first', kept: 'Saved', mxEmpty: 'Write the message text',
    ppT: 'Read returned cards', ppD: 'Photograph the cards (several in one photo) or scan them to a PDF. The codes are read here: the pictures are not sent anywhere.', ppFiles: 'Photos or a PDF', ppRun: n => 'Reading page ' + n + '…',
    ppRead: (n, p) => n + ' card(s) read from ' + p + ' page(s)', ppNew: n => n + ' of them not registered yet', ppOther: n => n + ' code(s) from another activity', ppBad: f => 'Could not open: ' + f, ppNone: 'No code read: photograph the whole sheet in good light.',
    ppSess: 'Session', ppMark: n => 'Confirm attendance (' + n + ')', sgT: 'Read the signed sheet', sgD: 'Photograph each whole page, or scan it to a PDF. You check the reading before anything is saved.',
    sgRev: 'Ticked boxes will be marked present. When in doubt, look at the picture.', sgYes: 'Signed', sgMaybe: 'Not sure', sgNo: 'Empty', sgDone: 'Already recorded', sgLost: n => 'Rows not read (' + n + '): tick those who signed', sgSign: 'Signature',
    bkT: n => 'Change the people shown (' + n + ')', bkD: 'Applies to the people in the list now, after search and filter.', bkHere: 'Mark them present', bkAway: 'Cancel their attendance', bkAwayAsk: n => 'Cancel the attendance of ' + n + ' people? Issued certificates do not change.', bkDone: 'Changed', bkType: 'Certificate type',
    lsT: 'Custom list', lsD: 'Choose and order the columns, then print or download the list.', lsTitle: 'List title', lsWho: 'Who is on it', lsSort: 'Order', lsBlank: 'Blank rows at the end', lsCols: 'Columns', lsUp: 'Up', lsDown: 'Down', lsNone: 'Choose at least one column',
    lsPick: '— Choose a saved list —', lsSaved: 'Saved lists', lsName: 'Name of the list?', lsKind: x => 'Certificate ' + x, lsWhos: {all: 'Everyone', present: 'Present', absent: 'Absent', issued: 'With a certificate', noissue: 'Present without certificate'},
    lsHeads: {no: 'No.', name: 'Full name', name_ar: 'Name in Arabic', name_lat: 'Name in Latin', ticket: 'Ticket', cert_type: 'Certificate type', mention: 'Mention/Result', email: 'Email', phone: 'Phone', present: 'Present', attended: 'Sessions attended',
      serial: 'Certificate no.', verify_code: 'Verification code', link: 'Download link', verify_link: 'Verification link', sign: 'Signature', sign_each: 'Signature per session', notes: 'Notes', yes: 'Yes', no_: 'No', title: 'List of participants'},
    lgT: 'Activity log', lgD: 'What was done to this activity from this dashboard, the latest first.', unX: 'Not received (Excel)', unHeads: ['Name', 'Certificate no.', 'Verification code', 'Email', 'Phone', 'Reason', 'Certificate link', 'Verification link'],
    unNo: 'No email', unYet: 'Not sent yet', unFail: 'Sending failed', unBack: 'Bounced', dcT: 'Copy another activity’s design', dcD: 'The file and the places of the texts are copied; the original does not change.', dcGo: 'Copy the design', dcNone: 'No ready design in another activity.', dcOver: 'Replace the current design with the copy?',
    dsPdf: 'Sample PDF', dsDel: 'Delete the design', dsDelAsk: 'Delete this type’s design? Issued certificates do not change.', dsState: 'Design', dsReady: 'Ready', dsMiss: 'Missing',
    lgAdd: 'Add a logo (PNG or JPG)', lgSwap: 'Change the logo', lgOff: 'Remove the logo', lgHint: 'The logo appears on printed cards, lists and reports.', lgBig: 'The picture is too large', stDigits: 'Digits in a certificate number', stKeep: 'Erase contact details after (months, 0 = never)',
  },
};

const savePdf = (bytes, name) => {
  const url = URL.createObjectURL(new Blob([bytes], {type: 'application/pdf'}));
  el('a', {href: url, download: name}).click();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
};
const verifyUrl = (a, p) => { const v = ((a.choices || {}).issue || {}).verify_url; return p.serial && v ? v + '?s=' + p.serial + (p.code ? '&k=' + p.code : '') : ''; };
const inWindow = (title, hint, ...body) => {  // a window with its title and a way out; returns its closer
  let close;
  close = sheet(el('div', {className: 'form'}, el('div', {}, el('h2', {textContent: title}), hint ? el('p', {className: 'hint', textContent: hint}) : null), ...body,
    el('div', {className: 'bar'}, btn(t('close'), () => close(), 'ghost'))));
  return close;
};

// ---------- issuing: for everyone waiting (webIssue) or for the people picked ----------
async function designsOf(a, types) {  // {type: its design ready to draw, or null when its file or the name's place is missing}
  const out = {};
  for (const ty of types) {
    const r = await withPictures(await call('designget', {id: a.id, type: ty}).catch(() => ({})));
    out[ty] = r.status === 'ok' && r.file && ['name', 'name_ar', 'name_lat'].some(k => r.layout && r.layout[k]) ? {bytes: unb64(r.file), layout: r.layout} : null;
  }
  return out;
}

async function issueAll(a, ps, designs, step) {  // one after the other; step(i, n) before each. Returns [issued, failed]
  if (a.approve && a.approval === 'asked') await call('approve', {id: a.id, op: 'ok'}).catch(() => 0);  // an administrator issuing them is the answer
  const guard = e => { e.preventDefault(); e.returnValue = t('wbLeave'); };
  let ok = 0, bad = 0;
  addEventListener('beforeunload', guard);
  for (const [i, p] of ps.entries()) {
    step(i, ps.length);
    try { await issueOne(a, p, designs[p.type || a.cert_type]); ok++; } catch (e) { bad++; console.log('issue', p.uid, e); }
  }
  removeEventListener('beforeunload', guard);
  return [ok, bad];
}

async function redrawAll(a, ps) {  // issued certificates drawn again; then, if wanted, those who have theirs already are told
  const done = [];
  for (const [i, p] of ps.entries()) {
    toast(t('wbRun')(i + 1, ps.length));
    if (await redrawCert(a, p).catch(() => 'fail') === 'ok') done.push(p);
  }
  toast(t('wbDone')(done.length, ps.length - done.length));
  const tell = done.filter(p => Number(p.emailed) === 1 && reaches(p.email));
  if (!tell.length || !await ask(t('ctTold')(tell.length), {ok: t('ctTell')})) return;
  const r = await call('mailqueue', {id: a.id, uids: tell.map(p => p.uid), fix: true}).catch(() => ({}));
  toast(r.status === 'ok' ? t('ctToldOk')(r.queued) : t(r.status === 'rules' ? 'wbRules' : 'reqFail'));
}

async function setTypes(a, ps, type) {  // another certificate type for people without a certificate yet
  for (let i = 0; i < ps.length; i += 400) {
    if ((await call('importrows', {id: a.id, rows: ps.slice(i, i + 400).map(p => ({id: p.pid, type}))}).catch(() => ({}))).status !== 'ok') return false;
  }
  return true;
}

function certTable(a, people, {isPresent, back, reload}) {
  const sent = p => Number(p.emailed) === 1, valid = p => p.serial && p.link && !p.revoked;
  const can1 = {issue: p => isPresent(p) && !valid(p) && !p.revoked && !held(a),
    mail: p => valid(p) && !sent(p) && reaches(p.email) && !(p.mail && ['pending', 'bounced'].includes(p.mail.status)), file: valid, type: p => !p.serial && !!p.pid};
  const keep = {ctAll: () => true, ctTodo: p => isPresent(p) && !p.serial, ctSend: can1.mail, ctSent: p => sent(p) && !p.revoked, ctFail: p => back(p) && !sent(p)};
  const all = people.filter(p => p.uid && (isPresent(p) || p.serial)).sort((x, y) => byNum('serial')(x, y) || pname(x).localeCompare(pname(y), 'ar'));
  const picked = new Set(), tb = el('tbody'), tools = el('div', {className: 'bar', style: 'margin:10px 0'}), rest = el('div');
  const which = select(Object.keys(keep).map(k => [k, t(k) + ' (' + all.filter(keep[k]).length + ')']), 'ctAll'), q = el('input', {type: 'search', placeholder: t('pSearch'), ariaLabel: t('pSearch')});
  which.setAttribute('aria-label', t('ctT'));
  const every = el('input', {type: 'checkbox', ariaLabel: t('ctPickAll')});
  let shown = [], upTo = 50;

  async function run(what, ps) {
    if (what === 'issue') {
      const designs = await designsOf(a, [...new Set(ps.map(p => p.type || a.cert_type))]);
      const missing = Object.keys(designs).filter(x => !designs[x]), go = ps.filter(p => designs[p.type || a.cert_type]);
      if (!((a.choices || {}).issue || {}).verify_url) return toast(t('wbRules'));
      if (!go.length) return toast(t('wbNoDesign')(missing[0]));
      if (go.length > 1 && !await ask(t('wbSure')(go.length), {ok: t('sgIssue')})) return;
      toast(t('wbDone')(...await issueAll(a, go, designs, (i, n) => toast(t('wbRun')(i + 1, n)))));
    } else if (what === 'mail') {
      if (!await ask(t('ctMailAsk')(ps.length), {ok: t('ctMail')})) return;
      const r = await call('mailqueue', {id: a.id, uids: ps.map(p => p.uid)}).catch(() => ({}));
      toast(r.status === 'ok' ? t('mqOk')(r.queued) : t(r.status === 'rules' ? 'wbRules' : 'reqFail'));
      if (r.status !== 'ok') return;
    } else if (what === 'redo') {
      if (!await ask(t('refreshAsk')(ps.length), {ok: t('refreshB')})) return;
      await redrawAll(a, ps);
    } else if (what === 'pdf') return allCertificates(a, ps);
    else if (what === 'zip') {
      toast(t('zipRun'));
      const r = await call('certzip', {id: a.id, uids: ps.map(p => p.uid)}).catch(() => ({}));
      if (r.status === 'ok') open(r.url, '_blank', 'noopener'); else toast(t(r.status === 'none' ? 'allNone' : 'reqFail'));
      return;
    } else return typeSheet(a, ps, reload);
    reload();
  }
  const press = (what, rule, label, cls) => {  // a button for the picked people it applies to
    const ps = all.filter(p => picked.has(p.uid) && can1[rule](p));
    return ps.length ? btn(t(label) + ' (' + ps.length + ')', async e => { const b = e.currentTarget; b.disabled = true; await run(what, ps); b.disabled = false; }, cls) : null;
  };
  function drawTools() {
    every.checked = shown.length > 0 && shown.every(p => picked.has(p.uid));
    tools.replaceChildren(el('span', {className: 'muted', ariaLive: 'polite', textContent: t('ctPicked')(picked.size)}), press('issue', 'issue', 'ctIssue'), press('mail', 'mail', 'ctMail'),
      press('pdf', 'file', 'ctPdf', 'sec'), press('zip', 'file', 'ctZip', 'sec'), press('redo', 'file', 'ctRedo', 'ghost'), a.types.length > 1 ? press('type', 'type', 'ctType', 'ghost') : null);
  }
  const row = p => {
    const box = el('input', {type: 'checkbox', checked: picked.has(p.uid), ariaLabel: pname(p), onchange: () => { picked[box.checked ? 'add' : 'delete'](p.uid); drawTools(); }});
    const one = can1.issue(p) ? ['issue', 'ctIssue'] : can1.mail(p) ? ['mail', 'ctMail'] : null, st = p.mail && p.mail.status;
    return el('tr', {}, el('td', {}, box), el('td', {className: 'c-name'}, el('b', {dir: 'auto', style: 'font-weight:600', textContent: pname(p)}), el('div', {className: 'muted', dir: 'auto', style: 'font-size:12px', textContent: p.type || a.cert_type})),
      el('td', {dataset: {l: t('cert')}}, p.serial ? el('a', {className: 'ltr', href: /^https:\/\//.test(p.link) ? p.link : null, target: '_blank', rel: 'noopener', textContent: p.serial}) : el('span', {className: 'muted', textContent: t('ctNo')}),
        p.revoked ? [' ', el('span', {className: 'badge err', textContent: t('revoked')})] : null),
      el('td', {dataset: {l: t('email')}}, st || sent(p) ? el('span', {className: 'badge ' + (sent(p) && !back(p) ? 'ok' : back(p) ? 'err' : st === 'pending' ? 'warn' : ''), title: (p.mail && p.mail.error) || null,
        textContent: t(back(p) ? st === 'error' ? 'mErr' : 'mBack' : st === 'pending' ? 'mPending' : sent(p) ? 'mSent' : 'mStopped')}) : el('span', {className: 'muted', textContent: '—'})),
      el('td', {className: 'c-edit'}, one ? btn(t(one[1]), async e => { const b = e.currentTarget; b.disabled = true; await run(one[0], [p]); b.disabled = false; }, 'sec') : null));
  };
  function draw() {
    const s = q.value.trim().toLowerCase();
    shown = all.filter(p => keep[which.value](p) && (!s || [pname(p), p.name_ar, p.name_lat, p.serial, p.email].join(' ').toLowerCase().includes(s)));
    tb.replaceChildren(...shown.slice(0, upTo).map(row));
    rest.replaceChildren(shown.length ? shown.length > upTo ? btn(t('ctMore')(shown.length - upTo), () => { upTo = Infinity; draw(); }, 'sec') : null : el('p', {className: 'empty', textContent: t('ctNone')}));
    drawTools();
  }
  every.onchange = () => { shown.forEach(p => picked[every.checked ? 'add' : 'delete'](p.uid)); draw(); };
  [which, q].forEach(x => x.addEventListener('input', draw));
  draw();
  return el('div', {className: 'card', id: 'certTable'}, el('h2', {className: 'ch'}, ic('award'), t('ctT')), el('p', {className: 'muted', style: 'margin-top:0', textContent: t('ctD')}),
    el('div', {className: 'tools'}, q, which), el('label', {className: 'row', style: 'gap:8px'}, every, t('ctPickAll')), tools, el('div', {className: 'tablewrap'}, el('table', {className: 'cards'}, tb)), rest);
}

function typeSheet(a, ps, done) {
  const type = select(a.types.map(x => [x, x]), a.cert_type), close = inWindow(t('ctTypeT')(ps.length), t('ctTypeD'), labelled(t('bkType'), type),
    btn(t('saveRow'), async e => {
      const b = e.currentTarget;
      b.disabled = true;
      const ok = await setTypes(a, ps, type.value);
      toast(t(ok ? 'bkDone' : 'saveFail'));
      b.disabled = false;
      if (ok) { close(); done(); }
    }));
}

function undeliveredXlsx(a, live) {  // the certificates that did not reach their owner by email, and why (as the app's)
  const why = p => !p.email || !reaches(p.email) ? t('unNo') : p.mail && ['error', 'bounced'].includes(p.mail.status) ? t(p.mail.status === 'error' ? 'unFail' : 'unBack') + ': ' + (t('mailWhys')[mailWhy(p)] || mailWhy(p)) : t('unYet');
  const rows = live.filter(p => Number(p.emailed) !== 1 && !(p.mail && p.mail.status === 'pending')).sort(byNum('serial'));
  if (!rows.length) return toast(t('allNone'));
  lib('xlsx').then(() => saveXlsx('undelivered-' + a.id + '.xlsx', [[t('unBack').slice(0, 31), [t('unHeads'), ...rows.map(p => [certValues(a, p).name, p.serial, p.code || '', p.email || '', p.phone || '', why(p), p.link || '', verifyUrl(a, p)])]]])).catch(() => toast(t('reqFail')));
}

// ---------- texts and lists kept by name ----------
function keptBar(kind, list, words, read, use) {  // choose one, delete it, keep what is written under a name
  const pick = el('select', {ariaLabel: words.title}), del = btn(t('mxDel'), null, 'ghost danger'), box = el('div', {className: 'bar'}, el('span', {style: 'flex:1 1 220px'}, pick), del);
  const draw = v => {
    pick.replaceChildren(el('option', {value: '', textContent: words.pick}), ...list.map(x => el('option', {textContent: x.name, value: x.name})));
    pick.value = v || '';
    del.hidden = !pick.value;
    box.hidden = !list.length;
  };
  const send = async (op, name, value) => {
    const r = await call('templates', {kind, op, name, value}).catch(() => ({}));
    if (r.status !== 'ok') return toast(t(r.status === 'big' ? 'mxBig' : 'saveFail'));
    list = r.templates;
    draw(op === 'save' ? name : '');
    if (op === 'save') toast(t('kept'));
  };
  pick.onchange = () => { del.hidden = !pick.value; const x = list.find(y => y.name === pick.value); if (x) use(x); };
  del.onclick = async () => { if (await ask(t('mxDelAsk')(pick.value), {ok: t('mxDel'), danger: true})) send('del', pick.value); };
  const keep = btn(t('mxKeep'), async () => {
    const value = read();
    if (!value) return;
    const name = await ask(words.name, {input: pick.value, ok: t('mxKeep')});
    if (name && name.trim()) send('save', name.replace(/\s+/g, ' ').trim().slice(0, 80), value);
  }, 'sec');
  draw();
  return {box, keep};
}

async function mailText(a) {  // the text this activity's certificates are sent with
  const r = await call('mailtext', {id: a.id}).catch(() => ({}));
  if (r.status !== 'ok') return toast(t(r.status === 'rules' ? 'wbRules' : 'reqFail'));
  const ta = el('textarea', {rows: 12, dir: a.lang === 'ar' ? 'rtl' : 'ltr', value: r.body, ariaLabel: t('mxB')});
  const kept = keptBar('mail', r.templates, {title: t('mxSaved'), pick: t('mxPick'), name: t('mxName')}, () => ta.value.trim() || void toast(t('mxEmpty')), x => { ta.value = x.body; });
  const close = inWindow(t('mxT'), t('mxD'), kept.box, ta, el('div', {className: 'bar'}, btn(t('saveB'), async e => {
    if (!ta.value.trim()) return toast(t('mxEmpty'));
    const b = e.currentTarget;
    b.disabled = true;
    const s = await call('mailtext', {id: a.id, body: ta.value}).catch(() => ({}));
    b.disabled = false;
    toast(t(s.status === 'ok' ? 'mxOk' : 'saveFail'));
    if (s.status === 'ok') close();
  }), kept.keep, btn(t('mxStd'), () => { ta.value = r.standard; }, 'ghost')));
}

const LIST_ALL = ['no', 'name', 'name_ar', 'name_lat', 'ticket', 'cert_type', 'mention', 'email', 'phone', 'present', 'attended', 'serial', 'verify_code', 'link', 'verify_link'];  // as the app's LIST_COLS
async function listSheet(a, people, isPresent) {
  const saved = await call('templates', {kind: 'list'}).catch(() => ({})), H = t('lsHeads'), P = (DESK_T[a.lang] || DESK_T.ar).lsHeads;  // printed in the activity's language
  const names = {...H, ...Object.fromEntries((a.questions || []).map(q => ['x:' + q.key, q.title]))}, known = [...LIST_ALL, ...(a.questions || []).map(q => 'x:' + q.key), 'sign', ...(a.sessions > 1 ? ['sign_each'] : []), 'notes'];
  let cols = known.map(k => ({k, on: ['no', 'name', 'ticket', 'sign'].includes(k)}));
  const title = el('input', {value: P.title, dir: 'auto'}), who = select([...Object.entries(t('lsWhos')), ...a.types.map(x => ['type:' + x, t('lsKind')(x)])], 'all');
  const sort = select([['ticket', t('sTicket')], ['name', t('sName')], ['serial', t('sSerial')]], 'ticket'), blank = el('input', {type: 'number', min: 0, max: 30, value: 0}), box = el('div', {className: 'card flat', style: 'margin:0;padding:4px 10px;max-height:300px;overflow:auto'});
  const draw = () => box.replaceChildren(...cols.map((c, i) => el('div', {className: 'row', style: 'gap:6px;border-bottom:1px solid var(--line);padding:4px 0'},
    el('label', {className: 'row grow', style: 'gap:8px;margin:0'}, el('input', {type: 'checkbox', checked: c.on, onchange: e => { c.on = e.target.checked; }}), el('span', {dir: 'auto', textContent: names[c.k]})),
    ...[[-1, '↑', 'lsUp'], [1, '↓', 'lsDown']].map(([d, sign, key]) => el('button', {type: 'button', className: 'ghost sm', textContent: sign, ariaLabel: t(key) + ': ' + names[c.k], disabled: !cols[i + d], onclick: () => {
      [cols[i], cols[i + d]] = [cols[i + d], cols[i]];
      draw();
      const again = box.children[i + d].querySelectorAll('button');
      (again[d < 0 ? 0 : 1].disabled ? again[d < 0 ? 1 : 0] : again[d < 0 ? 0 : 1]).focus();  // the keyboard stays on the column it moves
    }})))));
  const read = () => {
    const on = cols.filter(c => c.on).map(c => c.k);
    return on.length ? {cols: on.join(','), filter: who.value, sort: sort.value, title: title.value.trim(), blank: String(Number(blank.value) || 0)} : void toast(t('lsNone'));
  };
  const kept = keptBar('list', saved.templates || [], {title: t('lsSaved'), pick: t('lsPick'), name: t('lsName')}, read, x => {
    const on = x.cols.split(',').filter(k => known.includes(k));
    cols = [...on.map(k => ({k, on: true})), ...known.filter(k => !on.includes(k)).map(k => ({k, on: false}))];
    title.value = x.title || P.title;
    who.value = x.filter; if (!who.value) who.value = 'all';
    sort.value = x.sort; if (!sort.value) sort.value = 'ticket';
    blank.value = x.blank || 0;
    draw();
  });
  function table() {  // [heads, rows, the columns' weights]
    const c = read();
    if (!c) return null;
    const type = p => p.type || a.cert_type, keep = {all: () => true, present: isPresent, absent: p => !isPresent(p), issued: p => p.serial, noissue: p => isPresent(p) && !p.serial}[c.filter] || (p => type(p) === c.filter.slice(5));
    const name = p => nameIn(p, a.lang), order = {name: (x, y) => name(x).localeCompare(name(y), a.lang), serial: byNum('serial'), ticket: (x, y) => byNum('ticket')(x, y) || name(x).localeCompare(name(y), a.lang)}[c.sort];
    const each = Array.from({length: a.sessions <= 8 ? a.sessions : 1}, (_, i) => P.sign + ' ' + (i + 1)), on = c.cols.split(','), heads = on.flatMap(k => k === 'sign_each' ? each : [P[k] || names[k]]);
    const rows = people.filter(keep).sort(order).map((p, i) => {
      const v = certValues(a, p), live = p.revoked ? {} : p;
      const cell = {no: i + 1, name: v.name, name_ar: p.name_ar, name_lat: p.name_lat, ticket: p.ticket, cert_type: v.cert_type, mention: p.mention, email: p.email, phone: p.phone, present: isPresent(p) ? P.yes : P.no_,
        attended: sessionsOf(p).join(a.lang === 'ar' ? '، ' : ', '), serial: live.serial, verify_code: live.code, link: live.link, verify_link: verifyUrl(a, live)};
      return on.flatMap(k => k === 'sign_each' ? each.map(() => '') : [String((k.startsWith('x:') ? (p.answers || {})[k.slice(2)] : cell[k]) ?? '')]);
    });
    for (let i = Math.min(30, Number(c.blank)); i > 0; i--) rows.push(heads.map((_, k) => !k && on[0] === 'no' ? String(rows.length + 1) : ''));
    const weights = on.flatMap(k => k === 'sign_each' ? each.map(() => 3) : [k === 'no' ? 1 : /^(name|name_ar|name_lat|email|notes|link|verify_link|sign|x:.*)$/.test(k) ? 4 : 2]), sum = weights.reduce((x, y) => x + y, 0);
    return {title: c.title || P.title, heads, rows, widths: weights.map(w => Math.round(100 * w / sum))};
  }
  draw();
  inWindow(t('lsT'), t('lsD'), kept.box, el('div', {className: 'grid2'}, labelled(t('lsTitle'), title), labelled(t('lsWho'), who), labelled(t('lsSort'), sort), labelled(t('lsBlank'), blank)),
    el('div', {}, el('b', {style: 'font-size:13px', textContent: t('lsCols')}), box), el('div', {className: 'bar'}, btn('PDF', () => {
      const x = table();
      if (x) printDoc('list-' + a.id, a.lang, `@page {size: A4 ${x.heads.length > 6 ? 'landscape' : 'portrait'}; margin: 14mm 12mm} .doc td {height: 22pt; overflow-wrap: anywhere;}`, () => docPage(a, x.title + ' — ' + a.title, [a.org, a.dates].filter(Boolean).join(' · '),
        docTable(a, x.heads, x.rows.map(r => r.map(v => /^https:\/\/\S+$/.test(v) ? el('a', {href: v, textContent: v, style: 'font-size:8px'}) : v)), x.widths)), a);
    }), btn('Excel', () => {
      const x = table();
      if (x) lib('xlsx').then(() => saveXlsx('list-' + a.id + '.xlsx', [[x.title.replace(/[\\/?*[\]:]/g, ' ').slice(0, 31), [x.heads, ...x.rows]]])).catch(() => toast(t('reqFail')));
    }, 'sec'), kept.keep));
}

// ---------- attendance: many at once ----------
async function markKeys(a, keys) {  // [[card or sheet code, session]]: how many were new, or null when the server did not answer
  let n = 0;
  for (let i = 0; i < keys.length; i += 2000) {
    const r = await call('mark', {id: a.id, keys: keys.slice(i, i + 2000)}).catch(() => ({}));
    if (r.status !== 'ok') return null;
    n += r.marked;
  }
  return n;
}
const sheetCode = (a, p) => p.ticket || (p.pid ? 'U' + a.id + '-' + p.pid : '');  // what a person's row of the signing sheet carries
const sessionPick = a => a.sessions > 1 ? select(Array.from({length: a.sessions}, (_, i) => [i + 1, t('sessionN')(i + 1)]), a.session) : null;

function bulkSheet(a, shown, reload) {  // the people the list shows now: present, not present, or their certificate type
  const s = sessionPick(a), at = () => Number(s ? s.value : 1), fresh = shown.filter(p => !p.serial && p.pid);
  const act = (key, run, cls) => btn(t(key), async e => {
    const b = e.currentTarget;
    b.disabled = true;
    const ok = await run();
    b.disabled = false;
    if (ok === undefined) return;
    toast(t(ok ? 'bkDone' : 'saveFail'));
    if (ok) { close(); reload(); }
  }, cls);
  const close = inWindow(t('bkT')(shown.length), t('bkD'), s ? labelled(t('ppSess'), s) : null, el('div', {className: 'bar'},
    act('bkHere', async () => await markKeys(a, shown.map(p => [sheetCode(a, p), at()]).filter(x => x[0])) !== null),
    act('bkAway', async () => await ask(t('bkAwayAsk')(shown.length), {ok: t('bkAway'), danger: true}) ? (await call('unmark', {id: a.id, s: at(), uids: shown.map(p => p.uid)}).catch(() => ({}))).status === 'ok' : undefined, 'ghost danger'),
    a.types.length > 1 && fresh.length ? btn(t('ctType') + ' (' + fresh.length + ')', () => { close(); typeSheet(a, fresh, reload); }, 'sec') : null));
}

// each page of the chosen files as one grey picture {w, h, px}; what cannot be opened is reported, the rest is read
async function eachPage(files, step, bad) {
  const MAX = 3000, grey = c => {
    const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data, px = new Uint8Array(c.width * c.height);
    for (let i = 0; i < px.length; i++) px[i] = (d[4 * i] * 299 + d[4 * i + 1] * 587 + d[4 * i + 2] * 114) / 1000;
    return {w: c.width, h: c.height, px};
  };
  let n = 0;
  const give = async c => { await step(grey(c), ++n); c.width = c.height = 0; await new Promise(ok => setTimeout(ok)); };  // the page stays alive between two
  for (const f of files) {
    try {
      if (/pdf$/i.test(f.type || f.name)) {
        await lib('pdfjs');
        const doc = await pdfjsLib.getDocument({data: new Uint8Array(await f.arrayBuffer()), isEvalSupported: false}).promise;
        for (let i = 1; i <= doc.numPages; i++) {
          const pg = await doc.getPage(i), v = pg.getViewport({scale: 1}), vp = pg.getViewport({scale: MAX / Math.max(v.width, v.height)}), c = el('canvas', {width: Math.round(vp.width), height: Math.round(vp.height)});
          await pg.render({canvasContext: c.getContext('2d'), viewport: vp}).promise;
          await give(c);
        }
        doc.destroy();
      } else {
        const im = await createImageBitmap(f), k = Math.min(1, MAX / Math.max(im.width, im.height)), c = el('canvas', {width: Math.round(im.width * k), height: Math.round(im.height * k)}), x = c.getContext('2d');
        x.fillStyle = '#fff';
        x.fillRect(0, 0, c.width, c.height);
        x.drawImage(im, 0, 0, c.width, c.height);
        im.close();
        await give(c);
      }
    } catch (e) { console.log('page', f.name, e); bad.push(f.name); }
  }
  return n;
}
const readCodes = img => Papers.codes(img, (d, w, h) => jsQR(d, w, h, {inversionAttempts: 'dontInvert'}));
const filesIn = () => el('input', {type: 'file', multiple: true, accept: 'image/*,.pdf,application/pdf', ariaLabel: t('ppFiles')});

function cardsSheet(a, people, reload) {  // photos or scans of the returned cards: every code read here, then their holders present
  const file = filesIn(), s = sessionPick(a), say = el('p', {className: 'hint', ariaLive: 'polite'}), out = el('div');
  file.onchange = async () => {
    const got = new Set(), other = new Set(), bad = [], known = new Set(people.map(p => String(p.ticket).toUpperCase()));
    if (!file.files.length) return;
    file.disabled = true;
    out.replaceChildren();
    say.textContent = t('ppRun')(1);
    let pages = 0;
    try {
      await lib('jsqr');
      pages = await eachPage([...file.files], (img, n) => {
        say.textContent = t('ppRun')(n);
        readCodes(img).forEach(({text}) => {
          const m = decodeURIComponent(text.replace(/%(?![0-9a-f]{2})/gi, '%25')).match(/\bT(\d+)-(\d+)/i), key = m && ('T' + m[1] + '-' + m[2]);
          (m && m[1] === String(a.id) ? got : other).add(key || text);
        });
      }, bad);
    } catch (e) { console.log('cards', e); }
    file.disabled = false;
    const fresh = [...got].filter(k => !known.has(k)).length;
    say.textContent = [got.size ? t('ppRead')(got.size, pages) + (fresh ? ' (' + t('ppNew')(fresh) + ')' : '') : t('ppNone'), other.size ? t('ppOther')(other.size) : '', bad.length ? t('ppBad')(bad.join('، ')) : ''].filter(Boolean).join(' · ');
    if (got.size) out.replaceChildren(el('p', {className: 'muted ltr', style: 'max-height:130px;overflow:auto;font-size:13px', textContent: [...got].sort((x, y) => x.localeCompare(y, 'en', {numeric: true})).join('  ')}), btn(t('ppMark')(got.size), async e => {
      const b = e.currentTarget;
      b.disabled = true;
      const n = await markKeys(a, [...got].map(k => [k, Number(s ? s.value : 1)]));
      b.disabled = false;
      if (n === null) return toast(t('reqFail'));
      toast(t('markedN')(n));
      close();
      reload();
    }));
  };
  const close = inWindow(t('ppT'), t('ppD'), s ? labelled(t('ppSess'), s) : null, labelled(t('ppFiles'), file), say, out);
}

const INK = {yes: .015, no: .008};  // the share of dark pixels in a signature box, as core.SIGNED and core.EMPTY
function signedSheet(a, people, reload) {  // photos or scans of the signing sheet: who signed is proposed, box by box, then recorded
  const n = a.sessions > 1 && a.sessions <= 6 ? a.sessions : 1, file = filesIn(), s = n === 1 ? sessionPick(a) : null, say = el('p', {className: 'hint', ariaLive: 'polite'}), out = el('div');
  const who = new Map(people.filter(p => !p.of).map(p => [sheetCode(a, p), p]).filter(x => x[0]));
  file.onchange = async () => {
    const rows = new Map(), bad = [], spans = Papers.boxes(a.lang === 'ar', n);
    if (!file.files.length) return;
    file.disabled = true;
    out.replaceChildren();
    say.textContent = t('ppRun')(1);
    try {
      await lib('jsqr');
      await eachPage([...file.files], (img, i) => {
        say.textContent = t('ppRun')(i);
        readCodes(img).forEach(c => {
          if (!who.has(c.text)) return;
          const got = spans.map(b => Papers.box(img, c, b)), sum = x => x.reduce((k, y) => k + y.ink, 0);
          if (!rows.has(c.text) || sum(got) > sum(rows.get(c.text))) rows.set(c.text, got);  // photographed twice: the clearer one
        });
      }, bad);
    } catch (e) { console.log('sheet', e); }
    file.disabled = false;
    say.textContent = [rows.size ? t('sgRev') : t('ppNone'), bad.length ? t('ppBad')(bad.join('، ')) : ''].filter(Boolean).join(' · ');
    if (!rows.size) return;
    const boxes = [], tick = (code, i, on) => { const x = el('input', {type: 'checkbox', checked: on, ariaLabel: pname(who.get(code)) + (n > 1 ? ' — ' + t('sessionN')(i + 1) : ''), onchange: count}); boxes.push([x, code, i + 1]); return x; };
    const go = btn('', async () => {
      go.disabled = true;
      const m = await markKeys(a, boxes.filter(x => x[0].checked).map(([, code, i]) => [code, n === 1 ? Number(s ? s.value : 1) : i]));
      go.disabled = false;
      if (m === null) return toast(t('reqFail'));
      toast(t('markedN')(m));
      close();
      reload();
    });
    function count() { const k = boxes.filter(x => x[0].checked).length; go.textContent = t('ppMark')(k); go.disabled = !k; }
    const cell = (code, x, i) => {
      const state = x.ink >= INK.yes ? 'yes' : x.ink < INK.no ? 'no' : 'maybe', c = el('canvas', {width: x.pic.w, height: x.pic.h}), g = c.getContext('2d'), d = g.createImageData(x.pic.w, x.pic.h);
      x.pic.px.forEach((v, k) => { d.data.fill(v, 4 * k, 4 * k + 3); d.data[4 * k + 3] = 255; });
      g.putImageData(d, 0, 0);
      c.style.cssText = 'height:38px;max-width:' + (n > 2 ? 86 : 150) + 'px;border:1px solid var(--line);border-radius:6px';
      const before = sessionsOf(who.get(code)).includes(n === 1 ? Number(s ? s.value : 1) : i + 1) || (a.sessions === 1 && Number(who.get(code).present) === 1);
      return el('td', {dataset: {l: n > 1 ? t('sessionN')(i + 1) : t('sgSign')}}, el('label', {className: 'row', style: 'gap:8px;margin:0'}, tick(code, i, state === 'yes'), el('span', {style: 'display:grid;gap:3px;justify-items:start'}, c,
        el('span', {className: 'badge ' + {yes: 'ok', maybe: 'warn', no: ''}[state], textContent: t({yes: 'sgYes', maybe: 'sgMaybe', no: 'sgNo'}[state])}), before ? el('span', {className: 'muted', style: 'font-size:11.5px', textContent: t('sgDone')}) : null)));
    };
    const lost = [...who.keys()].filter(c => !rows.has(c));
    out.replaceChildren(el('div', {className: 'tablewrap', style: 'max-height:46vh'}, el('table', {className: 'cards'}, el('thead', {}, el('tr', {}, el('th', {textContent: t('name')}), ...spans.map((_, i) => el('th', {textContent: n > 1 ? t('sessionN')(i + 1) : t('sgSign')})))), el('tbody', {}, ...[...who.keys()].filter(c => rows.has(c)).map(code => el('tr', {},
        el('td', {className: 'c-name'}, el('b', {dir: 'auto', style: 'font-weight:600', textContent: pname(who.get(code))}), el('div', {className: 'muted ltr', style: 'font-size:12px', textContent: who.get(code).ticket || ''})), ...rows.get(code).map((x, i) => cell(code, x, i))))))),
      lost.length ? el('details', {style: 'margin:10px 0'}, el('summary', {textContent: t('sgLost')(lost.length)}), ...lost.map(code => el('div', {className: 'row', style: 'gap:4px 14px;padding:4px 0'}, el('span', {dir: 'auto', className: 'grow', textContent: pname(who.get(code))}),
        ...Array.from({length: n}, (_, i) => el('label', {className: 'row', style: 'gap:6px;margin:0'}, tick(code, i, false), n > 1 ? i + 1 : t('sgSign')))))) : null, go);
    count();
  };
  const close = inWindow(t('sgT'), t('sgD'), s ? labelled(t('ppSess'), s) : null, labelled(t('ppFiles'), file), say, out);
}

// ---------- the rest ----------
async function logSheet(a) {
  const r = await call('actlog', {id: a.id}).catch(() => ({}));
  if (r.status !== 'ok') return toast(t('reqFail'));
  inWindow(t('lgT'), t('lgD'), r.log.length ? el('div', {className: 'tablewrap', style: 'max-height:60vh'}, el('table', {}, el('tbody', {}, ...r.log.map(l => el('tr', {}, el('td', {className: 'muted', style: 'white-space:nowrap', textContent: when(l.at)}),
    el('td', {}, el('b', {textContent: opName(l)})), el('td', {dir: 'auto', textContent: l.by})))))) : el('p', {className: 'empty', textContent: t('stLogNone')}));
}
const opName = l => t('opNames')[l.action + ':' + (l.detail.match(/op=(\w+)/) || [])[1]] || t('opNames')[l.action] || l.action;

const logos = {};
const logoOf = a => logos[a.id] = logos[a.id] || call('logo', {id: a.id}).then(r => r.png ? 'data:image/png;base64,' + r.png : '').catch(() => { delete logos[a.id]; return ''; });  // its organizer's, for the printed papers

async function copyDesign(a, type, has, done) {  // another activity's design for this type: its file, the places of its texts, its pictures
  const needs = (a.choices || {}).needs || {}, r = await call('activities').catch(() => ({})), from = (r.activities || []).filter(x => String(x.id) !== String(a.id) && Object.keys(needs[x.id] || {}).length);
  if (!from.length) return toast(t(r.status === 'ok' ? 'dcNone' : 'reqFail'));
  const act = select(from.map(x => [x.id, x.title]), from[0].id), ty = el('select'), fill = () => ty.replaceChildren(...Object.keys(needs[act.value]).map(x => el('option', {value: x, selected: x === type, textContent: x})));
  act.onchange = fill;
  fill();
  const close = inWindow(t('dcT'), t('dcD'), labelled(t('activity'), act), labelled(t('certType'), ty), btn(t('dcGo'), async e => {
    if (has && !await ask(t('dcOver'), {ok: t('dcGo')})) return;
    const b = e.target;
    b.disabled = true;
    try {
      const d = await call('designget', {id: act.value, type: ty.value}), asked = new Set((a.questions || []).map(q => 'x:' + q.key)), pics = {};
      const layout = Object.fromEntries(Object.entries(d.layout || {}).filter(([k]) => !k.startsWith('x:') || asked.has(k)));
      for (const [k, p] of Object.entries(d.pics || {})) pics[k] = (await pngOf(new Blob([unb64(p.data)], {type: p.mime}))).data;
      if (d.status !== 'ok' || (await call('designsave', {id: a.id, type, pdf: d.file, layout, pics})).status !== 'ok') throw new Error('copy');
      toast(t('dzSaved'));
      close();
      done();
    } catch (x) { console.log('copy', x); toast(t('dzFail')); }
    b.disabled = false;
  }));
}
