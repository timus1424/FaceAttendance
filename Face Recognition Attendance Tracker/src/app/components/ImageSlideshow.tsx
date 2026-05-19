import { useState, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';

const slideshowImages = [
  {
    src: "https://images.unsplash.com/photo-1737505599159-5ffc1dcbc08f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcnRpZmljaWFsJTIwaW50ZWxsaWdlbmNlJTIwYnJhaW4lMjBuZXVyYWwlMjBuZXR3b3JrfGVufDF8fHx8MTc1Njg1MzUwMXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "AI and neural network visualization",
    caption: "AI-Powered Learning"
  },
  {
    src: "https://images.unsplash.com/photo-1743677077216-00a458eff9e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHxyb2JvdGljcyUyMGVuZ2luZWVyaW5nJTIwc3R1ZGVudHMlMjBsZWFybmluZ3xlbnwxfHx8fDE3NTY5MDIxOTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Robotics and engineering education",
    caption: "Robotics & Engineering"
  },
  {
    src: "https://images.unsplash.com/photo-1621271738149-c805707b11de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMGFzdHJvbm9teSUyMHN0dWRlbnRzJTIwdGVsZXNjb3BlfGVufDF8fHx8MTc1NjkwMjE5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Space and astronomy education",
    caption: "Space Exploration"
  },
  {
    src: "https://images.unsplash.com/photo-1753613648191-4771cf76f034?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjbGFzc3Jvb20lMjB0ZWNobm9sb2d5JTIwc3R1ZGVudHN8ZW58MXx8fHwxNzU2ODEyMDg5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Modern classroom with technology",
    caption: "Digital Classrooms"
  },
  {
    src: "https://images.unsplash.com/photo-1663246544984-2730f63628b4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcG9ydHMlMjB0ZWFtJTIwc3R1ZGVudHMlMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc1NjkwMjE5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Sports and team collaboration",
    caption: "Teamwork & Sports"
  },
  {
    src: "https://images.unsplash.com/photo-1733426509854-10931d84009a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2llbmNlJTIwbGFib3JhdG9yeSUyMHN0dWRlbnRzJTIwZXhwZXJpbWVudHxlbnwxfHx8fDE3NTY5MDIxOTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Science laboratory experiments",
    caption: "Scientific Discovery"
  },
  {
    src: "https://images.unsplash.com/photo-1539413595691-37a09a48579b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwY2FwJTIwZGlwbG9tYSUyMHN1Y2Nlc3MlMjBjZWxlYnJhdGlvbnxlbnwxfHx8fDE3NTY5MDI2ODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    alt: "Graduation celebration and academic achievement",
    caption: "Academic Success"
  }
];

export function ImageSlideshow() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % slideshowImages.length);
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      <div className="aspect-[4/3] max-w-md mx-auto rounded-2xl overflow-hidden bg-[#2ECC71]/5 p-4 shadow-lg">
        {/* Image Container */}
        <div className="relative w-full h-full rounded-xl overflow-hidden">
          <ImageWithFallback
            src={slideshowImages[currentIndex].src}
            alt={slideshowImages[currentIndex].alt}
            className="w-full h-full object-cover transition-opacity duration-1000"
          />
          
          {/* Overlay with caption */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent">
            <div className="absolute bottom-4 left-4 right-4">
              <p className="text-white font-medium text-sm bg-black/30 backdrop-blur-sm rounded-lg px-3 py-2">
                {slideshowImages[currentIndex].caption}
              </p>
            </div>
          </div>
        </div>
        
        {/* Progress indicators */}
        <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
          {slideshowImages.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentIndex 
                  ? 'bg-[#2ECC71] scale-125' 
                  : 'bg-white/60 hover:bg-white/80'
              }`}
              onClick={() => setCurrentIndex(index)}
              role="button"
              tabIndex={0}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
      
      {/* Floating accent elements */}
      <div className="absolute -top-4 -right-4 w-8 h-8 bg-[#2ECC71] rounded-full opacity-80"></div>
      <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-[#2ECC71]/60 rounded-full"></div>
    </div>
  );
}