"use client";
import { useState } from 'react';
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Download, ChevronDown, ChevronUp, Zap, Clock, AlertTriangle, ShieldCheck, Layers, Package, Orbit, LineChart, AreaChart, GitMerge, CheckCircle, TrendingUp, Users, AlertCircle, Cloud, BrainCircuit, ShieldAlert } from 'lucide-react';
import Navbar from "@/components/Navbar"

export default function Home() {
  const [isAbstractExpanded, setIsAbstractExpanded] = useState(false);

  const abstractText = "This paper explores the critical role of DevOps metrics in modern software development and operations. Effective metrics are essential for measuring success, identifying bottlenecks, and driving continuous improvement within a DevOps culture. We delve into various categories of metrics, including deployment frequency, lead time for changes, change failure rate, and mean time to recovery (MTTR). By analyzing these key performance indicators (KPIs), organizations can gain valuable insights into their development pipeline's efficiency, stability, and overall health. The paper also discusses the challenges in implementing a robust metrics framework, such as the risk of vanity metrics and the importance of context. Furthermore, we provide practical guidance on selecting the right metrics, setting realistic benchmarks, and using data-driven feedback loops to foster a culture of high performance and accountability. Ultimately, this study aims to equip teams with the knowledge to leverage metrics as a strategic tool for optimizing their DevOps practices and delivering value to customers more effectively.";
  const introductionText = "The adoption of DevOps has revolutionized the software development lifecycle by breaking down silos between development and operations teams. This cultural and professional movement emphasizes collaboration, automation, and communication to deliver software more rapidly and reliably. At the heart of a successful DevOps implementation is the ability to measure what matters. Without clear metrics, it is impossible to gauge the effectiveness of DevOps practices, identify areas for improvement, or demonstrate the value delivered to the business. This paper provides a comprehensive overview of the essential metrics that organizations should track to monitor and optimize their DevOps performance.";
  const keyMetricsText = "The DORA (DevOps Research and Assessment) metrics are widely regarded as the four most crucial indicators of a high-performing software delivery team. These metrics, backed by years of research, provide a balanced view of both throughput and stability. They are: Deployment Frequency, Lead Time for Changes, Change Failure Rate, and Mean Time to Recovery (MTTR). Tracking these helps organizations understand their delivery speed and the reliability of their services.";
  const deploymentFrequencyText = "Deployment Frequency measures how often an organization successfully releases to production. A higher frequency is indicative of a more mature DevOps practice, smaller batch sizes, and a more stable and predictable release process. Elite performers deploy on-demand, multiple times a day, whereas low performers may deploy less than once every six months.";
  const leadTimeText = "Lead Time for Changes tracks the time it takes to get committed code into production. This metric reflects the efficiency of the development pipeline, from code commit to deployment. Shorter lead times suggest an automated, streamlined process, while longer times can indicate bottlenecks in testing, review, or deployment stages.";
  const changeFailureRateText = "Change Failure Rate is the percentage of deployments that cause a failure in production, such as a service impairment or rollback. A low change failure rate is a strong indicator of quality and stability. High-performing teams typically have a failure rate of 0-15%, demonstrating the effectiveness of their testing and quality assurance practices.";
  const mttrText = "Mean Time to Recovery (MTTR) measures how long it takes to restore service after a production failure. This is a critical indicator of a team's ability to respond to and resolve incidents. Low MTTR values, often less than an hour for elite performers, show that a team can quickly detect, diagnose, and fix issues, minimizing customer impact.";
  const challengesText = "Implementing a meaningful metrics program comes with its own set of challenges. Organizations often struggle with 'vanity metrics' that look good but offer no real insight. Other hurdles include tool fragmentation, lack of context for data, and resistance from teams who may view metrics as a judgment rather than a tool for improvement. Overcoming these requires a clear strategy, the right tools, and a culture of trust and continuous learning.";
  const conclusionText = "In conclusion, DevOps metrics are not just numbers; they are the pulse of an organization's software delivery capability. By focusing on a balanced set of key metrics like those identified by DORA, teams can gain actionable insights to drive meaningful improvements. The journey requires a thoughtful approach to selecting metrics, a commitment to overcoming implementation challenges, and a culture that values data-driven decision-making. When used effectively, metrics can transform a DevOps initiative from a set of practices into a powerful engine for business success.";
  const challengesAndFutureText = "Challenges included integrating disparate data sources and fostering a data-driven culture. Future enhancements will focus on incorporating machine learning for predictive analytics, adopting advanced Application Performance Monitoring (APM) for deeper insights, and extending our metrics framework to support a multi-cloud strategy for greater resilience and flexibility.";

  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section id="project-title" className="relative py-24 md:py-32 bg-secondary text-center overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
            <h1 className="text-4xl md:text-6xl font-extrabold text-accent mb-4 font-headline tracking-tight animate-fade-in-down">
              DevOps Metrics: Measuring Success and Identifying Bottlenecks
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-foreground/80 animate-fade-in-up">
              A Term Paper Exploring Key Performance Indicators in Software Delivery
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-16">
          <div className="max-w-5xl mx-auto">
            <Card className="shadow-2xl border-2 border-primary/10 animate-fade-in">
              {/* Guide Section */}
              <CardHeader id="guide" className="text-center pt-8 pb-4">
                <CardTitle className="text-2xl md:text-3xl text-primary font-bold">Project Guide</CardTitle>
                <p className="text-xl text-foreground/90 mt-2">Dr. Arpit Jain</p>
              </CardHeader>

              {/* Abstract Section */}
              <CardContent id="abstract" className="px-6 md:px-10 pb-8 border-b">
                <div className="flex justify-between items-center mb-4 cursor-pointer" onClick={() => setIsAbstractExpanded(!isAbstractExpanded)}>
                  <h3 className="text-2xl font-semibold text-accent">Abstract</h3>
                  <div className="flex items-center">
                     <Button variant="ghost" size="icon" aria-expanded={isAbstractExpanded}>
                      {isAbstractExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                       <span className="sr-only">Toggle Abstract</span>
                    </Button>
                    <Button variant="outline" size="sm" className="ml-4">
                      <Download className="mr-2 h-4 w-4" />
                      Download PDF
                    </Button>
                  </div>
                </div>
                 <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isAbstractExpanded ? 'max-h-screen' : 'max-h-0'}`}>
                  <p className="text-base text-foreground/80 leading-relaxed text-justify pt-2">
                    {abstractText}
                  </p>
                </div>
              </CardContent>

              {/* Introduction Section */}
              <CardContent className="px-6 md:px-10 py-8 border-b">
                <h3 className="text-2xl font-semibold text-accent mb-4">Introduction</h3>
                <p className="text-base text-foreground/80 leading-relaxed text-justify">
                  {introductionText}
                </p>
              </CardContent>

              {/* Key Metrics Section */}
              <CardContent className="px-6 md:px-10 py-8 border-b">
                <h3 className="text-2xl font-semibold text-accent mb-4">Key DevOps Metrics</h3>
                 <p className="text-base text-foreground/80 leading-relaxed text-justify mb-6">
                  {keyMetricsText}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex items-start space-x-4 p-4 rounded-lg hover:bg-secondary transition-colors">
                    <div className="flex-shrink-0">
                      <Zap className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-primary mb-1">Deployment Frequency</h4>
                      <p className="text-sm text-foreground/80">{deploymentFrequencyText}</p>
                    </div>
                  </div>
                   <div className="flex items-start space-x-4 p-4 rounded-lg hover:bg-secondary transition-colors">
                    <div className="flex-shrink-0">
                      <Clock className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-primary mb-1">Lead Time for Changes</h4>
                      <p className="text-sm text-foreground/80">{leadTimeText}</p>
                    </div>
                  </div>
                   <div className="flex items-start space-x-4 p-4 rounded-lg hover:bg-secondary transition-colors">
                    <div className="flex-shrink-0">
                      <AlertTriangle className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-primary mb-1">Change Failure Rate</h4>
                      <p className="text-sm text-foreground/80">{changeFailureRateText}</p>
                    </div>
                  </div>
                   <div className="flex items-start space-x-4 p-4 rounded-lg hover:bg-secondary transition-colors">
                    <div className="flex-shrink-0">
                      <ShieldCheck className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-lg font-semibold text-primary mb-1">Mean Time to Recovery (MTTR)</h4>
                      <p className="text-sm text-foreground/80">{mttrText}</p>
                    </div>
                  </div>
                </div>
              </CardContent>

              {/* Technologies Used Section */}
              <CardContent id="technologies" className="px-6 md:px-10 py-8 border-b">
                <h3 className="text-2xl font-semibold text-accent mb-6 text-center">Technologies Used</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8 text-center">
                  <div className="flex flex-col items-center space-y-2 transform hover:scale-110 transition-transform">
                    <Layers className="h-12 w-12 text-primary" />
                    <span className="text-sm font-medium text-foreground/80">Jenkins</span>
                  </div>
                  <div className="flex flex-col items-center space-y-2 transform hover:scale-110 transition-transform">
                    <Package className="h-12 w-12 text-primary" />
                    <span className="text-sm font-medium text-foreground/80">Docker</span>
                  </div>
                  <div className="flex flex-col items-center space-y-2 transform hover:scale-110 transition-transform">
                    <Orbit className="h-12 w-12 text-primary" />
                    <span className="text-sm font-medium text-foreground/80">Kubernetes</span>
                  </div>
                  <div className="flex flex-col items-center space-y-2 transform hover:scale-110 transition-transform">
                    <LineChart className="h-12 w-12 text-primary" />
                    <span className="text-sm font-medium text-foreground/80">Prometheus</span>
                  </div>
                  <div className="flex flex-col items-center space-y-2 transform hover:scale-110 transition-transform">
                    <AreaChart className="h-12 w-12 text-primary" />
                    <span className="text-sm font-medium text-foreground/80">Grafana</span>
                  </div>
                  <div className="flex flex-col items-center space-y-2 transform hover:scale-110 transition-transform">
                    <ShieldAlert className="h-12 w-12 text-primary" />
                    <span className="text-sm font-medium text-foreground/80">DevSecOps</span>
                  </div>
                </div>
              </CardContent>

              {/* Results Section */}
              <CardContent id="results" className="px-6 md:px-10 py-8 border-b">
                <h3 className="text-2xl font-semibold text-accent mb-6 text-center">Key Results</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="p-6 bg-secondary rounded-lg text-center">
                    <CheckCircle className="h-10 w-10 text-green-500 mx-auto mb-3" />
                    <p className="text-base font-semibold text-foreground">60% reduction in deployment time</p>
                  </div>
                  <div className="p-6 bg-secondary rounded-lg text-center">
                    <TrendingUp className="h-10 w-10 text-green-500 mx-auto mb-3" />
                    <p className="text-base font-semibold text-foreground">Faster incident resolution</p>
                  </div>
                  <div className="p-6 bg-secondary rounded-lg text-center">
                    <GitMerge className="h-10 w-10 text-green-500 mx-auto mb-3" />
                    <p className="text-base font-semibold text-foreground">Automated rollbacks & alerting</p>
                  </div>
                </div>
              </CardContent>

              {/* Challenges and Future Enhancements Section */}
              <CardContent id="challenges" className="px-6 md:px-10 py-8 border-b">
                <h3 className="text-2xl font-semibold text-accent mb-6">Challenges & Future Enhancements</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="p-6 border rounded-lg">
                    <h4 className="text-lg font-semibold text-primary mb-2 flex items-center"><AlertCircle className="mr-2 h-5 w-5" />Challenges Faced</h4>
                    <p className="text-base text-foreground/80 leading-relaxed text-justify">
                      {challengesText}
                    </p>
                  </div>
                  <div className="p-6 border rounded-lg">
                    <h4 className="text-lg font-semibold text-primary mb-2 flex items-center"><BrainCircuit className="mr-2 h-5 w-5" />Future Enhancements</h4>
                    <p className="text-base text-foreground/80 leading-relaxed text-justify">
                      {challengesAndFutureText}
                    </p>
                  </div>
                </div>
              </CardContent>

               {/* Conclusion Section */}
              <CardContent className="px-6 md:px-10 py-8">
                <h3 className="text-2xl font-semibold text-accent mb-4">Conclusion</h3>
                 <p className="text-base text-foreground/80 leading-relaxed text-justify">
                  {conclusionText}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <footer className="w-full py-6 mt-16 bg-secondary">
        <div className="container mx-auto text-center text-secondary-foreground text-sm">
          <p>Term Paper by DevOps Metrics Hub &copy; {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  )
}
