// @ts-nocheck
import type { LatestNewsFeedProps } from '../../components/LatestNewsFeed/LatestNewsFeed.props';
import { createMockParams, createMockRendering } from '../sitecore';
import { imageFieldJson, linkFieldJson, textFieldJson } from '../fields';

export const createLatestNewsFeedProps = (
  overrides: Partial<LatestNewsFeedProps> = {}
): LatestNewsFeedProps => ({
  rendering: createMockRendering('LatestNewsFeed'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        title: textFieldJson('What’s new?'),
        newsSource: textFieldJson('Workwear'),
        ctaText: textFieldJson('Learn more'),
        manualNewsItems: {
          results: [
            {
              title: textFieldJson('RFID tracking revolutionizes workwear management'),
              summary: textFieldJson(
                'Discover how RFID technology is transforming the way businesses track and manage their workwear inventory, improving efficiency and reducing costs.'
              ),
              image: imageFieldJson({
                src: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80',
                width: 600,
                height: 600,
                alt: 'RFID tracking technology in workwear',
              }),
              publishDate: textFieldJson('2025-10-15'),
              articleLink: linkFieldJson({
                href: '/en/workwear/blog/rfid-tracking',
                text: 'Learn more',
              }),
              tagList: {
                results: [
                  { name: textFieldJson('Technology') },
                  { name: textFieldJson('Innovation') },
                ],
              },
            },
            {
              title: textFieldJson('Sustainable workwear: The future of corporate fashion'),
              summary: textFieldJson(
                'Learn about the latest trends in sustainable workwear and how companies are embracing eco-friendly materials and practices.'
              ),
              image: imageFieldJson({
                src: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=600&auto=format&fit=crop&q=80',
                width: 600,
                height: 600,
                alt: 'Sustainable workwear collection',
              }),
              publishDate: textFieldJson('2025-10-10'),
              articleLink: linkFieldJson({
                href: '/en/workwear/blog/sustainable-fashion',
                text: 'Read article',
              }),
              tagList: {
                results: [
                  { name: textFieldJson('Sustainability') },
                  { name: textFieldJson('Fashion') },
                ],
              },
            },
            {
              title: textFieldJson('Safety standards in high-visibility workwear'),
              summary: textFieldJson(
                'Understanding the latest safety regulations and standards for high-visibility workwear in various industries.'
              ),
              image: imageFieldJson({
                src: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=600&auto=format&fit=crop&q=80',
                width: 600,
                height: 600,
                alt: 'High-visibility safety workwear',
              }),
              publishDate: textFieldJson('2025-10-05'),
              articleLink: linkFieldJson({
                href: '/en/workwear/blog/safety-standards',
                text: 'Learn more',
              }),
              tagList: {
                results: [{ name: textFieldJson('Safety') }, { name: textFieldJson('Standards') }],
              },
            },
            {
              title: textFieldJson('Custom branding solutions for corporate workwear'),
              summary: textFieldJson(
                'Explore the various options for customizing and branding your corporate workwear to reflect your company identity.'
              ),
              image: imageFieldJson({
                src: 'https://www.cws.com/sites/default/files/styles/teaser_image_600_x_600_/public/2025-09/dunking_contest_hannover.jpg.webp?itok=xj0xTRo3',
                width: 600,
                height: 600,
                alt: 'Custom branded workwear',
              }),
              publishDate: textFieldJson('2025-09-28'),
              articleLink: linkFieldJson({
                href: '/en/workwear/blog/custom-branding',
                text: 'Learn more',
              }),
              tagList: {
                results: [{ name: textFieldJson('Branding') }, { name: textFieldJson('Design') }],
              },
            },
            {
              title: textFieldJson('The importance of proper fit in workwear'),
              summary: textFieldJson(
                'Why proper fit matters in workwear and how it affects comfort, safety, and productivity in the workplace.'
              ),
              image: imageFieldJson({
                src: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600&auto=format&fit=crop&q=80',
                width: 600,
                height: 600,
                alt: 'Properly fitted workwear',
              }),
              publishDate: textFieldJson('2025-09-20'),
              articleLink: linkFieldJson({
                href: '/en/workwear/blog/proper-fit',
                text: 'Read more',
              }),
              tagList: {
                results: [{ name: textFieldJson('Comfort') }, { name: textFieldJson('Safety') }],
              },
            },
            {
              title: textFieldJson('Maintenance tips for extending workwear lifespan'),
              summary: textFieldJson(
                'Professional tips and best practices for maintaining and caring for your workwear to maximize its lifespan.'
              ),
              image: imageFieldJson({
                src: 'https://images.unsplash.com/photo-1517677208171-0bc6725a3e60?w=600&auto=format&fit=crop&q=80',
                width: 600,
                height: 600,
                alt: 'Workwear maintenance',
              }),
              publishDate: textFieldJson('2025-09-15'),
              articleLink: linkFieldJson({
                href: '/en/workwear/blog/maintenance-tips',
                text: 'Learn more',
              }),
              tagList: {
                results: [
                  { name: textFieldJson('Maintenance') },
                  { name: textFieldJson('Best Practices') },
                ],
              },
            },
          ],
        },
      },
    },
  },
  ...overrides,
});

export const createLatestNewsFeedMock = createLatestNewsFeedProps;
