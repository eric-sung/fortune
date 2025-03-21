import Image from "next/image";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="section gradient-bg text-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2 space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
             <span className="text-accent-light">Predictive Fortune</span> Technology
            </h1>
            <p className="text-lg md:text-xl opacity-90">
              Our cutting-edge predictive fortune platform combines ancient wisdom with modern analytics to provide you with accurate insights about your future path, helping you make better decisions today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link href="#contact" className="btn-primary bg-white text-primary hover:bg-gray-100">
                Get Your Free Reading
              </Link>
              <Link href="#how-it-works" className="btn-secondary border-white text-white hover:bg-white/10">
                Learn How It Works
              </Link>
            </div>
            <div className="flex items-center gap-4 pt-2">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-secondary-light border-2 border-white"></div>
                ))}
              </div>
              <p className="text-sm opacity-90">
                Joined by 10,000+ people seeking predictive fortune insights
              </p>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-full max-w-md aspect-square">
              <Image 
                src="/crystal-ball.svg" 
                alt="Predictive Fortune Crystal Ball" 
                width={400} 
                height={400}
                className="animate-pulse"
              />
              <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full blur-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>


      {/* Fortune Calculation Showcase Section */}
      <section id="fortune-calculations" className="section bg-gray-light">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Explore Our <span className="gradient-text">Fortune Calculation</span> Services
            </h2>
            <p className="text-gray-dark text-lg">
              Discover insights about your future with our specialized fortune calculation tools, each designed to provide unique perspectives on different aspects of your life.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Future Fortune */}
            <div className="card p-6 bg-white hover:shadow-xl transition-all">
              <div className="w-16 h-16 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <Image src="/crystal-ball.svg" alt="Future Fortune" width={40} height={40} />
              </div>
              <h3 className="text-xl font-bold mb-2">Future Fortune Reading</h3>
              <p className="text-gray-dark mb-4">
                Comprehensive analysis of your future trends based on your birth information. Covers career, wealth, health, and relationships for the coming year.
              </p>
              <Link 
                href="/fortune-calculation/future-fortune" 
                className="btn-primary inline-block"
              >
                Start Reading
              </Link>
            </div>
            
            {/* Love Compatibility */}
            <div className="card p-6 bg-white hover:shadow-xl transition-all">
              <div className="w-16 h-16 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold mb-2">Love Compatibility</h3>
              <p className="text-gray-dark mb-4">
                Analyze your romantic destiny and compatibility with potential partners. Discover the traits of your ideal match and upcoming relationship opportunities.
              </p>
              <Link 
                href="/fortune-calculation/love" 
                className="btn-primary inline-block"
              >
                Start Reading
              </Link>
            </div>
            
            {/* Career Development */}
            <div className="card p-6 bg-white hover:shadow-xl transition-all">
              <div className="w-16 h-16 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <Image src="/astrology.svg" alt="Career Development" width={40} height={40} />
              </div>
              <h3 className="text-xl font-bold mb-2">Career Development</h3>
              <p className="text-gray-dark mb-4">
                Discover your ideal career path based on your talents and personality. Forecast career opportunities and receive guidance for professional growth.
              </p>
              <Link 
                href="/fortune-calculation/career" 
                className="btn-primary inline-block"
              >
                Start Reading
              </Link>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link href="/fortune-calculation" className="btn-secondary border-primary text-primary hover:bg-primary hover:text-white">
              View All Fortune Calculation Services
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="section bg-gray-light">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Unlock the Power of <span className="gradient-text">Predictive Fortune</span>
            </h2>
            <p className="text-gray-dark text-lg">
              Our advanced predictive fortune tools combine ancient wisdom with cutting-edge technology to provide you with accurate and personalized insights about your future.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="card p-6 bg-white">
              <div className="w-16 h-16 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <Image src="/crystal-ball.svg" alt="Personalized Predictions" width={40} height={40} />
              </div>
              <h3 className="text-xl font-bold mb-2">Personalized Predictions</h3>
              <p className="text-gray-dark">
                Our predictive fortune algorithms analyze your unique traits and patterns to generate highly personalized forecasts about your future path and potential outcomes.
              </p>
            </div>
            
            {/* Feature 2 */}
            <div className="card p-6 bg-white">
              <div className="w-16 h-16 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <Image src="/tarot.svg" alt="Tarot Insights" width={40} height={40} />
              </div>
              <h3 className="text-xl font-bold mb-2">Tarot Insights</h3>
              <p className="text-gray-dark">
                Our digital tarot system uses predictive fortune technology to interpret the cards in relation to your specific situation, providing deeper insights than traditional readings.
              </p>
            </div>
            
            {/* Feature 3 */}
            <div className="card p-6 bg-white">
              <div className="w-16 h-16 gradient-bg rounded-lg flex items-center justify-center mb-4">
                <Image src="/astrology.svg" alt="Astrological Analysis" width={40} height={40} />
              </div>
              <h3 className="text-xl font-bold mb-2">Astrological Analysis</h3>
              <p className="text-gray-dark">
                Our advanced predictive fortune system incorporates precise astronomical data to create detailed astrological profiles and forecasts tailored specifically to you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="section bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              How Our <span className="gradient-text">Predictive Fortune</span> Technology Works
            </h2>
            <p className="text-gray-dark text-lg">
              Our advanced algorithm combines ancient divination methods with modern data science to deliver accurate predictive fortune readings tailored to your unique situation.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Step 1 */}
            <div className="relative">
              <div className="card p-6 bg-white z-10 relative h-full">
                <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center mb-4 font-bold text-white">1</div>
                <h3 className="text-xl font-bold mb-2">Personal Data Analysis</h3>
                <p className="text-gray-dark">
                  Our predictive fortune system analyzes your personal information to establish a baseline for your unique life patterns and tendencies.
                </p>
              </div>
              <div className="hidden md:block absolute top-10 left-full w-full h-1 bg-gradient-to-r from-primary to-secondary transform -translate-x-8"></div>
            </div>
            
            {/* Step 2 */}
            <div className="relative">
              <div className="card p-6 bg-white z-10 relative h-full">
                <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center mb-4 font-bold text-white">2</div>
                <h3 className="text-xl font-bold mb-2">Pattern Recognition</h3>
                <p className="text-gray-dark">
                  Our predictive fortune algorithms identify recurring patterns in your life and compare them with our vast database of historical outcomes.
                </p>
              </div>
              <div className="hidden md:block absolute top-10 left-full w-full h-1 bg-gradient-to-r from-primary to-secondary transform -translate-x-8"></div>
            </div>
            
            {/* Step 3 */}
            <div className="relative">
              <div className="card p-6 bg-white z-10 relative h-full">
                <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center mb-4 font-bold text-white">3</div>
                <h3 className="text-xl font-bold mb-2">Future Projection</h3>
                <p className="text-gray-dark">
                  Using advanced predictive fortune modeling, we project potential future outcomes based on your current trajectory and identified patterns.
                </p>
              </div>
              <div className="hidden md:block absolute top-10 left-full w-full h-1 bg-gradient-to-r from-primary to-secondary transform -translate-x-8"></div>
            </div>
            
            {/* Step 4 */}
            <div className="relative">
              <div className="card p-6 bg-white z-10 relative h-full">
                <div className="w-12 h-12 gradient-bg rounded-full flex items-center justify-center mb-4 font-bold text-white">4</div>
                <h3 className="text-xl font-bold mb-2">Personalized Insights</h3>
                <p className="text-gray-dark">
                  We deliver detailed predictive fortune insights and actionable recommendations to help you navigate your future with confidence.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      {/* Testimonials Section */}
      <section id="testimonials" className="section gradient-bg text-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              What Our Clients Say About Our <span className="text-accent-light">Predictive Fortune</span> Services
            </h2>
            <p className="text-lg opacity-90">
              Thousands of people have transformed their lives using our predictive fortune technology. Here are some of their stories.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-secondary-light"></div>
                <div>
                  <h4 className="font-bold">Sarah Johnson</h4>
                  <p className="text-sm opacity-80">Marketing Executive</p>
                </div>
              </div>
              <p className="italic">
                "The predictive fortune reading I received was incredibly accurate. It helped me make a crucial career decision that I was struggling with for months. The insights were detailed and practical."
              </p>
              <div className="flex gap-1 mt-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="text-accent-light">★</div>
                ))}
              </div>
            </div>
            
            {/* Testimonial 2 */}
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-secondary-light"></div>
                <div>
                  <h4 className="font-bold">Michael Chen</h4>
                  <p className="text-sm opacity-80">Entrepreneur</p>
                </div>
              </div>
              <p className="italic">
                "I was skeptical about predictive fortune services, but this platform surprised me. The business forecast helped me navigate a challenging market transition. I now consult it before making any major decisions."
              </p>
              <div className="flex gap-1 mt-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="text-accent-light">★</div>
                ))}
              </div>
            </div>
            
            {/* Testimonial 3 */}
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-secondary-light"></div>
                <div>
                  <h4 className="font-bold">Emily Rodriguez</h4>
                  <p className="text-sm opacity-80">Life Coach</p>
                </div>
              </div>
              <p className="italic">
                "As a life coach, I recommend predictive fortune readings to my clients who are at crossroads. The insights provided are thoughtful and align perfectly with the personal development work we do together."
              </p>
              <div className="flex gap-1 mt-4">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="text-accent-light">★</div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link href="#contact" className="btn-primary bg-white text-primary hover:bg-gray-100">
              Get Your Predictive Fortune Reading Today
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
