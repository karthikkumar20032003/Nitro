import React from "react";
import { useNavigate } from "react-router-dom";

export default function Frontpage() {
  const navigate = useNavigate();

  function handleWorker() {
    navigate("/workerlogin");
  }
  function handleAdmin() {
    navigate("/adminlogin");
  }
  return (
    <div className="vh-100 d-flex justify-content-center align-items-center bg-black text-white">
      <div className="d-flex gap-5">
        <div
          className="container bg-white text-black text-center cursor-pointer p-4 rounded "
          style={{ width: "220px" }}
          onClick={() => handleAdmin()}
        >
          <i className="bi bi-person-fill display-1 "></i>
          <p className="mt-2 fs-5">Admin</p>
        </div>

        <div
          className="container bg-white text-black text-center cursor-pointer p-4 rounded"
          style={{ width: "220px", height: "200px" }}
          onClick={() => handleWorker()}
        >
          <i className="bi bi-people-fill display-1 "></i>
          <p className="mt-2 fs-5">Workers</p>
        </div>
      </div>
    </div>
  );
}
