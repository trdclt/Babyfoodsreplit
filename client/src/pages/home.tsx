import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Heart, Baby, Utensils, Clock, Gift, Users, ShieldCheck, Star, CheckCircle, TriangleAlert, Flame, ArrowRight, Receipt, ChevronLeft, ChevronRight } from "lucide-react";
import useEmblaCarousel from 'embla-carousel-react';
import seeInsideBook1 from "@assets/See_inside_the_book_1_imagem_1754574373852.png";
import seeInsideBook2 from "@assets/See_inside_the_book_2_imagem_1754574376194.png";
import seeInsideBook3 from "@assets/See_inside_the_book_3_imagem_1754574377950.png";
import seeInsideBook4 from "@assets/See_inside_the_book_4_imagem_1754574380353.png";
import testimonial1 from "@assets/1_1754576018725.png";
import testimonial2 from "@assets/2_1754576018726.png";
import testimonial3 from "@assets/3_1754576018726.png";
import testimonial4 from "@assets/4_1754576018726.png";
import testimonial5 from "@assets/5_1754576720635.png";
import notificationSound from "@assets/bell-ringing-05 (1)_1754577657183.wav";
import bonus1 from "@assets/Untitled_design_13_1754584641752.png";
import bonus2 from "@assets/Untitled_design_14_1754584641752.png";
import bonus3 from "@assets/Untitled_design_12_1754584641753.png";

// Live Purchase Notification Component
const LivePurchaseNotification = () => {
  const [notification, setNotification] = useState<{ name: string; show: boolean } | null>(null);
  
  const femaleNames = [
    "Emma", "Olivia", "Ava", "Isabella", "Sophia", "Charlotte", "Mia", "Amelia",
    "Harper", "Evelyn", "Abigail", "Emily", "Elizabeth", "Mila", "Ella", "Avery",
    "Sofia", "Camila", "Aria", "Scarlett", "Victoria", "Madison", "Luna", "Grace",
    "Chloe", "Penelope", "Layla", "Riley", "Zoey", "Nora", "Lily", "Eleanor",
    "Hannah", "Lillian", "Addison", "Aubrey", "Ellie", "Stella", "Natalie", "Zoe"
  ];

  const playNotificationSound = () => {
    const audio = new Audio(notificationSound);
    audio.volume = 0.3;
    audio.play().catch(e => console.log('Audio play failed:', e));
  };

  useEffect(() => {
    const showNotification = () => {
      const randomName = femaleNames[Math.floor(Math.random() * femaleNames.length)];
      setNotification({ name: randomName, show: true });
      playNotificationSound();
      
      // Hide notification after 4 seconds
      setTimeout(() => {
        setNotification(prev => prev ? { ...prev, show: false } : null);
      }, 4000);
      
      // Clear notification completely after animation
      setTimeout(() => {
        setNotification(null);
      }, 4500);
    };

    // Show first notification after 3 seconds
    const initialTimer = setTimeout(showNotification, 3000);
    
    // Then show notifications every 15-25 seconds
    const intervalTimer = setInterval(() => {
      const randomDelay = Math.random() * 10000 + 15000; // 15-25 seconds
      setTimeout(showNotification, randomDelay);
    }, 25000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(intervalTimer);
    };
  }, []);

  if (!notification) return null;

  return (
    <div 
      className={`fixed top-4 right-4 z-50 transition-all duration-500 transform ${
        notification.show 
          ? 'translate-x-0 opacity-100' 
          : 'translate-x-full opacity-0'
      }`}
    >
      <div className="bg-white rounded-lg shadow-lg border-l-4 border-coral p-4 max-w-sm">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-900">
              <span className="font-semibold">{notification.name}</span> just purchased the eBook
            </p>
            <p className="text-xs text-gray-500 mt-1">A few seconds ago</p>
          </div>
        </div>
      </div>
    </div>
  );
};

// Carousel Components
const EBookPreviewCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    align: 'center',
    dragFree: true,
    containScroll: 'trimSnaps'
  });

  useEffect(() => {
    if (!emblaApi) return;

    const autoScroll = () => {
      if (emblaApi) {
        emblaApi.scrollNext();
      }
    };

    const interval = setInterval(autoScroll, 3000); // Auto-scroll every 3 seconds

    return () => clearInterval(interval);
  }, [emblaApi]);

  const recipes = [
    {
      title: "Baby's Little Meals",
      image: seeInsideBook1,
      gradient: "from-white to-white"
    },
    {
      title: "Homemade Yogurt - Strawberry with Yam",
      image: seeInsideBook2,
      gradient: "from-white to-white"
    },
    {
      title: "Strawberry Yogurt with Yam Recipe",
      image: seeInsideBook3,
      gradient: "from-white to-white"
    },
    {
      title: "Porridge - Banana with Oats",
      image: seeInsideBook4,
      gradient: "from-white to-white"
    }
  ];

  const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
  const scrollNext = () => emblaApi && emblaApi.scrollNext();

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {recipes.map((recipe, index) => (
            <div key={index} className="flex-[0_0_100%] min-w-0 px-2 md:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
              <Card className={`bg-gradient-to-br ${recipe.gradient} rounded-2xl p-2 h-[600px] relative overflow-hidden aspect-[9/16] shadow-lg`}>
                <CardContent className="p-0 h-full flex flex-col">
                  <img 
                    src={recipe.image}
                    alt={recipe.title}
                    className="w-full h-full object-contain rounded-xl carousel-image" 
                  />
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
      
      <Button
        variant="outline"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white z-10"
        onClick={scrollPrev}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      
      <Button
        variant="outline"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white z-10"
        onClick={scrollNext}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
};

const GiftsCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    align: 'start',
    dragFree: true,
    containScroll: false,
    slidesToScroll: 'auto'
  });

  useEffect(() => {
    if (!emblaApi) return;

    let isScrolling = true;
    let scrollProgress = 0;
    
    const smoothScroll = () => {
      if (!isScrolling || !emblaApi) return;
      
      scrollProgress += 0.002; // Very slow continuous movement
      
      if (scrollProgress >= 1) {
        scrollProgress = 0;
        emblaApi.scrollNext();
      } else {
        const currentIndex = emblaApi.selectedScrollSnap();
        const targetIndex = (currentIndex + 1) % emblaApi.scrollSnapList().length;
        const progress = scrollProgress;
        
        // Smooth interpolation between slides
        emblaApi.scrollTo(currentIndex + progress, false);
      }
      
      requestAnimationFrame(smoothScroll);
    };

    // Start smooth scrolling after a short delay
    const startTimer = setTimeout(() => {
      smoothScroll();
    }, 1000);

    return () => {
      clearTimeout(startTimer);
      isScrolling = false;
    };
  }, [emblaApi]);

  const gifts = [
    {
      title: "Baby Feeding Plan",
      subtitle: "from 6 to 12 Months",
      image: bonus1,
      gradient: "from-cyan-100 to-cyan-200",
      author: "Bela Lorenzo"
    },
    {
      title: "Baby Feeding Plan",
      subtitle: "from 6 to 12 Months", 
      image: bonus2,
      gradient: "from-green-100 to-green-200",
      author: "Bela Lorenzo"
    },
    {
      title: "Tips for Storing Baby Food",
      image: bonus3,
      gradient: "from-yellow-100 to-yellow-200",
      author: "Bela Lorenzo"
    }
  ];

  const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
  const scrollNext = () => emblaApi && emblaApi.scrollNext();

  return (
    <div className="relative">
      <div className="overflow-hidden gifts-carousel" ref={emblaRef}>
        <div className="flex">
          {gifts.map((gift, index) => (
            <div key={index} className="flex-[0_0_100%] min-w-0 px-2 md:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
              <Card className="bg-white rounded-2xl p-2 h-[600px] aspect-[9/16] shadow-lg">
                <CardContent className="p-0 h-full flex flex-col">
                  <img 
                    src={gift.image}
                    alt={gift.title}
                    className="w-full h-full object-contain rounded-xl carousel-image" 
                  />
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
      
      <Button
        variant="outline"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white z-10"
        onClick={scrollPrev}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      
      <Button
        variant="outline"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white z-10"
        onClick={scrollNext}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
};

const TestimonialsCarousel = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ 
    loop: true,
    align: 'center',
    dragFree: true,
    containScroll: 'trimSnaps'
  });

  useEffect(() => {
    if (!emblaApi) return;

    const autoScroll = () => {
      if (emblaApi) {
        emblaApi.scrollNext();
      }
    };

    const interval = setInterval(autoScroll, 4000); // Auto-scroll every 4 seconds (slightly different from eBook carousel)

    return () => clearInterval(interval);
  }, [emblaApi]);

  const testimonials = [
    {
      text: "I made it for my baby this afternoon and he loved it!",
      author: "Bela Lorenzo",
      image: testimonial1,
      bgColor: "bg-white",
      textColor: "text-gray-800"
    },
    {
      text: "I bought your e-book and loved the recipes, thank you!",
      author: "Happy Mom",
      image: testimonial2,
      bgColor: "bg-white",
      textColor: "text-gray-800"
    },
    {
      text: "I already bought it and I loved it!! serious love it!",
      author: "Satisfied Customer",
      image: testimonial3,
      bgColor: "bg-white",
      textColor: "text-gray-800"
    },
    {
      text: "Thanks for the tip, my son wasn't eating any fruit. I made the strawberry yogurt and he loved it.",
      author: "Grateful Mom",
      image: testimonial4,
      bgColor: "bg-white",
      textColor: "text-gray-800"
    },
    {
      text: "It's because of this feedback that we see that all our work is worth it!",
      author: "Bela Lorenzo",
      image: testimonial5,
      bgColor: "bg-white",
      textColor: "text-gray-800"
    }
  ];

  const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
  const scrollNext = () => emblaApi && emblaApi.scrollNext();

  return (
    <div className="relative">
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="flex-[0_0_100%] min-w-0 px-2 md:flex-[0_0_50%] lg:flex-[0_0_33.333%]">
              <Card className={`${testimonial.bgColor} rounded-2xl p-2 h-[600px] aspect-[9/16] shadow-lg`}>
                <CardContent className="p-0 h-full flex flex-col">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.author}
                    className="w-full h-full object-contain rounded-xl carousel-image" 
                  />
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
      
      <Button
        variant="outline"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white z-10"
        onClick={scrollPrev}
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>
      
      <Button
        variant="outline"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white z-10"
        onClick={scrollNext}
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
};

const CountdownTimer = () => {
  const [time, setTime] = useState({
    hours: 3,
    minutes: 42,
    seconds: 39
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(prevTime => {
        let { hours, minutes, seconds } = prevTime;
        
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        } else {
          // Reset timer when it reaches zero to keep it going
          hours = 3;
          minutes = 42;
          seconds = 39;
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex justify-center items-center gap-2 text-white">
      <div className="bg-black bg-opacity-60 rounded-lg px-4 py-3 min-w-[60px] text-center">
        <div className="text-2xl font-bold leading-none">
          {String(time.hours).padStart(2, '0')}
        </div>
        <div className="text-xs uppercase tracking-wider opacity-80 mt-1">
          Hours
        </div>
      </div>
      
      <div className="text-2xl font-bold text-white animate-pulse">:</div>
      
      <div className="bg-black bg-opacity-60 rounded-lg px-4 py-3 min-w-[60px] text-center">
        <div className="text-2xl font-bold leading-none">
          {String(time.minutes).padStart(2, '0')}
        </div>
        <div className="text-xs uppercase tracking-wider opacity-80 mt-1">
          Min
        </div>
      </div>
      
      <div className="text-2xl font-bold text-white animate-pulse">:</div>
      
      <div className="bg-black bg-opacity-60 rounded-lg px-4 py-3 min-w-[60px] text-center">
        <div className="text-2xl font-bold leading-none">
          {String(time.seconds).padStart(2, '0')}
        </div>
        <div className="text-xs uppercase tracking-wider opacity-80 mt-1">
          Sec
        </div>
      </div>
    </div>
  );
};

export default function Home() {
  const scrollToOffer = () => {
    document.getElementById('offer-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="font-poppins bg-beige-light text-gray-800">
      <LivePurchaseNotification />
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-beige-light to-warm-gray py-12 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            
            {/* Phone Mockup */}
            <div className="lg:w-1/2 flex justify-center">
              <div className="relative">
                {/* Phone Frame */}
                <div className="w-80 h-[600px] bg-black rounded-[2.5rem] p-2 shadow-2xl phone-mockup sm:w-80 sm:h-[600px]">
                  <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden relative">
                    {/* Phone Screen Content */}
                    <div className="gradient-coral p-6 text-white text-center">
                      <div className="bg-white text-coral rounded-full px-3 py-1 text-sm inline-block mb-4">
                        <Heart className="inline w-4 h-4 mr-1" /> I'm a mother
                      </div>
                      
                      <h2 className="text-xl font-bold mb-4">Baby Foods</h2>
                      
                      {/* Baby Character Illustration */}
                      <img 
                        src="https://images.unsplash.com/photo-1544717297-fa95b6ee9643?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200" 
                        alt="Cute baby illustration" 
                        className="w-24 h-24 mx-auto rounded-full mb-4 object-cover" 
                      />
                      
                      <div className="text-sm space-y-2 mb-6">
                        <div className="flex justify-between">
                          <span>• smoothies</span>
                          <span>• breakfast</span>
                        </div>
                        <div className="flex justify-between">
                          <span>• homemade treats</span>
                          <span>• snacks</span>
                        </div>
                        <div className="flex justify-between">
                          <span>• finger foods</span>
                          <span>• vitamins</span>
                        </div>
                        <div className="flex justify-between">
                          <span>• purees</span>
                          <span>• natural soups</span>
                        </div>
                      </div>
                      
                      <div className="bg-white text-coral rounded-xl p-4 mb-4">
                        <p className="font-bold">baby recipes</p>
                        <p className="text-sm">6 to 12 months</p>
                      </div>
                      
                      <p className="text-sm">Dani Santiago</p>
                    </div>
                    
                    {/* Bottom section of phone */}
                    <div className="p-4 text-center bg-white">
                      <div className="bg-coral text-white p-3 rounded-lg mb-3">
                        <p className="font-bold text-sm">Disclaimer</p>
                      </div>
                      <p className="text-xs text-gray-600">
                        "This e-Book was created based on personal experiences and independent research. The information contained should be viewed as a complement..."
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Content */}
            <div className="lg:w-1/2 text-center lg:text-left">
              <h1 className="text-4xl lg:text-5xl font-bold text-coral mb-6">
                <Heart className="inline w-8 h-8 mr-2" />
                Baby Foods 
                <Baby className="inline w-8 h-8 ml-2" />
              </h1>
              <p className="text-lg text-gray-700 mb-8">
                +100 nutritious and exciting recipes to transform your baby's feeding
              </p>
              
              {/* Pricing Box */}
              <Card className="bg-white rounded-2xl p-6 shadow-lg border-2 border-coral-light mb-8">
                <CardContent className="p-0">
                  <div className="text-center mb-4">
                    <p className="text-sm text-gray-600 mb-2">
                      <TriangleAlert className="inline w-4 h-4 text-yellow-500 mr-1" />
                      It's incredibly affordable, but not free...
                    </p>
                    <p className="text-xs text-gray-500 mb-4">
                      Because if it's free, nobody values it!
                    </p>
                    <p className="text-sm text-gray-600 mb-2">
                      This little book was made with love and goes for <span className="font-bold">$19.90</span> - it's almost a gift! 😊
                    </p>
                  </div>
                  
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 mb-4 text-sm text-green-700">
                    <CheckCircle className="inline w-4 h-4 text-green-500 mr-1" />
                    Over 100 recipes by phase and texture, to simplify your routine and take care of your baby's health. 
                    <Baby className="inline w-4 h-4 ml-1" /> ✨
                  </div>
                  
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-6 text-sm text-blue-700">
                    <Receipt className="inline w-4 h-4 text-blue-500 mr-1" />
                    Want an even better deal? This special price won't last long — grab it while you can!
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-4">
                    <Clock className="inline w-4 h-4 text-coral mr-1" />
                    Hurry before the price goes up!
                  </p>
                  
                  <Button 
                    onClick={scrollToOffer}
                    className="w-full bg-coral hover:bg-coral-dark text-white font-bold py-4 px-6 rounded-xl text-lg transition-colors duration-300 shadow-lg cta-button"
                  >
                    <span className="hidden sm:inline">I WANT TO TRANSFORM MY BABY'S FEEDING</span>
                    <span className="sm:hidden">TRANSFORM BABY'S FEEDING</span>
                  </Button>
                </CardContent>
              </Card>
              
              <p className="text-2xl font-bold text-coral italic">
                "My baby won't eat... what do I do?"
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-lg text-gray-700 mb-6">
            If you feel your heart sink when you see them push the plate away...
          </p>
          <p className="text-lg text-gray-700 mb-6">
            If you've cried in secret after another frustrated attempt...
          </p>
          <p className="text-lg text-gray-700 mb-8">
            If you feel guilty thinking you're failing...
          </p>
          <p className="text-xl font-semibold text-gray-800 mb-8">
            You are not alone.
          </p>
          
          <Card className="bg-coral-light bg-opacity-20 border-l-4 border-coral p-6 rounded-lg">
            <CardContent className="p-0">
              <p className="text-lg text-gray-700 italic">
                This eBook was made by a mother, for mothers who just want to see their children growing healthy, happy and well-fed.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* What is Section */}
      <section className="py-16 px-4 bg-beige-light">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-coral mb-12">
            <Utensils className="inline w-8 h-8 mr-2" />
            What is Baby Foods?
          </h2>
          
          <p className="text-lg text-gray-700 text-center mb-12 max-w-3xl mx-auto">
            Over 100 nutritious recipes, divided by phase and time, designed for your baby's taste and development. Tested, approved and made with love.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* By Age */}
            <Card className="bg-white rounded-2xl p-6 sm:p-8 text-center shadow-lg mobile-card">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Baby className="w-8 h-8 text-yellow-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">By Age</h3>
                <p className="text-gray-600">
                  Recipes adapted for each stage of baby's development.
                </p>
              </CardContent>
            </Card>
            
            {/* By Texture */}
            <Card className="bg-white rounded-2xl p-6 sm:p-8 text-center shadow-lg mobile-card">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Utensils className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">By Texture</h3>
                <p className="text-gray-600">
                  From the smoothest to the most textured, evolving and developing.
                </p>
              </CardContent>
            </Card>
            
            {/* By Meal */}
            <Card className="bg-white rounded-2xl p-6 sm:p-8 text-center shadow-lg mobile-card">
              <CardContent className="p-0">
                <div className="w-16 h-16 bg-coral-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-coral" />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-3">By Meal</h3>
                <p className="text-gray-600">
                  Complete breakfast, lunch, snack and dinner.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Preview Section - Carousel */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-coral mb-12">
            📖 See inside the eBook!
          </h2>
          
          <p className="text-lg text-gray-700 text-center mb-12">
            Some of the recipes you'll find:
          </p>
          
          <EBookPreviewCarousel />
        </div>
      </section>

      {/* Bonus Section */}
      <section className="py-16 px-4 bg-beige-light">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-coral mb-12">
            <Gift className="inline w-8 h-8 mr-2" />
            Bonus you receive together:
          </h2>
          
          <div className="space-y-4">
            {[
              "Ready-made cards by age",
              "Food introduction checklist", 
              "Texture guide by phase",
              "Suggestions for picky babies",
              "Monthly planning calendar"
            ].map((bonus, index) => (
              <Card key={index} className="bg-white rounded-xl p-4 border-l-4 border-yellow-400 shadow-sm">
                <CardContent className="p-0">
                  <div className="flex items-center">
                    <CheckCircle className="w-5 h-5 text-green-500 mr-3" />
                    <span className="text-gray-800">{bonus}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Gifts Section - Carousel */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-coral mb-12">
            <Gift className="inline w-8 h-8 mr-2" />
            Little gifts you take with you!
          </h2>
          
          <p className="text-center text-gray-700 mb-12">
            In addition to the complete eBook with over 100 recipes, you'll receive these incredible bonuses to make your routine even easier:
          </p>
          
          <GiftsCarousel />
        </div>
      </section>

      {/* Testimonials Section - Carousel */}
      <section className="py-16 px-4 bg-beige-light">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-3xl font-bold text-center text-coral mb-12">
            💬 What are moms saying?
          </h2>
          
          <p className="text-center text-gray-700 mb-12">
            Over 10,000 moms are already using the eBook and getting incredible results! See what some of them said:
          </p>
          
          <TestimonialsCarousel />
        </div>
      </section>

      {/* Pricing Section */}
      <section id="offer-section" className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-coral mb-12">
            <Flame className="inline w-8 h-8 text-red-500 mr-2" />
            Unmissable offer:
          </h2>
          
          <Card className="bg-gradient-to-br from-pink-50 to-pink-100 rounded-2xl p-8 border-2 border-coral-light">
            <CardContent className="p-0">
              <div className="bg-coral-light rounded-xl p-4 mb-6">
                <p className="text-white font-bold mb-2">
                  <Clock className="inline w-4 h-4 mr-1" />
                  Limited time offer!
                </p>
                <CountdownTimer />
              </div>
              
              <div className="mb-6">
                <p className="text-gray-600 line-through text-lg">From $49.00</p>
                <p className="text-sm text-green-600 font-semibold">71% off</p>
              </div>
              
              <div className="mb-6">
                <p className="text-sm text-gray-600 mb-2">for only</p>
                <p className="text-4xl font-bold text-coral">$19.90</p>
              </div>
              
              <p className="text-sm text-gray-600 mb-8">
                You save <span className="font-bold text-green-600">$17.10</span> and get immediate access to content that can transform your baby's feeding!
              </p>
              
              <Button className="w-full bg-coral hover:bg-coral-dark text-white font-bold py-4 px-6 rounded-xl text-lg transition-colors duration-300 shadow-lg mb-4 cta-button">
                <Heart className="inline w-5 h-5 mr-2" />
                <span className="hidden sm:inline">I WANT THE RECIPES NOW!</span>
                <span className="sm:hidden">GET RECIPES NOW!</span>
                <ArrowRight className="inline w-5 h-5 ml-2" />
              </Button>
              
              <p className="text-xs text-gray-500">
                One-time payment • 100% secure • Immediate access
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Who is this for Section */}
      <section className="py-16 px-4 bg-beige-light">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-3xl font-bold text-center text-coral mb-12">
            <Users className="inline w-8 h-8 mr-2" />
            Who is this eBook for?
          </h2>
          
          <Card className="bg-white rounded-2xl p-8 shadow-lg">
            <CardContent className="p-0">
              <ul className="space-y-4">
                {[
                  "Mothers with babies between 6 and 12 months",
                  "Who feel guilt, fatigue or insecurity",
                  "Who have tried everything and still haven't seen results",
                  "Who want to transform mealtime into a happy moment",
                  "Working mothers who need practicality"
                ].map((item, index) => (
                  <li key={index} className="flex items-start">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-1 mr-3 flex-shrink-0" />
                    <span className="text-gray-800">{item}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-16 px-4 bg-white">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-coral mb-12">
            <ShieldCheck className="inline w-8 h-8 mr-2" />
            Unconditional 7-day guarantee
          </h2>
          
          <Card className="bg-green-50 border-2 border-green-200 rounded-2xl p-8">
            <CardContent className="p-0">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                  <ShieldCheck className="w-12 h-12 text-green-600" />
                </div>
              </div>
              
              <p className="text-lg text-gray-700 mb-4">
                If you don't love it, we'll return 100% of your money. Simple as that.
              </p>
              <p className="text-gray-600 mb-4">
                Try the eBook for up to 7 days. If you're not satisfied, just send an email and we'll fully refund the amount paid, no questions asked.
              </p>
              <p className="text-sm text-gray-600 font-semibold">
                Zero risk for you. Complete confidence in our product.
              </p>
            </CardContent>
          </Card>
          
          <div className="mt-12">
            <Button 
              onClick={scrollToOffer}
              className="bg-coral hover:bg-coral-dark text-white font-bold py-4 px-8 rounded-xl text-lg transition-colors duration-300 shadow-lg cta-button w-full sm:w-auto"
            >
              <span className="hidden sm:inline">START TRANSFORMING YOUR BABY'S FEEDING</span>
              <span className="sm:hidden">START TRANSFORMING</span>
              <ArrowRight className="inline w-5 h-5 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-gray-50 border-t">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-sm text-gray-600 mb-4">
            <Heart className="inline w-4 h-4 text-coral mr-1" />
            Made with love for moms and babies
          </p>
          <p className="text-xs text-gray-500 mb-2">
            © 2023 Baby Foods - All rights reserved.
          </p>
          <p className="text-xs text-gray-500 mb-4">
            Use only as guidance and do not replace medical advice.
          </p>
          <div className="flex justify-center gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-coral transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-coral transition-colors">Terms of use</a>
            <a href="#" className="hover:text-coral transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
