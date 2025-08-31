import { useInView } from 'react-intersection-observer';
import SectionHeading from '../components/SectionHeading';
import AnimatedCounter from '../components/AnimatedCounter';
import CallToAction from '../components/CallToAction';
import { 
  Shield, 
  Award, 
  Users, 
  Clock, 
  TrendingUp, 
  CheckCircle 
} from 'lucide-react';

const About = () => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">About Us</h1>
            <p className="text-gray-600 text-lg mb-8">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Qui doloremque et vel sint modi esse adipisci repellat mollitia, ad perspiciatis, enim dicta quas ipsam minus, aut odio odit laborum voluptatum.</p>
          </div>
        </div>
      </section>
      
      {/* Mission & Vision Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src="https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2" 
                alt="office" 
                className="rounded-lg shadow-lg"
              />
            </div>
            <div>
              <SectionHeading 
                title="Our Mission & Vision" 
                alignment="left"
              />
              <div 
                ref={ref}
                className={`
                  space-y-6 text-gray-600
                  transform transition-all duration-700 ease-out
                  ${inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
                `}
              >
                <div>
                  <h3 className="font-serif text-xl font-semibold text-primary mb-2">Our Mission</h3>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor iste, qui est ea deleniti tenetur, porro vel ipsa rem eveniet voluptates. Debitis, deleniti voluptates voluptatum dolorem suscipit facere porro consequatur?
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-primary mb-2">Our Vision</h3>
                  <p>
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tempore veritatis numquam minus corrupti animi, reprehenderit fugit eius fuga aspernatur adipisci atque ad quia dicta aliquam, sequi quibusdam libero inventore voluptate.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-primary mb-2">Our Values</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                    <li className="flex items-center">
                      <CheckCircle size={20} className="text-accent mr-2" />
                      <span>Integrity</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle size={20} className="text-accent mr-2" />
                      <span>Expertise</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle size={20} className="text-accent mr-2" />
                      <span>Client-First Approach</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle size={20} className="text-accent mr-2" />
                      <span>Transparency</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle size={20} className="text-accent mr-2" />
                      <span>Innovation</span>
                    </li>
                    <li className="flex items-center">
                      <CheckCircle size={20} className="text-accent mr-2" />
                      <span>Excellence</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Why Choose Us Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <SectionHeading 
            title="Why Choose Us" 
            subtitle="Description for Why Choose Us"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUsData.map((item, index) => (
              <WhyChooseUsCard 
                key={index}
                icon={item.icon}
                title={item.title}
                description={item.description}
                delay={index * 150}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <SectionHeading 
            title="Our Impact in Numbers" 
            subtitle="Description for Our Impact in Numbers"
            isDark={true}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <AnimatedCounter end={15} suffix="+" title="Years Experience" />
            <AnimatedCounter end={8500} suffix="+" title="Happy Clients" />
            <AnimatedCounter end={42} title="Partnered Orgs" />
            <AnimatedCounter end={12500} suffix="+" title="Services Offered" />
          </div>
        </div>
      </section>
      
      {/* Team Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading 
            title="Our Leadership Team" 
            subtitle="Meet the experienced professionals who lead our consultancy and ensure the highest standards of service."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TeamMember 
              name="Kushagra Parihar"
              position="Founder & CEO"
              image="https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              delay={0}
            />
            <TeamMember 
              name="Nora Fatehi"
              position="Chief Financial Advisor"
              image="https://images.pexels.com/photos/3764119/pexels-photo-3764119.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              delay={150}
            />
            <TeamMember 
              name="Guddu Bhaiya"
              position="Head of Client Relations"
              image="https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              delay={300}
            />
          </div>
        </div>
      </section>
      
      {/* Partners Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <SectionHeading 
            title="Our Partners" 
            subtitle="Description for Our Partners"
          />
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {[1, 2, 3, 4, 5, 6].map((index) => (
              <div 
                key={index} 
                className="bg-white p-6 rounded-lg shadow-card flex items-center justify-center h-24"
              >
                <div className="text-center text-primary font-serif font-bold">
                  Partner {index}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      <CallToAction />
    </>
  );
};

// Why Choose Us Card Component
const WhyChooseUsCard = ({ 
  icon, 
  title, 
  description, 
  delay 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
  delay: number;
}) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <div 
      ref={ref}
      className={`
        bg-white rounded-lg shadow-card p-6
        transform transition-all duration-500 ease-out
        ${inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
      `}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-accent-light mb-4 p-3 bg-accent-light/10 inline-block rounded-full">
        {icon}
      </div>
      <h3 className="font-serif text-xl font-semibold mb-3 text-primary">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

// Team Member Component
const TeamMember = ({ 
  name, 
  position, 
  image, 
  delay 
}: { 
  name: string; 
  position: string; 
  image: string; 
  delay: number;
}) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <div 
      ref={ref}
      className={`
        bg-white rounded-lg shadow-card overflow-hidden
        transform transition-all duration-500 ease-out
        ${inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
        group
      `}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="h-80 overflow-hidden">
        <img 
          src={image} 
          alt={name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-6 text-center">
        <h3 className="font-serif text-xl font-semibold text-primary">{name}</h3>
        <p className="text-gray-600">{position}</p>
      </div>
    </div>
  );
};

// Data for Why Choose Us section
const whyChooseUsData = [
  {
    icon: <Shield size={24} />,
    title: "Expert Advisory",
    description: "Description for Expert Advisory"
  },
  {
    icon: <Award size={24} />,
    title: "High Success Rate",
    description: "Description for High Success Rate"
  },
  {
    icon: <Users size={24} />,
    title: "Personalized Solutions",
    description: "Description for Personalized Solutions"
  },
  {
    icon: <Clock size={24} />,
    title: "Time Efficiency",
    description: "Description for Time Efficiency"
  },
  {
    icon: <TrendingUp size={24} />,
    title: "Best Rates Guaranteed",
    description: "Description for Best Rates Guaranteed"
  },
  {
    icon: <CheckCircle size={24} />,
    title: "End-to-End Support",
    description: "Description for End-to-End Support"
  }
];

export default About;