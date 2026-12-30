import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Github, Search, X, ScanFace, Files, ChevronRight } from "lucide-react";
import { clearHoverAccent, setHoverAccent } from "../three/sceneStore";
import Inspect3DButton from "../components/Inspect3DButton";
import { categories, githubProfile, projects } from "./projectData";
import "./projects.css";

const articles = {
  CodeLens: "reviewing-python-without-running-it",
  SpamShield: "spam-classifier-thresholds",
  DocNexa: "scanned-pdf-to-human-approval",
  HouseSense: "four-features-home-sale-price",
  FaceAuth: "evaluating-face-verification",
  "Know You": "repository-data-to-3d-city",
};

function Preview({ project }) {
  const livePreview = useRef(null);

  useEffect(() => {
    const container = livePreview.current;
    if (!container || !project.live) return undefined;

    const frame = container.querySelector("iframe");
    const resize = () => {
      frame.style.transform = "scale(" + container.clientWidth / 1180 + ")";
    };
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    resize();

    return () => observer.disconnect();
  }, [project.live]);

  if (project.live) {
    return (
      <div ref={livePreview} className="lab-live-preview">
        {project.preview && (
          <img src={project.preview} alt="" aria-hidden="true"
            loading="lazy" decoding="async" width="1180" height="780" />
        )}
        <iframe src={project.live} title={project.name + " live project preview"}
          loading="lazy" referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups" />
        <a className="lab-preview-open" href={project.live} target="_blank" rel="noopener noreferrer">
          Open live preview <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      </div>
    );
  }

  if (project.preview) {
    return (
      <img src={project.preview} alt={project.name + " application preview"}
        loading="lazy" decoding="async" width="1180" height="780" className="lab-preview" />
    );
  }

  const Icon = project.name === "FaceAuth" ? ScanFace : Files;
  return (
    <div className="lab-diagram">
      <div className="flex items-center gap-3 font-bold text-sm">
        <Icon size={28} aria-hidden="true" /> System workflow
      </div>
      <ol className="flex flex-wrap gap-2 items-center mt-5">
        {project.steps.map((step, index) => (
          <li key={step} className="inline-flex items-center gap-2">
            {index > 0 && <ChevronRight size={15} aria-hidden="true" />}
            <span className="lab-step">{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function SourceLinks({ project }) {
  const article = articles[project.name];
  return (
    <>
      <a className="lab-link" href={project.github} target="_blank" rel="noopener noreferrer"
        aria-label={"GitHub source for " + project.name}>
        <Github size={16} aria-hidden="true" /> GitHub
      </a>
      {project.live && (
        <a className="lab-link" href={project.live} target="_blank" rel="noopener noreferrer"
          aria-label={"Live demo of " + project.name}>
          Live demo <ArrowUpRight size={16} aria-hidden="true" />
        </a>
      )}
      {article && (
        <a className="lab-link" href={import.meta.env.BASE_URL + "blog/" + article + "/"}
          aria-label={"Read the Lab Notes article for " + project.name}>
          Read article <ArrowRight size={15} aria-hidden="true" />
        </a>
      )}
    </>
  );
}

function FeaturedCard({ project, onSelect }) {
  return (
    <article className="lab-card" onMouseEnter={() => setHoverAccent("#6366f1", 0.7)} onMouseLeave={clearHoverAccent}>
      <Preview project={project} />
      <div className="lab-card-body">
        <p className="lab-category">{project.category}</p>
        <h3 className="text-3xl font-black tracking-tight mt-1">{project.name}</h3>
        <p className="lab-copy mt-3">{project.lead}</p>
        <ul className="flex flex-wrap gap-2 my-4" aria-label={"Technology used in " + project.name}>
          {project.stack.map(item => <li className="lab-tag" key={item}>{item}</li>)}
        </ul>
        <div className="flex flex-wrap gap-2 mt-auto">
          <button className="lab-action" type="button" aria-haspopup="dialog"
            aria-label={"Case study for " + project.name} onClick={event => onSelect(project, event.currentTarget)}>
            Case study <ArrowRight size={15} aria-hidden="true" />
          </button>
          <SourceLinks project={project} />
        </div>
      </div>
    </article>
  );
}

function CaseStudy({ project, opener, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    const element = dialog.current;
    const overflow = document.body.style.overflow;
    element.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element.close();
      document.body.style.overflow = overflow;
      opener?.focus({ preventScroll: true });
    };
  }, [opener]);

  return (
    <dialog ref={dialog} aria-labelledby="lab-case-title" onCancel={onClose}
      className="lab-dialog" onClick={event => { if (event.target === dialog.current) onClose(); }}>
      <div className="p-5 sm:p-8">
        <div className="flex justify-between gap-3 items-start mb-5">
          <div>
            <p className="lab-category">{project.category}</p>
            <h2 id="lab-case-title" className="text-3xl sm:text-5xl font-black tracking-tight mt-1">{project.name}</h2>
          </div>
          <button type="button" aria-label="Close case study" className="lab-link shrink-0" onClick={onClose}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <Preview project={project} />
        <ul className="flex flex-wrap gap-2 mt-5">{project.stack.map(item => <li key={item} className="lab-tag">{item}</li>)}</ul>
        {[
          ["Problem", project.problem],
          ["How it works", project.approach],
          ["Evidence and evaluation", project.evidence],
          ["Limitations", project.scope],
        ].map(([title, copy]) => (
          <div className="mt-5" key={title}>
            <h3 className="font-extrabold text-lg">{title}</h3>
            <p className="lab-copy">{copy}</p>
          </div>
        ))}
        {project.image && (
          <ol aria-label="Workflow" className="flex flex-wrap gap-2 mt-5">
            {project.steps.map(step => <li className="lab-tag" key={step}>{step}</li>)}
          </ol>
        )}
        <div className="flex flex-wrap gap-3 mt-6"><SourceLinks project={project} /></div>
      </div>
    </dialog>
  );
}

function Explorer({ onSelect }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [source, setSource] = useState("All");
  const keyword = query.trim().toLowerCase();
  const results = projects.filter(project =>
    (category === "All" || project.category === category) &&
    (source === "All" || project.source === source) &&
    [project.name, project.category, project.lead, ...project.stack].join(" ").toLowerCase().includes(keyword)
  );

  function reset() {
    setQuery("");
    setCategory("All");
    setSource("All");
  }

  return (
    <section className="mt-20 md:mt-28" aria-labelledby="project-explorer">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <h3 id="project-explorer" className="text-4xl md:text-5xl font-black tracking-tighter">Project Explorer</h3>
        <a className="lab-link" href={githubProfile} target="_blank" rel="noopener noreferrer">
          <Github size={17} aria-hidden="true"/> Explore my GitHub <ArrowUpRight size={15} aria-hidden="true"/>
        </a>
      </div>
      <div className="lab-filters">
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-3">
          <label className="lab-field">
            <Search size={19} aria-hidden="true" className="shrink-0"/>
            <span className="sr-only">Search projects and technologies</span>
            <input className="bg-transparent w-full min-w-0" type="search" placeholder="Search by project or technology"
              value={query} onChange={e => setQuery(e.target.value)} />
          </label>
          <label className="lab-field">
            <span>Type</span>
            <select aria-label="Project type" value={source} onChange={e => setSource(e.target.value)}>
              <option value="All">All repositories</option>
              <option value="Local ML">Python ML prototypes</option>
              <option value="Existing GitHub">Web applications</option>
            </select>
          </label>
        </div>
        <div role="group" aria-label="Filter by technical focus" className="flex flex-wrap gap-2 mt-4">
          {["All", ...categories].map(item => (
            <button type="button" key={item} className="lab-filter" aria-pressed={category === item}
              onClick={() => setCategory(item)}>{item}</button>
          ))}
        </div>
        <div className="flex justify-between items-center mt-4 gap-3">
          <p role="status" className="text-sm font-semibold">{results.length} {results.length === 1 ? "project" : "projects"}</p>
          <button type="button" className="lab-reset" onClick={reset}>Reset filters</button>
        </div>
      </div>
      <ul className="lab-results" aria-label="Project results" data-project-results>
        {results.map(project => (
          <li key={project.repo || project.name} className="lab-row">
            <div className="min-w-0">
              <p className="lab-category">{project.category}</p>
              <h4 className="text-xl font-extrabold tracking-tight">{project.name}</h4>
            </div>
            <div>
              <p className="lab-copy text-sm">{project.lead}</p>
              <p className="text-xs mt-1 text-[var(--text-muted)]">{project.stack.join(" · ")}</p>
            </div>
            <div className="flex items-center flex-wrap gap-2">
              <button type="button" className="lab-reset" aria-haspopup="dialog"
                aria-label={"Details for " + project.name} onClick={event => onSelect(project, event.currentTarget)}>Details</button>
              <SourceLinks project={project} />
            </div>
          </li>
        ))}
      </ul>
      {!results.length && <p className="py-8 text-center font-medium">No projects match these filters. Try a different keyword or reset the filters.</p>}
    </section>
  );
}

export default function Projects() {
  const [selected, setSelected] = useState(null);
  const featured = projects.slice(0, 6);
  const openStudy = (project, opener) => setSelected({ project, opener });
  return (
    <section id="projects" className="section-container py-32" aria-labelledby="lab-title">
      <div aria-hidden="true" className="text-watermark">Lab</div>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div className="min-w-0">
          <h2 id="lab-title" className="font-black tracking-tighter leading-none">AI &amp; Software Engineering Lab</h2>
          <p className="lab-intro text-lg md:text-xl mt-5 text-[var(--text-secondary)] max-w-2xl">
            I build software that helps people review code, approve documents and flag spam. Explore the design choices and test results behind each project.
          </p>
        </div>
        <Inspect3DButton section="projects" accent="#f43f5e" className="self-start md:self-auto shrink-0"/>
      </div>
      <div className="lab-featured">
        {featured.map(project => <FeaturedCard key={project.name} project={project} onSelect={openStudy}/>)}
      </div>
      <Explorer onSelect={openStudy} />
      {selected && <CaseStudy project={selected.project} opener={selected.opener} onClose={() => setSelected(null)} />}
    </section>
  );
}
