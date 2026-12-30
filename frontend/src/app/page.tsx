import SelectedNav from '@/components/selected/SelectedNav';
import SelectedHero from '@/components/selected/SelectedHero';
import SelectedProjects from '@/components/selected/SelectedProjects';
import SelectedContact from '@/components/selected/SelectedContact';
import { SelectedStack, SelectedSkills, SelectedCertificates, SelectedAbout, SelectedFooter } from '@/components/selected/SelectedContent';
import { getRepositories, getReadme } from '@/lib/github';
import { readmeImage } from '@/lib/project-utils';
import { projectScreenshots } from '@/lib/project-presentation';
import './selected-design.css';

export const revalidate = 3600;

export default async function Home() {
  const github = await getRepositories();
  const images = Object.fromEntries(await Promise.all(github.repos.map(async repo => [repo.name, projectScreenshots[repo.name] || readmeImage(await getReadme(repo.name), repo)])));
  return <div className="selected-design" id="top">
    <a href="#main" className="skip">Skip to content</a>
    <SelectedNav home />
    <main id="main">
      <SelectedHero />
      <SelectedStack />
      <SelectedProjects repos={github.repos} images={images} fallback={github.fallback} />
      <SelectedSkills />
      <SelectedCertificates />
      <SelectedAbout />
      <SelectedContact />
    </main>
    <SelectedFooter />
  </div>;
}
