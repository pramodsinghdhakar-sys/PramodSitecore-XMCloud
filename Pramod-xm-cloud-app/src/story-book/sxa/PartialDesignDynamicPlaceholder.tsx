// @ts-nocheck
'use client';

import type { ComponentRendering } from '@sitecore-content-sdk/nextjs';
import { Placeholder } from '@sitecore-content-sdk/nextjs';

type DynamicPlaceholderProps = {
  rendering: ComponentRendering;
};

const PartialDesignDynamicPlaceholder = ({ rendering }: DynamicPlaceholderProps) => {
  const placeholderName = rendering?.params?.sig || '';

  if (!placeholderName) {
    return null;
  }

  return <Placeholder name={placeholderName} rendering={rendering} />;
};

export default PartialDesignDynamicPlaceholder;
