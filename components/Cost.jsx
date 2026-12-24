export default function Cost() {
  return (
    <section id="cost"><div className="in"><div className="gr">
    <div className="x" id="sp"><h2>We cut the waiting</h2><p>Short idea cards replace full scripts, and we write them while creators are being approved.</p>
    <div className="sg" role="group" aria-label="Compare our process"><button type="button" id="was" aria-pressed="false">Before</button><button type="button" id="now" aria-pressed="true">Now</button></div>
    <div id="bars"></div><div className="tot" id="tot" aria-live="polite">4 days</div><small>From shortlist to live. These three steps take about 3 days and 6 hours, and the shoot comes on top.</small></div>
    <div className="x" id="sv"><h2>We close below the first quote</h2><p>We’re a tech-enabled service business. Our tools cut the work, and you keep the saving.</p>
    <label htmlFor="amt"><span>Creators’ first quotes</span><output id="q" htmlFor="amt">₹10 lakh</output></label><input type="range" id="amt" min="1" max="50" defaultValue="10" />
    <div id="cut"><div>You pay<br /><span id="pay">₹8.4 lakh</span></div><div>16%<br />off</div></div>
    <div className="rs"><div><b id="sav">₹1.6 lakh</b>saved</div><div><b id="vw">15 lakh</b>views, roughly</div></div><small>An estimate, not a quote. It uses 16% off and ₹0.56 a view, our macro and micro average.</small></div>
    </div></div></section>
  );
}
