import team from '@/assets/crisp-laboratory-team.jpg';
import sample from '@/assets/crisp-laboratory-sample.jpg';
import pipette from '@/assets/crisp-laboratory-pipette.jpg';
import workbench from '@/assets/crisp-laboratory-workbench.jpg';
import analysis from '@/assets/full-laboratory-analysis-polished.webp.asset.json';
import vial from '@/assets/full-laboratory-vial-polished.webp.asset.json';
import packaging from '@/assets/full-white-peptide-packaging-polished.webp.asset.json';
import support from '@/assets/customer-support-team-polished.webp.asset.json';

// Asset paths resolve on whichever Lovable host serves the site.
export const homepageImages = {
  team, sample, pipette, workbench,
  analysis: analysis.url,
  vial: vial.url,
  packaging: packaging.url,
  support: support.url,
};
