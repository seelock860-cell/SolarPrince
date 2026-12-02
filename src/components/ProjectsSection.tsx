import {useState} from 'react';
import {Expand, X} from 'lucide-react';
import {
  PROJECT_SHOWCASE,
  ProjectCategory,
  ProjectShowcaseItem,
  buildWhatsAppUrl,
} from '../data/solarData';
import {ResilientImage} from './ResilientImage';

const PROJECT_FILTERS: {id: ProjectCategory; label: string}[] = [
  {id: 'all', label: 'All Categories'},
  {id: 'residential', label: 'Residential'},
  {id: 'commercial', label: 'Commercial'},
  {id: 'inverter', label: 'Inverter'},
  {id: 'battery', label: 'Battery'},
  {id: 'electrical', label: 'Electrical'},
];

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectShowcaseItem | null>(null);

  const visibleProjects =
    filter === 'all'
      ? PROJECT_SHOWCASE
      : PROJECT_SHOWCASE.filter((item) => item.category === filter);

  return (
    <section id="projects" className="bg-white py-20 lg:py-28 border-b border-[#0B1F3A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Transparent Reference Disclaimer */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#14532D] tracking-wide mb-3">
              Our Projects
            </p>
            <h2
              className="font-display font-bold tracking-tight text-[#0B1F3A] text-balance"
              style={{fontSize: 'clamp(1.75rem, 3vw, 2.5rem)'}}
            >
              Installation Capabilities &amp; Reference Showcase
            </h2>
            <p className="mt-4 text-base text-[#0B1F3A]/75 leading-relaxed">
              Reference demonstration imagery illustrating our residential, commercial, inverter,
              battery, and electrical installation standards. Verified SolarPrince field project
              photographs will be published here as client documentation is added.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter installation showcase by type"
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F7F4EC] rounded-lg border border-[#0B1F3A]/10 self-start lg:self-auto"
          >
            {PROJECT_FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                    active
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-[#0B1F3A]/75 hover:text-[#0B1F3A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleProjects.map((project, idx) => (
            <button
              key={project.id}
              type="button"
              onClick={() => setSelectedProject(project)}
              className={`group text-left bg-[#FCFBF8] rounded-2xl border border-[#0B1F3A]/10 overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] ${
                idx === 0 && filter === 'all' ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <div
                className={`relative overflow-hidden bg-[#0B1F3A]/5 w-full ${
                  idx === 0 && filter === 'all'
                    ? 'aspect-[16/9] lg:aspect-[16/8]'
                    : 'aspect-[4/3]'
                }`}
              >
                <ResilientImage
                  src={project.image}
                  alt={project.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  containerClassName="w-full h-full"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#061326]/75 via-[#061326]/15 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"
                  aria-hidden="true"
                />
                <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-[#0B1F3A] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                  <p className="text-xs font-medium text-[#D9AF52]">
                    {project.categoryLabel} · Reference Demonstration
                  </p>
                  <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-white">
                    {project.title}
                  </h3>
                </div>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-sm text-[#0B1F3A]/75 leading-relaxed">
                  {project.summary}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#061326]/80 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-2xl w-full border border-[#0B1F3A]/15 shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#0B1F3A]">
              <ResilientImage
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                className="w-full h-full object-cover"
                containerClassName="w-full h-full"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close installation preview"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-[#061326]/80 text-white hover:bg-[#061326] flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-xs font-semibold text-[#14532D]">
                {selectedProject.categoryLabel} · Reference Demonstration Concept
              </p>
              <h3
                id="project-modal-title"
                className="mt-1.5 font-display text-2xl font-bold text-[#0B1F3A]"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#0B1F3A]/80 leading-relaxed">
                {selectedProject.summary}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello SolarPrince, I'm interested in a ${selectedProject.categoryLabel.toLowerCase()}. Please share more information.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-white bg-[#14532D] hover:bg-[#0E3B20] rounded-lg transition-colors whitespace-nowrap"
                >
                  Discuss a Similar Setup on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#0B1F3A] border border-[#0B1F3A]/20 hover:bg-[#F7F4EC] rounded-lg transition-colors whitespace-nowrap"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
