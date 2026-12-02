
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { PatientProvider } from "./patientContext";

import Home from "./home";
import HospitalDetail from "./hospitalDetail";
import PatientRegistration from "./patientRegistration";
import PatientRegistrationWithHospital from "./patientRegistrationWithHospital";
import Recommendations from "./recommendations";
import AcceptanceRequest from "./acceptanceRequest";
import WaitingResponse from "./waitingResponse";
import TransferConfirmed from "./transferConfirmed";
import RequestHistory from "./requestHistory";
import HospitalMap from "./hospitalMap";

function App() {
  return (
    <PatientProvider>
    <BrowserRouter>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />

          <Route
            path="/hospital/:id"
            element={<HospitalDetail />}
          />

          <Route
            path="/patientRegistration"
            element={<PatientRegistration />}
          />

          <Route
            path="/patientRegistrationWithHospital/:id"
            element={<PatientRegistrationWithHospital />}
          />

          <Route
            path="/recommendations"
            element={<Recommendations />}
          />

          <Route
            path="/acceptanceRequest/:id"
            element={<AcceptanceRequest />}
          />

          <Route
            path="/waitingResponse/:id"
            element={<WaitingResponse />}
          />

          <Route
            path="/transferConfirmed/:id"
            element={<TransferConfirmed />}
          />

          <Route
            path="/requestHistory"
            element={<RequestHistory />}
          />

          <Route
            path="/hospitalMap/:id"
            element={<HospitalMap />}
          />
        </Routes>
      </div>
    </BrowserRouter>
    </PatientProvider>
  );
}

export default App;
