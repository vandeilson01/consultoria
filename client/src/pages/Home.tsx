import { FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  BrainCircuit,
  Check,
  ChevronRight,
  CloudCog,
  Code2,
  Container,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Menu,
  Network,
  Send,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Workflow,
  X,
} from "lucide-react";
import { toast } from "sonner";
import * as THREE from "three";

const whatsapp = "https://wa.me/5598984779021?text=Olá%20Vandeilson!%20Quero%20falar%20sobre%20uma%20consultoria%20em%20TI.";
const contactEmail = "vandeilson.of@gmail.com";
const linkedin = "https://www.linkedin.com/in/vandeilson-fernandes-417934178/";

const services = [
  { number: "01", icon: Code2, title: "Desenvolvimento de sistemas", text: "Aplicações web, APIs e plataformas sob medida para resolver gargalos reais do negócio.", tags: ["Laravel", "React", "Python"] },
  { number: "02", icon: Workflow, title: "Automação empresarial", text: "Integrações que conectam ferramentas, reduzem tarefas manuais e dão ritmo à operação.", tags: ["n8n", "WhatsApp", "APIs"] },
  { number: "03", icon: BrainCircuit, title: "Inteligência artificial", text: "Assistentes, agentes e fluxos inteligentes aplicados ao atendimento e aos processos.", tags: ["Agentes", "IA aplicada", "Dados"] },
  { number: "04", icon: ServerCog, title: "Infraestrutura e DevOps", text: "Ambientes Linux seguros, organizados e preparados para colocar software em produção.", tags: ["Docker", "Nginx", "CI/CD"] },
  { number: "05", icon: ShieldCheck, title: "Governança e Compliance em TI", text: "Diagnóstico, políticas e boas práticas para tornar a tecnologia mais segura, organizada e alinhada ao negócio.", tags: ["Governança", "Compliance", "Segurança"] },
];

const projects = [
  { type: "AUTOMAÇÃO + IA", title: "Assistente de WhatsApp", text: "Fluxo de atendimento inteligente conectando n8n, Evolution API, Redis e IA para responder com contexto.", tech: "n8n · Evolution API · Redis", accent: "blue", url: "https://github.com/vandeilson01/n8n_assistente_whatsapp" },
  { type: "DESENVOLVIMENTO REACT", title: "Documentation React", text: "Repositório de documentação e estudos práticos para desenvolvimento de interfaces modernas com React.", tech: "React · JavaScript · Front-end", accent: "dark", url: "https://github.com/vandeilson01/documentation-REACT" },
  { type: "APLICAÇÃO DESKTOP", title: "Agenda Consulta", text: "Sistema de agenda desenvolvido com Electron e JavaScript para organizar consultas e rotinas de atendimento.", tech: "Electron · JavaScript · Gestão", accent: "light", url: "https://github.com/vandeilson01/AgendaConsulta_Electron-JavaScript" },
  { type: "EDUCAÇÃO EM TECNOLOGIA", title: "Aula de Flutter", text: "Material prático para aprendizado e desenvolvimento de aplicações multiplataforma com Flutter.", tech: "Flutter · Dart · Mobile", accent: "blue", url: "https://github.com/vandeilson01/flutter" },
];

const timeline = [
  ["2026", "Pós-graduação em Tecnologia da Informação", "Faculdade de Minas"],
  ["Atual", "Professor de TI", "Estado do Maranhão · Educação tecnológica, robótica e design"],
  ["2020 — atual", "CEO e cofundador técnico", "OrderTrace · Mais Pacientes Brasil · Agenda Consulta"],
  ["2018 — 2022", "Bacharelado em Ciência da Computação", "Faculdade Pitágoras"],
];

const technologyGroups = [
  { title: "Linguagens", items: ["PHP", "Python", "JavaScript", "TypeScript", "Java", "Dart"] },
  { title: "Frameworks e desenvolvimento", items: ["Laravel", "Symfony", "CodeIgniter", "React.js", "Spring Boot", "Drupal"] },
  { title: "Infraestrutura e cloud", items: ["Linux", "Docker", "Nginx", "Portainer", "AWS", "CI/CD"] },
  { title: "Dados e versionamento", items: ["PostgreSQL", "MySQL", "Git", "GitHub Actions", "APIs REST", "Integrações"] },
  { title: "Automação e inteligência", items: ["n8n", "Evolution API", "Agentes de IA", "Automação de processos", "WhatsApp", "Redis"] },
];

function ThreeNetwork() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const host = canvas.parentElement;
    if (!host) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.z = 7;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);

    const network = new THREE.Group();
    const nodes: THREE.Vector3[] = [];
    const nodeCount = 14;
    for (let i = 0; i < nodeCount; i += 1) {
      const angle = (i / nodeCount) * Math.PI * 2;
      nodes.push(new THREE.Vector3(Math.cos(angle) * (2.05 + (i % 3) * 0.14), Math.sin(angle) * 1.23, (i % 2) * 0.18 - 0.09));
    }
    const nodeGeometry = new THREE.SphereGeometry(0.055, 12, 12);
    nodes.forEach((position, index) => {
      const material = new THREE.MeshBasicMaterial({ color: index % 3 === 0 ? 0x9cb2ff : 0x4e78ff, transparent: true, opacity: 0.9 });
      const node = new THREE.Mesh(nodeGeometry, material);
      node.position.copy(position);
      network.add(node);
    });
    const linePositions: number[] = [];
    nodes.forEach((node, index) => {
      const next = nodes[(index + 1) % nodeCount];
      linePositions.push(node.x, node.y, node.z, next.x, next.y, next.z);
      if (index % 3 === 0) linePositions.push(node.x, node.y, node.z, 0, 0, 0);
    });
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    network.add(new THREE.LineSegments(lineGeometry, new THREE.LineBasicMaterial({ color: 0x6f8fff, transparent: true, opacity: 0.25 })));
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.33, 1), new THREE.MeshBasicMaterial({ color: 0x2457f5, wireframe: true, transparent: true, opacity: 0.9 }));
    network.add(core);
    scene.add(network);

    const resize = () => {
      const { width, height } = host.getBoundingClientRect();
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    let frame = 0;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      network.rotation.y += 0.0018;
      network.rotation.x = Math.sin(Date.now() * 0.00035) * 0.06;
      core.rotation.z -= 0.006;
      renderer.render(scene, camera);
    };
    animate();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      nodeGeometry.dispose();
      lineGeometry.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="three-canvas" aria-hidden="true" />;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sending, setSending] = useState(false);

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSending(true);
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent(`Solicitação de consultoria — ${data.get("name")}`);
    const body = encodeURIComponent(`Olá, Vandeilson!\n\nNome: ${data.get("name")}\nE-mail: ${data.get("email")}\nEmpresa: ${data.get("company") || "Não informado"}\n\nComo posso ajudar:\n${data.get("message")}`);
    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    setTimeout(() => { setSending(false); toast.success("Sua mensagem foi preparada no seu aplicativo de e-mail."); }, 500);
  }

  return (
    <div className="site-shell">
      <header className="site-header">
        <a href="#inicio" className="brand" onClick={() => setMenuOpen(false)}><span className="brand-mark">VF</span><span>Vandeilson Fernandes</span></a>
        <button className="menu-toggle" aria-label="Abrir menu" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"}>
          <a href="#servicos" onClick={() => setMenuOpen(false)}>Serviços</a><a href="#sobre" onClick={() => setMenuOpen(false)}>Sobre</a><a href="#projetos" onClick={() => setMenuOpen(false)}>Projetos</a><a href="#experiencia" onClick={() => setMenuOpen(false)}>Experiência</a><a href="#tecnologias" onClick={() => setMenuOpen(false)}>Tecnologias</a>
          <a className="nav-cta" href="#contato" onClick={() => setMenuOpen(false)}>Falar sobre um projeto <ArrowUpRight size={16} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> CONSULTORIA EM TECNOLOGIA DA INFORMAÇÃO</div>
            <h1>Tecnologia que <em>organiza</em> o próximo passo.</h1>
            <p className="hero-lead">Desenvolvimento de sistemas, automação de processos e soluções inteligentes para empresas que desejam evoluir com clareza.</p>
            <div className="hero-actions"><a href="#contato" className="button button-primary">Solicitar uma consultoria <ArrowUpRight size={18} /></a><a href="#projetos" className="text-link">Ver projetos <ChevronRight size={17} /></a></div>
            <div className="hero-proof"><div className="proof-avatars"><span>VF</span><span>8+</span><span>TI</span></div><p><strong>Mais de 8 anos</strong><br />construindo soluções digitais</p></div>
          </div>
          <div className="hero-visual hero-photo-visual" aria-label="Foto de Vandeilson Fernandes, professor de TI e consultor de tecnologia"><img className="hero-photo" src="/profile-vandeilson-hd.png" alt="Vandeilson Fernandes, professor de TI e consultor de tecnologia" /><div className="photo-badge"><span className="live-dot" /><span>PROFESSOR DE TI E<br />CONSULTOR<br />DE TECNOLOGIA</span></div></div>
        </section>

        <section className="animation-section"><div className="animation-heading"><div className="section-kicker">VISÃO EM MOVIMENTO</div><h2>Estratégia +<br /><span>execução.</span></h2><p>Da arquitetura à entrega, cada parte da solução precisa conversar com a próxima.</p></div><div className="hero-visual animation-visual" aria-label="Animação visual de uma arquitetura de solução"><ThreeNetwork /><div className="visual-grid" /><div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="core-card"><span className="core-icon"><Network size={25} /></span><span className="mono-label">CORE / SOLUTION</span><strong>Estratégia + execução</strong><small>da ideia à operação</small></div><div className="float-card card-top"><Code2 size={17} /><span>SOFTWARE</span><b>Construir</b></div><div className="float-card card-right"><Sparkles size={17} /><span>AUTOMAÇÃO</span><b>Conectar</b></div><div className="float-card card-bottom"><CloudCog size={17} /><span>INFRA</span><b>Evoluir</b></div><div className="visual-caption"><span className="live-dot" /> São Luís · Brasil <span className="caption-line" /> 2026</div></div></section>

        <section className="marquee-strip" aria-label="Software, automação, infraestrutura, inteligência artificial e governança"><div className="marquee-track"><div className="marquee-group"><span>SOFTWARE</span><span>AUTOMAÇÃO</span><span>INFRAESTRUTURA</span><span>INTELIGÊNCIA ARTIFICIAL</span><span>GOVERNANÇA</span></div><div className="marquee-group" aria-hidden="true"><span>SOFTWARE</span><span>AUTOMAÇÃO</span><span>INFRAESTRUTURA</span><span>INTELIGÊNCIA ARTIFICIAL</span><span>GOVERNANÇA</span></div></div></section>

        <section className="section services-section" id="servicos">
          <div className="section-intro"><div><div className="section-kicker">01 / COMO POSSO AJUDAR</div><h2>Menos complexidade.<br /><span>Mais avanço.</span></h2></div><p>Você não precisa escolher a tecnologia antes de entender o problema. A consultoria começa pelo contexto e termina em uma solução que faz sentido para sua operação.</p></div>
          <div className="services-grid">{services.map(({ number, icon: Icon, title, text, tags }) => <article className="service-card" key={number}><div className="card-topline"><span>{number}</span><Icon size={23} /></div><h3>{title}</h3><p>{text}</p><div className="tag-row">{tags.map(tag => <span key={tag}>{tag}</span>)}</div></article>)}</div>
        </section>

        <section className="section about-section" id="sobre">
          <div className="about-aside"><div className="aside-note"><span>São Luís — MA</span><span>Disponível para novos projetos</span></div></div>
          <div className="about-content"><div className="section-kicker">02 / SOBRE O CONSULTOR</div><h2>Não é só sobre<br /><span>escrever código.</span></h2><p className="large-paragraph">É sobre entender onde a tecnologia pode destravar o seu negócio — e ter repertório para fazer isso acontecer.</p><p>Sou bacharel em Ciência da Computação e atuo atualmente com Tecnologia da Informação, robótica e design, conectando educação, criatividade e prática tecnológica no dia a dia.</p><p>Minha trajetória combina desenvolvimento Full Stack, arquitetura, infraestrutura, liderança técnica e educação. Atuo da concepção à implantação: traduzo necessidades de negócio em sistemas, integrações e automações sustentáveis.</p><div className="credential-row"><div><strong>8+</strong><span>anos em tecnologia</span></div><div><strong>TI + Robótica</strong><span>atuação atual</span></div><div><strong>Design</strong><span>criatividade aplicada</span></div></div></div>
        </section>

        <section className="section projects-section" id="projetos"><div className="section-intro"><div><div className="section-kicker">03 / EXPERIÊNCIA PRÁTICA</div><h2>Projetos que<br /><span>viraram solução.</span></h2></div><a className="text-link" href="https://github.com/vandeilson01" target="_blank" rel="noreferrer">Explorar GitHub <ArrowUpRight size={17} /></a></div><div className="projects-grid">{projects.map((project, index) => <a className={`project-card ${project.accent}`} href={project.url} target="_blank" rel="noreferrer" key={project.title}><div className="project-number">0{index + 1}</div><div className="project-visual"><div className="project-lines" /><span>{project.accent === "dark" ? <GraduationCap size={42} /> : project.accent === "blue" ? <BrainCircuit size={42} /> : <Container size={42} />}</span></div><div className="project-copy"><div className="project-type">{project.type}</div><h3>{project.title}</h3><p>{project.text}</p><div className="project-tech">{project.tech} <ArrowUpRight size={13} /></div></div></a>)}</div></section>

        <section className="section experience-section" id="experiencia"><div className="experience-heading"><div className="section-kicker">04 / TRAJETÓRIA</div><h2>Experiência que<br /><span>conecta pontos.</span></h2><p>Desenvolvedor, líder técnico, empreendedor e professor. Perspectivas diferentes para decisões mais completas.</p></div><div className="timeline">{timeline.map(([date, title, place]) => <div className="timeline-item" key={date}><span className="timeline-date">{date}</span><span className="timeline-dot" /><div><h3>{title}</h3><p>{place}</p></div></div>)}</div></section>

        <section className="section stack-section" id="tecnologias"><div className="section-intro"><div><div className="section-kicker">05 / STACK DE TRABALHO</div><h2>Ferramentas para<br /><span>tirar ideias do papel.</span></h2></div><p>Uma visão ampla da tecnologia permite escolher a ferramenta certa para cada contexto — do código à infraestrutura, da automação à inteligência.</p></div><div className="stack-grid">{technologyGroups.map(group => <article className="stack-card" key={group.title}><h3>{group.title}</h3><div className="stack-tags">{group.items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div></section>

        <section className="contact-section" id="contato"><div className="contact-copy"><div className="section-kicker light-kicker">06 / VAMOS CONVERSAR</div><h2>Seu próximo avanço<br /><em>começa com uma conversa.</em></h2><p>Conte um pouco sobre o desafio. Eu retorno com perguntas, caminhos possíveis e o próximo passo mais claro.</p><div className="contact-links"><a href={`mailto:${contactEmail}`}><Mail size={18} /> {contactEmail}</a><a href={whatsapp} target="_blank" rel="noreferrer"><Send size={18} /> WhatsApp · (98) 98477-9021</a><a href={linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} /> LinkedIn</a></div></div><form className="contact-form" onSubmit={submitForm}><div className="form-row"><label>Seu nome<input name="name" required placeholder="Como posso te chamar?" /></label><label>E-mail<input type="email" name="email" required placeholder="voce@empresa.com" /></label></div><label>Empresa <span className="optional">opcional</span><input name="company" placeholder="Nome da empresa" /></label><label>Como posso ajudar?<textarea name="message" required rows={4} placeholder="Descreva brevemente o desafio ou projeto..." /></label><button className="button button-light" type="submit" disabled={sending}>{sending ? "Preparando mensagem..." : "Enviar solicitação"} <ArrowUpRight size={18} /></button><small>Ao enviar, seu aplicativo de e-mail será aberto com a mensagem pronta.</small></form></section>
      </main>

      <footer className="site-footer"><div className="brand"><span className="brand-mark">VF</span><span>Vandeilson Fernandes</span></div><p>Consultoria em TI · Software · Automação · IA</p><div className="footer-social"><a href={linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><a href="https://github.com/vandeilson01" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a><a href={`mailto:${contactEmail}`} aria-label="E-mail"><Mail size={18} /></a></div><span className="footer-copy">© 2026 Vandeilson Fernandes</span></footer>
      <a className="floating-whatsapp" href={whatsapp} target="_blank" rel="noreferrer" aria-label="Falar pelo WhatsApp"><Send size={20} /></a>
    </div>
  );
}
