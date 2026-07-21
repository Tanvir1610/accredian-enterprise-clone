import Container from "@/components/ui/Container";
import SectionHeading, { Hl } from "@/components/ui/SectionHeading";
import { COURSE_SEGMENTS } from "@/lib/data";

export default function CourseSegmentation() {
  return (
    <section id="courses" className="scroll-mt-20 py-20 sm:py-24">
      <Container>
        <SectionHeading
          title={<>Tailored <Hl>Course Segmentation</Hl></>}
          subtitle={<>Explore <Hl>custom-fit courses</Hl> designed for every professional focus</>}
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {COURSE_SEGMENTS.map((seg) => (
            <div
              key={seg.id}
              className="group overflow-hidden rounded-card border border-slate-200/70 bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-lg hover:shadow-brand-900/5"
            >
              {/* Gradient header stands in for the reference's photography. */}
              <div className={`relative h-32 bg-gradient-to-br ${seg.gradient}`}>
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(circle at 20% 20%, #fff 1px, transparent 1px)", backgroundSize: "16px 16px" }} />
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg font-bold text-brand-500">{seg.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{seg.items}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
