import { useEffect, useState, useRef } from 'react';
import { 
  Linkedin, Mail, Phone, MapPin, Download, 
  Code, Cpu, Globe, Layers, ExternalLink, ChevronDown,
  GraduationCap, Award, Briefcase, User, Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';

function App() {
  const [isVisible, setIsVisible] = useState<{[key: string]: boolean}>({});
  const sectionsRef = useRef<{[key: string]: HTMLElement | null}>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    Object.values(sectionsRef.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const setRef = (id: string) => (el: HTMLElement | null) => {
    sectionsRef.current[id] = el;
  };

  const skills = [
    { name: 'HTML', icon: <Code className="w-5 h-5" /> },
    { name: 'CSS', icon: <Layers className="w-5 h-5" /> },
    { name: 'JavaScript', icon: <Code className="w-5 h-5" /> },
    { name: 'React', icon: <Globe className="w-5 h-5" /> },
    { name: 'Node.js', icon: <Cpu className="w-5 h-5" /> },
    { name: 'AI Fundamentals', icon: <Sparkles className="w-5 h-5" /> },
  ];

  const languages = [
    { name: 'Arabic', level: 'Native' },
    { name: 'English', level: 'Good' },
    { name: 'Turkish', level: 'Good' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Mohanad Rayes
            </span>
            <div className="hidden md:flex items-center gap-6">
              <a href="#about" className="text-slate-600 hover:text-blue-600 transition-colors">About</a>
              <a href="#education" className="text-slate-600 hover:text-blue-600 transition-colors">Education</a>
              <a href="#skills" className="text-slate-600 hover:text-blue-600 transition-colors">Skills</a>
              <a href="#experience" className="text-slate-600 hover:text-blue-600 transition-colors">Experience</a>
              <a href="#contact" className="text-slate-600 hover:text-blue-600 transition-colors">Contact</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        id="hero" 
        ref={setRef('hero')}
        className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8"
      >
        <div className={`max-w-7xl w-full mx-auto transition-all duration-1000 ${isVisible['hero'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div className="flex justify-center lg:justify-start order-2 lg:order-1">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full opacity-20 blur-2xl animate-pulse"></div>
                <div className="relative w-72 h-72 sm:w-96 sm:h-96 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                  <img 
                    src="/profile.jpg" 
                    alt="Mohanad Rayes" 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute -bottom-4 -right-4 bg-white rounded-full p-4 shadow-xl">
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full p-3">
                    <Code className="w-8 h-8 text-white" />
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Content */}
            <div className="text-center lg:text-left order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full text-blue-700 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                Available for Opportunities
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 mb-4">
                Hi, I'm <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">Mohanad Rayes</span>
              </h1>
              <h2 className="text-xl sm:text-2xl text-slate-600 mb-6">
                Computer Engineer & Web Developer
              </h2>
              <p className="text-slate-500 text-lg mb-8 max-w-xl mx-auto lg:mx-0">
                Recent Computer Engineering graduate with hands-on experience in freelance web development. 
                Passionate about technology and AI, with a strong ability to learn quickly and build practical solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg hover:shadow-xl transition-all"
                  onClick={() => window.open('/cv.pdf', '_blank')}
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download CV
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="border-slate-300 hover:bg-slate-100"
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Contact Me
                </Button>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-4 mt-8">
                <a 
                  href="https://www.linkedin.com/in/mohanad-rayes-44b1093b9" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all hover:scale-110"
                >
                  <Linkedin className="w-6 h-6 text-blue-600" />
                </a>
                <a 
                  href="mailto:mohanadrayes5@gmail.com"
                  className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all hover:scale-110"
                >
                  <Mail className="w-6 h-6 text-red-500" />
                </a>
                <a 
                  href="tel:+905386123392"
                  className="p-3 bg-white rounded-full shadow-md hover:shadow-lg transition-all hover:scale-110"
                >
                  <Phone className="w-6 h-6 text-green-500" />
                </a>
              </div>
            </div>
          </div>
          <div className="flex justify-center mt-16">
            <ChevronDown className="w-8 h-8 text-slate-400 animate-bounce" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section 
        id="about" 
        ref={setRef('about')}
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className={`max-w-7xl mx-auto transition-all duration-1000 delay-200 ${isVisible['about'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 rounded-full text-indigo-700 text-sm font-medium mb-4">
              <User className="w-4 h-4" />
              About Me
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Professional Summary</h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6">
                  <Code className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Web Development</h3>
                <p className="text-slate-500">
                  Experienced in designing and developing responsive websites with focus on performance and user experience.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">AI Enthusiast</h3>
                <p className="text-slate-500">
                  Strong interest in Artificial Intelligence with fundamentals knowledge and passion for cutting-edge technology.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2">
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6">
                  <Briefcase className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Freelance Experience</h3>
                <p className="text-slate-500">
                  Proven track record of delivering projects independently, from concept to deployment, for multiple clients.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section 
        id="education" 
        ref={setRef('education')}
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-50 to-indigo-50"
      >
        <div className={`max-w-7xl mx-auto transition-all duration-1000 delay-200 ${isVisible['education'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-100 rounded-full text-blue-700 text-sm font-medium mb-4">
              <GraduationCap className="w-4 h-4" />
              Education
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Academic Background</h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Graduation Photo */}
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-3xl opacity-20 blur-xl"></div>
              <Dialog>
                <DialogTrigger asChild>
                  <div className="relative cursor-pointer group overflow-hidden rounded-3xl shadow-2xl">
                    <img 
                      src="/graduation.jpg" 
                      alt="Graduation Ceremony" 
                      className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <ExternalLink className="w-12 h-12 text-white" />
                    </div>
                  </div>
                </DialogTrigger>
                <DialogContent className="max-w-3xl p-0 overflow-hidden">
                  <img src="/graduation.jpg" alt="Graduation Ceremony" className="w-full h-auto" />
                </DialogContent>
              </Dialog>
            </div>

            {/* Education Details */}
            <div className="space-y-8">
              <Card className="bg-white border-0 shadow-xl overflow-hidden">
                <div className="h-2 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
                <CardContent className="p-8">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <GraduationCap className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-slate-900 mb-2">Bachelor's Degree in Computer Engineering</h3>
                      <p className="text-lg text-blue-600 font-medium mb-2">Istanbul Nişantaşı University</p>
                      <p className="text-slate-500 mb-4">Faculty of Engineering and Architecture</p>
                      <div className="flex items-center gap-2 text-slate-400">
                        <Award className="w-4 h-4" />
                        <span>Graduated: September 2025</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Certificate */}
              <Dialog>
                <DialogTrigger asChild>
                  <Card className="bg-white border-0 shadow-xl cursor-pointer hover:shadow-2xl transition-all group overflow-hidden">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                          <img src="/certificate.jpg" alt="Certificate" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-lg font-bold text-slate-900 mb-1">View Certificate</h4>
                          <p className="text-slate-500 text-sm">Click to see the official graduation certificate</p>
                        </div>
                        <ExternalLink className="w-5 h-5 text-slate-400 group-hover:text-blue-600 transition-colors" />
                      </div>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-w-4xl p-0 overflow-hidden">
                  <img src="/certificate.jpg" alt="Certificate" className="w-full h-auto" />
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section 
        id="skills" 
        ref={setRef('skills')}
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className={`max-w-7xl mx-auto transition-all duration-1000 delay-200 ${isVisible['skills'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full text-purple-700 text-sm font-medium mb-4">
              <Cpu className="w-4 h-4" />
              Skills
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Technical Expertise</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Technical Skills */}
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Code className="w-5 h-5 text-blue-600" />
                Technical Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <div 
                    key={skill.name}
                    className="group"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <Badge 
                      variant="secondary" 
                      className="px-4 py-3 text-base bg-white shadow-md hover:shadow-xl hover:bg-gradient-to-r hover:from-blue-500 hover:to-indigo-600 hover:text-white transition-all cursor-default border-0"
                    >
                      <span className="mr-2">{skill.icon}</span>
                      {skill.name}
                    </Badge>
                  </div>
                ))}
              </div>
            </div>

            {/* Soft Skills */}
            <div>
              <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                <User className="w-5 h-5 text-indigo-600" />
                Professional Skills
              </h3>
              <div className="space-y-4">
                {['Problem Solving', 'Analytical Thinking', 'Communication', 'Teamwork', 'Fast Learner', 'Adaptable'].map((skill, index) => (
                  <div 
                    key={skill}
                    className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-md hover:shadow-lg transition-all"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"></div>
                    <span className="text-slate-700 font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Languages */}
          <div className="mt-12">
            <h3 className="text-xl font-bold text-slate-900 mb-6 text-center flex items-center justify-center gap-2">
              <Globe className="w-5 h-5 text-green-600" />
              Languages
            </h3>
            <div className="flex flex-wrap justify-center gap-6">
              {languages.map((lang) => (
                <Card key={lang.name} className="bg-white border-0 shadow-lg hover:shadow-xl transition-all">
                  <CardContent className="p-6 text-center">
                    <h4 className="text-lg font-bold text-slate-900">{lang.name}</h4>
                    <p className="text-slate-500">{lang.level}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section 
        id="experience" 
        ref={setRef('experience')}
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-indigo-50 to-purple-50"
      >
        <div className={`max-w-7xl mx-auto transition-all duration-1000 delay-200 ${isVisible['experience'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 rounded-full text-indigo-700 text-sm font-medium mb-4">
              <Briefcase className="w-4 h-4" />
              Experience
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Work Experience</h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <Card className="bg-white border-0 shadow-2xl overflow-hidden">
              <div className="h-2 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
              <CardContent className="p-8 sm:p-12">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-2">Freelance Web Developer</h3>
                    <p className="text-indigo-600 font-medium">Self-Employed</p>
                  </div>
                  <Badge className="mt-2 sm:mt-0 bg-green-100 text-green-700 hover:bg-green-100 w-fit">
                    2023 - Present
                  </Badge>
                </div>
                
                <ul className="space-y-4">
                  {[
                    'Designed and developed responsive websites for multiple clients',
                    'Worked independently with clients to gather requirements and deliver solutions',
                    'Improved website performance and user experience',
                    'Managed projects from concept to deployment'
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-white text-xs font-bold">{index + 1}</span>
                      </div>
                      <span className="text-slate-600">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 p-6 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl">
                  <h4 className="text-lg font-bold text-slate-900 mb-3 flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-600" />
                    Seeking New Opportunities
                  </h4>
                  <p className="text-slate-600">
                    Currently looking for internship and entry-level opportunities in web development and AI-related projects. 
                    Eager to gain hands-on experience in a professional environment.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section 
        id="contact" 
        ref={setRef('contact')}
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className={`max-w-7xl mx-auto transition-all duration-1000 delay-200 ${isVisible['contact'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 rounded-full text-green-700 text-sm font-medium mb-4">
              <Mail className="w-4 h-4" />
              Contact
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900">Get In Touch</h2>
            <p className="text-slate-500 mt-4 max-w-xl mx-auto">
              I'm always open to discussing new opportunities, creative ideas, or potential collaborations.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <a 
              href="mailto:mohanadrayes5@gmail.com"
              className="group"
            >
              <Card className="bg-white border-0 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 h-full">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <Mail className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Email</h3>
                  <p className="text-slate-500">mohanadrayes5@gmail.com</p>
                </CardContent>
              </Card>
            </a>

            <a 
              href="tel:+905386123392"
              className="group"
            >
              <Card className="bg-white border-0 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 h-full">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <Phone className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">Phone</h3>
                  <p className="text-slate-500">+90 538 612 33 92</p>
                </CardContent>
              </Card>
            </a>

            <a 
              href="https://www.linkedin.com/in/mohanad-rayes-44b1093b9"
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              <Card className="bg-white border-0 shadow-xl hover:shadow-2xl transition-all hover:-translate-y-2 h-full">
                <CardContent className="p-8 text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                    <Linkedin className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">LinkedIn</h3>
                  <p className="text-slate-500">Mohanad Rayes</p>
                </CardContent>
              </Card>
            </a>
          </div>

          <div className="mt-12 text-center">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 rounded-full text-slate-600">
              <MapPin className="w-5 h-5" />
              <span>Istanbul, Turkey</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-slate-900">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-400">
            © 2025 <span className="text-white font-semibold">Mohanad Rayes</span>. All rights reserved.
          </p>
          <p className="text-slate-500 text-sm mt-2">
            Computer Engineer & Web Developer
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
