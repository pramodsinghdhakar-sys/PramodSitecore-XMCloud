import React from 'react';
import { Image, ImageField } from '@sitecore-content-sdk/nextjs';

interface ImageWrapperProps {
    image?: ImageField;
    className?: string;
    wrapperClass?: string;
    alt?: string;
}

export const Default = ({ image, className, wrapperClass, alt }: ImageWrapperProps) => {
    if (!image?.value?.src) return null;

    return (
        <div className={wrapperClass}>
            <Image field={image} className={className} alt={alt} />
        </div>
    );
};

export default Default;
