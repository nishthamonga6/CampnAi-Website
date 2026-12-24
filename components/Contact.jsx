export default function Contact() {
  return (
    <section id="contact"><svg id="bm" viewBox="0 0 820 795" aria-hidden="true" fill="#fff"><path d="M8 400L108 500L14 513ZM22 385L552 75L497 450L120 498ZM160 512L480 474L430 790ZM568 66L645 12C632 170 670 310 785 408L512 447ZM665 4C780 90 840 240 810 410C690 310 645 170 665 4Z" /></svg>
    <div className="in"><div><h2>Bring us the brief. We’ll bring back the <i>right creators.</i></h2><p className="lead">Share your product, budget and audience. We’ll return with a clear, costed creator plan.</p><p className="ad"><a href="mailto:info@campnai.com">info@campnai.com</a><br /><a href="tel:+916005352871">+91 60053 52871</a></p></div>
    <div><form id="bf"><div><label htmlFor="brand">Brand</label><input type="text" id="brand" name="brand" autoComplete="organization" required /></div><div><label htmlFor="launch">What are you launching?</label><textarea id="launch" name="launch" rows="3" placeholder="Product, audience and timing" required></textarea></div>
    <fieldset><legend>Campaign budget</legend><div className="ch" id="bud"></div></fieldset><button className="b" type="submit">Write my brief</button></form>
    <div id="done" hidden tabIndex="-1"><h3>Your brief is ready to send</h3><textarea id="brief" rows="8" readOnly aria-label="Your brief"></textarea><div className="cta"><a className="b" id="ml" href="mailto:info@campnai.com">Open in email</a><button className="b o" type="button" id="cp">Copy brief</button><button className="b o" type="button" id="ed">Edit</button></div><p>Nothing is sent until you email it to info@campnai.com.</p></div></div></div></section>
  );
}
