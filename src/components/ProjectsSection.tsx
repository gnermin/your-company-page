import { business, cnt, featured, teaching, type FeaturedProject, type ListedProject } from "@/data/projects";
import { useLang } from "@/i18n/LanguageContext";

const cardClass = "overflow-hidden rounded-xl border-2 bg-card";
const addressClass = "break-words text-[15px] font-semibold";

const FeaturedCard = ({ project }: { project: FeaturedProject }) => {
  const { lang } = useLang();

  return (
    <article className={`${cardClass} flex flex-col`}>
      {/* Okvir telefona namjerno izlazi iz donje ivice */}
      <div className={`h-[370px] overflow-hidden border-b-2 pt-7 md:h-[285px] lg:h-[370px] ${project.green ? "bg-stage-track" : "bg-stage"}`}>
        <img
          src={project.image}
          alt={project.imageAlt[lang]}
          width={648}
          height={900}
          className="mx-auto h-auto w-[258px] rounded-t-[28px] md:w-[204px] lg:w-[258px] border-[7px] border-b-0 border-bezel"
        />
      </div>
      <div className="flex flex-1 flex-col gap-2 p-[18px]">
        <h3 className="text-[19px] font-semibold leading-tight">{project.name}</h3>
        <p className="flex-1 text-muted-foreground">{project.desc[lang]}</p>
        {project.links.map((link) => (
          <a
            key={link.label.bs}
            href={link.host ? `https://${link.host}` : "#kontakt"}
            className={`${addressClass} flex min-h-8 items-center underline-offset-4 hover:underline ${
              project.green ? "text-track" : "text-primary"
            }`}
          >
            {link.host ? `${link.label[lang]}: ${link.host}` : link.label[lang]}
          </a>
        ))}
      </div>
    </article>
  );
};

const ProjectRow = ({ project, className = "" }: { project: ListedProject; className?: string }) => {
  const { lang } = useLang();
  const Icon = project.icon;

  return (
    <a
      href={`https://${project.host}`}
      className={`${cardClass} flex items-center gap-4 p-4 hover:border-primary ${className}`}
    >
      <span className="flex h-11 w-11 flex-none items-center justify-center rounded-md bg-tile text-tile-foreground">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </span>
      <div className="min-w-0">
        <h3 className="text-[19px] font-semibold leading-tight">{lang === "en" ? project.nameEn ?? project.name : project.name}</h3>
        <p className="text-muted-foreground">{project.desc[lang]}</p>
        <p className={`${addressClass} text-primary`}>{project.host}</p>
      </div>
    </a>
  );
};

const ProjectsSection = () => {
  const { lang, t } = useLang();
  const heading = "mb-6 mt-16 text-[30px] font-bold leading-tight tracking-[-0.01em]";

  return (
    <section id="projekti" className="page-wrap scroll-mt-5 pb-16">
      <div className="grid gap-5 md:grid-cols-3 md:gap-4 lg:gap-5">
        {featured.map((project) => (
          <FeaturedCard key={project.name} project={project} />
        ))}
      </div>

      <h2 className={heading}>{t.projects.teaching}</h2>
      <div className="grid gap-5 md:grid-cols-2">
        <a href={`https://${cnt.host}`} className={`${cardClass} hover:border-primary`}>
          <img
            src={cnt.image}
            alt={cnt.imageAlt[lang]}
            width={1106}
            height={612}
            loading="lazy"
            className="aspect-[16/10] w-full border-b-2 object-cover object-left-top"
          />
          <div className="flex flex-col gap-2 p-[18px]">
            <h3 className="text-[19px] font-semibold leading-tight">{cnt.name}</h3>
            <p className="text-muted-foreground">{cnt.desc[lang]}</p>
            <p className={`${addressClass} text-primary`}>{cnt.host}</p>
          </div>
        </a>
        <div className="flex flex-col gap-3">
          {teaching.map((project) => (
            <ProjectRow key={project.name} project={project} className="flex-1" />
          ))}
        </div>
      </div>

      <h2 className={heading}>{t.projects.business}</h2>
      <div className="grid gap-x-5 gap-y-3 md:grid-cols-2">
        {business.map((project) => (
          <ProjectRow key={project.name} project={project} />
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
