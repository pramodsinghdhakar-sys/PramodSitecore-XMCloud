/**
 * Component map used by XM Cloud Pages to resolve renderings to React components.
 * Add each component you want available to editors in Pages.
 */
import type { NextjsContentSdkComponent } from '@sitecore-content-sdk/nextjs';
import DummyComponent from '@components/DummyComponent';

// Valid components present in src/story-book
import Accordion from '@components/Accordion/Accordion';
import ContactFormBanner from '@components/ContactFormBanner/ContactFormBanner';
import Downloads from '@components/Downloads/Downloads';
import ImageGallery from '@components/ImageGallery/ImageGallery';
import SimpleHeading from '@components/SimpleHeading/SimpleHeading';
import TextHighlight from '@components/TextHighlight/TextHighlight';
import AccordionItem from '@components/AccordionItem/AccordionItem';

// Missing components - using DummyComponent
const Header = DummyComponent;
const HeaderLogo = DummyComponent;
const TopHeader = DummyComponent;
const HeroBanner = DummyComponent;
const LanguageSelector = DummyComponent;
const HorizontalTeaser = DummyComponent;
const PartialDesignDynamicPlaceholder = DummyComponent;
const CertificatesSlider = DummyComponent;
const AdvantageCards = DummyComponent;
const IndustrySectorTeaser = DummyComponent;
const EntityReference = DummyComponent;
const LatestNewsFeed = DummyComponent;
const IndividualProductsDisplay = DummyComponent;
const IndividualProductTeaserGrid = DummyComponent;
const ProductTeaserGrid = DummyComponent;
const Footer = DummyComponent;
const FooterSocialAccounts = DummyComponent;
const GlobalFooter = DummyComponent;
const WorkwearCollectionsTeaserGrid = DummyComponent;
const WysiwygTable = DummyComponent;
const WysiwygBlock = DummyComponent;
const HorizontalCards = DummyComponent;
const ImageComponent = DummyComponent;
const Logos = DummyComponent;
const SliderComponent = DummyComponent;
const CardComponent = DummyComponent;
const StickyBackToTop = DummyComponent;
const Testimonial = DummyComponent;
const StickyContactBar = DummyComponent;
const AreasComponent = DummyComponent;
const DialogPopupLink = DummyComponent;
const LandingPageColumns = DummyComponent;
const DownloadComponent = DummyComponent;
const CircularAnimationComponent = DummyComponent;
const LinkList = DummyComponent;
const VideoPlayer = DummyComponent;
const BreadcrumbNavigation = DummyComponent;
const LinkAnimated = DummyComponent;
const CategoryListing = DummyComponent;

// Start with an empty map. Add components back when they are XM Cloud ready.
export const componentMap = new Map<string, NextjsContentSdkComponent>([
  ['Header', Header as NextjsContentSdkComponent],
  ['HeaderLogo', HeaderLogo as NextjsContentSdkComponent],
  ['TopHeader', TopHeader as NextjsContentSdkComponent],
  ['LanguageSelector', LanguageSelector as NextjsContentSdkComponent],
  ['PartialDesignDynamicPlaceholder', PartialDesignDynamicPlaceholder as NextjsContentSdkComponent],
  ['HeroBanner', HeroBanner as NextjsContentSdkComponent],
  ['TextHighlight', TextHighlight as NextjsContentSdkComponent],
  ['HorizontalTeaser', HorizontalTeaser as NextjsContentSdkComponent],
  ['ContactFormBanner', ContactFormBanner as NextjsContentSdkComponent],
  ['CertificatesSlider', CertificatesSlider as NextjsContentSdkComponent],
  ['Accordion', Accordion as NextjsContentSdkComponent],
  ['AdvantageCards', AdvantageCards as NextjsContentSdkComponent],
  ['IndustrySectorTeaser', IndustrySectorTeaser as NextjsContentSdkComponent],
  ['EntityReference', EntityReference as NextjsContentSdkComponent],
  ['LatestNewsFeed', LatestNewsFeed as NextjsContentSdkComponent],
  ['IndividualProductsDisplay', IndividualProductsDisplay as NextjsContentSdkComponent],
  ['IndividualProductTeaserGrid', IndividualProductTeaserGrid as NextjsContentSdkComponent],
  ['ProductTeaserGrid', ProductTeaserGrid as NextjsContentSdkComponent],
  ['Footer', Footer as NextjsContentSdkComponent],
  ['FooterSocialAccounts', FooterSocialAccounts as NextjsContentSdkComponent],
  ['GlobalFooter', GlobalFooter as NextjsContentSdkComponent],
  ['WorkwearCollectionsTeaserGrid', WorkwearCollectionsTeaserGrid as NextjsContentSdkComponent],
  ['Downloads', Downloads as NextjsContentSdkComponent],
  ['SimpleHeading', SimpleHeading as NextjsContentSdkComponent],
  ['ImageGallery', ImageGallery as NextjsContentSdkComponent],
  ['WysiwygTable', WysiwygTable as NextjsContentSdkComponent],
  ['WysiwygBlock', WysiwygBlock as NextjsContentSdkComponent],
  ['HorizontalCards', HorizontalCards as NextjsContentSdkComponent],
  ['ImageComponent', ImageComponent as NextjsContentSdkComponent],
  ['Logos', Logos as NextjsContentSdkComponent],
  ['SliderComponent', SliderComponent as NextjsContentSdkComponent],
  ['CardComponent', CardComponent as NextjsContentSdkComponent],
  ['StickyBackToTop', StickyBackToTop as NextjsContentSdkComponent],
  ['Testimonial', Testimonial as NextjsContentSdkComponent],
  ['LandingPageColumns', LandingPageColumns as NextjsContentSdkComponent],
  ['StickyContactBar', StickyContactBar as NextjsContentSdkComponent],
  ['AreasComponent', AreasComponent as NextjsContentSdkComponent],
  ['DialogPopupLink', DialogPopupLink as NextjsContentSdkComponent],
  ['DownloadComponent', DownloadComponent as NextjsContentSdkComponent],
  ['CircularAnimationComponent', CircularAnimationComponent as NextjsContentSdkComponent],
  ['LinkList', LinkList as NextjsContentSdkComponent],
  ['VideoPlayer', VideoPlayer as NextjsContentSdkComponent],
  ['BreadcrumbNavigation', BreadcrumbNavigation as NextjsContentSdkComponent],
  ['LinkAnimated', LinkAnimated as NextjsContentSdkComponent],
  ['CategoryListingSection', CategoryListing as NextjsContentSdkComponent],
]);
