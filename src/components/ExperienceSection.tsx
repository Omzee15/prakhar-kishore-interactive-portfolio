import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react";

const ExperienceSection = () => {
  return (
    <section className="py-24 px-6 bg-secondary/20 relative overflow-hidden" id="experience">
      <div className="max-w-5xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Experience & <span className="text-accent">Education</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-stretch">
          {/* Experience */}
          <motion.div
            className="h-full"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground">Work Experience</h3>
            </div>

            <div className="relative pl-8 border-l-2 border-border/50 space-y-6 h-[calc(100%-4rem)]">
              {/* Research Intern - NIT Silchar */}
              <div className="relative">
                <div className="absolute left-[-25px] top-0 w-4 h-4 rounded-full bg-accent border-4 border-background"></div>
                
                <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-6 hover:border-accent/30 transition-all duration-300">
                  <div className="flex items-center gap-2 text-accent text-sm font-medium mb-2">
                    <Calendar className="w-4 h-4" />
                    Research Intern
                  </div>
                  <h4 className="text-xl font-semibold text-foreground mb-1">Research Intern</h4>
                  <p className="text-muted-foreground mb-2">NIT Silchar</p>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                    <MapPin className="w-4 h-4" />
                    Silchar, Assam
                  </div>
                  
                  <ul className="space-y-2 text-sm text-foreground/80">
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">▹</span>
                      Conducted research in AI/ML domain under faculty guidance
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">▹</span>
                      Worked on cutting-edge machine learning research projects
                    </li>
                  </ul>
                </div>
              </div>

              {/* Hex Software Intern */}
              <div className="relative">
                <div className="absolute left-[-25px] top-0 w-4 h-4 rounded-full bg-muted border-4 border-background"></div>
                
                <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-6 hover:border-accent/30 transition-all duration-300">
                  <div className="flex items-center gap-2 text-accent text-sm font-medium mb-2">
                    <Calendar className="w-4 h-4" />
                    Nov 2025 – Dec 2025
                  </div>
                  <h4 className="text-xl font-semibold text-foreground mb-1">Software Intern</h4>
                  <p className="text-muted-foreground mb-4">Hex Softwares Pvt Ltd</p>
                  
                  <ul className="space-y-2 text-sm text-foreground/80">
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">▹</span>
                      Developed ML models including Iris Classification & House Price Prediction
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent mt-1">▹</span>
                      Built complete ML pipelines with proper data preprocessing
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div
            className="h-full"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                <GraduationCap className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-2xl font-semibold text-foreground">Education</h3>
            </div>

            <div className="relative pl-8 border-l-2 border-border/50 h-[calc(100%-4rem)]">
              <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-accent border-4 border-background"></div>
              
              <div className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl p-6 hover:border-accent/30 transition-all duration-300 h-full flex flex-col">
                <div className="flex items-center gap-2 text-accent text-sm font-medium mb-2">
                  <Calendar className="w-4 h-4" />
                  Graduating 2026
                </div>
                <h4 className="text-xl font-semibold text-foreground mb-1">
                  B.Tech in Computer Science Engineering
                </h4>
                <p className="text-muted-foreground mb-2">
                  Sikkim Manipal Institute of Technology
                </p>
                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-4">
                  <MapPin className="w-4 h-4" />
                  Majitar, Sikkim
                </div>
                
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent rounded-lg text-sm font-medium mb-4 w-fit">
                  <span>🎯</span>
                  Specialization: AI & Machine Learning
                </div>

                {/* Relevant Coursework */}
                <div className="mt-2">
                  <p className="text-sm text-muted-foreground mb-3">Relevant Coursework:</p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      "Data Structures",
                      "Algorithms",
                      "Machine Learning",
                      "Deep Learning",
                      "Neural Networks",
                      "Computer Vision",
                      "NLP",
                      "Database Systems",
                      "Statistics",
                      "Linear Algebra"
                    ].map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1.5 bg-secondary/80 text-secondary-foreground rounded-md text-xs font-medium hover:bg-accent hover:text-accent-foreground transition-colors cursor-default"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
