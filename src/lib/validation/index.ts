// Barrel — every domain schema and its LIMITS constants in one import.
// Import e.g. `import { PamphletSchema, LIMITS_pamphlet } from "@/lib/validation"`.

export * from "./_primitives";

export {
  PamphletSchema,
  PamphletPopupSchema,
  PamphletSlotSchema,
  PamphletVirtualTourSchema,
  PamphletCallNowSchema,
  PamphletCountdownSchema,
  PamphletLayoutSchema,
  PAMPHLET_LAYOUTS,
  LIMITS as LIMITS_pamphlet,
} from "./pamphlet";
export type {
  PamphletValue,
  PamphletPopup,
  PamphletSlot,
  PamphletVirtualTour,
  PamphletCallNow,
  PamphletCountdown,
  PamphletLayout,
} from "./pamphlet";

export {
  HomeHeroSchema,
  EngineeringHeroSchema,
  ArtsScienceHeroSchema,
  PolytechnicHeroSchema,
  HOME_LIMITS,
  ENG_HERO_LIMITS,
  HERO_OVERLAY_LIMITS,
  ARTS_HERO_LIMITS,
  POLY_HERO_LIMITS,
} from "./hero";
export type {
  HomeHeroValue,
  EngineeringHeroValue,
  ArtsScienceHeroValue,
  PolytechnicHeroValue,
} from "./hero";

export {
  AnnouncementSchema,
  LIMITS as LIMITS_announcement,
} from "./announcement";
export type { AnnouncementValue } from "./announcement";

export {
  UpcomingEventsSchema,
  LIMITS as LIMITS_upcomingEvents,
} from "./upcomingEvents";
export type { UpcomingEventsValue } from "./upcomingEvents";

export { LifeAtJctSchema, LIMITS as LIMITS_lifeAtJct } from "./lifeAtJct";
export type { LifeAtJctValue } from "./lifeAtJct";

export {
  PolytechnicAdmissionsSchema,
  LIMITS as LIMITS_polytechnicAdmissions,
} from "./polytechnicAdmissions";
export type { PolytechnicAdmissionsValue } from "./polytechnicAdmissions";

export {
  MetricsSchema,
  FacilitiesSchema,
  ResearchHighlightsSchema,
  METRICS_LIMITS,
  FACILITIES_LIMITS,
  RESEARCH_HIGHLIGHTS_LIMITS,
} from "./engineeringSections";

export {
  AddOnProgramsSchema,
  CareerCentreSchema,
  ADD_ON_PROGRAMS_LIMITS,
  CAREER_CENTRE_LIMITS,
} from "./artsScienceSections";
export type {
  AddOnProgramsValue,
  CareerCentreValue,
} from "./artsScienceSections";

export {
  TestimonialSchema,
  TestimonialCreateSchema,
  TestimonialUpdateSchema,
  CATEGORIES as TESTIMONIAL_CATEGORIES,
  INSTITUTIONS as TESTIMONIAL_INSTITUTIONS,
  LIMITS as LIMITS_testimonial,
} from "./testimonials";
export type { TestimonialValue } from "./testimonials";

export {
  EventCreateSchema,
  EventUpdateSchema,
  EVENT_CATEGORY_SUGGESTIONS,
  INSTITUTIONS as EVENT_INSTITUTIONS,
  LIMITS as LIMITS_event,
} from "./events";
export type { EventCreateValue, EventUpdateValue } from "./events";

export {
  BlogCreateSchema,
  BlogUpdateSchema,
  BLOG_CATEGORY_SUGGESTIONS,
  INSTITUTIONS as BLOG_INSTITUTIONS,
  LIMITS as LIMITS_blog,
} from "./blogs";
export type { BlogCreateValue, BlogUpdateValue } from "./blogs";

export {
  PlacementCreateSchema,
  PlacementUpdateSchema,
  INSTITUTIONS as PLACEMENT_INSTITUTIONS,
  LIMITS as LIMITS_placement,
} from "./placements";
export type {
  PlacementCreateValue,
  PlacementUpdateValue,
  TopRecruiterValue,
  NotablePlacementValue,
  CompanyPlacementValue,
  CompanyStudentValue,
} from "./placements";

export { PlacementInfoSchema, PLACEMENT_INFO_LIMITS } from "./placementInfo";
export type {
  PlacementInfoValue,
  BannerImageValue,
  MouItemValue,
  WhyRecruitPointValue,
  ProcessStepValue,
  TpoContactValue,
} from "./placementInfo";

export {
  RecruitersSectionSchema,
  RECRUITERS_SECTION_LIMITS,
} from "./recruiters";
export type { RecruitersSectionValue } from "./recruiters";

export {
  ProgramSchema,
  ProgramCreateSchema,
  ProgramUpdateSchema,
  ProgramFullUpdateSchema,
  ProgramContentSchema,
  INSTITUTIONS as PROGRAM_INSTITUTIONS,
  LIMITS as LIMITS_program,
} from "./programs";
export type { ProgramValue, ProgramContentValue } from "./programs";

export {
  UserCreateSchema,
  UserUpdateSchema,
  PasswordChangeSchema,
  ROLES as USER_ROLES,
  INSTITUTIONS as USER_INSTITUTIONS,
  LIMITS as LIMITS_user,
} from "./users";
export type {
  UserCreateValue,
  UserUpdateValue,
  PasswordChangeValue,
} from "./users";

export {
  ImageUploadFieldsSchema,
  ImageAssetPatchSchema,
  IMAGE_CATEGORIES,
  IMAGE_INSTITUTIONS,
  ALLOWED_MIME_TYPES,
  MAX_FILE_SIZE,
  IMAGE_RATIOS,
  RATIO_TYPES,
  ratioOutputSize,
  belowRatioTarget,
} from "./imageAsset";
export type { RatioType, RatioRule, ImageUploadFields } from "./imageAsset";

export {
  ContactSchema,
  SocialSchema,
  AddressSchema,
  StatsSchema,
  AccreditationsSchema,
  HeroStatsListSchema,
  CONTACT_LIMITS,
  ADDRESS_LIMITS,
  STATS_LIMITS,
  ACCREDITATIONS_LIMITS,
  HERO_STATS_LIMITS,
} from "./siteInfo";
export type {
  ContactValue,
  SocialValue,
  AddressValue,
  StatsValue,
  AccreditationsValue,
  HeroStatsListValue,
} from "./siteInfo";

export { AdmissionsSchema, ADMISSIONS_LIMITS } from "./admissions";
export type { AdmissionsValue } from "./admissions";

export {
  WhyChooseJctSchema,
  HomeAdmissionsSchema,
  HomeStatisticsSchema,
  WHY_CHOOSE_JCT_LIMITS,
  HOME_ADMISSIONS_LIMITS,
  HOME_STATISTICS_LIMITS,
} from "./homeSections";
export type {
  WhyChooseJctValue,
  HomeAdmissionsValue,
  HomeStatisticsValue,
} from "./homeSections";

export {
  HeaderSchema,
  HeaderPhoneSchema,
  FooterSchema,
  HEADER_LIMITS,
  FOOTER_LIMITS,
} from "./globalCms";
export type { HeaderValue, HeaderPhone, FooterValue } from "./globalCms";

export {
  NavbarSchema,
  NavbarItemSchema,
  NavbarChildSchema,
  NAVBAR_LIMITS,
} from "./navbar";
export type { NavbarValue, NavbarItem, NavbarChild } from "./navbar";

export {
  DocumentPresignSchema,
  DocumentConfirmSchema,
  DOCUMENT_UPLOAD_LIMITS,
  DOCUMENT_UPLOAD_MIME,
} from "./documentUploads";
export type {
  DocumentPresignValue,
  DocumentConfirmValue,
} from "./documentUploads";

export {
  SidebarNavItemSchema,
  SidebarNavOverrideSchema,
  SIDEBAR_NAV_LIMITS,
} from "./sidebarNav";
export type { SidebarNavItem, SidebarNavOverride } from "./sidebarNav";

export {
  PageDocumentSchema,
  PageCreateSchema,
  PageUpdateSchema,
  PageContentSchema,
  PageSeoSchema,
  PageHeroSchema,
  PageBodySectionSchema,
  PageSidebarSchema,
  PageGallerySchema,
  PageContactSchema,
  PAGE_INSTITUTIONS,
  PAGE_TEMPLATES,
  PAGE_STATUSES,
  PAGE_LIMITS,
} from "./pages";
export type {
  PageCreateValue,
  PageUpdateValue,
  PageContent,
  PageSeo,
  PageHero,
  PageBodySection,
  PageInstitution,
  PageTemplate,
  PageStatus,
} from "./pages";

export {
  SITE_CONFIG_SCHEMAS,
  SiteConfigPutSchema,
  isKnownSiteConfigKey,
  validateSiteConfigValue,
  SITE_CONFIG_KEY_INSTITUTION,
} from "./siteConfig";
export type { SiteConfigKey } from "./siteConfig";

export {
  FloatingElementsSchema,
  FLOATING_ELEMENTS_LIMITS,
} from "./floatingElements";
export type { FloatingElementsValue } from "./floatingElements";

export {
  EngineeringAboutSchema,
  ArtsScienceAboutSchema,
  PolytechnicAboutSchema,
  MainAboutSchema,
  CoePageSchema,
} from "./aboutPage";
export type {
  EngineeringAboutValue,
  ArtsScienceAboutValue,
  PolytechnicAboutValue,
  MainAboutValue,
  CoePageValue,
  AboutPageValue,
} from "./aboutPage";

export { CampusLifePageSchema, CAMPUS_LIFE_LIMITS } from "./campusLifePage";
export type { CampusLifePageValue } from "./campusLifePage";

export {
  AccreditationsPageSchema,
  ACCREDITATIONS_PAGE_LIMITS,
} from "./accreditationsPage";
export type {
  AccreditationsPageValue,
  AccreditationItemValue,
} from "./accreditationsPage";

export {
  ResearchPageSchema,
  GroupsPageSchema,
  DocumentsPageSchema,
  RESEARCH_PAGE_LIMITS,
  GROUPS_PAGE_LIMITS,
  DOCUMENTS_PAGE_LIMITS,
} from "./engineeringPages";
export type {
  ResearchPageValue,
  ResearchTabValue,
  ResearchTabSectionValue,
  ResearchCentreValue,
  PublicationValue,
  GroupsPageValue,
  GroupValue,
  GroupMemberValue,
  DocumentsPageValue,
  DocumentCategoryValue,
  DocumentItemValue,
} from "./engineeringPages";

export {
  ContentPageSchema,
  ContentBlockSchema,
  ContentDocSchema,
  ContentCellSchema,
  ContentImageSchema,
  CONTENT_PAGE_LIMITS,
  CONTENT_BLOCK_TYPES,
  CONTENT_BLOCK_LABELS,
  emptyContentBlock,
} from "./contentPage";
export type {
  ContentPageValue,
  ContentBlockValue,
  ContentBlockType,
  ContentDocValue,
  ContentDocGroupValue,
  ContentCellValue,
  ContentTableRowValue,
  ContentImageValue,
  ContentImageGroupValue,
  ContentTimelineEntryValue,
  ContentAccordionItemValue,
  ContentBreadcrumbValue,
} from "./contentPage";

export { NaacPageSchema, NAAC_PAGE_LIMITS } from "./naacPage";
export type {
  NaacPageValue,
  NaacDocValue,
  NaacDocGroupValue,
  NaacDocSectionValue,
  NaacQualitativeRowValue,
  NaacQuantitativeRowValue,
} from "./naacPage";

export {
  SeoEntrySchema,
  SeoPagesSchema,
  ProgramSeoSchema,
  SEO_RECOMMENDED,
  LIMITS as SEO_LIMITS,
} from "./seo";
export type { SeoEntry, SeoPagesValue, ProgramSeoValue } from "./seo";

export { ResetOptionsSchema } from "./reset";
export type { ResetOptions } from "./reset";

export {
  BackupScheduleSchema,
  BACKUP_FREQUENCIES,
  MAX_BACKUP_KEEP,
} from "./backupSchedule";
export type { BackupScheduleInput } from "./backupSchedule";

export { CareersPageSchema, CAREERS_PAGE_LIMITS } from "./careersPage";
export type { CareersPageValue } from "./careersPage";
