/** One Astro component per block type; typed against the registry, so a missing one fails `astro check`. */
import type { BlockType } from '../../lib/blocks';
import Callout from './Callout.astro';
import Compare from './Compare.astro';
import Faq from './Faq.astro';
import Features from './Features.astro';
import Hero from './Hero.astro';
import Steps from './Steps.astro';
import Tools from './Tools.astro';

export const components: Record<BlockType, (props: any) => any> = {
  hero: Hero,
  tools: Tools,
  features: Features,
  steps: Steps,
  compare: Compare,
  callout: Callout,
  faq: Faq,
};
