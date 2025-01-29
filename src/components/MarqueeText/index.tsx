import React from 'react';
import { Marquee } from '@animatereactnative/marquee';
import { PixelRatio } from 'react-native';

const MarqueeComponent = ({ children }) => {
    if (PixelRatio.get() < 3) {

        return (
            children
        );
    }
    return (
        <Marquee spacing={20} speed={1} >
            {children}
        </Marquee>
    );
};

export default MarqueeComponent;
