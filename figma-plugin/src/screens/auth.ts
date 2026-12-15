// ─────────────────────────────────────────────────────────────────────────────
// 02 — Student Application · A. Authentication
// Login · Registration · Password recovery · Email verification
// ─────────────────────────────────────────────────────────────────────────────
import { row, col, frame, stack, text, icon, box, inst, spacer, divider, type VNode, type Overrides } from '../core/vdom';
import type { ScreenDef } from './index';
import { W } from './kit';
import { authShell, formHeader, field, orDivider } from './app-kit';

const PANEL = {
  panelTitle: 'فرصتك التعليمية تبدأ من هنا',
  panelBody: 'منصة فلسطينية لاكتشاف المنح الدولية الموثّقة، ومتابعة فرصك الأكاديمية من مكان واحد.',
  bullets: ['منح موثّقة يدويًا من مصادرها الرسمية', 'توصيات مبنية على ملفك الأكاديمي', 'تنبيهات بالمواعيد النهائية قبل أن تفوتك'],
};

const btnPrimary = (label: string, extra: Partial<Parameters<typeof inst>[2]> = {}, o?: Overrides) =>
  inst('Button', { Variant: 'Primary', Size: 'MD', State: 'Default', Label: label, 'Leading icon': 'false' }, o, { w: 'fill', ...extra });
const btnSecondary = (label: string, extra: Partial<Parameters<typeof inst>[2]> = {}) =>
  inst('Button', { Variant: 'Secondary', Size: 'MD', State: 'Default', Label: label, 'Trailing icon': 'false' }, undefined, { w: 'fill', ...extra });

// ── Login ────────────────────────────────────────────────────────────────────

function loginForm(): VNode {
  return col({ w: 440, h: 'hug', gap: 20 }, [
    formHeader('تسجيل الدخول', 'أدخل بريدك الإلكتروني وكلمة المرور للوصول إلى ملفك الأكاديمي.'),
    col({ gap: 10, w: 'fill' }, [
      field('البريد الإلكتروني', 'name@example.ps', { leading: true, icon: 'mail' }),
      field('كلمة المرور', '••••••••••', { trailing: 'eye' }),
      row({ w: 'fill', align: 'center', justify: 'between' }, [
        inst('Checkbox', { State: 'On', Label: 'تذكّرني' }),
        text('نسيت كلمة المرور؟', { role: 'label', color: 'navy/800', weight: 600 }),
      ]),
    ]),
    btnPrimary('تسجيل الدخول', { name: 'Submit login' }, { Label: { text: 'تسجيل الدخول' } }),
    orDivider('أو'),
    row({ gap: 12, w: 'fill' }, [
      row({ w: 'fill', h: 44, radius: 'md', bg: 'surface', border: { color: 'border-strong', w: 1 }, align: 'center', justify: 'center', gap: 8, grow: true }, [
        icon('mail', { size: 18, color: 'text-2' }),
        text('الدخول عبر Google', { role: 'button', color: 'text', weight: 500 }),
      ]),
      row({ w: 'fill', h: 44, radius: 'md', bg: 'surface', border: { color: 'border-strong', w: 1 }, align: 'center', justify: 'center', gap: 8, grow: true }, [
        icon('smartphone', { size: 18, color: 'text-2' }),
        text('رمز عبر الهاتف', { role: 'button', color: 'text', weight: 500 }),
      ]),
    ]),
    row({ w: 'fill', justify: 'center', gap: 6, pt: 4 }, [
      text('ليس لديك حساب؟', { role: 'body-sm', color: 'text-2' }),
      text('أنشئ ملفك الأكاديمي', { role: 'label', color: 'navy/900', weight: 600 }),
    ]),
  ]);
}

export function loginInactive(): VNode {
  // invalid credentials state for documentation
  return col({ w: 440, h: 'hug', gap: 20 }, [
    formHeader('تسجيل الدخول', 'أدخل بريدك الإلكتروني وكلمة المرور للوصول إلى ملفك الأكاديمي.'),
    inst('Alert', { Tone: 'Error', Title: 'بيانات الدخول غير صحيحة', Message: 'تحقق من البريد الإلكتروني وكلمة المرور، أو أعد تعيين كلمة المرور.' }),
    col({ gap: 10, w: 'fill' }, [
      field('البريد الإلكتروني', 'sara.ibrahim@example.ps', { leading: true, icon: 'mail' }),
      field('كلمة المرور', '••••••••••', { state: 'Error', trailing: 'eye', helper: 'كلمة المرور غير صحيحة' }),
      row({ w: 'fill', align: 'center', justify: 'between' }, [
        inst('Checkbox', { State: 'Off', Label: 'تذكّرني' }),
        text('نسيت كلمة المرور؟', { role: 'label', color: 'navy/800', weight: 600 }),
      ]),
    ]),
    btnPrimary('تسجيل الدخول'),
    row({ w: 'fill', justify: 'center', gap: 6 }, [
      text('ليس لديك حساب؟', { role: 'body-sm', color: 'text-2' }),
      text('أنشئ ملفك الأكاديمي', { role: 'label', color: 'navy/900', weight: 600 }),
    ]),
  ]);
}

// ── Registration ─────────────────────────────────────────────────────────────

function registerForm(): VNode {
  return col({ w: 440, h: 'hug', gap: 20 }, [
    formHeader('إنشاء حساب جديد', 'ابدأ بإنشاء ملفك الأكاديمي لاكتشاف المنح المناسبة لك.'),
    col({ gap: 10, w: 'fill' }, [
      field('الاسم الكامل', 'سارة خليل إبراهيم'),
      field('البريد الإلكتروني', 'name@example.ps', { leading: true, icon: 'mail' }),
      field('رقم الهاتف (اختياري)', '+970 5X XXX XXXX', { leading: true, icon: 'phone' }),
      field('كلمة المرور', '8 أحرف على الأقل', { trailing: 'eye' }),
    ]),
    // password strength checklist
    row({ w: 'fill', gap: 8, wrap: true }, [
      row({ gap: 4, align: 'center' }, [icon('circle-check', { size: 14, color: 'green/600' }), text('8 أحرف على الأقل', { role: 'meta', color: 'green/700', size: 12 })]),
      row({ gap: 4, align: 'center' }, [icon('circle-check', { size: 14, color: 'green/600' }), text('حرف ورقم', { role: 'meta', color: 'green/700', size: 12 })]),
      row({ gap: 4, align: 'center' }, [icon('circle', { size: 12, color: 'text-disabled' }), text('رمز خاص (موصى به)', { role: 'meta', color: 'text-muted', size: 12 })]),
    ]),
    inst('Checkbox', { State: 'On', Label: 'أوافق على شروط الاستخدام وسياسة الخصوصية' }),
    btnPrimary('إنشاء الحساب'),
    orDivider('أو'),
    row({ w: 'fill', h: 44, radius: 'md', bg: 'surface', border: { color: 'border-strong', w: 1 }, align: 'center', justify: 'center', gap: 8 }, [
      icon('mail', { size: 18, color: 'text-2' }),
      text('التسجيل عبر Google', { role: 'button', color: 'text', weight: 500 }),
    ]),
    row({ w: 'fill', justify: 'center', gap: 6 }, [
      text('لديك حساب بالفعل؟', { role: 'body-sm', color: 'text-2' }),
      text('تسجيل الدخول', { role: 'label', color: 'navy/900', weight: 600 }),
    ]),
  ]);
}

// ── Password recovery ────────────────────────────────────────────────────────

function recoverForm(): VNode {
  return col({ w: 440, h: 'hug', gap: 20 }, [
    row({ gap: 6, align: 'center' }, [icon('arrow-right', { size: 16, color: 'text-2' }), text('العودة لتسجيل الدخول', { role: 'label', color: 'text-2', weight: 500 })]),
    col({ w: 'fill', h: 'hug', gap: 8 }, [
      row({ w: 48, h: 48, radius: 'lg', bg: 'navy/50', align: 'center', justify: 'center' }, [icon('key-round', { size: 22, color: 'navy/800' })]),
      text('استعادة كلمة المرور', { role: 'h1', color: 'navy/900', w: 'fill' }),
      text('أدخل بريدك الإلكتروني وسنرسل إليك رابطًا لإعادة تعيين كلمة المرور. الرابط صالح لمدة 30 دقيقة.', { role: 'body', color: 'text-2', w: 'fill' }),
    ]),
    col({ gap: 10, w: 'fill' }, [
      field('البريد الإلكتروني', 'name@example.ps', { leading: true, icon: 'mail' }),
    ]),
    btnPrimary('إرسال رابط الاستعادة'),
    inst('Alert', { Tone: 'Info', Title: '', Message: 'لأسباب أمنية، لا نكشف ما إذا كان البريد مسجّلًا لدينا. ستصل رسالة فقط إذا كان الحساب موجودًا.' }),
  ]);
}

function recoverSentForm(): VNode {
  return col({ w: 440, h: 'hug', gap: 20 }, [
    col({ w: 'fill', h: 'hug', gap: 10, align: 'center', pt: 16 }, [
      row({ w: 56, h: 56, radius: 'full', bg: 'green/50', align: 'center', justify: 'center' }, [icon('mail-check', { size: 26, color: 'green/700' })]),
      text('تحقق من بريدك الإلكتروني', { role: 'h2', color: 'navy/900', align: 'center', w: 'fill' }),
      text('أرسلنا رابط إعادة التعيين إلى sara.ibrahim@example.ps. تحقق من صندوق الوارد أو مجلد البريد غير المرغوب فيه.', { role: 'body', color: 'text-2', align: 'center', w: 'fill' }),
    ]),
    inst('Alert', { Tone: 'Success', Title: 'أُرسل الرابط بنجاح', Message: 'الرابط صالح لمدة 30 دقيقة ولمرة واحدة فقط.' }),
    btnSecondary('إعادة إرسال الرابط'),
    row({ w: 'fill', justify: 'center' }, [text('استخدم بريدًا آخرًا', { role: 'label', color: 'navy/800', weight: 600 })]),
  ]);
}

// ── Email verification ───────────────────────────────────────────────────────

function verifyEmailForm(): VNode {
  const codeBox = (d: string, filled = true) =>
    row({ w: 52, h: 60, radius: 'md', bg: filled ? 'surface' : 'surface-2', border: { color: filled ? 'border-navy' : 'border-strong', w: 1 }, align: 'center', justify: 'center' }, [
      text(d, { role: 'h3', color: 'navy/900', script: 'en', size: 22, line: 28, weight: 600 }),
    ]);
  return col({ w: 440, h: 'hug', gap: 20 }, [
    col({ w: 'fill', h: 'hug', gap: 10, align: 'center', pt: 8 }, [
      row({ w: 56, h: 56, radius: 'full', bg: 'navy/50', align: 'center', justify: 'center' }, [icon('shield-check', { size: 26, color: 'navy/800' })]),
      text('تأكيد البريد الإلكتروني', { role: 'h1', color: 'navy/900', align: 'center', w: 'fill' }),
      text('أدخل الرمز المكوّن من 6 أرقام الذي أرسلناه إلى sara.ibrahim@example.ps', { role: 'body', color: 'text-2', align: 'center', w: 'fill' }),
    ]),
    row({ w: 'fill', gap: 10, align: 'center', justify: 'center' }, [codeBox('4'), codeBox('9'), codeBox('2'), codeBox('1'), codeBox('7'), row({ w: 52, h: 60, radius: 'md', bg: 'surface', border: { color: 'focus', w: 2 }, align: 'center', justify: 'center' }, [box({ w: 2, h: 22, bg: 'navy/900' })])]),
    row({ w: 'fill', align: 'center', justify: 'center', gap: 6 }, [
      text('لم يصلك الرمز؟', { role: 'body-sm', color: 'text-2' }),
      text('إعادة الإرسال خلال 00:42', { role: 'label', color: 'text-muted', weight: 500 }),
    ]),
    btnPrimary('تأكيد البريد والمتابعة'),
    inst('Alert', { Tone: 'Info', Title: '', Message: 'تحقّق من صندوق الوارد ومجلد الرسائل غير المرغوب فيها. صلاحية الرمز 10 دقائق.' }),
  ]);
}

export function authScreens(): ScreenDef[] {
  const mk = (key: string, title: string, form: VNode, panel = PANEL): ScreenDef => ({
    key, page: '02', title, width: W.desktop,
    build: () => authShell(form, panel),
  });
  return [
    mk('auth-login', 'تسجيل الدخول — Login', loginForm()),
    mk('auth-login-error', 'تسجيل الدخول — بيانات غير صحيحة (Error state)', loginInactive()),
    mk('auth-register', 'إنشاء حساب — Registration', registerForm()),
    mk('auth-recover', 'استعادة كلمة المرور — Password recovery', recoverForm()),
    mk('auth-recover-sent', 'إرسال رابط الاستعادة — Confirmation', recoverSentForm()),
    mk('auth-verify-email', 'تأكيد البريد الإلكتروني — Email verification', verifyEmailForm()),
  ];
}
