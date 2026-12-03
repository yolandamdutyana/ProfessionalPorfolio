import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

type Project = {
  title: string;
  description: string;
  tags: string[];
  image: string;
  github: string;
  live: string;
  featured?: boolean;
  category: string;
  highlights?: string[];
};

const projects: Project[] = [
 
  {
    title: 'Alarm clock',
    description: 'A Java-based alarm clock application developed using NetBeans, featuring time-based alarms and event-driven functionality.',
    tags: ['Java','NetBeans'],
    image:`${import.meta.env.BASE_URL}images/alarm.png`,
    github: 'https://yolanda@github.com/yolandamdutyana/AlarmClock',
    category: 'Java',
    highlights: [
      'Object-oriented programming',
      'Event-Driven Programming & Thread Safety:',
      'Java Time API, Audio I/O & Exception Handling',
    ],
  },
  {
    title: 'EasyKanban – Task Management System',
    description: 'A Java-based task management application that allows users to create, manage, search and delete tasks.',
    tags: ['Java','NetBeans','JUnit5', 'OOP', 'Java Swing'],
    image:`${import.meta.env.BASE_URL}images/EasyKanban.png`,
    github: 'https://github.com/yolandamdutyana/AdvancedTaskManager',
    category: 'Java',
    highlights: [
      'User registration and login validation',
      'Task creation and status tracking',
      'Task searching and developer filtering',
      'Task reporting and deletion functionality',
      'JUnit 5 unit testing',
    ],
  },
  {
    title: 'Weather Application',
    description: 'A Java CLI application that retrieves and filters 5-day global weather forecasts from the OpenWeatherMap REST API with built-in date validation and JSON error handling.',
    tags: ['Java','REST API','JSON', 'HTTP Client', 'OpenWeatherMap API'],
    image:`${import.meta.env.BASE_URL}images/WeatherApplication.png`,
    github: 'https://github.com/yolandamdutyana/WeatherApplication',
    category: 'Java',
    highlights: [
      'Real-Time Weather Integration',
      'Nested JSON Parsing',
      'Defensive Input Validatio',
      'URL Encoding & API Error Handling',
    ],
  },
  {
  title: "SineThemba",
  description: "A website developed for a non-profit organisation based in the Eastern Cape, dedicated to combating malnutrition through nutrition education, sustainable food gardening and youth empowerment. The project highlights the organisation's mission to equip young people with practical skills and knowledge to make healthier food choices, grow their own food and contribute to food security within their communities.",
  tags: ["Web Development", "Non-Profit", "Community Development"],
  image: `${import.meta.env.BASE_URL}images/SineThemba.png`,
  github: "https://github.com/yolandamdutyana/SineThemba",
  category: "Web Development",
  highlights: [
    "Developed a digital platform to communicate the organisation's mission and objectives.",
    "Promotes awareness of nutrition, healthy eating and sustainable food production.",
    "Highlights youth development and practical food-growing education.",
    "Supports the organisation's digital presence and community outreach."
    ],
  },
  ];

const filters = ['All', 'Web Dev', 'Java', 'Tool'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const ref = useRef<HTMLDivElement>(null);

  const filtered = activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.querySelectorAll('.reveal').forEach((el, i) => {
              (el as HTMLElement).style.animationDelay = `${i * 0.1}s`;
              el.classList.add('animate-fade-in-up');
              el.classList.remove('opacity-0-init');
            });
          }
        });
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="section-padding bg-rose-100/40" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-4 reveal opacity-0-init">
          <span className="h-px w-8 bg-rose-400" />
          <span className="text-rose-500 text-sm font-semibold tracking-widest uppercase">Projects</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 reveal opacity-0-init">
            Things I've <span className="text-gradient">built</span>
          </h2>
          {/* Filters */}
          <div className="flex flex-wrap gap-2 reveal opacity-0-init">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200 ${
                  activeFilter === f
                    ? 'bg-rose-400 text-white shadow-lg shadow-rose-300/40'
                    : 'bg-white text-slate-500 hover:text-rose-500 hover:bg-rose-50 border border-rose-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project) => (
            <article
              key={project.title}
              className="group bg-white border border-rose-200 rounded-2xl overflow-hidden card-hover reveal opacity-0-init flex flex-col"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/10 to-transparent" />
                {project.featured && (
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-rose-400/20 border border-rose-300/50 text-rose-500 text-xs font-semibold rounded-full backdrop-blur-sm">
                    Featured
                  </span>
                )}
                <span className="absolute top-3 right-3 px-2.5 py-1 bg-white/70 text-slate-600 text-xs rounded-full backdrop-blur-sm border border-rose-200">
                  {project.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 flex flex-col flex-1">
                <h3 className="text-lg font-semibold text-slate-800 mb-2 group-hover:text-rose-500 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4 flex-1">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 bg-rose-50 border border-rose-100 text-slate-500 text-xs rounded"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3 pt-4 border-t border-rose-100">
                  <a
                    href={project.github}
                    className="flex items-center gap-1.5 text-slate-500 hover:text-slate-800 text-sm transition-colors"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github size={15} />
                    Code
                  </a>
                  <a
                    href={project.live}
                    className="flex items-center gap-1.5 text-slate-500 hover:text-rose-500 text-sm transition-colors ml-auto"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View all on GitHub */}
        <div className="text-center mt-12 reveal opacity-0-init">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-slate-500 hover:text-rose-500 font-medium transition-colors group"
          >
            View all projects on GitHub
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
