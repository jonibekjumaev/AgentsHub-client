import { BriefsList } from './BriefsList';
import { CategoryGrid } from './CategoryGrid';
import { CtaBand } from './CtaBand';
import { Faq } from './Faq';
import { HeroSection } from './HeroSection';
import { HowItWorks } from './HowItWorks';
import { RankedAgents } from './RankedAgents';
import { TopCreators } from './TopCreators';

/**
 * / (agentshub-home design, compact order). The real agents come right after the hero, then the categories,
 * how it works, the top creators (two rows of four), the open briefs, and the page closes with the FAQ and its one strong block, the CTA. Every list
 * comes from the ISR cache (pages/index getStaticProps).
 */
export const HomePage = () => (
	<>
		<HeroSection />
		<RankedAgents />
		<CategoryGrid />
		<HowItWorks />
		<TopCreators />
		<BriefsList />
		<Faq />
		<CtaBand />
	</>
);
