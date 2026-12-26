import PortfolioNav from '@/components/portfolio/PortfolioNav';
import PortfolioHero from '@/components/portfolio/PortfolioHero';
import ProjectExplorer from '@/components/portfolio/ProjectExplorer';
import { AboutSection, SkillsSection, CredentialsSection, ContactSection, PortfolioFooter } from '@/components/portfolio/PortfolioSections';
import CMSHydrator from '@/components/ui/CMSHydrator';
import EditModal from '@/components/ui/EditModal';
import { getHeroData, getAboutData, getServicesData, getSkillsData, getProjectsData } from '@/lib/firestore.server';
import { getRepositories, getReadme } from '@/lib/github';
import { readmeImage } from '@/lib/project-utils';
import './portfolio.css';

export const revalidate = 3600;

export default async function Home() {
  const [hero, about, services, skills, projects, github] = await Promise.all([
    getHeroData(), getAboutData(), getServicesData(), getSkillsData(), getProjectsData(), getRepositories(),
  ]);
  const images = Object.fromEntries(await Promise.all(github.repos.map(async repo => [repo.name, readmeImage(await getReadme(repo.name), repo) || `https://opengraph.githubassets.com/1/AnjanaMadhushanaj/${repo.name}`])));
  return <div className="portfolio">
    <CMSHydrator hero={hero} about={about} services={services} skills={skills} projects={projects} />
    <PortfolioNav />
    <main id="content">
      <PortfolioHero hero={hero} projectCount={github.repos.length} />
      <div className="discipline-strip" aria-label="Engineering focus"><span>DEVELOPMENT</span><i>*</i><span>CLOUD & DEVOPS</span><i>*</i><span>MACHINE LEARNING</span><i>*</i><span>ALWAYS CURIOUS</span></div>
      <AboutSection about={about} />
      <ProjectExplorer repos={github.repos} images={images} fallback={github.fallback} fetchedAt={github.fetchedAt} />
      <SkillsSection skills={skills} />
      <CredentialsSection />
      <ContactSection />
    </main>
    <PortfolioFooter />
    <EditModal />
  </div>;
}
