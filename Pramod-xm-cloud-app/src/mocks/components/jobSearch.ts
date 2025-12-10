// @ts-nocheck
import type { JobSearchFields } from '@/components/JobSearch/job-search.props';

interface JobSearchMockOptions {
  title?: string;
  searchPlaceholder?: string;
  searchButtonText?: string;
  searchActionUrl?: string;
}

export const createJobSearchMock = (options?: JobSearchMockOptions): JobSearchFields => {
  const {
    title = 'Find your Job at CWS Workwear',
    searchPlaceholder = '',
    searchButtonText = 'Search',
    searchActionUrl = '/en/workwear/career/search',
  } = options || {};

  return {
    data: {
      datasource: {
        title: {
          jsonValue: {
            value: title,
          },
        },
        searchPlaceholder: {
          jsonValue: {
            value: searchPlaceholder,
          },
        },
        searchButtonText: {
          jsonValue: {
            value: searchButtonText,
          },
        },
        searchActionUrl: {
          jsonValue: {
            value: {
              href: searchActionUrl,
              text: searchButtonText,
              linktype: 'internal',
              url: searchActionUrl,
              anchor: '',
              target: '',
            },
          },
        },
      },
    },
  };
};
