import { useState, useMemo } from 'react';
import { Compass, Satellite, Database, Code2, X } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolioData';

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="projects" className="bg-white border-y border-slate-200 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Projects &amp; Core Competencies</h2>
          <p className="mt-2 text-slate-600">
            Explore selected works across field surveying, remote sensing, GIS programming, and full-stack web engineering.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {([
            'All',
            'Land & Engineering Surveying',
            'GIS & Remote Sensing',
            'GIS Programming',
            'Web Design & Development',
            'General Coding',
          ] as ProjectCategory[]).map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#f8fafc] shadow-sm hover:shadow-md hover:border-teal-300 transition-all cursor-pointer"
            >
              {/* Clean Thumbnail Placeholder */}
              <div className={`relative h-44 w-full bg-gradient-to-br ${project.accentColor} flex items-center justify-center border-b border-slate-200`}>
                {project.category === 'Land & Engineering Surveying' && <Compass className="h-14 w-14 text-teal-700/70 group-hover:scale-110 transition-transform" />}
                {project.category === 'GIS & Remote Sensing' && <Satellite className="h-14 w-14 text-emerald-700/70 group-hover:scale-110 transition-transform" />}
                {project.category === 'GIS Programming' && <Database className="h-14 w-14 text-teal-700/70 group-hover:scale-110 transition-transform" />}
                {(project.category === 'Web Design & Development' || project.category === 'General Coding') && (
                  <Code2 className="h-14 w-14 text-slate-700/70 group-hover:scale-110 transition-transform" />
                )}
                <span className="absolute top-3 right-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-slate-700 border border-slate-200">
                  {project.year}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-5">
                <span className="text-[11px] font-bold uppercase tracking-wider text-teal-700">
                  {project.category}
                </span>
                <h3 className="mt-1.5 text-lg font-bold text-slate-900 group-hover:text-teal-700 transition-colors">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 line-clamp-2 flex-1">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="rounded-md bg-white border border-slate-200 px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl border border-slate-200">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  {selectedProject.category} • {selectedProject.year}
                </span>
                <h3 className="mt-1 text-xl font-bold text-slate-900">{selectedProject.title}</h3>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <p className="mt-4 text-sm text-slate-600 leading-relaxed">{selectedProject.fullDetails}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {selectedProject.tags.map((t) => (
                <span key={t} className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 border border-teal-200">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setSelectedProject(null)}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}