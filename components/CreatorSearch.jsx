export default function CreatorSearch() {
  return (
    <section id="try"><div className="in"><h2>Who do you <i>need?</i></h2><p className="l">Try a small version of our Creator Search. Type a niche, a city or both.</p><input id="find" type="search" aria-label="Describe the creators you need" placeholder="Fragrance creators in Delhi" autoComplete="off" /><div id="sug"></div><div id="hit" aria-live="polite"></div><a className="b" href="#contact" id="real">Get the real shortlist</a><small>Sample creators, shown to demonstrate the tool.</small></div></section>
  );
}
