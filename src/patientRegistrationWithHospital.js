
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { usePatient } from "./patientContext";
import "./App.css";

function PatientRegistrationWithHospital() {
  const navigate = useNavigate();
  const { id } = useParams();

  const { setPatientData } = usePatient();

  // 복수 선택 항목
  const [injuries, setInjuries] = useState([]);
  const [departments, setDepartments] = useState([]);

  // 단일 선택 항목
  const [ktas, setKtas] = useState("");
  const [consciousness, setConsciousness] = useState("");
  const [breathing, setBreathing] = useState("");
  const [transportTime, setTransportTime] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");

  // 복수 선택 처리
  const toggleMultiple = (value, list, setList) => {
    setList((prev) =>
      prev.includes(value)
        ? prev.filter((item) => item !== value)
        : [...prev, value]
    );
  };

  // 필수 항목 검증
  const handleSubmit = () => {
    if (
      injuries.length === 0 ||
      !ktas ||
      !consciousness ||
      !breathing ||
      departments.length === 0 ||
      !transportTime ||
      !age ||
      !gender
    ) {
      alert("필수 항목을 모두 선택해주세요.");
      return;
    }

    const patientData = {
      injuries,
      ktas,
      consciousness,
      breathing,
      departments,
      transportTime,
      age,
      gender,
    };

    //console.log("응급환자 정보:", patientData);

    //alert("환자 정보가 입력되었습니다.\n병원 추천 기능과 연결할 수 있습니다.");

    // 환자 정보를 전역 상태에 저장
    setPatientData(patientData);

    navigate(`/acceptanceRequest/${id}`);
  };

  // 선택 버튼
  const SelectButton = ({
    value,
    selected,
    onClick,
  }) => (
    <button
      type="button"
      className={`select-button ${
        selected ? "selected" : ""
      }`}
      onClick={onClick}
    >
      {value}
    </button>
  );

  return (
    <div className="registration-container">

      {/* 헤더 */}
      <header className="registration-header">
        <button
          className="registration-back"
          onClick={() => navigate(-1)}
        >
          ‹
        </button>

        <h1>응급환자 정보 등록</h1>
      </header>

      {/* 스크롤 영역 */}
      <main className="registration-content">

        {/* 안내 문구 */}
        <div className="registration-notice">
          <strong>
            환자의 현재 상태를 입력해주세요.
          </strong>

          <span>
            항목을 눌러 선택하거나 해제할 수 있습니다.
          </span>
        </div>

        {/* 환자 기본 정보 */}
        <section className="registration-card patient-basic-card">
          <h3>환자 기본 정보 *</h3>

          <div className="form-group">
            <label>추정 연령대</label>

            <div className="option-grid age-grid">
              {[
                "영유아",
                "아동",
                "청소년",
                "20~39세",
                "40~59세",
                "60~79세",
                "80세 이상",
              ].map((item) => (
                <SelectButton
                  key={item}
                  value={item}
                  selected={age === item}
                  onClick={() => setAge(item)}
                />
              ))}
            </div>
          </div>

          <div className="form-group gender-group">
            <label>성별</label>

            <div className="option-grid two-grid">
              {["남성", "여성"].map((item) => (
                <SelectButton
                  key={item}
                  value={item}
                  selected={gender === item}
                  onClick={() => setGender(item)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* 부상 종류 */}
        <section className="registration-card">
          <h3>부상 종류 · 복수 선택 가능 *</h3>

          <div className="option-grid two-grid">
            {[
              "교통사고",
              "낙상·추락",
              "화상",
              "출혈",
              "골절·외상",
              "기타",
            ].map((item) => (
              <SelectButton
                key={item}
                value={item}
                selected={injuries.includes(item)}
                onClick={() =>
                  toggleMultiple(item, injuries, setInjuries)
                }
              />
            ))}
          </div>
        </section>

        {/* KTAS 중증도 */}
        <section className="registration-card ktas-card">
          <h3>KTAS 중증도 분류 *</h3>

          <p className="form-description">
            원하는 KTAS 단계를 직접 눌러 선택하세요.
          </p>

          <div className="ktas-list">
            {[
              {
                level: "KTAS 1",
                description: "소생 · 즉각적인 처치 필요",
                color: "ktas-1",
              },
              {
                level: "KTAS 2",
                description: "긴급 · 빠른 처치 필요",
                color: "ktas-2",
              },
              {
                level: "KTAS 3",
                description: "응급 · 신속한 진료 필요",
                color: "ktas-3",
              },
              {
                level: "KTAS 4",
                description: "준응급 · 진료 필요",
                color: "ktas-4",
              },
              {
                level: "KTAS 5",
                description: "비응급 · 경증 상태",
                color: "ktas-5",
              },
            ].map((item) => (
              <button
                type="button"
                key={item.level}
                className={`ktas-option ${item.color} ${
                  ktas === item.level ? "selected" : ""
                }`}
                onClick={() => setKtas(item.level)}
              >
                <strong>{item.level}</strong>
                <span>{item.description}</span>
              </button>
            ))}
          </div>
        </section>

        {/* 의식 상태 */}
        <section className="registration-card">
          <h3>의식 상태 *</h3>

          <div className="option-grid two-grid">
            {[
              "정상 의식",
              "의식 혼미",
              "반응 저하",
              "의식 없음",
            ].map((item) => (
              <SelectButton
                key={item}
                value={item}
                selected={consciousness === item}
                onClick={() => setConsciousness(item)}
              />
            ))}
          </div>
        </section>

        {/* 호흡 상태 */}
        <section className="registration-card">
          <h3>호흡 상태 *</h3>

          <div className="option-grid two-grid">
            {[
              "정상 호흡",
              "호흡 곤란",
              "불규칙 호흡",
              "호흡 없음",
            ].map((item) => (
              <SelectButton
                key={item}
                value={item}
                selected={breathing === item}
                onClick={() => setBreathing(item)}
              />
            ))}
          </div>
        </section>

        {/* 필요 전문 진료과 */}
        <section className="registration-card">
          <h3>필요 전문 진료과 · 복수 선택 가능 *</h3>

          <div className="option-grid two-grid">
            {[
              "응급의학과",
              "외상외과",
              "정형외과",
              "신경외과",
              "심장내과",
              "기타",
            ].map((item) => (
              <SelectButton
                key={item}
                value={item}
                selected={departments.includes(item)}
                onClick={() =>
                  toggleMultiple(item, departments, setDepartments)
                }
              />
            ))}
          </div>
        </section>

        {/* 예상 이송 소요 시간 */}
        <section className="registration-card">
          <h3>예상 이송 소요 시간 *</h3>

          <div className="option-grid two-grid">
            {[
              "10분 이내",
              "10~20분",
              "20~30분",
              "30분 이상",
            ].map((item) => (
              <SelectButton
                key={item}
                value={item}
                selected={transportTime === item}
                onClick={() => setTransportTime(item)}
              />
            ))}
          </div>
        </section>

      </main>

      {/* 하단 버튼 */}
      <footer className="registration-bottom">
        <button
            className="recommend-button"
            onClick={handleSubmit}
        >
            확인　›
        </button>
      </footer>

    </div>
  );
}

export default PatientRegistrationWithHospital;
