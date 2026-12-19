let serial = 0;
export const uid = () => globalThis.crypto?.randomUUID?.() ?? `item-${Date.now()}-${++serial}`;
export const option = (text = '') => ({ id: uid(), text });
export const question = (index) => ({
  id: uid(), title: index === 0 ? 'How was your experience?' : `Question ${index + 1}`,
  subtitle: index === 0 ? 'We would love to hear your feedback.' : '',
  options: (index === 0 ? ['Excellent', 'Good', 'Could be better'] : ['Option 1', 'Option 2']).map(option),
  comments: false, conditions: [], buttonText: 'Next'
});
const margins = { marginTop: 0, marginRight: 0, marginBottom: 12, marginLeft: 0 };
const radii = { topLeft: 10, topRight: 10, bottomRight: 10, bottomLeft: 10 };
const typography = { color: '#17213c', fontFamily: 'Inter', fontSize: 16, fontWeight: '400', bold: false, italic: false, underline: false, align: 'left' };
const styledText = (overrides = {}) => ({ ...typography, ...margins, ...overrides });
const surface = (overrides = {}) => ({ ...typography, fontSize: 14, borderColor: '#e2e6ed', background: '#ffffff', borderWidth: 1, ...overrides });
const button = (overrides = {}) => ({ ...surface({ color: '#ffffff', borderColor: '#6254e9', background: '#6254e9', fontWeight: '600', align: 'center' }), ...radii, ...margins, fullWidth: true, height: 44, width: 160, ...overrides });
export const initialState = () => ({
  questions: [question(0), question(1)],
  thanks: { enabled: true, title: 'Thank you!', subtitle: 'Your response helps us improve.', buttonText: 'Done', redirect: 'none', url: '', media: null },
  styles: {
    appearance: { background: '#ffffff', ...radii, delay: 0, backdrop: '#17213c', opacity: 65 },
    title: styledText({ fontSize: 22, fontWeight: '700', align: 'center', marginBottom: 8 }),
    subtitle: styledText({ color: '#68738b', fontSize: 13, align: 'center', marginBottom: 18 }),
    options: { layout: 'radio', height: 43, bulletSpacing: 9, spacing: 9, ...radii },
    selected: surface({ color: '#5144d8', background: '#f0edff', borderColor: '#6254e9', fontWeight: '600' }),
    unselected: surface(),
    comment: surface({ color: '#465168', background: '#fafbfc' }),
    cta: button({ marginTop: 16, marginBottom: 0 }),
    cross: { enabled: true, style: 'plain', icon: null, color: '#6b7280', fill: '#edf0f5', stroke: '#a8b0be', size: 25, marginTop: 0, marginRight: 0, marginBottom: 6, marginLeft: 0 },
    thanksTitle: styledText({ fontSize: 24, fontWeight: '700', align: 'center', marginTop: 12, marginBottom: 10 }),
    thanksSubtitle: styledText({ fontSize: 14, color: '#68738b', align: 'center', marginBottom: 20 }),
    image: { width: 100, height: 100, ...margins },
    thanksButton: button({ marginBottom: 0 })
  }
});
export const fonts = ['Inter', 'Arial', 'Georgia', 'Verdana', 'Trebuchet MS', 'Times New Roman', 'Courier New', 'system-ui'];
export const fontCSS = (s) => ({
  color: s.color, fontFamily: s.fontFamily === 'Inter' ? 'Inter, system-ui, sans-serif' : s.fontFamily,
  fontSize: s.fontSize, fontWeight: s.bold ? '700' : s.fontWeight,
  fontStyle: s.italic ? 'italic' : 'normal', textDecoration: s.underline ? 'underline' : 'none',
  textAlign: s.align
});
export const marginCSS = s => ({ marginTop: s.marginTop, marginRight: s.marginRight, marginBottom: s.marginBottom, marginLeft: s.marginLeft });
export const radiusCSS = s => ({ borderRadius: `${s.topLeft}px ${s.topRight}px ${s.bottomRight}px ${s.bottomLeft}px` });
export const surfaceCSS = s => ({ ...fontCSS(s), backgroundColor: s.background, border: `${s.borderWidth}px solid ${s.borderColor}` });
export const buttonCSS = s => ({ ...surfaceCSS(s), ...radiusCSS(s), ...marginCSS(s), minHeight: s.height, width: s.fullWidth ? '100%' : s.width, maxWidth: '100%' });
export const safeUrl = value => { try { const u = new URL(value); return ['http:', 'https:'].includes(u.protocol) ? u.href : ''; } catch { return ''; } };
export function readMedia(file, allowLottie = true) {
  return new Promise((resolve, reject) => {
    const ext = file.name.split('.').pop().toLowerCase();
    const image = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg'].includes(ext);
    if (!image && !(allowLottie && ext === 'json')) return reject(new Error('Unsupported file format.'));
    if (file.size > 10 * 1024 * 1024) return reject(new Error('Select a file smaller than 10 MB.'));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Unable to read file.'));
    reader.onload = () => {
      try {
        if (ext === 'json') {
          const data = JSON.parse(reader.result);
          if (!Array.isArray(data.layers) || !data.v || !data.w || !data.h) throw Error('Invalid Lottie animation.');
          resolve({ type: 'lottie', data, name: file.name });
        } else resolve({ type: 'image', data: reader.result, name: file.name });
      } catch (err) { reject(err); }
    };
    if (ext === 'json') reader.readAsText(file);
    else reader.readAsDataURL(file);
  });
}
