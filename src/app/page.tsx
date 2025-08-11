import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function Home() {
  const abstractText = "This paper explores the critical role of DevOps metrics in modern software development and operations. Effective metrics are essential for measuring success, identifying bottlenecks, and driving continuous improvement within a DevOps culture. We delve into various categories of metrics, including deployment frequency, lead time for changes, change failure rate, and mean time to recovery (MTTR). By analyzing these key performance indicators (KPIs), organizations can gain valuable insights into their development pipeline's efficiency, stability, and overall health. The paper also discusses the challenges in implementing a robust metrics framework, such as the risk of vanity metrics and the importance of context. Furthermore, we provide practical guidance on selecting the right metrics, setting realistic benchmarks, and using data-driven feedback loops to foster a culture of high performance and accountability. Ultimately, this study aims to equip teams with the knowledge to leverage metrics as a strategic tool for optimizing their DevOps practices and delivering value to customers more effectively."

  return (
    <div className="flex flex-col min-h-screen bg-background font-body">
      <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="max-w-4xl mx-auto">
          <header className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-extrabold text-accent mb-4 font-headline tracking-tight">
              DevOps Metrics: Measuring Success and Identifying Bottlenecks
            </h1>
            <div className="text-lg text-primary">
              <p className="font-medium">Guide Name: Dr. Arpit Jain</p>
              <p className="font-medium">Guide Emp. Id: ____________________</p>
            </div>
          </header>

          <section>
            <Accordion type="single" collapsible className="w-full bg-card rounded-lg shadow-sm border">
              <AccordionItem value="item-1" className="border-b-0">
                <AccordionTrigger className="text-2xl font-semibold text-accent px-6 py-4 hover:no-underline">
                  Abstract
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <p className="text-base text-foreground/80 leading-relaxed">
                    {abstractText}
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </section>
        </div>
      </main>

      <footer className="w-full py-6 bg-background">
        <div className="container mx-auto text-center text-muted-foreground text-sm">
          <p>Term Paper by DevOps Metrics Hub &copy; {new Date().getFullYear()}</p>
        </div>
      </footer>
    </div>
  )
}
