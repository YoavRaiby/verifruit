
import React from 'react';
import { DotLottieCommonPlayer as DotLottiePlayer } from '@lottiefiles/dotlottie-react';

const AnimatedLogo = () => {
  return (
    <div className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center">
      <DotLottiePlayer
        src="https://lottie.host/a38ddd2c-279c-4d59-b062-42eee880f1cc/4XAXHqKV35.lottie"
        background="transparent"
        speed={1}
        loop
        autoplay
        style={{ width: '100%', height: '100%' }}
      />
    </div>
  );
};

export default AnimatedLogo;
