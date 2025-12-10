// @ts-nocheck
import type { SliderComponentProps } from '@/components/SliderComponent/SliderComponent.props';
import { createMockParams, createMockRendering } from '@/mocks/sitecore';
import { imageFieldJson, linkFieldJson, richTextFieldJson, textFieldJson } from '@/mocks/fields';

export const createSliderComponentMock = (
  overrides: Partial<SliderComponentProps> = {}
): SliderComponentProps => ({
  rendering: createMockRendering('SliderComponent'),
  params: createMockParams(),
  fields: {
    data: {
      datasource: {
        title: textFieldJson('How our service supports you'),
        progressIndicatorLabel: textFieldJson('Step'),
        enableSnapScroll: {
          jsonValue: {
            value: true,
          },
        },
        slides: {
          targetItems: [
            {
              title: textFieldJson('Consultation'),
              description: richTextFieldJson(
                '<p>Our experts visit your facility to understand your specific needs and challenges. We assess your current laundry processes and identify opportunities for improvement.</p><p>This initial consultation helps us tailor our service to your exact requirements.</p>'
              ),
              image: imageFieldJson({
                src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1600&auto=format&fit=crop&q=80',
                width: 1600,
                height: 900,
                alt: 'Healthcare professional in consultation',
              }),
              ctaText: textFieldJson('Learn more about consultation'),
              ctaLink: linkFieldJson({
                href: '/healthcare/consultation',
                text: 'Learn more about consultation',
              }),
              backgroundTheme: textFieldJson('light'),
            },
            {
              title: textFieldJson('Fitting'),
              description: richTextFieldJson(
                '<p>We provide professional fitting services to ensure perfect sizing for all staff members. Our garments are designed for comfort and durability in healthcare settings.</p><p>Each team member receives personalized attention to find the right fit.</p>'
              ),
              image: imageFieldJson({
                src: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1600&auto=format&fit=crop&q=80',
                width: 1600,
                height: 900,
                alt: 'Healthcare clothing fitting session',
              }),
              ctaText: textFieldJson('Explore fitting options'),
              ctaLink: linkFieldJson({
                href: '/healthcare/fitting',
                text: 'Explore fitting options',
              }),
              backgroundTheme: textFieldJson('dark'),
            },
            {
              title: textFieldJson('Laundry cycle'),
              description: richTextFieldJson(
                '<p>Our efficient laundry service ensures a constant supply of clean, hygienic workwear. We collect, clean, and deliver garments on a reliable schedule.</p><p>All items are processed to healthcare industry standards with advanced cleaning technology.</p>'
              ),
              image: imageFieldJson({
                src: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=1600&auto=format&fit=crop&q=80',
                width: 1600,
                height: 900,
                alt: 'Professional laundry service',
              }),
              ctaText: textFieldJson('See our process'),
              ctaLink: linkFieldJson({
                href: '/healthcare/laundry',
                text: 'See our process',
              }),
              backgroundTheme: textFieldJson('light'),
            },
            {
              title: textFieldJson('Delivery'),
              description: richTextFieldJson(
                '<p>Fresh, professionally laundered garments are delivered directly to your facility. Our logistics team ensures timely delivery that fits your schedule.</p><p>We maintain strict hygiene protocols throughout the entire delivery process.</p>'
              ),
              image: imageFieldJson({
                src: 'https://images.unsplash.com/photo-1566576721346-d4a3b4eaeb55?w=1600&auto=format&fit=crop&q=80',
                width: 1600,
                height: 900,
                alt: 'Delivery service in action',
              }),
              ctaText: textFieldJson('Contact us'),
              ctaLink: linkFieldJson({
                href: '/contact',
                text: 'Contact us',
              }),
              backgroundTheme: textFieldJson('light'),
            },
          ],
        },
      },
    },
  },
  ...overrides,
});
