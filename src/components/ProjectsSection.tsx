import { motion } from "framer-motion";
import { ExternalLink, Github, Brain, Film, Home, Heart, Flame, DollarSign } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "AI for Natural Disaster Management",
    description: "Built an AI-driven pipeline for natural disaster management, focusing on flood forecasting, evacuation planning, and post-disaster damage assessment.",
    tech: ["Python", "LSTM", "CNN", "Random Forest", "SVM", "IoT"],
    icon: Brain,
    color: "from-emerald-500 to-teal-600",
    github: null,
    highlights: [
      "Real-time alert systems using weather APIs",
      "Evacuation route optimization with A* and Dijkstra",
      "Damage assessment via semantic segmentation"
    ]
  },
  {
    title: "Movie Recommendation System",
    description: "Web-based movie recommendation system using collaborative and content-based filtering techniques for personalized suggestions.",
    tech: ["Python", "Flask", "Scikit-learn", "Pandas"],
    icon: Film,
    color: "from-violet-500 to-purple-600",
    github: "https://github.com/Varun200410/Movie-Recommendation-System",
    highlights: [
      "Collaborative & content-based filtering",
      "Flask web interface",
      "Similarity metrics optimization"
    ]
  },
  {
    title: "Heart Disease Prediction",
    description: "Machine learning model to predict heart disease risk based on patient health metrics and medical history.",
    tech: ["Python", "Scikit-learn", "Pandas", "Classification"],
    icon: Heart,
    color: "from-rose-500 to-pink-600",
    github: "https://github.com/Varun200410/Heart-Disease-Prediction",
    highlights: [
      "High accuracy classification",
      "Feature importance analysis",
      "Health risk assessment"
    ]
  },
  {
    title: "Loan Status Prediction",
    description: "Predictive model for loan approval status using machine learning algorithms and financial data analysis.",
    tech: ["Python", "ML Classification", "Data Preprocessing"],
    icon: DollarSign,
    color: "from-amber-500 to-orange-600",
    github: "https://github.com/Varun200410/loan-_status-_prediction",
    highlights: [
      "Loan eligibility classification",
      "Financial data preprocessing",
      "Risk assessment modeling"
    ]
  },
  {
    title: "Calories Burnt Prediction",
    description: "Regression model to predict calories burned during physical activities based on user metrics and exercise data.",
    tech: ["Python", "Regression", "NumPy", "Feature Engineering"],
    icon: Flame,
    color: "from-orange-500 to-red-600",
    github: "https://github.com/Varun200410/Calories-Burnt-Prediction",
    highlights: [
      "Activity-based calorie estimation",
      "User metrics analysis",
      "Fitness tracking integration"
    ]
  },
  {
    title: "House Price Prediction",
    description: "ML pipeline to predict house prices using Linear Regression, Lasso, and Ridge with extensive feature engineering.",
    tech: ["Python", "Scikit-learn", "Regression", "Feature Engineering"],
    icon: Home,
    color: "from-blue-500 to-cyan-600",
    github: null,
    highlights: [
      "Multiple regression techniques comparison",
      "Regularization impact evaluation",
      "R² and RMSE optimization"
    ]
  }
];

const ProjectsSection = () => {
  return (
    <section className="py-24 px-6 bg-secondary/30 relative overflow-hidden" id="projects">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[20%] right-[-20%] w-[40%] h-[40%] bg-glow-accent rounded-full blur-[150px] opacity-50" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured <span className="text-accent">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A collection of AI/ML projects showcasing expertise in machine learning, 
            data science, and full-stack development.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
                  {/* Highlights */}
                  <ul className="space-y-2">
                    {project.highlights.map((highlight, i) => (
                      <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                        <span className="text-accent mt-1">▹</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((tech) => (
                      <Badge key={tech} variant="secondary" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Links */}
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
