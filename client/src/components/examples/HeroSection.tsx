import HeroSection from '../HeroSection';

export default function HeroSectionExample() {
  return (
    <HeroSection 
      onLogin={() => console.log('Student login clicked')} 
      onTeacherLogin={() => console.log('Teacher login clicked')}
    />
  );
}