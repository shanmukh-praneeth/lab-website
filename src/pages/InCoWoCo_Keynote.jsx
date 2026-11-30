import "../styles/NewsPage.css";
import NewsGallery from "../components/NewsGallery";

import incowoco_keynote_1 from "../assets/incowoco_keynote_1.jpg";
import incowoco_keynote_2 from "../assets/incowoco_keynote_2.jpg";

export default function ToshibaVisit() {
  const images = [
    {
      src: incowoco_keynote_1,
      alt: "InCoWoCo Keynote at Bengaluru Tech Summit 2026",
    },
    {
      src: incowoco_keynote_2,
      alt: "InCoWoCo Keynote at Bengaluru Tech Summit 2026",
    },
  ];

  return (
    <div className="news-page">
      <div className="news-content">
        <h1 className="newsitem-title">
          Prof. Jyotsna Bapat delivers keynote on securing AI-driven autonomous networks at InCoWoCo 2026, 
          organized by IEEE Women in Engineering (WiE) Pune Section
        </h1>

        <div className="news-meta">November 19, 2026</div>

        <NewsGallery images={images} />

        <p>
          In her keynote, Prof. Jyotsna Bapat explored how emerging 5G and 6G networks are evolving toward zero-touch 
          autonomous operation, where artificial intelligence continuously monitors network conditions, predicts future states, 
          and takes corrective actions with minimal human intervention. The presentation highlighted research conducted at the 
          Networking and Communication Research Lab, IIIT Bangalore, and demonstrated these concepts on a real 5G testbed. 
        </p>

        <p>
          The keynote outlined a complete AI-driven closed-loop framework consisting of intent understanding, network-state prediction, 
          automated decision-making, and digital-twin-based validation. The work showcased advances in intent-based networking, 
          machine learning for traffic forecasting, reinforcement-learning-driven resource management, and digital twins capable of 
          safely testing network actions before deployment. 
        </p>

        <p>
          A major focus of the talk was the security challenges introduced by autonomous networks. Prof. Jyotsna Bapat discussed 
          threats such as intent injection attacks, poisoned telemetry, reward manipulation in learning systems, Kubernetes platform 
          compromises, and future risks posed by quantum computing to current cryptographic systems. She presented defense mechanisms 
          including semantic firewalls for intent validation, edge-based anomaly detection, intrusion detection systems for cloud-native 
          network functions, and strategies for post-quantum cryptographic migration. 
        </p>

        <p>
          The keynote also highlighted several notable research outcomes from IIIT Bangalore, including autonomous network slicing, 
          service-aware path selection, AI-driven resource optimization, trust-by-design frameworks, and privacy-preserving machine learning 
          systems. The presentation emphasized the need to balance autonomy with security, privacy, explainability, and human oversight as 
          networks become increasingly intelligent. 
        </p>

        <p>
          Concluding the talk, Prof. Jyotsna Bapat proposed four principles for trustworthy autonomous networking: verifying every intent 
          before execution, validating telemetry independently, maintaining human oversight over irreversible decisions, and adopting 
          quantum-safe cryptographic frameworks well before large-scale quantum threats emerge. 
        </p>

        <p>
          In recognition of her contribution as a keynote speaker, "Prof. Jyotsna Bapat" received a Certificate of Appreciation 
          acknowledging her active participation and contribution to InCoWoCo 2026, which was technically co-sponsored by 
          IEEE Women in Engineering (WiE) Pune Section and IEEE Pune Section. 
        </p>

      </div>
    </div>
  );
}