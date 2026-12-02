
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePatient } from "./patientContext";
import "./App.css";

// 백엔드 주소
const API_BASE_URL =
  "https://port-0-node-express-m2ppprfddd83a9c3.sel4.cloudtype.app";

function Recommendations() {
  const navigate = useNavigate();

  // 환자 정보 가져오기
  const { patientData } = usePatient();

  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchHospitals = async () => {
      try {
        setLoading(true);
        setError("");

        // 전체 병원 정보 조회
        const response = await fetch(
          `${API_BASE_URL}/api/hospitals`
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "병원 정보를 불러오지 못했습니다."
          );
        }

        // 환자에게 필요한 진료과
        const requiredDepartments = patientData?.departments || [];

        // 진료과가 일치하는 병원만 필터링
        const filteredHospitals = data.hospitals
          .filter((hospital) =>
            hospital.departments.some((department) =>
              requiredDepartments.includes(department)
            )
          )

          // 남은 병상 수 계산
          .map((hospital) => ({
            ...hospital,
            remainingBeds: hospital.totalBeds - hospital.beds,
          }))

          // 남은 병상 수 내림차순 정렬
          .sort((a, b) =>
            b.remainingBeds - a.remainingBeds
          );

        // 추천 순위 부여
        const rankedHospitals = filteredHospitals.map(
          (hospital, index) => ({
            ...hospital,
            rank: index + 1,
          })
        );

        setHospitals(rankedHospitals);

      } catch (err) {
        console.error("병원 조회 실패:", err);
        setError(err.message);

      } finally {
        setLoading(false);
      }
    };

    if (patientData) {
      fetchHospitals();
    } else {
      setLoading(false);
    }
  }, [patientData]);

  // 로딩 화면
  if (loading) {
    return (
      <div className="recommend-container">
        <p>추천 병원을 찾는 중입니다...</p>
      </div>
    );
  }

  // 환자 정보가 없는 경우
  if (!patientData) {
    return (
      <div className="recommend-container">
        <p>등록된 환자 정보가 없습니다.</p>
        <button onClick={() => navigate("/patientRegistration")}>
          환자 정보 등록하기
        </button>
      </div>
    );
  }

  // 에러 화면
  if (error) {
    return (
      <div className="recommend-container">
        <p>{error}</p>
        <button onClick={() => navigate(-1)}>뒤로 가기</button>
      </div>
    );
  }

  return (
    <div className="recommend-container">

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
          적합한 병원 {hospitals.length}곳을 찾았습니다
        </strong>
      </section>

      {/* 추천 기준 */}
      <div className="recommend-standard">
        추천 기준　전문 진료과 · 남은 병상 수
      </div>

      {/* 병원 목록 */}
      <main className="recommend-list">

        {hospitals.length === 0 ? (
          <p>조건에 맞는 병원이 없습니다.</p>
        ) : (
          hospitals.map((hospital) => (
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
                  <strong>
                    {hospital.beds} / {hospital.totalBeds}
                  </strong>
                </div>

                <div
                  className={
                    hospital.available
                      ? "recommend-badge available"
                      : "recommend-badge unavailable"
                  }
                >
                  {hospital.available
                    ? `수용 가능 · 잔여 ${hospital.remainingBeds}개`
                    : "병상 부족 · 수용 불가"}
                </div>
              </div>

            </div>
          ))
        )}

      </main>
    </div>
  );
}

export default Recommendations;
