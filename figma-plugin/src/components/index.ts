// Registers every component definition (shared by Figma builder + HTML preview).
import type { ComponentRegistry } from '../core/components';
import { avatarDef, checkboxDef, radioDef, toggleDef, chipDef, searchBarDef, scholarshipCardDef, statDef, sectionHeadingDef, emptyStateDef, toastDef, alertDef, tabsDef, paginationDef, breadcrumbDef, modalDef, progressDef } from './patterns';
import { buttonDef, badgeDef, inputDef, logoBlockDef } from './base';
import { publicHeaderDef, publicFooterDef, sidebarDef, topbarDef, mobileTabBarDef, mobileHeaderDef } from './nav';
import { tableDef, dropdownDef, matchBreakdownDef, docRowDef, timelineDef, selectFieldDef, textareaDef, kpiCardDef, filterGroupDef, tipDef } from './data-display';

export function registerAllComponents(reg: ComponentRegistry) {
  for (const def of [
    buttonDef(), badgeDef(), inputDef(), logoBlockDef(), avatarDef(), checkboxDef(), radioDef(), toggleDef(), chipDef(),
    searchBarDef(), scholarshipCardDef(), statDef(), sectionHeadingDef(), emptyStateDef(), toastDef(), alertDef(),
    tabsDef(), paginationDef(), breadcrumbDef(), modalDef(), progressDef(),
    publicHeaderDef(), publicFooterDef(), sidebarDef(), topbarDef(), mobileTabBarDef(), mobileHeaderDef(),
    tableDef(), dropdownDef(), matchBreakdownDef(), docRowDef(), timelineDef(), selectFieldDef(), textareaDef(), kpiCardDef(), filterGroupDef(), tipDef(),
  ]) reg.register(def);
}
