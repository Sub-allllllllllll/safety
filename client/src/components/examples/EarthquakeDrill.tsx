import EarthquakeDrill from '../EarthquakeDrill';

export default function EarthquakeDrillExample() {
  return (
    <EarthquakeDrill 
      onComplete={(score) => console.log('Drill completed with score:', score)}
      onBack={() => console.log('Back to dashboard')}
    />
  );
}