import "./boxesPage.css";
import { Zap,Shield,Users,Sparkles,ChartNoAxesColumnIncreasing,Rocket } from "lucide-react";
import Box from "./box.jsx";

export default function Boxes() {
  return (
   
    <div className="Page">
      <div className="description">
        <h1>Everything you need to succeed</h1>
        <p>Powerful features designed to help your team collaborate and ship faster.</p>
      </div>
    <div className="Boxes">
      <Box
        title="Lightning Fast"
        description="Built for speed with optimized performance."
        Icon={Zap}
      />
      <Box
        title="Secure & Private"
        description="Enterprise-grade security to keep your data safe and compliant."
        Icon={Shield}
        
      />
      <Box
        title="Team Collaboration"
        description="Work together seamlessly with real-time collaboration tools."
        Icon={Users}
      />
      <Box
        title="AI-Powered"
        description="Smart features that help you work smarter, not harder."
        Icon={Sparkles}
      />
      <Box
        title="Analytics"
        description="Deep insights into your workflow with powerful analytics."
        Icon={ChartNoAxesColumnIncreasing }
        
      />
      <Box
        title="Scale Effortlessly"
        description="Grows with your team from startup to enterprise."
        Icon={Rocket}
      />
      
      
      
      </div>
    </div>
   
  );
}
