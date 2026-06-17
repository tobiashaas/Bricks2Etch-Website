/* global React, useTweaks, TweaksPanel, TweakSection, TweakRadio, TweakColor, TweakButton,
   Marketing, Checkout */
/* Bricks2Etch prototype — app shell: router + tweaks. The wizard IS the real plugin
   (embedded full-screen) so the marketing flow and the plugin redesign stay consistent. */

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#69E7E0",
  "marketingTheme": "dark"
}/*EDITMODE-END*/;

const SCREEN_KEY = 'b2e_proto_screen_v1';
const PLUGIN_SRC = 'Bricks2Etch%20Plugin%20Redesign.html';

function PluginFull({ onExit }) {
  const frameRef = React.useRef(null);
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, []);
  return (
    <div className="pluginfull screen">
      <div className="pluginfull__bar">
        <button className="pluginfull__back" onClick={onExit}><i data-lucide="arrow-left" />Back to site</button>
        <span className="pluginfull__url"><i data-lucide="lock" />acme-etch.dev/wp-admin/admin.php?page=bricks2etch</span>
        <a className="pluginfull__open" href={PLUGIN_SRC} target="_blank" rel="noopener"><i data-lucide="external-link" />Open standalone</a>
      </div>
      <iframe ref={frameRef} className="pluginfull__frame" src={PLUGIN_SRC} title="Bricks2Etch plugin"
        onLoad={() => { const w = frameRef.current && frameRef.current.contentWindow; if (w) w.postMessage({ type: 'efs-goto', screen: 'connect', side: 'bricks' }, '*'); }} />
    </div>
  );
}

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [screen, setScreen] = React.useState(() => {
    try { return localStorage.getItem(SCREEN_KEY) || 'landing'; } catch (e) { return 'landing'; }
  });
  const [checkoutOpen, setCheckoutOpen] = React.useState(false);

  React.useEffect(() => { try { localStorage.setItem(SCREEN_KEY, screen); } catch (e) {} }, [screen]);
  React.useEffect(() => { window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }); }, [screen]);
  // Theme: ACSS light-dark() resolves from color-scheme on <html>. Default dark; light is opt-in.
  // The plugin screen is always dark (admin tool).
  React.useEffect(() => {
    const scheme = screen === 'landing' ? t.marketingTheme : 'dark';
    document.documentElement.style.colorScheme = scheme;
    document.documentElement.classList.toggle('scheme--light', scheme === 'light');
    document.documentElement.classList.toggle('scheme--dark', scheme !== 'light');
  }, [t.marketingTheme, screen]);

  const goApp = () => { setCheckoutOpen(false); setScreen('app'); };
  const exitToSite = () => { setScreen('landing'); };

  return (
    <div className="app-root" data-accent="1" style={{ '--b2e-accent': t.accent }}>
      {screen === 'landing'
        ? <Marketing onBuy={() => setCheckoutOpen(true)} theme={t.marketingTheme} />
        : <PluginFull onExit={exitToSite} />}

      {checkoutOpen && screen === 'landing' && (
        <Checkout onClose={() => setCheckoutOpen(false)} onComplete={goApp} />
      )}

      <TweaksPanel>
        <TweakSection label="Theme" />
        <TweakColor label="Accent" value={t.accent}
          options={['#69E7E0', '#5BD0F5', '#7CE3A8', '#E6B54A']}
          onChange={(v) => setTweak('accent', v)} />
        <TweakRadio label="Landing surface" value={t.marketingTheme}
          options={[{ value: 'dark', label: 'Dark' }, { value: 'light', label: 'Light' }]}
          onChange={(v) => setTweak('marketingTheme', v)} />

        <TweakSection label="Prototype" />
        <TweakButton label={screen === 'landing' ? 'Open the wizard' : 'Back to landing'}
          onClick={() => setScreen(screen === 'landing' ? 'app' : 'landing')} />
      </TweaksPanel>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('app')).render(<App />);
setTimeout(() => window.lucide && lucide.createIcons({ attrs: { 'stroke-width': 1.75 } }), 120);
