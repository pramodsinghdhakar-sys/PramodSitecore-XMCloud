// @ts-nocheck
import { ComponentRendering, useSitecore } from '@sitecore-content-sdk/nextjs';

type FallbackComponentProps = {
  rendering: ComponentRendering;
};

/**
 * Fallback component for renderings that haven't been mapped yet.
 * Displays the component name and allows editing in Experience Editor.
 */
export default function FallbackComponent({ rendering }: FallbackComponentProps) {
  const { page } = useSitecore();
  const isPageEditing = page.mode.isEditing;
  const componentName = rendering.componentName || 'Unknown Component';

  if (isPageEditing) {
    return (
      <div
        className="m-4 border-2 border-dashed border-gray-300 bg-yellow-50 p-4"
        data-e2e-component={componentName}
      >
        <p className="text-sm text-gray-600">
          Component: <strong>{componentName}</strong>
        </p>
        <p className="mt-1 text-xs text-gray-500">
          This component is not yet mapped. Add it to the component map to render it.
        </p>
      </div>
    );
  }

  // In non-editing mode, don't render unmapped components
  return null;
}
