
import "../styles/News.css";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import newsData from "../data/news.json";

export default function News() {
  const navigate = useNavigate();

  // Sort news by date in descending order (latest first)
  const sortedNews = [...newsData].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
    <section className="home-news-wrapper">
      <div className="hero-image">
        <img src="/lab-hero.jpg" alt="Networking Lab" />
      </div>

      <div className="about-lab">
        <p>
          Networking and communication form the backbone of modern interconnected
          systems, enabling seamless exchange of information across devices,
          applications, and users. In the context of advanced communication
          networks such as 5G and emerging 6G, effective networking ensures
          reliable connectivity, while efficient communication mechanisms
          facilitate the timely and accurate transfer of data, which is critical
          for meeting stringent Quality of Service (QoS) and Quality of Experience
          (QoE) requirements. They play a pivotal role in supporting diverse
          applications ranging from real-time telehealth and autonomous systems
          to industrial automation and smart cities. Strong networking frameworks
          allow for resource sharing, scalability, and resilience, while robust
          communication protocols ensure coordination, adaptability, and
          low-latency interactions. Together, they enable intelligent
          decision-making, enhance system performance, and are essential for
          realizing end-to-end service orchestration in complex, multi-domain
          network environments.
        </p>
      </div>

      <div className="research-cta" onClick={() => navigate("/research")}>
        Learn More About Our Research
      </div>

      {/* NEWS SECTION */}
      <div className="latest-news">
        <h2>Latest News</h2>

        {sortedNews.map((news, index) => (
          <div className="news-item" key={index}>
            <span className="news-date">{news.displayDate}</span>

            <Link
              to={news.link}
              className="news-title"
              {...(news.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {news.title}
            </Link>

            <p>{news.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
