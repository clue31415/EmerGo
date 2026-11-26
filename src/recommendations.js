
import React from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function Recommendations() {
  const navigate = useNavigate();

  const hospitals = [
    {
      id: 1,
      rank: 1,
      name: "A병원",
      distance: "1.8km",
      beds: "35 / 50",
      available: true,
    },
    {
      id: 3,
      rank: 2,
      name: "C병원",
      distance: "3.1km",
      beds: "22 / 30",
      available: true,
    },
    {
      id: 2,
      rank: 3,
      name: "B병원",
      distance: "2.4km",
      beds: "0 / 42",
      available: false,
    },
  ];

  return (
    <div className="recommend-container">

      {/* 상태바 */}
      <div className="recommend-status">
        <span>14:24</span>
        <span>5G ▮▮▮</span>
      </div>

      {/* 헤더 */}
      <header className="recommend-header">
        <button
          className="recommend-back"
          onClick={() => navigate(-1)}
        >
          ‹
        </button>

        <h2>추천 병원</h2>
      </header>

      {/* 추천 결과 안내 */}
      <section className="recommend-result">
        <div className="recommend-check">✓</div>

        <strong>
          적합한 병원 3곳을 찾았습니다
        </strong>
      </section>

      {/* 추천 기준 */}
      <div className="recommend-standard">
        추천 기준　 전문의 · 의료 시설 · 병상 · 이동 시간
      </div>

      {/* 병원 목록 */}
      <main className="recommend-list">

        {hospitals.map((hospital) => (
          <div
            className="recommend-card"
            key={hospital.id}
            onClick={() =>
              navigate(`/hospital/${hospital.id}`)
            }
          >
            <div className="recommend-card-header">
              <span className="recommend-name">
                {hospital.rank}위　{hospital.name}
              </span>

              <span className="recommend-arrow">›</span>
            </div>

            <div className="recommend-distance">
              ⌖　{hospital.distance} · 차량 이동
            </div>

            <div className="recommend-info">
              <div className="recommend-bed">
                <span>응급실 병상</span>
                <strong>{hospital.beds}</strong>
              </div>

              <div
                className={
                  hospital.available
                    ? "recommend-badge available"
                    : "recommend-badge unavailable"
                }
              >
                {hospital.available
                  ? "수용 가능"
                  : "병상 부족 · 수용 불가"}
              </div>
            </div>
          </div>
        ))}

      </main>
    </div>
  );
}

export default Recommendations;
