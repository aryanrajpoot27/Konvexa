import { 
  GraduationCap, 
  Home as HomeIcon, 
  Building, 
  Briefcase, 
  RefreshCw,
  CreditCard,
  Calculator,
  FileText
} from 'lucide-react';
import { useInView } from 'react-intersection-observer';
import SectionHeading from '../components/SectionHeading';
import CallToAction from '../components/CallToAction';

const Services = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-secondary">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-serif text-4xl md:text-5xl font-bold text-primary mb-6">Our Services</h1>
            <p className="text-gray-600 text-lg mb-8">
              We deliver robust, scalable decision-support systems, guiding you from model design through full-scale deployment to ensure business-ready optimization solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Main Services Section */}
      {/* <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading 
            title="Services" 
            subtitle="Description"
          />
          
          <div className="space-y-20">
            {services.map((service, index) => (
              <ServiceDetailCard
                key={index}
                title={service.title}
                description={service.description}
                features={service.features}
                image={service.image}
                icon={service.icon}
                reverse={index % 2 !== 0}
              />
            ))}
          </div>
        </div>
      </section> */}
      
      {/* Additional Services Section */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-4">
          <SectionHeading 
            title=" Services" 
            subtitle="Description"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {additionalServices.map((service, index) => (
              <AdditionalServiceCard 
                key={index}
                title={service.title}
                description={service.description}
                icon={service.icon}
                delay={index * 150}
              />
            ))}
          </div>
        </div>
      </section>
      
      {/* Service Process Section */}
      {/* <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <SectionHeading 
            title="Services" 
            subtitle="Description"
          />
          
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {processSteps.map((step, index) => (
                <ProcessStep 
                  key={index}
                  number={index + 1}
                  title={step.title}
                  description={step.description}
                  isLast={index === processSteps.length - 1}
                  delay={index * 200}
                />
              ))}
            </div>
          </div>
        </div>
      </section> */}
      
      <CallToAction />
    </>
  );
};

// Service Detail Card Component
const ServiceDetailCard = ({ 
  title, 
  description, 
  features, 
  image, 
  icon,
  reverse 
}: { 
  title: string; 
  description: string; 
  features: string[]; 
  image: string; 
  icon: React.ReactNode;
  reverse: boolean;
}) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <div ref={ref} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center`}>
      <div className={`${reverse ? 'lg:order-2' : ''}`}>
        <div 
          className={`
            transform transition-all duration-700 ease-out
            ${inView ? (reverse ? 'translate-x-0' : 'translate-x-0') : (reverse ? 'translate-x-10' : '-translate-x-10')} 
            ${inView ? 'opacity-100' : 'opacity-0'}
          `}
        >
          <div className="flex items-center mb-4">
            <div className="text-accent p-3 bg-accent/10 rounded-full mr-4">
              {icon}
            </div>
            <h3 className="font-serif text-2xl md:text-3xl font-semibold text-primary">{title}</h3>
          </div>
          
          <p className="text-gray-600 mb-6">{description}</p>
          
          <ul className="space-y-3">
            {features.map((feature, index) => (
              <li key={index} className="flex items-start">
                <div className="text-accent mt-1 mr-3">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M13.3337 4L6.00033 11.3333L2.66699 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      
      <div className={`${reverse ? 'lg:order-1' : ''}`}>
        <div 
          className={`
            relative rounded-lg overflow-hidden shadow-lg
            transform transition-all duration-700 ease-out
            ${inView ? (reverse ? '-translate-x-0' : 'translate-x-0') : (reverse ? '-translate-x-10' : 'translate-x-10')} 
            ${inView ? 'opacity-100' : 'opacity-0'}
          `}
        >
          <img 
            src={image} 
            alt={title} 
            className="w-full h-auto"
          />
          <div className="absolute inset-0 bg-primary/10"></div>
        </div>
      </div>
    </div>
  );
};

// Additional Service Card Component
const AdditionalServiceCard = ({ 
  title, 
  description, 
  icon,
  delay 
}: { 
  title: string; 
  description: string; 
  icon: React.ReactNode;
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
        bg-white rounded-lg shadow-card p-6 h-full
        transform transition-all duration-500 ease-out
        ${inView ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
        hover:shadow-lg transition-shadow duration-300
      `}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="text-accent mb-4 p-3 bg-accent/10 inline-block rounded-full">
        {icon}
      </div>
      <h3 className="font-serif text-xl font-semibold mb-3 text-primary">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

// Process Step Component
const ProcessStep = ({ 
  number, 
  title, 
  description, 
  isLast,
  delay
}: { 
  number: number; 
  title: string; 
  description: string; 
  isLast: boolean;
  delay: number;
}) => {
  const { ref, inView } = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  return (
    <div ref={ref} className="relative">
      <div className="flex">
        <div className="flex flex-col items-center">
          <div 
            className={`
              flex items-center justify-center w-12 h-12 rounded-full border-4 border-secondary bg-primary text-white font-bold z-10
              transform transition-all duration-500 ease-out
              ${inView ? 'scale-100 opacity-100' : 'scale-0 opacity-0'}
            `}
            style={{ transitionDelay: `${delay}ms` }}
          >
            {number}
          </div>
          {!isLast && (
            <div 
              className={`
                w-0.5 bg-primary-light/30 h-24 transform transition-all duration-500 ease-out
                ${inView ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'}
              `}
              style={{ transitionDelay: `${delay + 200}ms` }}
            ></div>
          )}
        </div>
        <div className="ml-6 pb-8">
          <h3 
            className={`
              font-serif text-xl font-semibold text-primary mb-2
              transform transition-all duration-500 ease-out
              ${inView ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}
            `}
            style={{ transitionDelay: `${delay + 100}ms` }}
          >
            {title}
          </h3>
          <p 
            className={`
              text-gray-600
              transform transition-all duration-500 ease-out
              ${inView ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}
            `}
            style={{ transitionDelay: `${delay + 200}ms` }}
          >
            {description}
          </p>
        </div>
      </div>
    </div>
  );
};

// Main Services Data
// const services = [
//   {
//     title: "End-to-end decision support tools",
//     description: "",
//     features: [
//     ],
//     image: "https://images.pexels.com/photos/267885/pexels-photo-267885.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
//     icon: <GraduationCap size={24} />
//   },
//   {
//     title: "Contract-based OR expertise",
//     description: "",
//     features: [
//     ],
//     image: "https://images.pexels.com/photos/5926435/pexels-photo-5926435.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
//     icon: <HomeIcon size={24} />
//   },
//   {
//     title: "Ongoing solution support",
//     description: "",
//     features: [
//     ],
//     image: "https://images.pexels.com/photos/5926435/pexels-photo-5926435.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
//     icon: <HomeIcon size={24} />
//   }
// ];

// Additional Services Data
const additionalServices = [
  {
    title: "End-to-end decision support tools",
    description: "",
    icon: <CreditCard size={24} />
  },
  {
    title: "Contract-based OR expertise",
    description: "",
    icon: <CreditCard size={24} />
  },
    {
    title: "Ongoing solution support",
    description: "",
    icon: <CreditCard size={24} />
  }
];

// Process Steps Data
// const processSteps = [
//   {
//     title: "s1",
//     description: ""
//   },
//   {
//     title: "s2",
//     description: "Description for s2"
//   }
// ];

export default Services;