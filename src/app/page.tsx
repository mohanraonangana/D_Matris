"use client";
import { useState } from 'react';
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Download, ChevronDown, ChevronUp } from 'lucide-react';
import Navbar from "@/components/Navbar"

export default function Home() {
  const [isAbstractExpanded, setIsAbstractExpanded] = useState(true);

  const abstractText = "This paper explores the critical role of DevOps metrics in modern software development and operations. Effective metrics are essential for measuring success, identifying bottlenecks, and driving continuous improvement within a DevOps culture. We delve into various categories of metrics, including deployment frequency, lead time for changes, change failure rate, and mean time to recovery (MTTR). By analyzing these key performance indicators (KPIs), organizations can gain valuable insights into their development pipeline's efficiency, stability, and overall health. The paper also discusses the challenges in implementing a robust metrics framework, such as the risk of vanity metrics and the importance of context. Furthermore, we provide practical guidance on selecting the right metrics, setting realistic benchmarks, and using data-driven feedback loops to foster a culture of high performance and accountability. Ultimately, this study aims to equip teams with the knowledge to leverage metrics as a strategic tool for optimizing their DevOps practices and delivering value to customers more effectively.";
  const introductionText = "The adoption of DevOps has revolutionized the software development lifecycle by breaking down silos between development and operations teams. This cultural and professional movement emphasizes collaboration, automation, and communication to deliver software more rapidly and reliably. At the heart of a successful DevOps implementation is the ability to measure what matters. Without clear metrics, it is impossible to gauge the effectiveness of DevOps practices, identify areas for improvement, or demonstrate the value delivered to the business. This paper provides a comprehensive overview of the essential metrics that organizations should track to monitor and optimize their DevOps performance.";
  const keyMetricsText = "The DORA (DevOps Research and Assessment) metrics are widely regarded as the four most crucial indicators of a high-performing software delivery team. These metrics, backed by years of research, provide a balanced view of both throughput and stability. They are: Deployment Frequency, Lead Time for Changes, Change Failure Rate, and Mean Time to Recovery (MTTR). Tracking these helps organizations understand their delivery speed and the reliability of their services.";
  const conclusionText = "In conclusion, DevOps metrics are not just numbers; they are the pulse of an organization's software delivery capability. By focusing on a balanced set of key metrics like those identified by DORA, teams can gain actionable insights to drive meaningful improvements. The journey requires a thoughtful approach to selecting metrics, a commitment to overcoming implementation challenges, and a culture that values data-driven decision-making. When used effectively, metrics can transform a DevOps initiative from a set of practices into a powerful engine for business success.";

  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Navbar />
      <main className="flex-grow">
        {/* Hero Section */}
        <section id="project-title" className="relative py-24 md:py-32 bg-secondary text-center">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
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
                <p className="text-sm text-muted-foreground">(Guide Employee ID: N/A)</p>
              </CardHeader>

              {/* Abstract Section */}
              <CardContent id="abstract" className="px-6 md:px-10 pb-8">
                <div className="flex justify-between items-center mb-4 cursor-pointer" onClick={() => setIsAbstractExpanded(!isAbstractExpanded)}>
                  <h3 className="text-2xl font-semibold text-accent">Abstract</h3>
                  <div className="flex items-center">
                     <Button variant="ghost" size="icon">
                      {isAbstractExpanded ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}
                    </Button>
                    <Button variant="outline" size="sm" className="ml-4">
                      <Download className="mr-2 h-4 w-4" />
                      Download PDF
                    </Button>
                  </div>
                </div>
                 <div className={`transition-all duration-500 ease-in-out overflow-hidden ${isAbstractExpanded ? 'max-h-screen' : 'max-h-0'}`}>
                  <p className="text-base text-foreground/80 leading-relaxed text-justify">
                    {abstractText}
                  </p>
                </div>
              </CardContent>

              {/* Introduction Section */}
              <CardContent className="px-6 md:px-10 pb-8">
                <h3 className="text-2xl font-semibold text-accent mb-4">Introduction</h3>
                <p className="text-base text-foreground/80 leading-relaxed text-justify">
                  {introductionText}
                </p>
              </CardContent>

              {/* Key Metrics Section */}
              <CardContent className="px-6 md:px-10 pb-8">
                <h3 className="text-2xl font-semibold text-accent mb-4">Key DevOps Metrics</h3>
                 <p className="text-base text-foreground/80 leading-relaxed text-justify">
                  {keyMetricsText}
                </p>
              </CardContent>

               {/* Conclusion Section */}
              <CardContent className="px-6 md:px-10 pb-8">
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
