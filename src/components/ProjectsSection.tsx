import { motion } from "framer-motion";
import { ExternalLink, Github, Code2, Layers, Zap, Monitor } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Scalable Frontend at pi-labs.ai",
    description: "Building production-level frontend applications with React.js, contributing to feature development and client-side architecture at an AI company.",
    tech: ["React.js", "JavaScript", "TypeScript", "Redux"],
    icon: Monitor,
    color: "from-blue-500 to-indigo-600",
    github: null,
    highlights: [
      "Scalable frontend architecture",
      "Production-level software delivery",
      "Client-side performance optimization"
    ]
  },
  {
    title: "OutSystems Enterprise Apps",
    description: "Developed rapid enterprise applications using OutSystems low-code platform, delivering optimized workflows and business process solutions.",
    tech: ["OutSystems", "Low-Code", "Rapid Dev"],
    icon: Zap,
    color: "from-emerald-500 to-teal-600",
    github: null,
    highlights: [
      "Top Performer recognition",
      "Business process automation",
      "Optimized enterprise workflows"
    ]
  },
  {
    title: "Responsive UI Component Library",
    description: "Built responsive, reusable UI components using React.js and modern frontend technologies for scalable web applications.",
    tech: ["React.js", "CSS3", "Material-UI", "Formik"],
    icon: Layers,
    color: "from-violet-500 to-purple-600",
    github: null,
    highlights: [
      "Reusable component architecture",
      "Cross-browser compatibility",
      "Responsive design patterns"
    ]
  },
  {
    title: "Full-Stack Web Applications",
    description: "Developed full-stack applications with Node.js backend and MongoDB/MySQL databases, implementing REST APIs and modern authentication.",
    tech: ["Node.js", "MongoDB", "MySQL", "Angular"],
    icon: Code2,
    color: "from-orange-500 to-amber-600",
    github: null,
    highlights: [
      "RESTful API development",
      "Database design & management",
      "End-to-end application delivery"
    ]
  }
];

const ProjectsSection = () => {
  return (
    <section className="py-24 px-6 bg-secondary/30 relative overflow-hidden" id="projects">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] right-[-20%] w-[40%] h-[40%] bg-glow-accent rounded-full blur-[150px] opacity-50" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured <span className="text-accent">Work</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional projects showcasing expertise in frontend development, low-code platforms, and full-stack engineering.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-accent/50 transition-all duration-300 group hover:shadow-xl hover:shadow-accent/5">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${project.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                    <project.icon className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-xl text-foreground group-hover:text-accent transition-colors">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    {project.highlights.map((highlight, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-accent mt-1">▹</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  {project.github && (
                    <div className="pt-4">
                      <Button variant="ghost" size="sm" asChild className="gap-2 text-muted-foreground hover:text-accent">
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4" />
                          View Code
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
