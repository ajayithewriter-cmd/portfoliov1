import { motion } from "framer-motion";
import { Link as ScrollLink } from "react-scroll";
import { ArrowRight, Mail, MapPin, Linkedin, Calendar, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { ServiceCard } from "@/components/ServiceCard";
import { ContactForm } from "@/components/ContactForm";
import { StatsCard } from "@/components/StatsCard";
import { useServices, useBlogPosts } from "@/hooks/use-content";
import profileImage from "@assets/your-photo_1767086653409.jpg";

export default function Portfolio() {
  const { data: services, isLoading: servicesLoading } = useServices();
  const { data: posts, isLoading: postsLoading } = useBlogPosts();

  const fadeIn = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="min-h-screen bg-background selection:bg-primary/20">
      <Navbar />

      {/* Hero Section */}
      <section id="hero" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Abstract Background Shapes */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-secondary to-transparent -z-10 rounded-l-[100px] opacity-60" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />

        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-20">
            <motion.div 
              className="flex-1 space-y-8"
              initial="hidden"
              animate="visible"
              variants={fadeIn}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-primary font-medium text-sm">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Available for new projects
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold font-display leading-[1.1] text-foreground">
                Turning Strategic <br/>
                Thinking Into <span className="text-primary italic">Market Positioning</span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
                I help growing businesses think different, not just sound different. 
                My approach combines deep market analysis with creative storytelling.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <ScrollLink to="contact" smooth={true} duration={500} offset={-80}>
                  <button className="px-8 py-4 bg-primary text-white rounded-full font-semibold shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-1 transition-all flex items-center gap-2">
                    Book Discovery Call <ArrowRight className="w-5 h-5" />
                  </button>
                </ScrollLink>
                
                <ScrollLink to="services" smooth={true} duration={500} offset={-80}>
                  <button className="px-8 py-4 bg-white text-foreground border border-border rounded-full font-semibold hover:bg-secondary/50 transition-all">
                    View Services
                  </button>
                </ScrollLink>
              </div>
            </motion.div>

            <motion.div 
              className="flex-1 relative"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl border-8 border-white max-w-md mx-auto md:ml-auto aspect-[3/4]">
                <img 
                  src={profileImage} 
                  alt="Precious Ajayi" 
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Decorative Elements */}
              <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob" />
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">About Me</h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full mb-8" />
            <div className="prose prose-lg text-muted-foreground mx-auto">
              <p className="mb-6">
                I am a Brand Strategist and Content Specialist with a passion for helping businesses articulate their value. 
                With over 5 years of experience in digital marketing, I've worked with startups and established brands 
                to refine their messaging and amplify their reach.
              </p>
              <p className="mb-6">
                My philosophy is simple: clarity converts. I strip away the jargon to reveal the core human story 
                behind your brand, connecting you with your audience on a deeper level.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <StatsCard value="200%" label="Brand Visibility Growth" delay={0} />
            <StatsCard value="$30K+" label="Grant Funding Secured" delay={0.2} />
            <StatsCard value="180+" label="Content Assets Created" delay={0.4} />
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 bg-secondary/30 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">How I Can Help</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Strategic packages designed to take your business from hidden gem to market leader.
            </p>
          </div>

          {servicesLoading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services?.map((service, idx) => (
                <ServiceCard key={service.id} service={service} index={idx} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Blog/Insights Section */}
      <section id="blog" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Latest Insights</h2>
              <p className="text-muted-foreground">Thoughts on strategy, branding, and growth.</p>
            </div>
            <button className="hidden md:flex items-center text-primary font-medium hover:underline">
              View all articles <ArrowRight className="ml-2 w-4 h-4" />
            </button>
          </div>

          {postsLoading ? (
            <div className="h-64 bg-muted animate-pulse rounded-2xl" />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {posts?.map((post) => (
                <motion.article 
                  key={post.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group cursor-pointer"
                >
                  <div className="aspect-[16/10] bg-secondary/50 rounded-2xl mb-4 overflow-hidden">
                    <div className="w-full h-full bg-gray-200 group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full">{post.category}</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-xl font-bold font-display mb-2 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground line-clamp-2">
                    {post.excerpt}
                  </p>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-foreground text-white relative overflow-hidden">
        {/* Decorative Grid */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div className="space-y-10">
              <div>
                <h2 className="text-4xl md:text-5xl font-bold font-display mb-6 text-white drop-shadow-sm">Let's create something remarkable.</h2>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Ready to elevate your brand? Whether you have a specific project in mind or just want to explore possibilities, I'd love to hear from you.
                </p>
              </div>

              <div className="space-y-6">
                <a href="mailto:hello@preciousajayi.com" className="flex items-center gap-4 text-xl hover:text-primary transition-colors">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  <span>hello@preciousajayi.com</span>
                </a>
                
                <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-xl hover:text-primary transition-colors">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <Linkedin className="w-6 h-6" />
                  </div>
                  <span>Connect on LinkedIn</span>
                </a>

                <div className="flex items-center gap-4 text-xl text-gray-400">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <span>Lagos, Nigeria (Available Globally)</span>
                </div>
              </div>

              <div className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm">
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" /> Process
                </h3>
                <ol className="relative border-l border-white/20 ml-3 space-y-6">
                  <li className="ml-6">
                    <span className="absolute -left-[5px] w-2.5 h-2.5 bg-primary rounded-full mt-2" />
                    <h4 className="font-medium">1. Initial Contact</h4>
                    <p className="text-sm text-gray-400">Fill out the form to give me context.</p>
                  </li>
                  <li className="ml-6">
                    <span className="absolute -left-[5px] w-2.5 h-2.5 bg-gray-600 rounded-full mt-2" />
                    <h4 className="font-medium">2. Discovery Call</h4>
                    <p className="text-sm text-gray-400">We discuss your goals and challenges.</p>
                  </li>
                  <li className="ml-6">
                    <span className="absolute -left-[5px] w-2.5 h-2.5 bg-gray-600 rounded-full mt-2" />
                    <h4 className="font-medium">3. Strategy & Execution</h4>
                    <p className="text-sm text-gray-400">We build and launch your solution.</p>
                  </li>
                </ol>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white text-foreground rounded-3xl p-8 md:p-10 shadow-2xl">
              <h3 className="text-2xl font-bold font-display mb-6">Send a Message</h3>
              <ContactForm />
            </div>
          </div>

          <footer className="mt-24 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Precious Ajayi. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </footer>
        </div>
      </section>
    </div>
  );
}
