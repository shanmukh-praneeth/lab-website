import "../styles/NewsPage.css";
import NewsGallery from "../components/NewsGallery";

import ncrl_bts_26_1 from "../assets/ncrl_bts_26_1.jpg";
import ncrl_bts_26_2 from "../assets/ncrl_bts_26_2.jpg";

export default function ToshibaVisit() {
  const images = [
    {
      src: ncrl_bts_26_1,
      alt: "NCRL showcasing its research at Bengaluru Tech Summit 2026",
    },
    {
      src: ncrl_bts_26_2,
      alt: "NCRL Smart Factory Management System Solutions at BTS 2026",
    },
  ];

  return (
    <div className="news-page">
      <div className="news-content">
        <h1 className="newsitem-title">
          NCRL at BTS 2026: Advancing Intelligent Manufacturing through AI and
          Edge Computing
        </h1>

        <div className="news-meta">November 18, 2026</div>

        <NewsGallery images={images} />

        <p>
          The Networking and Communication Research Lab (NCRL) at IIIT-Bangalore
          showcased its research and development work on Smart Factory Management
          System Solutions at Bengaluru Tech Summit 2026. The work focused on
          leveraging Artificial Intelligence (AI), Machine Learning (ML),
          Industrial Internet of Things (IIoT), computer vision, and edge–cloud
          computing to address key challenges in industrial automation and smart
          manufacturing.
        </p>

        <p>
          The showcase comprised four complementary subsystems:
        </p>

        <ol>
          <li>
            <strong>
              Adaptive Edge–Cloud AI for Real-Time Conveyor-Belt Visual
              Inspection:
            </strong>{" "}
            An intelligent product inspection system that uses a lightweight
            MobileNetV3-Small model for real-time edge inference and selectively
            escalates uncertain cases to a cloud-based ResNet-50 model. The
            solution aims to balance inspection accuracy, processing latency,
            communication overhead and computational resource utilization.
          </li>

          <li>
            <strong>
              MaintainIQ – Predictive Maintenance Decision Support for Rotating
              Machinery:
            </strong>{" "}
            An ML-based predictive maintenance solution that analyses machine
            vibration data to predict bearing failures, estimate Remaining Useful
            Life (RUL), and generate explainable maintenance alerts. The system
            supports a closed-loop maintenance workflow, including work-order
            generation, maintenance tracking and equipment health monitoring.
          </li>

          <li>
            <strong>Assembly Line Workflow Monitoring for Anomaly Detection:</strong>{" "}
            A computer vision and statistical process control-based solution for
            monitoring manual assembly operations. The system identifies missing
            assembly steps, incorrect task sequences, abnormal task durations and
            unusual motion patterns, supporting process compliance and
            manufacturing quality.
          </li>

          <li>
            <strong>
              SignalLine – Gesture-Based Exception Alerts for Factory Workers:
            </strong>{" "}
            A hands-free communication system that recognizes 20 predefined
            industrial hand gestures, enabling factory workers to report
            equipment faults, material shortages, quality issues and requests for
            assistance. The system transmits compact alert messages to a
            supervisor dashboard for real-time monitoring, prioritization and
            resolution.
          </li>
        </ol>

        <p>
          Together, these four subsystems illustrate the potential of
          AI-enabled, connected and intelligent manufacturing environments. The
          work highlights the application of edge intelligence, predictive
          analytics, real-time monitoring and human–machine interaction towards
          improving product quality, reducing equipment downtime, enhancing
          workforce communication and increasing operational efficiency.
        </p>

        <p>
          The showcase demonstrated NCRL&apos;s research capabilities in
          developing practical, industry-oriented technology solutions aligned
          with Industry 4.0 and smart manufacturing.
        </p>
      </div>
    </div>
  );
}
