/* Static markup of the folder, exactly as in the approved preview. */
export const MARKUP = String.raw`
<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#ffffff"/><stop offset=".35" stop-color="#9aa3b2"/><stop offset=".55" stop-color="#eef1f7"/><stop offset="1" stop-color="#6d7585"/>
    </linearGradient>
    <symbol id="paperclip" viewBox="0 0 32 80">
      <path d="M20 62V20C20 8 6 8 6 20V64C6 78 26 78 26 64V26C26 14 12 14 12 26V54" fill="none" stroke="#3b4150" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M20 62V20C20 8 6 8 6 20V64C6 78 26 78 26 64V26C26 14 12 14 12 26V54" fill="none" stroke="url(#chrome)" stroke-width="2.6" stroke-linecap="round"/>
    </symbol>
    <symbol id="binder" viewBox="0 0 90 70">
      <path d="M30 20C14 18 6 14 8 8C10 2 22 3 38 4" fill="none" stroke="#3b4150" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M30 20C14 18 6 14 8 8C10 2 22 3 38 4" fill="none" stroke="url(#chrome)" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M30 50C14 52 6 56 8 62C10 68 22 67 38 66" fill="none" stroke="#3b4150" stroke-width="4.4" stroke-linecap="round"/>
      <path d="M30 50C14 52 6 56 8 62C10 68 22 67 38 66" fill="none" stroke="url(#chrome)" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M34 8H84Q88 8 88 12V58Q88 62 84 62H34L26 52V18Z" fill="#0a0a0f" stroke="#2c2c38"/>
      <path d="M38 13H83" stroke="rgba(255,255,255,.22)" stroke-width="2" stroke-linecap="round"/>
    </symbol>
  </defs>
</svg>

<div id="app">

  <div class="topright">
  <button class="snd" id="sndBtn" type="button" aria-pressed="true" aria-label="Mute sound" title="Sound on"><svg class="on" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg><svg class="off" viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"/><path d="m16 9 6 6M22 9l-6 6"/></svg></button>
  <div class="theme" role="group" aria-label="Theme">
    <button type="button" data-theme="dark" aria-pressed="false" title="Dark" aria-label="Dark theme"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg></button>
    <button type="button" data-theme="light" aria-pressed="false" title="Light" aria-label="Light theme"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg></button>
    <button type="button" data-theme="system" aria-pressed="false" title="System" aria-label="System theme"><svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg></button>
  </div>
  </div>

  <main class="desk">
    <div class="floater">
    <div class="folder" id="folder">
      <div class="folder-back"></div>
      <div class="ghost g3"></div><div class="ghost g2"></div><div class="ghost g1"></div>

      <!-- PAGE 01 : COVER -->
      <section class="sheet acrylic" id="p-cover" data-i="0" style="--i:0" aria-label="Page 1 of 6: Cover">
        <div class="shade"></div><div class="glare"></div>
        <div class="sheet-body">
          <svg class="paperclip" aria-hidden="true"><use href="#paperclip" width="100%" height="100%"/></svg>
          <div class="cover">
            <div class="dlabel rise" style="--k:0"><b>FILE 01</b><span>PERSONAL PROFESSIONAL ARCHIVE</span></div>
            <pre class="ascii cover-ascii" aria-hidden="true"> ____  __  __
/ ___||  \/  |
\___ \| |\/| |
 ___) | |  | |
|____/|_|  |_|</pre>
            <div class="cover-mid">
              <h1 class="name rise" style="--k:1"><span>Srijata</span><span>Moitra</span></h1>
              <p class="role rise" style="--k:2">Computer Science and Engineering Undergraduate<i>|</i>Developer<i>|</i>AI/ML Enthusiast</p>
              <p class="cover-meta mono rise" style="--k:3">B.Tech CSE · Brainware University · Kolkata, India</p>
            </div>
            <div class="cover-bot rise" style="--k:4">
              <button class="open-btn" type="button" data-go="1">OPEN FILE <span class="arr" aria-hidden="true">→</span></button>
              <button class="term-btn" id="termBtn" type="button" aria-expanded="false" aria-controls="tpanel" aria-label="Open terminal" title="Terminal"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 17 6-6-6-6M12 19h8"/></svg></button>
            </div>
            <div class="tpanel" id="tpanel" role="group" aria-label="Secret terminal">
              <div class="thead"><span>srijata@file:~</span><button class="tx" id="termX" type="button" aria-label="Close terminal">×</button></div>
              <div class="tout" id="termOut" role="log" aria-live="polite"></div>
              <label class="trow"><span aria-hidden="true">&gt;</span><input id="termIn" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Terminal command"></label>
            </div>
          </div>
        </div>
      </section>

      <!-- PAGE 02 : EXPERIENCE & SKILLS -->
      <section class="sheet paper" id="p-experience" data-i="1" style="--i:1" aria-label="Page 2 of 6: Experience and Skills">
        <div class="shade"></div><i class="spine"></i>
        <div class="sheet-body"><div class="pad">
          <header class="phead rise" style="--k:0"><span class="pno">02</span><div><p class="mono kick">FILE / EXPERIENCE + SKILLS</p><h2>Summary, Experience &amp; Skills</h2></div></header>
          <section class="about rise" style="--k:1">
            <figure class="pp" id="portrait">
              <i class="att-tape" aria-hidden="true"></i>
              <div class="pp-frame">
                <div class="ph" id="portraitBox">
                  <i class="crop a"></i><i class="crop b"></i><i class="crop c"></i><i class="crop d"></i>
                  <div class="ph-in">
                    <svg viewBox="0 0 100 110" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="50" cy="38" r="20"/><path d="M12 104c2-26 18-38 38-38s36 12 38 38"/></svg>
                    <b>PORTRAIT</b><small>placeholder · add portraitSrc in config</small>
                  </div>
                </div>
                <figcaption class="pcap">Srijata</figcaption>
              </div>
            </figure>
            <div class="about-text">
              <p class="mono kick">SUMMARY</p>
              <p>I'm a Computer Science undergraduate who enjoys building full-stack products, backend systems, data-processing pipelines, and applied machine-learning applications.</p>
              <p>I like working across the entire product journey, from designing systems and developing APIs to building interfaces and deploying applications.</p>
              <dl class="spec">
                <dt>Institution</dt><dd>Brainware University</dd>
                <dt>Degree</dt><dd>B.Tech, Computer Science and Engineering</dd>
                <dt>Years</dt><dd>2023–2027</dd>
                <dt>CGPA</dt><dd>8.89/10</dd>
                <dt>Base</dt><dd>Kolkata, West Bengal, India</dd>
              </dl>
            </div>
          </section>
          <div class="cols">
            <section class="rise" style="--k:1"><h3 class="sec"><b>A</b> Professional experience</h3><div class="timeline" id="timeline"></div></section>
            <section class="rise" style="--k:2"><h3 class="sec"><b>B</b> Technical skills</h3>
              <div class="notebook" id="notebook"></div>
            </section>
          </div>
          <div class="slips rise" style="--k:3">
            <article class="slip" style="--r:-1.2deg"><svg class="att att-clip paperclip" aria-hidden="true"><use href="#paperclip" width="100%" height="100%"/></svg><p class="mono lab">Education</p><h4>Brainware University</h4><p>B.Tech, Computer Science and Engineering</p><p class="mono" style="color:var(--wine-ink)">2023–2027 · CGPA 8.89/10</p></article>
            <article class="slip wide" style="--r:.7deg"><i class="att-tape" aria-hidden="true"></i><p class="mono lab">Publications</p>
              <ul>
                <li><span class="pt">Hybrid CNN Model for Detection of Diseases in Leafy Plants</span><span class="pm">ITM Web of Conferences, ICCRET 2026</span><a href="https://doi.org/10.1051/itm-conf/20268601015" target="_blank" rel="noopener">DOI: 10.1051/itm-conf/20268601015 ↗</a></li>
                <li><span class="pt">Context-Aware AI System for Dynamic Diet Recommendation and Health Monitoring</span><span class="pm">ITM Web of Conferences, ICCRET 2026</span><a href="https://doi.org/10.1051/itmconf/20268601019" target="_blank" rel="noopener">DOI: 10.1051/itmconf/20268601019 ↗</a></li>
              </ul></article>
            <article class="slip" style="--r:1.1deg"><svg class="att att-clip paperclip" aria-hidden="true"><use href="#paperclip" width="100%" height="100%"/></svg><p class="mono lab">Certifications</p>
              <ul class="certs"><li>Claude Code in Action</li><li>Claude Platform 101</li><li>Claude Code 101</li><li>IBM Application Development Fundamentals</li><li>Developing Front-End Apps with React</li><li>Getting Started with Git and GitHub</li><li>Deloitte Job Simulation Certificate</li></ul></article>
            <article class="slip" style="--r:-.8deg"><i class="att-tape" aria-hidden="true"></i><p class="mono lab">Achievement</p><h4>Communication Excellence Award</h4><p class="score">29/30</p><p class="mono" style="color:var(--slip-dim)">Freshers 2024</p></article>
          </div>
        </div></div>
      </section>

      <!-- PAGE 03 : PROJECTS -->
      <section class="sheet paper" id="p-projects" data-i="2" style="--i:2" aria-label="Page 3 of 6: Projects">
        <div class="shade"></div><i class="spine"></i>
        <div class="sheet-body"><div class="pad">
          <header class="phead rise" style="--k:0"><span class="pno">03</span><div><p class="mono kick">TRAVEL JOURNAL / SIX ENTRIES</p><h2>Projects, collected</h2></div></header>
          <div class="journal" id="journal"></div>
        </div></div>
      </section>

      <!-- PAGE 04 : GITHUB -->
      <section class="sheet paper" id="p-github" data-i="3" style="--i:3" aria-label="Page 4 of 6: GitHub">
        <div class="shade"></div><i class="spine"></i>
        <div class="sheet-body"><div class="pad">
          <header class="phead rise" style="--k:0"><span class="pno">04</span><div><p class="mono kick">DEVELOPER ACTIVITY / ARCHIVE</p><h2>GitHub contributions</h2></div></header>
          <div class="device rise" style="--k:1" id="device">
            <div class="device-top"><i class="led"></i><span>GH-ARCHIVE // CONTRIBUTION MONITOR</span><span class="model">MODEL SM-04</span></div>
            <div class="screen">
              <div class="fade-lines">
                <p class="prompt" style="--k:0"><span class="dim">$</span> gh contributions --user=<span id="ghUser">YOUR-USERNAME</span> --year=<span id="ghYearTxt">2026</span><br><span class="dim">&gt; source: public contribution calendar</span><span class="cur"></span></p>
                <div class="toolbar" style="--k:1" id="yearBar" role="group" aria-label="Select year"></div>
                <div class="stats" style="--k:2">
                  <div class="stat"><small>Contributions</small><b id="stTotal">—</b></div>
                  <div class="stat"><small>Active days</small><b id="stActive">—</b></div>
                  <div class="stat"><small>Status</small><b><span class="status bad" id="stStatus"><i></i>Unavailable</span></b></div>
                </div>
                <div class="panel" style="--k:3" id="heatPanel">
                  <div class="heat-scroll" data-noswipe id="heatScroll"><div class="heat" id="heat" aria-hidden="true"></div></div>
                  <div class="legend" aria-hidden="true">Less <i class="cell"></i><i class="cell l1"></i><i class="cell l2"></i><i class="cell l3"></i><i class="cell l4"></i> More</div>
                  <p class="sample-flag" role="status">Style sample · decorative pattern · not real activity</p>
                  <p class="note-line" id="ghNote" role="status"></p>
                </div>
                <div class="toolbar" style="--k:4;margin:14px 0 0">
                  <button type="button" class="chip" id="ghRetry">RETRY LOAD</button>
                  <button type="button" class="chip" id="ghSample" aria-pressed="false">STYLE SAMPLE</button>
                  <a class="btn sp" data-link="github" href="https://github.com/YOUR-USERNAME" target="_blank" rel="noopener">OPEN GITHUB PROFILE <span aria-hidden="true">↗</span></a>
                </div>
              </div>
            </div>
          </div>
        </div></div>
      </section>

      <!-- PAGE 05 : CONTACT (last journal page) -->
      <section class="sheet paper" id="p-contact" data-i="4" style="--i:4" aria-label="Page 5 of 6: Contact">
        <div class="shade"></div><i class="spine"></i>
        <div class="sheet-body"><div class="pad last">
          <header class="phead rise" style="--k:0"><span class="pno">05</span><div><p class="mono kick">LAST PAGE / WRITE BACK</p><h2>Contact</h2></div></header>
          <div class="lp-grid">
            <div class="rise" style="--k:1">
              <p class="hand big">Thanks for reading all the way to the last page.</p>
              <p class="lp-msg">If something here caught your eye, I'd love to hear about it. Pick whichever door is easiest.</p>
              <div class="tickets">
                <a class="link" data-link="linkedin" href="https://www.linkedin.com/in/YOUR-PROFILE" target="_blank" rel="noopener" style="--r:-1.1deg">
                  <i class="att att-tape" aria-hidden="true"></i><span class="go" aria-hidden="true">↗</span>
                  <span class="ic"><b>in</b></span>
                  <div><h3>LinkedIn</h3><span class="handle" data-handle="linkedin"></span><span class="ph-tag">placeholder</span></div>
                </a>
                <a class="link" data-link="github" href="https://github.com/YOUR-USERNAME" target="_blank" rel="noopener" style="--r:.8deg">
                  <i class="att att-tape" aria-hidden="true"></i><span class="go" aria-hidden="true">↗</span>
                  <span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="6" cy="5" r="2.2"/><circle cx="6" cy="19" r="2.2"/><circle cx="18" cy="9" r="2.2"/><path d="M6 7.2v9.6M18 11.2c0 4-5 3-11 6.2"/></svg></span>
                  <div><h3>GitHub</h3><span class="handle" data-handle="github"></span><span class="ph-tag">placeholder</span></div>
                </a>
                <a class="link" data-link="email" href="mailto:your.email@example.com" style="--r:-.6deg">
                  <i class="att att-tape" aria-hidden="true"></i><span class="go" aria-hidden="true">↗</span>
                  <span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></span>
                  <div><h3>Email</h3><span class="handle" data-handle="email"></span><span class="ph-tag">placeholder</span></div>
                </a>
              </div>
            </div>
            <aside class="lp-right rise" style="--k:2">
              <div class="stampwrap" aria-hidden="true">
                <div class="pstamp"><div><svg viewBox="0 0 120 80" aria-hidden="true"><path d="M4 38 116 6 58 50Z" fill="currentColor" opacity=".35"/><path d="M58 50 116 6 84 74Z" fill="currentColor" opacity=".7"/></svg><small>AIR MAIL</small></div></div>
                <svg class="postmark" viewBox="0 0 120 120"><defs><path id="pmArc" d="M60 60m-42 0a42 42 0 1 1 84 0a42 42 0 1 1-84 0"/></defs><circle cx="60" cy="60" r="55" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="60" cy="60" r="31" fill="none" stroke="currentColor" stroke-width="1.5"/><text><textPath href="#pmArc" startOffset="2%">KOLKATA · INDIA · KOLKATA ·</textPath></text><path d="M2 62h12M106 62h12" stroke="currentColor" stroke-width="2"/></svg>
              </div>
              <div class="sky">
                <svg class="trail" viewBox="0 0 300 150" preserveAspectRatio="none" aria-hidden="true"><path d="M-10 130C50 130 40 70 110 82S190 50 150 62"/></svg>
                <button class="plane" id="plane" type="button" aria-label="Fold and launch the paper plane"><svg viewBox="0 0 120 80" aria-hidden="true"><path d="M4 38 116 6 58 50Z" fill="#fff" stroke="#14121c" stroke-width="1.8" stroke-linejoin="round"/><path d="M58 50 116 6 84 74Z" fill="#cfd2e0" stroke="#14121c" stroke-width="1.8" stroke-linejoin="round"/><path d="M58 50 50 70 66 58" fill="#e4e4ec" stroke="#14121c" stroke-width="1.6" stroke-linejoin="round"/></svg></button>
              </div>
              <p class="hand signoff">Until next time,<br>Srijata</p>
            </aside>
          </div>
          <p class="fin rise" style="--k:3">~ fin ~</p>
          <i class="stain" aria-hidden="true"></i>
        </div></div>
      </section>

      <!-- PAGE 06 : BACK COVER -->
      <section class="sheet acrylic" id="p-back" data-i="5" style="--i:5" aria-label="Page 6 of 6: Back Cover">
        <div class="shade"></div><div class="glare"></div>
        <div class="sheet-body">
          <div class="back">
            <div class="rise" style="--k:0">
              <p class="mono" style="margin:0;color:var(--acr-dim)">FILE 05 / BACK COVER</p>
              <h2>Thanks for turning the pages.</h2>
              <p class="msg">If something here caught your eye, the contact details are on the page just before this one.</p>
            </div>
            <section class="credits rise" style="--k:1" aria-label="Credits">
              <h3>Credits</h3>
              <dl>
                <dt>Typefaces</dt><dd>Unbounded, Instrument Sans, JetBrains Mono and Caveat, via Google Fonts</dd>
                <dt>Sound</dt><dd>Synthesised live in your browser, no recordings</dd>
                <dt>Imagery</dt><dd>Project previews are illustrations, not screenshots</dd>
              </dl>
            </section>
            <div class="back-foot rise" style="--k:2">
              <button class="open-btn turn" type="button" data-go="0">TURN OVER <span class="arr" aria-hidden="true">↺</span></button>
              <p class="credit">made by srijata. 2026</p>
            </div>
          </div>
        </div>
      </section>

      <ol class="bookmarks" id="bookmarks" aria-label="Portfolio pages"></ol>
      <svg class="binder-edge binderclip" aria-hidden="true" style="position:absolute"><use href="#binder" width="100%" height="100%"/></svg>
    </div>
    <i class="floor" aria-hidden="true"></i>
    </div>
  </main>

  <nav class="pager" aria-label="Page navigation">
    <button type="button" id="prevBtn" aria-label="Previous page"><svg viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg></button>
    <span class="count" id="count">01 / 06</span>
    <span class="pname" id="pname">Cover</span>
    <button type="button" id="nextBtn" aria-label="Next page"><svg viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg></button>
  </nav>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>
  <div class="sr" id="live" aria-live="polite"></div>
</div>

<div class="modal" id="modal" role="dialog" aria-modal="true" aria-labelledby="mTitle" aria-hidden="true">
  <div class="msheet" id="msheet"></div>
</div>`;