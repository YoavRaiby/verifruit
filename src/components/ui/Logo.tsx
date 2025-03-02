
import React from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

interface LogoProps {
  width?: number;
  height?: number;
  className?: string;
}

const Logo = ({ width = 120, height = 60, className = '' }: LogoProps) => {
  return (
    <div style={{ width, height }} className={className}>
      <DotLottieReact
        src="https://lottie.host/a38ddd2c-279c-4d59-b062-42eee880f1cc/4XAXHqKV35.lottie"
        loop
        autoplay
      />
    </div>
  );
};

export default Logo;
