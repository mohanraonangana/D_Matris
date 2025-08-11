import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import Navbar from "@/components/Navbar"

export default function Home() {
  const abstractText = "This paper explores the critical role of DevOps metrics in modern software development and operations. Effective metrics are essential for measuring success, identifying bottlenecks, and driving continuous improvement within a DevOps culture. We delve into various categories of metrics, including deployment frequency, lead time for changes, change failure rate, and mean time to recovery (MTTR). By analyzing these key performance indicators (KPIs), organizations can gain valuable insights into their development pipeline's efficiency, stability, and overall health. The paper also discusses the challenges in implementing a robust metrics framework, such as the risk of vanity metrics and the importance of context. Furthermore, we provide practical guidance on selecting the right metrics, setting realistic benchmarks, and using data-driven feedback loops to foster a culture of high performance and accountability. Ultimately, this study aims to equip teams with the knowledge to leverage metrics as a strategic tool for optimizing their DevOps practices and delivering value to customers more effectively."
  const introductionText = "The adoption of DevOps has revolutionized the software development lifecycle by breaking down silos between development and operations teams. This cultural and professional movement emphasizes collaboration, automation, and communication to deliver software more rapidly and reliably. At the heart of a successful DevOps implementation is the ability to measure what matters. Without clear metrics, it is impossible to gauge the effectiveness of DevOps practices, identify areas for improvement, or demonstrate the value delivered to the business. This paper provides a comprehensive overview of the essential metrics that organizations should track to monitor and optimize their DevOps performance."
  const keyMetricsText = "The DORA (DevOps Research and Assessment) metrics are widely regarded as the four most crucial indicators of a high-performing software delivery team. These metrics, backed by years of research, provide a balanced view of both throughput and stability. They are: Deployment Frequency, Lead Time for Changes, Change Failure Rate, and Mean Time to Recovery (MTTR). Tracking these helps organizations understand their delivery speed and the reliability of their services."
  const deploymentFrequencyText = "Deployment Frequency measures how often an organization successfully releases to production. High-performing teams deploy on-demand, multiple times a day. This metric is a strong indicator of a team's agility and the health of its CI/CD pipeline. A higher frequency suggests a more automated, reliable, and less risky release process, allowing for faster feedback and value delivery."
  const leadTimeText = "Lead Time for Changes tracks the amount of time it takes for a code change to get into production. It's measured from the first commit to successful deployment. A shorter lead time indicates an efficient and streamlined development process, from coding and testing to deployment. It reflects the team's ability to quickly respond to customer needs and market changes."
  const changeFailureRateText = "Change Failure Rate (CFR) is the percentage of deployments that cause a failure in production, such as a service impairment or outage, and require immediate remediation (e.g., a rollback or a hotfix). A low CFR indicates high stability and quality in the release process. It's a critical metric for understanding the impact of changes on the system's reliability."
  const mttrText = "Mean Time to Recovery (MTTR) measures the average time it takes to restore service after a production failure. This metric is a key indicator of a team's ability to respond to and resolve incidents. A low MTTR demonstrates resilience and effective incident management practices, ensuring that when failures do occur, their impact on users is minimized."
  const challengesText = "Implementing a successful metrics program comes with its own set of challenges. One common pitfall is the focus on 'vanity metrics' that look good on paper but don't reflect actual value or performance. Another challenge is the cultural resistance to change and the misuse of metrics for individual performance evaluation, which can lead to gaming the system. Ensuring data quality and consistency across different tools and teams is also a significant hurdle. Overcoming these requires a clear strategy, strong leadership, and fostering a culture of trust and continuous improvement."
  const toolsText = "A variety of tools are available to help organizations collect, visualize, and analyze DevOps metrics. CI/CD tools like Jenkins, GitLab CI, and CircleCI provide data on deployment frequency and lead times. Monitoring and observability platforms such as Prometheus, Grafana, Datadog, and New Relic are essential for tracking operational metrics like MTTR and change failure rates. The key is to integrate these tools to create a unified dashboard that provides a holistic view of the software delivery lifecycle."
  const conclusionText = "In conclusion, DevOps metrics are not just numbers; they are the pulse of an organization's software delivery capability. By focusing on a balanced set of key metrics like those identified by DORA, teams can gain actionable insights to drive meaningful improvements. The journey requires a thoughtful approach to selecting metrics, a commitment to overcoming implementation challenges, and a culture that values data-driven decision-making. When used effectively, metrics can transform a DevOps initiative from a set of practices into a powerful engine for business success."

  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <Navbar />
      <main className="flex-grow">
        <section 
          className="relative bg-cover bg-center bg-no-repeat py-20 md:py-32" 
          style={{ backgroundImage: "url('https://placehold.co/1920x1080.png')" }}
          data-ai-hint="devops abstract"
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
          <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-4 font-headline tracking-tight">
              DevOps Metrics: Measuring Success and Identifying Bottlenecks
            </h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto text-primary-foreground/90">
              A term paper on DevOps metrics: Measuring Success and Identifying Bottlenecks
            </p>
             <div className="mt-6 text-lg text-primary-foreground/80">
              <p className="font-medium">Guide Name: Dr. Arpit Jain</p>
              <p className="font-medium">Guide Emp. Id: ____________________</p>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
              <Accordion type="single" collapsible className="w-full bg-card rounded-lg shadow-lg border">
                <AccordionItem value="item-1">
                  <AccordionTrigger className="text-2xl font-semibold text-accent px-6 py-4 hover:no-underline">
                    Abstract
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <p className="text-base text-foreground/80 leading-relaxed">
                      {abstractText}
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                  <AccordionTrigger className="text-2xl font-semibold text-accent px-6 py-4 hover:no-underline">
                    Introduction
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <p className="text-base text-foreground/80 leading-relaxed">
                      {introductionText}
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                  <AccordionTrigger className="text-2xl font-semibold text-accent px-6 py-4 hover:no-underline">
                    Key DevOps Metrics (DORA)
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <p className="text-base text-foreground/80 leading-relaxed">
                      {keyMetricsText}
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-deployment-frequency">
                  <AccordionTrigger className="text-xl font-semibold text-accent/90 px-6 py-4 hover:no-underline">
                    Deployment Frequency
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <p className="text-base text-foreground/80 leading-relaxed">
                      {deploymentFrequencyText}
                    </p>
                  </AccordionContent>
                </AccordionItem>
                 <AccordionItem value="item-lead-time">
                  <AccordionTrigger className="text-xl font-semibold text-accent/90 px-6 py-4 hover:no-underline">
                    Lead Time for Changes
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <p className="text-base text-foreground/80 leading-relaxed">
                      {leadTimeText}
                    </p>
                  </AccordionContent>
                </AccordionItem>
                 <AccordionItem value="item-cfr">
                  <AccordionTrigger className="text-xl font-semibold text-accent/90 px-6 py-4 hover:no-underline">
                    Change Failure Rate
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <p className="text-base text-foreground/80 leading-relaxed">
                      {changeFailureRateText}
                    </p>
                  </AccordionContent>
                </AccordionItem>
                 <AccordionItem value="item-mttr">
                  <AccordionTrigger className="text-xl font-semibold text-accent/90 px-6 py-4 hover:no-underline">
                    Mean Time to Recovery (MTTR)
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <p className="text-base text-foreground/80 leading-relaxed">
                      {mttrText}
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-tools">
                  <AccordionTrigger className="text-2xl font-semibold text-accent px-6 py-4 hover:no-underline">
                    Tools and Technologies
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <p className="text-base text-foreground/80 leading-relaxed">
                      {toolsText}
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-4">
                  <AccordionTrigger className="text-2xl font-semibold text-accent px-6 py-4 hover:no-underline">
                    Challenges in Implementation
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <p className="text-base text-foreground/80 leading-relaxed">
                      {challengesText}
                    </p>
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-5" className="border-b-0">
                  <AccordionTrigger className="text-2xl font-semibold text-accent px-6 py-4 hover:no-underline">
                    Conclusion
                  </AccordionTrigger>
                  <AccordionContent className="px-6 pb-6">
                    <p className="text-base text-foreground/80 leading-relaxed">
                      {conclusionText}
                    </p>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>
          </div>
        </section>
      </main>

      <footer className="w-full py-6 bg-secondary">
        <div className="container mx-auto text-center text-secondary-foreground text-sm">
          <p>Term Paper by DevOps Metrics Hub &copy; {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  )
}
