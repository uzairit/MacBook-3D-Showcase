import React from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls, ScrollControls } from '@react-three/drei';
import "./style.css";
import MacContainer from './MacContainer';

function App() {
  return (
    <div className='w-full h-screen'>
      <div className='navbar line flex flex-wrap justify-center gap-4 pt-6 pb-3 absolute top-0 left-1/2 -translate-x-1/2 sm:gap-6 md:gap-10 md:flex-nowrap'>
        {[
          "iPhone", "iPad", "services", "ios", "mac", "products",
          "iPhone", "iPad", "services", "ios", "mac", "products"
        ].map((e, i) => <a key={i} href='#' className='text-white font-[400] text-xs sm:text-sm md:text-base capitalize'>{e}</a>)
        }
      </div>
      <div className='absolute flex flex-col items-center text-white top-32 left-1/2 -translate-x-1/2'>
        <h3 className='masked text-7xl tracking-tighter font-bold'>Macbook</h3>
        <p className='text-center w-3/4'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sed, quisquam. Consectetur, assumenda sint.</p>
      </div>
      <Canvas camera={{ fov: 20, position: [0, -10, 150] }}>
        <Environment
          files={[
            "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/studio_small_09_2k.hdr"
          ]}
        />
        <ScrollControls pages={3}>
          <MacContainer />
        </ScrollControls>
      </Canvas>
    </div>
  )
}

export default App