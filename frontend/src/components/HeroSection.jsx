import React from 'react';

function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1445205170230-053b83016050?w=1920&h=1080&fit=crop')`
        }}
      />

      {/* Neon Grid Overlay */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-neon/10 via-transparent to-accentBlue/10" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 234, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 234, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-20 w-32 h-32 border border-neon/30 rounded-full animate-pulse" />
      <div className="absolute bottom-32 right-16 w-24 h-24 border border-accentBlue/20 rounded-full animate-pulse delay-1000" />
      <div className="absolute top-1/2 left-10 w-16 h-16 border border-neon/40 rounded-full animate-pulse delay-500" />

      {/* Main Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
        <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black tracking-wider font-orbitron text-white mb-6 leading-none">
          <span className="block text-white">
            UNEARTH YOUR EDGE
          </span>
        </h1>

        <p className="text-xl sm:text-2xl text-neon mb-12 font-inter font-light max-w-2xl mx-auto leading-relaxed tracking-widest">
          UA WORLDWIDE // NEW FRONTIERS IN APPAREL
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button className="group relative px-8 py-4 bg-gradient-to-r from-neon to-accentBlue text-bg font-bold text-lg rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-neon/50">
            <span className="relative z-10 font-orbitron tracking-wider">SHOP COLLECTION</span>
            <div className="absolute inset-0 bg-gradient-to-r from-accentBlue to-neon opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>

          <button className="group relative px-8 py-4 border-2 border-neon text-neon font-bold text-lg rounded-lg overflow-hidden transition-all duration-300 hover:bg-neon hover:text-bg hover:scale-105">
            <span className="relative z-10 font-orbitron tracking-wider">EXPLORE DROPS</span>
            <div className="absolute inset-0 bg-neon opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-neon/50 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-neon rounded-full mt-2 animate-pulse" />
          </div>
        </div>
      </div>

      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accentBlue/10 rounded-full blur-3xl animate-pulse delay-1000" />
    </section>
  );
}

export default HeroSection;