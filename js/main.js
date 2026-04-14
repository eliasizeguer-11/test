/* ============================================================
   PARTICLE BACKGROUND
============================================================ */
class NebulaCanvas {
  constructor(canvas) {
    this.c = canvas;
    this.x = canvas.getContext('2d');
    this.pts = [];
    this.nebulas = [];
    this.shooting = [];
    this.mouse = { x: -9999, y: -9999 };
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('mousemove', e => { this.mouse.x = e.clientX; this.mouse.y = e.clientY; });
    this.resize();
    this.init();
  }
  resize() {
    this.c.width = window.innerWidth;
    this.c.height = window.innerHeight;
  }
  init() {
    const n = Math.floor((this.c.width * this.c.height) / 7000);
    for (let i = 0; i < n; i++) this.pts.push(this.mkPt());
    const hues = [200, 270, 200];
    for (let i = 0; i < 3; i++) this.nebulas.push({
      x: Math.random() * this.c.width, y: Math.random() * this.c.height,
      r: 200 + Math.random() * 250, hue: hues[i],
      ph: Math.random() * Math.PI * 2, spd: 0.002 + Math.random() * 0.003
    });
    this.loop();
  }
  mkPt() {
    const cols = ['#00d4ff','#00d4ff','#ffffff','#ffffff','#7b2fff'];
    return {
      x: Math.random() * this.c.width, y: Math.random() * this.c.height,
      vx: (Math.random()-.5)*.35, vy: (Math.random()-.5)*.35,
      sz: Math.random()*1.5+.3,
      op: Math.random()*.5+.2,
      tw: Math.random()*Math.PI*2,
      twspd: .018+Math.random()*.025,
      col: cols[Math.floor(Math.random()*cols.length)]
    };
  }
  tryShoot() {
    if (Math.random() < .0015) this.shooting.push({
      x: Math.random()*this.c.width, y: Math.random()*(this.c.height/3),
      vx: 10+Math.random()*8, vy: 4+Math.random()*3,
      len: 80+Math.random()*60, a: 1
    });
  }
  loop() {
    const { c, x } = this;
    x.fillStyle = '#07071a';
    x.fillRect(0,0,c.width,c.height);

    // nebulas
    this.nebulas.forEach(n => {
      n.ph += n.spd;
      const a = .025 + Math.sin(n.ph)*.012;
      const g = x.createRadialGradient(n.x,n.y,0,n.x,n.y,n.r);
      g.addColorStop(0,`hsla(${n.hue},100%,60%,${a})`);
      g.addColorStop(1,`hsla(${n.hue},100%,60%,0)`);
      x.fillStyle=g; x.fillRect(0,0,c.width,c.height);
    });

    // shooting stars
    this.tryShoot();
    this.shooting = this.shooting.filter(s=>s.a>0);
    this.shooting.forEach(s => {
      x.beginPath();
      x.moveTo(s.x,s.y);
      x.lineTo(s.x-s.len, s.y-s.len*(s.vy/s.vx));
      x.strokeStyle=`rgba(255,255,255,${s.a})`;
      x.lineWidth=1.5; x.stroke();
      s.x+=s.vx; s.y+=s.vy; s.a-=.018;
    });

    // connections
    for (let i=0;i<this.pts.length;i++) {
      for (let j=i+1;j<this.pts.length;j++) {
        const dx=this.pts[i].x-this.pts[j].x, dy=this.pts[i].y-this.pts[j].y;
        const d=Math.sqrt(dx*dx+dy*dy);
        if (d<80) {
          x.beginPath(); x.moveTo(this.pts[i].x,this.pts[i].y); x.lineTo(this.pts[j].x,this.pts[j].y);
          x.strokeStyle=`rgba(0,212,255,${(1-d/80)*.12})`; x.lineWidth=.5; x.stroke();
        }
      }
    }

    // particles
    this.pts.forEach(p => {
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0)p.x=c.width; if(p.x>c.width)p.x=0;
      if(p.y<0)p.y=c.height; if(p.y>c.height)p.y=0;
      p.tw+=p.twspd;
      const op = p.op*(0.5+Math.sin(p.tw)*.5);
      const mdx=p.x-this.mouse.x, mdy=p.y-this.mouse.y;
      const md=Math.sqrt(mdx*mdx+mdy*mdy);
      const boost = md<120 ? (1-md/120)*2 : 0;
      x.beginPath(); x.arc(p.x,p.y,p.sz+boost*.4,0,Math.PI*2);
      x.fillStyle=p.col; x.globalAlpha=Math.min(op+boost*.2,.95); x.fill();
    });
    x.globalAlpha=1;
    requestAnimationFrame(()=>this.loop());
  }
}

/* ============================================================
   TYPEWRITER
============================================================ */
const TITLES = [
  'Développeur PHP · MySQL',
  'Alternant @ Brevo · Paris',
  'Monitoring & DevOps',
  'BTS SIO SLAM',
  'Go Developer'
];
let ttIdx=0, ttChar=0, ttDel=false;
function typeStep() {
  const el = document.getElementById('type-text');
  if (!el) return;
  const word = TITLES[ttIdx];
  if (!ttDel) {
    ttChar++;
    el.textContent = word.slice(0, ttChar);
    if (ttChar === word.length) { ttDel=true; setTimeout(typeStep, 1800); return; }
    setTimeout(typeStep, 70);
  } else {
    ttChar--;
    el.textContent = word.slice(0, ttChar);
    if (ttChar === 0) { ttDel=false; ttIdx=(ttIdx+1)%TITLES.length; setTimeout(typeStep, 300); return; }
    setTimeout(typeStep, 40);
  }
}

/* ============================================================
   CONTENT DATA
============================================================ */
const CONTENT = {

  /* ---- PARCOURS ---- */
  bac: {
    title:'Baccalauréat',
    sub:'2021 – 2024 · Lycée',
    color:'cyan', icon:'📖',
    html:`
      <h2>📖 Baccalauréat Général</h2>
      <p class="modal-sub">2021 – 2024 · Lycée</p>
      <p>Obtention du <strong>Baccalauréat Général</strong> avec des spécialités orientées vers les sciences et la technologie, constituant le socle académique avant l'entrée en BTS.</p>
      <h3>Points clés</h3>
      <ul>
        <li>Développement de la rigueur analytique et de la méthodologie</li>
        <li>Initiation à la programmation et aux fondamentaux informatiques</li>
        <li>Travaux de groupe et projets transversaux</li>
      </ul>`
  },

  bts: {
    title:'BTS SIO SLAM',
    sub:'2024 – 2026 · En cours',
    color:'purple', icon:'🎓',
    html:`
      <h2>🎓 BTS SIO option SLAM</h2>
      <p class="modal-sub">2024 – 2026 · Formation en alternance · Première année terminée</p>
      <p>Le <strong>Brevet de Technicien Supérieur Services Informatiques aux Organisations</strong>, option <strong>Solutions Logicielles et Applications Métiers (SLAM)</strong>, est une formation de deux ans axée sur le développement logiciel, la gestion de bases de données et le déploiement d'applications.</p>
      <div class="callout">
        <strong>Statut actuel :</strong> Fin de 1ère année · Alternance chez Brevo (Paris)
      </div>
      <h3>Modules couverts</h3>
      <ul>
        <li>Développement web : PHP, JavaScript, HTML/CSS</li>
        <li>Bases de données : MySQL, SQL, modélisation MCD/MLD</li>
        <li>Réseaux et systèmes (Linux, Windows Server)</li>
        <li>Cybersécurité et RGPD</li>
        <li>Gestion de projet (méthodes Agile / Scrum)</li>
        <li>Anglais professionnel (utilisé quotidiennement en entreprise)</li>
      </ul>
      <h3>Stack maîtrisée</h3>
      <div class="tag-row">
        <span class="tag">PHP 8</span><span class="tag">MySQL</span><span class="tag">JavaScript</span>
        <span class="tag">HTML5</span><span class="tag">CSS3</span><span class="tag purple">Golang</span>
        <span class="tag purple">Git / GitHub</span><span class="tag green">Linux</span>
      </div>`
  },

  brevo_parcours: {
    title:'Brevo · Alternance',
    sub:'2024 – 2026 · Paris',
    color:'green', icon:'🏢',
    html:`
      <h2>🏢 Brevo — Présentation de l'entreprise</h2>
      <p class="modal-sub">Alternance depuis septembre 2024 · Paris, France</p>
      <div class="callout green">
        <strong>Brevo</strong> (anciennement Sendinblue) est l'une des plateformes CRM et marketing automation les plus reconnues au monde, avec plus de <strong>500 000 entreprises clientes</strong> dans plus de <strong>180 pays</strong>.
      </div>
      <h3>L'entreprise</h3>
      <ul>
        <li>Fondée en <strong>2012</strong> à Paris, rebrandée Brevo en 2023</li>
        <li>Présence dans le monde entier : Paris, Berlin, Seattle, Toronto, Noida (Inde)…</li>
        <li>Produits phares : Email Marketing, SMS, WhatsApp, CRM, Marketing Automation, API Transactionnelle</li>
        <li>Technologie robuste : microservices, Golang, Kubernetes, AWS</li>
      </ul>
      <h3>Mon contexte</h3>
      <ul>
        <li>Poste basé à <strong>Paris</strong>, siège principal</li>
        <li>Collaboration quotidienne avec les équipes d'<strong>ingénierie basées en Inde</strong> (Noida)</li>
        <li>Environnement <strong>100% anglophone</strong> pour les réunions et communications techniques</li>
        <li>Culture tech internationale, méthodes Agile, stand-ups quotidiens en anglais</li>
      </ul>
      <div class="info-grid">
        <div class="info-item"><div class="info-k">Secteur</div><div class="info-v">SaaS / MarTech</div></div>
        <div class="info-item"><div class="info-k">Effectif</div><div class="info-v">~700 collaborateurs</div></div>
        <div class="info-item"><div class="info-k">Mon rôle</div><div class="info-v">Développeur alternant</div></div>
        <div class="info-item"><div class="info-k">Langues</div><div class="info-v">Français / Anglais</div></div>
      </div>`
  },

  /* ---- PROJETS 1A ---- */
  club_lecture: {
    title:'Club de Lecture',
    sub:'PHP · MySQL · 1ère Année',
    color:'cyan', icon:'📚',
    html:`
      <h2>📚 Club de Lecture</h2>
      <p class="modal-sub">Projet 1ère Année BTS SIO SLAM · PHP / MySQL / PDO / Apache (MAMP)</p>
      <p>Application web complète de gestion d'un <strong>club de lecture</strong> développée en PHP natif avec architecture en couches et accès base de données sécurisé via <strong>PDO</strong>.</p>
      <div class="callout">
        L'objectif était de concevoir une plateforme permettant à des membres d'un club de gérer leurs lectures, partager des avis et organiser des sessions collectives.
      </div>
      <h3>Fonctionnalités implémentées</h3>
      <ul>
        <li><strong>Authentification sécurisée</strong> : inscription avec <code>password_hash()</code>, connexion avec <code>password_verify()</code>, sessions PHP</li>
        <li><strong>Gestion des livres</strong> : ajout, affichage des livres enregistrés par les membres</li>
        <li><strong>Système d'avis et notation</strong> : notes de 1 à 5, commentaires, mise à jour des avis existants</li>
        <li><strong>Progression de lecture</strong> : suivi en pourcentage (0–100%) avec <code>INSERT ... ON DUPLICATE KEY UPDATE</code></li>
        <li><strong>Upload de documents PDF</strong> : upload sécurisé, stockage serveur, lien au livre</li>
        <li><strong>Téléchargement sécurisé</strong> : vérification d'accès avant envoi via <code>readfile()</code></li>
        <li><strong>Sessions / Lives</strong> : création de sessions (date, lieu, lien Zoom), inscription des membres</li>
        <li><strong>Gestion des rôles</strong> : admin, modérateur, utilisateur (accès différenciés)</li>
      </ul>
      <h3>Architecture</h3>
      <ul>
        <li>Configuration centralisée dans <code>config/database.php</code> (PDO, gestion d'exception)</li>
        <li>Pages publiques dans <code>public/</code>, configuration séparée</li>
        <li>Requêtes préparées sur toutes les interactions base de données (protection SQL injection)</li>
        <li>Redirections post-action pour éviter le double POST</li>
      </ul>
      <h3>Stack technique</h3>
      <div class="tag-row">
        <span class="tag">PHP 8</span><span class="tag">MySQL</span><span class="tag">PDO</span>
        <span class="tag">HTML5</span><span class="tag">CSS3</span>
        <span class="tag purple">Apache</span><span class="tag purple">MAMP</span><span class="tag green">Sessions PHP</span>
      </div>`
  },

  /* ---- ENTREPRISE ---- */
  datadog: {
    title:'Monitoring Datadog',
    sub:'Observabilité · Sentry · PRs',
    color:'purple', icon:'📊',
    html:`
      <h2>📊 Mission — Monitoring & Observabilité</h2>
      <p class="modal-sub">Brevo Paris · Datadog · Sentry · GitHub Pull Requests</p>
      <div class="callout purple">
        Mise en place et amélioration du système de monitoring de services internes chez Brevo, en utilisant <strong>Datadog</strong> pour les métriques et <strong>Sentry</strong> pour le tracking d'erreurs applicatives.
      </div>
      <h3>Contexte</h3>
      <p>Dans un environnement microservices à fort trafic, la visibilité sur l'état des applications est critique. Ma mission consistait à améliorer l'observabilité de plusieurs services et à produire des rapports structurés.</p>
      <h3>Datadog — Ce que j'ai fait</h3>
      <ul>
        <li>Configuration et amélioration de <strong>dashboards Datadog</strong> pour le monitoring temps réel</li>
        <li>Mise en place de <strong>monitors et alertes</strong> sur des seuils critiques (latence, error rate, throughput)</li>
        <li>Analyse des métriques de performance (p95, p99 response times)</li>
        <li>Suivi des logs applicatifs avec corrélation entre traces et logs</li>
      </ul>
      <h3>Sentry — Reports via Pull Requests</h3>
      <ul>
        <li>Analyse régulière des erreurs remontées par <strong>Sentry</strong></li>
        <li>Rédaction de <strong>rapports d'erreurs complets</strong> soumis via des Pull Requests GitHub documentées</li>
        <li>Classification des erreurs par criticité, fréquence et impact utilisateur</li>
        <li>Collaboration avec l'équipe Inde pour le suivi des correctifs</li>
      </ul>
      <h3>Compétences acquises</h3>
      <div class="tag-row">
        <span class="tag">Datadog</span><span class="tag">Sentry</span><span class="tag">APM</span>
        <span class="tag purple">GitHub PRs</span><span class="tag purple">Alerting</span>
        <span class="tag green">Observabilité</span><span class="tag green">Monitoring</span>
      </div>`
  },

  golang: {
    title:'Développement Golang',
    sub:'Backend · Microservices · Brevo',
    color:'cyan', icon:'⚙️',
    html:`
      <h2>⚙️ Mission — Développement en Golang</h2>
      <p class="modal-sub">Brevo Paris · Go · Microservices · API REST</p>
      <div class="callout">
        Développement de fonctionnalités backend en <strong>Go (Golang)</strong>, le langage principal des équipes d'ingénierie de Brevo pour les microservices haute performance.
      </div>
      <h3>Contexte</h3>
      <p>Brevo utilise massivement Go pour ses services backend qui traitent des millions d'emails et messages par jour. J'ai contribué au développement de fonctionnalités sur des services internes.</p>
      <h3>Ce que j'ai développé</h3>
      <ul>
        <li>Implémentation de <strong>fonctionnalités dans des microservices Go existants</strong></li>
        <li>Développement d'endpoints d'API REST avec les patterns Go idiomatiques</li>
        <li>Gestion des erreurs, logging structuré</li>
        <li>Écriture de <strong>tests unitaires</strong> avec le package <code>testing</code> natif de Go</li>
        <li>Utilisation de goroutines et channels pour le traitement concurrent</li>
        <li>Interaction avec des bases de données (queries, transactions)</li>
      </ul>
      <h3>Environnement technique</h3>
      <ul>
        <li>Versionning avec <strong>Git / GitHub</strong>, workflow de PRs avec code reviews</li>
        <li>CI/CD automatisé sur chaque PR</li>
        <li>Communication technique intégralement en <strong>anglais</strong> (équipes Paris + Inde)</li>
        <li>Containers <strong>Docker</strong>, orchestration Kubernetes</li>
      </ul>
      <h3>Stack</h3>
      <div class="tag-row">
        <span class="tag">Go 1.21+</span><span class="tag">REST API</span><span class="tag">Goroutines</span>
        <span class="tag purple">Docker</span><span class="tag purple">Kubernetes</span>
        <span class="tag green">Git</span><span class="tag green">CI/CD</span><span class="tag pink">Tests unitaires</span>
      </div>`
  },

  contacts: {
    title:'Contacts JSON + Terminal',
    sub:'Manipulation · Filtrage · macOS',
    color:'pink', icon:'🗃️',
    html:`
      <h2>🗃️ Mission — Manipulation de Contacts JSON</h2>
      <p class="modal-sub">Brevo Paris · JSON · Terminal macOS · Filtration de données</p>
      <div class="callout purple">
        Mission de traitement et de manipulation de <strong>données de contacts au format JSON</strong> via le terminal macOS, incluant des opérations de filtrage avancé.
      </div>
      <h3>Contexte</h3>
      <p>Brevo étant une plateforme CRM, la qualité et la manipulation des données de contacts sont au cœur du métier. Cette mission consistait à traiter des exports de contacts et à appliquer des filtrages précis.</p>
      <h3>Ce que j'ai réalisé</h3>
      <ul>
        <li>Lecture et parsing de <strong>fichiers JSON volumineux</strong> (listes de contacts)</li>
        <li>Filtration par critères multiples : statut, domaine email, date d'inscription, tags…</li>
        <li>Utilisation de <strong><code>jq</code></strong> (processeur JSON en ligne de commande) pour les transformations</li>
        <li>Scripts shell (zsh/bash) pour automatiser les opérations répétitives</li>
        <li>Export des résultats filtrés dans de nouveaux fichiers JSON ou CSV</li>
        <li>Validation de l'intégrité des données après transformation</li>
      </ul>
      <h3>Exemple de pipeline de filtrage</h3>
      <div class="callout">
        <code style="font-size:0.8rem;color:#00d4ff;">
          cat contacts.json | jq '.[] | select(.status == "active" and .email != null)'
        </code>
      </div>
      <h3>Outils utilisés</h3>
      <div class="tag-row">
        <span class="tag">JSON</span><span class="tag">jq</span><span class="tag">zsh / bash</span>
        <span class="tag purple">Terminal macOS</span><span class="tag purple">CSV</span>
        <span class="tag green">Automatisation</span><span class="tag pink">Data Quality</span>
      </div>`
  },

  /* ---- VEILLE ---- */
  vinted_bot: {
    title:'Agent IA – Vinted Bot',
    sub:'Veille Technologique · IA · Automation',
    color:'gold', icon:'🤖',
    html:`
      <h2>🤖 Veille Tech — Agent IA Vinted</h2>
      <p class="modal-sub">Étude de faisabilité · Intelligence Artificielle · Automation · Resell</p>
      <div class="callout" style="border-left-color:#ffd700;background:rgba(255,215,0,0.06)">
        Concept d'un <strong>agent IA autonome de reselling</strong> sur Vinted, capable de détecter les bonnes affaires, acheter, recevoir, photographer et revendre — le tout de manière automatisée.
      </div>
      <h3>Concept global</h3>
      <p>Cette veille technologique explore la combinaison de plusieurs technologies de pointe pour créer un cycle de reselling entièrement autonome sur des plateformes de seconde main comme Vinted.</p>
      <h3>Étapes du pipeline IA</h3>
      <ul>
        <li><strong>1. Scraping & surveillance</strong> : monitoring continu des nouvelles annonces Vinted via des agents IA qui analysent les listings en temps réel</li>
        <li><strong>2. Filtrage intelligent</strong> : l'agent évalue chaque annonce selon le prix marché, la condition de l'article, la qualité des photos, la description vendeur et le profil du vendeur (rating, historique)</li>
        <li><strong>3. Scoring d'authenticité</strong> : modèle de vision par ordinateur (Computer Vision) qui analyse les photos pour détecter les contrefaçons et évaluer l'état réel de l'article</li>
        <li><strong>4. Décision d'achat</strong> : si le score dépasse un seuil de rentabilité calculé (prix d'achat + marge souhaitée + frais d'envoi), l'agent déclenche l'achat automatiquement</li>
        <li><strong>5. Paiement sécurisé</strong> : connexion sécurisée à un compte bancaire via <strong>Open Banking API</strong> (PSD2) ou un wallet dédié — aucune donnée bancaire stockée en clair</li>
        <li><strong>6. Réception & photographie</strong> : à la réception du colis, un robot/système de scan capture des photos de l'article sous différents angles, organisées et éditées automatiquement (recadrage, correction colorimétrique)</li>
        <li><strong>7. Remise en vente</strong> : génération automatique d'une annonce avec description optimisée (via LLM), prix calculé par IA basé sur le marché actuel, et publication</li>
        <li><strong>8. Vente en 3–4 jours</strong> : grâce au pricing dynamique, l'article est vendu rapidement avec une marge nette positive</li>
      </ul>
      <h3>Technologies identifiées</h3>
      <div class="tag-row">
        <span class="tag">LLM / GPT</span><span class="tag">Computer Vision</span><span class="tag">Web Scraping</span>
        <span class="tag purple">Open Banking PSD2</span><span class="tag purple">API REST</span>
        <span class="tag green">Automation</span><span class="tag green">Pricing IA</span>
        <span class="tag pink">Image Processing</span><span class="tag" style="border-color:rgba(255,215,0,0.3);background:rgba(255,215,0,0.07);color:#ffd700;">Agent IA</span>
      </div>
      <h3>Points de vigilance</h3>
      <ul>
        <li>Respect des <strong>CGU de la plateforme</strong> (automation soumise à restrictions)</li>
        <li>Conformité <strong>RGPD</strong> pour toute donnée traitée</li>
        <li>Sécurité bancaire : Zero Trust, OAuth2, isolation des credentials</li>
        <li>Faux positifs du modèle d'authenticité → supervision humaine recommandée</li>
      </ul>`
  }
};

/* ============================================================
   SECTION SHELF DATA
============================================================ */
const SECTIONS = {
  parcours: {
    title: '🗺️ Mon Parcours',
    rows: [
      [
        { id:'bac',            color:'cyan',   icon:'📖', title:'Baccalauréat',        sub:'2021 – 2024' },
        { id:'bts',            color:'purple', icon:'🎓', title:'BTS SIO SLAM',         sub:'2024 – 2026' },
        { id:'brevo_parcours', color:'green',  icon:'🏢', title:'Brevo',                sub:'Alternance · Paris' }
      ]
    ]
  },
  'projets-1a': {
    title: '📁 Projets — 1ère Année',
    rows: [
      [
        { id:'club_lecture', color:'cyan', icon:'📚', title:'Club de Lecture', sub:'PHP · MySQL · PDO' }
      ]
    ]
  },
  entreprise: {
    title: '🏢 Missions chez Brevo',
    rows: [
      [
        { id:'datadog',  color:'purple', icon:'📊', title:'Monitoring Datadog',       sub:'Sentry · Reports · PRs' },
        { id:'golang',   color:'cyan',   icon:'⚙️', title:'Développement Go',         sub:'Backend · Microservices' },
        { id:'contacts', color:'pink',   icon:'🗃️', title:'Contacts JSON',            sub:'Filtrage · Terminal macOS' }
      ]
    ]
  },
  veille: {
    title: '🔭 Veille Technologique',
    rows: [
      [
        { id:'vinted_bot', color:'gold', icon:'🤖', title:'Agent IA — Vinted Bot', sub:'IA · Automation · Resell' }
      ]
    ]
  }
};

/* ============================================================
   SKILLS DATA
============================================================ */
const SKILLS = [
  {
    title:'💻 Langages & Web', color:'cyan',
    skills:[
      { name:'PHP 8', pct:75 },
      { name:'JavaScript (ES6+)', pct:68 },
      { name:'HTML5 / CSS3', pct:80 },
      { name:'Golang', pct:55 },
      { name:'SQL / MySQL', pct:70 }
    ]
  },
  {
    title:'⚙️ DevOps & Outils', color:'purple',
    skills:[
      { name:'Git / GitHub', pct:75 },
      { name:'Datadog', pct:65 },
      { name:'Sentry', pct:60 },
      { name:'Docker', pct:50 },
      { name:'Linux (CLI)', pct:65 }
    ]
  },
  {
    title:'🛠️ Frameworks & Libs', color:'pink',
    skills:[
      { name:'PDO (PHP)', pct:75 },
      { name:'API REST', pct:65 },
      { name:'jq (CLI JSON)', pct:60 },
      { name:'Bash / zsh', pct:55 }
    ]
  },
  {
    title:'🌍 Langues', color:'gold',
    langs: true,
    skills:[
      { name:'Français', dots:5 },
      { name:'Anglais', dots:4 },
      { name:'Espagnol', dots:2 }
    ]
  },
  {
    title:'🤝 Soft Skills', color:'green',
    skills:[
      { name:'Travail en équipe intl.', pct:90 },
      { name:'Communication anglaise', pct:85 },
      { name:'Adaptabilité', pct:88 },
      { name:'Curiosité technologique', pct:95 }
    ]
  },
  {
    title:'📋 Méthodes', color:'cyan',
    skills:[
      { name:'Agile / Scrum', pct:70 },
      { name:'Code Review / PRs', pct:72 },
      { name:'Monitoring / Observabilité', pct:65 }
    ]
  }
];

/* ============================================================
   BTS SIO — TABLEAU DE SYNTHÈSE DES COMPÉTENCES
============================================================ */
const BTS_SIO = [
  {
    code: 'C1',
    color: 'cyan',
    icon: '🗄️',
    title: 'Gérer le patrimoine informatique',
    desc: 'Recenser et identifier les ressources numériques, exploiter des référentiels, gérer le cycle de vie du parc informatique.',
    reals: [
      { label: 'Manipulation de contacts JSON', ctx: 'Brevo · Terminal macOS', tag: 'cyan' },
      { label: 'Filtrage et traitement de données', ctx: 'Scripts bash/zsh · jq', tag: 'cyan' },
      { label: 'Gestion base de données Club de Lecture', ctx: 'MySQL · PDO · PHP', tag: 'purple' }
    ]
  },
  {
    code: 'C2',
    color: 'purple',
    icon: '🛠️',
    title: 'Répondre aux incidents et aux demandes d\'assistance et d\'évolution',
    desc: 'Collecter, suivre et orienter les demandes, traiter les incidents, superviser et surveiller les systèmes.',
    reals: [
      { label: 'Monitoring applicatif Datadog', ctx: 'Brevo · Dashboards · Alertes', tag: 'purple' },
      { label: 'Reports d\'erreurs Sentry', ctx: 'Brevo · GitHub Pull Requests', tag: 'purple' },
      { label: 'Analyse et classification des incidents', ctx: 'Criticité · Fréquence · Impact', tag: 'pink' }
    ]
  },
  {
    code: 'C3',
    color: 'pink',
    icon: '🌐',
    title: 'Développer la présence en ligne de l\'organisation',
    desc: 'Participer à la valorisation de l\'image de l\'organisation sur les médias numériques, référencer les services en ligne.',
    reals: [
      { label: 'Développement Portfolio personnel', ctx: 'HTML · CSS · JavaScript · GitHub Pages', tag: 'cyan' },
      { label: 'Application web Club de Lecture', ctx: 'PHP · MySQL · Interface utilisateur', tag: 'pink' }
    ]
  },
  {
    code: 'C4',
    color: 'green',
    icon: '📋',
    title: 'Travailler en mode projet',
    desc: 'Analyser les objectifs et les modalités d\'organisation d\'un projet, planifier les activités, rendre compte de son activité.',
    reals: [
      { label: 'Développement Golang chez Brevo', ctx: 'Agile · Sprints · Stand-ups en anglais', tag: 'green' },
      { label: 'Projet Club de Lecture BTS', ctx: 'Conception · Développement · Livraison', tag: 'green' },
      { label: 'Code reviews & Pull Requests', ctx: 'GitHub · Collaboration internationale', tag: 'purple' }
    ]
  },
  {
    code: 'C5',
    color: 'gold',
    icon: '🚀',
    title: 'Mettre à disposition des utilisateurs un service informatique',
    desc: 'Réaliser les tests d\'intégration et d\'acceptation, déployer un service, accompagner les utilisateurs.',
    reals: [
      { label: 'Déploiement Club de Lecture', ctx: 'Apache · MAMP · Gestion des rôles utilisateurs', tag: 'cyan' },
      { label: 'Contribution aux microservices Brevo', ctx: 'Go · Services en production · CI/CD', tag: 'gold' },
      { label: 'Upload/download sécurisé de documents', ctx: 'PHP · Contrôle d\'accès · readfile()', tag: 'purple' }
    ]
  },
  {
    code: 'C6',
    color: 'green',
    icon: '📈',
    title: 'Organiser son développement professionnel',
    desc: 'Mettre en place son environnement d\'apprentissage personnel, gérer son identité professionnelle, développer son projet professionnel.',
    reals: [
      { label: 'Veille technologique — Agent IA Vinted', ctx: 'LLM · Computer Vision · Open Banking', tag: 'gold' },
      { label: 'Formation BTS SIO SLAM en alternance', ctx: 'Brevo Paris · Équipes internationales', tag: 'green' },
      { label: 'Développement de l\'anglais professionnel', ctx: 'Réunions · PRs · Communication Inde/Paris', tag: 'green' }
    ]
  }
];

/* ============================================================
   NAVIGATION
============================================================ */
let currentSection = 'home';

function showHome() {
  document.getElementById('section-home').classList.add('active');
  document.getElementById('shelf-world').classList.add('hidden');
  document.getElementById('section-competences').classList.add('hidden');
  currentSection = 'home';
  setActiveNav('home');
}

function showShelf(sectionKey) {
  const data = SECTIONS[sectionKey];
  if (!data) return;
  document.getElementById('section-home').classList.remove('active');
  document.getElementById('section-competences').classList.add('hidden');
  const world = document.getElementById('shelf-world');
  world.classList.remove('hidden');
  document.getElementById('shelf-title').textContent = data.title;
  currentSection = sectionKey;
  setActiveNav(sectionKey);
  renderShelf(data.rows);
}

function showCompetences() {
  document.getElementById('section-home').classList.remove('active');
  document.getElementById('shelf-world').classList.add('hidden');
  const comp = document.getElementById('section-competences');
  comp.classList.remove('hidden');
  currentSection = 'competences';
  setActiveNav('competences');
  renderSkills();
}

function setActiveNav(key) {
  document.querySelectorAll('.nav-item').forEach(el => {
    el.classList.toggle('active', el.dataset.section === key || (key.startsWith('projets') && el.dataset.section === 'projets'));
  });
}

/* ============================================================
   SHELF RENDERER
============================================================ */
function renderShelf(rows) {
  const room = document.getElementById('shelf-room');
  room.innerHTML = '';
  room.classList.remove('entering');
  void room.offsetWidth; // reflow
  room.classList.add('entering');

  rows.forEach((items, ri) => {
    const rowEl = document.createElement('div');
    rowEl.className = 'shelf-row';

    const topBoard = document.createElement('div');
    topBoard.className = 'shelf-board';
    rowEl.appendChild(topBoard);

    const itemsEl = document.createElement('div');
    itemsEl.className = 'shelf-items';

    items.forEach((item, ii) => {
      const card = document.createElement('div');
      card.className = 'shelf-card';
      card.dataset.color = item.color;
      card.style.animationDelay = `${ri * 0.3 + ii * 0.12}s`;

      card.innerHTML = `
        <div class="shelf-card-face">
          <div class="card-icon">${item.icon}</div>
          <div class="card-title">${item.title}</div>
          <div class="card-sub">${item.sub}</div>
          <span class="card-hint">Cliquer pour voir →</span>
        </div>`;

      setTimeout(() => card.classList.add('appeared'), (ri * 300 + ii * 120));
      card.addEventListener('click', () => openModal(item.id));
      itemsEl.appendChild(card);
    });

    rowEl.appendChild(itemsEl);

    const botBoard = document.createElement('div');
    botBoard.className = 'shelf-board';
    rowEl.appendChild(botBoard);

    room.appendChild(rowEl);
  });
}

/* ============================================================
   MODAL
============================================================ */
function openModal(id) {
  const data = CONTENT[id];
  if (!data) return;
  document.getElementById('modal-body').innerHTML = data.html;
  document.getElementById('modal').classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}
function closeModal() {
  document.getElementById('modal').classList.add('hidden');
  document.body.style.overflow = '';
}

/* ============================================================
   SKILLS RENDERER
============================================================ */
function renderSkills() {
  const grid = document.getElementById('comp-grid');
  grid.innerHTML = '';

  // ---- Section header: compétences techniques ----
  const h1 = document.createElement('div');
  h1.className = 'comp-section-label';
  h1.innerHTML = '<span>⬡</span> Compétences Techniques';
  grid.appendChild(h1);

  SKILLS.forEach((cat, ci) => {
    const card = document.createElement('div');
    card.className = 'comp-card';
    card.style.animationDelay = `${ci * 0.08}s`;

    let inner = `<div class="comp-card-title" style="color:var(--${cat.color});text-shadow:0 0 10px var(--${cat.color})">${cat.title}</div>`;

    if (cat.langs) {
      cat.skills.forEach(s => {
        const dots = Array.from({length:5}, (_,i) => `<div class="lang-dot${i < s.dots ? ' filled' : ''}"></div>`).join('');
        inner += `<div class="lang-row"><span class="lang-name">${s.name}</span><div class="lang-dots">${dots}</div></div>`;
      });
    } else {
      cat.skills.forEach(s => {
        inner += `
          <div class="skill-row">
            <div class="skill-label"><strong>${s.name}</strong><span>${s.pct}%</span></div>
            <div class="skill-bar-bg">
              <div class="skill-bar ${cat.color}" style="width:0%" data-target="${s.pct}"></div>
            </div>
          </div>`;
      });
    }

    card.innerHTML = inner;
    grid.appendChild(card);
  });

  // ---- Section header: BTS SIO ----
  const h2 = document.createElement('div');
  h2.className = 'comp-section-label bts-label';
  h2.innerHTML = '<span>◈</span> Tableau de Synthèse BTS SIO — Réalisations Professionnelles';
  grid.appendChild(h2);

  // ---- BTS SIO competency cards ----
  BTS_SIO.forEach((c, ci) => {
    const card = document.createElement('div');
    card.className = 'comp-card bts-card';
    card.style.animationDelay = `${(SKILLS.length + ci) * 0.08}s`;

    const tagColor = (t) => {
      const map = { cyan:'rgba(0,212,255,0.12)', purple:'rgba(123,47,255,0.12)', pink:'rgba(255,0,110,0.12)', green:'rgba(0,255,136,0.12)', gold:'rgba(255,215,0,0.12)' };
      const border = { cyan:'rgba(0,212,255,0.4)', purple:'rgba(123,47,255,0.4)', pink:'rgba(255,0,110,0.4)', green:'rgba(0,255,136,0.4)', gold:'rgba(255,215,0,0.4)' };
      const col = { cyan:'#00d4ff', purple:'#7b2fff', pink:'#ff006e', green:'#00ff88', gold:'#ffd700' };
      return `background:${map[t]};border:1px solid ${border[t]};color:${col[t]}`;
    };

    const realsHtml = c.reals.map(r => `
      <div class="bts-real">
        <div class="bts-real-name">${r.label}</div>
        <div class="bts-real-ctx">${r.ctx}</div>
        <span class="bts-real-tag" style="${tagColor(r.tag)}">${r.ctx.split('·')[0].trim()}</span>
      </div>`).join('');

    card.innerHTML = `
      <div class="bts-card-header">
        <div class="bts-code" style="color:var(--${c.color});border-color:var(--${c.color});box-shadow:0 0 10px var(--${c.color})">${c.code}</div>
        <div class="bts-icon">${c.icon}</div>
        <div class="bts-card-title" style="color:var(--${c.color})">${c.title}</div>
      </div>
      <p class="bts-desc">${c.desc}</p>
      <div class="bts-reals-label">Réalisations associées</div>
      <div class="bts-reals">${realsHtml}</div>`;

    grid.appendChild(card);
  });

  // Animate bars after brief delay
  setTimeout(() => {
    document.querySelectorAll('.skill-bar[data-target]').forEach(bar => {
      bar.style.width = bar.dataset.target + '%';
    });
  }, 200);
}

/* ============================================================
   LOADER
============================================================ */
function initLoader() {
  setTimeout(() => {
    document.getElementById('loader').classList.add('gone');
    setTimeout(() => typeStep(), 200);
  }, 2200);
}

/* ============================================================
   EVENT LISTENERS
============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  // Canvas
  new NebulaCanvas(document.getElementById('bg-canvas'));

  // Loader
  initLoader();

  // Nav items
  document.querySelectorAll('.nav-item:not(.has-sub)').forEach(item => {
    item.addEventListener('click', () => {
      const s = item.dataset.section;
      if (s === 'home') showHome();
      else if (s === 'competences') showCompetences();
      else if (SECTIONS[s]) showShelf(s);
      // Close mobile menu
      document.getElementById('nav-menu').classList.remove('open');
    });
  });

  // Submenu items
  document.querySelectorAll('.sub-item:not(.disabled)').forEach(item => {
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      const s = item.dataset.section;
      if (SECTIONS[s]) showShelf(s);
      document.getElementById('nav-menu').classList.remove('open');
    });
  });

  // Logo → home
  document.querySelector('.nav-logo').addEventListener('click', showHome);

  // Back buttons
  document.getElementById('back-btn').addEventListener('click', showHome);
  document.getElementById('comp-back-btn').addEventListener('click', showHome);

  // Modal close
  document.getElementById('modal-close').addEventListener('click', closeModal);
  document.getElementById('modal').addEventListener('click', e => {
    if (e.target === document.getElementById('modal')) closeModal();
  });

  // Keyboard Escape
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

  // Hamburger
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('nav-menu').classList.toggle('open');
  });

});
